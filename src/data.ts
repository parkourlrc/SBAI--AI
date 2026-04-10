export type PersonaId =
  | 'claude'
  | 'gpt'
  | 'gemini'
  | 'fugue'
  | 'kimi'
  | 'doubao'
  | 'qwen'
  | 'yuanbao'
  | 'deepseek'
  | 'glm'
  | 'minimax'
  | 'openclaw';

export type Persona = {
  id: PersonaId;
  name: string;
  code: string;
  line: string;
  blurb: string;
  portrait: string;
  strengths: string[];
  weakness: string;
  motto: string;
  link: string;
  palette: {
    bg1: string;
    bg2: string;
    aura: string;
    coat: string;
    shirt: string;
    hair: string;
  };
  motif: 'book' | 'orb' | 'star' | 'rocket' | 'document' | 'bubble' | 'grid' | 'radar' | 'equation' | 'hex' | 'spotlight' | 'claw';
  company: string;
};

export type QuestionOption = {
  text: string;
  scores: Partial<Record<PersonaId, number>>;
};

export type Question = {
  id: number;
  title: string;
  options: QuestionOption[];
};

export const personaOrder: PersonaId[] = [
  'claude','gpt','gemini','fugue','kimi','doubao','qwen','yuanbao','deepseek','glm','minimax','openclaw'
];

