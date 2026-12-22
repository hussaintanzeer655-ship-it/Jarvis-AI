// Jarvis Real Cloud Browser server — real Chromium on a server, not a fake iframe.
// Deploy free (limited hours) on Render/Railway/Fly, set PORT. Jarvis connects to this URL.
const http=require('http');let chromium;try{({chromium}=require('playwright'))}catch(e){console.error('Install: npm i playwright && npx playwright install chromium')}
let browser,page;
async function ensure(){if(!browser){browser=await chromium.launch({headless:true,args:['--no-sandbox']});page=await browser.newPage({viewport:{width:1280,height:800}})}return page}
const send=(res,code,obj)=>{res.writeHead(code,{'Content-Type':'application/json','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET,POST,OPTIONS'});res.end(JSON.stringify(obj))};
http.createServer(async(req,res)=>{if(req.method==='OPTIONS')return send(res,200,{});let body='';req.on('data',c=>body+=c);req.on('end',async()=>{try{const p=await ensure();const d=body?JSON.parse(body):{};
if(req.url==='/goto'){await p.goto(d.url.startsWith('http')?d.url:'https://'+d.url,{waitUntil:'domcontentloaded',timeout:30000})}
else if(req.url==='/search'){await p.goto('https://www.google.com/search?q='+encodeURIComponent(d.query),{waitUntil:'domcontentloaded'})}
else if(req.url==='/click'){await p.mouse.click(d.x*1280,d.y*800)}
else if(req.url==='/type'){await p.keyboard.type(d.text);if(d.enter)await p.keyboard.press('Enter')}
else if(req.url==='/scroll'){await p.mouse.wheel(0,d.dy||600)}
else if(req.url==='/back'){await p.goBack()}else if(req.url==='/reload'){await p.reload()}
const shot=await p.screenshot({type:'jpeg',quality:70});
send(res,200,{url:p.url(),title:await p.title(),screenshot:'data:image/jpeg;base64,'+shot.toString('base64')});
}catch(e){send(res,500,{error:String(e)})}})}).listen(process.env.PORT||3000,()=>console.log('Jarvis cloud browser on',process.env.PORT||3000));
