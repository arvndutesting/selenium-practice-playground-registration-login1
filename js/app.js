document.addEventListener('click',function(e){let b=e.target.closest('[data-action]');if(!b)return;let r=document.getElementById(b.dataset.result);let a=b.dataset.action;if(a==='alert')alert('Selenium practice alert');if(a==='confirm'&&r)r.textContent=confirm('Continue?')?'OK clicked':'Cancel clicked';if(a==='prompt'&&r){let x=prompt('Enter your name');r.textContent=x===null?'Cancelled':'Entered: '+x}if(a==='modal')document.getElementById('practiceModal').showModal();if(a==='tab')window.open('https://example.com','_blank');if(a==='window'){let w=window.open('about:blank','practice','width=450,height=300');if(w)w.document.write('<h2>Practice window</h2>')}if(a==='toggle')document.getElementById('toggleTarget').hidden=!document.getElementById('toggleTarget').hidden;if(a==='delay'){r.textContent='Waiting...';setTimeout(()=>document.getElementById('delayed').hidden=false,1800)}if(a==='counter')r.textContent=String(Number(r.textContent||0)+1);if(a==='add'){let p=document.createElement('p');p.textContent='Dynamic element';document.getElementById('dynamic').append(p)}if(a==='remove')document.querySelector('#dynamic p:last-child')?.remove();if(a==='toast'){let t=document.getElementById('toast');t.hidden=false;setTimeout(()=>t.hidden=true,1800)}if(a==='load'){r.textContent='Loading...';setTimeout(()=>r.textContent='Loaded',1500)}if(a==='download'){let x=document.createElement('a');x.href=URL.createObjectURL(new Blob(['Selenium practice file']));x.download='practice.txt';x.click()}if(a==='copy')navigator.clipboard?.writeText('Copy this practice text').then(()=>r.textContent='Copied').catch(()=>r.textContent='Clipboard permission unavailable')});
document.querySelectorAll('[data-accordion]').forEach(b=>b.onclick=()=>b.nextElementSibling.hidden=!b.nextElementSibling.hidden);
document.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{let body=document.querySelector('#people tbody'),rows=[...body.rows];rows.sort((x,y)=>x.cells[Number(b.dataset.sort)].textContent.localeCompare(y.cells[Number(b.dataset.sort)].textContent));rows.forEach(x=>body.append(x))});
document.getElementById('saveNote')?.addEventListener('click',()=>{localStorage.setItem('practiceNote',document.getElementById('note').value);document.getElementById('storageResult').textContent='Saved to localStorage'});
if(document.getElementById('note'))document.getElementById('note').value=localStorage.getItem('practiceNote')||'';
document.getElementById('filterTable')?.addEventListener('input',e=>document.querySelectorAll('#people tbody tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(e.target.value.toLowerCase())));
const dragItem=document.getElementById('dragItem');
const dropZone=document.getElementById('dropZone');
const dragStatus=document.getElementById('dragStatus');
if(dragItem && dropZone){
  dragItem.addEventListener('dragstart',e=>{
    e.dataTransfer.setData('text/plain','Regression test');
    e.dataTransfer.effectAllowed='move';
    dragItem.classList.add('is-dragging');
    dropZone.classList.add('is-ready');
    if(dragStatus) dragStatus.textContent='Dragging: Regression test — move it to the highlighted target';
  });
  dragItem.addEventListener('dragend',()=>{
    dragItem.classList.remove('is-dragging');
    dropZone.classList.remove('is-ready');
  });
  dropZone.addEventListener('dragenter',e=>{
    e.preventDefault();
    dropZone.classList.add('is-over');
    if(dragStatus) dragStatus.textContent='Target detected — release to drop';
  });
  dropZone.addEventListener('dragover',e=>{
    e.preventDefault();
    e.dataTransfer.dropEffect='move';
    dropZone.classList.add('is-over');
  });
  dropZone.addEventListener('dragleave',e=>{
    if(!dropZone.contains(e.relatedTarget)) dropZone.classList.remove('is-over');
  });
  dropZone.addEventListener('drop',e=>{
    e.preventDefault();
    const value=e.dataTransfer.getData('text/plain') || 'Regression test';
    dropZone.classList.remove('is-over','is-ready');
    dropZone.classList.add('is-dropped');
    dropZone.innerHTML='<span class="drop-target-icon">✓</span><b>Dropped successfully</b><small>'+value+' is now in this zone</small>';
    dragItem.classList.add('is-complete');
    if(dragStatus) dragStatus.textContent='Success — Selenium can verify the drop result and target text';
  });
}
document.getElementById('practiceForm')?.addEventListener('submit',e=>{e.preventDefault();document.getElementById('formResult').textContent='Form submitted'});
document.getElementById('slider')?.addEventListener('input',e=>document.getElementById('sliderResult').textContent='Value: '+e.target.value);


/* Interactive motion layer: animations are triggered by real user actions. */
(function(){
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animate(el, cls, duration=850){
    if(!el || reduced) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    window.setTimeout(()=>el.classList.remove(cls),duration);
  }
  document.addEventListener('click',function(ev){
    const control=ev.target.closest('button,a,[role="button"],.card');
    if(!control) return;
    if(control.matches('button,a,[role="button"]')){
      const rect=control.getBoundingClientRect();
      const dot=document.createElement('span');
      dot.className='click-ripple';
      dot.style.left=(ev.clientX-rect.left)+'px';
      dot.style.top=(ev.clientY-rect.top)+'px';
      control.appendChild(dot);
      setTimeout(()=>dot.remove(),700);
      animate(control,'control-pop',420);
    }
    const card=control.closest('.card');
    if(card) animate(card,'card-action',900);
    const visual=card && card.querySelector('.topic-visual img');
    if(visual) animate(visual,'illustration-react',950);
  });
  document.addEventListener('change',function(ev){
    const el=ev.target;
    if(el.matches('input,select,textarea')){
      const card=el.closest('.card');
      if(card){animate(card,'card-action',800);animate(card.querySelector('.topic-visual img'),'illustration-react',900);}
      el.classList.add('field-changed');
      setTimeout(()=>el.classList.remove('field-changed'),700);
    }
  });
  document.addEventListener('input',function(ev){
    const el=ev.target;
    if(el.matches('input[type="range"],input[type="date"],input[type="month"],input[type="time"],input[type="color"]')){
      const card=el.closest('.card');
      if(card) animate(card.querySelector('.topic-visual img'),'illustration-react',750);
    }
  });
  document.addEventListener('submit',function(ev){
    const card=ev.target.closest('.card');
    if(card){animate(card,'success-flash',1100);animate(card.querySelector('.topic-visual img'),'success-bounce',1000);}
  });
  document.addEventListener('dragstart',function(ev){
    const card=ev.target.closest('.card'); if(card) card.classList.add('is-dragging');
  });
  document.addEventListener('dragend',function(ev){
    const card=ev.target.closest('.card'); if(card) card.classList.remove('is-dragging');
  });
  document.addEventListener('drop',function(ev){
    const card=ev.target.closest('.card'); if(card) animate(card,'success-flash',900);
  });
  // Animate the tab/content change and any dynamically inserted practice output.
  const observer=new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='childList'){
        record.addedNodes.forEach(node=>{
          if(node.nodeType===1){
            node.classList?.add('content-arrive');
            setTimeout(()=>node.classList?.remove('content-arrive'),650);
          }
        });
        if(record.target.closest?.('.card')) animate(record.target.closest('.card'),'card-action',700);
      }
      if(record.type==='characterData'){
        const card=record.target.parentElement?.closest('.card');
        if(card) animate(card,'card-action',700);
      }
    }
  });
  document.querySelectorAll('.card').forEach(card=>{
    observer.observe(card,{subtree:true,childList:true,characterData:true});
  });
  // File picker gets a visible upload-state animation and filename feedback.
  document.querySelectorAll('input[type="file"]').forEach(input=>{
    input.addEventListener('change',()=>{
      const card=input.closest('.card');
      let status=card && card.querySelector('.file-status');
      if(!status && card){status=document.createElement('div');status.className='file-status result';input.insertAdjacentElement('afterend',status);}
      if(status){
        const file=input.files && input.files[0];
        status.textContent=file ? '✓ Selected: '+file.name : 'No file selected';
        animate(status,'success-flash',900);
      }
    });
  });
})();

