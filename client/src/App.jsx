import { useState, useEffect, useCallback, useRef } from 'react';
import Toolbar from './components/Toolbar.jsx';
import ElementPanel from './components/ElementPanel.jsx';
import Canvas from './components/Canvas.jsx';
import PropertyPanel from './components/PropertyPanel.jsx';
import { useWebSocket } from './hooks/useWebSocket.js';
import './styles/App.css';

export default function App() {
  const { posterState, sendMessage, connectionStatus } = useWebSocket('ws://localhost:8809');
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [canvasScale, setCanvasScale] = useState(0.5);
  const appRef = useRef(null);

  const selectedElement = posterState?.elements?.find(el => el.id === selectedElementId) || null;

  const handleSelectElement = useCallback((id) => {
    if (!isPreviewMode) {
      setSelectedElementId(id);
    }
  }, [isPreviewMode]);

  const handleDeselect = useCallback(() => {
    setSelectedElementId(null);
  }, []);

  const handleUpdateElement = useCallback((id, changes) => {
    sendMessage({
      type: 'UPDATE_ELEMENT',
      payload: { id, changes }
    });
  }, [sendMessage]);

  const handleAddElement = useCallback((elementConfig) => {
    sendMessage({
      type: 'ADD_ELEMENT',
      payload: elementConfig
    });
  }, [sendMessage]);

  const handleDeleteElement = useCallback((id) => {
    sendMessage({
      type: 'DELETE_ELEMENT',
      payload: { id }
    });
    if (selectedElementId === id) {
      setSelectedElementId(null);
    }
  }, [sendMessage, selectedElementId]);

  const handleToggleMode = useCallback((mode) => {
    sendMessage({
      type: 'TOGGLE_MODE',
      payload: mode ? { mode } : {}
    });
  }, [sendMessage]);

  const handleResetPoster = useCallback(() => {
    if (confirm('确定要重置海报到初始状态吗？')) {
      sendMessage({ type: 'RESET_STATE' });
      setSelectedElementId(null);
    }
  }, [sendMessage]);

  useEffect(() => {
    const handleDropAdd = (e) => {
      const data = e.detail;
      if (data && data.type) {
        handleAddElement(data);
      }
    };
    window.addEventListener('addElementFromDrop', handleDropAdd);
    return () => window.removeEventListener('addElementFromDrop', handleDropAdd);
  }, [handleAddElement]);

  if (!posterState) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>正在连接海报渲染服务 (端口 8809)...</p>
        <p className="loading-status">状态: {connectionStatus}</p>
      </div>
    );
  }

  return (
    <div className="app-container" ref={appRef}>
      <Toolbar
        mode={posterState.mode}
        onToggleMode={handleToggleMode}
        isPreviewMode={isPreviewMode}
        onTogglePreview={() => setIsPreviewMode(!isPreviewMode)}
        canvasScale={canvasScale}
        onScaleChange={setCanvasScale}
        onReset={handleResetPoster}
        connectionStatus={connectionStatus}
        posterVersion={posterState.version}
      />

      <div className="main-content">
        {!isPreviewMode && (
          <ElementPanel
            onAddElement={handleAddElement}
            elements={posterState.elements}
            selectedElementId={selectedElementId}
            onSelectElement={handleSelectElement}
            onDeleteElement={handleDeleteElement}
            onUpdateElement={handleUpdateElement}
          />
        )}

        <div className="canvas-wrapper">
          <Canvas
            posterState={posterState}
            selectedElementId={selectedElementId}
            onSelectElement={handleSelectElement}
            onDeselect={handleDeselect}
            onUpdateElement={handleUpdateElement}
            isPreviewMode={isPreviewMode}
            scale={canvasScale}
          />
        </div>

        {!isPreviewMode && (
          <PropertyPanel
            selectedElement={selectedElement}
            onUpdateElement={handleUpdateElement}
            mode={posterState.mode}
          />
        )}
      </div>
    </div>
  );
}
