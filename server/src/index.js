const express = require('express');
const http = require('http');
const cors = require('cors');
const { WebSocketServer } = require('ws');
const { v4: uuidv4 } = require('uuid');
const { defaultPosterConfig, calculateStyles } = require('./config/posterConfig');

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const PORT = 8809;

app.use(cors());
app.use(express.json());

let posterState = JSON.parse(JSON.stringify(defaultPosterConfig));

const broadcastState = (excludeClient = null) => {
  const message = JSON.stringify({
    type: 'STATE_UPDATE',
    payload: posterState,
    timestamp: Date.now()
  });
  
  wss.clients.forEach(client => {
    if (client !== excludeClient && client.readyState === 1) {
      client.send(message);
    }
  });
};

wss.on('connection', (ws, req) => {
  console.log('[WS] 新客户端连接');
  
  ws.send(JSON.stringify({
    type: 'INIT_STATE',
    payload: posterState
  }));

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());
      handleClientMessage(ws, message);
    } catch (e) {
      console.error('[WS] 消息解析错误:', e);
    }
  });

  ws.on('close', () => {
    console.log('[WS] 客户端断开连接');
  });
});

const handleClientMessage = (ws, message) => {
  switch (message.type) {
    case 'UPDATE_ELEMENT':
      handleUpdateElement(message.payload, ws);
      break;
    case 'ADD_ELEMENT':
      handleAddElement(message.payload, ws);
      break;
    case 'DELETE_ELEMENT':
      handleDeleteElement(message.payload, ws);
      break;
    case 'REORDER_ELEMENTS':
      handleReorderElements(message.payload, ws);
      break;
    case 'UPDATE_POSTER':
      handleUpdatePoster(message.payload, ws);
      break;
    case 'TOGGLE_MODE':
      handleToggleMode(message.payload, ws);
      break;
    case 'REQUEST_STATE':
      ws.send(JSON.stringify({ type: 'INIT_STATE', payload: posterState }));
      break;
    case 'RESET_STATE':
      posterState = JSON.parse(JSON.stringify(defaultPosterConfig));
      broadcastState(null);
      break;
    default:
      console.log('[WS] 未知消息类型:', message.type);
  }
};

const handleUpdateElement = (payload, ws) => {
  const { id, changes } = payload;
  const element = posterState.elements.find(el => el.id === id);
  if (element) {
    Object.assign(element, changes);
    if (changes.style || changes.text || changes.content) {
      element.computedStyle = calculateStyles(element, posterState.mode);
    }
    posterState.version++;
    posterState.updatedAt = new Date().toISOString();
    broadcastState(ws);
  }
};

const handleAddElement = (payload, ws) => {
  const newElement = {
    id: uuidv4(),
    type: payload.type,
    name: payload.name || `元素-${posterState.elements.length + 1}`,
    x: payload.x || 50,
    y: payload.y || 50,
    width: payload.width || 200,
    height: payload.height || 80,
    rotation: 0,
    zIndex: posterState.elements.length,
    visible: true,
    locked: false,
    ...payload.defaultValues
  };
  
  if (newElement.type === 'text') {
    newElement.text = payload.defaultValues?.text || '双击编辑文字';
    newElement.style = {
      fontSize: 24,
      fontFamily: 'sans-serif',
      fontWeight: 'normal',
      fontStyle: 'normal',
      textDecoration: 'none',
      color: '#333333',
      textAlign: 'left',
      lineHeight: 1.5,
      letterSpacing: 0,
      backgroundColor: 'transparent',
      padding: { top: 0, right: 0, bottom: 0, left: 0 },
      borderRadius: 0,
      ...payload.defaultValues?.style
    };
  } else if (newElement.type === 'tag') {
    newElement.content = payload.defaultValues?.content || '活动标签';
    newElement.style = {
      fontSize: 14,
      fontFamily: 'sans-serif',
      fontWeight: 'bold',
      color: '#ffffff',
      backgroundColor: '#ff6b6b',
      borderRadius: 20,
      padding: { top: 8, right: 16, bottom: 8, left: 16 },
      textAlign: 'center',
      border: 'none',
      ...payload.defaultValues?.style
    };
  } else if (newElement.type === 'decoration') {
    newElement.shape = payload.defaultValues?.shape || 'circle';
    newElement.style = {
      backgroundColor: '#ffd93d',
      borderRadius: 0,
      border: 'none',
      opacity: 0.8,
      ...payload.defaultValues?.style
    };
  }
  
  newElement.computedStyle = calculateStyles(newElement, posterState.mode);
  posterState.elements.push(newElement);
  posterState.version++;
  posterState.updatedAt = new Date().toISOString();
  broadcastState(ws);
  
  ws.send(JSON.stringify({
    type: 'ELEMENT_ADDED',
    payload: newElement
  }));
};

