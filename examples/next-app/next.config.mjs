import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
	// Pin the project root so Next.js does not pick up a lockfile above this
	// directory. A standalone project does not need this.
	turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
};

export default nextConfig;
