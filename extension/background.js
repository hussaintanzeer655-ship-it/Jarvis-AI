chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  (async () => {
    try {
      if (msg.type === 'open') { await chrome.tabs.create({url: msg.url}); sendResponse({ok:true}); }
      else if (msg.type === 'closeTab') { const [t]=await chrome.tabs.query({active:true,currentWindow:true}); if(t) await chrome.tabs.remove(t.id); sendResponse({ok:true}); }
      else if (msg.type === 'reload') { const [t]=await chrome.tabs.query({active:true,currentWindow:true}); if(t) await chrome.tabs.reload(t.id); sendResponse({ok:true}); }
      else if (msg.type === 'page') {
        const [t]=await chrome.tabs.query({active:true,currentWindow:true});
        const r=await chrome.tabs.sendMessage(t.id,{type:'page',action:msg.action,text:msg.text});
        sendResponse(r||{ok:true});
      } else sendResponse({ok:false});
    } catch(e){ sendResponse({ok:false,error:String(e)}); }
  })();
  return true;
});
