chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
  if(msg.type!=='page')return;
  if(msg.action==='scrollDown')window.scrollBy({top:600,behavior:'smooth'});
  if(msg.action==='scrollUp')window.scrollBy({top:-600,behavior:'smooth'});
  if(msg.action==='click'){
    const els=[...document.querySelectorAll('a,button,[role=button],input[type=submit]')];
    const el=els.find(e=>(e.innerText||e.value||'').toLowerCase().includes((msg.text||'').toLowerCase()));
    if(el){el.click();sendResponse({ok:true,clicked:el.innerText||el.value});return true}
    sendResponse({ok:false,error:'not found'});return true;
  }
  if(msg.action==='read')sendResponse({ok:true,title:document.title,text:document.body.innerText.slice(0,800)});
  else sendResponse({ok:true});
  return true;
});
