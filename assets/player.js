(function(){
  var slow=null,ALBUM='spotify:album:3kIKLIqTgMKvkIxBtNTa9O',ctl=null,pending=null,cur=-1,adv=-1,want=false,tries=0,
      rows=[].slice.call(document.querySelectorAll('.single[data-t], .tracks li')),alt=document.getElementById('spAlt'),
      np=document.getElementById('np'),npT=document.getElementById('npTitle'),npI=document.getElementById('npIcon'),
      PAUSE='M6 5h4v14H6zM14 5h4v14h-4z',PLAY='M7 5v14l12-7z';
  function icon(paused){npI.innerHTML='<path d="'+(paused?PLAY:PAUSE)+'"/>'}
  function mark(i){
    cur=i;rows.forEach(function(r,k){r.classList.toggle('on',k===i)});
    alt.hidden=i<0;
    if(i>=0){npT.textContent=rows[i].querySelector('.tn').textContent;npT.href='https://open.spotify.com/track/'+rows[i].getAttribute('data-t');np.classList.add('show');icon(true)}
    else{np.classList.remove('show')}
  }
  window.onSpotifyIframeApiReady=function(api){
    var el=document.getElementById('spEmbed');if(!el)return;
    api.createController(el,{uri:ALBUM,width:'100%',height:352,theme:0},function(c){
      ctl=c;
      c.addListener('playback_update',function(e){
        var d=e.data;if(!d||cur<0)return;
        icon(d.isPaused);
        if(!d.isPaused){want=false}
        else if(want&&!d.isBuffering&&tries<4){tries++;c.play()}
        if(!d.isPaused&&d.duration>0&&d.position>=d.duration-600&&adv!==cur){adv=cur;step(1)}
      });
      c.addListener('ready',function(){if(want)c.play()});
      if(pending!==null){var p=pending;pending=null;play(p)}
    });
  };
  var sc=document.createElement('script');sc.src='https://open.spotify.com/embed/iframe-api/v1';sc.async=true;document.head.appendChild(sc);
  function play(i){
    if(!ctl){pending=i;mark(i);if(!slow)slow=setTimeout(function(){if(!ctl&&cur>=0){npT.textContent=rows[cur].querySelector('.tn').textContent+' · open in Spotify ↗'}},8000);return}
    want=true;tries=0;adv=-1;ctl.loadUri('spotify:track:'+rows[i].getAttribute('data-t'));ctl.play();mark(i);
  }
  function step(n){
    var i=cur+n;if(i<0)i=rows.length-1;if(i>=rows.length)i=0;
    play(i);
  }
  function go(i){
    play(i);
  }
  rows.forEach(function(li,i){
    li.addEventListener('click',function(e){if(e.target.closest('.sp'))return;go(i)});
    li.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!e.target.closest('.sp')){e.preventDefault();go(i)}});
  });
  document.getElementById('npClose').addEventListener('click',function(){want=false;pending=null;if(ctl){ctl.pause();ctl.loadUri(ALBUM)}mark(-1)});
  document.getElementById('npNext').addEventListener('click',function(){step(1)});
  document.getElementById('npPrev').addEventListener('click',function(){step(-1)});
  document.getElementById('npPlay').addEventListener('click',function(){want=false;if(ctl)ctl.togglePlay()});
  document.getElementById('spAll').addEventListener('click',function(){want=false;if(ctl){ctl.pause();ctl.loadUri(ALBUM)}mark(-1)});
  var pl=document.getElementById('listen');
  if(pl&&'IntersectionObserver' in window){new IntersectionObserver(function(en){np.style.display=en[0].isIntersecting?'none':''},{threshold:.5}).observe(pl)}
})();
