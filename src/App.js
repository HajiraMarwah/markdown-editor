import React, { useState } from 'react';
import { marked } from 'marked';
import './App.css';

const MarkdownEditor = () => {
  const [markdown, setMarkdown] = useState('');

  const getMarkdownText = () => {
    return { __html: marked.parse(markdown, { breaks: true }) };
  };

  return (
    <div className="container">
      <div className="pane input-pane">
        <h2>Markdown Input</h2>
        <textarea
          data-testid="markdown-input"
          placeholder="Write Markdown here..."
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
        />
      </div>

      <div className="pane preview-pane" role="region">
        <h2>Live Preview</h2>
        <div
          className="preview-content"
          dangerouslySetInnerHTML={getMarkdownText()}
        />
      </div>
    </div>
  );
};

export default MarkdownEditor;
