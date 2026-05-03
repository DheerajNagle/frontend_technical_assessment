// submit.js

import { useState } from 'react';

export const SubmitButton = ({ nodes, edges }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    // Debug: Log state changes
    console.log("🔍 SubmitButton - Current nodes:", nodes);
    console.log("🔍 SubmitButton - Current edges:", edges);
    console.log("🔍 SubmitButton - Node count:", nodes.length);
    console.log("🔍 SubmitButton - Edge count:", edges.length);

    const handleSubmit = async () => {
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            // Debug logging - check current state
            console.log("🔍 Debug - Raw nodes:", nodes);
            console.log("🔍 Debug - Raw edges:", edges);
            console.log("🔍 Debug - Nodes count:", nodes.length);
            console.log("🔍 Debug - Edges count:", edges.length);
            console.log("🔍 Debug - Edges array:", edges);
            
                        
            // Transform nodes based on ID patterns
            const formattedNodes = nodes.map(n => {
                let type = "text";

                if (n.id.toLowerCase().includes("input")) {
                    type = "input";
                } else if (n.id.toLowerCase().includes("output")) {
                    type = "output";
                } else if (n.id.toLowerCase().includes("llm")) {
                    type = "llm";
                }

                return {
                    id: n.id,
                    type: type
                };
            });

            // Transform edges to only include required fields
            const formattedEdges = edges.map(e => ({
                source: e.source,
                target: e.target
            }));

            const payload = {
                nodes: formattedNodes,
                edges: formattedEdges
            };

            console.log("🔍 Debug - Original React Flow nodes:", nodes);
            console.log("🔍 Debug - Original React Flow edges:", edges);
            console.log("🔍 FINAL PAYLOAD:", JSON.stringify(payload, null, 2));

            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            setResult(data);
            
            // Show user-friendly alert
            const dagStatus = data.is_dag ? '✅' : '❌';
            const message = `Pipeline has ${data.num_nodes} nodes and ${data.num_edges} edges. It is ${data.is_dag ? 'a DAG' : 'NOT a DAG'} ${dagStatus}`;
            
            alert(message);
            
        } catch (err) {
            console.error('Error submitting pipeline:', err);
            setError(err.message);
            alert(`Error: ${err.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center p-4 bg-white/50 backdrop-blur-sm border-t border-slate-200">
            {/* Live State Display */}
            <div className="mr-8 p-3 bg-slate-100 rounded-lg border border-slate-300">
                <h4 className="text-sm font-semibold text-slate-700 mb-2">Current Pipeline State</h4>
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="text-slate-600 text-sm">Nodes:</span>
                        <span className="font-semibold text-primary-600 text-sm">{nodes.length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-slate-600 text-sm">Edges:</span>
                        <span className="font-semibold text-primary-600 text-sm">{edges.length}</span>
                    </div>
                </div>
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
                            <span className="text-slate-700">Processing pipeline...</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Result Display */}
            {result && (
                <div className="mb-4 p-4 bg-white rounded-lg shadow-md border border-slate-200 animate-fade-in">
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Pipeline Analysis Results</h3>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <span className="text-slate-600">Nodes:</span>
                            <span className="font-semibold text-primary-600">{result.num_nodes}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-slate-600">Edges:</span>
                            <span className="font-semibold text-primary-600">{result.num_edges}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-slate-600">DAG Status:</span>
                            <span className={`font-semibold ${result.is_dag ? 'text-green-600' : 'text-red-600'}`}>
                                {result.is_dag ? 'Valid DAG ✅' : 'Not a DAG ❌'}
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Error Display */}
            {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg animate-fade-in">
                    <h3 className="text-lg font-semibold text-red-800 mb-2">Error</h3>
                    <p className="text-red-600">{error}</p>
                </div>
            )}

            <button 
                type="submit" 
                className="btn-primary"
                onClick={handleSubmit}
                disabled={isLoading}
            >
                <span className="flex items-center gap-2">
                    {isLoading ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            Processing...
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Run Pipeline
                        </>
                    )}
                </span>
            </button>
        </div>
    );
}
