// llmNode.js

import { BaseNode } from './BaseNode.jsx';
import { Handle, Position } from 'reactflow';

export const LLMNode = ({ id, data }) => {
  const handles = {
    targets: [
      { 
        id: `${id}-system`, 
        position: Position.Left, 
        top: '33%',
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
      { 
        id: `${id}-prompt`, 
        position: Position.Left, 
        top: '66%',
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
    ],
    sources: [
      { 
        id: `${id}-response`, 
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
      title="LLM"
      handles={handles}
      nodeType="llm"
    >
      <div className="text-center text-sm text-slate-600">
        <span>This is a LLM.</span>
      </div>
    </BaseNode>
  );
}
