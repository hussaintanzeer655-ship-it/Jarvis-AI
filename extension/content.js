// Jarvis extension content: scroll, click by text, type prompt + send (ChatGPT/Claude/Gemini)
chrome.runtime.onMessage.addListener((msg,sender,send)=>{
 if(msg.type!=='page')return;
 const a=msg.action,t=msg.text||'';
 if(a==='scrollDown')scrollBy({top:innerHeight*.8,behavior:'smooth'});
 else if(a==='scrollUp')scrollBy({top:-innerHeight*.8,behavior:'smooth'});
 else if(a==='click'){const el=[...document.querySelectorAll('button,a,[role=button]')].find(e=>e.innerText&&e.innerText.toLowerCase().includes(t.toLowerCase()));el&&el.click()}
 else if(a==='type'||a==='prompt'){
   const box=document.querySelector('#prompt-textarea,textarea,[contenteditable=true],input[type=text]');
   if(box){box.focus();document.execCommand('selectAll',false,null);document.execCommand('insertText',false,t);
     box.dispatchEvent(new InputEvent('input',{bubbles:true}));
     if(a==='prompt')setTimeout(()=>{const btn=document.querySelector('[data-testid=send-button],button[aria-label*="Send"],button[type=submit]');btn?btn.click():box.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))},600);
   }
 }
 send({ok:true});return true;
});
