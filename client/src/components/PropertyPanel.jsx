import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import '../styles/PropertyPanel.css';

const FONT_FAMILIES = [
  { value: 'sans-serif', label: '无衬线体' },
  { value: 'serif', label: '衬线体' },
  { value: 'monospace', label: '等宽字体' },
  { value: '"PingFang SC", sans-serif', label: '苹方' },
  { value: '"Microsoft YaHei", sans-serif', label: '微软雅黑' },
  { value: '"SimHei", sans-serif', label: '黑体' },
  { value: '"SimSun", serif', label: '宋体' },
  { value: '"KaiTi", serif', label: '楷体' }
];

const FONT_WEIGHTS = [
  { value: 'normal', label: '常规' },
  { value: '300', label: '细体' },
  { value: '500', label: '中等' },
  { value: '600', label: '半粗' },
  { value: 'bold', label: '粗体' },
  { value: '800', label: '特粗' }
];

export default function PropertyPanel({ selectedElement, onUpdateElement, mode }) {
  const [activeColorPicker, setActiveColorPicker] = useState(null);

  if (!selectedElement) {
    return (
      <div className="property-panel">
        <div className="empty-state">
          <div className="empty-icon">🎯</div>
          <p className="empty-title">选择一个元素</p>
          <p className="empty-desc">点击画布中的元素或从左侧图层列表选择，即可编辑其属性</p>
          <div className="empty-tips">
            <div className="tip-item">
              <span className="tip-icon">💡</span>
              <span>拖拽元素自由排版</span>
            </div>
            <div className="tip-item">
              <span className="tip-icon">💡</span>
              <span>双击文字快速编辑</span>
            </div>
            <div className="tip-item">
              <span className="tip-icon">💡</span>
              <span>拖拽角落调整尺寸</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const updateStyle = (changes) => {
    onUpdateElement(selectedElement.id, {
      style: { ...selectedElement.style, ...changes }
    });
  };

  const updatePosition = (changes) => {
    onUpdateElement(selectedElement.id, changes);
  };

  const renderColorPicker = (colorValue, onChange, label) => (
    <div className="color-field">
      <div className="color-label-row">
        <span className="field-label">{label}</span>
        <input
          type="text"
          className="color-input"
          value={colorValue || '#000000'}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <div
        className="color-preview"
        style={{ backgroundColor: colorValue || 'transparent' }}
        onClick={() => setActiveColorPicker(activeColorPicker === label ? null : label)}
      >
        {!colorValue || colorValue === 'transparent' ? (
          <span className="transparent-hint">透明</span>
        ) : null}
      </div>
      {activeColorPicker === label && (
        <div className="color-picker-popup">
          <HexColorPicker
            color={colorValue === 'transparent' ? '#ffffff' : colorValue || '#ffffff'}
            onChange={onChange}
          />
          <div className="picker-actions">
            <button className="picker-btn" onClick={() => onChange('transparent')}>
              透明
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderAlignButtons = (currentAlign, onChange) => (
    <div className="align-buttons">
      <button
        className={`align-btn ${currentAlign === 'left' ? 'active' : ''}`}
        onClick={() => onChange('left')}
        title="左对齐"
      >
        ⬅
      </button>
      <button
        className={`align-btn ${currentAlign === 'center' ? 'active' : ''}`}
        onClick={() => onChange('center')}
        title="居中对齐"
      >
        ⬌
      </button>
      <button
        className={`align-btn ${currentAlign === 'right' ? 'active' : ''}`}
        onClick={() => onChange('right')}
        title="右对齐"
      >
        ➡
      </button>
    </div>
  );

  const style = selectedElement.style || {};

  return (
    <div className="property-panel" onClick={() => setActiveColorPicker(null)}>
      <div className="panel-header">
        <div className="header-title">
          <span className="element-icon">
            {selectedElement.type === 'text' ? '📝' : selectedElement.type === 'tag' ? '🏷️' : '🎨'}
          </span>
          <div className="header-text">
            <div className="element-name">{selectedElement.name}</div>
            <div className="element-type-label">
              {selectedElement.type === 'text' ? '文字块' : selectedElement.type === 'tag' ? '活动标签' : '装饰图形'}
            </div>
          </div>
        </div>
        <div className="header-status">
          {selectedElement.locked && <span className="status-tag locked">🔒 已锁定</span>}
          {!selectedElement.visible && <span className="status-tag hidden">🚫 已隐藏</span>}
        </div>
      </div>

      <div className="panel-scroll">
        <div className="section">
          <div className="section-title">位置与尺寸</div>
          <div className="grid-2">
            <div className="field">
              <label>X 坐标</label>
              <input
                type="number"
                value={Math.round(selectedElement.x)}
                onChange={(e) => updatePosition({ x: Number(e.target.value) })}
              />
            </div>
            <div className="field">
              <label>Y 坐标</label>
              <input
                type="number"
                value={Math.round(selectedElement.y)}
                onChange={(e) => updatePosition({ y: Number(e.target.value) })}
              />
            </div>
            <div className="field">
              <label>宽度</label>
              <input
                type="number"
                value={Math.round(selectedElement.width)}
                onChange={(e) => updatePosition({ width: Number(e.target.value) })}
              />
            </div>
            <div className="field">
              <label>高度</label>
              <input
                type="number"
                value={Math.round(selectedElement.height)}
                onChange={(e) => updatePosition({ height: Number(e.target.value) })}
              />
            </div>
          </div>
          <div className="field full-width">
            <label>旋转角度 (°)</label>
            <input
              type="range"
              min="0"
              max="360"
              value={selectedElement.rotation || 0}
              onChange={(e) => updatePosition({ rotation: Number(e.target.value) })}
            />
            <span className="range-value">{selectedElement.rotation || 0}°</span>
          </div>
        </div>

        {(selectedElement.type === 'text' || selectedElement.type === 'tag') && (
          <div className="section">
            <div className="section-title">字体设置</div>

            <div className="field full-width">
              <label>字体</label>
              <select
                value={style.fontFamily || 'sans-serif'}
                onChange={(e) => updateStyle({ fontFamily: e.target.value })}
              >
                {FONT_FAMILIES.map(f => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </select>
            </div>

            <div className="grid-2">
              <div className="field">
                <label>字号</label>
                <input
                  type="number"
                  min="8"
                  max="200"
                  value={style.fontSize || 16}
                  onChange={(e) => updateStyle({ fontSize: Number(e.target.value) })}
                />
              </div>
              <div className="field">
                <label>字重</label>
                <select
                  value={style.fontWeight || 'normal'}
                  onChange={(e) => updateStyle({ fontWeight: e.target.value })}
                >
                  {FONT_WEIGHTS.map(f => (
                    <option key={f.value} value={f.value}>{f.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div className="field">
                <label>行高</label>
                <input
                  type="number"
                  step="0.1"
                  min="0.5"
                  max="5"
                  value={style.lineHeight || 1.5}
                  onChange={(e) => updateStyle({ lineHeight: Number(e.target.value) })}
                />
              </div>
              <div className="field">
                <label>字距 (px)</label>
                <input
                  type="number"
                  step="1"
                  min="-5"
                  max="50"
                  value={style.letterSpacing || 0}
                  onChange={(e) => updateStyle({ letterSpacing: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="field full-width">
              <label>字体样式</label>
              <div className="style-buttons">
                <button
                  className={`style-btn ${style.fontWeight === 'bold' ? 'active' : ''}`}
                  onClick={() => updateStyle({ fontWeight: style.fontWeight === 'bold' ? 'normal' : 'bold' })}
                >
                  <strong>B</strong>
                </button>
                <button
                  className={`style-btn italic ${style.fontStyle === 'italic' ? 'active' : ''}`}
                  onClick={() => updateStyle({ fontStyle: style.fontStyle === 'italic' ? 'normal' : 'italic' })}
                >
                  <em>I</em>
                </button>
                <button
                  className={`style-btn underline ${style.textDecoration === 'underline' ? 'active' : ''}`}
                  onClick={() => updateStyle({ textDecoration: style.textDecoration === 'underline' ? 'none' : 'underline' })}
                >
                  <u>U</u>
                </button>
                <button
                  className={`style-btn line-through ${style.textDecoration === 'line-through' ? 'active' : ''}`}
                  onClick={() => updateStyle({ textDecoration: style.textDecoration === 'line-through' ? 'none' : 'line-through' })}
                >
                  <s>S</s>
                </button>
              </div>
            </div>

            <div className="field full-width">
              <label>文本对齐</label>
              {renderAlignButtons(style.textAlign || 'left', (val) => updateStyle({ textAlign: val }))}
            </div>

            {selectedElement.type === 'text' && (
              <div className="field full-width">
                <label>文字内容</label>
                <textarea
                  value={selectedElement.text || ''}
                  onChange={(e) => onUpdateElement(selectedElement.id, { text: e.target.value })}
                  rows={3}
                />
              </div>
            )}

            {selectedElement.type === 'tag' && (
              <div className="field full-width">
                <label>标签内容</label>
                <input
                  type="text"
                  value={selectedElement.content || ''}
                  onChange={(e) => onUpdateElement(selectedElement.id, { content: e.target.value })}
                />
              </div>
            )}
          </div>
        )}

        <div className="section">
          <div className="section-title">配色方案</div>

          {(selectedElement.type === 'text' || selectedElement.type === 'tag') && (
            <div onClick={(e) => e.stopPropagation()}>
              {renderColorPicker(
                mode === 'night' && (style.color === '#333333' || style.color === '#666666' || style.color === '#888888')
                  ? style.color === '#333333' ? '#ffffff' : style.color === '#666666' ? '#cccccc' : '#aaaaaa'
                  : style.color || '#333333',
                (val) => updateStyle({ color: val }),
                '文字颜色'
              )}
            </div>
          )}

          <div onClick={(e) => e.stopPropagation()}>
            {renderColorPicker(
              style.backgroundColor || 'transparent',
              (val) => updateStyle({ backgroundColor: val }),
              '背景颜色'
            )}
          </div>

          {selectedElement.type === 'decoration' && (
            <div onClick={(e) => e.stopPropagation()}>
              {renderColorPicker(
                style.backgroundColor || '#ffd93d',
                (val) => updateStyle({ backgroundColor: val }),
                '图形颜色'
              )}
            </div>
          )}
        </div>

        <div className="section">
          <div className="section-title">外观样式</div>

          <div className="field full-width">
            <label>圆角 (px)</label>
            <input
              type="range"
              min="0"
              max="100"
              value={typeof style.borderRadius === 'number' ? style.borderRadius : 0}
              onChange={(e) => updateStyle({ borderRadius: Number(e.target.value) })}
            />
            <span className="range-value">{typeof style.borderRadius === 'number' ? style.borderRadius : 0}px</span>
          </div>

          {selectedElement.type === 'decoration' && (
            <div className="field full-width">
              <label>图形形状</label>
              <div className="shape-buttons">
                {[
                  { shape: 'circle', icon: '⚪', label: '圆形' },
                  { shape: 'rectangle', icon: '⬜', label: '方形' },
                  { shape: 'star', icon: '⭐', label: '星形' },
                  { shape: 'diamond', icon: '🔷', label: '菱形' },
                  { shape: 'triangle', icon: '🔺', label: '三角' }
                ].map(({ shape, icon, label }) => (
                  <button
                    key={shape}
                    className={`shape-btn ${selectedElement.shape === shape ? 'active' : ''}`}
                    onClick={() => onUpdateElement(selectedElement.id, { shape })}
                    title={label}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(selectedElement.type === 'decoration') && (
            <div className="field full-width">
              <label>不透明度</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={style.opacity !== undefined ? style.opacity : 1}
                onChange={(e) => updateStyle({ opacity: Number(e.target.value) })}
              />
              <span className="range-value">{Math.round((style.opacity || 1) * 100)}%</span>
            </div>
          )}
        </div>

        <div className="section">
          <div className="section-title">内边距</div>
          <div className="grid-4">
            <div className="field">
              <label>上</label>
              <input
                type="number"
                min="0"
                value={style.padding?.top || 0}
                onChange={(e) => updateStyle({
                  padding: { ...style.padding, top: Number(e.target.value) }
                })}
              />
            </div>
            <div className="field">
              <label>右</label>
              <input
                type="number"
                min="0"
                value={style.padding?.right || 0}
                onChange={(e) => updateStyle({
                  padding: { ...style.padding, right: Number(e.target.value) }
                })}
              />
            </div>
            <div className="field">
              <label>下</label>
              <input
                type="number"
                min="0"
                value={style.padding?.bottom || 0}
                onChange={(e) => updateStyle({
                  padding: { ...style.padding, bottom: Number(e.target.value) }
                })}
              />
            </div>
            <div className="field">
              <label>左</label>
              <input
                type="number"
                min="0"
                value={style.padding?.left || 0}
                onChange={(e) => updateStyle({
                  padding: { ...style.padding, left: Number(e.target.value) }
                })}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
