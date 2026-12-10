// Sends the old *.workers.dev address to the custom domain with a permanent (301)
// redirect, keeping the path and query. Every other request is served from the
// static site in ./dist (with its _headers and _redirects), exactly as before.
// Keep CANONICAL equal to site.url in site.config.mjs (the build checks this).
const CANONICAL = 'https://dogwoodreach.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname.endsWith('.workers.dev')) {
      return Response.redirect(CANONICAL + url.pathname + url.search, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
