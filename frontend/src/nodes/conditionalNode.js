// conditionalNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode.jsx';

export const ConditionalNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'equals');
  const [compareValue, setCompareValue] = useState(data?.compareValue || '');

  const handleConditionChange = (e) => {
    setCondition(e.target.value);
  };

  const handleCompareValueChange = (e) => {
    setCompareValue(e.target.value);
  };

  const handles = {
    targets: [
      { id: `${id}-input`, position: 'left', top: '50%' }
    ],
    sources: [
      { id: `${id}-true`, position: 'right', top: '33%' },
      { id: `${id}-false`, position: 'right', top: '66%' }
    ]
  };

  return (
    <BaseNode 
      id={id}
      title="Conditional"
      handles={handles}
      height={120}
      nodeType="conditional"
    >
      <div className="space-y-2">
        <label className="label-field">
          Condition:
          <select 
            value={condition} 
            onChange={handleConditionChange}
            className="select-field"
          >
            <option value="equals">Equals</option>
            <option value="notEquals">Not Equals</option>
            <option value="greater">Greater Than</option>
            <option value="less">Less Than</option>
            <option value="contains">Contains</option>
            <option value="empty">Empty</option>
          </select>
        </label>
        <label className="label-field">
          Compare Value:
          <input 
            type="text" 
            value={compareValue} 
            onChange={handleCompareValueChange}
            placeholder="Value to compare"
            className="input-field"
          />
        </label>
      </div>
    </BaseNode>
  );
}
