// V2.1: topic-grounded local drafting and explicit remote generation.
(function(){
const originalCheck=qualityChecks;
const trim=s=>String(s??'').trim();
const clean=s=>trim(s).replace(/[。；]+$/,'');
const fits=(s,min,max)=>chars(s)>=min&&chars(s)<=max;
function focus(p){return trim(p.subject)||trim(p.topic)}
function contextStrategies(channel,p,b){
 if(!p.workspace)return []; const key=JSON.stringify([b.name,channel,p.workspace]);
 const w=intel[key]; if(!w||!w.rows?.length)return [];
 if(w.demo&&!p.allowDemo)return [];
 return strat(w.rows,w.weight).filter(s=>s.count>=2&&s.control>0).map(s=>{const hit=(s.fit+' '+s.name).split(/[，、；\s]/).filter(x=>x.length>=2&&p.topic.includes(x)).length;return {...s,rank:s.score+Math.min(hit,3)*.08}}).sort((a,b)=>b.rank-a.rank).slice(0,3);
}
function localDraft(k,p,b,count=5){
 const t=trim(p.topic),s=focus(p),f=clean(p.facts),c=clean(p.cta)||'打开APP了解详情',h=trim(p.hot),a=trim(p.audience),formal=/正式/.test(p.scene||'')||(/自动|^$/.test(p.scene||'')&&/正式|专业/.test(b.tone||''));
 const nostalgia=/回忆|怀旧|青春|经典/.test(t),event=/周年|活动|上线|庆典/.test(t+' '+f),fan=/粉丝|追星|歌迷/.test(a),benefit=/会员|优惠|权益/.test(t),feature=/对话.*(?:找歌|歌曲)|AI.*(?:找歌|推歌)/i.test(t+' '+f);
 const ts=[...new Set([...tags(b.tags||''),...tags(p.extra||''),...(k==='trend'&&h?[h.replace(/\s/g,'')]:[])])];
 const rt=ts.map(x=>'#'+x).join(' '),wt=ts.map(x=>'#'+x+'#').join(' ');
 const prompts=nostalgia?['一起重温','再听一次','你还记得','记忆里的','回到那年']:benefit?['了解','关注','你了解','别错过','一起看看']:feature?['试试','了解','你试过','发现','一起体验']:['一起了解','关注','你了解','来看看','一起发现'];
 const tails=nostalgia?['，重温回忆','，一起回顾','，你还记得吗？','，重温音乐时光','，回忆再出发']:['，一起了解','，查看详情','，你了解吗？','，等你来看看','，发现更多'];
 const question=nostalgia?(fan?'哪段音乐回忆最难忘？':'你还记得第一次听歌的心情吗？'):feature?'你会怎样使用这项功能？':benefit?'你最关注哪些权益？':'你最期待什么内容？';
 const label=['场景共鸣','信息直达','互动引导','情绪价值','创意探索'];
 const natural=[`${nostalgia?'熟悉的旋律，总能让人想起过去。':fan?'和喜欢音乐的你一起关注这次内容。':'为你的音乐生活带来一个新话题。'}`,`${formal?b.name+'｜':''}${t}，本次信息如下。`,`${question}`,`${nostalgia?'每段音乐回忆，都有自己的意义。':'给自己的音乐生活留一点时间。'}`,`${nostalgia?'用音乐打开回忆的进度条。':'换个角度，关注这次音乐内容。'}`];
 const seen=new Set();
 return label.slice(0,count).map((l,i)=>{
 let artistLike=nostalgia&&t.match(/^(.{2,8}?)(?:周年回忆|周年纪念|青春回忆|经典回顾)$/)?.[1]; let tailored=artistLike?[`我们的青春有${artistLike}`,/上线|开启|开始/.test(f)?`${artistLike}周年回忆开启`:`${artistLike}周年回忆来了`,`${artistLike}哪首歌最难忘？`,`${artistLike}唱进青春里`,`${artistLike}的歌又响起`][i]:''; let titleCandidates=[tailored,s+tails[i],prompts[i]+s, s+['一起回顾','详情介绍','你知道吗','值得关注','一起看看'][i],s];
 // Never truncate a long subject into an invented or incomplete name.
 let title=titleCandidates.find(x=>fits(x,8,12)&&!seen.has(x))||titleCandidates.find(x=>fits(x,1,12)&&!seen.has(x))||titleCandidates[0];
 seen.add(title);
 let shortFact=fits(f,1,20)?f:'';
 let dc=[`${s}，${nostalgia?'一起重温音乐回忆':'查看本次详情'}`,`${s}，${event?'关注站内活动':'了解更多'}`,`${s}，${nostalgia?'你最难忘哪段回忆？':'你最期待什么？'}`,`${s}，${nostalgia?'找回音乐里的回忆':'一起关注音乐内容'}`,`${s}，${nostalgia?'打开回忆的进度条':'看看本次内容'}`][i];
 let eventDesc=event&&shortFact?shortFact+'，'+(nostalgia?'一起重温回忆':'欢迎查看详情'):''; let tailoredDesc=artistLike?[`${t}，一起重温`,/上线/.test(f)?`${t}活动已上线`:`${t}，查看详情`,`${t}，来分享你的回忆`,`${t}，再听一次青春`,`${t}，打开回忆进度条`][i]:''; if(artistLike&&!event)tailoredDesc=dc; let desc=[tailoredDesc,i===1?shortFact:'',eventDesc,dc,shortFact,c].find(x=>fits(x,1,20))||dc;
 if(i===1&&shortFact&&fits(s+'，'+shortFact,1,20))desc=s+'，'+shortFact;
 let head=[`${t}｜${nostalgia?'一起重温音乐回忆':'一起了解'}`,t,`${t}，${question}`,`${t}｜${nostalgia?'记忆里的旋律':'音乐相伴'}`,`${t}，换个角度发现`][i];
 let body=`${natural[i]}\n${t}：${f}。\n${c}。${i===2?'\n'+question:''}`;
 let text;
 if(k==='push')text=title+'\n'+desc;
 else if(k==='store'){let theme=[t,s+'详情',s+'介绍',s+'体验',s+'指南'][i];if(chars(theme)>15&&chars(t)<=15)theme=t;let brief=[`${t}，${f}。${c}。`,`${t}，${f}。`,`${t}，${c}。`].find(x=>fits(x,20,40))||`${t}，${f}。`;text=`主题：${theme}\n简要说明：${brief}\n详细说明：${body.replace(/\n/g,'')}`}
 else if(k==='red')text=`封面主标题：${t}\n封面副标题：${natural[i]}\n发布标题：${head}\n正文：${body}\nCTA：${c}\n标签：${rt}`;
 else if(k==='trend')text=`发布标题：${h}｜${head}\n正文：从「${h}」这个话题出发，${body}\nCTA：${c}\n标签：${rt}`;
 else text=`正文：${body.replace(/\n/g,'')}${p.mention?' '+p.mention:''}\n标签：${wt}`;
 return {label:l,text,src:p.source,hot:h,origin:'本地规则生成',context:{topic:t,subject:s}};
 });
}
qualityLocal=localDraft;campaignLocal=(k,p,b)=>localDraft(k,p,b,2);
function relevance(text,p){const s=focus(p||{});if(!s)return [];return text.includes(s)||text.includes(trim(p.topic))?[]:['主题相关性待核查：未找到完整推广主体「'+s+'」'];}
check=(text,r)=>[...originalCheck(current,text,brand(),$('extra')?.value||'',r.src),...relevance(text,r.context)];
campaignChecks=(k,text,b,extra,source)=>[...originalCheck(k,text,b,extra,source),...relevance(text,campaignDraft||{})];
function payload(){let p=qualityPayload();p.subject=$('contextSubject')?.value.trim()||'';p.workspace=$('contextWorkspace')?.value||'';p.allowDemo=$('contextDemo')?.checked||false;return p}
function local(){let p=payload();if(!p.topic||!p.facts||(current==='trend'&&!p.hot))return alert('请补齐必填信息');results=localDraft(current,p,brand());let ss=contextStrategies(current,p,brand()); if(current==='push'&&ss.length){const indices={'听觉记忆唤醒':0,'拟互动':4,'疑问式互动':2,'情绪评价':3,'场景关联':0,'行动引导':1};let ordered=[];for(let st of ss){let idx=indices[st.name];if(idx!==undefined&&!ordered.includes(results[idx])){let r=results[idx];r.label+=' · 历史方向排序参考 '+st.name+'（'+st.count+'条历史样本）';ordered.push(r)}}results=[...ordered,...results.filter(r=>!ordered.includes(r))];}drawResults();}
async function remote(){if(!aiReady())return alert('请先在生成设置连接并启用 AI；也可选择本地生成。');let p=payload(),k=current,b={...brand()};if(!p.topic||!p.facts||(k==='trend'&&!p.hot))return alert('请补齐必填信息');let ss=contextStrategies(k,p,b);if(!confirm('发送本次创作资料及所选历史策略文案给 AI？最多两次请求。请确认资料允许外传。'))return;let out=$('output'),btn=$('generate'),lb=$('contextLocal');btn.disabled=true;lb.disabled=true;out.textContent='AI 正在理解主题并创作…';let list=[];try{for(let i=0;i<2&&list.length<5;i++){let j=await requestAI('generate',{...p,channel:k,brand:b,strategy:[...(p.strategy?[{name:p.strategy.name,pattern:p.strategy.pattern,example:p.strategy.example}]:[]),...ss.map(s=>({name:s.name,pattern:s.pattern,fit:s.fit,examples:s.examples.map(r=>({title:r.title,body:r.body}))}))],rule:qualitySpec[k]+' 所有版本必须直接体现推广主题和主体，不得用通用音乐标题替代。标题或描述应包含核心艺人/活动/功能名；主题过长时使用用户提供的主体简称，不可擅自截断。已确认信息为事实边界，目标用户、语气、场景、运营目标均应参与创作。历史策略仅复用结构，不照搬旧艺人和活动。'+(i?'另创作不同方向，避免重复：'+list.map(x=>x.text).join(' / '):'提供3种不同方向。')});if($('output')!==out)return;for(let v of intelVersions(j,k,true)){if(!list.some(x=>x.text===v.text))list.push({...v,src:p.source,origin:'AI 生成',context:{topic:p.topic,subject:focus(p)}})}}if(!list.length)throw Error('没有有效文案');results=list.slice(0,5);drawResults();if(results.length<5)out.insertAdjacentHTML('beforeend','<p class="warn">实际返回不足5组。</p>');}catch(e){if($('output')===out){if(list.length){results=list.slice(0,5);drawResults();out.insertAdjacentHTML('beforeend',`<p class="warn">部分生成失败：${esc(e.message)}</p>`)}else out.textContent='AI 生成失败：'+e.message+'。不会自动切换为本地生成。'}}finally{btn.disabled=false;lb.disabled=false}}
const oldDraw=drawResults;drawResults=function(){oldDraw();$('output')?.querySelectorAll('.result').forEach((el,i)=>{let r=results[i];if(!r)return;let badge=document.createElement('p');badge.className='muted';badge.textContent=r.origin||'生成来源未标注';el.prepend(badge);});};
const prior=render;render=function(){prior();if(!modes[current]||tab!=='create'||!$('generate'))return;let btn=$('generate'),panel=btn.closest('.panel');let t=$('topic');let wrap=document.createElement('div');wrap.innerHTML='<label for="contextSubject">核心推广主体 / 简称（选填）</label><input id="contextSubject" placeholder="例如：周杰伦；主题较长时填写，不截断名称"><p class="muted">本地生成按规则复用主题；复杂语义创作请使用 AI。</p>';t.after(wrap);let options=Object.keys(intel).flatMap(key=>{try{let [bn,ch,name]=JSON.parse(key);return bn===brand().name&&ch===current?[{name,demo:intel[key].demo}]:[]}catch{return []}});let w=document.createElement('div');w.innerHTML='<label for="contextWorkspace">智能策略工作空间（可选）</label><select id="contextWorkspace"><option value="">不使用智能策略空间</option>'+options.map(o=>`<option value="${esc(o.name)}">${esc(o.name)}${o.demo?'（模拟）':''}</option>`).join('')+'</select><label><input type="checkbox" id="contextDemo" style="width:auto"> 允许参考模拟策略</label><p class="muted">Push 本地模式可按部分历史结构调整排序；AI 可参考完整候选策略。其他渠道的本地模式仅适配主题。</p>';btn.parentElement.before(w);let old=[...panel.querySelectorAll('button')].find(b=>b.textContent==='本地模板生成');if(old)old.remove();let lb=document.createElement('button');lb.id='contextLocal';lb.textContent='本地生成 5 组';lb.onclick=local;btn.textContent='AI 生成 5 组';btn.onclick=remote;btn.after(lb);let note=document.createElement('p');note.className='muted';note.textContent='AI 需要连接；本地生成免费且不联网。两种模式不会自动互相切换。';btn.parentElement.after(note);};render();
// Expose pure engine for regression checks in this build only through normal functions.
})();
