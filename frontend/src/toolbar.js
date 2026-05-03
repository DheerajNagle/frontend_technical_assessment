// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar-container p-4">
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-slate-800 mb-2">Node Palette</h2>
                <p className="text-sm text-slate-600">Drag nodes to the canvas to build your pipeline</p>
            </div>
            <div className="flex flex-wrap gap-3">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
            </div>
        </div>
    );
};
