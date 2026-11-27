/* The supplied counter runs on the published site only. */
(() => {
  if (!['mironlab.ru', 'www.mironlab.ru'].includes(location.hostname)) return;
  const counter = 114730201;
  (function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (let j=0;j<document.scripts.length;j++) if(document.scripts[j].src===r) return;
    k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;
    a.parentNode.insertBefore(k,a);
  })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=114730201','ym');
  window.ym(counter,'init',{
    ssr:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',
    referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true
  });
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');
    if(!link) return;
    const target=new URL(link.href,location.href);
    let goal;
    if(target.protocol==='mailto:') goal='contact_email';
    else if(target.hostname==='t.me' && target.pathname.replace(/\/$/,'')==='/romwag') goal='contact_telegram';
    else if(link.hasAttribute('data-cv-link')) goal='download_cv';
    if(goal) window.ym(counter,'reachGoal',goal,{page:location.pathname});
  });
})();
