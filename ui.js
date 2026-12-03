(function(){
const css = `
:root{
  --bg:#f6f7fb;
  --ink:#1f2337;
  --muted:#69708a;
  --line:#e7e9f3;
  --card:#ffffff;
  --card-2:#fcfcff;
  --accent:#6b5cff;
  --accent-2:#a08dff;
  --mint:#69d7c1;
  --cyan:#8dd8ff;
  --soft-purple:#f3efff;
  --soft-mint:#eefbf8;
  --shadow:0 16px 38px rgba(22,27,45,.08);
}
body{background:radial-gradient(circle at top right, rgba(160,141,255,.12), transparent 24%),radial-gradient(circle at top left, rgba(105,215,193,.10), transparent 20%),var(--bg);color:var(--ink)}
aside{width:274px;padding:24px 16px 20px;background:linear-gradient(180deg,#171a29 0%,#1d2140 38%,#121524 100%);border-right:1px solid rgba(255,255,255,.06)}
main{margin-left:274px;max-width:1720px;padding:28px 3.6% 40px}
header{position:sticky;top:0;z-index:30;background:rgba(246,247,251,.88);backdrop-filter:blur(14px);padding:8px 0 18px;border-bottom:1px solid rgba(213,216,230,.8)}
header b{font-size:15px;letter-spacing:.2px}
#nav{display:grid;gap:12px;margin-top:24px}
.ui-nav-group{padding:12px;border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.03);border-radius:16px}
.ui-nav-group-title{font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#97a0cb;font-weight:800;margin:0 0 10px 2px}
nav button{display:flex;align-items:center;gap:10px;border:1px solid transparent;border-radius:12px;padding:11px 12px;color:#d0d4e9;transition:.18s ease}
nav button::before{content:"";width:7px;height:7px;border-radius:999px;background:#50567c;flex:0 0 7px}
nav button:hover{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.06)}
nav button.active{background:linear-gradient(135deg,rgba(107,92,255,.85),rgba(92,109,255,.85));color:#fff;box-shadow:0 10px 24px rgba(87,78,220,.28)}
nav button.active::before{background:#fff}
.ui-side-note{margin-top:18px;padding:14px;border-radius:14px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.05);color:#cfd5ee;font-size:12px;line-height:1.7}
.hero{position:relative;overflow:hidden;background:linear-gradient(135deg,#1f2441 0%,#292e59 54%,#312c64 100%);box-shadow:0 24px 52px rgba(27,28,56,.16);padding:34px 34px 28px;border-radius:22px}
.hero::before{content:"";position:absolute;inset:auto -50px -80px auto;width:240px;height:240px;background:radial-gradient(circle, rgba(105,215,193,.42), transparent 62%);filter:blur(6px)}
.hero::after{content:"";position:absolute;inset:-40px auto auto -30px;width:220px;height:220px;background:radial-gradient(circle, rgba(141,216,255,.16), transparent 65%)}
.ui-hero-grid{display:grid;grid-template-columns:minmax(320px,1.35fr) minmax(280px,.9fr);gap:18px;align-items:stretch;position:relative;z-index:1}
.ui-hero-copy h2{font-size:clamp(28px,3vw,42px);line-height:1.18;margin:6px 0 14px;max-width:760px}
.ui-hero-copy p{font-size:15px;line-height:1.8;max-width:680px;color:#cfd3ea}
.ui-badges,.ui-inline-chips,.ui-chip-row{display:flex;gap:8px;flex-wrap:wrap}
.ui-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 11px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.08);color:#f5f6ff;font-size:12px;font-weight:700}
.ui-badge .dot{width:7px;height:7px;border-radius:999px;background:var(--mint)}
.ui-badge.alt .dot{background:var(--cyan)}
.ui-home-stats{display:grid;gap:12px}
.ui-stat-card{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px;color:#fff;backdrop-filter:blur(4px)}
.ui-stat-card small{display:block;color:#cfd5ee;margin-bottom:6px}
.ui-stat-card strong{display:block;font-size:28px;line-height:1.1;margin-bottom:6px}
.ui-stat-card p{margin:0;color:#dfe3f6;line-height:1.6;font-size:13px}
.ui-hero-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.ui-hero-actions button{border-radius:12px;padding:11px 14px}
.ui-ghost{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.14)}
.panel,.result,.metric,.ui-surface,.ui-help-card,.ui-mini-card,.ui-step-card,.ui-context-card,.ui-task-card,.ui-flow-card,.ui-status-card{background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow)}
.columns{gap:18px}
.panel{padding:24px}
.result{padding:18px;background:#fafbff}
.preview{background:#252944;border-radius:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}
.tile{position:relative;border:1px solid var(--line);border-radius:18px;background:linear-gradient(180deg,#fff,#fbfbff);box-shadow:var(--shadow);padding:22px;transition:.2s ease}
.tile:hover{transform:translateY(-2px);box-shadow:0 18px 36px rgba(29,35,66,.10);background:#fff}
.tile .ui-tile-icon{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,#f0ecff,#eefaf8);margin-bottom:12px;font-size:18px}
.tile .tag{font-size:11px;letter-spacing:1px}
.notice{background:linear-gradient(180deg,#f3efff,#f7f5ff);border:1px solid #e7e0ff;border-radius:12px;color:#5145aa;padding:13px 14px}
.tabs{gap:10px}.tabs button{border-radius:999px;padding:9px 14px}.tabs button.active{background:var(--accent);color:#fff;border-color:var(--accent)}
.ui-guide{margin:18px 0 22px;padding:20px 22px;border-radius:20px;border:1px solid #ebe6ff;background:linear-gradient(180deg,#fdfcff,#f6f2ff)}
.ui-kicker{display:inline-flex;align-items:center;gap:8px;font-size:11px;letter-spacing:1.6px;font-weight:800;color:#5a4cd3;text-transform:uppercase;margin-bottom:10px}
.ui-kicker::before{content:"";width:18px;height:2px;border-radius:999px;background:linear-gradient(90deg,var(--accent),var(--mint))}
.ui-guide h3{margin:0 0 8px;font-size:22px;line-height:1.3}
.ui-guide p{margin:6px 0;color:var(--muted);line-height:1.75}
.ui-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px;margin-top:16px}
.ui-step{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 14px 14px 50px;min-height:96px}
.ui-step .num{position:absolute;left:14px;top:14px;width:24px;height:24px;border-radius:999px;background:linear-gradient(135deg,var(--accent),#8b7cff);color:#fff;display:grid;place-items:center;font-size:12px;font-weight:800}
.ui-step b{display:block;margin-bottom:6px}
.ui-step small{display:block;color:var(--muted);line-height:1.65}
.ui-help-grid,.ui-home-grid{display:grid;grid-template-columns:minmax(220px,1fr) minmax(260px,1.1fr);gap:16px}
.ui-help-card,.ui-mini-card,.ui-flow-card,.ui-task-card,.ui-context-card,.ui-status-card{padding:18px}
.ui-help-card strong,.ui-mini-card strong,.ui-flow-card strong,.ui-task-card strong,.ui-context-card strong,.ui-status-card strong{display:block;margin-bottom:8px}
.ui-subtle{font-size:13px;color:var(--muted);line-height:1.65}
.ui-mini-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-top:12px}
.ui-mini-card{background:linear-gradient(180deg,#fff,#fcfbff)}
.ui-checklist{margin:0;padding-left:18px;color:var(--muted);line-height:1.8}
.ui-checklist li+li{margin-top:4px}
.ui-inline-chips{margin-top:10px}.ui-inline-chip{display:inline-flex;align-items:center;gap:8px;padding:8px 11px;border-radius:999px;background:#fff;border:1px solid var(--line);font-size:12px;font-weight:700;color:#4f5371}
.ui-inline-chip b{color:#2d3150}.ui-dot{width:7px;height:7px;border-radius:999px;background:linear-gradient(135deg,var(--accent),var(--mint))}
.ui-page-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:4px}
.ui-page-top .lead{max-width:780px}
.ui-path{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;color:#525774;font-weight:700;margin-top:8px}
.ui-path span{display:inline-flex;align-items:center;gap:8px}.ui-path span+span::before{content:'›';color:#9aa0bf}
.ui-context{display:grid;grid-template-columns:minmax(220px,.9fr) minmax(320px,1.1fr);gap:16px;margin:16px 0}
.ui-callout{margin-top:12px;padding:12px 14px;border-radius:14px;background:linear-gradient(180deg,#fff8eb,#fffaf0);border:1px solid #f6e4ba;color:#8a6000;font-size:13px;line-height:1.7}
.ui-callout.good{background:linear-gradient(180deg,#eefbf8,#f7fffd);border-color:#ccefe6;color:#146c5c}
.ui-toolbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 0 4px}
.ui-toolbar .right{display:flex;gap:8px;flex-wrap:wrap}
.ui-status-strip{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
.ui-status-pill{display:inline-flex;align-items:center;gap:8px;padding:9px 12px;background:#fff;border:1px solid var(--line);border-radius:999px;font-size:12px;font-weight:700;color:#4d536f}
.ui-status-pill .dot{width:8px;height:8px;border-radius:999px;background:#8f96be}
.ui-status-pill.good .dot{background:var(--mint)}
.ui-status-pill.info .dot{background:var(--accent)}
.ui-mode-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-top:14px}
.ui-mode-card{padding:16px;border-radius:16px;background:#fff;border:1px solid var(--line)}
.ui-mode-card b{display:block;margin-bottom:8px}
.ui-divider{height:1px;background:var(--line);margin:14px 0}
textarea#itasks{min-height:132px}
label{font-size:13px;letter-spacing:.1px}
button,select,input,textarea{border-radius:12px;border-color:#dfe2ef}
button.primary{background:linear-gradient(135deg,var(--accent),#7b6bff);box-shadow:0 12px 24px rgba(107,92,255,.2)}
button.primary:hover{border-color:transparent;filter:saturate(1.03)}
.metric{padding:18px;background:linear-gradient(180deg,#faf9ff,#f5f2ff)}
.metric strong{font-size:26px}
.foot{line-height:1.8;color:#7c8299;margin-top:42px}
@media(max-width:1080px){aside{width:246px}main{margin-left:246px}.ui-hero-grid,.ui-help-grid,.ui-context{grid-template-columns:1fr}}
@media(max-width:800px){aside{width:auto;padding:16px 14px}main{margin:0;padding:16px 14px 32px}header{position:static}.ui-hero-grid{grid-template-columns:1fr}.hero{padding:22px}.ui-page-top{display:block}}
`;
const style = document.createElement('style');
style.textContent = css;
document.head.appendChild(style);

function el(html){const d=document.createElement('div');d.innerHTML=html.trim();return d.firstElementChild}
function safe(sel,root=document){return root.querySelector(sel)}
function insertAfter(ref,node){if(ref?.parentNode) ref.parentNode.insertBefore(node, ref.nextSibling)}
function setText(id,text){if($(id)) $(id).textContent=text}
function setPlaceholder(id,text){if($(id)) $(id).placeholder=text}
function hasGuide(key, root=document){return !!root.querySelector(`[data-v2="${key}"]`)}

function navGroups(){
  const nav = $('nav'); if(!nav||hasGuide('nav-groups',nav)) return;
  const map={home:['home'],create:['push','store','red','trend','weibo'],manage:['radar','campaign','experiment','brand','history'],system:['settings','about']};
  const labels={home:'Overview',create:'Create & Strategy',manage:'Assets',system:'System'};
  const buttons=[...nav.querySelectorAll('button')];
  const byKey={}; buttons.forEach(b=>byKey[b.dataset.nav]=b);
  nav.innerHTML='';
  Object.entries(map).forEach(([group,keys])=>{
    const wrap=el(`<div class="ui-nav-group" data-v2="nav-groups"><div class="ui-nav-group-title">${labels[group]}</div></div>`);
    keys.forEach(k=>{if(byKey[k]) wrap.appendChild(byKey[k]);});
    nav.appendChild(wrap);
  });
  if(!safe('.ui-side-note',nav.parentElement)) nav.parentElement.appendChild(el(`<div class="ui-side-note">\n<b style="display:block;margin-bottom:6px;color:#fff">新用户建议</b>\n先体验 APP Push 或首页演示；需要更高级的数据驱动创作时，再进入“智能策略”。\n</div>`));
}

function headerEnhance(){
  const header=document.querySelector('main header'); if(!header) return; document.querySelectorAll('[data-v2="header-status"]').forEach(x=>x.remove());
  const enabled=(typeof aiConfig!=='undefined' && aiConfig.enabled && aiConfig.url && aiConfig.token);
  const strip=el(`<div class="ui-status-strip" data-v2="header-status">
      <span class="ui-status-pill ${enabled?'good':'info'}"><span class="dot"></span>${enabled?'AI 已启用':'当前可直接使用本地模板'}</span>
      <span class="ui-status-pill"><span class="dot"></span>五大文案渠道</span>
      <span class="ui-status-pill"><span class="dot"></span>支持历史数据与智能策略</span>
    </div>`);
  insertAfter(header, strip);
}

function pageIntro(title, desc, path=[]){
  const page=$('page'); if(!page||page.querySelector('[data-v2="page-intro"]')) return;
  const pathHtml = path.length?`<div class="ui-path">${path.map(x=>`<span>${x}</span>`).join('')}</div>`:'';
  page.prepend(el(`<section class="ui-page-top" data-v2="page-intro"><div class="lead"><div class="ui-kicker">${title}</div><p class="ui-subtle" style="font-size:14px;margin:0">${desc}</p>${pathHtml}</div></section>`));
}

function homeEnhance(){
  const page=$('page'); if(!page) return;
  const hero=safe('.hero',page);
  if(hero && !hasGuide('home-hero',hero)){
    hero.dataset.v2='home-hero';
    hero.innerHTML=`<div class="ui-hero-grid">
      <div class="ui-hero-copy">
        <div class="ui-badges"><span class="ui-badge"><span class="dot"></span>Professional SaaS</span><span class="ui-badge alt"><span class="dot"></span>Music-Tech Mood</span><span class="ui-badge alt"><span class="dot"></span>Editorial Portfolio</span></div>
        <h2>让音乐平台运营，从“会写文案”升级为“会复用策略”。</h2>
        <p>TUNE / OPS 是面向音乐内容运营场景的 AI 工作台。它既能快速出文案，也能导入历史运营数据、提炼有效规律，并把策略应用到下一轮创作中。</p>
        <div class="ui-hero-actions"><button class="primary" id="start">开始创作</button><button class="ui-ghost" id="v2GoStrategy">先看智能策略</button><button class="ui-ghost" id="v2GoSettings">配置 AI</button></div>
      </div>
      <div class="ui-home-stats">
        <div class="ui-stat-card"><small>快速起步</small><strong>3 分钟</strong><p>不用配置 AI 也能先体验本地模板与示例流程。</p></div>
        <div class="ui-stat-card"><small>核心能力</small><strong>5 大渠道</strong><p>Push、应用商店、小红书、微博及热点内容统一管理。</p></div>
        <div class="ui-stat-card"><small>进阶体验</small><strong>策略驱动</strong><p>上传历史数据后，可以让系统推荐更适合的新文案方向。</p></div>
      </div>
    </div>`;
    $('start').onclick=()=>go('push');
    $('v2GoStrategy').onclick=()=>{go('push'); setTimeout(()=>{const btn=[...document.querySelectorAll('.tabs button')].find(x=>x.textContent.includes('智能策略')); if(btn) btn.click();},0)};
    $('v2GoSettings').onclick=()=>go('settings');
  }
  const tiles=safe('.tiles',page);
  if(tiles && !hasGuide('home-tiles',page)){
    const icons={push:'✦',store:'⌘',red:'☻',trend:'⚡',weibo:'◎'};
    [...tiles.children].forEach(btn=>{
      const k=btn.dataset.go;
      if(btn.querySelector('.ui-tile-icon')) return;
      btn.insertAdjacentHTML('afterbegin',`<div class="ui-tile-icon">${icons[k]||'•'}</div>`);
    });
    insertAfter(tiles, el(`<section class="ui-guide" data-v2="home-tiles"><span class="ui-kicker">QUICK START</span><h3>第一次使用，推荐这样走</h3><div class="ui-steps"><div class="ui-step"><span class="num">1</span><b>先选一个简单场景</b><small>如果只是体验生成效果，建议从 APP Push 开始。</small></div><div class="ui-step"><span class="num">2</span><b>要用 AI 再去设置</b><small>只用本地模板可直接生成；需要更灵活表达时再连接 AI。</small></div><div class="ui-step"><span class="num">3</span><b>有历史数据再进智能策略</b><small>先导数据、看推荐，再做多策略复用或 AI 生成。</small></div><div class="ui-step"><span class="num">4</span><b>最后保存与导出</b><small>把你满意的版本保存到历史记录，便于后续复用。</small></div></div></section>`));
    insertAfter(page.querySelector('[data-v2="home-tiles"]'), el(`<section class="ui-home-grid" data-v2="home-info"><div class="ui-help-card"><span class="ui-kicker">WHAT TO USE WHEN</span><strong>不同需求该去哪里</strong><ul class="ui-checklist"><li><b>快速生成文案：</b>进入任一渠道的“文案生成”。</li><li><b>回看历史有效规律：</b>进入“数据分析”。</li><li><b>沉淀好用表达：</b>进入“策略库”。</li><li><b>让历史经验指导新任务：</b>进入“智能策略”。</li></ul></div><div class="ui-help-card"><span class="ui-kicker">BEST ENTRY PATHS</span><strong>三种常见使用路径</strong><div class="ui-mini-grid"><div class="ui-mini-card"><strong>只想马上出文案</strong><div class="ui-subtle">首页 → 选择渠道 → 填入示例 → 生成</div></div><div class="ui-mini-card"><strong>想测试真实 AI</strong><div class="ui-subtle">首页 → 生成设置 → 测试连接 → 返回生成</div></div><div class="ui-mini-card"><strong>想做数据驱动推荐</strong><div class="ui-subtle">APP Push → 智能策略 → 历史数据 → 策略分析 → 新任务创作</div></div></div></div></section>`));
  }
}

function modeEnhance(){
  const page=$('page'); if(!page) return;
  const modeName=(typeof modes!=='undefined'&&modes[current])?modes[current]:current;
  const descriptions={push:'适合日常 Push、歌曲推荐与功能活动的快速创作。',store:'适合整理应用商店上新的主题、简要说明与详细说明。',red:'适合生成小红书官号发布内容、标题、正文与标签。',trend:'适合把热点线索与音乐内容自然结合，但仍需人工判断时效性与真实性。',weibo:'适合官方宣发、活动互动与话题型内容表达。'};
  pageIntro(modeName, descriptions[current]||'在这个工作区，你可以进行生成、分析、策略沉淀与智能复用。', ['内容工作台', modeName]);
  const tabs=safe('.tabs',page);
  if(tabs && !hasGuide('mode-tabs',page)) insertAfter(tabs, el(`<div class="ui-context" data-v2="mode-tabs"><div class="ui-context-card"><strong>你现在在做什么</strong><div class="ui-subtle">${typeof tab!=='undefined'&&tab==='create'?'当前是“文案生成”，适合快速出结果。':typeof tab!=='undefined'&&tab==='analytics'?'当前是“数据分析”，适合看历史表现与规律。':typeof tab!=='undefined'&&tab==='patterns'?'当前是“策略库”，适合保存值得复用的表达。':'如果你有历史数据，推荐进入“智能策略”完成更完整的闭环。'}</div><div class="ui-inline-chips"><span class="ui-inline-chip"><span class="ui-dot"></span><b>生成</b> 快速出文案</span><span class="ui-inline-chip"><span class="ui-dot"></span><b>分析</b> 回看历史</span><span class="ui-inline-chip"><span class="ui-dot"></span><b>策略</b> 沉淀经验</span></div></div><div class="ui-context-card"><strong>新手建议</strong><ul class="ui-checklist"><li>第一次使用，先在“文案生成”里试一轮。</li><li>如果结果太泛，补充更明确的已确认卖点。</li><li>如果你想结合历史经验，再切到“智能策略”。</li></ul></div></div>`));

  if(typeof tab!=='undefined' && tab==='create' && !safe('#intelRoot')){
    const panel=safe('.panel', page); const output=safe('#output', page);
    if(panel && !hasGuide('create-flow',page)){
      panel.insertBefore(el(`<div class="ui-flow-card" data-v2="create-flow"><span class="ui-kicker">CREATE FLOW</span><strong>推荐操作顺序</strong><div class="ui-mode-grid"><div class="ui-mode-card"><b>Step 1 填信息</b><div class="ui-subtle">把主题、已确认事实和入口写清楚。</div></div><div class="ui-mode-card"><b>Step 2 看示例</b><div class="ui-subtle">不确定怎么写时，先点击“填入示例”。</div></div><div class="ui-mode-card"><b>Step 3 再生成</b><div class="ui-subtle">先用本地模板也可以，想更灵活再启用 AI。</div></div><div class="ui-mode-card"><b>Step 4 复核导出</b><div class="ui-subtle">检查字数、标签和事实，再复制或保存。</div></div></div></div>`), panel.firstChild);
      setText('generate','立即生成'); setText('sample','填入示例');
      setPlaceholder('topic','例如：AI 音乐助手推广 / 周杰伦经典回忆专场');
      setPlaceholder('facts','例如：支持对话找歌；首页入口已上线；活动时间已确认');
      setPlaceholder('audience','例如：通勤用户、情歌爱好者、追星用户');
      setPlaceholder('cta','例如：打开 APP 首页点击“AI 助手”');
      setPlaceholder('extra','例如：AI智能助手,音乐推荐');
      if(output && !output.querySelector('[data-v2="output-tip"]')) output.prepend(el(`<div class="notice" data-v2="output-tip">生成完成后，你可以直接在下方编辑文案。建议先看规则检查，再复制、保存或导出。</div>`));
    }
  }
  if(typeof tab!=='undefined' && tab==='analytics' && !hasGuide('analytics-guide',page)) insertAfter(safe('.tabs',page), el(`<section class="ui-guide" data-v2="analytics-guide"><span class="ui-kicker">ANALYTICS</span><h3>数据分析的价值，不是给出“唯一答案”</h3><p>这里更适合帮助你发现下一轮创作可以复用的线索，比如：标题长度、关键词、日期表现、内容类型差异，而不是直接自动下结论。</p></section>`));
  if(typeof tab!=='undefined' && tab==='patterns' && !hasGuide('pattern-guide',page)) insertAfter(safe('.tabs',page), el(`<section class="ui-guide" data-v2="pattern-guide"><span class="ui-kicker">PATTERN LIBRARY</span><h3>策略库适合沉淀长期复用的表达方式</h3><p>当你发现某类表达反复表现不错，可以先保存为候选策略，再在后续任务里继续验证，而不是把它当成固定真理。</p></section>`));
}

function settingsEnhance(){
  const page=$('page'); if(!page) return;
  pageIntro('AI Setup', '这里只负责一件事：决定你是只用本地模板，还是启用真实 AI。', ['系统', '生成设置']);
  if(!hasGuide('settings',page)){
    const panel=safe('.panel',page); if(panel) panel.parentNode.insertBefore(el(`<section class="ui-guide" data-v2="settings"><span class="ui-kicker">SETUP GUIDE</span><h3>第一次设置，只需要先判断这一点</h3><p>如果你只是想体验产品，不用配置任何 AI 也可以直接使用；只有当你需要更灵活的表达、AI 深度分析或多策略生成时，再填写 Worker 地址和连接码。</p><div class="ui-steps"><div class="ui-step"><span class="num">A</span><b>只用本地模板</b><small>完全可以跳过这页，直接去各个渠道生成文案。</small></div><div class="ui-step"><span class="num">B</span><b>启用真实 AI</b><small>填写 HTTPS Worker 地址和私人连接码，再点击“测试 AI 连接”。</small></div><div class="ui-step"><span class="num">C</span><b>长期不用也没关系</b><small>只要不主动调用，就不会持续消耗请求次数。</small></div></div></section>`), panel);
  }
  setText('aiSave','保存设置'); setText('aiTest','测试 AI 连接');
}

function historyEnhance(){pageIntro('History', '这里保存的是你手动“保存”的文案，不等同于智能策略里的数据空间。', ['资产管理','历史记录']);}
function aboutEnhance(){pageIntro('About', '这是一个面向音乐平台运营场景的 AI 内容生成与策略分析工作台作品集。', ['系统','关于项目']);}

function intelligenceEnhance(){
  const root=$('intelRoot'); if(!root) return;
  if(!hasGuide('intel-head',root)){
    root.prepend(el(`<section class="ui-guide" data-v2="intel-head"><span class="ui-kicker">STRATEGY INTELLIGENCE</span><h3>这里是整个产品最核心的“数据驱动创作”区域</h3><p>你可以把它理解成四步：先导入历史数据，再看哪些规律有效，再让系统把这些经验应用到新任务里，最后输出多种可选文案。</p><div class="ui-steps"><div class="ui-step"><span class="num">1</span><b>历史数据</b><small>新建工作空间，导入真实或模拟数据，并确认字段映射。</small></div><div class="ui-step"><span class="num">2</span><b>策略分析</b><small>观察高表现规律与样本量，再决定是否保留为候选策略。</small></div><div class="ui-step"><span class="num">3</span><b>新任务匹配</b><small>输入新歌曲 / 新主题，让系统推荐更合适的策略方向。</small></div><div class="ui-step"><span class="num">4</span><b>多策略生成</b><small>选择本地复用或 AI 生成，比较不同风格后再决定发布版本。</small></div></div><div class="ui-callout good">一句话理解：智能策略不是替代普通生成，而是让“历史经验”真正参与下一轮创作。</div></section>`));
  }
  const body=safe('#ivBody',root); if(!body) return;
  if(!hasGuide('intel-context',body)){
    const text=typeof intelView!=='undefined' && intelView==='data'
      ? '<strong>当前在：历史数据。</strong><div class="ui-subtle">先确保你在正确的工作空间，再导入数据。真实数据与模拟数据最好分开管理。</div>'
      : typeof intelView!=='undefined' && intelView==='analysis'
      ? '<strong>当前在：策略分析。</strong><div class="ui-subtle">不要只看单条高点击，优先看样本量、近期表现以及是否能够复用。</div>'
      : '<strong>当前在：策略匹配与新任务创作。</strong><div class="ui-subtle">建议先点“推荐策略”看依据，再决定使用“本地多策略复用”还是“AI 多策略生成”。</div>';
    body.prepend(el(`<div class="ui-context" data-v2="intel-context"><div class="ui-task-card">${text}<div class="ui-callout">如果你第一次来这里，建议按“历史数据 → 策略分析 → 新任务创作”的顺序走，不要直接跳到最后一步。</div></div><div class="ui-status-card"><strong>这一步的目标</strong><ul class="ui-checklist">${typeof intelView!=='undefined' && intelView==='data' ? '<li>确认工作空间名称。</li><li>检查字段映射是否正确。</li><li>核对导入后的记录数。</li>' : typeof intelView!=='undefined' && intelView==='analysis' ? '<li>看候选策略的样本量与指标。</li><li>避免只根据一条爆款文案下结论。</li><li>需要时再保存为候选策略。</li>' : '<li>先输入新任务或歌曲清单。</li><li>优先查看推荐策略及理由。</li><li>再生成多种风格结果进行比较。</li>'}</ul></div></div>`));
  }
  setText('irec','先看推荐策略'); setText('ilocal','本地多策略复用'); setText('igen','AI 多策略生成'); setText('iexport','导出结果 CSV');
  setPlaceholder('itasks', current==='push' ? '例如：周杰伦｜晴天｜青春、校园回忆\n孙燕姿｜遇见｜治愈、期待' : '例如：周年会员活动｜已确认权益｜节日氛围');
}

const prevRender = render;
render = function(){
  prevRender();
  try{
    navGroups();
    headerEnhance();
    if(current==='home') homeEnhance();
    else if(typeof modes!=='undefined' && modes[current]) modeEnhance();
    else if(current==='settings') settingsEnhance();
    else if(current==='history') historyEnhance();
    else if(current==='about') aboutEnhance();
  }catch(err){console.error('V2 UI error', err)}
};
render();
})();
