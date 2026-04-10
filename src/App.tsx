import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2, ChevronLeft, Copy, ExternalLink, RotateCcw, X } from 'lucide-react';
import { personas, personaOrder, questions, type Persona, type PersonaId } from './data';
import { mergeScores, rankPersonas } from './lib';

type RankedPersona = Persona & { score: number };

const personaImageMap: Record<PersonaId, string> = {
  claude: new URL('../图片资源/Claude.png', import.meta.url).href,
  gpt: new URL('../图片资源/GPT.png', import.meta.url).href,
  gemini: new URL('../图片资源/gemini.png', import.meta.url).href,
  fugue: new URL('../图片资源/fugue.png', import.meta.url).href,
  kimi: new URL('../图片资源/kimi.png', import.meta.url).href,
  doubao: new URL('../图片资源/doubao.png', import.meta.url).href,
  qwen: new URL('../图片资源/qianwen.png', import.meta.url).href,
  yuanbao: new URL('../图片资源/yuanbao.png', import.meta.url).href,
  deepseek: new URL('../图片资源/deepseek.png', import.meta.url).href,
  glm: new URL('../图片资源/GLM.png', import.meta.url).href,
  minimax: new URL('../图片资源/minimax.png', import.meta.url).href,
  openclaw: new URL('../图片资源/openclaw.png', import.meta.url).href,
};

function runSelfTests() {
  const emptyScores = mergeScores([], questions);
  console.assert(emptyScores.gpt === 0, 'empty answer set should produce zero scores');
  const firstOptionOnly = mergeScores([0], questions);
  console.assert(firstOptionOnly.claude === 3, 'first answer should add 3 points to claude');
  console.assert(firstOptionOnly.kimi === 1, 'first answer should add 1 point to kimi');
  const ranking = rankPersonas(mergeScores([1,1,1], questions));
  console.assert(ranking.length === personaOrder.length, 'ranking length should match persona count');
  console.assert(ranking[0].score >= ranking[1].score, 'ranking should be sorted descending');
}

function Badge({ children }: { children: React.ReactNode }) { return <span className="badge">{children}</span>; }

function motifShape(motif: Persona['motif'], color: string) {
  switch (motif) {
    case 'book': return <path d="M218 44h62v44h-62z M228 55h20 M228 64h28 M228 73h18" stroke={color} strokeWidth="4" fill="white" strokeLinecap="round" />;
    case 'orb': return <><circle cx="248" cy="62" r="24" fill="white" /><circle cx="248" cy="62" r="10" fill={color} /></>;
    case 'star': return <path d="M247 33l8 16 18 2-13 11 4 18-17-9-17 9 4-18-13-11 18-2 8-16z" fill="white" />;
    case 'rocket': return <><path d="M250 32c20 10 24 28 16 46l-16 8-16-8c-8-18-4-36 16-46z" fill="white" /><circle cx="250" cy="54" r="8" fill={color} /></>;
    case 'document': return <><rect x="218" y="36" width="58" height="76" rx="10" fill="white" /><path d="M232 54h28M232 66h28M232 78h18M232 90h22" stroke={color} strokeWidth="4" strokeLinecap="round" /></>;
    case 'bubble': return <><path d="M220 38h55c12 0 18 7 18 18v16c0 12-6 18-18 18h-19l-13 13v-13h-23c-12 0-18-6-18-18V56c0-11 6-18 18-18z" fill="white" /><circle cx="232" cy="64" r="4" fill={color} /><circle cx="248" cy="64" r="4" fill={color} /><circle cx="264" cy="64" r="4" fill={color} /></>;
    case 'grid': return <><rect x="216" y="38" width="68" height="68" rx="16" fill="white" />{[0,1,2].flatMap((r)=>[0,1,2].map((c)=><rect key={`${r}-${c}`} x={228+c*16} y={50+r*16} width="10" height="10" rx="3" fill={color} fillOpacity={0.35+r*0.15} />))}</>;
    case 'radar': return <><circle cx="250" cy="66" r="34" fill="white" /><circle cx="250" cy="66" r="24" fill="none" stroke={color} strokeOpacity="0.35" strokeWidth="3" /><circle cx="250" cy="66" r="14" fill="none" stroke={color} strokeOpacity="0.35" strokeWidth="3" /><path d="M250 66l24-18" stroke={color} strokeWidth="4" strokeLinecap="round" /></>;
    case 'equation': return <><rect x="212" y="38" width="76" height="64" rx="14" fill="white" /><path d="M228 57h14M228 79h14M250 68h14M272 57h10M272 79h10M244 57v22" stroke={color} strokeWidth="4" strokeLinecap="round" /></>;
    case 'hex': return <><path d="M250 33l28 16v32l-28 16-28-16V49l28-16z" fill="white" /><path d="M250 47l16 9v18l-16 9-16-9V56l16-9z" fill={color} fillOpacity="0.3" /></>;
    case 'spotlight': return <><path d="M215 28h70l-15 78h-40l-15-78z" fill="white" /><rect x="239" y="40" width="22" height="48" rx="8" fill={color} fillOpacity="0.24" /></>;
    case 'claw': return <><rect x="214" y="38" width="72" height="60" rx="16" fill="white" /><path d="M226 82c4-14 12-22 24-22 12 0 20 8 24 22M234 58l6-16M250 55v-18M266 58l6-16" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" /></>;
    default: return null;
  }
}

