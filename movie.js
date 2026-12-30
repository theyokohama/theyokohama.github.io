// ルール説明動画：押したときに、はじめてYouTubeを読み込んでページの中で再生する。
// JavaScriptが使えないときは、リンクのままYouTubeがひらく。
(function(){
  var box=document.getElementById('mv');
  if(!box)return;
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-mv]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+box.dataset.id+'?autoplay=1&playsinline=1&rel=0&start='+a.dataset.mv;
    f.title='横浜三塔バトルゲームの遊び方（動画）';
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen=true;
    f.referrerPolicy='strict-origin-when-cross-origin';
    box.replaceChildren(f);
    f.focus({preventScroll:true});
    var r=box.getBoundingClientRect();
    if(r.top<100||r.bottom>innerHeight)box.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
})();
