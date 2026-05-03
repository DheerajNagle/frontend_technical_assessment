// filterNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode.jsx';

export const FilterNode = ({ id, data }) => {
  const [filterType, setFilterType] = useState(data?.filterType || 'contains');
  const [filterValue, setFilterValue] = useState(data?.filterValue || '');

  const handleFilterTypeChange = (e) => {
    setFilterType(e.target.value);
  };

  const handleFilterValueChange = (e) => {
    setFilterValue(e.target.value);
  };

  const handles = {
    targets: [
      { id: `${id}-input`, position: 'left' }
    ],
    sources: [
      { id: `${id}-output`, position: 'right' },
      { id: `${id}-filtered`, position: 'right', top: '75%' }
    ]
  };

  return (
    <BaseNode 
      id={id}
      title="Filter"
      handles={handles}
      height={120}
      nodeType="filter"
    >
      <div className="space-y-2">
        <label className="label-field">
          Filter Type:
          <select 
            value={filterType} 
            onChange={handleFilterTypeChange}
            className="select-field"
          >
            <option value="contains">Contains</option>
            <option value="equals">Equals</option>
            <option value="startsWith">Starts With</option>
            <option value="endsWith">Ends With</option>
            <option value="regex">Regex</option>
          </select>
        </label>
        <label className="label-field">
          Filter Value:
          <input 
            type="text" 
            value={filterValue} 
            onChange={handleFilterValueChange}
            placeholder="Enter filter criteria"
            className="input-field"
          />
        </label>
      </div>
    </BaseNode>
  );
}
