# 🔗 Frontend-Backend Integration Guide

## Overview
This guide documents the complete integration between the React frontend pipeline builder and the Python FastAPI backend for pipeline parsing and DAG validation.

## 🏗️ Architecture

### Frontend (React + ReactFlow)
- **Location**: `/frontend/src/`
- **Technology**: React 18, ReactFlow, Tailwind CSS, Zustand
- **Purpose**: Visual pipeline builder with drag-and-drop interface

### Backend (FastAPI)
- **Location**: `/backend/main.py`
- **Technology**: Python, FastAPI, Pydantic
- **Purpose**: Pipeline analysis and DAG validation

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ (for frontend)
- Python 3.8+ (for backend)
- npm or yarn package manager

### Backend Setup
```bash
cd backend
pip install fastapi uvicorn pydantic
uvicorn main:app --reload --port 8000
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 📡 API Integration

### Endpoint: `POST /pipelines/parse`

#### Request Format
```json
{
  "nodes": [
    {
      "id": "customInput-1",
      "type": "customInput",
      "data": {
        "inputName": "input_1",
        "inputType": "Text"
      }
    }
  ],
  "edges": [
    {
      "id": "reactflow__edge-1-2",
      "source": "customInput-1",
      "target": "llm-1",
      "type": "smoothstep"
    }
  ]
}
```

#### Response Format
```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

## 🧠 DAG Validation Algorithm

The backend uses **Kahn's Algorithm** to detect cycles in the directed graph:

1. **Build adjacency list** from edges
2. **Calculate in-degree** for each node
3. **Queue nodes** with zero in-degree
4. **Process nodes** and reduce neighbor in-degrees
5. **Check if all nodes visited** → DAG if true

## 🎯 Features Implemented

### ✅ Core Functionality
- [x] Pipeline data collection from ReactFlow store
- [x] HTTP POST request to backend endpoint
- [x] Node and edge counting
- [x] DAG validation using Kahn's Algorithm
- [x] Structured JSON response handling
- [x] User-friendly result display

### ✅ User Experience
- [x] Loading states during processing
- [x] Error handling and display
- [x] Visual result cards with animations
- [x] Alert notifications with status icons
- [x] Disabled button during processing

### ✅ Technical Features
- [x] Pydantic models for type safety
- [x] Proper HTTP status codes
- [x] CORS support (implicit)
- [x] Exception handling
- [x] Clean separation of concerns

## 🔄 Data Flow

```
Frontend Pipeline Builder
        ↓ (Collect nodes/edges)
    Submit Button Click
        ↓ (HTTP POST)
   Backend FastAPI
        ↓ (Parse & Validate)
    DAG Algorithm
        ↓ (Generate Response)
   JSON Response
        ↓ (Display Results)
    Frontend UI Update
```

## 🧪 Testing Scenarios

### Valid DAG Example
```
Input → LLM → Output
```
- Nodes: 3
- Edges: 2
- DAG: ✅ True

### Invalid DAG Example (Cycle)
```
Input → LLM → Output
   ↑         ↓
   ←───────←
```
- Nodes: 3
- Edges: 3
- DAG: ❌ False

### Complex DAG Example
```
Input1 → Filter → LLM → Output
Input2 → Math   → LLM → Output
```
- Nodes: 6
- Edges: 5
- DAG: ✅ True

## 🛠️ Troubleshooting

### Common Issues

1. **CORS Errors**
   - Backend running on different port
   - Solution: Ensure backend runs on port 8000

2. **Connection Refused**
   - Backend not running
   - Solution: Start backend with `uvicorn main:app --reload`

3. **Empty Pipeline**
   - No nodes/edges in pipeline
   - Backend handles gracefully, returns valid DAG

4. **Invalid Node IDs**
   - Edges reference non-existent nodes
   - Backend validates and ignores invalid edges

### Debug Mode
Enable detailed logging by checking browser console and backend terminal.

## 📊 Performance Considerations

- **Frontend**: Debounced input parsing (300ms delay)
- **Backend**: O(V + E) time complexity for DAG validation
- **Network**: Minimal payload size with essential data only

## 🔮 Future Enhancements

- [ ] Cycle visualization for invalid DAGs
- [ ] Pipeline execution simulation
- [ ] Advanced graph metrics
- [ ] Real-time collaboration
- [ ] Pipeline templates
- [ ] Export/import functionality

## 📝 Code Structure

### Frontend Files
- `submit.js` - API integration and UI state
- `store.js` - ReactFlow state management
- `App.js` - Main application layout

### Backend Files
- `main.py` - FastAPI application and endpoints
- Pydantic models for request/response validation

## 🎨 UI Components

### Submit Button States
- **Default**: Ready to submit
- **Loading**: Processing animation
- **Success**: Results displayed
- **Error**: Error message shown

### Result Display
- **Card Layout**: Clean, modern design
- **Status Icons**: ✅ for DAG, ❌ for cycles
- **Animations**: Fade-in effects
- **Color Coding**: Green for success, red for errors

---

**Integration Complete! 🎉**

The frontend and backend are now fully integrated with robust pipeline parsing and DAG validation capabilities.
