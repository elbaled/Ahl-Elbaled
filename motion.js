/* motion.js: scroll reveal and header shadow. No dependencies. Safe to remove. */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var sel='.section-heading,.category-card,.number-card,.service-card,.search-box,.add-service-box,.doc,.contact-item';
  function prep(root){
    var els=(root||document).querySelectorAll(sel),i=0;
    els.forEach(function(el){
      if(el.dataset.gd)return;el.dataset.gd='1';
      el.classList.add('gd-reveal');
      el.style.setProperty('--gd-delay',(i%6)*60+'ms');i++;
      io.observe(el);
    });
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('gd-in');io.unobserve(e.target);}});
  },{threshold:.08,rootMargin:'0px 0px -30px 0px'});
  function init(){
    prep();
    var h=document.querySelector('.main-header');
    if(h){var f=function(){h.classList.toggle('is-scrolled',window.scrollY>8)};f();addEventListener('scroll',f,{passive:true});}
    /* services are loaded later from Firebase: reveal new cards too */
    var list=document.getElementById('servicesGrid')||document.querySelector('.services-grid');
    if(list&&window.MutationObserver)new MutationObserver(function(){prep(list)}).observe(list,{childList:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
