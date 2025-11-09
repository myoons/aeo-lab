/**
 * SSR Chunks - Structured Server-Side Rendering
 * Route: /ssr-chunks
 */

export async function onRequest(context) {
  const html = `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SSR Chunked Document</title>
    <meta name="description" content="Server-side rendered structured document with semantic chunking">
</head>
<body>
    <h1>SSR Chunked Document</h1>

    <h2>Definition</h2>
    <p>Server-side rendering with semantic chunking combines the crawler accessibility of SSR with the citation precision of structured content. Each section is designed to be independently quotable while maintaining contextual coherence.</p>

    <h2>Implementation Example</h2>
    <ul>
        <li><strong>Clear headings</strong> - H1/H2/H3 hierarchy guides chunking algorithms</li>
        <li><strong>Concise paragraphs</strong> - 100-150 words per semantic unit</li>
        <li><strong>Structured data</strong> - Lists and tables enhance extractability</li>
    </ul>

    <h2>Dynamic Content</h2>
    <p>Unlike static pages, SSR can include request-specific information:</p>
    <ul>
        <li>Timestamp: ${new Date().toISOString()}</li>
        <li>User-Agent: ${context.request.headers.get('user-agent')?.substring(0, 50) || 'Unknown'}...</li>
    </ul>

    <p><strong>SSR-CHUNKS-MARKER-2024:</strong> "Dynamic edge-rendered chunked content with hierarchical structure optimizes both AI crawler indexing and LLM citation precision for Answer Engine Optimization."</p>

    <p><a href="/">← Back to home</a></p>
</body>
</html>`;

  return new Response(html, {
    headers: {
      'content-type': 'text/html;charset=UTF-8',
    },
  });
}
