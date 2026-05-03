// loggerNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode.jsx';

export const LoggerNode = ({ id, data }) => {
  const [logLevel, setLogLevel] = useState(data?.logLevel || 'info');
  const [message, setMessage] = useState(data?.message || '');

  const handleLogLevelChange = (e) => {
    setLogLevel(e.target.value);
  };

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
  };

  const handles = {
    targets: [
      { id: `${id}-input`, position: 'left' }
    ],
    sources: [
      { id: `${id}-output`, position: 'right' }
    ]
  };

  const getLogLevelColor = () => {
    switch (logLevel) {
      case 'error': return 'bg-red-50';
      case 'warn': return 'bg-yellow-50';
      case 'info': return 'bg-blue-50';
      case 'debug': return 'bg-purple-50';
      default: return 'bg-white';
    }
  };

  return (
    <BaseNode 
      id={id}
      title="Logger"
      handles={handles}
      height={120}
      nodeType="logger"
    >
      <div className="space-y-2">
        <label className="label-field">
          Log Level:
          <select 
            value={logLevel} 
            onChange={handleLogLevelChange}
            className="select-field"
          >
            <option value="debug">Debug</option>
            <option value="info">Info</option>
            <option value="warn">Warning</option>
            <option value="error">Error</option>
          </select>
        </label>
        <label className="label-field">
          Message:
          <input 
            type="text" 
            value={message} 
            onChange={handleMessageChange}
            placeholder="Log message..."
            className="input-field"
          />
        </label>
      </div>
    </BaseNode>
  );
}