/* Selenium Lab: action-first visual feedback and live demonstrations */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toastTimer;
  const toast = document.getElementById('actionToast');

  function announce(card, message, success=false) {
    if (!card) return;
    const feedback = card.querySelector('.feedback-text');
    if (feedback) feedback.textContent = message;
    card.classList.add('is-active','is-reacting');
    if (success) card.classList.add('is-success');
    clearTimeout(card._motionTimer);
    card._motionTimer = setTimeout(() => {
      card.classList.remove('is-reacting');
      if (!success) card.classList.remove('is-active');
    }, reduced ? 0 : 950);
  }
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1900);
  }
  function wave(el, x, y) {
    if (!el || reduced) return;
    const r=el.getBoundingClientRect(), size=Math.max(r.width,r.height)*.13;
    const span=document.createElement('span');
    span.className='click-wave';
    span.style.width=span.style.height=size+'px';
    span.style.left=(x-r.left-size/2)+'px';
    span.style.top=(y-r.top-size/2)+'px';
    el.appendChild(span);
    setTimeout(()=>span.remove(),700);
  }
  function visualEcho(card, value, kind='input') {
    const stage=card.querySelector('.scenario-art');
    if(!stage) return;
    let echo=stage.querySelector('.stage-echo');
    if(!echo){echo=document.createElement('div');echo.className='stage-echo';stage.appendChild(echo);}
    const clean=(value||'').toString().trim();
    echo.textContent=clean ? (clean.length>24 ? clean.slice(0,22)+'…' : clean) : (kind==='input'?'Start typing…':'Choose an option');
    echo.classList.remove('echo-in');
    void echo.offsetWidth;
    echo.classList.add('echo-in');
    if(!clean) echo.classList.add('is-empty'); else echo.classList.remove('is-empty');
  }
  document.addEventListener('click', e => {
    const card=e.target.closest('.scenario');
    if(!card) return;
    wave(card,e.clientX,e.clientY);
    const topic=card.dataset.topic;
    const target=e.target.closest('button,a,[role=button],label,summary');
    if(target) {
      const msg = target.textContent.trim().replace(/\s+/g,' ').slice(0,54);
      announce(card, msg ? 'Action: '+msg : 'Interaction triggered');
    }
    if(e.target.closest('button') && !e.target.closest('button').disabled) {
      const btn=e.target.closest('button');
      if(topic==='JavaScript alert') announce(card,'Alert opened — switch to it with Selenium');
      else if(topic==='JavaScript confirm') announce(card,'Confirm result: '+(card.querySelector('.result')?.textContent||'choose OK or Cancel'));
      else if(topic==='JavaScript prompt') announce(card,'Prompt interaction completed');
      else if(topic==='Modal dialog') announce(card,'Modal dialog opened');
      else if(topic==='Open new tab') announce(card,'New tab requested — inspect window handles');
      else if(topic==='Open new window') announce(card,'New browser window requested');
      else if(topic==='Click counter') announce(card,'Counter updated',true);
      else if(topic==='Dynamic add element') announce(card,'New DOM element added',true);
      else if(topic==='Dynamic remove element') announce(card,'DOM element removed',true);
      else if(topic==='Toast notification') announce(card,'Toast notification displayed',true);
      else if(topic==='Loading spinner') announce(card,'Loading state started');
      else if(topic==='File download') announce(card,'Download triggered — verify the downloaded file');
      else if(topic==='Copy text') announce(card,'Copy action attempted');
      else if(topic==='Accordion') announce(card,'Accordion toggled');
      else if(topic==='Tabs') announce(card,'Tab changed');
      else if(topic==='Pagination') announce(card,'Page navigation triggered');
    }
  }, true);

  document.addEventListener('input', e => {
    const card=e.target.closest('.scenario');
    if(!card) return;
    const el=e.target;
    let value=el.value;
    if(el.type==='password') value='•'.repeat((value||'').length);
    if(el.type==='range') value='Slider: '+value;
    if(el.type==='color') value='Color: '+value.toUpperCase();
    visualEcho(card,value, 'input');
    announce(card, value ? 'Live input: '+String(value).slice(0,30) : 'Input cleared');
  });
  document.addEventListener('change', e => {
    const card=e.target.closest('.scenario');
    if(!card) return;
    const el=e.target;
    let value=el.type==='file' ? (el.files?.[0]?.name||'No file selected') :
      el.type==='checkbox' || el.type==='radio' ? (el.checked ? 'Selected: '+(el.closest('label')?.textContent.trim()||el.value||'option') : 'Selection cleared') :
      el.selectedOptions ? [...el.selectedOptions].map(o=>o.text).join(', ') : el.value;
    if(el.type==='file' && el.files?.[0]) value='File selected: '+el.files[0].name;
    visualEcho(card,value,'change');
    announce(card,value ? 'Changed: '+String(value).slice(0,38) : 'Selection updated',true);
  });
  document.addEventListener('submit', e => {
    const card=e.target.closest('.scenario');
    if(card) { announce(card,'Form submitted — verify the result',true); showToast('Form interaction completed'); }
  }, true);
  document.addEventListener('focusin', e => {
    const card=e.target.closest('.scenario');
    if(card) { card.classList.add('is-active'); const f=card.querySelector('.feedback-text'); if(f) f.textContent='Focused — ready for input'; }
  });
  document.addEventListener('focusout', e => {
    const card=e.target.closest('.scenario');
    if(card && !card.contains(e.relatedTarget)) card.classList.remove('is-active');
  });
  document.addEventListener('dragstart', e => {
    const card=e.target.closest('.scenario');
    if(card){card.classList.add('is-active');announce(card,'Dragging element…');}
  });
  document.addEventListener('drop', e => {
    const card=e.target.closest('.scenario');
    if(card){announce(card,'Element dropped successfully',true);showToast('Drop interaction complete');}
  });
  document.addEventListener('keydown', e => {
    const card=e.target.closest('.scenario');
    if(card && (e.key==='Enter'||e.key==='Escape')) announce(card,'Keyboard key: '+e.key);
  });
  document.querySelectorAll('.scenario').forEach(card => {
    // Give each illustration a subtle one-time entrance, not a repeated autoplay loop.
    if(!reduced) card.querySelector('.scenario-art img')?.classList.add('art-ready');
    // Initial text input example has an actual live echo target.
    const first=card.querySelector('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),textarea');
    if(first) visualEcho(card,'','input');
  });
})();

