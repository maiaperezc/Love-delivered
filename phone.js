/* Phone path: a placeholder modern story (fiction). Markup is injected before the main script so the page engine sees it. */
(function(){
var sec=document.createElement("section"); sec.className="screen"; sec.id="phoneScr";
sec.innerHTML=
'<div class="wrap"><div class="pgrid">'+
 '<div class="phone" aria-label="A phone"><div class="pscreen">'+
  '<div class="pisland"></div>'+
  '<div class="phome-scr" id="phHome"><div class="pdate">Saturday 12 December</div><div class="ptime">2:14</div>'+
   '<div class="apps">'+
    '<button class="app" type="button" data-app="msg"><span class="ic" style="background:linear-gradient(160deg,#4a7bc0,#2a4f87)"><svg viewBox="0 0 24 24"><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg></span>Messages<span class="bdg" id="b-msg">3</span></button>'+
    '<button class="app" type="button" data-app="dating"><span class="ic" style="background:linear-gradient(160deg,#d27a88,#a8454f)"><svg viewBox="0 0 24 24"><path d="M12 21C5 15 3 11.5 3 8.5A4.5 4.5 0 0 1 12 6.5 4.5 4.5 0 0 1 21 8.5c0 3-2 6.5-9 12.5z"/></svg></span>Dating<span class="bdg" id="b-dating">3</span></button>'+
   '</div></div>'+
  '<div class="appview" id="phApp"><div class="apphead"><button class="pback" id="phBack" type="button">Home</button><b id="phTitle"></b><i></i></div><div class="appbody" id="phBody"></div></div>'+
  '<button class="phome-bar" id="phBar" type="button" aria-label="Home"></button>'+
 '</div></div>'+
 '<div class="go"><button class="btn" id="c7" type="button" hidden>Next</button></div>'+
'</div></div>';
var again=document.getElementById("again"); again.parentNode.insertBefore(sec,again);

window.PH_INIT=function(LD){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var home=$("#phHome"), view=$("#phApp"), body=$("#phBody"), title=$("#phTitle"), tally=$("#phTally")||{};
  var timers=[], opened={}, apps={};
  function clear(){ timers.forEach(clearTimeout); timers=[]; }
  function at(fn,ms){ timers.push(setTimeout(fn,ms)); }
  function snd(kind,n){ LD.S(function(){ if(kind==="me")LD.send(LD.bus.fx); else if(kind==="them")LD.recv(LD.bus.fx); else LD.keys(LD.bus.fx,n||2); }); }
  function mb(txt,me){ var d=document.createElement("div"); d.className="mb"+(me?" me":""); d.textContent=txt; body.appendChild(d); body.scrollTop=body.scrollHeight; snd(me?"me":"them"); }
  function mt(txt){ var d=document.createElement("div"); d.className="mt"; d.textContent=txt; body.appendChild(d); }

  apps.msg=function(){
    title.textContent="Leo"; body.innerHTML="";
    var seq=[["t","Tuesday 9:14 PM"],["a","hey"],["m","how are you doing"],["a","good, see you tonight"],["t","Friday 11:42 PM"],["m","I really enjoyed Thursday!"],["s","Seen 11:42 PM"],["y",""]], t=350;
    seq.forEach(function(l){ at(function(){
      if(l[0]==="t")mt(l[1]); else if(l[0]==="a")mb(l[1],false); else if(l[0]==="m")mb(l[1],true); else if(l[0]==="s")mt(l[1]);
      else { var d=document.createElement("div"); d.className="mb typ"; d.innerHTML="<i></i><i></i><i></i>"; body.appendChild(d); body.scrollTop=body.scrollHeight; at(function(){ d.remove(); },2600); }
    },t); t+=(l[0]==="t"?450:1150); });
  };
  apps.dating=function(){
    title.textContent="Dating";
    body.innerHTML='<div class="prof"><div class="pic">Leo, 24</div>'+
      '<div class="pr"><small>Looking for</small>Something real, but no pressure.</div>'+
      '<div class="pr"><small>Hobbies</small>Rugby and cooking pasta on the weekends.</div>'+
      '<div class="pr"><div class="chips2"><span>Matched 4 days ago</span><span>31 messages</span><span>1 date</span></div></div></div>';
  };

  function open(k){
    clear(); home.classList.add("away"); view.classList.add("on"); apps[k]();
    var b=$("#b-"+k); if(b)b.classList.add("gone");
    if(!opened[k]){ opened[k]=1; var n=Object.keys(opened).length; tally.textContent=n+" of 4 opened."; if(n===2)LD.reveal("c7"); }
  }
  function close(){ clear(); view.classList.remove("on"); home.classList.remove("away"); }
  $$(".app").forEach(function(a){ a.onclick=function(){ open(a.dataset.app); }; });
  $("#phBack").onclick=close; $("#phBar").onclick=close;

  /* two paths: box or phone */
  var boxIds=["beginnings","middle","decades","oldnew"];
  function choose(p){
    var target=LD.SCR.indexOf(document.getElementById(p==="phone"?"phoneScr":"beginnings"));
    if(p==="box"){ LD.setMode("old"); LD.S(function(){ LD.boxOpen(LD.bus.fx); }); }
    else { LD.setMode("text"); LD.S(function(){ LD.recv(LD.bus.fx); }); }
    setTimeout(function(){ LD.show(target); },30);
  }
  $("#openBox").onclick=function(){ choose("box"); };
  $("#openPhone").onclick=function(){ choose("phone"); };
};
})();
