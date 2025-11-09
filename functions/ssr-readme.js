/**
 * SSR Readme - Simple Server-Side Rendering
 * Route: /ssr-readme
 */

export async function onRequest(context) {
  const html = `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SSR Readable</title>
    <meta name="description" content="Server-side rendered page for immediate AI crawler accessibility">
</head>
<body>
    <h1>SSR Readable</h1>
    <p>This page's HTML is generated server-side on Cloudflare's edge network. AI crawlers receive complete, fully-formed HTML immediately upon request, without needing JavaScript execution.</p>

    <h2>Server-Side Rendering Advantages</h2>
    <p>SSR ensures that all content is present in the initial HTTP response. This guarantees compatibility with AI crawlers that have limited or no JavaScript execution capabilities, while still allowing for dynamic content generation per request.</p>

    <p><strong>Generated at:</strong> ${new Date().toISOString()}</p>

    <p><strong>SSR-README-MARKER-2024:</strong> "Edge-rendered server-side HTML generation provides immediate crawler accessibility for AI indexing systems, optimizing Answer Engine discoverability without client-side dependencies."</p>

    <p><a href="/">← Back to home</a></p>
</body>
</html>`;

  return new Response(html, {
    headers: {
      'content-type': 'text/html;charset=UTF-8',
    },
  });
}
