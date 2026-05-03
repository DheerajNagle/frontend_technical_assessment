// handleStyles.js - Consistent handle styling across all nodes

export const handleStyles = {
  target: {
    width: 12,
    height: 12,
    background: "#000000",
    border: "2px solid #ffffff",
    zIndex: 1000,
    left: -6,
    borderRadius: "50%",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
  },
  source: {
    width: 12,
    height: 12,
    background: "#000000",
    border: "2px solid #ffffff",
    zIndex: 1000,
    right: -6,
    borderRadius: "50%",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
  }
};

export const createHandles = (nodeId, targets = [], sources = []) => ({
  targets: targets.map((target, index) => ({
    id: target.id || `${nodeId}-input-${index}`,
    position: Position.Left,
    top: target.top || "50%",
    style: { ...handleStyles.target, ...target.style }
  })),
  sources: sources.map((source, index) => ({
    id: source.id || `${nodeId}-output-${index}`,
    position: Position.Right,
    top: source.top || "50%",
    style: { ...handleStyles.source, ...source.style }
  }))
});
