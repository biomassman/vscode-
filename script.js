document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('todo-form');
  const input=document.getElementById('todo-input');
  const list=document.getElementById('todo-list');
  const toggle=document.getElementById('theme-toggle');
  const STORAGE_KEY='simple-todo-items';
  const THEME_KEY='simple-todo-theme';

  function save(items){localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}
  function load(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||[]}catch(e){return []}}

  function applyTheme(theme){
    const isDark=theme==='dark';
    document.body.classList.toggle('dark-theme',isDark);
    if(toggle){
      toggle.textContent=isDark?'Switch to light mode':'Switch to dark mode';
      toggle.setAttribute('aria-pressed',String(isDark));
    }
  }

  function loadTheme(){
    const stored=localStorage.getItem(THEME_KEY);
    return stored==='dark'?'dark':'light';
  }

  function saveTheme(theme){localStorage.setItem(THEME_KEY,theme);}

  function render(){
    list.innerHTML='';
    const items=load();
    items.forEach((text,idx)=>{
      const li=document.createElement('li');
      li.className='todo-item';
      const span=document.createElement('span');
      span.className='todo-text';
      span.textContent=text;
      const btn=document.createElement('button');
      btn.className='delete-btn';
      btn.textContent='Delete';
      btn.addEventListener('click',()=>{
        items.splice(idx,1);
        save(items);
        render();
      });
      li.appendChild(span);
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  if(toggle){
    toggle.addEventListener('click',()=>{
      const nextTheme=document.body.classList.contains('dark-theme')?'light':'dark';
      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  }

  applyTheme(loadTheme());

  form.addEventListener('submit',e=>{
    e.preventDefault();
    const val=input.value.trim();
    if(!val) return;
    const items=load();
    items.push(val);
    save(items);
    input.value='';
    render();
    input.focus();
  });

  render();
});
