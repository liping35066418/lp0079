const POSTER_WIDTH = 750;
const POSTER_HEIGHT = 1334;

const defaultPosterConfig = {
  version: 1,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  mode: 'day',
  canvas: {
    width: POSTER_WIDTH,
    height: POSTER_HEIGHT,
    standard: 'iPhone SE (竖版海报标准)',
    scale: 1
  },
  background: {
    type: 'gradient',
    colors: ['#ffffff', '#f8f9fa'],
    direction: 'to bottom'
  },
  elements: [
    {
      id: 'store-title',
      type: 'text',
      name: '门店标题',
      x: 375,
      y: 80,
      width: 600,
      height: 80,
      rotation: 0,
      zIndex: 1,
      visible: true,
      locked: false,
      text: '星光便利店',
      style: {
        fontSize: 48,
        fontFamily: 'sans-serif',
        fontWeight: 'bold',
        fontStyle: 'normal',
        textDecoration: 'none',
        color: '#333333',
        textAlign: 'center',
        lineHeight: 1.2,
        letterSpacing: 4,
        backgroundColor: 'transparent',
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        borderRadius: 0
      }
    },
    {
      id: 'promo-tag',
      type: 'tag',
      name: '促销标签',
      x: 375,
      y: 200,
      width: 200,
      height: 50,
      rotation: 0,
      zIndex: 2,
      visible: true,
      locked: false,
      content: '限时特惠',
      style: {
        fontSize: 20,
        fontFamily: 'sans-serif',
        fontWeight: 'bold',
        color: '#ffffff',
        backgroundColor: '#ff6b6b',
        borderRadius: 25,
        padding: { top: 10, right: 24, bottom: 10, left: 24 },
        textAlign: 'center',
        border: 'none',
        boxShadow: '0 4px 12px rgba(255, 107, 107, 0.4)'
      }
    },
    {
      id: 'discount-text',
      type: 'text',
      name: '折扣信息',
      x: 375,
      y: 320,
      width: 500,
      height: 120,
      rotation: 0,
      zIndex: 3,
      visible: true,
      locked: false,
      text: '全场5折起',
      style: {
        fontSize: 72,
        fontFamily: 'sans-serif',
        fontWeight: 'bold',
        fontStyle: 'normal',
        textDecoration: 'none',
        color: '#ff6b6b',
        textAlign: 'center',
        lineHeight: 1.2,
        letterSpacing: 2,
        backgroundColor: 'transparent',
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        borderRadius: 0
      }
    },
    {
      id: 'date-text',
      type: 'text',
      name: '活动日期',
      x: 375,
      y: 480,
      width: 400,
      height: 40,
      rotation: 0,
      zIndex: 4,
      visible: true,
      locked: false,
      text: '活动时间：6月15日-6月30日',
      style: {
        fontSize: 18,
        fontFamily: 'sans-serif',
        fontWeight: 'normal',
        fontStyle: 'normal',
        textDecoration: 'none',
        color: '#666666',
        textAlign: 'center',
        lineHeight: 1.5,
        letterSpacing: 0,
        backgroundColor: 'transparent',
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        borderRadius: 0
      }
    },
    {
      id: 'deco-circle-1',
      type: 'decoration',
      name: '装饰圆1',
      x: 80,
      y: 150,
      width: 100,
      height: 100,
      rotation: 0,
      zIndex: 0,
      visible: true,
      locked: false,
      shape: 'circle',
      style: {
        backgroundColor: '#ffd93d',
        borderRadius: '50%',
        border: 'none',
        opacity: 0.6
      }
    },
    {
      id: 'deco-circle-2',
      type: 'decoration',
      name: '装饰圆2',
      x: 670,
      y: 1100,
      width: 120,
      height: 120,
      rotation: 0,
      zIndex: 0,
      visible: true,
      locked: false,
      shape: 'circle',
      style: {
        backgroundColor: '#6bcb77',
        borderRadius: '50%',
        border: 'none',
        opacity: 0.5
      }
    },
    {
      id: 'product-tag-1',
      type: 'tag',
      name: '商品标签1',
      x: 150,
      y: 600,
      width: 140,
      height: 44,
      rotation: 0,
      zIndex: 5,
      visible: true,
      locked: false,
      content: '新鲜水果',
      style: {
        fontSize: 16,
        fontFamily: 'sans-serif',
        fontWeight: '600',
        color: '#ffffff',
        backgroundColor: '#4ecdc4',
        borderRadius: 22,
        padding: { top: 8, right: 16, bottom: 8, left: 16 },
        textAlign: 'center',
        border: 'none'
      }
    },
    {
      id: 'product-tag-2',
      type: 'tag',
      name: '商品标签2',
      x: 375,
      y: 600,
      width: 140,
      height: 44,
      rotation: 0,
      zIndex: 5,
      visible: true,
      locked: false,
      content: '日用百货',
      style: {
        fontSize: 16,
        fontFamily: 'sans-serif',
        fontWeight: '600',
        color: '#ffffff',
        backgroundColor: '#a855f7',
        borderRadius: 22,
        padding: { top: 8, right: 16, bottom: 8, left: 16 },
        textAlign: 'center',
        border: 'none'
      }
    },
    {
      id: 'product-tag-3',
      type: 'tag',
      name: '商品标签3',
      x: 600,
      y: 600,
      width: 140,
      height: 44,
      rotation: 0,
      zIndex: 5,
      visible: true,
      locked: false,
      content: '零食饮料',
      style: {
        fontSize: 16,
        fontFamily: 'sans-serif',
        fontWeight: '600',
        color: '#ffffff',
        backgroundColor: '#f97316',
        borderRadius: 22,
        padding: { top: 8, right: 16, bottom: 8, left: 16 },
        textAlign: 'center',
        border: 'none'
      }
    },
    {
      id: 'store-info',
      type: 'text',
      name: '门店信息',
      x: 375,
      y: 1150,
      width: 600,
      height: 100,
      rotation: 0,
      zIndex: 6,
      visible: true,
      locked: false,
      text: '地址：市中心星光路88号\n电话：400-888-8888\n营业时间：07:00 - 23:00',
      style: {
        fontSize: 16,
        fontFamily: 'sans-serif',
        fontWeight: 'normal',
        fontStyle: 'normal',
        textDecoration: 'none',
        color: '#888888',
        textAlign: 'center',
        lineHeight: 1.8,
        letterSpacing: 0,
        backgroundColor: 'transparent',
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        borderRadius: 0
      }
    }
  ]
};

