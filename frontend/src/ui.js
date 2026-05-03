// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap, useNodesState, useEdgesState, addEdge } from 'reactflow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { APINode } from './nodes/apiNode';
import { MathNode } from './nodes/mathNode';
import { FilterNode } from './nodes/filterNode';
import { LoggerNode } from './nodes/loggerNode';
import { ConditionalNode } from './nodes/conditionalNode';
import { SubmitButton } from './submit';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  api: APINode,
  math: MathNode,
  filter: FilterNode,
  logger: LoggerNode,
  conditional: ConditionalNode,
};

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    
    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge(params, eds)),
        [setEdges]
    );

    const getNodeID = (type) => {
        const nodeCounter = nodes.filter(n => n.type === type).length + 1;
        return `${type}-${nodeCounter}`;
    };

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: { id: nodeID, nodeType: type },
            };
      
            setNodes((nds) => nds.concat(newNode));
          }
        },
        [reactFlowInstance, nodes, setNodes]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div ref={reactFlowWrapper} className="w-full h-[70vh] react-flow-container">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                fitView
                attributionPosition="bottom-left"
            >
                <Background 
                    color="#cbd5e1" 
                    gap={gridSize} 
                    variant="dots"
                    className="bg-slate-50/30"
                />
                <Controls 
                    className="react-flow-controls"
                    showZoom={true}
                    showFitView={true}
                    showInteractive={true}
                />
                <MiniMap 
                    className="react-flow-minimap"
                    nodeColor={(node) => {
                        const colorMap = {
                            'customInput': '#3b82f6',
                            'customOutput': '#d946ef', 
                            'llm': '#f59e0b',
                            'text': '#10b981',
                            'api': '#ec4899',
                            'math': '#84cc16',
                            'filter': '#14b8a6',
                            'logger': '#facc15',
                            'conditional': '#f472b6'
                        };
                        return colorMap[node.type] || '#64748b';
                    }}
                    maskColor="rgb(240, 242, 247)"
                    position="top-right"
                />
            </ReactFlow>
        </div>
        </>
    )
}

export const PipelineUIWithSubmit = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    
    const onConnect = useCallback(
        (params) => {
            console.log("🔗 Edge connection attempt:", params);
            const newEdges = addEdge(params, edges);
            console.log("🔗 New edges array:", newEdges);
            console.log("🔗 Total edges after connection:", newEdges.length);
            setEdges(newEdges);
        },
        [setEdges, edges]
    );

    const getNodeID = (type) => {
        const nodeCounter = nodes.filter(n => n.type === type).length + 1;
        return `${type}-${nodeCounter}`;
    };

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: { id: nodeID, nodeType: type },
            };
      
            setNodes((nds) => nds.concat(newNode));
          }
        },
        [reactFlowInstance, nodes, setNodes]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
        <div ref={reactFlowWrapper} className="w-full h-[70vh] react-flow-container">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                fitView
                attributionPosition="bottom-left"
            >
                <Background 
                    color="#cbd5e1" 
                    gap={gridSize} 
                    variant="dots"
                    className="bg-slate-50/30"
                />
                <Controls 
                    className="react-flow-controls"
                    showZoom={true}
                    showFitView={true}
                    showInteractive={true}
                />
                <MiniMap 
                    className="react-flow-minimap"
                    nodeColor={(node) => {
                        const colorMap = {
                            'customInput': '#3b82f6',
                            'customOutput': '#d946ef', 
                            'llm': '#f59e0b',
                            'text': '#10b981',
                            'api': '#ec4899',
                            'math': '#84cc16',
                            'filter': '#14b8a6',
                            'logger': '#facc15',
                            'conditional': '#f472b6'
                        };
                        return colorMap[node.type] || '#64748b';
                    }}
                    maskColor="rgb(240, 242, 247)"
                    position="top-right"
                />
            </ReactFlow>
        </div>
        <SubmitButton nodes={nodes} edges={edges} />
        </>
    )
}
