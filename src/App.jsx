import React, { useState, useEffect, useRef } from 'react';
import { 
  Layout, 
  Type, 
  Move, 
  Settings, 
  Download, 
  Wand2, 
  Play, 
  Edit3, 
  Layers,
  Maximize,
  Palette,
  ChevronRight,
  ChevronDown, 
  Plus,
  Trash2,
  Save,
  RefreshCw,
  AlertCircle,
  Sparkles,
  GitFork,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  ArrowUpFromLine,
  ArrowDownToLine,
  MoveVertical,
  Image as ImageIcon,
  FileCode,
  Zap,
  BookOpen,
  Aperture,
  Box,
  Activity,
  MousePointer2,
  BringToFront,
  SendToBack,
  Bot, // New icon for AI Settings
  X    // Close icon
} from 'lucide-react';

// --- API Configuration ---

// --- Helper Functions ---

const generateId = () => Math.random().toString(36).substr(2, 9);

const parseCSV = (text, existingIds = new Set()) => {
  const lines = text.split('\n').filter(l => l.trim());
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim());
  const parsedNodes = [];
  const localSeen = new Set();

  lines.slice(1).forEach(line => {
    if (!line.trim()) return;
    const values = line.split(',').map(v => v.trim());
    const node = {};
    headers.forEach((h, i) => node[h] = values[i]);
    node.x = parseFloat(node.x) || 0;
    node.y = parseFloat(node.y) || 0;
    node.width = parseFloat(node.width) || 10;
    node.height = parseFloat(node.height) || 10;

    let finalId = node.id;
    if (!finalId || existingIds.has(finalId) || localSeen.has(finalId)) {
      finalId = generateId();
    }
    node.id = finalId;
    localSeen.add(finalId);
    parsedNodes.push(node);
  });
  return parsedNodes;
};

// --- Style Definitions ---

const COLOR_PALETTES = {
  blue: { main: 'blue', hex: '#3b82f6' },
  green: { main: 'green', hex: '#22c55e' },
  yellow: { main: 'amber', hex: '#f59e0b' },
  purple: { main: 'purple', hex: '#a855f7' },
  red: { main: 'red', hex: '#ef4444' },
  gray: { main: 'slate', hex: '#64748b' },
};

const STYLES = {
  default: {
    id: 'default',
    name: '默认风格',
    icon: <Layout className="w-4 h-4" />,
    canvasBg: 'bg-slate-100',
    canvasPattern: 'radial-gradient(#64748b 1px, transparent 1px)',
    getClasses: (type, colorKey) => {
      const c = COLOR_PALETTES[colorKey] || COLOR_PALETTES.gray;
      if (type === 'header' || type === 'footer') return `bg-${c.main}-600 text-white border-transparent shadow-md rounded font-bold`;
      if (type === 'section') return `bg-${c.main}-50 border-${c.main}-200 border-2 shadow-inner rounded text-${c.main}-900`;
      if (type === 'card') return `bg-white border-gray-200 border hover:border-${c.main}-400 shadow-sm rounded text-gray-900`;
      if (type === 'group') return `bg-white/50 border-${c.main}-300 border-dashed border-2 rounded text-${c.main}-700`;
      if (type === 'text') return `bg-white/90 border-gray-200 border hover:border-${c.main}-400 shadow-sm rounded-md text-gray-800`;
      return '';
    }
  },
  glass: {
    id: 'glass',
    name: '流光玻璃',
    icon: <Aperture className="w-4 h-4" />,
    canvasBg: 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50',
    canvasPattern: 'none',
    getClasses: (type, colorKey) => {
      const c = COLOR_PALETTES[colorKey] || COLOR_PALETTES.gray;
      const glassBase = "backdrop-blur-xl border border-white/40 shadow-lg transition-all";
      if (type === 'header' || type === 'footer') return `${glassBase} bg-${c.main}-500/80 text-white rounded-2xl font-bold border-none`;
      if (type === 'section') return `${glassBase} bg-white/30 rounded-3xl shadow-xl text-${c.main}-900`;
      if (type === 'card') return `${glassBase} bg-white/60 hover:bg-white/80 rounded-xl text-gray-800`;
      if (type === 'group') return `border-2 border-white/50 border-dashed bg-white/10 rounded-2xl text-gray-600`;
      if (type === 'text') return `${glassBase} bg-white/70 hover:bg-white/90 rounded-lg shadow-sm text-gray-800`;
      return '';
    }
  },
  academic: {
    id: 'academic',
    name: '极简学术',
    icon: <BookOpen className="w-4 h-4" />,
    canvasBg: 'bg-white',
    canvasPattern: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)',
    getClasses: (type, colorKey) => {
      const c = COLOR_PALETTES[colorKey] || COLOR_PALETTES.gray;
      const borderBase = "border border-black font-serif rounded-none shadow-none";
      if (type === 'header' || type === 'footer') return `bg-black text-white ${borderBase} font-bold uppercase tracking-widest`;
      if (type === 'section') return `bg-white ${borderBase} border-2 text-black`;
      if (type === 'card') return `bg-white ${borderBase} hover:bg-gray-50 text-black`;
      if (type === 'group') return `bg-transparent border border-black border-dashed text-black`;
      if (type === 'text') return `bg-white ${borderBase} hover:underline text-black`;
      return '';
    }
  },
  neobrutalism: {
    id: 'neobrutalism',
    name: '新野兽派',
    icon: <Box className="w-4 h-4" />,
    canvasBg: 'bg-[#fffdf5]',
    canvasPattern: 'radial-gradient(#000 1px, transparent 1px)',
    getClasses: (type, colorKey) => {
      const c = COLOR_PALETTES[colorKey] || COLOR_PALETTES.gray;
      const neoBase = "border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all rounded-none";
      if (type === 'header' || type === 'footer') return `bg-${c.main}-400 text-black ${neoBase} font-black hover:-translate-y-0.5 hover:translate-x-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]`;
      if (type === 'section') return `bg-${c.main}-50 ${neoBase} text-black`;
      if (type === 'card') return `bg-white ${neoBase} hover:bg-${c.main}-100 text-black`;
      if (type === 'group') return `bg-transparent border-2 border-black border-dashed text-black`;
      if (type === 'text') return `bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold rounded-none hover:bg-${c.main}-50 text-black`;
      return '';
    }
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: '赛博朋克',
    icon: <Zap className="w-4 h-4" />,
    canvasBg: 'bg-slate-900',
    canvasPattern: 'radial-gradient(#22d3ee 1px, transparent 1px)', 
    getClasses: (type, colorKey) => {
      const c = COLOR_PALETTES[colorKey] || COLOR_PALETTES.gray;
      const neonMap = { blue: 'cyan', green: 'emerald', yellow: 'yellow', purple: 'fuchsia', red: 'rose', gray: 'slate' };
      const nc = neonMap[colorKey] || 'cyan';
      
      const cyberBase = "rounded-none font-mono border";
      if (type === 'header' || type === 'footer') return `bg-slate-900 text-${nc}-400 border-${nc}-400 shadow-[0_0_10px_rgba(0,0,0,0.5)] ${cyberBase} font-bold border-2`;
      if (type === 'section') return `bg-slate-800/80 border-${nc}-500/50 ${cyberBase} shadow-[0_0_15px_rgba(0,0,0,0.3)] text-${nc}-400`;
      if (type === 'card') return `bg-slate-900 border-${nc}-400 text-${nc}-300 ${cyberBase} hover:bg-slate-800 hover:shadow-[0_0_5px_currentColor]`;
      if (type === 'group') return `border border-${nc}-500/30 border-dashed bg-transparent text-${nc}-500`;
      if (type === 'text') return `bg-slate-900 border-${nc}-500/50 text-${nc}-400 ${cyberBase} hover:bg-slate-800`;
      return '';
    }
  },
  mesh: {
    id: 'mesh',
    name: '弥散光感',
    icon: <Activity className="w-4 h-4" />,
    canvasBg: 'bg-gray-950',
    canvasPattern: 'linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)', 
    getClasses: (type, colorKey) => {
      const c = COLOR_PALETTES[colorKey] || COLOR_PALETTES.gray;
      const meshBg = `bg-gradient-to-br from-gray-900 via-gray-800 to-${c.main}-900/40`;
      const glowBorder = `border border-white/10 shadow-2xl`;
      
      if (type === 'header' || type === 'footer') return `bg-gradient-to-r from-${c.main}-600 to-${c.main}-900 text-white border border-white/20 shadow-[0_0_30px_-10px_rgba(255,255,255,0.2)] rounded-2xl backdrop-blur-xl font-medium`;
      if (type === 'section') return `${meshBg} ${glowBorder} rounded-[2rem] backdrop-blur-md text-gray-100`;
      if (type === 'card') return `bg-gray-800/40 border border-white/5 hover:bg-gray-700/50 hover:border-white/20 rounded-xl text-gray-200 backdrop-blur-sm transition-all duration-300`;
      if (type === 'group') return `border border-${c.main}-500/20 border-dashed rounded-2xl text-gray-400`;
      if (type === 'text') return `bg-gray-800/60 border border-white/5 text-gray-300 rounded-lg hover:bg-gray-700`;
      return '';
    }
  }
};

