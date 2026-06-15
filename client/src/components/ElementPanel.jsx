import { useState } from 'react';
import '../styles/ElementPanel.css';

const ELEMENT_TEMPLATES = {
  text: [
    {
      name: '大标题',
      icon: 'H1',
      defaultValues: {
        text: '大标题文字',
        width: 500,
        height: 80,
        style: {
          fontSize: 48,
          fontWeight: 'bold',
          color: '#333333',
          textAlign: 'center',
          lineHeight: 1.2,
          letterSpacing: 2
        }
      }
    },
    {
      name: '副标题',
      icon: 'H2',
      defaultValues: {
        text: '副标题文字',
        width: 400,
        height: 50,
        style: {
          fontSize: 28,
          fontWeight: '600',
          color: '#666666',
          textAlign: 'center',
          lineHeight: 1.3,
          letterSpacing: 1
        }
      }
    },
    {
      name: '正文',
      icon: 'T',
      defaultValues: {
        text: '这里是正文内容，可以输入多行文字描述活动详情、商品信息等内容。',
        width: 500,
        height: 120,
        style: {
          fontSize: 18,
          fontWeight: 'normal',
          color: '#555555',
          textAlign: 'left',
          lineHeight: 1.8,
          letterSpacing: 0
        }
      }
    },
    {
      name: '价格数字',
      icon: '¥',
      defaultValues: {
        text: '¥99',
        width: 200,
        height: 100,
        style: {
          fontSize: 56,
          fontWeight: 'bold',
          color: '#ff6b6b',
          textAlign: 'center',
          lineHeight: 1,
          letterSpacing: 0
        }
      }
    }
  ],
  tag: [
    {
      name: '促销标签',
      icon: '🏷️',
      defaultValues: {
        content: '限时特惠',
        width: 180,
        height: 48,
        style: {
          fontSize: 18,
          fontWeight: 'bold',
          color: '#ffffff',
          backgroundColor: '#ff6b6b',
          borderRadius: 24,
          padding: { top: 10, right: 20, bottom: 10, left: 20 },
          boxShadow: '0 4px 12px rgba(255, 107, 107, 0.4)'
        }
      }
    },
    {
      name: '新品标签',
      icon: '✨',
      defaultValues: {
        content: '新品上市',
        width: 160,
        height: 44,
        style: {
          fontSize: 16,
          fontWeight: 'bold',
          color: '#ffffff',
          backgroundColor: '#a855f7',
          borderRadius: 22,
          padding: { top: 8, right: 18, bottom: 8, left: 18 }
        }
      }
    },
    {
      name: '分类标签',
      icon: '📌',
      defaultValues: {
        content: '精选推荐',
        width: 140,
        height: 40,
        style: {
          fontSize: 14,
          fontWeight: '600',
          color: '#ffffff',
          backgroundColor: '#4ecdc4',
          borderRadius: 20,
          padding: { top: 8, right: 16, bottom: 8, left: 16 }
        }
      }
    },
    {
      name: '爆款标签',
      icon: '🔥',
      defaultValues: {
        content: '爆款热卖',
        width: 160,
        height: 44,
        style: {
          fontSize: 16,
          fontWeight: 'bold',
          color: '#ffffff',
          backgroundColor: '#f97316',
          borderRadius: 22,
          padding: { top: 8, right: 18, bottom: 8, left: 18 },
          boxShadow: '0 4px 12px rgba(249, 115, 22, 0.4)'
        }
      }
    }
  ],
  decoration: [
    {
      name: '圆形装饰',
      icon: '⚪',
      shape: 'circle',
      defaultValues: {
        shape: 'circle',
        width: 80,
        height: 80,
        style: {
          backgroundColor: '#ffd93d',
          borderRadius: '50%',
          opacity: 0.7
        }
      }
    },
    {
      name: '方形装饰',
      icon: '⬛',
      shape: 'rectangle',
      defaultValues: {
        shape: 'rectangle',
        width: 100,
        height: 100,
        style: {
          backgroundColor: '#6bcb77',
          borderRadius: 16,
          opacity: 0.6
        }
      }
    },
    {
      name: '星形装饰',
      icon: '⭐',
      shape: 'star',
      defaultValues: {
        shape: 'star',
        width: 60,
        height: 60,
        style: {
          backgroundColor: '#f9e2af',
          opacity: 0.8
        }
      }
    },
    {
      name: '菱形装饰',
      icon: '🔷',
      shape: 'diamond',
      defaultValues: {
        shape: 'diamond',
        width: 70,
        height: 70,
        style: {
          backgroundColor: '#89b4fa',
          opacity: 0.6
        }
      }
    },
    {
      name: '三角装饰',
      icon: '🔺',
      shape: 'triangle',
      defaultValues: {
        shape: 'triangle',
        width: 80,
        height: 80,
        style: {
          backgroundColor: '#f38ba8',
          opacity: 0.6
        }
      }
    }
  ]
};

