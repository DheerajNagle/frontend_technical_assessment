// apiNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode.jsx';
import { Handle, Position } from 'reactflow';

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com');
  const [method, setMethod] = useState(data?.method || 'GET');
  const [headers, setHeaders] = useState(data?.headers || '{}');

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
  };

  const handleMethodChange = (e) => {
    setMethod(e.target.value);
  };

  const handleHeadersChange = (e) => {
    setHeaders(e.target.value);
  };

  const handles = {
    targets: [
      { id: `${id}-request`, position: Position.Left }
    ],
    sources: [
      { id: `${id}-response`, position: Position.Right }
    ]
  };

  return (
    <BaseNode 
      id={id}
      title="API"
      handles={handles}
      height={140}
      nodeType="api"
    >
      <div className="space-y-2">
        <label className="label-field">
          URL:
          <input 
            type="text" 
            value={url} 
            onChange={handleUrlChange}
            className="input-field"
          />
        </label>
        <div className="flex gap-2">
          <label className="label-field flex-1">
            Method:
            <select 
              value={method} 
              onChange={handleMethodChange}
              className="select-field"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
          </label>
        </div>
      </div>
    </BaseNode>
  );
}
