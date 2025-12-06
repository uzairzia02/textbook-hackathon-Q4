import React, { useState } from 'react';

const CodePlayground = ({ defaultCode, language }) => {
  const [code, setCode] = useState(defaultCode || '');
  const [output, setOutput] = useState('');

  const executeCode = () => {
    // In a real app, you would send this code to a backend for execution
    // or use a client-side library like Skulpt for Python.
    setOutput(`Executing ${language} code:\n${code}\n(Output placeholder)`);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h4>Code Playground ({language})</h4>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={10}
        style={{ width: '100%', fontFamily: 'monospace' }}
      />
      <button onClick={executeCode}>Run Code</button>
      {output && (
        <pre style={{ backgroundColor: '#f0f0f0', padding: '10px', marginTop: '10px' }}>
          {output}
        </pre>
      )}
    </div>
  );
  };

export default CodePlayground;
