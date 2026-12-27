// Serves the site under https://denyskotenko.com/mental-math/ from files that sit at the repository root.
// Static assets are matched by the whole URL path, so the /mental-math prefix is taken off here.
const PREFIX = "/mental-math";

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		// Without the trailing slash the page's relative links (assets/…, privacy.html) would resolve
		// against the domain's root.
		if (url.pathname === PREFIX) {
			url.pathname = PREFIX + "/";
			return Response.redirect(url.toString(), 301);
		}
		if (!url.pathname.startsWith(PREFIX + "/")) {
			return new Response("Not found", { status: 404 });
		}
		const path = url.pathname.slice(PREFIX.length);
		url.pathname = path === "/" ? "/index.html" : path;
		return env.ASSETS.fetch(new Request(url, request));
	},
};
