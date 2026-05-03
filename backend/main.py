from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

class Node(BaseModel):
    id: str
    type: str

class Edge(BaseModel):
    source: str
    target: str

class PipelineData(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool

def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Check if the graph is a Directed Acyclic Graph (DAG) using Kahn's Algorithm.
    """
    if not nodes:
        return True
    
    # Build adjacency list and calculate in-degree for each node
    adj_list = defaultdict(list)
    in_degree = defaultdict(int)
    node_ids = set(node.id for node in nodes)
    
    # Initialize in-degree for all nodes
    for node_id in node_ids:
        in_degree[node_id] = 0
    
    # Build adjacency list and calculate in-degrees
    for edge in edges:
        if edge.source in node_ids and edge.target in node_ids:
            adj_list[edge.source].append(edge.target)
            in_degree[edge.target] += 1
    
    # Queue for nodes with no incoming edges
    queue = deque([node_id for node_id in node_ids if in_degree[node_id] == 0])
    visited_count = 0
    
    while queue:
        current = queue.popleft()
        visited_count += 1
        
        # Remove current node and reduce in-degree of its neighbors
        for neighbor in adj_list[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    # If we visited all nodes, it's a DAG
    return visited_count == len(node_ids)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse', response_model=PipelineResponse)
def parse_pipeline(pipeline_data: PipelineData):
    """
    Parse and analyze a pipeline to determine if it's a DAG.
    """
    try:
        nodes = pipeline_data.nodes
        edges = pipeline_data.edges
        
        # Debug logging
        print(f"🔍 Backend Debug - Received nodes: {len(nodes)}")
        print(f"🔍 Backend Debug - Received edges: {len(edges)}")
        print(f"🔍 Backend Debug - Raw nodes: {nodes}")
        print(f"🔍 Backend Debug - Raw edges: {edges}")
        
        # Count nodes and edges
        num_nodes = len(nodes)
        num_edges = len(edges)
        
        # Check if it's a DAG
        is_dag_result = is_dag(nodes, edges)
        
        print(f"🔍 Backend Debug - DAG result: {is_dag_result}")
        
        return PipelineResponse(
            num_nodes=num_nodes,
            num_edges=num_edges,
            is_dag=is_dag_result
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing pipeline: {str(e)}")

# Keep the old GET endpoint for backward compatibility (if needed)
@app.get('/pipelines/parse')
def parse_pipeline_get(pipeline: str = None):
    return {'status': 'GET endpoint deprecated, use POST /pipelines/parse'}