// --- Default System Prompts ---

const DEFAULT_SYSTEM_PROMPT = `
You are an expert UI/UX designer and data architect. 
Your task is to convert a user's text description into a structured CSV format representing a diagram layout.
The diagram usually follows a structure like: Main Title -> Sections (Containers) -> Cards/Lists inside Sections -> Summary Footer.
The CSV must have these headers: id, type, label, parentId, theme, x, y, width, height
Rules:
1. 'type' can be: 'root', 'header', 'section', 'card', 'text', 'footer'.
2. 'theme' can be: 'blue', 'green', 'yellow', 'purple', 'red', 'gray'.
3. 'x', 'y', 'width', 'height' are approximate grid percentages (0-100).
   - Header: y=0, height=10.
   - Sections: usually a 2x2 grid (y=12 to y=85).
   - Footer: y=88, height=10.
4. IMPORTANT: Generate COMPACT dimensions.
5. Output ONLY valid CSV data. No markdown.
`;

const DEFAULT_OPTIMIZATION_PROMPT = `
You are an Advanced UI Layout Engine.
Your goal is to fix a messy UI layout described in CSV.
Visualize coordinates/dimensions to detect overlaps/misalignment.
CORE ALGORITHM:
1. ANALYZE CONTAINERS: Reserve top 15% of 'section' for label.
2. ANALYZE CHILDREN: Group by parentId. Stack vertically or grid. Gap >= 2%. Reduce size if needed to fit.
3. GLOBAL ALIGNMENT: Snap x to nearest 2%. Header/Footer span full width.
4. COLLISION RESOLUTION: Check pairs. Move or resize to fix overlaps.
OUTPUT FORMAT: Return FULL CSV. Correct x, y, width, height. No markdown.
`;

const DEFAULT_DECOMPOSE_PROMPT = `
You are a Knowledge Decomposition AI.
Analyze node label. Break into 2-4 sub-points.
Create NEW 'group' container (dashed border) replacing original node.
Place sub-points inside. Layout nicely.
Input Node: {{NODE_JSON}}
Rules:
1. Output CSV headers: id, type, label, parentId, theme, x, y, width, height
2. First row: type='group'. Subsequent rows: type='text', parentId=<new group id>.
3. Ensure strict CSV.
`;

