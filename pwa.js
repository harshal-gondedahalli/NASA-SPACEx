(()=>{"use strict";
const base="/NASA-SPACEx/";
const style=document.createElement("style");
style.textContent="#spaceboyInstall{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2000;border:1px solid #6be5ff;background:linear-gradient(120deg,#087eae,#5147b8);color:#fff;border-radius:999px;padding:12px 20px;font:800 14px system-ui;box-shadow:0 8px 28px #0009;display:none;max-width:calc(100vw - 28px);white-space:nowrap}#spaceboyInstall:focus-visible{outline:3px solid #ffd166;outline-offset:3px}";
document.head.appendChild(style);
const btn=document.createElement("button");btn.id="spaceboyInstall";btn.type="button";btn.textContent="⬇ Install SPACE BOYZ";btn.setAttribute("aria-label","Install SPACE BOYZ mobile app");document.body.appendChild(btn);
let promptEvent=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();promptEvent=e;btn.style.display="block";});
btn.addEventListener("click",async()=>{if(promptEvent){promptEvent.prompt();await promptEvent.userChoice;promptEvent=null;btn.style.display="none";}else{btn.textContent="Open browser menu → Add to Home screen";setTimeout(()=>{btn.textContent="⬇ Install SPACE BOYZ";},4500);}});
window.addEventListener("appinstalled",()=>{btn.style.display="none";});
if("serviceWorker" in navigator && location.protocol==="https:"){window.addEventListener("load",()=>navigator.serviceWorker.register(base+"service-worker.js",{scope:base}).catch(err=>console.warn("Offline support registration failed:",err)));}
})();