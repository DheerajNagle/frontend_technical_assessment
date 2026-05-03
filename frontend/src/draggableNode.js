// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const getNodeIcon = () => {
      const iconMap = {
        'customInput': '📥',
        'customOutput': '📤', 
        'llm': '🤖',
        'text': '📝',
        'api': '🌐',
        'math': '🔢',
        'filter': '🔍',
        'logger': '📋',
        'conditional': '🔀'
      };
      return iconMap[type] || '📦';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        draggable
      >
        <div className="draggable-node min-w-[80px] h-[60px] px-3 py-2">
          <div className="text-2xl mb-1">{getNodeIcon()}</div>
          <div className="text-xs font-medium text-white/90">{label}</div>
        </div>
      </div>
    );
  };
  