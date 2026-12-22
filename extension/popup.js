const log=document.getElementById('log');
chrome.storage.local.get(['elkey','elvoice'],v=>{document.getElementById('key').value=v.elkey||'';document.getElementById('voice').value=v.elvoice||'21m00Tcm4TlvDq8ikWAM'});
document.getElementById('save').onclick=()=>{chrome.storage.local.set({elkey:document.getElementById('key').value.trim(),elvoice:document.getElementById('voice').value.trim()});say('Saved. ElevenLabs key stored in extension only.')};
async function speak(text){
 log.textContent=text;
 const v=await chrome.storage.local.get(['elkey','elvoice']);
 if(v.elkey){try{const r=await fetch('https://api.elevenlabs.io/v1/text-to-speech/'+(v.elvoice||'21m00Tcm4TlvDq8ikWAM'),{method:'POST',headers:{'xi-api-key':v.elkey,'Content-Type':'application/json'},body:JSON.stringify({text,model_id:'eleven_multilingual_v2'})});if(!r.ok)throw new Error(r.status);await new Audio(URL.createObjectURL(await r.blob())).play();return}catch(e){log.textContent+='\nElevenLabs failed, browser voice used.'}}
 const u=new SpeechSynthesisUtterance(text);speechSynthesis.speak(u);
}
function say(t){speak(t)}
document.getElementById('test').onclick=()=>speak('Hello Hassan, I am Jarvis. I can listen and control your browser.');
async function command(raw){
 const q=raw.toLowerCase();let reply='Done.';
 const bg=m=>chrome.runtime.sendMessage(m);
 if(q.includes('youtube')){await bg({type:'open',url:'https://www.youtube.com/results?search_query='+encodeURIComponent(q.replace(/.*youtube( and search| search)?/,'').trim()||'funny cats')});reply='Opening YouTube.'}
 else if(q.includes('playcanvas')){await bg({type:'open',url:'https://playcanvas.com/editor'});reply='Opening PlayCanvas.'}
 else if(q.includes('claude')){await bg({type:'open',url:'https://claude.ai'});reply='Opening Claude AI.'}
 else if(q.includes('github')){await bg({type:'open',url:'https://github.com'});reply='Opening GitHub.'}
 else if(q.includes('scroll down')){await bg({type:'page',action:'scrollDown'});reply='Scrolling down.'}
 else if(q.includes('scroll up')){await bg({type:'page',action:'scrollUp'});reply='Scrolling up.'}
 else if(q.startsWith('click')){const r=await bg({type:'page',action:'click',text:q.replace('click','').trim()});reply=r&&r.ok?'Clicked it.':'I could not find that button.'}
 else if(q.includes('close tab')){await bg({type:'closeTab'});reply='Closing tab.'}
 else if(q.includes('reload')||q.includes('refresh')){await bg({type:'reload'});reply='Reloading page.'}
 else if(q.includes('search')||q.includes('google')){await bg({type:'open',url:'https://www.google.com/search?q='+encodeURIComponent(q.replace(/search google for|search|google/g,'').trim())});reply='Searching Google.'}
 else if(q.startsWith('open ')){const s=q.replace('open ','').trim().replace(/\s+/g,'');await bg({type:'open',url:'https://'+s+(s.includes('.')?'':'.com')});reply='Opening '+s}
 else if(q.includes('time'))reply='It is '+new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
 else if(q.includes('hello')||q.includes('salam'))reply='Wa Alaikum Assalam Hassan, Jarvis here. What shall I do?';
 else reply='I heard: '+raw+'. Try: open YouTube, scroll down, click Play, search Google.';
 speak(reply);
}
document.getElementById('send').onclick=()=>command(document.getElementById('cmd').value);
document.getElementById('talk').onclick=()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){log.textContent='Mic needs Chrome permission.';return}
 const r=new SR();r.lang='en-US';log.textContent='Listening… speak now';r.onresult=e=>command(e.results[0][0].transcript);r.onerror=()=>log.textContent='Could not hear. Allow microphone.';r.start();
};