/* Scenario image feedback and draggable practice affordance */
document.querySelectorAll('.scenario-art img').forEach(img=>{
  img.addEventListener('load',()=>img.classList.add('image-loaded'),{once:true});
});
document.querySelectorAll('.scenario').forEach(card=>{
  const topic=card.dataset.topic;
  const feedback=card.querySelector('.feedback-text');
  if(topic==='Drag and drop' && feedback) feedback.textContent='Drag the task card into the green drop target';
});


/* Premium live preview: mirror the actual value into the scenario image. */
(function(){
  const reduced=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prettyDate=value=>{
    if(!value) return '';
    const d=new Date(value+'T00:00:00');
    return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString(undefined,{day:'2-digit',month:'short',year:'numeric'});
  };
  const prettyMonth=value=>{
    if(!value) return '';
    const d=new Date(value+'-01T00:00:00');
    return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString(undefined,{month:'long',year:'numeric'});
  };
  const setPreview=(card,text,kind='value')=>{
    const stage=card?.querySelector('.scenario-art.image-stage');
    if(!stage) return;
    let badge=stage.querySelector('.stage-echo');
    if(!badge){
      badge=document.createElement('div');
      badge.className='stage-echo';
      stage.appendChild(badge);
    }
    const clean=String(text ?? '').trim();
    badge.textContent=clean || 'Start typing…';
    badge.classList.toggle('is-empty',!clean);
    badge.dataset.kind=kind;
    badge.classList.remove('echo-in');
    void badge.offsetWidth;
    badge.classList.add('echo-in');
    card.classList.add('is-active');
  };
  const getControlText=(el)=>{
    const card=el.closest('.scenario');
    if(!card) return '';
    if(el.type==='password') return el.value ? '•'.repeat(Math.min(el.value.length,18)) : '';
    if(el.type==='date') return el.value ? prettyDate(el.value) : '';
    if(el.type==='month') return el.value ? prettyMonth(el.value) : '';
    if(el.type==='time') return el.value ? '⏱  '+el.value : '';
    if(el.type==='datetime-local') return el.value ? el.value.replace('T','  ') : '';
    if(el.type==='range') return 'Value  '+el.value;
    if(el.type==='color') return el.value.toUpperCase();
    if(el.type==='file') return el.files?.[0]?.name || '';
    if(el.type==='checkbox' || el.type==='radio'){
      if(!el.checked) return '';
      return el.closest('label')?.textContent.trim() || el.value || 'Selected';
    }
    if(el.tagName==='SELECT'){
      return [...el.selectedOptions].map(o=>o.textContent.trim()).filter(Boolean).join(' · ');
    }
    return el.value || '';
  };
  document.addEventListener('input',e=>{
    const el=e.target;
    if(!el.matches('input,textarea,select')) return;
    const card=el.closest('.scenario');
    if(!card) return;
    let value=getControlText(el);
    if(el.type==='range') value='Slider · '+el.value;
    if(el.type==='color') value='Color · '+el.value.toUpperCase();
    setPreview(card,value,'input');
    const feedback=card.querySelector('.feedback-text');
    if(feedback) feedback.textContent=value ? 'Live preview updated' : 'Waiting for your interaction';
  });
  document.addEventListener('change',e=>{
    const el=e.target;
    if(!el.matches('input,textarea,select')) return;
    const card=el.closest('.scenario');
    if(!card) return;
    let value=getControlText(el);
    if(el.type==='date' && value) value='Date · '+value;
    if(el.type==='month' && value) value='Month · '+value;
    if(el.type==='time' && value) value='Selected time · '+value.replace('⏱  ','');
    if(el.type==='file' && value) value='File · '+value;
    if(el.type==='checkbox' || el.type==='radio'){
      const checked=[...card.querySelectorAll('input[type=checkbox]:checked,input[type=radio]:checked')];
      value=checked.map(x=>x.closest('label')?.textContent.trim()||x.value||'Selected').join(' · ');
    }
    if(el.tagName==='SELECT' && el.multiple){
      value=[...el.selectedOptions].map(o=>o.textContent.trim()).join(' · ');
    }
    setPreview(card,value,'change');
    const feedback=card.querySelector('.feedback-text');
    if(feedback) feedback.textContent=value ? 'Selection displayed in preview' : 'Selection cleared';
  });
  document.addEventListener('focusin',e=>{
    const el=e.target;
    if(!el.matches('input,textarea,select')) return;
    const card=el.closest('.scenario');
    if(card && !card.querySelector('.stage-echo:not(.is-empty)')) setPreview(card,'Start typing…','hint');
  });
  document.addEventListener('click',e=>{
    const card=e.target.closest('.scenario');
    if(!card) return;
    const button=e.target.closest('button,[data-action],.target');
    if(!button) return;
    const topic=card.dataset.topic || 'Interaction';
    let message='';
    if(topic==='Dynamic add element'){
      const count=card.querySelectorAll('#dynamic p, #dynamic li, #dynamic .dynamic-item').length;
      message='Added · '+(count||1)+' item'+((count||1)===1?'':'s');
    } else if(topic==='Dynamic remove element') message='Element removed';
    else if(topic==='Click counter'){
      const r=card.querySelector('[id^=result]');
      message='Clicks · '+(r?.textContent||'1');
    } else if(topic==='Accordion') message='Accordion toggled';
    else if(topic==='Tabs') message='Tab selected';
    else if(topic==='JavaScript alert') message='Alert triggered';
    else if(topic==='JavaScript confirm') message='Confirmation handled';
    else if(topic==='JavaScript prompt') message='Prompt completed';
    else if(topic==='Modal dialog') message='Modal opened';
    else if(topic==='Loading spinner') message='Loading…';
    else if(topic==='Toast notification') message='Notification shown';
    else if(topic==='File download') message='Download started';
    else if(topic==='Copy text') message='Copy action';
    else if(topic==='Pagination') message='Page changed';
    else message=button.textContent.trim().replace(/\s+/g,' ').slice(0,38);
    if(message) setPreview(card,message,'action');
  });
  document.addEventListener('contextmenu',e=>{
    const card=e.target.closest('.scenario');
    if(card){e.preventDefault();setPreview(card,'Right click detected','gesture');}
  });
  document.addEventListener('dragstart',e=>{
    const card=e.target.closest('.scenario');
    if(card) setPreview(card,'Drag started ↗','gesture');
  });
  document.addEventListener('dragenter',e=>{
    const card=e.target.closest('.scenario');
    if(card) setPreview(card,'Drop target detected','gesture');
  });
  document.addEventListener('drop',e=>{
    const card=e.target.closest('.scenario');
    if(card) setPreview(card,'✓  Dropped successfully','success');
  });
  document.querySelectorAll('.scenario').forEach(card=>{
    const control=card.querySelector('input:not([type=checkbox]):not([type=radio]),textarea,select');
    if(control && !control.value) setPreview(card,'Start typing…','hint');
  });
})();

