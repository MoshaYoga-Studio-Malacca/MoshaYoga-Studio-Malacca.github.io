(() => {
 const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');
 const update=()=>{const open=nav.classList.contains('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=window.MokshaI18n.t(open?'close':'menu');};
 menu.addEventListener('click',()=>{nav.classList.toggle('open');update();});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');update();}));
 document.addEventListener('moksha:languagechange',update);update();
 document.getElementById('year').textContent=new Date().getFullYear();
})();