const handleDeleteElement = (payload, ws) => {
  const { id } = payload;
  const index = posterState.elements.findIndex(el => el.id === id);
  if (index > -1) {
    posterState.elements.splice(index, 1);
    posterState.version++;
    posterState.updatedAt = new Date().toISOString();
    broadcastState(ws);
  }
};

const handleReorderElements = (payload, ws) => {
  const { elementIds } = payload;
  const idSet = new Set(elementIds);
  const remaining = posterState.elements.filter(el => !idSet.has(el.id));
  const reordered = elementIds
    .map(id => posterState.elements.find(el => el.id === id))
    .filter(Boolean);
  
  posterState.elements = [...remaining, ...reordered];
  posterState.elements.forEach((el, idx) => el.zIndex = idx);
  posterState.version++;
  posterState.updatedAt = new Date().toISOString();
  broadcastState(ws);
};

const handleUpdatePoster = (payload, ws) => {
  Object.assign(posterState, payload);
  if (payload.mode || payload.background) {
    posterState.elements.forEach(el => {
      el.computedStyle = calculateStyles(el, posterState.mode);
    });
  }
  posterState.version++;
  posterState.updatedAt = new Date().toISOString();
  broadcastState(ws);
};

const handleToggleMode = (payload, ws) => {
  const mode = payload?.mode || (posterState.mode === 'day' ? 'night' : 'day');
  posterState.mode = mode;
  
  if (mode === 'night') {
    posterState.background = {
      type: 'gradient',
      colors: ['#1a1a2e', '#16213e'],
      direction: 'to bottom'
    };
  } else {
    posterState.background = {
      type: 'gradient',
      colors: ['#ffffff', '#f8f9fa'],
      direction: 'to bottom'
    };
  }
  
  posterState.elements.forEach(el => {
    el.computedStyle = calculateStyles(el, mode);
  });
  posterState.version++;
  posterState.updatedAt = new Date().toISOString();
  broadcastState(ws);
};

app.get('/api/config', (req, res) => {
  res.json({
    success: true,
    data: posterState
  });
});

app.get('/api/styles/:elementId', (req, res) => {
  const element = posterState.elements.find(el => el.id === req.params.elementId);
  if (!element) {
    return res.status(404).json({ success: false, error: '元素不存在' });
  }
  res.json({
    success: true,
    data: {
      element,
      computedStyle: calculateStyles(element, posterState.mode)
    }
  });
});

app.post('/api/render/css', (req, res) => {
  const { elements, mode, background } = req.body;
  const css = generateFullCSS(elements || posterState.elements, mode || posterState.mode, background || posterState.background);
  res.json({ success: true, css });
});

app.get('/api/modes', (req, res) => {
  res.json({
    success: true,
    data: {
      day: {
        name: '日间门店',
        background: { type: 'gradient', colors: ['#ffffff', '#f8f9fa'], direction: 'to bottom' },
        textColor: '#333333',
        accentColor: '#ff6b6b'
      },
      night: {
        name: '夜间门店',
        background: { type: 'gradient', colors: ['#1a1a2e', '#16213e'], direction: 'to bottom' },
        textColor: '#ffffff',
        accentColor: '#ffd93d'
      }
    }
  });
});

const generateFullCSS = (elements, mode, background) => {
  let css = `.poster-canvas {`;
  
  if (background?.type === 'gradient') {
    css += `background: linear-gradient(${background.direction}, ${background.colors.join(', ')});`;
  } else if (background?.type === 'solid') {
    css += `background-color: ${background.color};`;
  } else if (background?.type === 'image') {
    css += `background-image: url(${background.imageUrl}); background-size: cover; background-position: center;`;
  }
  
  css += `}\n\n`;
  
  elements.forEach(el => {
    const computed = calculateStyles(el, mode);
    css += `.element-${el.id} {`;
    css += `position: absolute; left: ${el.x}px; top: ${el.y}px; width: ${el.width}px; height: ${el.height}px;`;
    css += `z-index: ${el.zIndex}; transform: rotate(${el.rotation}deg);`;
    
    for (const [key, value] of Object.entries(computed)) {
      if (value !== undefined && value !== null) {
        const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        css += `${cssKey}: ${value};`;
      }
    }
    css += `}\n\n`;
  });
  
  return css;
};

server.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`  海报渲染服务已启动`);
  console.log(`  HTTP 端口: ${PORT}`);
  console.log(`  WebSocket: ws://localhost:${PORT}`);
  console.log(`  API 文档:`);
  console.log(`    - GET  /api/config          获取海报配置`);
  console.log(`    - GET  /api/styles/:id      获取元素样式`);
  console.log(`    - GET  /api/modes           获取模式配置`);
  console.log(`    - POST /api/render/css      生成CSS`);
  console.log(`========================================\n`);
});