defaultPosterConfig.elements.forEach(el => {
  el.computedStyle = calculateStyles(el, defaultPosterConfig.mode);
});

function calculateStyles(element, mode) {
  const computed = {};
  const style = element.style || {};

  const isNightMode = mode === 'night';

  if (element.type === 'text') {
    computed.fontSize = `${style.fontSize || 16}px`;
    computed.fontFamily = style.fontFamily || 'sans-serif';
    computed.fontWeight = style.fontWeight || 'normal';
    computed.fontStyle = style.fontStyle || 'normal';
    computed.textDecoration = style.textDecoration || 'none';
    
    if (isNightMode && (style.color === '#333333' || style.color === '#666666' || style.color === '#888888')) {
      computed.color = style.color === '#333333' ? '#ffffff' : style.color === '#666666' ? '#cccccc' : '#aaaaaa';
    } else {
      computed.color = style.color || '#333333';
    }
    
    computed.textAlign = style.textAlign || 'left';
    computed.lineHeight = style.lineHeight || 1.5;
    computed.letterSpacing = `${style.letterSpacing || 0}px`;
    
    if (style.backgroundColor && style.backgroundColor !== 'transparent') {
      computed.backgroundColor = style.backgroundColor;
    }
    
    if (style.padding) {
      computed.padding = `${style.padding.top || 0}px ${style.padding.right || 0}px ${style.padding.bottom || 0}px ${style.padding.left || 0}px`;
    }
    
    if (style.borderRadius) {
      computed.borderRadius = `${style.borderRadius}px`;
    }
    
    computed.whiteSpace = 'pre-wrap';
    computed.wordBreak = 'break-word';
    computed.display = 'flex';
    computed.alignItems = 'center';
    computed.justifyContent = style.textAlign === 'center' ? 'center' : style.textAlign === 'right' ? 'flex-end' : 'flex-start';
    computed.transform = 'translate(-50%, -50%)';
    
  } else if (element.type === 'tag') {
    computed.fontSize = `${style.fontSize || 14}px`;
    computed.fontFamily = style.fontFamily || 'sans-serif';
    computed.fontWeight = style.fontWeight || 'bold';
    computed.color = style.color || '#ffffff';
    computed.backgroundColor = style.backgroundColor || '#ff6b6b';
    computed.borderRadius = `${style.borderRadius || 20}px`;
    computed.textAlign = style.textAlign || 'center';
    computed.whiteSpace = 'nowrap';
    
    if (style.padding) {
      computed.padding = `${style.padding.top || 0}px ${style.padding.right || 0}px ${style.padding.bottom || 0}px ${style.padding.left || 0}px`;
    }
    
    if (style.border) {
      computed.border = style.border;
    }
    
    if (style.boxShadow) {
      computed.boxShadow = style.boxShadow;
    }
    
    computed.display = 'flex';
    computed.alignItems = 'center';
    computed.justifyContent = 'center';
    computed.transform = 'translate(-50%, -50%)';
    
  } else if (element.type === 'decoration') {
    if (style.backgroundColor) {
      computed.backgroundColor = style.backgroundColor;
    }
    
    if (style.borderRadius) {
      computed.borderRadius = typeof style.borderRadius === 'number' ? `${style.borderRadius}px` : style.borderRadius;
    }
    
    if (style.border) {
      computed.border = style.border;
    }
    
    if (style.opacity !== undefined) {
      computed.opacity = style.opacity;
    }
    
    if (element.shape === 'star') {
      computed.clipPath = 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
    } else if (element.shape === 'triangle') {
      computed.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
    } else if (element.shape === 'diamond') {
      computed.clipPath = 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';
    }
    
    computed.transform = 'translate(-50%, -50%)';
  }

  if (element.locked) {
    computed.pointerEvents = 'none';
    computed.userSelect = 'none';
  }

  if (!element.visible) {
    computed.display = 'none';
  }

  return computed;
}

module.exports = {
  defaultPosterConfig,
  calculateStyles,
  POSTER_WIDTH,
  POSTER_HEIGHT
};
