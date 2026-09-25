import test from 'node:test';
import assert from 'node:assert/strict';

import { generateCertificateHtml } from '../src/chatRuntime.js';

test('generateCertificateHtml escapes user and model content', () => {
  const html = generateCertificateHtml({
    title: 'T',
    username: '<script>alert(1)</script>',
    date: 'x',
    rank: 'Ninja',
    average: 88,
    scores: [
      {
        flow: 'start_project',
        flowLabel: 'Build',
        stage: '<b>stage</b>',
        score: '<img src=x>',
        rationale: 'a<b>&"c',
        strengths: ['s1<script>'],
        weaknesses: ['w1'],
        suggestedImprovement: 'do <x>',
      },
    ],
  });

  assert.ok(!html.includes('<script>alert(1)</script>'), 'username script must be escaped');
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), 'username should be HTML-encoded');
  assert.ok(!html.includes('<b>stage</b>'), 'stage label must be escaped');
  assert.ok(html.includes('&lt;b&gt;stage&lt;/b&gt;'), 'stage label should be HTML-encoded');
  assert.ok(!html.includes('<img src=x>'), 'score must be escaped');
  assert.ok(html.includes('a&lt;b&gt;&amp;&quot;c'), 'rationale should be HTML-encoded');
});

test('generateCertificateHtml handles empty strings safely', () => {
  const html = generateCertificateHtml({
    title: 'T',
    username: '',
    date: 'x',
    rank: '',
    average: null,
    scores: [],
  });

  assert.ok(html.includes('Unnamed'), 'empty username falls back to Unnamed');
  assert.ok(html.includes('Unranked'), 'empty rank falls back to Unranked');
  assert.ok(html.includes('No scored stages yet.'), 'empty scores show a placeholder');
});
