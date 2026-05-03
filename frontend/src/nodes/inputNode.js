// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode.jsx';
import { Handle, Position } from 'reactflow';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const handles = {
    sources: [
      { 
        id: `${id}-output`, 
        position: Position.Right,
        style: {
          width: 12,
          height: 12,
          background: "black",
          border: "2px solid white",
          zIndex: 1000,
          right: -6,
          borderRadius: '50%'
        }
      }
    ]
  };

  return (
    <BaseNode 
      id={id}
      title="Input"
      handles={handles}
      nodeType="input"
    >
      <label className="label-field">
        Name:
        <input 
          type="text" 
          value={currName} 
          onChange={handleNameChange}
          className="input-field"
        />
      </label>
      <label className="label-field">
        Type:
        <select 
          value={inputType} 
          onChange={handleTypeChange}
          className="select-field"
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
}
