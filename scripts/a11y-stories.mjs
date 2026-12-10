#!/usr/bin/env node
// Runs axe-core against every story in a built Storybook.
//
//   node scripts/a11y-stories.mjs docs-build [--concurrency 4] [--json report.json]
//
// Serves the directory on a local port, drives headless Chrome over the
// DevTools protocol (Node's built-in fetch and WebSocket, no browser driver
// needed) and exits 1 when any story has a serious or critical violation that
// is not listed in scripts/a11y-allowlist.json. Set CHROME_PATH to use a
// specific Chrome.
import { spawn } from 'node:child_process';
import {
	existsSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
// Page-level rules that cannot pass for a component rendered on its own.
const PAGE_RULES = Object.fromEntries(
	['landmark-one-main', 'page-has-heading-one', 'region'].map((id) => [
		id,
		{ enabled: false },
	]),
);
const FAIL_IMPACTS = new Set(['serious', 'critical']);
const MIME = {
	'.html': 'text/html',
	'.js': 'text/javascript',
	'.mjs': 'text/javascript',
	'.css': 'text/css',
	'.json': 'application/json',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.woff2': 'font/woff2',
	'.woff': 'font/woff',
	'.txt': 'text/plain',
};

const args = process.argv.slice(2);
const option = (name, fallback) => {
	const i = args.indexOf(name);
	return i === -1 ? fallback : args[i + 1];
};
const root = resolve(
	args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--')) ??
		'docs-build',
);
const concurrency = Number(option('--concurrency', 4));
const jsonOut = option('--json');

if (!existsSync(join(root, 'index.json'))) {
	console.error(
		`No index.json in ${root}. Run "npm run build:storybook" first.`,
	);
	process.exit(2);
}

const axeSource = readFileSync(
	createRequire(import.meta.url).resolve('axe-core/axe.min.js'),
	'utf8',
);
const allowlist = JSON.parse(
	readFileSync(join(here, 'a11y-allowlist.json'), 'utf8'),
);
const isAllowed = (story, rule) =>
	allowlist.some(
		(e) => e.rule === rule && (e.story === story || e.story === '*'),
	);

const index = JSON.parse(readFileSync(join(root, 'index.json'), 'utf8'));
const stories = Object.values(index.entries ?? index.stories ?? {}).filter(
	(e) => e.type === 'story' || e.type === undefined,
);

function findChrome() {
	const candidates = [
		process.env.CHROME_PATH,
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
		'/usr/bin/google-chrome',
		'/usr/bin/google-chrome-stable',
		'/usr/bin/chromium',
		'/usr/bin/chromium-browser',
	];
	const found = candidates.find((p) => p && existsSync(p));
	if (!found) throw new Error('Chrome not found. Set CHROME_PATH.');
	return found;
}

function serve() {
	const server = createServer((req, res) => {
		const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
		let file = normalize(join(root, path));
		if (file !== root && !file.startsWith(root + sep)) {
			res.writeHead(403).end();
			return;
		}
		if (!existsSync(file) || file.endsWith(sep))
			file = join(file, 'index.html');
		if (!existsSync(file)) {
			res.writeHead(404).end();
			return;
		}
		res.writeHead(200, {
			'content-type': MIME[extname(file)] ?? 'application/octet-stream',
		});
		res.end(readFileSync(file));
	});
	return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok(server)));
}

async function launchChrome() {
	const dir = mkdtempSync(join(tmpdir(), 'rr-a11y-'));
	const proc = spawn(
		findChrome(),
		[
			'--headless=new',
			'--disable-gpu',
			'--no-first-run',
			'--remote-debugging-port=0',
			`--user-data-dir=${dir}`,
			'--window-size=1024,768',
			// CI runners (GitHub's Ubuntu images among them) do not allow
			// Chrome's sandbox for an unprivileged process.
			...(process.env.CI ? ['--no-sandbox', '--disable-dev-shm-usage'] : []),
			'about:blank',
		],
		{ stdio: 'ignore' },
	);
	const portFile = join(dir, 'DevToolsActivePort');
	for (let i = 0; i < 300 && !existsSync(portFile); i++)
		await new Promise((r) => setTimeout(r, 100));
	if (!existsSync(portFile)) throw new Error('Chrome did not start.');
	const [port] = readFileSync(portFile, 'utf8').split('\n');
	const { webSocketDebuggerUrl } = await (
		await fetch(`http://127.0.0.1:${port}/json/version`)
	).json();
	const ws = new WebSocket(webSocketDebuggerUrl);
	await new Promise((ok, fail) => {
		ws.onopen = ok;
		ws.onerror = fail;
	});
	let id = 0;
	const pending = new Map();
	ws.onmessage = ({ data }) => {
		const msg = JSON.parse(data);
		if (msg.id && pending.has(msg.id)) {
			const { ok, fail } = pending.get(msg.id);
			pending.delete(msg.id);
			if (msg.error) fail(new Error(msg.error.message));
			else ok(msg.result);
		}
	};
	const send = (method, params = {}, sessionId) =>
		new Promise((ok, fail) => {
			pending.set(++id, { ok, fail });
			ws.send(JSON.stringify({ id, method, params, sessionId }));
		});
	const close = () => {
		ws.close();
		proc.kill();
		rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
	};
	return { send, close };
}

