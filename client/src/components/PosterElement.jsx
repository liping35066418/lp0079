import { useRef, useEffect } from 'react';
import '../styles/Canvas.css';

const RESIZE_HANDLE_SIZE = 10;

export default function PosterElement({
  element,
  isSelected,
  onMouseDown,
  onDoubleClick,
  onResizeMouseDown,
  showHandles,
  isPreviewMode,
  isEditing,
  editingText,
  onTextChange,
  onTextBlur,
  onKeyDown,
  mode
}) {
  const textareaRef = useRef(null);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
    }
  }, [isEditing]);

  const baseStyle = {
    position: 'absolute',
    left: `${element.x}px`,
    top: `${element.y}px`,
    width: `${element.width}px`,
    height: `${element.height}px`,
    zIndex: element.zIndex,
    transform: `translate(-50%, -50%) rotate(${element.rotation}deg)`,
    cursor: isPreviewMode ? 'default' : element.locked ? 'not-allowed' : 'move',
    userSelect: isPreviewMode || isEditing ? 'auto' : 'none',
    opacity: element.visible ? 1 : 0.3,
    transition: isEditing ? 'none' : 'box-shadow 0.15s ease',
    ...(element.computedStyle || {})
  };

  const content = () => {
    if (element.type === 'text') {
      if (isEditing) {
        const textareaStyle = {
          ...baseStyle,
          position: 'absolute',
          width: '100%',
          height: '100%',
          left: '50%',
          top: '50%',
          background: 'rgba(137, 180, 250, 0.08)',
          border: '2px dashed #89b4fa',
          borderRadius: '4px',
          padding: element.style?.padding ? `${element.style.padding.top || 0}px ${element.style.padding.right || 0}px ${element.style.padding.bottom || 0}px ${element.style.padding.left || 0}px` : 0,
          resize: 'none',
          outline: 'none',
          fontSize: baseStyle.fontSize,
          fontFamily: baseStyle.fontFamily,
          fontWeight: baseStyle.fontWeight,
          fontStyle: baseStyle.fontStyle,
          textDecoration: baseStyle.textDecoration,
          color: mode === 'night' ? (element.style?.color === '#333333' ? '#ffffff' : element.style?.color === '#666666' ? '#cccccc' : element.style?.color === '#888888' ? '#aaaaaa' : element.style?.color) : element.style?.color,
          textAlign: baseStyle.textAlign,
          lineHeight: baseStyle.lineHeight,
          letterSpacing: baseStyle.letterSpacing,
          zIndex: element.zIndex + 1000,
          transform: 'translate(-50%, -50%) rotate(0deg)',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word'
        };
        return (
          <div style={{
            position: 'absolute',
            left: `${element.x}px`,
            top: `${element.y}px`,
            width: `${element.width}px`,
            height: `${element.height}px`,
            zIndex: element.zIndex + 1000
          }}>
            <textarea
              ref={textareaRef}
              value={editingText}
              onChange={onTextChange}
              onBlur={onTextBlur}
              onKeyDown={onKeyDown}
              style={textareaStyle}
            />
          </div>
        );
      }
      return element.text;
    }

    if (element.type === 'tag') {
      if (isEditing) {
        return (
          <div style={{
            position: 'absolute',
            left: `${element.x}px`,
            top: `${element.y}px`,
            width: `${element.width}px`,
            height: `${element.height}px`,
            zIndex: element.zIndex + 1000
          }}>
            <input
              ref={textareaRef}
              value={editingText}
              onChange={onTextChange}
              onBlur={onTextBlur}
              onKeyDown={onKeyDown}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                left: '50%',
                top: '50%',
                background: 'rgba(137, 180, 250, 0.08)',
                border: '2px dashed #89b4fa',
                borderRadius: `${element.style?.borderRadius || 20}px`,
                padding: element.style?.padding ? `${element.style.padding.top || 0}px ${element.style.padding.right || 0}px ${element.style.padding.bottom || 0}px ${element.style.padding.left || 0}px` : 0,
                outline: 'none',
                fontSize: `${element.style?.fontSize || 14}px`,
                fontFamily: element.style?.fontFamily || 'sans-serif',
                fontWeight: element.style?.fontWeight || 'bold',
                color: element.style?.color || '#ffffff',
                backgroundColor: element.style?.backgroundColor || '#ff6b6b',
                textAlign: 'center',
                zIndex: element.zIndex + 1000,
                transform: 'translate(-50%, -50%) rotate(0deg)'
              }}
            />
          </div>
        );
      }
      return element.content;
    }

    if (element.type === 'decoration') {
      return null;
    }

    return null;
  };

  const outerStyle = {
    ...baseStyle,
    boxShadow: isSelected && !isPreviewMode
      ? '0 0 0 2px #89b4fa, 0 0 0 4px rgba(137, 180, 250, 0.3)'
      : 'none'
  };

  const resizeHandles = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];

  const getHandleStyle = (direction) => {
    const style = {
      position: 'absolute',
      width: `${RESIZE_HANDLE_SIZE}px`,
      height: `${RESIZE_HANDLE_SIZE}px`,
      backgroundColor: '#ffffff',
      border: '2px solid #89b4fa',
      borderRadius: '2px',
      zIndex: element.zIndex + 500,
      boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
    };

    const offset = `-${RESIZE_HANDLE_SIZE / 2}px`;
    const cornerOffset = `-${RESIZE_HANDLE_SIZE / 2}px`;

    switch (direction) {
      case 'nw':
        return { ...style, left: cornerOffset, top: cornerOffset, cursor: 'nwse-resize' };
      case 'n':
        return { ...style, left: '50%', top: cornerOffset, marginLeft: offset, cursor: 'ns-resize' };
      case 'ne':
        return { ...style, right: cornerOffset, top: cornerOffset, cursor: 'nesw-resize' };
      case 'e':
        return { ...style, right: cornerOffset, top: '50%', marginTop: offset, cursor: 'ew-resize' };
      case 'se':
        return { ...style, right: cornerOffset, bottom: cornerOffset, cursor: 'nwse-resize' };
      case 's':
        return { ...style, left: '50%', bottom: cornerOffset, marginLeft: offset, cursor: 'ns-resize' };
      case 'sw':
        return { ...style, left: cornerOffset, bottom: cornerOffset, cursor: 'nesw-resize' };
      case 'w':
        return { ...style, left: cornerOffset, top: '50%', marginTop: offset, cursor: 'ew-resize' };
      default:
        return style;
    }
  };

  return (
    <>
      <div
        style={outerStyle}
        onMouseDown={onMouseDown}
        onDoubleClick={onDoubleClick}
        className={`poster-element ${element.type}-element ${isSelected ? 'selected' : ''}`}
      >
        {content()}

        {showHandles && !isEditing && (
          <>
            {resizeHandles.map(dir => (
              <div
                key={dir}
                style={getHandleStyle(dir)}
                onMouseDown={(e) => onResizeMouseDown(e, dir)}
              />
            ))}
          </>
        )}
      </div>

      {isEditing && (element.type === 'text' || element.type === 'tag') && content()}
    </>
  );
}
