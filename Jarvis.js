const PAGE = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#06101e">
<link rel="manifest" href="/manifest.webmanifest">
<title>J.A.R.V.I.S.</title>
<style>
*{box-sizing:border-box}
body{
margin:0;background:#050d19;color:#d8f4ff;
font-family:Arial,sans-serif;min-height:100vh;
background-image:radial-gradient(ellipse at 50% 35%,#102d4a 0%,#050d19 65%);
}
header{text-align:center;padding:25px 10px 5px}
h1{font-size:30px;letter-spacing:9px;color:#59d9ff;
text-shadow:0 0 18px #009dff}
#status{font-size:11px;letter-spacing:3px;color:#00edc0}
main{max-width:520px;margin:auto;padding:12px 20px}
.reactor{
width:230px;height:230px;margin:20px auto;
border-radius:50%;position:relative;display:grid;place-items:center;
border:2px solid #28baff;
box-shadow:0 0 20px #007bbd, inset 0 0 28px #0877aa;
animation:pulse 3s infinite;
}
.reactor:before,.reactor:after{
content:"";position:absolute;border-radius:50%;
border:1px dashed #36caff;inset:13px;
animation:spin 18s linear infinite;
}
.reactor:after{inset:29px;animation-direction:reverse}
.core{
width:90px;height:90px;border-radius:50%;
background:radial-gradient(circle,#eaffff,#36caff 35%,#0069a8 75%);
box-shadow:0 0 35px #31c9ff;
}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{50%{box-shadow:0 0 42px #00bfff,inset 0 0 40px #0877aa}}
#state{text-align:center;color:#69dfff;font-size:13px}
.panel{
border:1px solid #17628b;background:#071a2b;
border-radius:14px;padding:15px;margin:13px 0;
box-shadow:0 0 15px #001e35;
}
#chat{height:190px;overflow:auto;font-size:14px;line-height:1.5}
.msg{padding:8px;border-bottom:1px solid #17344b;white-space:pre-wrap}
.user{color:#75dcff}.bot{color:#b6ffe7}
textarea{
width:100%;background:#07111e;color:white;
border:1px solid #267ba3;border-radius:10px;
padding:12px;font-size:15px;resize:vertical;min-height:65px
}
button,select{
border:1px solid #258bb7;background:#0a2b43;
color:#c9f4ff;border-radius:9px;padding:12px;
font-size:13px;font-weight:bold
}
button:active{background:#14577d}
.controls{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.controls button{width:100%}
.primary{background:#07567a}
.small{font-size:11px;color:#80a9bf}
input[type=file]{display:none}
label{display:block;text-align:center;cursor:pointer}
footer{text-align:center;padding:20px;color:#507c96;font-size:10px}
select{width:100%;margin:8px 0}
</style>
</head>
<body>
<header>
<h1>J.A.R.V.I.S.</h1>
<div id="status">PERSONAL AI SYSTEM</div>
</header>
<main>
<div class="reactor" id="reactor"><div class="core"></div></div>
<div id="state">SYSTEM STANDBY</div>

<div class="panel">
<div id="chat">
<div class="msg bot">JARVIS: Good evening, sir. All systems ready. How may I assist?</div>
</div>
</div>

<div class="panel">
<textarea id="message" placeholder="Speak or type a command..."></textarea>
<div class="controls" style="margin-top:10px">
<button class="primary" id="send">SEND</button>
<button id="mic">🎙 SPEAK</button>
<button id="wake">ENABLE WAKE WORD</button>
<button id="stop">STOP VOICE</button>
<label class="panel">
📷 CAMERA / IMAGE
<input id="camera" type="file" accept="image/*" capture="environment">
</label>
<button id="clear">CLEAR MEMORY</button>
</div>
<div class="small" id="cameraStatus">Image analysis is optional.</div>
</div>

<div class="panel">
<b>VOICE CONFIGURATION</b>
<select id="voice"></select>
<p class="small">Lower pitch and slower speech for a cinematic voice. Actual voice depends on your Samsung speech engine.</p>
<div class="controls">
<button id="test">TEST VOICE</button>
<button id="install" hidden>INSTALL JARVIS</button>
</div>
</div>

<div class="panel">
<b>QUICK COMMANDS</b>
<div class="controls" style="margin-top:12px">
<button data-command="What time is it?">TIME</button>
<button data-command="Give me today's date">DATE</button>
<button data-command="Tell me a joke">JOKE</button>
<button data-command="Tell me about space">SPACE</button>
<button data-command="Open YouTube">YOUTUBE</button>
<button data-command="Open WhatsApp Web">WHATSAPP</button>
</div>
</div>
<footer>JARVIS 3.0 · ONLINE AI · PRIVACY CONTROLLED</footer>
</main>
<script>
const $` = id => document.getElementById(id);
const KEY = "jarvis_history_v3";
let history = JSON.parse(localStorage.getItem(KEY) || "[]");
let imageData = null;
let wakeEnabled = false;
let recognition = null;
let deferredInstall = null;
let busy = false;

const add = (who,text) => {
const node=document.createElement("div");
node.className="msg "+(who==="YOU"?"user":"bot");
node.textContent=who+": "+text;
$("chat").appendChild(node); $("chat").scrollTop=`$("chat").scrollHeight;
};

function setState(text){
("status").textContent=text;
}

function save(){
localStorage.setItem(KEY,JSON.stringify(history.slice(-30)));
}

function voices(){
const list=speechSynthesis.getVoices();
latex
("voice").innerHTML=""; list.forEach((v,i)=&gt;{ const opt=document.createElement("option"); opt.value=String(i); opt.textContent=v.name+" ("+v.lang+")"; 

("voice").appendChild(opt);
});
const preferred=list.findIndex(v=>
/male|david|daniel|george|james|uk english/i.test(v.name)
);
if(preferred>=0)$`("voice").value=String(preferred);
}
speechSynthesis.onvoiceschanged=voices;
voices();

function speak(text){
speechSynthesis.cancel();
const u=new SpeechSynthesisUtterance(text);
const selected=speechSynthesis.getVoices()[
Number(`$("voice").value)
 ];
if(selected)u.voice=selected;
u.pitch=0.76;
u.rate=0.88;
u.volume=1;
u.onstart=()=>setState("JARVIS SPEAKING");
u.onend=()=>setState("SYSTEM ONLINE");
speechSynthesis.speak(u);
}

function localCommand(text){
const t=text.toLowerCase().trim();
if(t.includes("what time")){
speak("The time is "+new Date().toLocaleTimeString()+", sir.");
return true;
}
if(t.includes("what date")||t.includes("today's date")){
speak("Today is "+new Date().toLocaleDateString()+".");
return true;
}
if(t==="open youtube"||t==="open youtube app"){
window.open("https://www.youtube.com/","_blank");
speak("Opening YouTube.");
return true;
}
if(t==="open whatsapp web"){
window.open("https://web.whatsapp.com/","_blank");
speak("Opening WhatsApp Web.");
return true;
}
return false;
}

async function ask(text){
if(busy||(!text.trim()&&!imageData))return;
if(localCommand(text)&&!imageData){
add("YOU",text);
return;
}

busy=true;
$`("send").disabled=true;
add("YOU",text||"Please analyze this image.");
setState("ANALYZING REQUEST");

history.push({role:"user",text:text||"Analyze this image."});
const prior=history.slice(-12);
const image=imageData;
imageData=null;
`$("cameraStatus").textContent="";

try{
const pin=localStorage.getItem("jarvis_pin") ||
prompt("Enter your private JARVIS PIN:");
if(!pin)throw new Error("PIN required");
localStorage.setItem("jarvis_pin",pin);

const response=await fetch("/api/chat",{
method:"POST",
headers:{
"Content-Type":"application/json",
"X-JARVIS-PIN":pin
},
body:JSON.stringify({
history:prior,
image:image
})
});

const data=await response.json();
if(!response.ok)throw new Error(data.error||"Request failed");

history.push({role:"assistant",text:data.reply});
save();
add("JARVIS",data.reply);
speak(data.reply);

}catch(e){
add("SYSTEM",e.message);
setState("SYSTEM ERROR");
}finally{
busy=false;
$`("send").disabled=false;
}
}

$("send").onclick=()=&gt;{ const text=$("message").value.trim();
`$("message").value="";
ask(text);
};

latex
("message").addEventListener("keydown",e=&gt;{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); 

("send").click();
}
});

$`("stop").onclick=()=>{
speechSynthesis.cancel();
setState("VOICE STOPPED");
};

`$("test").onclick=()=>speak(
"Good evening, sir. JARVIS systems are fully operational."
);

latex
("clear").onclick=()=&gt;{ if(confirm("Delete all saved JARVIS conversation history?")){ history=[]; save(); 

("chat").innerHTML="";
add("JARVIS","Memory cleared.");
}
};

document.querySelectorAll("[data-command]").forEach(button=>{
button.onclick=()=>ask(button.dataset.command);
});

latex
("camera").onchange=()=&gt;{ const file=

("camera").files[0];
if(!file)return;
if(file.size>510241024){
alert("Choose an image smaller than 5 MB.");
return;
}
const reader=new FileReader();
reader.onload=()=>{
imageData=reader.result;
$`("cameraStatus").textContent="Image ready. Type a question and press SEND.";
};
reader.readAsDataURL(file);
};

const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;

function createRecognition(){
if(!Speech){
alert("Speech recognition is not available in this browser.");
return null;
}
const r=new Speech();
r.lang="en-IN";
r.continuous=true;
r.interimResults=false;
r.onresult=e=>{
for(let i=e.resultIndex;i<e.results.length;i++){
if(!e.results[i].isFinal)continue;
const words=e.results[i][0].transcript.trim();
if(wakeEnabled){
const lower=words.toLowerCase();
const index=lower.indexOf("hey jarvis");
if(index>=0){
const command=words.substring(index+10).trim();
if(command)ask(command);
else speak("Yes, sir. I am listening.");
}
}else{
ask(words);
}
}
};
r.onerror=e=>{
setState("VOICE ERROR: "+e.error);
};
r.onend=()=>{
if(wakeEnabled&&!document.hidden){
setTimeout(()=>{
if(wakeEnabled&&!document.hidden){
try{r.start()}catch(e){}
}
},900);
}else if(!wakeEnabled){
setState("SYSTEM ONLINE");
}
};
return r;
}

`$("mic").onclick=()=>{
wakeEnabled=false;
if(recognition)recognition.stop();
recognition=createRecognition();
if(recognition){
recognition.continuous=false;
recognition.start();
setState("LISTENING");
}
};

latex
("wake").onclick=()=&gt;{ if(wakeEnabled){ wakeEnabled=false; if(recognition)recognition.stop(); 

("wake").textContent="ENABLE WAKE WORD";
setState("WAKE WORD DISABLED");
return;
}
wakeEnabled=true;
recognition=createRecognition();
if(!recognition){wakeEnabled=false;return}
$`("wake").textContent="DISABLE WAKE WORD";
try{
recognition.start();
setState("LISTENING FOR HEY JARVIS");
}catch(e){
wakeEnabled=false;
alert("Please tap again to enable microphone access.");
}
};

document.addEventListener("visibilitychange",()=>{
if(document.hidden&&wakeEnabled){
if(recognition)recognition.stop();
setState("WAKE WORD PAUSED");
}
});

window.addEventListener("beforeinstallprompt",e=>{
e.preventDefault();
deferredInstall=e;
$("install").hidden=false; }); $("install").onclick=async()=>{
if(!deferredInstall)return;
deferredInstall.prompt();
await deferredInstall.userChoice;
deferredInstall=null;
`$("install").hidden=true;
};

if("serviceWorker" in navigator){
navigator.serviceWorker.register("/sw.js").catch(()=>{});
}

history.slice(-10).forEach(m=>{
add(m.role==="user"?"YOU":"JARVIS",m.text);
});
</script>
</body>
</html>`;

const MANIFEST = {
name: "JARVIS AI Assistant",
short_name: "JARVIS",
start_url: "/",
display: "standalone",
background_color: "#050d19",
theme_color: "#06101e"
};

const SW = const CACHE = "jarvis-shell-v1"; self.addEventListener("install", event =&gt; { event.waitUntil(caches.open(CACHE).then(c =&gt; c.addAll(["/"]))); self.skipWaiting(); }); self.addEventListener("activate", event =&gt; { event.waitUntil(self.clients.claim()); }); self.addEventListener("fetch", event =&gt; { if (event.request.method !== "GET") return; const url = new URL(event.request.url); if (url.origin !== self.location.origin) return; if (url.pathname === "/api/chat") return; event.respondWith( fetch(event.request).catch(() =&gt; caches.match(event.request)) ); });;

export default {
async fetch(request, env) {
const url = new URL(request.url);

if (request.method === "GET" && url.pathname === "/") {
return new Response(PAGE, {
headers: { "Content-Type": "text/html;charset=UTF-8" }
});
}

if (request.method === "GET" &&
url.pathname === "/manifest.webmanifest") {
return Response.json(MANIFEST, {
headers: { "Content-Type": "application/manifest+json" }
});
}

if (request.method === "GET" && url.pathname === "/sw.js") {
return new Response(SW, {
headers: {
"Content-Type": "application/javascript",
"Service-Worker-Allowed": "/"
}
});
}

if (request.method !== "POST" || url.pathname !== "/api/chat") {
return new Response("Not found", { status: 404 });
}

if (!env.OPENAI_API_KEY || !env.JARVIS_PIN) {
return Response.json(
{ error: "JARVIS server secrets are not configured." },
{ status: 503 }
);
}

const origin = request.headers.get("Origin");
if (origin && origin !== url.origin) {
return Response.json({ error: "Invalid origin." }, { status: 403 });
}

if (request.headers.get("X-JARVIS-PIN") !== env.JARVIS_PIN) {
return Response.json({ error: "Incorrect JARVIS PIN." }, { status: 401 });
}

try {
const body = await request.json();

if (!Array.isArray(body.history) || body.history.length > 30) {
return Response.json({ error: "Invalid conversation." }, { status: 400 });
}

const conversation = body.history.map(item => {
const role = item.role === "assistant" ? "JARVIS" : "USER";
return role + ": " + String(item.text || "").slice(0, 4000);
}).join("\n\n");

const content = [{
type: "input_text",
text: conversation || "Please introduce yourself."
}];

if (body.image) {
if (typeof body.image !== "string" ||
!/^data:image/(jpeg|png|webp);base64,/.test(body.image) ||
body.image.length > 7_000_000) {
return Response.json({ error: "Invalid or oversized image." }, { status: 400 });
}

content.push({
type: "input_image",
image_url: body.image
});
}

const ai = await fetch("https://api.openai.com/v1/responses", {
method: "POST",
headers: {
"Authorization": "Bearer " + env.OPENAI_API_KEY,
"Content-Type": "application/json"
},
body: JSON.stringify({
model: "gpt-6-astra",
instructions:
"You are JARVIS, a refined, intelligent, calm personal assistant. " +
"Speak naturally and concisely. Address the user respectfully. " +
"Never claim to control the phone or perform an action unless " +
"the app actually confirms it. Ask before sensitive actions. " +
"When given an image, describe only what you can observe.",
tools: [{ type: "web_search" }],
input: [{ role: "user", content }]
})
});

const result = await ai.json();

if (!ai.ok) {
return Response.json({
error: result.error?.message || "AI service error."
}, { status: ai.status });
}

const reply = (result.output || [])
.filter(x => x.type === "message")
.flatMap(x => x.content || [])
.filter(x => x.type === "output_text")
.map(x => x.text)
.join("\n");

return Response.json({
reply: reply || "I am unable to formulate a response."
});

} catch (error) {
return Response.json(
{ error: "JARVIS encountered a server error." },
{ status: 500 }
);
}
}
};