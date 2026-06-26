import React from 'react';
import { motion } from 'framer-motion';

interface TerminalBlockProps {
  filename: string;
  lines: string[];
}

// Inline styles avoid Tailwind arbitrary-value comma parsing issues
const C = {
  keyword:     '#b78bff', // purple
  identifier:  '#7ec8f7', // blue
  string:      '#f5c06b', // amber
  comment:     '#6aaf7a', // green
  punctuation: '#888',
  default:     '#c0c8d4',
  lineNum:     '#3a3f4d',
};

function tokenize(line: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const KEYWORDS = new Set(['class', 'def', 'return', 'import', 'from', 'self', 'True', 'False', 'None']);
  let i = 0, k = 0;

  while (i < line.length) {
    // Comment
    if (line[i] === '#') {
      nodes.push(<span key={k++} style={{ color: C.comment }}>{line.slice(i)}</span>);
      break;
    }

    // String "..."
    if (line[i] === '"') {
      let j = i + 1;
      while (j < line.length && line[j] !== '"') j++;
      nodes.push(<span key={k++} style={{ color: C.string }}>{line.slice(i, j + 1)}</span>);
      i = j + 1;
      continue;
    }

    // String '...'  (inside list literals)
    if (line[i] === "'") {
      let j = i + 1;
      while (j < line.length && line[j] !== "'") j++;
      nodes.push(<span key={k++} style={{ color: C.string }}>{line.slice(i, j + 1)}</span>);
      i = j + 1;
      continue;
    }

    // Word (keyword or identifier)
    if (/[a-zA-Z_]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[a-zA-Z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      const color = KEYWORDS.has(word) ? C.keyword : C.identifier;
      nodes.push(<span key={k++} style={{ color }}>{word}</span>);
      i = j;
      continue;
    }

    // Punctuation
    if ('[]{}():=,'.includes(line[i])) {
      nodes.push(<span key={k++} style={{ color: C.punctuation }}>{line[i]}</span>);
      i++;
      continue;
    }

    // Everything else (spaces, numbers, dashes…)
    nodes.push(<span key={k++} style={{ color: C.default }}>{line[i]}</span>);
    i++;
  }

  return nodes;
}

export function TerminalBlock({ filename, lines }: TerminalBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.3 }}
      style={{
        background: 'hsl(240 18% 5%)',
        border: '1px solid hsl(211 100% 50% / 0.18)',
        boxShadow: '0 0 0 1px hsl(211 100% 50% / 0.06), 0 40px 100px hsl(0 0% 0% / 0.7)',
        borderRadius: '1rem',
      }}
    >
      {/* Title bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 18px',
          borderBottom: '1px solid hsl(0 0% 100% / 0.06)',
          background: 'hsl(0 0% 100% / 0.02)',
          borderRadius: '1rem 1rem 0 0',
        }}
      >
        <div style={{ display: 'flex', gap: '6px' }}>
          {['#FF5F57', '#FFBD2E', '#28C840'].map((c) => (
            <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
          ))}
        </div>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: 'hsl(0 0% 45%)',
            marginLeft: 4,
            userSelect: 'none',
          }}
        >
          {filename}
        </span>
      </div>

      {/* Code */}
      <div style={{ padding: '24px 24px 20px' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <tbody>
            {lines.map((line, i) => (
              <tr key={i}>
                <td
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '15.5px',
                    lineHeight: '2',
                    color: C.lineNum,
                    textAlign: 'right',
                    paddingRight: '24px',
                    userSelect: 'none',
                    width: '2.5rem',
                    verticalAlign: 'top',
                  }}
                >
                  {i + 1}
                </td>
                <td
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '15.5px',
                    lineHeight: '2',
                    whiteSpace: 'pre',
                    color: C.default,
                  }}
                >
                  {tokenize(line)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Cursor */}
        <div
          style={{
            marginTop: 8,
            paddingLeft: 'calc(2.5rem + 24px)',
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '15.5px',
            color: 'hsl(0 0% 35%)',
          }}
        >
          {'>>> '}
          <span
            style={{
              display: 'inline-block',
              width: 9,
              height: 18,
              background: 'hsl(211 100% 55% / 0.75)',
              marginLeft: 2,
              animation: 'pulse 1.5s ease-in-out infinite',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
