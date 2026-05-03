// BaseNode.jsx

import React from 'react';
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ 
  id, 
  title, 
  children, 
  data = {},
  handles = {},
  style = {},
  className = "",
  width = 200,
  height = 80,
  nodeType = 'default'
}) => {
  const getNodeColor = () => {
    const colorMap = {
      'input': 'bg-node-input',
      'output': 'bg-node-output', 
      'llm': 'bg-node-llm',
      'text': 'bg-node-text',
      'api': 'bg-node-api',
      'math': 'bg-node-math',
      'filter': 'bg-node-filter',
      'logger': 'bg-node-logger',
      'conditional': 'bg-node-conditional',
      'default': 'bg-white'
    };
    return colorMap[nodeType] || colorMap['default'];
  };

  const renderHandles = () => {
    const handleElements = [];

    // Render target handles (inputs)
    if (handles.targets) {
      handles.targets.forEach((handle, index) => {
        const handleStyle = handle.style || {};
        handleElements.push(
          <Handle
            key={`target-${index}`}
            type="target"
            position={Position.Left}
            id={handle.id || `${id}-input-${index}`}
            className="node-handle node-handle-input"
            style={{ 
              top: handle.top || '50%',
              transform: 'translateY(-50%)',
              ...handleStyle 
            }}
          />
        );
      });
    }

    // Render source handles (outputs)
    if (handles.sources) {
      handles.sources.forEach((handle, index) => {
        const handleStyle = handle.style || {};
        handleElements.push(
          <Handle
            key={`source-${index}`}
            type="source"
            position={Position.Right}
            id={handle.id || `${id}-output-${index}`}
            className="node-handle node-handle-output"
            style={{ 
              top: handle.top || '50%',
              transform: 'translateY(-50%)',
              ...handleStyle 
            }}
          />
        );
      });
    }

    return handleElements;
  };

  const defaultStyle = {
    width: width,
    height: 'auto',
    position: 'relative',
    overflow: 'visible',
    minWidth: 200,
    maxWidth: 240,
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    ...style
  };

  return (
    <div 
      style={defaultStyle} 
      className={`node-base ${getNodeColor()} ${className}`}
    >
      {renderHandles()}
      <div className="px-4 py-4 w-full flex-1">
        <div className="font-semibold text-slate-800 text-sm mb-3 flex items-center flex-shrink-0">
          <div className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse-slow"></div>
          {title}
        </div>
        <div className="w-full flex flex-col gap-3">
          {children}
        </div>
      </div>
    </div>
  );
};

export const createNodeConfig = (config) => {
  return {
    title: config.title || 'Node',
    handles: config.handles || { targets: [], sources: [] },
    defaultData: config.defaultData || {},
    style: config.style || {},
    nodeType: config.nodeType || 'default',
    ...config
  };
};