document.addEventListener('click', event => {
  const button = event.target.closest('[data-password-toggle]');
  if (!button) return;

  const field = document.getElementById(button.dataset.passwordToggle);
  if (!field) {
    console.error('Password toggle target was not found');
    return;
  }

  const showPassword = field.type === 'password';
  field.type = showPassword ? 'text' : 'password';
  button.textContent = showPassword ? 'Hide' : 'Show';
  button.setAttribute('aria-label', `${showPassword ? 'Hide' : 'Show'} password`);
  button.setAttribute('aria-pressed', String(showPassword));
});

/* SUPABASE: AUTOMATIC SCENARIO PROGRESS TRACKING */
(() => {
  const totalScenarios = 60;
  const client = window.supabaseClient;
  const progressPanel = document.querySelector('[data-user-progress]');
  const completed = new Set();
  const localCompleted = new Set();
  const serverCompleted = new Set();
  const inProgress = new Set();
  const pendingStarted = new Set();
  const pendingCompletion = new Map();
  const saving = new Set();
  let currentUser = null;
  let storageKey = null;
  let completionStorageKey = null;

  if (!client) {
    console.error('Supabase client not found');
    return;
  }

  function normalizeScenarioId(value) {
    const id = Number(value);
    if (!Number.isInteger(id) || id < 1 || id > totalScenarios) return null;
    return String(id).padStart(2, '0');
  }

  function updateProgress() {
    if (!progressPanel) return;

    const completedCount = Math.min(completed.size, totalScenarios);
    const inProgressCount = [...inProgress].filter(id => !completed.has(id)).length;
    const percent = Math.round(completedCount / totalScenarios * 100);
    const completedValue = progressPanel.querySelector('[data-progress-completed]');
    const inProgressValue = progressPanel.querySelector('[data-progress-in-progress]');
    const percentValue = progressPanel.querySelector('[data-progress-percent]');
    const track = progressPanel.querySelector('[role="progressbar"]');
    const fill = progressPanel.querySelector('[data-progress-fill]');

    if (completedValue) completedValue.textContent = String(completedCount);
    if (inProgressValue) inProgressValue.textContent = String(inProgressCount);
    if (percentValue) percentValue.textContent = `${percent}%`;
    if (track) {
      track.setAttribute('aria-valuenow', String(completedCount));
      track.setAttribute('aria-valuetext', `${completedCount} of ${totalScenarios} scenarios completed`);
    }
    if (fill) fill.style.width = `${percent}%`;
  }

  function persistInProgress() {
    if (!storageKey) return;

    try {
      const activeIds = [...inProgress].filter(id => !completed.has(id));
      localStorage.setItem(storageKey, JSON.stringify(activeIds));
    } catch (error) {
      console.error('Could not save in-progress scenarios locally:', error);
    }
  }

  function persistCompleted() {
    if (!completionStorageKey) return;

    try {
      localStorage.setItem(completionStorageKey, JSON.stringify([...localCompleted]));
    } catch (error) {
      console.error('Could not save completed scenarios locally:', error);
    }
  }

  function restoreCompleted() {
    if (!completionStorageKey) return;

    try {
      const saved = localStorage.getItem(completionStorageKey);
      if (!saved) return;

      const ids = JSON.parse(saved);
      if (!Array.isArray(ids)) {
        console.error('Saved completed scenario data is not an array');
        return;
      }

      ids.forEach(value => {
        const id = normalizeScenarioId(value);
        if (id) {
          completed.add(id);
          localCompleted.add(id);
        }
      });
    } catch (error) {
      console.error('Could not restore completed scenarios:', error);
    }
  }

  function restoreInProgress() {
    if (!storageKey) return;

    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) return;

      const ids = JSON.parse(saved);
      if (!Array.isArray(ids)) {
        console.error('Saved in-progress scenario data is not an array');
        return;
      }

      ids.forEach(value => {
        const id = normalizeScenarioId(value);
        if (id) inProgress.add(id);
      });
    } catch (error) {
      console.error('Could not restore in-progress scenarios:', error);
    }
  }

  function markInProgress(card) {
    const id = normalizeScenarioId(card?.dataset.scenario);
    if (!id || completed.has(id) || inProgress.has(id)) return;

    inProgress.add(id);
    if (!currentUser) pendingStarted.add(id);
    else persistInProgress();
    updateProgress();
  }

  function showCompleted(card, message = '✓ Completed — progress synced to your account') {
    card.classList.add('is-completed');

    let badge = card.querySelector('.progress-completed');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'progress-completed';
      badge.textContent = '✓ Completed';
      const heading = card.querySelector('h2,h3,h4');
      if (heading) heading.insertAdjacentElement('afterend', badge);
      else card.prepend(badge);
    }

    const feedback = card.querySelector('.feedback-text');
    if (feedback) feedback.textContent = message;
  }

  async function syncScenario(scenarioId, card) {
    if (!currentUser || serverCompleted.has(scenarioId) || saving.has(scenarioId)) return;
    saving.add(scenarioId);

    try {
      const { error } = await client
        .from('scenario_progress')
        .upsert(
          {
            user_id: currentUser.id,
            scenario_id: scenarioId
          },
          {
            onConflict: 'user_id,scenario_id',
            ignoreDuplicates: true
          }
        );

      if (error) {
        console.error('Could not save scenario progress:', error);
        if (card) showCompleted(card, 'Completed on this device — account sync failed');
        return;
      }

      serverCompleted.add(scenarioId);
      completed.add(scenarioId);
      inProgress.delete(scenarioId);
      localCompleted.delete(scenarioId);
      pendingCompletion.delete(scenarioId);
      if (card) showCompleted(card);
      persistCompleted();
      persistInProgress();
      updateProgress();
    } catch (error) {
      console.error('Saving scenario progress failed:', error);
      if (card) showCompleted(card, 'Completed on this device — account sync failed');
    } finally {
      saving.delete(scenarioId);
    }
  }

  async function saveProgress(card) {
    const scenarioId = normalizeScenarioId(card?.dataset.scenario);
    if (!scenarioId) return;
    if (serverCompleted.has(scenarioId)) {
      showCompleted(card);
      return;
    }

    completed.add(scenarioId);
    inProgress.delete(scenarioId);
    localCompleted.add(scenarioId);
    persistCompleted();
    persistInProgress();
    showCompleted(card, 'Completed — syncing to your account…');
    updateProgress();

    if (!currentUser) {
      pendingCompletion.set(scenarioId, card);
      return;
    }

    await syncScenario(scenarioId, card);
  }

  async function initializeProgress() {
    try {
      const { data, error: userError } = await client.auth.getSession();
      if (userError) {
        console.error('Could not identify the signed-in user:', userError);
        updateProgress();
        return;
      }
      if (!data.session?.user) {
        updateProgress();
        return;
      }

      currentUser = data.session.user;
      storageKey = `selenium-lab-in-progress:${currentUser.id}`;
      completionStorageKey = `selenium-lab-completed:${currentUser.id}`;
      restoreCompleted();
      restoreInProgress();
      pendingStarted.forEach(id => inProgress.add(id));

      const { data: rows, error } = await client
        .from('scenario_progress')
        .select('scenario_id')
        .eq('user_id', currentUser.id);

      if (error) {
        console.error('Could not load scenario progress:', error);
        document.querySelectorAll('.scenario[data-scenario]').forEach(card => {
          const id = normalizeScenarioId(card.dataset.scenario);
          if (id && completed.has(id)) {
            showCompleted(card, 'Completed on this device — account sync unavailable');
          }
        });
        updateProgress();
        return;
      }

      (rows || []).forEach(row => {
        const id = normalizeScenarioId(row.scenario_id);
        if (id) {
          completed.add(id);
          serverCompleted.add(id);
        }
      });

      completed.forEach(id => inProgress.delete(id));
      serverCompleted.forEach(id => localCompleted.delete(id));
      document.querySelectorAll('.scenario[data-scenario]').forEach(card => {
        const id = normalizeScenarioId(card.dataset.scenario);
        if (id && completed.has(id)) {
          showCompleted(
            card,
            localCompleted.has(id)
              ? 'Completed on this device — syncing to your account…'
              : undefined
          );
        }
      });
      persistInProgress();
      persistCompleted();
      updateProgress();

      for (const id of [...localCompleted]) {
        const card = document.querySelector(`.scenario[data-scenario="${id}"]`);
        await syncScenario(id, card);
      }
      for (const [id, card] of pendingCompletion) {
        await syncScenario(id, card);
      }
    } catch (error) {
      console.error('Could not initialize scenario progress:', error);
      document.querySelectorAll('.scenario[data-scenario]').forEach(card => {
        const id = normalizeScenarioId(card.dataset.scenario);
        if (id && completed.has(id)) {
          showCompleted(
            card,
            serverCompleted.has(id)
              ? undefined
              : 'Completed on this device — account sync unavailable'
          );
        }
      });
      updateProgress();
    }
  }

  document.addEventListener('input', event => {
    const el = event.target;
    if (!el.matches('input,textarea')) return;

    const card = el.closest('.scenario[data-scenario]');
    if (!card || ['file', 'checkbox', 'radio'].includes(el.type)) return;
    if (String(el.value).trim()) {
      const id = normalizeScenarioId(card.dataset.scenario);
      if (id && !completed.has(id)) saveProgress(card);
      else if (!id) markInProgress(card);
    }
  });

  document.addEventListener('change', event => {
    const el = event.target;
    if (!el.matches('input,select,textarea')) return;

    const card = el.closest('.scenario[data-scenario]');
    if (!card) return;

    if (el.type === 'checkbox' || el.type === 'radio') {
      if (el.checked) saveProgress(card);
    } else if (el.type === 'file') {
      if (el.files && el.files.length) saveProgress(card);
    } else if (String(el.value).trim()) {
      saveProgress(card);
    }
  });

  document.addEventListener('click', event => {
    const card = event.target.closest('.scenario[data-scenario]');
    if (!card) return;

    const topic = card.dataset.topic;
    const button = event.target.closest('button');
    const link = event.target.closest('a');
    if (button && topic !== 'Double click' && topic !== 'Hover menu') {
      saveProgress(card);
    } else if (link && topic === 'Same-page navigation') {
      saveProgress(card);
    } else if (topic === 'Nested component' && event.target.closest('.target')) {
      saveProgress(card);
    } else if (topic === 'Sortable data table' && event.target.closest('th')) {
      saveProgress(card);
    } else if (topic === 'Table row selection' && event.target.closest('tr')) {
      saveProgress(card);
    } else if (topic === 'Sortable list' && event.target.closest('li')) {
      markInProgress(card);
    }
  });

  document.addEventListener('dblclick', event => {
    const card = event.target.closest('.scenario[data-topic="Double click"]');
    if (card) saveProgress(card);
  });

  document.addEventListener('contextmenu', event => {
    const card = event.target.closest('.scenario[data-topic="Right click"]');
    if (card) saveProgress(card);
  });

  document.addEventListener('pointerover', event => {
    const card = event.target.closest('.scenario[data-scenario]');
    if (!card) return;
    if (card.dataset.topic === 'Hover menu' && event.target.closest('.hoverbox')) {
      saveProgress(card);
    } else if (card.dataset.topic === 'Tooltip' && event.target.closest('[title],[data-tooltip]')) {
      saveProgress(card);
    }
  });

  document.addEventListener('focusin', event => {
    const card = event.target.closest('.scenario[data-topic="Frame practice panel"]');
    if (card && event.target.tagName === 'IFRAME') saveProgress(card);
  });

  document.addEventListener('focusout', event => {
    const card = event.target.closest('.scenario[data-topic="Focus and blur"]');
    if (card) saveProgress(card);
  });

  document.addEventListener('keyup', event => {
    if (event.key === 'Unidentified') return;
    const card = event.target.closest('.scenario[data-topic="Keyboard input"]');
    if (card) saveProgress(card);
  });

  document.addEventListener('scroll', event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const card = target.closest('.scenario[data-topic="Scroll target"]');
    if (card) saveProgress(card);
  }, true);

  document.addEventListener('pointerup', event => {
    const card = event.target.closest('.scenario[data-topic="Resizable panel"]');
    if (card && event.target.closest('.target')) saveProgress(card);
  });

  document.addEventListener('drop', event => {
    const card = event.target.closest('.scenario[data-scenario]');
    if (card) saveProgress(card);
  });

  document.addEventListener('submit', event => {
    const card = event.target.closest('.scenario[data-scenario]');
    if (card) saveProgress(card);
  });

  updateProgress();
  initializeProgress();
})();

