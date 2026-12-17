import assert from 'node:assert/strict';
import { env } from 'node:process';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import react from '@vitejs/plugin-react';
import { createServer } from 'vite';
import handler from './api/chat.js';

test('portfolio chat makes one Groq call and converts tables to readable bullets', async t => {
  const previousKey = env.GROQ_API_KEY;
  env.GROQ_API_KEY = 'test-only';
  t.after(() => {
    if (previousKey === undefined) delete env.GROQ_API_KEY;
    else env.GROQ_API_KEY = previousKey;
  });

  const question = { role: 'user', content: 'What projects has Sumanth built?' };
  const groq = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(new URL(url).hostname, 'api.groq.com');
    const { messages } = JSON.parse(options.body);
    assert.match(messages[0].content, /short paragraphs or plain-text bullet points/);
    assert.match(messages[0].content, /RouteProof/);
    assert.match(messages[0].content, /Plantio/);
    assert.match(messages[0].content, /bypassed the reply cache and disabled cross-model fallback/);
    assert.deepEqual(messages.slice(1), [question]);

    const content = [
      '| Project | Result | Link |',
      '| --- | --- | --- |',
      '| **RouteProof** | Passed 36 tasks | [Source](https://github.com/Sumanthreddy4620/RouteProof) |',
    ].join('\n');
    return Response.json({ choices: [{ message: { content } }] });
  });

  let status;
  let payload;
  await handler({ method: 'POST', body: { messages: [question] } }, {
    setHeader() {},
    status(code) { status = code; return this; },
    json(body) { payload = body; },
  });

  assert.equal(groq.mock.callCount(), 1);
  assert.equal(status, 200);
  assert.deepEqual(payload, {
    reply: '- RouteProof: Passed 36 tasks · [Source](https://github.com/Sumanthreddy4620/RouteProof)',
  });
});

test('chat renders escaped Markdown bullets, bold text, and HTTPS links', async t => {
  const vite = await createServer({
    configFile: false,
    plugins: [react()],
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  t.after(() => vite.close());

  const { default: ChatMessage } = await vite.ssrLoadModule('/src/components/ChatMessage.jsx');
  const content = [
    '\\- RouteProof uses \\*\\*hybrid routing\\*\\*.  \\',
    '- See the [benchmark](https://github.com/Sumanthreddy4620/RouteProof).',
    '',
    '<script>alert(1)</script>',
  ].join('\n');
  const html = renderToStaticMarkup(createElement(ChatMessage, { content }));

  assert.match(html, /<ul><li>RouteProof uses <strong>hybrid routing<\/strong>\.<\/li>/);
  assert.match(html, /href="https:\/\/github\.com\/Sumanthreddy4620\/RouteProof"/);
  assert.match(html, /<\/ul><p>&lt;script&gt;/);
  assert.doesNotMatch(html, /<script>|\\|\*\*/);
});
