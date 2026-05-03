// mathNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode.jsx';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');
  const [value, setValue] = useState(data?.value || '0');

  const handleOperationChange = (e) => {
    setOperation(e.target.value);
  };

  const handleValueChange = (e) => {
    setValue(e.target.value);
  };

  const handles = {
    targets: [
      { id: `${id}-input`, position: 'left' }
    ],
    sources: [
      { id: `${id}-result`, position: 'right' }
    ]
  };

  return (
    <BaseNode 
      id={id}
      title="Math"
      handles={handles}
      height={120}
      nodeType="math"
    >
      <div className="space-y-2">
        <label className="label-field">
          Operation:
          <select 
            value={operation} 
            onChange={handleOperationChange}
            className="select-field"
          >
            <option value="add">Add (+)</option>
            <option value="subtract">Subtract (-)</option>
            <option value="multiply">Multiply (*)</option>
            <option value="divide">Divide (/)</option>
            <option value="power">Power (^)</option>
          </select>
        </label>
        <label className="label-field">
          Value:
          <input 
            type="number" 
            value={value} 
            onChange={handleValueChange}
            className="input-field"
          />
        </label>
      </div>
    </BaseNode>
  );
}