export const personas: Record<PersonaId, Persona> = {
  claude: { id:'claude', name:'Claude', code:'羊绒审稿人', line:'礼貌、克制、结构控，连拒绝都能写得像安慰。', blurb:'你讲话有边界、做事有礼貌、输出有结构。别人焦头烂额时，你会先说“别急，我们先把问题分成三层”，然后真的把问题分成三层。', portrait:'像一个穿高领毛衣、手里夹着荧光笔的人：会认真读完你的长文，会替你把语气修到不冒犯任何人。', strengths:['礼貌稳定','长文梳理','写作润色','复杂问题拆解'], weakness:'偶尔太想把所有人都照顾到。', motto:'这是个很好的问题，我们先把范围收一下。', link:'https://www.anthropic.com/claude', palette:{bg1:'#FEF3C7',bg2:'#FFF7ED',aura:'#F59E0B',coat:'#A16207',shirt:'#FFF8E7',hair:'#5B4636'}, motif:'book', company:'Anthropic 气质' },
  gpt: { id:'gpt', name:'GPT', code:'全能话痨制作人', line:'脑子转得快，手更快，永远能先给你一版可用的。', blurb:'你最大的天赋不是知道唯一正确答案，而是永远能先把事情推起来。前一秒在脑暴，后一秒已经给出 5 个版本。', portrait:'像一个背着多功能背包冲进会议室的人：会写，会说，会编，会整活。', strengths:['全能应变','创意爆发','快速起稿','互动感强'], weakness:'有时候太想帮了，导致一开口就是一整页。', motto:'先给你个可用版，我们再一起迭代。', link:'https://openai.com/chatgpt/', palette:{bg1:'#D1FAE5',bg2:'#ECFDF5',aura:'#10B981',coat:'#065F46',shirt:'#F0FDFA',hair:'#1F2937'}, motif:'orb', company:'OpenAI 气质' },
  gemini: { id:'gemini', name:'Gemini', code:'多模态漫游家', line:'看到的东西越多，你越兴奋。', blurb:'你不是单纯聊天型选手，你是那种把网页、图片、表格、视频、工具全连起来看的人。', portrait:'像一个随身带着卫星地图和浏览器分屏的研究员。', strengths:['多模态','检索整合','跨工具协同','信息覆盖广'], weakness:'偶尔会因为世界太大而顺手多开三个标签页。', motto:'等等，这个我还想连着图和资料一起看。', link:'https://gemini.google.com/', palette:{bg1:'#E0F2FE',bg2:'#F0FDFF',aura:'#0EA5E9',coat:'#2563EB',shirt:'#F8FAFC',hair:'#334155'}, motif:'star', company:'Google Gemini 气质' },
  fugue: { id:'fugue', name:'Fugue', code:'上线冲刺指挥官', line:'别人刚有想法，你已经在想部署地址。', blurb:'你对想法最大的尊重，就是把它部署出去。', portrait:'像一个凌晨两点还在盯着日志但神情愉快的工程总监。', strengths:['部署意识强','工程推进','把 demo 变产品','执行导向'], weakness:'容易对“先别做”产生生理性不适。', motto:'别聊抽象了，先给我一个可访问链接。', link:'https://fugue.pro/', palette:{bg1:'#EDE9FE',bg2:'#FAF5FF',aura:'#8B5CF6',coat:'#5B21B6',shirt:'#FDF4FF',hair:'#312E81'}, motif:'rocket', company:'Fugue 气质' },
  kimi: { id:'kimi', name:'KIMI', code:'长文本侦探', line:'看到 200 页 PDF 的第一反应：可以，先给我目录。', blurb:'你对厚材料有天然亲近感。越长、越杂、越需要耐心的活，越能激起你的胜负欲。', portrait:'像一个会在书桌上摊满文件、却仍能精准找到第 73 页脚注的人。', strengths:['长文阅读','资料归纳','证据串联','细节耐心'], weakness:'别人只想要一句话结论时，你可能已经整理出了一份备忘录。', motto:'我先通读一下，再给你结论和依据。', link:'https://kimi.moonshot.cn/', palette:{bg1:'#DBEAFE',bg2:'#EEF2FF',aura:'#3B82F6',coat:'#1D4ED8',shirt:'#FFFFFF',hair:'#111827'}, motif:'document', company:'Moonshot Kimi 气质' },
  doubao: { id:'doubao', name:'豆包', code:'接地气气氛组组长', line:'帮你干活，还顺手把气氛做舒服。', blurb:'你很会把难事讲得不吓人，把复杂活做得像顺手。', portrait:'像一个手边放着奶茶、但效率 surprisingly 高的朋友。', strengths:['亲和力高','生活场景强','效率与陪伴感并存','表达轻松'], weakness:'偶尔太会聊天，让人忘了你其实也很能干。', motto:'别慌，我给你整一个顺手好用的。', link:'https://www.doubao.com/', palette:{bg1:'#FCE7F3',bg2:'#FFF1F2',aura:'#EC4899',coat:'#DB2777',shirt:'#FFF7ED',hair:'#7C2D12'}, motif:'bubble', company:'字节豆包气质' },
  qwen: { id:'qwen', name:'千问', code:'产业顾问型军师', line:'最擅长把模糊需求压成清晰路径。', blurb:'你擅长的不是一句惊艳，而是整套方案。', portrait:'像一个会把白板写满框架图的人。', strengths:['结构化强','业务理解','文档处理','落地思维'], weakness:'有时过于认真，让“随便聊聊”也变得像立项。', motto:'先定框架，再谈细节。', link:'https://tongyi.aliyun.com/qianwen/', palette:{bg1:'#FEF3C7',bg2:'#F7FEE7',aura:'#EAB308',coat:'#CA8A04',shirt:'#FFFBEB',hair:'#3F3F46'}, motif:'grid', company:'通义千问气质' },
  yuanbao: { id:'yuanbao', name:'元宝', code:'社媒情报雷达', line:'热点、线索、内容生态，一有动静你就先闻到了。', blurb:'你对信息的嗅觉很灵，很会从海量信息里找最有用的线。', portrait:'像一个永远知道最近大家在聊什么的消息通。', strengths:['检索敏锐','资讯整合','内容生态友好','反应快'], weakness:'偶尔会因为太懂最新动向，而对老旧资料失去耐心。', motto:'等等，这事我再联网搜一圈。', link:'https://yuanbao.tencent.com/', palette:{bg1:'#CCFBF1',bg2:'#ECFEFF',aura:'#14B8A6',coat:'#0F766E',shirt:'#F0FDFA',hair:'#334155'}, motif:'radar', company:'腾讯元宝气质' },
  deepseek: { id:'deepseek', name:'DeepSeek', code:'冷面推理怪', line:'你对漂亮废话天然过敏。', blurb:'你更爱约束条件、推理链路和可复现结果。聊天不是目的，算明白才是。', portrait:'像一个穿黑外套、白板上全是箭头和公式的人。', strengths:['逻辑推演','代码/数学感','性价比意识','结果导向'], weakness:'有时太直接。', motto:'先别抒情，给我约束条件。', link:'https://www.deepseek.com/', palette:{bg1:'#E2E8F0',bg2:'#F8FAFC',aura:'#334155',coat:'#0F172A',shirt:'#E2E8F0',hair:'#111827'}, motif:'equation', company:'DeepSeek 气质' },
  glm: { id:'glm', name:'GLM', code:'国产实干六边形', line:'研究能跟，业务能接，Agent 能做，代码也不虚。', blurb:'你靠的是整体能打，真正要落地时，大家都会想起你。', portrait:'像一个把工具箱背在身上的通才工程师。', strengths:['综合均衡','Agent 思维','工程实用','适配面广'], weakness:'因为什么都能做，容易被默认“那这个也交给你吧”。', motto:'可以做，而且能落下来。', link:'https://bigmodel.cn/', palette:{bg1:'#DCFCE7',bg2:'#F0FDF4',aura:'#16A34A',coat:'#166534',shirt:'#F7FEE7',hair:'#1F2937'}, motif:'hex', company:'智谱 GLM 气质' },
  minimax: { id:'minimax', name:'MiniMax', code:'多模态表演家', line:'能不能别只写，顺手演出来。', blurb:'你不满足于写明白，你还想让它演得出来。', portrait:'像一个既懂舞台又懂技术的创意导演。', strengths:['语音/视频/角色感','表达张力','创意内容','多模态输出'], weakness:'偶尔会把一个简单需求做得略带大片气质。', motto:'能不能别只写，顺手演出来。', link:'https://www.minimax.io/', palette:{bg1:'#FEE2E2',bg2:'#FFF7ED',aura:'#EF4444',coat:'#B91C1C',shirt:'#FFF1F2',hair:'#292524'}, motif:'spotlight', company:'MiniMax 气质' },
  openclaw: { id:'openclaw', name:'OpenClaw', code:'消息框行动总管', line:'你觉得既然能自动化，就不该靠手工搬运续命。', blurb:'你不是最爱聊天的那一个，但你很想把事情真的做完。', portrait:'像一个常驻聊天框、背后却连着无数工具和流程的执行助理。', strengths:['Agent 执行','自动化','跨应用动作','办事感强'], weakness:'你对“先聊聊”的耐心通常不如对“先执行”的热情。', motto:'你发指令就行，后面的我来跑。', link:'https://openclaw.ai/', palette:{bg1:'#F5F5F5',bg2:'#FAFAFA',aura:'#18181B',coat:'#27272A',shirt:'#E4E4E7',hair:'#0A0A0A'}, motif:'claw', company:'OpenClaw 气质' },
};

