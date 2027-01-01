(function(){
'use strict';
var SMARTLINK='https://asiafilm.org/4/a94b6b0340372cd20a1033f086a19c17';
var $=function(id){return document.getElementById(id)};
function parseLines(t){return t.split(/\n/).map(function(s){return s.trim()}).filter(Boolean).slice(0,10)}
function buildRows(){
  var lines=parseLines($('text').value);
  if(!lines.length)lines=['Practice makes perfect'];
  var repeat=Math.max(1,Math.min(6,parseInt($('repeat').value,10)||2));
  var rows=[];
  lines.forEach(function(l){for(var i=0;i<repeat;i++)rows.push(l)});
  if($('alpha').checked){rows.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');rows.push('abcdefghijklmnopqrstuvwxyz')}
  if($('nums').checked){rows.push('1 2 3 4 5 6 7 8 9 10')}
  return rows.slice(0,16);
}
function dims(){return $('paper').value==='letter'?{w:1275,h:1650,label:'US Letter'}:{w:1240,h:1754,label:'A4'}}
function draw(){
  var c=$('sheet');if(!c)return;
  var d=dims();c.width=d.w;c.height=d.h;
  var x=c.getContext('2d');
  x.fillStyle='#ffffff';x.fillRect(0,0,d.w,d.h);
  var margin=90,top=150;
  x.fillStyle='#2b2135';x.textAlign='left';
  x.font='700 44px Georgia,serif';
  x.fillText(($('title').value||'Cursive Handwriting Practice').slice(0,48),margin,88);
  x.font='24px Verdana,sans-serif';x.fillStyle='#6f6478';
  x.fillText('Name: ______________________    Date: ______________',margin,128);
  var rows=buildRows();
  var size=parseInt($('size').value,10)||64;
  var avail=d.h-top-70;
  var rowH=Math.min(size*1.9,avail/Math.max(rows.length,1));
  var font=$('font').value;
  var style=$('style').value;
  rows.forEach(function(text,i){
    var y=top+rowH*(i+0.72);
    if($('ruled').checked){
      x.strokeStyle='#b9c9dd';x.lineWidth=2;x.setLineDash([]);
      x.beginPath();x.moveTo(margin,y);x.lineTo(d.w-margin,y);x.stroke();
      x.strokeStyle='#e3b7c4';x.setLineDash([7,7]);
      x.beginPath();x.moveTo(margin,y-rowH*0.42);x.lineTo(d.w-margin,y-rowH*0.42);x.stroke();
      x.setLineDash([]);
    }
    var fs=size;
    x.font=fs+'px "'+font+'",cursive';
    while(x.measureText(text).width>d.w-margin*2&&fs>24){fs-=4;x.font=fs+'px "'+font+'",cursive'}
    if(style==='dotted'){
      x.strokeStyle='#555';x.lineWidth=1.6;x.setLineDash([2.5,4.5]);
      x.strokeText(text,margin+6,y-6);x.setLineDash([]);
    }else if(style==='outline'){
      x.strokeStyle='#999';x.lineWidth=1.1;x.strokeText(text,margin+6,y-6);
    }else{
      x.fillStyle='#c9c9c9';x.fillText(text,margin+6,y-6);
    }
  });
  x.font='20px Verdana,sans-serif';x.fillStyle='#9a8fa8';
  x.fillText('Loop & Line — free cursive practice worksheet',margin,d.h-34);
}
var pending=null;
function loadGateAd(){var el=document.getElementById('gateAdSlot');if(!el)return;el.innerHTML='<div class="ad-label">Advertisement</div>';window.atOptions={key:'be7ffe4332e1e87ba5976d1004d75a06',format:'iframe',height:250,width:300,params:{}};var s=document.createElement('script');s.src='https://www.highperformanceformat.com/be7ffe4332e1e87ba5976d1004d75a06/invoke.js';el.appendChild(s);}
function gate(kind){
  pending=kind;loadGateAd();
  $('gate').classList.add('open');
  $('gateDownload').disabled=true;
}
function doDownload(){
  var c=$('sheet');
  if(pending==='png'){
    var a=document.createElement('a');a.download='cursive-practice-worksheet.png';
    a.href=c.toDataURL('image/png');a.click();
  }else if(pending==='pdf'){
    if(window.jspdf&&window.jspdf.jsPDF){
      var d=dims();
      var pdf=new window.jspdf.jsPDF({unit:'px',format:[d.w,d.h],orientation:'portrait'});
      pdf.addImage(c.toDataURL('image/jpeg',0.92),'JPEG',0,0,d.w,d.h);
      pdf.save('cursive-practice-worksheet.pdf');
    }else{window.print()}
  }
  $('gate').classList.remove('open');pending=null;
}
function init(){
  if(!$('sheet'))return;
  var q=new URLSearchParams(location.search).get('preset');
  if(q==='alphabet'){$('text').value='Aa Bb Cc Dd Ee Ff Gg';$('alpha').checked=true}
  if(q==='name'){$('text').value='Emma\nLiam\nSophia'}
  if(q==='sentences'){$('text').value='The quick brown fox jumps over the lazy dog.\nPractice makes perfect.'}
  ['text','title','style','font','size','repeat','paper','alpha','nums','ruled'].forEach(function(id){
    $(id).addEventListener('input',draw);$(id).addEventListener('change',draw);
  });
  $('sizeVal').textContent=$('size').value;
  $('size').addEventListener('input',function(){$('sizeVal').textContent=$('size').value});
  document.querySelectorAll('[data-preset]').forEach(function(b){
    b.addEventListener('click',function(){$('text').value=b.getAttribute('data-preset').replace(/\\n/g,'\n');draw()});
  });
  $('printBtn').addEventListener('click',function(){
    var w=window.open('','_blank');
    w.document.write('<title>Cursive Practice Worksheet</title><img src="'+$('sheet').toDataURL('image/png')+'" style="width:100%">');
    w.document.close();w.focus();setTimeout(function(){w.print()},350);
  });
  $('pdfBtn').addEventListener('click',function(){gate('pdf')});
  $('pngBtn').addEventListener('click',function(){gate('png')});
  $('gateAd').addEventListener('click',function(){
    window.open(SMARTLINK,'_blank','noopener');
    $('gateDownload').disabled=false;
  });
  $('gateDownload').addEventListener('click',doDownload);
  $('gateClose').addEventListener('click',function(){$('gate').classList.remove('open')});
  if(document.fonts&&document.fonts.load){
    Promise.all([document.fonts.load('64px Caveat'),document.fonts.load('64px "Dancing Script"'),document.fonts.load('64px "Great Vibes"')]).then(draw).catch(draw);
  }
  draw();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
if(typeof module!=='undefined')module.exports={parseLines:parseLines};
})();
