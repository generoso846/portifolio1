
(function(){
  const body = document.body;
  if(!body.classList.contains('page--about')) return;

  const links = document.querySelectorAll('.menu a');
  links.forEach(a => {
    if(a.textContent.trim().toLowerCase() === 'sobre mim'){
      links.forEach(x => x.classList.remove('active'));
      a.classList.add('active');
    }
  });
})();

(function(){
  const body = document.body;
  if(!body.classList.contains('page--skills')) return;

  document.querySelectorAll('.menu a').forEach(a=>{
    if(a.textContent.trim().toLowerCase() === 'skills'){
      document.querySelectorAll('.menu a').forEach(x=>x.classList.remove('active'));
      a.classList.add('active');
    }
  });
})();

(function(){
  const body = document.body;
  if(!body.classList.contains('page--projetos')) return;

  document.querySelectorAll('.menu a').forEach(a=>{
    if(a.textContent.trim().toLowerCase() === 'projetos'){
      document.querySelectorAll('.menu a').forEach(x=>x.classList.remove('active'));
      a.classList.add('active');
    }
  });
})();

(function(){
  const body = document.body;
  if(!body.classList.contains('page--skills')) return;

  const skills = document.querySelectorAll('.skills-list li');
  const circle = document.querySelector('.skills-circle');
  const info = document.getElementById('skill-info');

  skills.forEach(li=>{
    li.addEventListener('mouseenter', ()=>{
      const text = li.getAttribute('data-info');
      circle.classList.add('active');
      info.innerHTML = text;
    });
    li.addEventListener('mouseleave', ()=>{
      circle.classList.remove('active');
      info.innerHTML = 'Passe o mouse sobre uma skill<br>para ver mais detalhes.';
    });
  });
})();

(function(){
  const btn = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu');
  if(!btn || !menu) return;

  const closeMenu = () => {
    document.body.classList.remove('menu-open');
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', ()=>{
    const open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  menu.addEventListener('click', (e)=>{
    if(e.target.matches('a')) closeMenu();
  });
  window.addEventListener('resize', ()=>{
    if(window.innerWidth > 768) closeMenu();
  });
})();
