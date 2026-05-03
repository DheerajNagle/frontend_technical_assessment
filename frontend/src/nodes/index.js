// index.js - Node System Index

// Base abstraction
export { BaseNode, createNodeConfig } from './BaseNode.jsx';

// Original nodes (refactored)
export { InputNode } from './inputNode.js';
export { OutputNode } from './outputNode.js';
export { LLMNode } from './llmNode.js';
export { TextNode } from './textNode.js';

// New nodes demonstrating abstraction flexibility
export { APINode } from './apiNode.js';
export { MathNode } from './mathNode.js';
export { FilterNode } from './filterNode.js';
export { LoggerNode } from './loggerNode.js';
export { ConditionalNode } from './conditionalNode.js';

// Node registry for easy management
export const nodeRegistry = {
  // Original nodes
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  
  // New nodes
  api: APINode,
  math: MathNode,
  filter: FilterNode,
  logger: LoggerNode,
  conditional: ConditionalNode,
};

// Node type definitions for React Flow
export const nodeTypes = {
  input: { type: 'input', component: InputNode },
  output: { type: 'output', component: OutputNode },
  llm: { type: 'llm', component: LLMNode },
  text: { type: 'text', component: TextNode },
  api: { type: 'api', component: APINode },
  math: { type: 'math', component: MathNode },
  filter: { type: 'filter', component: FilterNode },
  logger: { type: 'logger', component: LoggerNode },
  conditional: { type: 'conditional', component: ConditionalNode },
};