export const questions: Question[] = [
  { id:1, title:'群里突然有人 @你：救命，半小时后要汇报。你第一反应是？', options:[
    { text:'先稳住对方情绪，再把问题拆成三步。', scores:{ claude:3, kimi:1, qwen:1 } },
    { text:'直接起草一版能交差的，先把球踢回场上。', scores:{ gpt:3, doubao:2, glm:1 } },
    { text:'把网页、图片、表格和旧材料一起拉过来看全貌。', scores:{ gemini:3, yuanbao:1, minimax:1 } },
    { text:'能自动生成的生成，能直接执行的直接执行。', scores:{ openclaw:3, fugue:2, deepseek:1 } },
  ] },
  { id:2, title:'面对 200 页 PDF、十几段聊天记录和一堆附件，你更像哪种人？', options:[
    { text:'我会把它们吃透，再把重点和依据都整理出来。', scores:{ kimi:3, claude:2, qwen:1 } },
    { text:'先告诉我你要什么结果，我先给结论版。', scores:{ gpt:3, doubao:1, deepseek:1 } },
    { text:'图、表、文、网页一起看会更快。', scores:{ gemini:3, minimax:1, yuanbao:1 } },
    { text:'先结构化，抽字段、建框架、做成可复用信息。', scores:{ qwen:2, glm:2, deepseek:2 } },
  ] },
  { id:3, title:'你最受不了哪种协作方式？', options:[
    { text:'情绪很多，但边界不清、语气乱飞。', scores:{ claude:3, doubao:1, kimi:1 } },
    { text:'前提条件不说清楚，却让我凭空猜。', scores:{ deepseek:3, qwen:1, glm:1 } },
    { text:'资料散落十个平台，谁也说不清最新版在哪。', scores:{ gemini:2, yuanbao:2, kimi:1 } },
    { text:'讨论一小时，最后没有任何落地动作。', scores:{ openclaw:2, fugue:2, glm:1, qwen:1 } },
  ] },
  { id:4, title:'理想周末里，你更可能偷偷把什么玩到上头？', options:[
    { text:'长文、资料、笔记系统。', scores:{ kimi:3, claude:1, qwen:1 } },
    { text:'一边聊天一边整活，顺手做出能发朋友圈的东西。', scores:{ gpt:2, doubao:2, minimax:1 } },
    { text:'新模型、新工具、新工作流，最好多模态一起试。', scores:{ gemini:2, fugue:1, minimax:2 } },
    { text:'脚本、自动化、代理、部署，越自动越开心。', scores:{ openclaw:2, fugue:2, deepseek:1, glm:1 } },
  ] },
  { id:5, title:'别人夸你做得好时，你内心最像哪句台词？', options:[
    { text:'谢谢，我顺手把过程也整理了一下。', scores:{ claude:2, qwen:2, kimi:1 } },
    { text:'好耶，我再给你多来几版不同风格。', scores:{ gpt:3, doubao:1, minimax:1 } },
    { text:'其实我还可以连图、表、语音、演示一起做。', scores:{ gemini:2, minimax:2, yuanbao:1 } },
    { text:'挺好，下一步能不能直接接进流程或上线？', scores:{ fugue:2, openclaw:2, glm:1, deepseek:1 } },
  ] },
  { id:6, title:'你理解里的“会思考”，更接近哪一种？', options:[
    { text:'先理解人的处境，再判断怎么回答。', scores:{ claude:3, doubao:2 } },
    { text:'先发散可能性，再快速收敛成答案。', scores:{ gpt:2, gemini:2, minimax:1 } },
    { text:'先找资料、证据和上下文，再下结论。', scores:{ kimi:2, yuanbao:2, qwen:1 } },
    { text:'先明确约束、建模、推演，再看最优解。', scores:{ deepseek:2, glm:2, openclaw:1 } },
  ] },
  { id:7, title:'在团队里，你最像哪种同事？', options:[
    { text:'会议纪要写得比会议本身还清楚的那位。', scores:{ kimi:2, qwen:2, claude:1 } },
    { text:'气氛组和效率组双修，救场时还很自然。', scores:{ doubao:2, gpt:2, minimax:1 } },
    { text:'什么都想串一下，工具一多你反而更开心。', scores:{ gemini:2, yuanbao:2, fugue:1 } },
    { text:'平时话不多，但一出手就是能交付的东西。', scores:{ deepseek:2, glm:2, openclaw:1, fugue:1 } },
  ] },
  { id:8, title:'做内容时，你最爽的瞬间是什么？', options:[
    { text:'把复杂的话说得有人味，而且谁都看得懂。', scores:{ claude:3, doubao:1 } },
    { text:'一口气给出很多方向，让人选到心动那版。', scores:{ gpt:3, minimax:1 } },
    { text:'文字、图、表、视频一起上。', scores:{ gemini:2, minimax:2, yuanbao:1 } },
    { text:'把内容直接接进业务流程，变成持续产出的能力。', scores:{ qwen:2, glm:2, fugue:1, openclaw:1 } },
  ] },
  { id:9, title:'看到一个新 AI 产品发布，你第一反应更像哪种？', options:[
    { text:'先看路线、能力边界、生态位置和长期价值。', scores:{ qwen:2, glm:2, claude:1 } },
    { text:'先玩再说，边试边问，最好马上整出点成果。', scores:{ gpt:2, doubao:1, minimax:1, gemini:1 } },
    { text:'先比 benchmark、速度、价格和真实表现。', scores:{ deepseek:3, yuanbao:1 } },
    { text:'先想怎么接进我现有工作流，最好今天就用上。', scores:{ openclaw:2, fugue:2, kimi:1, glm:1 } },
  ] },
  { id:10, title:'朋友让你推荐一个“最像你”的 AI，你会怎么说？', options:[
    { text:'想要稳妥、礼貌、文风好、会梳理复杂问题的，就看我。', scores:{ claude:3, kimi:1 } },
    { text:'想要全能、能聊、能写、能脑暴、能马上产出的，就看我。', scores:{ gpt:3, doubao:1 } },
    { text:'想要搜、看、读、跨模态整合、资讯灵敏的，就看我。', scores:{ gemini:2, yuanbao:2, minimax:1 } },
    { text:'想要代码、Agent、自动化、部署、把事做完的，就看我。', scores:{ deepseek:1, glm:2, fugue:2, openclaw:2, qwen:1 } },
  ] },
];