const settle = (ms) => new Promise((r) => setTimeout(r, ms));

async function checkStory(chrome, baseUrl, story) {
	const { targetId } = await chrome.send('Target.createTarget', {
		url: 'about:blank',
	});
	const { sessionId } = await chrome.send('Target.attachToTarget', {
		targetId,
		flatten: true,
	});
	const call = (method, params) => chrome.send(method, params, sessionId);
	const evaluate = async (expression) => {
		const r = await call('Runtime.evaluate', {
			expression,
			returnByValue: true,
			awaitPromise: true,
		});
		if (r.exceptionDetails)
			throw new Error(
				r.exceptionDetails.exception?.description ?? 'evaluate failed',
			);
		return r.result.value;
	};
	try {
		await call('Page.enable');
		await call('Page.navigate', {
			url: `${baseUrl}/iframe.html?id=${encodeURIComponent(story.id)}&viewMode=story`,
		});
		let state = 'loading';
		for (let i = 0; i < 100; i++) {
			await settle(100);
			state = await evaluate(`(() => {
				if (document.body.classList.contains('sb-show-errordisplay')) return 'error';
				if (!document.body.classList.contains('sb-show-main')) return 'loading';
				const r = document.getElementById('storybook-root');
				return r && r.childElementCount > 0 ? 'ready' : 'empty';
			})()`).catch(() => 'loading');
			if (state === 'error' || state === 'ready') break;
		}
		if (state === 'error') return { story, status: 'error' };
		if (state !== 'ready') return { story, status: 'empty' };
		await settle(300);
		const violations = await evaluate(`(async () => {
			const PAGE_RULES = ${JSON.stringify(PAGE_RULES)};
			${axeSource}
			const r = await axe.run(document, { resultTypes: ['violations'], rules: PAGE_RULES });
			return r.violations.map((v) => ({
				rule: v.id, impact: v.impact, help: v.help,
				nodes: v.nodes.length, target: v.nodes[0]?.target?.join(' '),
			}));
		})()`);
		return { story, status: 'ok', violations };
	} finally {
		await chrome.send('Target.closeTarget', { targetId }).catch(() => {});
	}
}

const server = await serve();
const baseUrl = `http://127.0.0.1:${server.address().port}`;
const chrome = await launchChrome();
const results = [];
try {
	const queue = [...stories];
	await Promise.all(
		Array.from({ length: concurrency }, async () => {
			while (queue.length) {
				const story = queue.shift();
				try {
					results.push(await checkStory(chrome, baseUrl, story));
				} catch (error) {
					results.push({ story, status: 'failed', message: error.message });
				}
			}
		}),
	);
} finally {
	chrome.close();
	server.close();
}

results.sort((a, b) => a.story.id.localeCompare(b.story.id));
const checked = results.filter((r) => r.status === 'ok');
const skipped = results.filter((r) => r.status === 'empty');
const broken = results.filter(
	(r) => r.status === 'error' || r.status === 'failed',
);

const byRule = new Map();
let allowed = 0;
for (const r of checked) {
	for (const v of r.violations) {
		if (isAllowed(r.story.id, v.rule)) {
			allowed++;
			continue;
		}
		const entry = byRule.get(v.rule) ?? {
			impact: v.impact,
			help: v.help,
			stories: [],
		};
		entry.stories.push({ id: r.story.id, nodes: v.nodes, target: v.target });
		byRule.set(v.rule, entry);
	}
}

const rules = [...byRule.entries()].sort(
	(a, b) => b[1].stories.length - a[1].stories.length,
);
for (const [rule, e] of rules) {
	console.log(`\n${rule} [${e.impact}] ${e.help}: ${e.stories.length} stories`);
	for (const s of e.stories)
		console.log(`  ${s.id} (${s.nodes} nodes) ${s.target ?? ''}`);
}
for (const r of broken)
	console.log(
		`\nCould not check ${r.story.id}: ${r.status} ${r.message ?? ''}`,
	);

const failing = rules.filter(([, e]) => FAIL_IMPACTS.has(e.impact));
const failingStories = new Set(
	failing.flatMap(([, e]) => e.stories.map((s) => s.id)),
);
console.log(
	`\nChecked ${checked.length} of ${stories.length} stories (${skipped.length} rendered nothing, ${broken.length} could not be checked, ${allowed} violations allowlisted).`,
);
console.log(
	`${rules.length} rules violated; ${failing.length} serious or critical across ${failingStories.size} stories.`,
);
if (jsonOut)
	writeFileSync(
		jsonOut,
		JSON.stringify(
			{
				rules: Object.fromEntries(byRule),
				skipped: skipped.map((r) => r.story.id),
				broken: broken.map((r) => r.story.id),
			},
			null,
			2,
		),
	);
process.exit(failing.length > 0 || broken.length > 0 ? 1 : 0);