// --- Sub-Component: Prompt Editor Panel ---
const PromptEditorPanel = ({ 
  systemPrompt, setSystemPrompt, 
  optPrompt, setOptPrompt, 
  decPrompt, setDecPrompt,
  onClose 
}) => {
  const [activeTab, setActiveTab] = useState('system');

  const getCurrentPrompt = () => {
    if (activeTab === 'system') return systemPrompt;
    if (activeTab === 'optimize') return optPrompt;
    if (activeTab === 'decompose') return decPrompt;
    return '';
  };

  const handlePromptChange = (val) => {
    if (activeTab === 'system') setSystemPrompt(val);
    else if (activeTab === 'optimize') setOptPrompt(val);
    else if (activeTab === 'decompose') setDecPrompt(val);
  };

  const handleReset = () => {
    if (activeTab === 'system') setSystemPrompt(DEFAULT_SYSTEM_PROMPT);
    else if (activeTab === 'optimize') setOptPrompt(DEFAULT_OPTIMIZATION_PROMPT);
    else if (activeTab === 'decompose') setDecPrompt(DEFAULT_DECOMPOSE_PROMPT);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-[800px] max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Bot className="w-5 h-5 text-blue-600" /> AI 策略配置
          </h3>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-200 text-gray-500"><X className="w-5 h-5" /></button>
        </div>
        
        <div className="flex border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('system')} 
            className={`flex-1 py-3 text-sm font-medium ${activeTab === 'system' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            初始生成 (Generation)
          </button>
          <button 
            onClick={() => setActiveTab('optimize')} 
            className={`flex-1 py-3 text-sm font-medium ${activeTab === 'optimize' ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            布局优化 (Optimization)
          </button>
          <button 
            onClick={() => setActiveTab('decompose')} 
            className={`flex-1 py-3 text-sm font-medium ${activeTab === 'decompose' ? 'text-green-600 border-b-2 border-green-600 bg-green-50' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            节点分解 (Decomposition)
          </button>
        </div>

        <div className="flex-1 p-0 overflow-hidden relative">
          <textarea 
            className="w-full h-full p-4 font-mono text-sm text-slate-700 bg-slate-50 resize-none focus:outline-none focus:bg-white transition-colors"
            value={getCurrentPrompt()}
            onChange={(e) => handlePromptChange(e.target.value)}
            spellCheck="false"
          />
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-between items-center">
          <button onClick={handleReset} className="text-xs text-gray-500 hover:text-red-600 underline">
            恢复默认提示词
          </button>
          <button onClick={onClose} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm text-sm font-medium">
            保存并关闭
          </button>
        </div>
      </div>
    </div>
  );
};

const ApiKeyModal = ({ apiKey, setApiKey, onClose }) => {
  const [tempKey, setTempKey] = useState(apiKey || '');
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[110] animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-[480px] max-h-[70vh] flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Bot className="w-5 h-5 text-blue-600" /> API Key 设置
          </h3>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-200 text-gray-500"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-4 space-y-3">
          <label className="text-xs font-semibold text-gray-500">Google Generative AI Key</label>
          <input type="password" value={tempKey} onChange={(e) => setTempKey(e.target.value)} placeholder="粘贴你的 API Key" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          <p className="text-xs text-gray-400">密钥仅保存在浏览器本地。</p>
        </div>
        <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700">取消</button>
          <button onClick={() => { setApiKey(tempKey.trim()); onClose(); }} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm text-sm font-medium"><Save className="w-4 h-4" /> 保存</button>
        </div>
      </div>
    </div>
  );
};

// --- Components ---

export default function App() {
  const [step, setStep] = useState('input');
  const [description, setDescription] = useState('核心主题：2024年第四季度工作复盘与展望。分为四个板块：第一板块是“关键成果”，包括超额完成销售目标、发布新产品V2.0；第二板块是“遇到的挑战”，主要是供应链延迟和人员流动；第三板块是“经验教训”，需要加强跨部门沟通和风险预案；第四板块是“下季度规划”，重点是市场扩张和团队建设。最后是总结：稳中求进，创新突破。');
  
  // --- Prompts State ---
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM_PROMPT);
  const [optPrompt, setOptPrompt] = useState(DEFAULT_OPTIMIZATION_PROMPT);
  const [decPrompt, setDecPrompt] = useState(DEFAULT_DECOMPOSE_PROMPT);
  
  // UI States
  const [showPromptSettings, setShowPromptSettings] = useState(false);
  const [showPromptModal, setShowPromptModal] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('smartframe_api_key') || '');
  const [showApiModal, setShowApiModal] = useState(false)

  const [csvPlan, setCsvPlan] = useState('');
  const [loading, setLoading] = useState(false);
  const [optimizing, setOptimizing] = useState(false); 
  const [decomposing, setDecomposing] = useState(false);
  const [nodes, setNodes] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [error, setError] = useState('');
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [currentStyle, setCurrentStyle] = useState('default');
  
  const [showStyleMenu, setShowStyleMenu] = useState(false);
  const styleMenuTimerRef = useRef(null);
  const canvasRef = useRef(null);
  useEffect(() => {
    if (apiKey) localStorage.setItem('smartframe_api_key', apiKey);
  }, [apiKey]);

  // --- Handlers ---
  const handleStyleMenuEnter = () => {
    if (styleMenuTimerRef.current) clearTimeout(styleMenuTimerRef.current);
    setShowStyleMenu(true);
  };

  const handleStyleMenuLeave = () => {
    styleMenuTimerRef.current = setTimeout(() => {
      setShowStyleMenu(false);
    }, 200);
  };

  // --- Selection Logic ---
  const handleNodeSelect = (id, isMulti) => {
    setSelectedIds(prev => {
      const next = new Set(isMulti ? prev : []);
      if (isMulti) {
        if (next.has(id)) next.delete(id);
        else next.add(id);
      } else {
        if (!prev.has(id)) {
           return new Set([id]);
        }
        return prev; 
      }
      return next;
    });
  };

  const handleCanvasClick = (e) => {
    if (e.target === e.currentTarget || e.target.classList.contains('bg-pattern')) {
      setSelectedIds(new Set());
    }
  };

  const bringToFront = () => {
    setNodes(prev => {
      const selected = prev.filter(n => selectedIds.has(n.id));
      const unselected = prev.filter(n => !selectedIds.has(n.id));
      return [...unselected, ...selected];
    });
  };

  const sendToBack = () => {
    setNodes(prev => {
      const selected = prev.filter(n => selectedIds.has(n.id));
      const unselected = prev.filter(n => !selectedIds.has(n.id));
      return [...selected, ...unselected];
    });
  };

  // --- Keyboard Navigation ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIds.size === 0) return;
      const activeTag = document.activeElement.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;

      let dxPx = 0;
      let dyPx = 0;
      const step = e.shiftKey ? 10 : 1; 

      switch (e.key) {
        case 'ArrowLeft': dxPx = -step; break;
        case 'ArrowRight': dxPx = step; break;
        case 'ArrowUp': dyPx = -step; break;
        case 'ArrowDown': dyPx = step; break;
        default: return;
      }

      e.preventDefault();

      if (canvasRef.current) {
        const width = canvasRef.current.offsetWidth;
        const height = canvasRef.current.offsetHeight;
        if (width === 0 || height === 0) return;

        const dxPercent = (dxPx / width) * 100;
        const dyPercent = (dyPx / height) * 100;

        setNodes(prev => prev.map(n => {
          if (selectedIds.has(n.id)) {
            return { ...n, x: n.x + dxPercent, y: n.y + dyPercent };
          }
          return n;
        }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIds]);

  // --- Export Logic ---
  const handleExportPNG = () => {
    setShowExportMenu(false);
    if (!canvasRef.current) return;
    const capture = () => {
      window.html2canvas(canvasRef.current, {
        backgroundColor: null,
        scale: 2,
        logging: false,
        useCORS: true
      }).then(canvas => {
        const link = document.createElement('a');
        link.download = `smartframe-${currentStyle}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      }).catch(err => setError('导出图片失败: ' + err.message));
    };
    if (!window.html2canvas) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
      script.onload = capture;
      document.body.appendChild(script);
    } else {
      capture();
    }
  };

  const handleExportHTML = () => {
    setShowExportMenu(false);
    const styleObj = STYLES[currentStyle];
    
    const htmlNodes = nodes.map(node => {
      let className = `absolute transition-all duration-200 flex flex-col overflow-hidden ${styleObj.getClasses(node.type, node.theme)} interactive-node`;
      const textAlign = node.textAlign || (['header', 'footer', 'section'].includes(node.type) ? 'center' : 'left');
      const verticalAlign = node.verticalAlign || (node.type === 'section' ? 'top' : 'center');
      let fontFamily = node.fontFamily || 'sans';
      if (currentStyle === 'academic') fontFamily = 'serif';
      if (currentStyle === 'cyberpunk') fontFamily = 'mono';
      const fontWeight = node.fontWeight || (['header', 'section'].includes(node.type) ? 'bold' : 'normal');
      const fontSize = node.fontSize || (['header', 'section'].includes(node.type) ? 'lg' : 'xs');
      const alignHClass = { left: 'text-left items-start', center: 'text-center items-center', right: 'text-right items-end' }[textAlign];
      const alignVClass = { top: 'justify-start', center: 'justify-center', bottom: 'justify-end' }[verticalAlign];
      const fontClass = { sans: 'font-sans', serif: 'font-serif', mono: 'font-mono' }[fontFamily];
      const weightClass = { normal: 'font-normal', bold: 'font-bold' }[fontWeight];
      const sizeClass = { xs: 'text-xs', sm: 'text-sm', base: 'text-base', lg: 'text-lg', xl: 'text-xl' }[fontSize];
      
      const innerContent = node.type === 'text' 
        ? `<div class="flex items-center gap-1.5 pointer-events-none"><div class="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-current opacity-70"></div><span class="leading-tight outline-none text-content">${node.label}</span></div>`
        : node.type === 'section'
          ? `<div class="w-full ${textAlign === 'left' ? 'text-left' : textAlign === 'right' ? 'text-right' : 'text-center'} ${verticalAlign === 'center' ? 'my-auto' : verticalAlign === 'bottom' ? 'mt-auto' : 'mb-auto'} border-b border-current border-opacity-10 pb-1 h-[15%] mb-auto pointer-events-none"><span class="opacity-90 outline-none text-content">${node.label}</span></div>`
          : `<span class="leading-tight w-full outline-none text-content">${node.label}</span>`;
      
      return `
        <div id="${node.id}" class="${className}" style="left: ${node.x}%; top: ${node.y}%; width: ${node.width}%; height: ${node.height}%; z-index: ${['text','card'].includes(node.type)?10:0};">
           ${node.type === 'section' && currentStyle !== 'glass' ? '<div class="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none mix-blend-multiply bg-white"></div>' : ''}
           <div class="relative z-10 break-words w-full h-full flex flex-col ${alignHClass} ${alignVClass} ${fontClass} ${weightClass} ${sizeClass} p-2">
             ${innerContent}
           </div>
           <div class="resize-handle absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-50 bg-blue-500 rounded-tl"></div>
        </div>
      `;
    }).join('\n');

    const htmlContent = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SmartFrame Interactive - ${styleObj.name}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { margin: 0; height: 100vh; overflow: hidden; font-family: system-ui, sans-serif; user-select: none; }
    .bg-pattern { position: absolute; inset: 0; opacity: 0.1; pointer-events: none; }
    ${currentStyle === 'glass' ? '.bg-pattern { display: none; }' : ''}
    
    .interactive-node { box-sizing: border-box; cursor: grab; }
    .interactive-node.selected { 
      outline: 2px solid #3b82f6; 
      outline-offset: 2px; 
      z-index: 1000 !important; 
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }
    .resize-handle { display: none; }
    .interactive-node.selected .resize-handle { display: block; }
    [contenteditable]:focus { outline: none; border-bottom: 1px dashed currentColor; cursor: text; }
  </style>
</head>
<body class="${styleObj.canvasBg}">
  <div class="bg-pattern" style="background-image: ${styleObj.canvasPattern}; background-size: 20px 20px;"></div>
  <div id="canvas" style="position: relative; width: 100%; height: 100%;" class="w-full h-full">
    ${htmlNodes}
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      let activeElement = null;
      let isResizing = false;
      let isDragging = false;
      let startX = 0, startY = 0;
      let startLeft = 0, startTop = 0;
      let startWidth = 0, startHeight = 0;
      let clipboard = null;
      const canvas = document.getElementById('canvas');
      function selectNode(node) {
        if (activeElement === node && !node.isContentEditable) return;
        if (activeElement) {
           activeElement.classList.remove('selected');
           const editable = activeElement.querySelector('.text-content');
           if(editable) { editable.contentEditable = "false"; editable.style.pointerEvents = "none"; }
        }
        activeElement = node;
        if (activeElement) activeElement.classList.add('selected');
      }
      function deselectAll() {
        if (activeElement) {
           activeElement.classList.remove('selected');
           const editable = activeElement.querySelector('.text-content');
           if(editable) { editable.contentEditable = "false"; editable.style.pointerEvents = "none"; }
        }
        activeElement = null;
      }
      canvas.addEventListener('mousedown', (e) => {
        if (e.target === canvas || e.target.classList.contains('bg-pattern')) { deselectAll(); return; }
        if (e.target.classList.contains('resize-handle')) {
          isResizing = true;
          const rect = activeElement.getBoundingClientRect();
          startWidth = rect.width; startHeight = rect.height;
          startX = e.clientX; startY = e.clientY;
          e.stopPropagation(); e.preventDefault(); return;
        }
        const node = e.target.closest('.interactive-node');
        const isTextEdit = e.target.getAttribute('contenteditable') === 'true';
        if (node) {
          if (!isTextEdit) {
            selectNode(node);
            isDragging = true;
            startLeft = parseFloat(node.style.left); startTop = parseFloat(node.style.top);
            startX = e.clientX; startY = e.clientY;
            e.preventDefault(); 
          }
        }
      });
      canvas.addEventListener('dblclick', (e) => {
        const node = e.target.closest('.interactive-node');
        if (node) {
          const textSpan = node.querySelector('.text-content');
          if (textSpan) { textSpan.style.pointerEvents = "auto"; textSpan.contentEditable = "true"; textSpan.focus(); document.execCommand('selectAll', false, null); }
        }
      });
      document.addEventListener('focusout', (e) => {
         if (e.target.classList.contains('text-content')) { e.target.contentEditable = "false"; e.target.style.pointerEvents = "none"; }
      });
      document.addEventListener('mousemove', (e) => {
        if (!activeElement) return;
        if (!isDragging && !isResizing) return;
        const canvasRect = canvas.getBoundingClientRect();
        const dx = e.clientX - startX; const dy = e.clientY - startY;
        if (isResizing) {
          const newWidthPx = startWidth + dx; const newHeightPx = startHeight + dy;
          activeElement.style.width = (newWidthPx / canvasRect.width * 100) + '%';
          activeElement.style.height = (newHeightPx / canvasRect.height * 100) + '%';
        } else if (isDragging) {
          const dxPercent = (dx / canvasRect.width) * 100; const dyPercent = (dy / canvasRect.height) * 100;
          activeElement.style.left = (startLeft + dxPercent) + '%'; activeElement.style.top = (startTop + dyPercent) + '%';
        }
      });
      document.addEventListener('mouseup', () => { isResizing = false; isDragging = false; });
      document.addEventListener('keydown', (e) => {
        const isTyping = document.activeElement.isContentEditable || document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA';
        if (!activeElement) return;
        if ((e.key === 'Backspace' || e.key === 'Delete') && !isTyping) { e.preventDefault(); activeElement.remove(); activeElement = null; return; }
        if ((e.ctrlKey || e.metaKey) && e.key === 'c' && !isTyping) { clipboard = activeElement.cloneNode(true); }
        if ((e.ctrlKey || e.metaKey) && e.key === 'v' && !isTyping) {
          if (clipboard) {
             const newNode = clipboard.cloneNode(true);
             newNode.id = 'node-' + Math.random().toString(36).substr(2, 9);
             const currentLeft = parseFloat(newNode.style.left) || 0; const currentTop = parseFloat(newNode.style.top) || 0;
             newNode.style.left = (currentLeft + 2) + '%'; newNode.style.top = (currentTop + 2) + '%';
             newNode.classList.remove('selected');
             const textSpan = newNode.querySelector('.text-content');
             if(textSpan) { textSpan.contentEditable = "false"; textSpan.style.pointerEvents = "none"; }
             canvas.appendChild(newNode); selectNode(newNode);
          }
        }
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key) && !isTyping) {
           e.preventDefault(); const step = e.shiftKey ? 2 : 0.2; let dx = 0, dy = 0;
           if (e.key === 'ArrowLeft') dx = -step; if (e.key === 'ArrowRight') dx = step;
           if (e.key === 'ArrowUp') dy = -step; if (e.key === 'ArrowDown') dy = step;
           const currentLeft = parseFloat(activeElement.style.left) || 0; const currentTop = parseFloat(activeElement.style.top) || 0;
           activeElement.style.left = (currentLeft + dx) + '%'; activeElement.style.top = (currentTop + dy) + '%';
        }
      });
    });
  </script>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `smartframe-${currentStyle}.html`;
    link.click();
  };

  // --- AI Functions using State Prompts ---
  const generatePlan = async () => {
    if (!apiKey) { setError('请先设置 API Key'); setShowApiModal(true); return; }
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Description: ${description}` }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] } // Use state
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error.message);
      let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      text = text.replace(/```csv/g, '').replace(/```/g, '').trim();
      setCsvPlan(text);
      setStep('plan');
    } catch (err) {
      setError('AI 生成失败: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const decomposeNode = async () => {
    if (selectedIds.size !== 1) return;
    const id = Array.from(selectedIds)[0];
    const nodeToDecompose = nodes.find(n => n.id === id);
    if (!nodeToDecompose) return;
    if (!apiKey) { setError('请先设置 API Key'); setShowApiModal(true); return; }
    setDecomposing(true);
    setError('');
    try {
      const promptText = decPrompt.replace('{{NODE_JSON}}', JSON.stringify(nodeToDecompose)); // Use state
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "Decompose this node please." }] }],
          systemInstruction: { parts: [{ text: promptText }] }
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error.message);
      let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      text = text.replace(/```csv/g, '').replace(/```/g, '').trim();
      const existingIds = new Set(nodes.map(n => n.id));
      const newNodes = parseCSV(text, existingIds);
      if (newNodes.length > 0) {
        const remainingNodes = nodes.filter(n => n.id !== id);
        setNodes([...remainingNodes, ...newNodes]);
        setSelectedIds(new Set());
        setTimeout(() => optimizeLayoutInternal([...remainingNodes, ...newNodes]), 100);
      }
    } catch (err) {
      setError('分解失败: ' + err.message);
    } finally {
      setDecomposing(false);
    }
  };

  const optimizeLayoutInternal = async (nodesToOptimize) => {
    if (!apiKey) { setError('请先设置 API Key'); setShowApiModal(true); return; }
    setOptimizing(true);
    const currentCSV = ['id,type,label,parentId,theme,x,y,width,height'];
    nodesToOptimize.forEach(n => {
      const safeLabel = n.label ? n.label.replace(/,/g, ' ').replace(/\n/g, ' ') : '';
      currentCSV.push(`${n.id},${n.type},${safeLabel},${n.parentId},${n.theme},${n.x},${n.y},${n.width},${n.height}`);
    });
    const csvInput = currentCSV.join('\n');
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Current CSV Layout:\n${csvInput}\n\nPlease visually debug this layout. Detect overlaps, protect header space, and align grid.` }] }],
          systemInstruction: { parts: [{ text: optPrompt }] } // Use state
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error.message);
      let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      text = text.replace(/```csv/g, '').replace(/```/g, '').trim();
      const finalNodes = parseCSV(text);
      if (finalNodes.length > 0) setNodes(finalNodes);
    } catch (err) {
      console.error("Auto-layout failed", err);
      setError("优化失败: " + err.message);
    } finally {
      setOptimizing(false);
    }
  };

  const optimizeLayout = () => optimizeLayoutInternal(nodes);

  const parseCsvToNodes = () => {
    try {
      const newNodes = parseCSV(csvPlan);
      if (newNodes.length === 0) {
         setError('未能解析出有效节点，请检查 CSV 格式或内容是否为空。');
         return;
      }
      setNodes(newNodes);
      setStep('canvas');
      setError('');
    } catch (err) {
      console.error(err);
      setError('CSV 解析错误，请检查格式。');
    }
  };

  // --- State Updaters ---
  const handleDrag = (draggedId, dx, dy) => {
    setNodes(prev => prev.map(n => {
      if (selectedIds.has(n.id)) {
        return { ...n, x: n.x + dx, y: n.y + dy };
      }
      return n;
    }));
  };

  const updateNode = (id, field, value) => {
    setNodes(prev => prev.map(n => {
      if (selectedIds.has(n.id)) {
        if (field === 'label' && selectedIds.size > 1) {
           return n.id === id ? { ...n, [field]: value } : n;
        }
        return { ...n, [field]: value };
      }
      return n;
    }));
  };

  const addNode = () => {
    const newNode = { id: generateId(), type: 'card', label: '新元素', parentId: 'root', theme: 'gray', x: 40, y: 40, width: 20, height: 10 };
    setNodes([...nodes, newNode]);
    setSelectedIds(new Set([newNode.id]));
  };

  const deleteNode = () => {
    setNodes(prev => prev.filter(n => !selectedIds.has(n.id)));
    setSelectedIds(new Set());
  };

  // --- Sub-Components ---
  const StepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {['Input', 'Plan', 'Canvas'].map((s, i) => {
        const isActive = step.toLowerCase() === s.toLowerCase();
        const isPast = ['input', 'plan', 'canvas'].indexOf(step) > i;
        return (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isActive ? 'bg-blue-600 text-white' : isPast ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
              {i + 1}
            </div>
            <span className={`ml-2 text-sm font-medium ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>{s === 'Input' ? '描述' : s === 'Plan' ? '蓝图' : '设计'}</span>
            {i < 2 && <div className="w-12 h-0.5 mx-2 bg-gray-200" />}
          </div>
        );
      })}
    </div>
  );

  // 1. Input View
  if (step === 'input') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <Wand2 className="w-8 h-8 text-blue-600" />
            SmartFrame Architect
          </h1>
          <p className="text-gray-500 mb-8">输入您的想法，AI 将为您构建结构化的框架图。</p>
          <StepIndicator />
          <label className="block text-sm font-medium text-gray-700 mb-2">描述您的框架结构</label>
          <textarea
            className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none mb-4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="例如：核心主题是年度旅行计划。第一部分是目的地选择，第二部分是预算规划..."
          />
          {/* Prompt Settings Link */}
          <div className="mb-6">
            <button onClick={() => setShowPromptModal(true)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 font-medium mb-2 focus:outline-none">
              <ChevronRight className="w-4 h-4" /> ⚙️ AI 生成规则配置 (Advanced)
            </button>
          </div>
          {error && <div className="mb-4 text-red-500 text-sm bg-red-50 p-3 rounded flex items-center gap-2"><AlertCircle className="w-4 h-4"/>{error}</div>}
          <button onClick={generatePlan} disabled={loading} className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 text-white font-medium transition-all ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl'}`}>
            {loading ? <><RefreshCw className="animate-spin w-5 h-5" /> 正在思考结构...</> : <><Play className="w-5 h-5" /> 生成设计蓝图</>}
          </button>
        </div>
        
        {showPromptModal && (
          <PromptEditorPanel 
            systemPrompt={systemPrompt} setSystemPrompt={setSystemPrompt}
            optPrompt={optPrompt} setOptPrompt={setOptPrompt}
            decPrompt={decPrompt} setDecPrompt={setDecPrompt}
            onClose={() => setShowPromptModal(false)}
          />
        )}
        {showApiModal && (
          <ApiKeyModal apiKey={apiKey} setApiKey={setApiKey} onClose={() => setShowApiModal(false)} />
        )}
      </div>
    );
  }

  // 2. Plan (CSV) View
  if (step === 'plan') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Edit3 className="w-6 h-6 text-blue-600" /> 确认设计蓝图</h2>
          <p className="text-gray-500 mb-6">AI 已生成数据结构，您可以手动微调 CSV 数据以确保准确性。</p>
          <StepIndicator />
          {error && <div className="mb-4 text-red-500 text-sm bg-red-50 p-3 rounded flex items-center gap-2"><AlertCircle className="w-4 h-4"/>{error}</div>}
          <div className="bg-gray-900 rounded-lg p-4 mb-4 overflow-hidden">
            <div className="flex justify-between items-center mb-2 text-gray-400 text-xs uppercase tracking-wider">
              <span>CSV Data Editor</span>
              <span>Format: id,type,label,parentId,theme,x,y,width,height</span>
            </div>
            <textarea className="w-full h-64 bg-gray-800 text-green-400 font-mono text-sm p-4 rounded border border-gray-700 focus:border-blue-500 focus:outline-none" value={csvPlan} onChange={(e) => setCsvPlan(e.target.value)} spellCheck="false" />
          </div>
          <div className="flex gap-4">
             <button onClick={() => setStep('input')} className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">返回修改描述</button>
            <button onClick={parseCsvToNodes} className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-lg hover:shadow-xl font-medium flex items-center justify-center gap-2"><Layers className="w-5 h-5" /> 渲染画布</button>
          </div>
        </div>
      </div>
    );
  }

  // 3. Canvas View
  const selectedCount = selectedIds.size;
  
  return (
    <div className="h-screen flex flex-col bg-gray-100 overflow-hidden">
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shadow-sm z-50 relative">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg"><Layout className="w-5 h-5" /></div>
          <h1 className="font-bold text-gray-800">SmartFrame Canvas</h1>
        </div>
        <div className="flex items-center gap-2 relative">
           <div className="relative" onMouseEnter={handleStyleMenuEnter} onMouseLeave={handleStyleMenuLeave}>
             <button className="px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all border border-pink-200 bg-pink-50 text-pink-700 hover:bg-pink-100 hover:shadow-sm">
               <Palette className="w-4 h-4" /> 风格: {STYLES[currentStyle].name}
             </button>
             {showStyleMenu && (
               <div className="absolute top-full right-0 mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-xl z-[60] overflow-hidden animate-fade-in-down">
                  {Object.values(STYLES).map(style => (
                    <button key={style.id} onClick={() => { setCurrentStyle(style.id); setShowStyleMenu(false); }} className={`w-full text-left px-4 py-3 flex items-center gap-2 text-sm hover:bg-gray-50 ${currentStyle === style.id ? 'text-blue-600 bg-blue-50 font-bold' : 'text-gray-700'}`}>
                      {style.icon} {style.name}
                    </button>
                  ))}
               </div>
             )}
           </div>
           <div className="h-6 w-px bg-gray-300 mx-2" />
           
           <button onClick={() => setShowPromptModal(true)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg" title="AI 配置">
             <Bot className="w-5 h-5" />
           </button>
           <button onClick={() => setShowApiModal(true)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg" title="设置 API Key">
             <Save className="w-5 h-5" />
           </button>

           <div className="h-6 w-px bg-gray-300 mx-2" />

           {selectedCount === 1 && (
            <button onClick={decomposeNode} disabled={decomposing} className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all border border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100 hover:shadow-sm mr-2 animate-fade-in`}>
              {decomposing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <GitFork className="w-4 h-4" />} {decomposing ? '正在拆解...' : 'AI 分解'}
            </button>
           )}
           <button onClick={optimizeLayout} disabled={optimizing} className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all border border-blue-200 ${optimizing ? 'bg-blue-50 text-blue-400' : 'bg-blue-50 text-blue-700 hover:bg-blue-100 hover:shadow-sm'}`}>
            {optimizing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} {optimizing ? '正在优化...' : 'AI 优化'}
          </button>
          <div className="h-6 w-px bg-gray-300 mx-2" />
          <button onClick={addNode} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 flex items-center gap-2 text-sm" title="Add Node"><Plus className="w-4 h-4" /></button>
          <button onClick={() => setStep('plan')} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 text-sm" title="Edit Data">数据</button>
          <button onClick={() => setStep('input')} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 text-sm" title="Reset">重置</button>
          <div className="relative">
            <button onClick={() => setShowExportMenu(!showExportMenu)} className="ml-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm"><Download className="w-4 h-4" /> 导出</button>
            {showExportMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50 animate-slide-in-top">
                <button onClick={handleExportPNG} className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700 border-b border-gray-100"><ImageIcon className="w-4 h-4 text-blue-500" /> 导出 PNG 图片</button>
                <button onClick={handleExportHTML} className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700"><FileCode className="w-4 h-4 text-green-500" /> 导出 HTML 网页</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <div ref={canvasRef} onClick={handleCanvasClick} className={`flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing ${STYLES[currentStyle].canvasBg}`}>
          {STYLES[currentStyle].canvasPattern !== 'none' && (
             <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: STYLES[currentStyle].canvasPattern, backgroundSize: '20px 20px' }} />
          )}
          <div className="w-full h-full relative">
            {nodes.map((node) => {
              const dynamicClass = STYLES[currentStyle].getClasses(node.type, node.theme);
              let className = `absolute flex flex-col overflow-hidden ${dynamicClass}`;
              const isSelected = selectedIds.has(node.id);
              if (isSelected) className += ' ring-2 ring-blue-500 ring-offset-2 z-20';
              else className += node.type === 'text' || node.type === 'card' ? ' z-10' : ' z-0';

              const textAlign = node.textAlign || (['header', 'footer', 'section'].includes(node.type) ? 'center' : 'left');
              const verticalAlign = node.verticalAlign || (node.type === 'section' ? 'top' : 'center');
              let fontFamily = node.fontFamily || 'sans';
              if (currentStyle === 'academic') fontFamily = 'serif';
              if (currentStyle === 'cyberpunk') fontFamily = 'mono';
              const fontWeight = node.fontWeight || (['header', 'section'].includes(node.type) ? 'bold' : 'normal');
              const fontSize = node.fontSize || (['header', 'section'].includes(node.type) ? 'lg' : 'xs');
              const alignHClass = { left: 'text-left items-start', center: 'text-center items-center', right: 'text-right items-end' }[textAlign];
              const alignVClass = { top: 'justify-start', center: 'justify-center', bottom: 'justify-end' }[verticalAlign];
              const fontClass = { sans: 'font-sans', serif: 'font-serif', mono: 'font-mono' }[fontFamily];
              const weightClass = { normal: 'font-normal', bold: 'font-bold' }[fontWeight];
              const sizeClass = { xs: 'text-xs', sm: 'text-sm', base: 'text-base', lg: 'text-lg', xl: 'text-xl' }[fontSize];

              return (
                <DraggableNode key={node.id} node={node} className={className} isSelected={isSelected} onSelect={(id, isMulti) => handleNodeSelect(id, isMulti)} onDrag={handleDrag}>
                  {node.type === 'section' && currentStyle !== 'glass' && (
                     <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none mix-blend-multiply bg-white" />
                  )}
                  <div className={`relative z-10 break-words w-full h-full flex flex-col ${alignHClass} ${alignVClass} ${fontClass} ${weightClass} ${sizeClass} p-2`}>
                     {node.type === 'text' ? (
                       <div className="flex items-center gap-1.5">
                         <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 bg-current opacity-70`} />
                         <span className="leading-tight">{node.label}</span>
                       </div>
                     ) : node.type === 'section' ? (
                        <div className={`w-full ${textAlign === 'left' ? 'text-left' : textAlign === 'right' ? 'text-right' : 'text-center'} ${verticalAlign === 'center' ? 'my-auto' : verticalAlign === 'bottom' ? 'mt-auto' : 'mb-auto'} border-b border-current border-opacity-10 pb-1 h-[15%] mb-auto`}>
                             <span className="opacity-90">{node.label}</span>
                        </div>
                     ) : node.type === 'group' ? (
                         node.label ? <span className="text-xs opacity-50 font-bold uppercase tracking-wider mb-1 px-1">{node.label}</span> : null
                     ) : (
                       <span className="leading-tight w-full">{node.label}</span>
                     )}
                  </div>
                </DraggableNode>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar - Properties */}
        {selectedCount > 0 && (
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col shadow-xl z-20 animate-slide-in-right">
            {/* ... [Properties Panel remains same as previous version] ... */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-700 flex items-center gap-2"><Settings className="w-4 h-4" /> 属性编辑 {selectedCount > 1 ? `(${selectedCount})` : ''}</h3>
              <button onClick={() => setSelectedIds(new Set())} className="text-gray-400 hover:text-gray-600"><ChevronRight className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              {(() => {
                const firstId = Array.from(selectedIds)[0];
                const node = nodes.find(n => n.id === firstId);
                if (!node) return null;
                return (
                  <>
                    {selectedCount === 1 ? (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase">文本内容</label>
                        <textarea value={node.label} onChange={(e) => updateNode(node.id, 'label', e.target.value)} className="w-full p-2 border border-gray-200 rounded bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm resize-none h-24" />
                      </div>
                    ) : (
                      <div className="p-3 bg-blue-50 text-blue-600 text-sm rounded border border-blue-100 flex items-center gap-2">
                        <MousePointer2 className="w-4 h-4" /> 已选中 {selectedCount} 个元素，可批量修改样式。
                      </div>
                    )}

                    <div className="space-y-4 pt-4 border-t border-gray-100">
                      <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2"><Type className="w-3 h-3" /> 排版 (批量)</label>
                      <div className="flex gap-2">
                        <select value={node.fontFamily || 'sans'} onChange={(e) => updateNode(node.id, 'fontFamily', e.target.value)} className="flex-1 p-2 text-xs border rounded bg-white">
                          <option value="sans">黑体</option><option value="serif">宋体</option><option value="mono">等宽</option>
                        </select>
                        <select value={node.fontSize || 'xs'} onChange={(e) => updateNode(node.id, 'fontSize', e.target.value)} className="flex-1 p-2 text-xs border rounded bg-white">
                           <option value="xs">小</option><option value="sm">中</option><option value="base">大</option><option value="lg">特大</option>
                        </select>
                      </div>
                      <div className="flex justify-between items-center">
                         <div className="flex bg-gray-100 rounded p-1 gap-1">
                            <button onClick={() => updateNode(node.id, 'fontWeight', node.fontWeight === 'bold' ? 'normal' : 'bold')} className={`p-1 rounded ${node.fontWeight === 'bold' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}><Bold className="w-3 h-3" /></button>
                         </div>
                         <div className="h-4 w-px bg-gray-300 mx-2" />
                         <div className="flex bg-gray-100 rounded p-1 gap-1">
                            <button onClick={() => updateNode(node.id, 'textAlign', 'left')} className={`p-1 rounded ${node.textAlign === 'left' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`} title="左对齐"><AlignLeft className="w-3 h-3" /></button>
                            <button onClick={() => updateNode(node.id, 'textAlign', 'center')} className={`p-1 rounded ${(node.textAlign === 'center' || !node.textAlign) ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`} title="水平居中"><AlignCenter className="w-3 h-3" /></button>
                            <button onClick={() => updateNode(node.id, 'textAlign', 'right')} className={`p-1 rounded ${node.textAlign === 'right' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`} title="右对齐"><AlignRight className="w-3 h-3" /></button>
                         </div>
                         <div className="h-4 w-px bg-gray-300 mx-2" />
                         <div className="flex bg-gray-100 rounded p-1 gap-1">
                            <button onClick={() => updateNode(node.id, 'verticalAlign', 'top')} className={`p-1 rounded ${node.verticalAlign === 'top' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`} title="顶对齐"><ArrowUpFromLine className="w-3 h-3" /></button>
                            <button onClick={() => updateNode(node.id, 'verticalAlign', 'center')} className={`p-1 rounded ${(node.verticalAlign === 'center' || !node.verticalAlign) ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`} title="垂直居中"><MoveVertical className="w-3 h-3" /></button>
                            <button onClick={() => updateNode(node.id, 'verticalAlign', 'bottom')} className={`p-1 rounded ${node.verticalAlign === 'bottom' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`} title="底对齐"><ArrowDownToLine className="w-3 h-3" /></button>
                         </div>
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2"><Layers className="w-3 h-3" /> 图层顺序</label>
                        <div className="flex bg-gray-100 rounded p-1 gap-1">
                           <button onClick={bringToFront} className="p-1 rounded text-gray-500 hover:text-blue-600 hover:bg-white" title="置于顶层"><BringToFront className="w-3 h-3" /></button>
                           <button onClick={sendToBack} className="p-1 rounded text-gray-500 hover:text-blue-600 hover:bg-white" title="置于底层"><SendToBack className="w-3 h-3" /></button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-gray-100">
                      <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2"><Palette className="w-3 h-3" /> 语义颜色 (批量)</label>
                      <div className="grid grid-cols-6 gap-2">
                        {Object.keys(COLOR_PALETTES).map(key => (
                          <button key={key} onClick={() => updateNode(node.id, 'theme', key)} className={`w-8 h-8 rounded-full border-2 ${node.theme === key ? 'border-gray-600 scale-110' : 'border-transparent'}`} style={{backgroundColor: COLOR_PALETTES[key].hex}} />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2"><Maximize className="w-3 h-3" /> 布局 (批量统一)</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div><span className="text-[10px] text-gray-400">X</span><input type="number" value={node.x} onChange={(e) => updateNode(node.id, 'x', parseFloat(e.target.value))} className="w-full p-1 border rounded text-xs"/></div>
                        <div><span className="text-[10px] text-gray-400">Y</span><input type="number" value={node.y} onChange={(e) => updateNode(node.id, 'y', parseFloat(e.target.value))} className="w-full p-1 border rounded text-xs"/></div>
                        <div><span className="text-[10px] text-gray-400">W</span><input type="number" value={node.width} onChange={(e) => updateNode(node.id, 'width', parseFloat(e.target.value))} className="w-full p-1 border rounded text-xs"/></div>
                        <div><span className="text-[10px] text-gray-400">H</span><input type="number" value={node.height} onChange={(e) => updateNode(node.id, 'height', parseFloat(e.target.value))} className="w-full p-1 border rounded text-xs"/></div>
                      </div>
                    </div>
                     <div className="pt-4 border-t border-gray-100">
                        <button onClick={deleteNode} className="w-full py-2 bg-red-50 text-red-600 rounded hover:bg-red-100 flex items-center justify-center gap-2 text-sm font-medium"><Trash2 className="w-4 h-4" /> 删除选中 ({selectedCount})</button>
                     </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}
        
        {showPromptModal && (
          <PromptEditorPanel 
            systemPrompt={systemPrompt} setSystemPrompt={setSystemPrompt}
            optPrompt={optPrompt} setOptPrompt={setOptPrompt}
            decPrompt={decPrompt} setDecPrompt={setDecPrompt}
            onClose={() => setShowPromptModal(false)}
          />
        )}
        {showApiModal && (
          <ApiKeyModal apiKey={apiKey} setApiKey={setApiKey} onClose={() => setShowApiModal(false)} />
        )}
      </div>
    </div>
  );
}

// --- Helper Component for Dragging (Unchanged) ---
const DraggableNode = ({ node, children, className, onSelect, onDrag }) => {
  const elementRef = useRef(null);
  const handleMouseDown = (e) => {
    e.stopPropagation();
    const isMulti = e.shiftKey || e.ctrlKey || e.metaKey;
    onSelect(node.id, isMulti);
    if (!elementRef.current || !elementRef.current.offsetParent) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const parent = elementRef.current.offsetParent;
    const parentWidth = parent.offsetWidth;
    const parentHeight = parent.offsetHeight;
    const onMouseMove = (moveEvent) => {
      const dxPx = moveEvent.clientX - startX;
      const dyPx = moveEvent.clientY - startY;
      const dxPercent = (dxPx / parentWidth) * 100;
      const dyPercent = (dyPx / parentHeight) * 100;
    };
    const onMouseUp = (upEvent) => {
      const dxPx = upEvent.clientX - startX;
      const dyPx = upEvent.clientY - startY;
      const dxPercent = (dxPx / parentWidth) * 100;
      const dyPercent = (dyPx / parentHeight) * 100;
      if (dxPx !== 0 || dyPx !== 0) onDrag(node.id, dxPercent, dyPercent);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };
  return (
    <div ref={elementRef} className={className} style={{ left: `${node.x}%`, top: `${node.y}%`, width: `${node.width}%`, height: `${node.height}%`, cursor: 'move' }} onMouseDown={handleMouseDown}>
      {children}
    </div>
  );
};