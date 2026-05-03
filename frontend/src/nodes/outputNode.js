// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode.jsx';
import { Handle, Position } from 'reactflow';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  const handles = {
    targets: [
      { 
        id: `${id}-value`, 
        position: Position.Left,
        style: {
          width: 12,
          height: 12,
          background: "black",
          border: "2px solid white",
          zIndex: 1000,
          left: -6,
          borderRadius: '50%'
        }
      }
    ]
  };

  return (
    <BaseNode 
      id={id}
      title="Output"
      handles={handles}
      nodeType="output"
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
          value={outputType} 
          onChange={handleTypeChange}
          className="select-field"
        >
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </label>
    </BaseNode>
  );
}
