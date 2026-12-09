// Inline SVG assets as data URLs, so the build needs no file loader and
// consumers need no bundler configuration.
const svg = (markup: string) =>
	`data:image/svg+xml,${encodeURIComponent(markup)}`;

export const arrowIcon = /* @__PURE__ */ svg(
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>`,
);
