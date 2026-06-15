import { useState, useRef, useCallback, useEffect } from 'react';
import PosterElement from './PosterElement.jsx';
import '../styles/Canvas.css';

const RESIZE_HANDLE_SIZE = 10;

export default function Canvas({
  posterState,
  selectedElementId,
  onSelectElement,
  onDeselect,
  onUpdateElement,
  isPreviewMode,
  scale
}) {
  const canvasRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState(null);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [elementStartPos, setElementStartPos] = useState({ x: 0, y: 0 });
  const [elementStartSize, setElementStartSize] = useState({ width: 0, height: 0 });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const { canvas, background, elements, mode } = posterState;

  const getCanvasRelativePos = useCallback((clientX, clientY) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: (clientX - rect.left) / scale,
      y: (clientY - rect.top) / scale
    };
  }, [scale]);

  const handleCanvasMouseDown = useCallback((e) => {
    if (isPreviewMode) return;
    if (e.target === canvasRef.current || e.target.classList.contains('poster-canvas-inner')) {
      onDeselect();
      setIsEditing(false);
      setEditingId(null);
    }
  }, [isPreviewMode, onDeselect]);

  const handleElementMouseDown = useCallback((e, element) => {
    if (isPreviewMode || element.locked) return;
    if (isEditing) return;

    e.stopPropagation();
    e.preventDefault();

    onSelectElement(element.id);

    const pos = getCanvasRelativePos(e.clientX, e.clientY);
    setIsDragging(true);
    setDragStartPos(pos);
    setElementStartPos({ x: element.x, y: element.y });
  }, [isPreviewMode, isEditing, onSelectElement, getCanvasRelativePos]);

  const handleResizeMouseDown = useCallback((e, element, direction) => {
    if (isPreviewMode || element.locked) return;
    e.stopPropagation();
    e.preventDefault();

    const pos = getCanvasRelativePos(e.clientX, e.clientY);
    setIsResizing(true);
    setResizeDirection(direction);
    setDragStartPos(pos);
    setElementStartPos({ x: element.x, y: element.y });
    setElementStartSize({ width: element.width, height: element.height });
  }, [isPreviewMode, getCanvasRelativePos]);

  const handleDoubleClick = useCallback((e, element) => {
    if (isPreviewMode || element.locked) return;
    if (element.type === 'text' || element.type === 'tag') {
      setIsEditing(true);
      setEditingId(element.id);
      setEditingText(element.type === 'text' ? element.text : element.content);
    }
  }, [isPreviewMode]);

  const handleTextChange = useCallback((e) => {
    setEditingText(e.target.value);
  }, []);

  const handleTextBlur = useCallback(() => {
    if (editingId) {
      const element = elements.find(el => el.id === editingId);
      if (element) {
        const field = element.type === 'text' ? 'text' : 'content';
        onUpdateElement(editingId, { [field]: editingText });
      }
    }
    setIsEditing(false);
    setEditingId(null);
    setEditingText('');
  }, [editingId, editingText, elements, onUpdateElement]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey && editingId) {
      handleTextBlur();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditingId(null);
      setEditingText('');
    }
  }, [editingId, handleTextBlur]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging && !isResizing) return;

    const pos = getCanvasRelativePos(e.clientX, e.clientY);
    const deltaX = pos.x - dragStartPos.x;
    const deltaY = pos.y - dragStartPos.y;
    const selectedElement = elements.find(el => el.id === selectedElementId);
    if (!selectedElement) return;

    if (isDragging) {
      let newX = Math.max(0, Math.min(canvas.width, elementStartPos.x + deltaX));
      let newY = Math.max(0, Math.min(canvas.height, elementStartPos.y + deltaY));
      onUpdateElement(selectedElementId, { x: newX, y: newY });
    }

    if (isResizing && resizeDirection) {
      let newWidth = elementStartSize.width;
      let newHeight = elementStartSize.height;
      let newX = elementStartPos.x;
      let newY = elementStartPos.y;

      if (resizeDirection.includes('e')) {
        newWidth = Math.max(20, elementStartSize.width + deltaX);
      }
      if (resizeDirection.includes('w')) {
        const widthDelta = -deltaX;
        newWidth = Math.max(20, elementStartSize.width + widthDelta);
        newX = elementStartPos.x - (newWidth - elementStartSize.width);
      }
      if (resizeDirection.includes('s')) {
        newHeight = Math.max(20, elementStartSize.height + deltaY);
      }
      if (resizeDirection.includes('n')) {
        const heightDelta = -deltaY;
        newHeight = Math.max(20, elementStartSize.height + heightDelta);
        newY = elementStartPos.y - (newHeight - elementStartSize.height);
      }

      onUpdateElement(selectedElementId, {
        x: newX,
        y: newY,
        width: newWidth,
        height: newHeight
      });
    }
  }, [isDragging, isResizing, dragStartPos, elementStartPos, elementStartSize, resizeDirection, elements, selectedElementId, canvas, onUpdateElement, getCanvasRelativePos]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeDirection(null);
  }, []);

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, handleMouseMove, handleMouseUp]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    if (isPreviewMode) return;

    try {
      const data = JSON.parse(e.dataTransfer.getData('application/json'));
      const pos = getCanvasRelativePos(e.clientX, e.clientY);
      const newElement = {
        ...data,
        x: pos.x,
        y: pos.y
      };

      const addEvent = new CustomEvent('addElementFromDrop', { detail: newElement });
      window.dispatchEvent(addEvent);
    } catch (err) {
      console.error('Drop data parse error:', err);
    }
  }, [isPreviewMode, getCanvasRelativePos]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  const canvasStyle = {
    width: `${canvas.width}px`,
    height: `${canvas.height}px`,
    transform: `scale(${scale})`,
    transformOrigin: 'center center'
  };

  const getBackgroundStyle = () => {
    if (background?.type === 'gradient') {
      return {
        background: `linear-gradient(${background.direction}, ${background.colors.join(', ')})`
      };
    }
    if (background?.type === 'solid') {
      return { backgroundColor: background.color };
    }
    return { backgroundColor: '#ffffff' };
  };

  const resizeHandles = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];

  return (
    <div className="canvas-container" ref={canvasRef}>
      <div
        className="poster-canvas"
        style={{
          ...canvasStyle,
          ...getBackgroundStyle()
        }}
        onMouseDown={handleCanvasMouseDown}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="poster-canvas-inner">
          {elements.map((element) => (
            <div key={element.id} style={{ position: 'relative' }}>
              <PosterElement
                element={element}
                isSelected={selectedElementId === element.id}
                onMouseDown={(e) => handleElementMouseDown(e, element)}
                onDoubleClick={(e) => handleDoubleClick(e, element)}
                onResizeMouseDown={(e, direction) => handleResizeMouseDown(e, element, direction)}
                showHandles={selectedElementId === element.id && !isPreviewMode && !element.locked}
                isPreviewMode={isPreviewMode}
                isEditing={isEditing && editingId === element.id}
                editingText={editingText}
                onTextChange={handleTextChange}
                onTextBlur={handleTextBlur}
                onKeyDown={handleKeyDown}
                mode={mode}
              />
            </div>
          ))}
        </div>

        {!isPreviewMode && (
          <div className="canvas-info">
            <span className="info-badge">
              {canvas.width} × {canvas.height} px
            </span>
            <span className="info-badge mode-badge">
              {mode === 'day' ? '☀️ 日间' : '🌙 夜间'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
