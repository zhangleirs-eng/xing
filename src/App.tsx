import React, { useState, useRef, useEffect, ChangeEvent } from 'react';
import html2canvas from 'html2canvas';
import { 
  Edit3, 
  Settings, 
  Download, 
  RefreshCw, 
  Upload, 
  Sliders, 
  HelpCircle, 
  Eye, 
  EyeOff, 
  ChevronLeft, 
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { OverlayField, ConfigState } from './types';

// Standard Google Font loader helper
const loadGoogleFont = (fontName: string) => {
  if (fontName === 'system-ui') return;
  const id = `font-${fontName.toLowerCase()}`;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(' ', '+')}:wght@400;500;600;700;800&display=swap`;
  document.head.appendChild(link);
};

export default function App() {
  // Pre-loaded fonts list
  const fontOptions = [
    { name: '系统默认', value: 'system-ui' },
    { name: 'Inter (超凡透析卡片)', value: 'Inter' },
    { name: 'Rubik (精致圆润数字)', value: 'Rubik' },
    { name: 'Montserrat (高端优雅等宽)', value: 'Montserrat' },
    { name: 'Ubuntu (饱满圆体)', value: 'Ubuntu' },
  ];

  const defaultFields: Record<string, OverlayField> = {
    // Top status bar fields (bonus for completion)
    topTime: {
      id: 'topTime',
      name: '顶部状态栏 - 时间',
      value: '17:28',
      defaultValue: '17:28',
      x: 12.3,
      y: 1.5,
      width: 12,
      height: 1.8,
      fontSize: 3.3,
      color: '#111827',
      fontWeight: 'bold',
      align: 'center',
      badgeType: 'none',
    },
    topNetwork: {
      id: 'topNetwork',
      name: '顶部状态栏 - 信号5G',
      value: '5G',
      defaultValue: '5G',
      x: 77.0,
      y: 1.5,
      width: 6,
      height: 1.8,
      fontSize: 2.8,
      color: '#111827',
      fontWeight: 'bold',
      align: 'center',
      badgeType: 'none',
    },
    topBattery: {
      id: 'topBattery',
      name: '顶部状态栏 - 电量80%',
      value: '80',
      defaultValue: '80',
      x: 84.1,
      y: 1.5,
      width: 6,
      height: 1.8,
      fontSize: 2.6,
      color: '#111827',
      fontWeight: 'bold',
      align: 'center',
      badgeType: 'none',
    },
    // Core requested red-box fields
    personalIncome: {
      id: 'personalIncome',
      name: '核心数据 - 个人收益',
      value: '7260.36',
      defaultValue: '7260.36',
      x: 13.5,
      y: 39.3,
      width: 29.5,
      height: 3.2,
      fontSize: 5.6,
      color: '#4e4cda', // Exact blue-violet tone
      fontWeight: '800',
      align: 'center',
      badgeType: 'purple',
    },
    totalIncome: {
      id: 'totalIncome',
      name: '核心数据 - 累计收益',
      value: '34502.54',
      defaultValue: '34502.54',
      x: 56.5,
      y: 39.3,
      width: 29.5,
      height: 3.2,
      fontSize: 5.6,
      color: '#4e4cda',
      fontWeight: '800',
      align: 'center',
      badgeType: 'purple',
    },
    // Item 1 迅雷网盘 
    item1Income: {
      id: 'item1Income',
      name: '迅雷网盘(上) - 收益',
      value: '1.1元',
      defaultValue: '1.1元',
      x: 32.2,
      y: 52.0,
      width: 18.0,
      height: 2.1,
      fontSize: 3.3,
      color: '#4e4cda',
      fontWeight: '600',
      align: 'left',
      badgeType: 'red',
    },
    item1Uid: {
      id: 'item1Uid',
      name: '迅雷网盘(上) - 账号/UID',
      value: '1976455625',
      defaultValue: '1976455625',
      x: 35.1,
      y: 57.3,
      width: 38.0,
      height: 2.1,
      fontSize: 3.3,
      color: '#111827',
      fontWeight: '500',
      align: 'left',
      badgeType: 'red',
    },
    item1SettleTo: {
      id: 'item1SettleTo',
      name: '迅雷网盘(上) - 数据结算至',
      value: '2026-05-01',
      defaultValue: '2026-05-01',
      x: 26.2,
      y: 61.9,
      width: 38.0,
      height: 2.1,
      fontSize: 3.2,
      color: '#111827',
      fontWeight: '500',
      align: 'left',
      badgeType: 'red',
    },
    // Overall settlement metrics
    updateDate: {
      id: 'updateDate',
      name: '汇总结算 - 数据更新日期',
      value: '2026-05-03',
      defaultValue: '2026-05-03',
      x: 28.5,
      y: 67.3,
      width: 19.5,
      height: 1.9,
      fontSize: 2.9,
      color: '#6b7280',
      fontWeight: 'normal',
      align: 'left',
      badgeType: 'gray',
    },
    settleDate: {
      id: 'settleDate',
      name: '汇总结算 - 数据结算日期',
      value: '2026-05-01',
      defaultValue: '2026-05-01',
      x: 79.8,
      y: 67.3,
      width: 17.5,
      height: 1.9,
      fontSize: 2.9,
      color: '#6b7280',
      fontWeight: 'normal',
      align: 'left',
      badgeType: 'gray',
    },
    // Item 2 迅雷网盘
    item2Income: {
      id: 'item2Income',
      name: '迅雷网盘(下) - 收益',
      value: '3705.81元',
      defaultValue: '3705.81元',
      x: 32.2,
      y: 77.1,
      width: 18.0,
      height: 2.1,
      fontSize: 3.3,
      color: '#4e4cda', // Blue-violet theme text
      fontWeight: '600',
      align: 'left',
      badgeType: 'red',
    },
    item2Uid: {
      id: 'item2Uid',
      name: '迅雷网盘(下) - 账号/UID',
      value: '1976455625',
      defaultValue: '1976455625',
      x: 35.1,
      y: 82.3,
      width: 38.0,
      height: 2.1,
      fontSize: 3.3,
      color: '#111827',
      fontWeight: '500',
      align: 'left',
      badgeType: 'red',
    },
    item2SettleTo: {
      id: 'item2SettleTo',
      name: '迅雷网盘(下) - 数据结算至',
      value: '2026-05-01',
      defaultValue: '2026-05-01',
      x: 26.2,
      y: 87.0,
      width: 38.0,
      height: 2.1,
      fontSize: 3.2,
      color: '#111827',
      fontWeight: '500',
      align: 'left',
      badgeType: 'red',
    },
  };

  // State initialization
  const [fields, setFields] = useState<Record<string, OverlayField>>(() => {
    const saved = localStorage.getItem('modifier_fields_config');
    return saved ? JSON.parse(saved) : defaultFields;
  });

  const [bgImage, setBgImage] = useState<string>(() => {
    return localStorage.getItem('modifier_bg_image') || '/input_file_0.png';
  });

  const [selectedFont, setSelectedFont] = useState<string>(() => {
    return localStorage.getItem('modifier_selected_font') || 'system-ui';
  });

  const [bgOpacity, setBgOpacity] = useState<number>(100);
  const [showRedBoxes, setShowRedBoxes] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'edit' | 'position' | 'assets'>('edit');
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>('personalIncome');
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
  const [showHelper, setShowHelper] = useState<boolean>(true);
  const [imageError, setImageError] = useState<boolean>(false);
  const [exporting, setExporting] = useState<boolean>(false);

  // System Live Clock
  const [liveTime, setLiveTime] = useState<string>(() => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  });
  const [useRealTime, setUseRealTime] = useState<boolean>(() => {
    const saved = localStorage.getItem('modifier_use_real_time');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto update real-time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLiveTime(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Save settings persist
  useEffect(() => {
    localStorage.setItem('modifier_use_real_time', JSON.stringify(useRealTime));
  }, [useRealTime]);

  // Auto Load fonts on select
  useEffect(() => {
    loadGoogleFont(selectedFont);
    localStorage.setItem('modifier_selected_font', selectedFont);
  }, [selectedFont]);

  // Save fields state to local storage
  useEffect(() => {
    localStorage.setItem('modifier_fields_config', JSON.stringify(fields));
  }, [fields]);

  // Handle updates to field values
  const updateFieldValue = (id: string, val: string) => {
    setFields(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        value: val
      }
    }));
  };

  // Handle position modifications
  const updateFieldPosition = (id: string, key: 'x' | 'y' | 'width' | 'height' | 'fontSize', value: number) => {
    setFields(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [key]: parseFloat(value.toFixed(2))
      }
    }));
  };

  // File upload handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64 = event.target.result as string;
          setBgImage(base64);
          localStorage.setItem('modifier_bg_image', base64);
          setImageError(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Reset to default coordinates and values
  const handleReset = () => {
    if (window.confirm('确定要恢复到默认值和默认定位位置吗？')) {
      setFields(defaultFields);
      setBgImage('/input_file_0.png');
      setSelectedFont('system-ui');
      localStorage.removeItem('modifier_bg_image');
      localStorage.removeItem('modifier_fields_config');
      localStorage.removeItem('modifier_selected_font');
      setImageError(false);
    }
  };

  // Export as file screenshot using html2canvas
  const handleScreenshotExport = async () => {
    if (!containerRef.current) return;
    setExporting(true);
    
    // Briefly hide the highlighted red boxes during export
    const wasShowingRedBoxes = showRedBoxes;
    setShowRedBoxes(false);

    // Wait short time for react rendering to catch up
    await new Promise(resolve => setTimeout(resolve, 300));

    try {
      const canvas = await html2canvas(containerRef.current, {
        useCORS: true,
        allowTaint: true,
        scale: 2.22, // High resolution output for crisp text
        backgroundColor: null,
      });

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `自定义账单数据_${new Date().toISOString().split('T')[0]}.png`;
      link.href = url;
      link.click();
    } catch (e: any) {
      console.error('导出图片失败:', e);
      alert('无法通过html2canvas截图。您可以直接通过手机或浏览器进行截图（系统会自动隐藏控制栏，适合截图）。');
    } finally {
      setShowRedBoxes(wasShowingRedBoxes);
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-gray-800 flex flex-col antialiased">
      {/* Dynamic font connection load */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

      {/* Top Application Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-m">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">账单底图数据修改器</h1>
            <p className="text-xs text-gray-500 font-mono mt-0.5">绝对像素覆盖技术 · 高度防偏移设计 · 一键高清输出</p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end md:self-auto uppercase">
          <button 
            onClick={() => setShowHelper(!showHelper)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition ${showHelper ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showHelper ? '隐藏说明' : '使用指南'}</span>
          </button>

          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-100 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>重置初始化</span>
          </button>

          <button
            onClick={handleScreenshotExport}
            disabled={exporting}
            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 transition shadow-sm hover:shadow active:scale-95 disabled:bg-indigo-300 disabled:scale-100"
          >
            {exporting ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>生成中...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>导出高清图片</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Helper Tips Column */}
      {showHelper && (
        <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 border-b border-amber-200 px-6 py-3.5 text-amber-900 text-xs flex items-start gap-3">
          <span className="p-1 rounded bg-amber-200 text-amber-800 font-semibold font-mono">提示</span>
          <div className="space-y-1">
            <p className="font-medium">使用指引：</p>
            <ul className="list-decimal pl-4 space-y-0.5">
              <li><strong>加载底图</strong>：默认直接自动加载页面中的第一张图（从 <code className="bg-amber-100/80 px-1 rounded text-red-700">/input_file_0.png</code> 获取）。</li>
              <li>如果默认图片未加载，可在右侧<strong>【底图管理】</strong>面板中直接拖拽上传第一张图。</li>
              <li><strong>修改数据</strong>：在左侧效果图中直接<strong>双击</strong>红色虚线区域，即可就地修改数值，或使用右侧表单。</li>
              <li><strong>微调位置</strong>：如字行对不齐，可点击右侧的<strong>【位置微调】</strong>，拖动滑块极其精细地调整文字的位置（X, Y轴）、宽度、字号，直到完全吻合。</li>
              <li><strong>屏蔽框体</strong>：截图/导出前可关闭<strong>“显示红框虚线”</strong>，界面将变透明完美的图层，可以直接保存或下载。</li>
            </ul>
          </div>
        </div>
      )}

      {/* Main Canvas + Control Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
        
        {/* Left Interactive Canvas Panel */}
        <div className="flex-1 p-4 md:p-8 flex items-center justify-center overflow-auto bg-gray-100">
          <div className="max-w-md w-full flex flex-col items-center">
            
            {/* The Smartphone View Container with relative positioning context */}
            <div 
              ref={containerRef}
              id="phone-frame"
              className="relative w-full aspect-[1080/2400] bg-white rounded-2xl shadow-xl overflow-hidden @container border border-gray-300/60 select-none group"
              style={{ fontFamily: selectedFont === 'system-ui' ? 'inherit' : selectedFont }}
            >
              {/* Background Base Map Image directly as base layer */}
              {imageError ? (
                <div className="absolute inset-0 bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
                  <Upload className="w-12 h-12 text-gray-300 mb-3 animate-bounce" />
                  <p className="text-gray-500 font-semibold text-sm mb-1">未检测到自动底图文件</p>
                  <p className="text-gray-400 text-xs max-w-xs mb-3">平台底图映射处理中，您可以通过右侧“底图管理”直上传底图以激活编辑画布。</p>
                  <label className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold cursor-pointer hover:bg-indigo-700 transition">
                    上传第一张底图
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="hidden" 
                    />
                  </label>
                </div>
              ) : (
                <img 
                  src={bgImage} 
                  alt="账单背景底图"
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
                  style={{ opacity: bgOpacity / 100 }}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    console.log('Default source failed, trigger prompt fallback state.');
                    setImageError(true);
                  }}
                />
              )}

              {/* Absolute Overlay Layer for Interactive editable boxes */}
              <div className="absolute inset-0 w-full h-full">
                {(Object.values(fields) as OverlayField[]).map((field) => {
                  const isSelected = selectedFieldId === field.id;
                  const isEditing = editingFieldId === field.id;
                  
                  // Hide status bar overlays if we're exporting unless the user wishes
                  const isStatusBar = ['topTime', 'topNetwork', 'topBattery'].includes(field.id);
                  const showOutline = showRedBoxes && (!isStatusBar || isSelected);

                  // Dynamically resolve value for system-bound time
                  const displayValue = (field.id === 'topTime' && useRealTime) ? liveTime : field.value;

                  return (
                    <div
                      key={field.id}
                      className={`absolute cursor-pointer flex items-center justify-center transition-all ${
                        showOutline
                          ? isSelected
                            ? 'border border-dashed border-red-500 bg-red-50/10 min-h-[1.5em] shadow-[0_0_4px_#ef4444]'
                            : 'border border-dashed border-red-300 hover:border-red-500 bg-red-10/5 min-h-[1.2em]'
                          : ''
                      }`}
                      style={{
                        left: `${field.x}%`,
                        top: `${field.y}%`,
                        width: `${field.width}%`,
                        height: `${field.height}%`,
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFieldId(field.id);
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        setSelectedFieldId(field.id);
                        if (field.id === 'topTime' && useRealTime) {
                          alert('当前已开启 “自动获取系统时间”，无需手动微调内容。如需自定义，请在右侧面板关闭自动同步。');
                          return;
                        }
                        setEditingFieldId(field.id);
                      }}
                      title="双击直接编辑"
                    >
                      {isEditing && !(field.id === 'topTime' && useRealTime) ? (
                        <input
                          type="text"
                          value={field.value}
                          onChange={(e) => updateFieldValue(field.id, e.target.value)}
                          onBlur={() => setEditingFieldId(null)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              setEditingFieldId(null);
                            }
                          }}
                          className="w-full h-full border-none outline-none ring-0 p-0 m-0 bg-amber-50 rounded shadow-inner font-semibold placeholder-transparent text-center"
                          style={{
                            color: field.color,
                            fontSize: `${field.fontSize}cqw`,
                            fontWeight: field.fontWeight,
                            textAlign: field.align,
                          }}
                          autoFocus
                        />
                      ) : (
                        <span
                          className={`w-full overflow-hidden text-ellipsis whitespace-nowrap px-0.5 tracking-tight relative cursor-text select-text ${
                            field.fontWeight === 'bold' ? 'font-bold' : 
                            field.fontWeight === '800' ? 'font-extrabold' : ''
                          }`}
                          style={{
                            color: field.color,
                            fontSize: `${field.fontSize}cqw`,
                            fontWeight: field.fontWeight,
                            textAlign: field.align,
                            wordBreak: 'break-all'
                          }}
                          onDoubleClick={() => {
                            if (field.id === 'topTime' && useRealTime) {
                              alert('当前已开启 “自动获取系统时间”，无需手动微调内容。如需自定义，请在右侧面板关闭自动同步。');
                              return;
                            }
                            setEditingFieldId(field.id);
                          }}
                        >
                          {displayValue}
                        </span>
                      )}

                      {/* Floating tag for convenience in debug mode */}
                      {showOutline && isSelected && (
                        <div className="absolute -top-4 right-0 bg-red-500 text-[8px] text-white px-1 pt-[1px] leading-tight rounded border border-white font-mono pointer-events-none z-10 whitespace-nowrap">
                          {field.name.split(' - ')[1] || field.id}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-gray-400 font-semibold text-xs mt-3 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> 双击面板红色虚线框内可就地编辑内容
            </p>

          </div>
        </div>

        {/* Right Tabbed Custom Controller Panel */}
        <aside className="w-full lg:w-[450px] bg-white border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col shrink-0 overflow-y-auto max-h-[500px] lg:max-h-none">
          
          {/* Tabs Selector */}
          <div className="flex border-b border-gray-100 bg-gray-50 p-2 gap-1.5 sticky top-0 z-20">
            <button 
              onClick={() => setActiveTab('edit')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition ${
                activeTab === 'edit' ? 'bg-white tracking-tight shadow-sm text-indigo-700 font-bold border border-gray-200/50' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>数据修改</span>
            </button>
            <button 
              onClick={() => setActiveTab('position')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition ${
                activeTab === 'position' ? 'bg-white tracking-tight shadow-sm text-indigo-700 font-bold border border-gray-200/50' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>位置微调</span>
            </button>
            <button 
              onClick={() => setActiveTab('assets')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition ${
                activeTab === 'assets' ? 'bg-white tracking-tight shadow-sm text-indigo-700 font-bold border border-gray-200/50' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>设置 & 底图</span>
            </button>
          </div>

          <div className="p-6 flex-1 flex flex-col gap-6 min-h-0 overflow-y-auto">
            
            {/* Tab 1: Direct Fields Values Editing Form */}
            {activeTab === 'edit' && (
              <div className="space-y-4">
                <div className="bg-indigo-50/50 p-3 rounded-lg border border-indigo-100">
                  <h3 className="text-xs font-bold text-indigo-900 flex items-center gap-1">
                    <Edit3 className="w-3.5 h-3.5" /> 快捷账单文本编辑
                  </h3>
                  <p className="text-[10px] text-indigo-700 mt-1">
                    直接编辑下方的表单，画布中对应的数据层将完全实时匹配。
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Map over requested red-boxed bill elements */}
                  {(Object.values(fields) as OverlayField[]).map((field) => (
                    <div 
                      key={field.id}
                      className={`p-3 rounded-xl border transition-all ${
                        selectedFieldId === field.id 
                          ? 'border-indigo-400 bg-indigo-50/20 shadow-sm ring-1 ring-indigo-300' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedFieldId(field.id)}
                    >
                      <label className="text-xs font-bold text-gray-700 flex items-center justify-between mb-1.5">
                        <span className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${
                            field.badgeType === 'purple' ? 'bg-indigo-500' :
                            field.badgeType === 'red' ? 'bg-red-500' :
                            field.badgeType === 'gray' ? 'bg-gray-400' : 'bg-gray-300'
                          }`} />
                          {field.name}
                        </span>
                        <span className="text-[10px] font-mono font-medium text-gray-400">组件: {field.id}</span>
                      </label>

                      {field.id === 'topTime' && (
                        <div className="mb-2 flex items-center justify-between bg-indigo-50/50 px-3 py-1.5 rounded-lg border border-indigo-100/50">
                          <span className="text-xs text-indigo-700 font-bold">自动同步手机系统真实时刻</span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={useRealTime} 
                              onChange={(e) => setUseRealTime(e.target.checked)}
                              className="sr-only peer" 
                            />
                            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-indigo-600"></div>
                          </label>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <input
                          type="text"
                          disabled={field.id === 'topTime' && useRealTime}
                          value={field.id === 'topTime' && useRealTime ? `${liveTime} (设备实际时间)` : field.value}
                          onChange={(e) => updateFieldValue(field.id, e.target.value)}
                          className={`flex-1 px-3 py-1.5 text-sm rounded-lg border focus:border-indigo-500 outline-none transition font-medium ${
                            field.id === 'topTime' && useRealTime 
                              ? 'bg-indigo-50/30 text-indigo-600 border-indigo-200/60 cursor-not-allowed font-mono' 
                              : 'bg-gray-50 border-gray-200 text-gray-900 hover:bg-white focus:bg-white'
                          }`}
                        />
                        <button
                          onClick={() => updateFieldValue(field.id, field.defaultValue)}
                          disabled={field.id === 'topTime' && useRealTime}
                          className="px-2.5 py-1.5 border border-gray-200 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-100 rounded-lg text-xs font-semibold text-gray-500 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-500 disabled:hover:border-gray-200"
                          title="恢复该项默认值"
                        >
                          重置
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Position Fine-tuning Controllers with slider mechanics */}
            {activeTab === 'position' && (
              <div className="space-y-5">
                <div className="bg-sky-50 p-3 rounded-lg border border-sky-100">
                  <h3 className="text-xs font-bold text-sky-900 flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5" /> 绝对定位微调面板
                  </h3>
                  <p className="text-[10px] text-sky-700 mt-1">
                    在左侧图层点击你要调整的红色框，然后拖拽下方滑块可以以0.01%的精度上下左右和缩放图层以匹配新底图！
                  </p>
                </div>

                {selectedFieldId && fields[selectedFieldId] ? (
                  <div className="space-y-4 pt-2">
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
                      <p className="text-xs font-extrabold text-gray-900 border-b border-gray-200 pb-2 flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-indigo-500" />
                        当前选中：{fields[selectedFieldId].name}
                      </p>

                      <div className="space-y-4 mt-4">
                        {/* Horizontal X axis */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-gray-600 mb-1">
                            <span>水平偏移 (X轴)</span>
                            <span className="font-mono bg-white px-1.5 py-0.5 border rounded text-indigo-600">{fields[selectedFieldId].x}%</span>
                          </div>
                          <input 
                            type="range"
                            min="0"
                            max="100"
                            step="0.05"
                            value={fields[selectedFieldId].x}
                            onChange={(e) => updateFieldPosition(selectedFieldId, 'x', parseFloat(e.target.value))}
                            className="w-full text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                          />
                        </div>

                        {/* Vertical Y axis */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-gray-600 mb-1">
                            <span>垂直偏移 (Y轴)</span>
                            <span className="font-mono bg-white px-1.5 py-0.5 border rounded text-indigo-600">{fields[selectedFieldId].y}%</span>
                          </div>
                          <input 
                            type="range"
                            min="0"
                            max="100"
                            step="0.05"
                            value={fields[selectedFieldId].y}
                            onChange={(e) => updateFieldPosition(selectedFieldId, 'y', parseFloat(e.target.value))}
                            className="w-full cursor-pointer"
                          />
                        </div>

                        {/* Width block sizing */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-gray-600 mb-1">
                            <span>覆盖框宽度</span>
                            <span className="font-mono bg-white px-1.5 py-0.5 border rounded text-indigo-600">{fields[selectedFieldId].width}%</span>
                          </div>
                          <input 
                            type="range"
                            min="1"
                            max="80"
                            step="0.1"
                            value={fields[selectedFieldId].width}
                            onChange={(e) => updateFieldPosition(selectedFieldId, 'width', parseFloat(e.target.value))}
                            className="w-full cursor-pointer"
                          />
                        </div>

                        {/* Font size */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-gray-600 mb-1">
                            <span>相对字号大小</span>
                            <span className="font-mono bg-white px-1.5 py-0.5 border rounded text-indigo-600">{fields[selectedFieldId].fontSize} cqw</span>
                          </div>
                          <input 
                            type="range"
                            min="1"
                            max="12"
                            step="0.05"
                            value={fields[selectedFieldId].fontSize}
                            onChange={(e) => updateFieldPosition(selectedFieldId, 'fontSize', parseFloat(e.target.value))}
                            className="w-full cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          const keys = Object.keys(fields);
                          const currentIndex = keys.indexOf(selectedFieldId);
                          if (currentIndex > 0) {
                            setSelectedFieldId(keys[currentIndex - 1]);
                          }
                        }}
                        className="flex-1 py-1.5 border border-gray-200 text-gray-600 rounded-lg text-xs font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" /> 上个字段
                      </button>
                      <button 
                        onClick={() => {
                          const keys = Object.keys(fields);
                          const currentIndex = keys.indexOf(selectedFieldId);
                          if (currentIndex < keys.length - 1) {
                            setSelectedFieldId(keys[currentIndex + 1]);
                          }
                        }}
                        className="flex-1 py-1.5 border border-gray-200 text-gray-600 rounded-lg text-xs font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-1"
                      >
                        下个字段 <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-400 border border-dashed rounded-xl border-gray-200">
                    <Sliders className="w-8 h-8 mx-auto text-gray-300 mb-2" />
                    <p className="text-xs">请在左侧预览图中点击要微调的数据组件区域</p>
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Advanced Styles & Image Source settings */}
            {activeTab === 'assets' && (
              <div className="space-y-6">
                {/* Visual Settings Grid */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-gray-900 border-l-2 border-indigo-500 pl-2">视觉及画布控制</h3>
                  
                  {/* Font dropdown selection */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">选择渲染字体</label>
                    <select
                      value={selectedFont}
                      onChange={(e) => setSelectedFont(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-indigo-500 outline-none transition font-medium text-gray-700"
                    >
                      {fontOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.name}</option>
                      ))}
                    </select>
                    <span className="text-[10px] text-gray-400">选择加载极度逼真的系统内置或网络手感字体。</span>
                  </div>

                  {/* Red box visibility toggle */}
                  <div className="flex items-center justify-between p-3 border border-gray-100 bg-gray-50/50 rounded-xl mt-3">
                    <div>
                      <span className="text-xs font-bold text-gray-700 block">显示红色虚线框</span>
                      <span className="text-[10px] text-gray-400">用于定位。导出时会自动隐藏。</span>
                    </div>
                    <button 
                      onClick={() => setShowRedBoxes(!showRedBoxes)}
                      className={`p-1.5 rounded-lg border transition ${
                        showRedBoxes 
                          ? 'bg-red-50 border-red-200 text-red-500' 
                          : 'bg-white border-gray-200 text-gray-400'
                      }`}
                    >
                      {showRedBoxes ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Background base-map opacity helper */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-600 mb-1">
                      <span>底图透明度 (层匹配检测)</span>
                      <span className="font-mono text-indigo-600">{bgOpacity}%</span>
                    </div>
                    <input 
                      type="range"
                      min="10"
                      max="100"
                      step="5"
                      value={bgOpacity}
                      onChange={(e) => setBgOpacity(parseInt(e.target.value))}
                      className="w-full cursor-pointer"
                    />
                  </div>
                </div>

                {/* File Upload Zone */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold text-gray-900 border-l-2 border-indigo-500 pl-2">高保真底图上传中心</h3>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-200 hover:border-indigo-400 rounded-xl p-6 text-center cursor-pointer transition bg-gray-50 hover:bg-indigo-50/10 group"
                  >
                    <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2 group-hover:text-indigo-500 group-hover:scale-105 transition" />
                    <span className="text-xs font-bold text-gray-700 block mb-0.5">点击或拖拽上传新底图</span>
                    <span className="text-[10px] text-gray-400 block">PNG, JPG 格式，尺寸需与原账单图完全一致</span>
                    <input 
                      ref={fileInputRef}
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="hidden" 
                    />
                  </div>
                  <div className="p-3 bg-amber-50 rounded-lg text-[10px] text-amber-800 leading-normal space-y-1">
                    <p className="font-bold">本地底图恢复方式：</p>
                    <p>
                      如果底图上传错误，只需点击顶部的“重置初始化”按钮，即可随时切回到系统最初自动获取的 <strong>/input_file_0.png</strong> 资源。
                    </p>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Core watermark credit block */}
          <footer className="p-4 border-t border-gray-100 bg-gray-50 text-[10px] text-gray-400 font-mono text-center">
            PRO BILL CANVAS BUILDER ENG v4.2
          </footer>
        </aside>

      </div>
    </div>
  );
}
