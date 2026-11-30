/* ALTAI case · no divider lines (30 Nov): neutral one-sided hairlines and rule elements are hidden; boxes, chips, fields and coloured phase lines stay */
(function(){
  var N=['210,206,197','185,180,170','228,225,218','58,66,69','44,51,53','36,43,45','90,97,100','243,241,236','233,231,226','13,17,18','95,100,102','94,100,102'];
  function neutral(c){if(!c)return false;var m=c.match(/rgba?\(([^)]+)\)/);if(!m)return false;var p=m[1].split(',').map(function(s){return s.trim()});var a=p.length>3?parseFloat(p[3]):1;if(a<1)return true;return N.indexOf(p.slice(0,3).join(','))>=0}
  function run(){
    document.querySelectorAll('hr,.rule,.mrule').forEach(function(e){e.style.visibility='hidden'});
    document.querySelectorAll('body *').forEach(function(e){
      var s=getComputedStyle(e),l=parseFloat(s.borderLeftWidth),r=parseFloat(s.borderRightWidth),tp=parseFloat(s.borderTopWidth),bt=parseFloat(s.borderBottomWidth);
      if(tp===0&&bt===0){['Left','Right'].forEach(function(k){if(parseFloat(s['border'+k+'Width'])>0&&neutral(s['border'+k+'Color']))e.style['border'+k+'Color']='transparent'});return}
      if(l>0||r>0)return;
      ['Top','Bottom'].forEach(function(k){if(parseFloat(s['border'+k+'Width'])>0&&s['border'+k+'Style']!=='none'&&neutral(s['border'+k+'Color']))e.style['border'+k+'Color']='transparent'});
      if(/^(DIV|SPAN|I)$/.test(e.tagName)&&e.children.length===0&&!e.textContent.trim()){var h=e.getBoundingClientRect().height,w=e.getBoundingClientRect().width;if(h>0&&h<=2&&w>80&&neutral(s.backgroundColor))e.style.visibility='hidden'}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