function PersonaArt({ persona, className = '', compact = false }: { persona: Persona; className?: string; compact?: boolean }) {
  const safeName = persona.name.toLowerCase();
  const imageSrc = personaImageMap[persona.id];

  if (imageSrc) {
    return (
      <div className={`art-wrap ${className}`}>
        <div className="art-media" style={{ background: `linear-gradient(135deg, ${persona.palette.bg1}, ${persona.palette.bg2})` }}>
          <img
            src={imageSrc}
            alt={`${persona.name} 人格插画`}
            className="art-image"
            loading={compact ? 'lazy' : 'eager'}
            decoding="async"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`art-wrap ${className}`}>
      <svg viewBox="0 0 320 360" className="h-full w-full" role="img" aria-label={`${persona.name} 人格插画`}>
        <defs>
          <linearGradient id={`${safeName}-bg`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor={persona.palette.bg1} />
            <stop offset="100%" stopColor={persona.palette.bg2} />
          </linearGradient>
          <linearGradient id={`${safeName}-coat`} x1="0" x2="1">
            <stop offset="0%" stopColor={persona.palette.coat} />
            <stop offset="100%" stopColor={persona.palette.aura} />
          </linearGradient>
        </defs>
        <rect width="320" height="360" rx="30" fill={`url(#${safeName}-bg)`} />
        <circle cx="248" cy="66" r="64" fill={persona.palette.aura} fillOpacity="0.14" />
        <circle cx="78" cy="82" r="44" fill={persona.palette.aura} fillOpacity="0.09" />
        <rect x="20" y="18" width="78" height="26" rx="13" fill="white" fillOpacity="0.82" />
        <text x="36" y="36" fill="#334155" fontSize="12" fontWeight="700">SBAI</text>
        {motifShape(persona.motif, persona.palette.aura)}
        <ellipse cx="160" cy="310" rx="92" ry="18" fill="#0F172A" fillOpacity="0.08" />
        <path d="M93 278c10-42 39-66 67-66 28 0 57 24 67 66v40H93z" fill={`url(#${safeName}-coat)`} />
        <path d="M130 236c9 10 18 15 30 15 12 0 21-5 30-15v82h-60z" fill={persona.palette.shirt} fillOpacity="0.95" />
        <ellipse cx="160" cy="150" rx="52" ry="60" fill="#F7D7C4" />
        <path d="M110 146c0-38 19-66 50-66 31 0 52 23 52 61-10-8-24-10-41-8-14 1-34 8-61 13z" fill={persona.palette.hair} />
        <circle cx="142" cy="153" r="4.5" fill="#1F2937" />
        <circle cx="179" cy="153" r="4.5" fill="#1F2937" />
        <path d="M147 178c9 8 18 8 27 0" fill="none" stroke="#A16207" strokeWidth="3.5" strokeLinecap="round" />
        {!compact && <>
          <rect x="22" y="296" width="276" height="46" rx="18" fill="white" fillOpacity="0.78" />
          <text x="38" y="316" fill="#0F172A" fontSize="18" fontWeight="800">{persona.name}</text>
          <text x="38" y="334" fill="#475569" fontSize="12" fontWeight="600">{persona.code}</text>
          <text x="283" y="334" textAnchor="end" fill={persona.palette.aura} fontSize="11" fontWeight="700">{persona.company}</text>
        </>}
      </svg>
    </div>
  );
}

function PersonaMiniCard({ persona, onOpen }: { persona: Persona; onOpen: (persona: Persona) => void }) {
  return <button onClick={() => onOpen(persona)} className="mini-card"><div><PersonaArt persona={persona} compact /></div><div className="p-4"><div className="text-sm font-semibold">{persona.name}</div><div className="text-xs" style={{color:'#64748b'}}>{persona.code}</div><div className="text-xs" style={{lineHeight:1.7,color:'#475569'}}>{persona.line}</div></div></button>;
}

function GalleryModal({ open, onClose, onOpenPersona }: { open:boolean; onClose:()=>void; onOpenPersona:(persona:Persona)=>void; }) {
  return (
    <AnimatePresence>
      {open ? <motion.div key="gallery" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="modal-backdrop"><motion.div initial={{opacity:0,y:20,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:.98}} className="modal"><div className="modal-head"><div><div style={{fontSize:22,fontWeight:900}}>人格图鉴</div><div style={{fontSize:14,color:'#64748b'}}>点击任意人格卡，查看完整设定与产品入口。</div></div><button onClick={onClose} className="close-btn"><X className="h-4 w-4" /></button></div><div className="modal-body"><div className="gallery-grid">{personaOrder.map((id)=><PersonaMiniCard key={id} persona={personas[id]} onOpen={(p)=>{onClose(); onOpenPersona(p);}} />)}</div></div></motion.div></motion.div> : null}
    </AnimatePresence>
  );
}

function PersonaDetailModal({ persona, onClose }: { persona: RankedPersona | null; onClose: ()=>void }) {
  return (
    <AnimatePresence>
      {persona ? <motion.div key="detail" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="modal-backdrop"><motion.div initial={{opacity:0,y:20,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:.98}} className="detail-modal"><button onClick={onClose} className="close-btn" style={{position:'absolute',right:16,top:16,zIndex:10}}><X className="h-4 w-4" /></button><div className="detail-grid"><div className="detail-art"><PersonaArt persona={persona} /></div><div style={{padding:24}}><Badge>人格图鉴详情</Badge><h3 style={{fontSize:40,margin:'16px 0 4px',fontWeight:900}}>{persona.name}</h3><div style={{fontSize:18,fontWeight:700,color:'#64748b'}}>{persona.code}</div><p style={{lineHeight:1.8,color:'#475569'}}>{persona.line}</p><div className="side-stack"><div className="panel"><div style={{fontWeight:700,marginBottom:8}}>你为什么像它</div><div style={{lineHeight:1.8,color:'#475569'}}>{persona.blurb}</div></div><div className="panel"><div style={{fontWeight:700,marginBottom:8}}>你的形象设定</div><div style={{lineHeight:1.8,color:'#475569'}}>{persona.portrait}</div></div><div className="panel-grid"><div className="panel"><div style={{fontWeight:700,marginBottom:8}}>擅长点</div><div className="tag-list">{persona.strengths.map((item)=><span key={item} className="tag">{item}</span>)}</div></div><div className="panel"><div style={{fontWeight:700,marginBottom:8}}>翻车点</div><div style={{lineHeight:1.8,color:'#475569'}}>{persona.weakness}</div></div></div><div className="panel"><div style={{fontWeight:700,marginBottom:8}}>一句话人设</div><div>{persona.motto}</div></div></div><a href={persona.link} target="_blank" rel="noreferrer" className="primary-btn" style={{display:'inline-flex',alignItems:'center',gap:8,marginTop:24}}>打开 {persona.name} 官方入口<ExternalLink className="h-4 w-4" /></a></div></div></motion.div></motion.div> : null}
    </AnimatePresence>
  );
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState<RankedPersona | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => { if (typeof window !== 'undefined') runSelfTests(); }, []);

  const finished = started && step >= questions.length;
  const currentQuestion = questions[step] ?? null;
  const ranking = useMemo(() => rankPersonas(mergeScores(answers, questions)), [answers]);
  const result = ranking[0] ?? { ...personas.gpt, id: 'gpt' as PersonaId, score: 0 };
  const runnerUps = ranking.slice(1, 4);
  const progress = Math.round((Math.min(step, questions.length) / questions.length) * 100);

  const selectOption = (optionIndex: number) => {
    const next = [...answers]; next[step] = optionIndex; setAnswers(next); setStep(step < questions.length - 1 ? step + 1 : questions.length);
  };

  const copyResult = async () => {
    const text = `我在「SBAI人格测试——看看你是什么AI」测出来的是 ${result.name}（${result.code}）\n${result.line}\n一句话：${result.motto}\n产品入口：${result.link}`;
    try { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 1500); } catch { setCopied(false); }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="topbar">
          <button className="ghost-pill" onClick={() => setGalleryOpen(true)}><BookOpen className="h-3.5 w-3.5" style={{display:'inline',verticalAlign:'middle',marginRight:6}} />打开人格图鉴</button>
          <a className="pill fugue" href="https://fugue.pro/" target="_blank" rel="noreferrer">该网站通过 <strong>Fugue</strong> 一键部署</a>
        </div>

        <div className="layout">
          <div className="card">
            <AnimatePresence mode="wait">
              {!started ? (
                <motion.div key="intro" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>
                  <div className="hero-tag">SBAI人格测试——看看你是什么AI</div>
                  <h1 className="hero-title">你如果不是人，<span className="hero-grad">会是哪一类 AI？</span></h1>
                  <p className="hero-text">不是复读机式人格标签，而是更像“你处理世界的方式”。全新人格（AI格）测试题，测出来的可能是 Claude、GPT、Gemini、Fugue、KIMI、豆包、千问、元宝、DeepSeek、GLM、MiniMax 或 OpenClaw。</p>
                  <div className="btn-row"><button className="primary-btn" onClick={() => setStarted(true)}>开始测试 <ArrowRight className="h-4 w-4" style={{display:'inline',verticalAlign:'middle'}} /></button><button className="secondary-btn" onClick={() => setGalleryOpen(true)}>先看人格图鉴</button></div>
                </motion.div>
              ) : finished ? (
                <motion.div key="result" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>
                  <div className="result-wrap" style={{background:`linear-gradient(135deg, ${result.palette.bg1}, ${result.palette.bg2})`}}>
                    <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16}}><Badge><CheckCircle2 className="h-3.5 w-3.5" /> 你的 SBAI 结果已生成</Badge><Badge>最高匹配：{result.score} 分</Badge></div>
                    <div className="result-grid">
                      <div className="result-panel">
                        <button onClick={() => setSelectedPersona(result)} style={{display:'block',width:'100%',textAlign:'left',background:'transparent',border:'none',padding:0}}><PersonaArt persona={result} /></button>
                        <div style={{marginTop:12,fontSize:12,fontWeight:700,letterSpacing:'.18em',color:'#64748b'}}>SBAI RESULT</div>
                        <h2 style={{fontSize:42,margin:'8px 0 4px',fontWeight:900}}>{result.name}</h2>
                        <div style={{fontSize:20,fontWeight:700,color:'#64748b'}}>{result.code}</div>
                        <p style={{lineHeight:1.8,color:'#475569'}}>{result.line}</p>
                        <div className="panel"><div style={{fontSize:12,fontWeight:700,letterSpacing:'.18em',color:'#64748b',marginBottom:6}}>一句话人设</div><div>{result.motto}</div></div>
                        <div className="btn-row"><a className="primary-btn" href={result.link} target="_blank" rel="noreferrer">打开 {result.name}</a><button className="secondary-btn" onClick={() => setSelectedPersona(result)}>查看人格详情</button></div>
                      </div>
                      <div className="side-stack">
                        <div className="panel"><div style={{fontWeight:700,marginBottom:8}}>你为什么像它</div><div style={{lineHeight:1.8,color:'#475569'}}>{result.blurb}</div></div>
                        <div className="panel"><div style={{fontWeight:700,marginBottom:8}}>你的形象设定</div><div style={{lineHeight:1.8,color:'#475569'}}>{result.portrait}</div></div>
                        <div className="panel-grid"><div className="panel"><div style={{fontWeight:700,marginBottom:8}}>擅长点</div><div className="tag-list">{result.strengths.map((item)=><span key={item} className="tag">{item}</span>)}</div></div><div className="panel"><div style={{fontWeight:700,marginBottom:8}}>翻车点</div><div style={{lineHeight:1.8,color:'#475569'}}>{result.weakness}</div></div></div>
                      </div>
                    </div>
                  </div>
                  <div className="split">
                    <div className="side-card"><div style={{fontWeight:700}}>你的近邻人格</div><div style={{fontSize:12,color:'#64748b',marginBottom:12}}>说明你不是单线程 AI，你还有这些副人格倾向。</div><div className="gallery-grid" style={{gridTemplateColumns:'repeat(3,minmax(0,1fr))'}}>{runnerUps.map((item)=><button key={item.id} onClick={()=>setSelectedPersona(item)} className="mini-card"><PersonaArt persona={item} compact /><div className="p-4"><div style={{fontWeight:700}}>{item.name}</div><div style={{fontSize:12,color:'#64748b'}}>{item.code}</div><div style={{fontSize:12,color:'#475569',marginTop:6}}>匹配 {item.score} 分</div></div></button>)}</div></div>
                    <div className="side-card"><div style={{fontWeight:700,marginBottom:8}}>接下来干什么</div><div className="info-box">把结果发给朋友，看看你们是不是“一个负责想，一个负责上，一个负责搜，一个负责真的去做”。</div><div className="info-box" style={{marginTop:12}}>也可以重新测一遍，按“工作中的你”和“朋友面前的你”分别选，常常会测出两个版本。</div><div className="btn-row"><button className="secondary-btn" onClick={copyResult}><Copy className="h-4 w-4" style={{display:'inline',verticalAlign:'middle'}} /> {copied ? '已复制' : '复制结果'}</button><button className="primary-btn" onClick={() => { setStarted(false); setStep(0); setAnswers([]); }}><RotateCcw className="h-4 w-4" style={{display:'inline',verticalAlign:'middle'}} /> 重新测试</button></div></div>
                  </div>
                </motion.div>
              ) : currentQuestion ? (
                <motion.div key={`question-${step}`} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>
                  <div className="question-head"><div><div style={{fontSize:14,fontWeight:700,color:'#64748b'}}>第 {step + 1} / {questions.length} 题</div><h2 style={{fontSize:34,margin:'8px 0 0',fontWeight:900,lineHeight:1.15}}>{currentQuestion.title}</h2></div><div className="progress"><div style={{display:'flex',justifyContent:'space-between',fontSize:12,color:'#64748b',marginBottom:8}}><span>进度</span><span>{progress}%</span></div><div className="progress-bar"><div style={{width:`${progress}%`}} /></div></div></div>
                  <div className="option-list">{currentQuestion.options.map((option, index) => { const chosen = answers[step] === index; return <button key={`${currentQuestion.id}-${index}`} onClick={() => selectOption(index)} className={`option ${chosen ? 'active' : ''}`}><div className="option-row"><div className="option-letter">{String.fromCharCode(65 + index)}</div><div style={{lineHeight:1.8}}>{option.text}</div></div></button>; })}</div>
                  <div className="footer-row"><button className="secondary-btn" disabled={step===0} onClick={() => step > 0 && setStep(step - 1)}><ChevronLeft className="h-4 w-4" style={{display:'inline',verticalAlign:'middle'}} /> 上一题</button><div style={{fontSize:12,color:'#64748b'}}>按第一直觉选，通常最像你。</div></div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

        </div>
      </div>

      <GalleryModal open={galleryOpen} onClose={() => setGalleryOpen(false)} onOpenPersona={(persona) => setSelectedPersona({ ...persona, score: 0 })} />
      <PersonaDetailModal persona={selectedPersona} onClose={() => setSelectedPersona(null)} />
    </div>
  );
}
