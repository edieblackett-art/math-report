
import React, { useState, useMemo } from 'react';
import {
  Printer,
  RotateCcw,
  TrendingUp,
  Brain,
  CheckCircle2,
  AlertCircle,
  Clock,
  Star,
  Plus,
  Trash2
} from 'lucide-react';

/**
 * MathAssessmentReport.jsx
 * A complete, self-contained React component that renders a printable
 * math assessment report UI. Tailwind CSS classes are used throughout.
 *
 * This file replaces the earlier placeholder and is ready to be used
 * as /src/MathAssessmentReport.jsx in the Vite + React + Tailwind project.
 */

/* ---------------------------
   Small reusable components
   --------------------------- */

const StarRating = ({ value = 3, onChange = () => {}, max = 5, readOnly = false }) => {
  const getColor = (val) => {
    if (val <= 2) return 'text-red-500';
    if (val <= 3.5) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="flex space-x-1 items-center">
      {[...Array(max)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={`cursor-pointer ${i < value ? getColor(value) : 'text-gray-200'} ${readOnly ? 'cursor-default' : ''}`}
          fill={i < value ? 'currentColor' : 'none'}
          onClick={() => !readOnly && onChange(i + 1)}
        />
      ))}
    </div>
  );
};

const EditableText = ({ value, onChange, className = '', placeholder = '', type = 'text', suffix = null }) => {
  return (
    <div className="relative inline-block w-full">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`bg-transparent border-b border-gray-300 hover:border-blue-400 focus:border-blue-600 focus:outline-none transition-colors px-1 w-full text-left ${className}`}
        placeholder={placeholder}
      />
      {suffix && <span className="absolute right-0 top-0 text-gray-500 pointer-events-none">{suffix}</span>}
    </div>
  );
};