const CATEGORY_INFO = {
  text: { name: '文字块', icon: '📝' },
  tag: { name: '活动标签', icon: '🏷️' },
  decoration: { name: '装饰图形', icon: '🎨' }
};

export default function ElementPanel({
  onAddElement,
  elements,
  selectedElementId,
  onSelectElement,
  onDeleteElement,
  onUpdateElement
}) {
  const [expandedCategory, setExpandedCategory] = useState('text');

  const handleAddElement = (type, template) => {
    onAddElement({
      type,
      name: template.name,
      x: 375,
      y: 600,
      ...template.defaultValues
    });
  };

  const handleDragStart = (e, type, template) => {
    e.dataTransfer.setData('application/json', JSON.stringify({
      type,
      name: template.name,
      ...template.defaultValues
    }));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const toggleVisibility = (id, currentVisible) => {
    onUpdateElement(id, { visible: !currentVisible });
  };

  const toggleLock = (id, currentLocked) => {
    onUpdateElement(id, { locked: !currentLocked });
  };

  return (
    <div className="element-panel">
      <div className="panel-section">
        <div className="panel-title">
          <span className="title-icon">➕</span>
          <span>添加元素</span>
        </div>

        {Object.entries(ELEMENT_TEMPLATES).map(([type, templates]) => (
          <div key={type} className="element-category">
            <div
              className={`category-header ${expandedCategory === type ? 'expanded' : ''}`}
              onClick={() => setExpandedCategory(expandedCategory === type ? null : type)}
            >
              <span className="category-arrow">▶</span>
              <span className="category-icon">{CATEGORY_INFO[type].icon}</span>
              <span className="category-name">{CATEGORY_INFO[type].name}</span>
              <span className="category-count">{templates.length}</span>
            </div>

            {expandedCategory === type && (
              <div className="template-grid">
                {templates.map((template, idx) => (
                  <div
                    key={idx}
                    className="template-item"
                    draggable
                    onDragStart={(e) => handleDragStart(e, type, template)}
                    onClick={() => handleAddElement(type, template)}
                    title={`点击添加 或 拖拽到画布`}
                  >
                    <div className="template-icon">{template.icon}</div>
                    <div className="template-name">{template.name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="panel-section">
        <div className="panel-title">
          <span className="title-icon">📋</span>
          <span>图层管理</span>
          <span className="layer-count">{elements.length}</span>
        </div>

        <div className="layer-list">
          {[...elements].reverse().map((element) => (
            <div
              key={element.id}
              className={`layer-item ${selectedElementId === element.id ? 'selected' : ''} ${!element.visible ? 'hidden' : ''}`}
              onClick={() => onSelectElement(element.id)}
            >
              <div className="layer-type-icon">
                {element.type === 'text' ? '📝' : element.type === 'tag' ? '🏷️' : '🎨'}
              </div>
              <div className="layer-info">
                <div className="layer-name">{element.name}</div>
                <div className="layer-type">{element.type}</div>
              </div>
              <div className="layer-actions" onClick={(e) => e.stopPropagation()}>
                <button
                  className={`layer-btn ${element.visible ? 'active' : ''}`}
                  onClick={() => toggleVisibility(element.id, element.visible)}
                  title={element.visible ? '隐藏' : '显示'}
                >
                  {element.visible ? '👁️' : '🚫'}
                </button>
                <button
                  className={`layer-btn ${element.locked ? 'active locked' : ''}`}
                  onClick={() => toggleLock(element.id, element.locked)}
                  title={element.locked ? '解锁' : '锁定'}
                >
                  {element.locked ? '🔒' : '🔓'}
                </button>
                <button
                  className="layer-btn delete"
                  onClick={() => onDeleteElement(element.id)}
                  title="删除"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
