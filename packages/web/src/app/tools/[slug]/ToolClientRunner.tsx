'use client';

import React, { useState } from 'react';
import { slugify, analyzeText, fastHash } from '@project/core';
import { Copy, Check } from 'lucide-react';

interface ToolClientRunnerProps {
  toolSlug: string;
}

const CARD = 'space-y-6 rounded-xl border border-line bg-panel p-5 sm:p-6';
const LABEL = 'mb-2 block text-sm font-semibold text-ink';
const FIELD =
  'w-full rounded-lg border border-line bg-page px-4 py-3 text-base text-ink placeholder:text-muted';

const CopyableResult: React.FC<{ label: string; value: string; note?: string }> = ({ label, value, note }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the result stays on screen to select by hand.
    }
  };

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
        <span className="font-semibold text-ink">{label}</span>
        {note && <span className="text-muted">{note}</span>}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <output className="min-w-0 flex-1 break-all rounded-lg bg-raised px-4 py-3 font-mono text-ink">
          {value || 'Nothing to show yet'}
        </output>
        <button
          type="button"
          onClick={copy}
          disabled={!value}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-strong disabled:opacity-50"
        >
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
};

const SlugTool = () => {
  const [input, setInput] = useState('Snake Game Online: Free Retro Arcade Arena');
  const slug = slugify(input);

  return (
    <div className={CARD}>
      <div>
        <label htmlFor="slug-input" className={LABEL}>Title or text</label>
        <input
          id="slug-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste a title"
          className={FIELD}
        />
      </div>
      <CopyableResult label="Slug" value={slug} note={`${slug.length} characters`} />
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Try:</span>
        {['How to Play Classic Snake Online', 'Retro Gaming 1970 vs 1990', 'Time Sprint Mode Guide'].map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setInput(example)}
            className="rounded-lg border border-line px-3 py-2 text-left text-ink hover:bg-raised"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
};

const TextTool = () => {
  const [input, setInput] = useState(
    'Snake Game Online is an accessible, modern retro arcade web application built with React 19, Next.js, and HTML5 Canvas. Navigate the arena, consume glowing fruit, and shatter high-score records across 4 unique battle modes.'
  );
  const metrics = analyzeText(input);
  const stats = [
    ['Characters', metrics.charCount],
    ['Words', metrics.wordCount],
    ['Reading time', `${metrics.readingTimeMinutes} min`],
    ['FNV-1a hash', `0x${metrics.hash}`],
  ];

  return (
    <div className={CARD}>
      <div>
        <label htmlFor="text-editor" className={LABEL}>Your text</label>
        <textarea
          id="text-editor"
          rows={6}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your text here"
          className={FIELD}
        />
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 sm:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 text-xl font-bold tabular-nums text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const HashTool = () => {
  const [input, setInput] = useState('snakenest-v1-cache-key');

  return (
    <div className={CARD}>
      <div>
        <label htmlFor="hash-input" className={LABEL}>Text to hash</label>
        <input
          id="hash-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type any text or key"
          className={FIELD}
        />
      </div>
      <CopyableResult label="Hash (hexadecimal)" value={`0x${fastHash(input)}`} note="32-bit FNV-1a" />
    </div>
  );
};

export const ToolClientRunner: React.FC<ToolClientRunnerProps> = ({ toolSlug }) => {
  if (toolSlug === 'slug-generator') return <SlugTool />;
  if (toolSlug === 'text-analyzer') return <TextTool />;
  if (toolSlug === 'hash-generator') return <HashTool />;
  return null;
};
