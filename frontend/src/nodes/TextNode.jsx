// TextNode.jsx
// Fixed version with always-visible left and right handles

import { useState, useEffect, useRef, useCallback } from 'react';
import { BaseNode } from './BaseNode.jsx';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState(new Set());
  const [nodeWidth, setNodeWidth] = useState(200);
  const [nodeHeight, setNodeHeight] = useState(100);
  const [validationErrors, setValidationErrors] = useState([]);
  const textAreaRef = useRef(null);
  const parseTimeoutRef = useRef(null);

  // Validate JavaScript variable name
  const isValidVariableName = (name) => {
    return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name) && name.length > 0;
  };

  // Parse variables from text using regex
  const parseVariables = useCallback((text) => {
    const regex = /\{\{([^}]+)\}\}/g;
    const matches = [...text.matchAll(regex)];
    const foundVariables = new Set();
    const errors = [];

    matches.forEach((match) => {
      const variableName = match[1].trim();
      if (foundVariables.has(variableName)) {
        // Duplicate variable, skip
        return;
      }
      
      if (!isValidVariableName(variableName)) {
        errors.push(`Invalid variable name: "${variableName}"`);
      } else {
        foundVariables.add(variableName);
      }
    });

    setValidationErrors(errors);
    return foundVariables;
  }, []);

  // Debounced text parsing
  const handleTextChange = useCallback((e) => {
    const newText = e.target.value;
    setCurrText(newText);

    // Clear existing timeout
    if (parseTimeoutRef.current) {
      clearTimeout(parseTimeoutRef.current);
    }

    // Debounce parsing for performance
    parseTimeoutRef.current = setTimeout(() => {
      const newVariables = parseVariables(newText);
      setVariables(newVariables);
    }, 300);
  }, [parseVariables]);

  // Dynamic resizing based on content
  useEffect(() => {
    if (textAreaRef.current) {
      const textLength = currText.length;
      const variableCount = variables.size;
      
      // Calculate dynamic dimensions
      let newWidth = 200;
      let newHeight = 100;

      // Width based on text length (with reasonable limits)
      if (textLength > 20) {
        newWidth = Math.min(400, 200 + (textLength - 20) * 8);
      }

      // Height based on text length and variable count
      if (textLength > 50 || variableCount > 0) {
        newHeight = Math.min(200, 100 + Math.ceil(textLength / 30) * 20 + variableCount * 15);
      }

      setNodeWidth(newWidth);
      setNodeHeight(newHeight);
    }
  }, [currText, variables]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (parseTimeoutRef.current) {
        clearTimeout(parseTimeoutRef.current);
      }
    };
  }, []);

  // Generate dynamic handles for variables
  const generateVariableHandles = () => {
    const handles = [];
    const variableArray = Array.from(variables);
    
    variableArray.forEach((variable, index) => {
      const topPosition = 25 + (index * 20); // Distribute handles vertically
      handles.push({
        id: `${id}-${variable}`,
        position: Position.Left,
        top: `${topPosition}%`,
        style: {
          width: 12,
          height: 12,
          background: "black",
          border: "2px solid white",
          zIndex: 1000,
          left: -6,
          borderRadius: '50%'
        }
      });
    });

    return handles;
  };

  const handles = {
    targets: [
      // Always show at least one left handle
      {
        id: `${id}-input`,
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
      },
      ...generateVariableHandles() // Add dynamic handles for variables
    ],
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

  // Highlight variables in text
  const highlightVariables = (text) => {
    return text.replace(/\{\{([^}]+)\}\}/g, (match, variable) => {
      const isValid = isValidVariableName(variable.trim());
      const color = isValid ? 'text-primary-600 font-semibold bg-primary-50 px-1 rounded' : 'text-red-600 font-semibold bg-red-50 px-1 rounded';
      return `<span class="${color}">{{${variable}}}</span>`;
    });
  };

  return (
    <BaseNode 
      id={id}
      title="Text"
      handles={handles}
      width={nodeWidth}
      height={nodeHeight}
      nodeType="text"
      className="transition-all duration-300 ease-in-out"
    >
      <div className="space-y-3">
        <label className="label-field">
          Text:
          <div className="relative">
            <textarea
              ref={textAreaRef}
              value={currText}
              onChange={handleTextChange}
              className="input-field resize-none min-h-[60px] font-mono text-sm"
              placeholder="Enter text with {{variables}}"
              style={{
                width: '100%',
                minHeight: '60px',
                height: 'auto'
              }}
            />
            {/* Variable highlighting overlay */}
            <div 
              className="absolute top-2 left-2 right-2 pointer-events-none font-mono text-sm whitespace-pre-wrap break-words"
              dangerouslySetInnerHTML={{ 
                __html: highlightVariables(currText) 
              }}
              style={{
                color: 'transparent',
                userSelect: 'none'
              }}
            />
          </div>
        </label>
        
        {/* Variable indicators */}
        {variables.size > 0 && (
          <div className="flex flex-wrap gap-1 animate-fade-in">
            {Array.from(variables).map((variable, index) => (
              <span 
                key={variable}
                className="inline-flex items-center px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-1 animate-pulse-slow"></span>
                {variable}
              </span>
            ))}
          </div>
        )}
        
        {/* Validation errors */}
        {validationErrors.length > 0 && (
          <div className="space-y-1 animate-fade-in">
            {validationErrors.map((error, index) => (
              <div key={index} className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded animate-slide-up">
                ⚠️ {error}
              </div>
            ))}
          </div>
        )}
        
        {/* Instructions */}
        {variables.size === 0 && currText.includes('{{') && (
          <div className="text-xs text-slate-500 italic animate-fade-in">
            💡 Use {'{'}{'{'}variableName{'}'}{'}'} format to create input handles
          </div>
        )}
      </div>
    </BaseNode>
  );
};
