import '../styles/Toolbar.css';

export default function Toolbar({
  mode,
  onToggleMode,
  isPreviewMode,
  onTogglePreview,
  canvasScale,
  onScaleChange,
  onReset,
  connectionStatus,
  posterVersion
}) {
  const statusColor = {
    connected: '#a6e3a1',
    connecting: '#f9e2af',
    reconnecting: '#f9e2af',
    disconnected: '#f38ba8',
    error: '#f38ba8'
  }[connectionStatus] || '#a6adc8';

  const statusText = {
    connected: '已连接',
    connecting: '连接中',
    reconnecting: '重连中',
    disconnected: '已断开',
    error: '连接错误'
  }[connectionStatus] || '未知';

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <div className="logo">
          <span className="logo-icon">🎨</span>
          <span className="logo-text">海报编辑器</span>
        </div>
        <div className="connection-status">
          <span className="status-dot" style={{ background: statusColor }}></span>
          <span className="status-text">{statusText}</span>
          <span className="port-info">(8809 渲染服务)</span>
        </div>
        <div className="version-info">
          v.{posterVersion}
        </div>
      </div>

      <div className="toolbar-center">
        <div className="mode-switcher">
          <button
            className={`mode-btn ${mode === 'day' ? 'active day' : ''}`}
            onClick={() => onToggleMode('day')}
          >
            <span className="mode-icon">☀️</span>
            <span>日间门店</span>
          </button>
          <button
            className={`mode-btn ${mode === 'night' ? 'active night' : ''}`}
            onClick={() => onToggleMode('night')}
          >
            <span className="mode-icon">🌙</span>
            <span>夜间门店</span>
          </button>
        </div>

        <div className="scale-control">
          <button
            className="scale-btn"
            onClick={() => onScaleChange(Math.max(0.2, canvasScale - 0.1))}
          >
            −
          </button>
          <div className="scale-value">{Math.round(canvasScale * 100)}%</div>
          <button
            className="scale-btn"
            onClick={() => onScaleChange(Math.min(2, canvasScale + 0.1))}
          >
            +
          </button>
          <button
            className="scale-btn reset-scale"
            onClick={() => onScaleChange(0.5)}
            title="重置缩放"
          >
            1:1
          </button>
        </div>
      </div>

      <div className="toolbar-right">
        <button
          className={`action-btn preview-btn ${isPreviewMode ? 'active' : ''}`}
          onClick={onTogglePreview}
        >
          <span className="btn-icon">{isPreviewMode ? '✏️' : '👁️'}</span>
          <span>{isPreviewMode ? '编辑模式' : '预览模式'}</span>
        </button>
        <button
          className="action-btn reset-btn"
          onClick={onReset}
          title="重置为初始模板"
        >
          <span className="btn-icon">🔄</span>
          <span>重置</span>
        </button>
      </div>
    </div>
  );
}