const DonutChart = ({ data = {}, colors = [], size = 120, label = '', total = 100 }) => {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 10;
  const circumference = 2 * Math.PI * r;
  let accumulatedAngle = -90;

  const entries = Object.entries(data);
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {entries.map(([key, value], index) => {
          const percentage = value / total;
          const strokeDasharray = `${circumference * percentage} ${circumference}`;
          const rotation = accumulatedAngle;
          accumulatedAngle += percentage * 360;
          return (
            <circle
              key={key}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={colors[index] || '#ddd'}
              strokeWidth="12"
              strokeDasharray={strokeDasharray}
              transform={`rotate(${rotation} ${cx} ${cy})`}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-sm font-semibold text-gray-800">{label}</div>
      </div>
    </div>
  );
};

/* ---------------------------
   Main Component
   --------------------------- */

export default function MathAssessmentReport() {
  // Student basic info
  const [student, setStudent] = useState({
    name: '张小明',
    lastScore: 92,
    rank: '5',
    date: new Date().toISOString().split('T')[0],
    totalTime: 60,
    timeDistribution: { calc: 20, app: 25, sync: 15 },
    scoreDistribution: { calc: 38, app: 32, sync: 25 },
    totalScore: 95
  });

  const [capabilities, setCapabilities] = useState({
    calc: 80, data: 60, space: 70, logic: 50, abstract: 65, transfer: 55
  });

  const standardCapabilities = { calc: 85, data: 75, space: 70, logic: 75, abstract: 70, transfer: 70 };

  const KNOWLEDGE_POINTS = [
    { id: 1, module: '数与代数', name: '多位数相乘' },
    { id: 2, module: '数与代数', name: '竖式计算' },
    { id: 3, module: '数与代数', name: '简便计算' },
    { id: 4, module: '数与代数', name: '等量代换' },
    { id: 5, module: '应用题', name: '路程问题' },
    { id: 6, module: '应用题', name: '倍数问题' },
    { id: 7, module: '周期规律', name: '找规律' },
    { id: 8, module: '平面几何', name: '周长计算' },
  ];

  const [knowledgeData, setKnowledgeData] = useState(
    KNOWLEDGE_POINTS.map(k => ({ ...k, mastery: 3, advice: '需要巩固', hours: 1 }))
  );

  const [habits, setHabits] = useState([
    { name: '听课习惯', score: 4 },
    { name: '笔记习惯', score: 3 },
    { name: '作业习惯', score: 5 },
    { name: '审题习惯', score: 2 }
  ]);

  const [psychology, setPsychology] = useState([
    { name: '学习兴趣', score: 80 },
    { name: '学习态度', score: 90 },
    { name: '自信心', score: 60 }
  ]);

  const SWOT_PRESETS = {
    strengths: ["计算速度快，准确率高", "卷面整洁，书写规范", "课堂互动积极"],
    weaknesses: ["审题粗心", "计算错误较多"],
    potential: ["逻辑推理潜力大", "对数学趣题感兴趣"],
    crisis: ["对数学产生厌学情绪", "考场心态欠佳"]
  };

  const [swot, setSwot] = useState({
    strengths: [],
    weaknesses: [],
    potential: [],
    crisis: []
  });

  const [customSwotInput, setCustomSwotInput] = useState('');

  /* ---------------------------
     Derived data & helpers
     --------------------------- */

  const knowledgeSummary = useMemo(() => {
    const avg = (knowledgeData.reduce((s, k) => s + k.mastery, 0) / knowledgeData.length) || 0;
    const hours = knowledgeData.reduce((s, k) => s + Number(k.hours || 0), 0);
    return { avg: avg.toFixed(1), hours };
  }, [knowledgeData]);

  const handlePrint = () => {
    try {
      window.print();
    } catch (e) {
      alert('请使用浏览器的打印功能 (Ctrl/Cmd+P)');
    }
  };

  const updateSwot = (section, text) => {
    setSwot(prev => ({ ...prev, [section]: [...prev[section], text] }));
  };

  const removeSwot = (section, idx) => {
    setSwot(prev => {
      const arr = [...prev[section]];
      arr.splice(idx, 1);
      return { ...prev, [section]: arr };
    });
  };

  const handleRadarChange = (key, delta) => {
    setCapabilities(prev => ({ ...prev, [key]: Math.max(0, Math.min(100, prev[key] + delta)) }));
  };

  /* ---------------------------
     Simple radar helpers (SVG)
     --------------------------- */

  const radarConfig = { size: 260, cx: 130, cy: 130, r: 95 };
  const getRadarCoords = (data, scale = 1) => {
    const keys = Object.keys(data);
    const step = (Math.PI * 2) / keys.length;
    return keys.map((k, i) => {
      const angle = i * step - Math.PI / 2;
      const dist = (data[k] / 100) * radarConfig.r * scale;
      return { x: radarConfig.cx + dist * Math.cos(angle), y: radarConfig.cy + dist * Math.sin(angle), key: k, value: data[k] };
    });
  };
  const radarPath = (points) => points.map((p, i) => (i === 0 ? 'M' : 'L') + ` ${p.x},${p.y}`).join(' ') + ' Z';

  const currentRadar = getRadarCoords(capabilities);
  const standardRadar = getRadarCoords(standardCapabilities);

  /* ---------------------------
     Render
     --------------------------- */

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 print:bg-white text-gray-800">
      {/* Controls */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 print:hidden">
        <button onClick={handlePrint} className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 flex items-center gap-2">
          <Printer size={16} /> 导出 / 打印
        </button>
      </div>

      <div className="max-w-[210mm] mx-auto bg-white shadow-xl p-6 print:p-0">
        {/* Header */}
        <header className="border-b pb-6 mb-6">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-extrabold text-blue-900">青鹏少年 · 数学学能测评报告（初步）</h1>
              <p className="text-sm text-gray-500">小学阶段 · 能力与习惯双轴诊断</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">测评日期</div>
              <input type="date" value={student.date} onChange={(e)=> setStudent({...student, date: e.target.value})} className="bg-transparent border-b border-gray-200 focus:border-blue-500 outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 mt-6 bg-blue-50 p-4 rounded">
            <div>
              <div className="text-xs text-blue-400 font-bold uppercase">学生姓名</div>
              <EditableText value={student.name} onChange={(v)=> setStudent({...student, name: v})} className="text-lg font-bold" />
            </div>
            <div>
              <div className="text-xs text-blue-400 font-bold uppercase">最近大考</div>
              <div className="flex items-baseline gap-2">
                <EditableText value={String(student.lastScore)} onChange={(v)=> setStudent({...student, lastScore: Number(v)})} className="text-lg font-bold w-16" />
                <span className="text-sm text-gray-500">分</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-blue-400 font-bold uppercase">校内排名</div>
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-gray-500">前</span>
                <EditableText value={student.rank} onChange={(v)=> setStudent({...student, rank: v})} className="text-lg font-bold w-12" />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-blue-400 font-bold uppercase">综合评价</div>
              <div className="text-xl font-bold text-green-600">
                {student.totalScore >= 90 ? '优秀' : student.totalScore >= 80 ? '良好' : '待提高'}
              </div>
            </div>
          </div>
        </header>

        {/* Body */}
        <main className="space-y-6">
          {/* Top stats: Time & Score */}
          <section className="grid grid-cols-2 gap-6">
            <div className="bg-white border p-4 rounded shadow-sm flex items-center gap-4">
              <DonutChart data={student.timeDistribution} colors={['#60A5FA','#34D399','#FBBF24']} label={`${student.totalTime} min`} total={student.totalTime} />
              <div className="flex-1 text-sm">
                <h3 className="font-bold text-gray-700 flex items-center gap-2"><Clock size={16}/> 测评用时分布</h3>
                <div className="mt-3 space-y-2">
                  {Object.entries(student.timeDistribution).map(([k,v]) => (
                    <div key={k} className="flex justify-between items-center">
                      <div className="capitalize text-gray-600">{k === 'calc' ? '计算' : k === 'app' ? '应用' : '同步'}</div>
                      <input type="number" value={v} onChange={(e)=> setStudent(p=> ({...p, timeDistribution: {...p.timeDistribution, [k]: Number(e.target.value)}, totalTime: Object.values({...p.timeDistribution, [k]: Number(e.target.value)}).reduce((a,b)=>a+b,0)}))} className="w-16 text-right border-b border-gray-200 focus:border-blue-500 outline-none" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white border p-4 rounded shadow-sm flex items-center gap-4">
              <DonutChart data={student.scoreDistribution} colors={['#818CF8','#F472B6','#34D399']} label={`${student.totalScore} 分`} total={100} />
              <div className="flex-1 text-sm">
                <h3 className="font-bold text-gray-700 flex items-center gap-2"><TrendingUp size={16}/> 测评得分分布</h3>
                <div className="mt-3 space-y-2">
                  {Object.entries(student.scoreDistribution).map(([k,v]) => (
                    <div key={k} className="flex justify-between items-center">
                      <div className="capitalize text-gray-600">{k === 'calc' ? '计算' : k === 'app' ? '应用' : '同步'}</div>
                      <input type="number" value={v} onChange={(e)=> setStudent(p=> ({...p, scoreDistribution: {...p.scoreDistribution, [k]: Number(e.target.value)}, totalScore: Object.values({...p.scoreDistribution, [k]: Number(e.target.value)}).reduce((a,b)=>a+b,0)}))} className="w-16 text-right border-b border-gray-200 focus:border-blue-500 outline-none" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Radar + Psychology */}
          <section className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-white p-4 rounded border shadow-sm">
              <h3 className="font-bold text-center text-lg mb-4 text-blue-800">六维数学能力模型</h3>
              <div className="flex justify-center">
                <svg width={radarConfig.size} height={radarConfig.size}>
                  {/* grid */}
                  {[0.2,0.4,0.6,0.8,1].map(s => (
                    <path key={s} d={radarPath(getRadarCoords({a:100,b:100,c:100,d:100,e:100,f:100}, s))} fill="none" stroke="#e5e7eb" strokeWidth="1" />
                  ))}
                  {/* axes */}
                  {currentRadar.map((p,i) => (
                    <line key={i} x1={radarConfig.cx} y1={radarConfig.cy} x2={p.x} y2={p.y} stroke="#e5e7eb" strokeWidth="1" />
                  ))}
                  {/* standard */}
                  <path d={radarPath(standardRadar)} fill="rgba(156,163,175,0.12)" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="6 4" />
                  {/* current */}
                  <path d={radarPath(currentRadar)} fill="rgba(59,130,246,0.25)" stroke="#2563eb" strokeWidth="2" />
                  {/* points */}
                  {currentRadar.map((p,i) => (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r="5" fill="#2563eb" />
                      <text x={p.x + (p.x - radarConfig.cx) * 0.2} y={p.y + (p.y - radarConfig.cy) * 0.2} textAnchor="middle" fontSize="11" fill="#374151">
                        {['运算','数据','空间','逻辑','抽象','迁移'][i]}
                      </text>
                      <foreignObject x={p.x-18} y={p.y-28} width="36" height="40">
                        <div className="flex flex-col items-center gap-1">
                          <button onClick={() => handleRadarChange(p.key, 5)} className="bg-blue-100 rounded p-1"><Plus size={10} /></button>
                          <button onClick={() => handleRadarChange(p.key, -5)} className="bg-red-100 rounded p-1 mt-1"><Trash2 size={10} /></button>
                        </div>
                      </foreignObject>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            <div className="bg-white p-4 rounded border shadow-sm">
              <h3 className="font-bold text-lg text-pink-700 flex items-center gap-2"><Brain size={18}/> 心理维度</h3>
              <div className="mt-3 space-y-3">
                {psychology.map((p, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-28 text-sm font-medium text-gray-700">{p.name}</div>
                    <div className="flex-1 h-4 bg-gray-100 rounded overflow-hidden">
                      <div className={`h-full rounded transition-all`} style={{ width: `${p.score}%`, background: p.score >= 80 ? 'linear-gradient(90deg,#86efac,#059669)' : p.score >= 60 ? 'linear-gradient(90deg,#fef3c7,#f59e0b)' : 'linear-gradient(90deg,#fecaca,#ef4444)'}}></div>
                    </div>
                    <div className="w-10 text-right font-bold text-sm">{p.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Knowledge Table */}
          <section className="bg-white p-4 rounded border shadow-sm">
            <h3 className="font-bold mb-3">知识掌握全景图谱</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="p-2 text-left">模块</th>
                    <th className="p-2 text-left">知识点</th>
                    <th className="p-2 text-center">掌握</th>
                    <th className="p-2 text-center">建议</th>
                    <th className="p-2 text-center">课时</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {knowledgeData.map((row, idx) => {
                    const isFirst = idx === 0 || knowledgeData[idx-1].module !== row.module;
                    const span = knowledgeData.filter(d => d.module === row.module).length;
                    return (
                      <tr key={row.id}>
                        {isFirst && <td rowSpan={span} className="p-2 align-middle font-bold text-gray-700">{row.module}</td>}
                        <td className="p-2">{row.name}</td>
                        <td className="p-2 text-center">
                          <StarRating value={row.mastery} onChange={(v) => {
                            const nd = [...knowledgeData]; nd[idx].mastery = v;
                            nd[idx].advice = v <= 2 ? '急需补漏' : v === 3 ? '需要强化' : v === 4 ? '需要巩固' : '掌握良好';
                            setKnowledgeData(nd);
                          }} />
                        </td>
                        <td className="p-2 text-center">
                          <select value={row.advice} onChange={(e)=> {
                            const nd = [...knowledgeData]; nd[idx].advice = e.target.value; setKnowledgeData(nd);
                          }} className="bg-transparent">
                            <option>急需补漏</option>
                            <option>需要强化</option>
                            <option>需要巩固</option>
                            <option>掌握良好</option>
                          </select>
                        </td>
                        <td className="p-2 text-center">
                          <select value={row.hours} onChange={(e)=> {
                            const nd = [...knowledgeData]; nd[idx].hours = Number(e.target.value); setKnowledgeData(nd);
                          }} className="bg-transparent">
                            {[0,1,2,3,4].map(h => <option key={h} value={h}>{h} 课时</option>)}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-blue-50 font-bold">
                    <td colSpan={2} className="p-2 text-right">综合评估：</td>
                    <td className="p-2 text-center">平均 {knowledgeSummary.avg} 星</td>
                    <td className="p-2 text-center">重点关注薄弱项</td>
                    <td className="p-2 text-center text-red-600">{knowledgeSummary.hours} 课时</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Habits */}
          <section className="bg-white p-4 rounded border shadow-sm">
            <h3 className="font-bold text-purple-700 mb-3 flex items-center gap-2"><CheckCircle2 size={16}/> 学习习惯监测</h3>
            <div className="grid grid-cols-2 gap-4">
              {habits.map((h, i) => (
                <div key={i} className="p-3 border rounded">
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-medium text-gray-700">{h.name}</div>
                    <div className={`font-bold ${h.score >= 4 ? 'text-green-500' : h.score >= 3 ? 'text-yellow-500' : 'text-red-500'}`}>
                      {h.score >= 5 ? '优秀' : h.score >=4 ? '良好' : h.score >=3 ? '达标' : '待改进'}
                    </div>
                  </div>
                  <StarRating value={h.score} onChange={(v)=> { const nh = [...habits]; nh[i].score = v; setHabits(nh); }} />
                </div>
              ))}
            </div>
          </section>

          {/* SWOT */}
          <section className="mt-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-2xl font-bold">综合与规划（SWOT）</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-red-50 rounded border">
                <div className="flex items-center gap-2 text-red-600 font-bold mb-3"><TrendingUp size={16}/> 优势</div>
                <div className="flex flex-wrap gap-2">
                  {swot.strengths.map((t,i)=> (
                    <div key={i} className="bg-white px-3 py-1 rounded shadow-sm text-sm relative">
                      {t}
                      <button onClick={()=> removeSwot('strengths', i)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5"><Trash2 size={10} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-yellow-50 rounded border">
                <div className="flex items-center gap-2 text-yellow-600 font-bold mb-3"><AlertCircle size={16}/> 劣势</div>
                <div className="flex flex-wrap gap-2">
                  {swot.weaknesses.map((t,i)=> (
                    <div key={i} className="bg-white px-3 py-1 rounded shadow-sm text-sm relative">
                      {t}
                      <button onClick={()=> removeSwot('weaknesses', i)} className="absolute -top-2 -right-2 bg-yellow-500 text-white rounded-full p-0.5"><Trash2 size={10} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded border">
                <div className="flex items-center gap-2 text-blue-600 font-bold mb-3"><Star size={16}/> 潜能</div>
                <div className="flex flex-wrap gap-2">
                  {swot.potential.map((t,i)=> (
                    <div key={i} className="bg-white px-3 py-1 rounded shadow-sm text-sm relative">
                      {t}
                      <button onClick={()=> removeSwot('potential', i)} className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full p-0.5"><Trash2 size={10} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-gray-100 rounded border">
                <div className="flex items-center gap-2 text-gray-700 font-bold mb-3"><AlertCircle size={16}/> 风险</div>
                <div className="flex flex-wrap gap-2">
                  {swot.crisis.map((t,i)=> (
                    <div key={i} className="bg-white px-3 py-1 rounded shadow-sm text-sm relative">
                      {t}
                      <button onClick={()=> removeSwot('crisis', i)} className="absolute -top-2 -right-2 bg-gray-500 text-white rounded-full p-0.5"><Trash2 size={10} /></button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-gray-800 text-white rounded print:hidden">
              <div className="flex gap-2 mb-3">
                <input type="text" value={customSwotInput} onChange={(e)=> setCustomSwotInput(e.target.value)} placeholder="输入自定义评语..." className="flex-1 px-3 py-2 rounded bg-gray-700 outline-none" />
                <button onClick={()=> { if(customSwotInput.trim()){ updateSwot('strengths', customSwotInput); setCustomSwotInput(''); } }} className="px-3 py-2 bg-red-600 rounded">加入优势</button>
                <button onClick={()=> { if(customSwotInput.trim()){ updateSwot('weaknesses', customSwotInput); setCustomSwotInput(''); } }} className="px-3 py-2 bg-yellow-600 rounded">加入劣势</button>
                <button onClick={()=> { if(customSwotInput.trim()){ updateSwot('potential', customSwotInput); setCustomSwotInput(''); } }} className="px-3 py-2 bg-blue-600 rounded">加入潜能</button>
                <button onClick={()=> { if(customSwotInput.trim()){ updateSwot('crisis', customSwotInput); setCustomSwotInput(''); } }} className="px-3 py-2 bg-gray-600 rounded">加入风险</button>
              </div>

              <div className="grid grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="font-bold text-red-400 mb-2">优势库</div>
                  {SWOT_PRESETS.strengths.map((t,i)=> <div key={i} onClick={()=> updateSwot('strengths', t)} className="cursor-pointer hover:underline">{t}</div>)}
                </div>
                <div>
                  <div className="font-bold text-yellow-400 mb-2">劣势库</div>
                  {SWOT_PRESETS.weaknesses.map((t,i)=> <div key={i} onClick={()=> updateSwot('weaknesses', t)} className="cursor-pointer hover:underline">{t}</div>)}
                </div>
                <div>
                  <div className="font-bold text-blue-400 mb-2">潜能库</div>
                  {SWOT_PRESETS.potential.map((t,i)=> <div key={i} onClick={()=> updateSwot('potential', t)} className="cursor-pointer hover:underline">{t}</div>)}
                </div>
                <div>
                  <div className="font-bold text-gray-400 mb-2">风险库</div>
                  {SWOT_PRESETS.crisis.map((t,i)=> <div key={i} onClick={()=> updateSwot('crisis', t)} className="cursor-pointer hover:underline">{t}</div>)}
                </div>
              </div>
            </div>

          </section>

          {/* Signature area for print */}
          <section className="mt-6 print:flex hidden">
            <div className="flex justify-between text-sm text-gray-500">
              <div>评测教师签名：_________________</div>
              <div>家长确认签字：_________________</div>
            </div>
          </section>

        </main>

      </div>

      <style>{`
        @media print {
          @page { margin: 0; size: A4; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background: white; }
          .print\\:hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
}
