# React Flow Pipeline Builder

A modern, interactive pipeline builder built with React Flow (frontend) and FastAPI (backend). This project demonstrates advanced React state management, graph visualization, and DAG (Directed Acyclic Graph) validation.

## 🚀 Features

### Frontend (React + React Flow)
- **Interactive Pipeline Builder**: Drag-and-drop interface for creating data processing pipelines
- **Dynamic Node Types**: Input, Output, LLM, Text, API, Math, Filter, Logger, and Conditional nodes
- **Real-time State Management**: Live node/edge counting and DAG status
- **Variable Parsing**: Text nodes support dynamic variable parsing with `{{variableName}}` syntax
- **Responsive Design**: Professional UI with Tailwind CSS and smooth animations
- **Handle Management**: Proper connection handles with visual feedback

### Backend (FastAPI + Python)
- **RESTful API**: Clean FastAPI endpoints for pipeline analysis
- **DAG Validation**: Robust cycle detection using Kahn's Algorithm
- **Pydantic Models**: Type-safe data validation and serialization
- **CORS Support**: Cross-origin resource sharing enabled
- **Debug Logging**: Comprehensive logging for development and debugging

## 🛠️ Tech Stack

### Frontend
- **React 18** with hooks and functional components
- **React Flow** for graph visualization and interaction
- **Tailwind CSS** for styling and responsive design
- **TypeScript-ready** architecture
- **State Management**: React Flow's built-in hooks

### Backend
- **FastAPI** for high-performance API development
- **Pydantic** for data validation and serialization
- **Python 3.8+** with modern async/await patterns
- **CORS Middleware** for frontend-backend communication

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+ and pip
- Git

### Backend Setup
```bash
cd backend
python -m venv venv
# On Windows
venv\Scripts\activate
# On macOS/Linux
source venv/bin/activate

pip install fastapi uvicorn pydantic python-multipart
```

### Frontend Setup
```bash
cd frontend
npm install
```

## 🏃‍♂️ Running the Application

### Start Backend Server
```bash
cd backend
python -m uvicorn main:app --reload --port 8000
```

### Start Frontend Server
```bash
cd frontend
npm start
```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 🎯 Usage Guide

### Creating a Pipeline
1. **Drag nodes** from the toolbar to the canvas
2. **Connect nodes** by dragging from source handles to target handles
3. **Configure nodes** by clicking on them and editing their properties
4. **Run pipeline analysis** by clicking "Run Pipeline"
5. **View results** in the alert and live state display

### Supported Node Types

#### Input Node
- **Purpose**: Data entry point for pipelines
- **Handles**: Right-side output only
- **Configuration**: Name and data type (Text/File)

#### Output Node  
- **Purpose**: Data exit point for pipelines
- **Handles**: Left-side input only
- **Configuration**: Name and output type (Text/Image)

#### LLM Node
- **Purpose**: Language model processing
- **Handles**: Two left inputs (system, prompt) + right output
- **Configuration**: Built-in LLM integration

#### Text Node
- **Purpose**: Text processing and variable handling
- **Handles**: Left input + right output
- **Features**: 
  - Variable parsing with `{{variableName}}` syntax
  - Dynamic handle generation for each variable
  - Auto-resizing based on content
  - Syntax highlighting

#### Additional Nodes
- **API Node**: External API integration
- **Math Node**: Mathematical operations
- **Filter Node**: Data filtering and transformation
- **Logger Node**: Logging and debugging
- **Conditional Node**: Conditional logic and branching

## 🔧 API Endpoints

### POST /pipelines/parse
Analyzes a pipeline and returns DAG validation results.

**Request Body:**
```json
{
  "nodes": [
    {
      "id": "string",
      "type": "string"
    }
  ],
  "edges": [
    {
      "source": "string",
      "target": "string"
    }
  ]
}
```

**Response:**
```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

## 🧪 DAG Validation

The backend uses **Kahn's Algorithm** to detect cycles in the pipeline graph:

1. **Build adjacency list** from nodes and edges
2. **Calculate in-degrees** for all nodes
3. **Process nodes** with no incoming edges
4. **Detect cycles** if not all nodes are processed

## 🎨 Design System

### Color Scheme
- **Primary**: Blue gradient for main actions
- **Accent**: Purple gradient for highlights
- **Nodes**: Color-coded by type (Input=blue, Output=purple, LLM=amber, Text=green)
- **Handles**: Black with white border for high visibility

### Layout Principles
- **Consistent spacing**: 4px base unit, 8px, 12px, 16px, 24px scale
- **Flexible containers**: Auto-height with proper overflow handling
- **Responsive design**: Works on various screen sizes
- **Accessibility**: Semantic HTML and ARIA labels

## 🐛 Troubleshooting

### Common Issues

#### Frontend Not Loading
- Check if backend is running on port 8000
- Verify CORS configuration in backend
- Clear browser cache and restart frontend

#### Connection Issues
- Ensure handles are visible (black dots on node edges)
- Check React Flow CSS imports
- Verify node type mappings in ui.js

#### DAG Validation Errors
- Check console for payload logging
- Verify node/edge structure matches Pydantic models
- Ensure all node IDs are unique

### Debug Mode
Enable console logging in browser to see:
- Node/edge state changes
- API request/response details
- DAG validation results

## 📂 Project Structure

```
frontend_technical_assessment/
├── frontend/
│   ├── src/
│   │   ├── nodes/          # React Flow node components
│   │   ├── App.js          # Main application component
│   │   ├── ui.js           # React Flow canvas and UI
│   │   ├── submit.js       # API integration and submission
│   │   ├── toolbar.js      # Node toolbar and drag-drop
│   │   └── index.css       # Global styles and CSS
│   ├── package.json
│   └── public/
├── backend/
│   ├── main.py             # FastAPI application
│   └── requirements.txt    # Python dependencies
├── README.md
└── .gitignore
```

## 🚀 Future Enhancements

- [ ] Real-time collaboration
- [ ] Pipeline templates and presets
- [ ] Advanced node configurations
- [ ] Pipeline execution engine
- [ ] Export/import functionality
- [ ] Dark mode support
- [ ] Mobile responsiveness
- [ ] Performance optimization
- [ ] Unit and integration tests
- [ ] CI/CD pipeline

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions and support, please open an issue on GitHub.

---

**Built with ❤️ using React Flow and FastAPI**
