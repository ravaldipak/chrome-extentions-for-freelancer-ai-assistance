let d;
chrome.runtime.sendMessage({
  action:"getTabId"
},t=>{
  t&&t.tabId?d=t.tabId:d=1e3+Date.now()%9e3,window.parent.postMessage({
    tabID:d,type:"CONTENTSCRIPT_TAB_ID"
  },"*")
});
let w=!1;
document.addEventListener("click",()=>{
  w||m("./static/media/alert(26).mp3",.01),w=!0
}),
document.addEventListener("keydown",()=>{
  w||m("./static/media/alert(26).mp3",.01),w=!0
});
const m=(t,c=.8)=>{
  const i=new Audio(chrome.runtime.getURL(t));
  i.currentTime=0,
  i.volume=c,
  i.play().catch(e=>{
    
  })
};
let A,
b,
h,
y;
function I(t){
  return new Promise(c=>{
    new MutationObserver((i,e)=>{
      const u=document.querySelector(t);if(u){
        e.disconnect();const a=(function(o){
          const r=[];return o.childNodes.forEach(n=>{
            if(n.nodeType===Node.ELEMENT_NODE){
              const p=n;if(p.tagName!=="SCRIPT"&&p.tagName!=="STYLE"){
                const f=p.textContent?.trim()||"";f&&r.push(f)
              }
            }
            else if(n.nodeType===Node.TEXT_NODE){
              const p=n.textContent?.trim()||"";p&&r.push(p)
            }
          }),r.reduce((n,p)=>n.length>p.length?n:p,"")
        })(u);c(a)
      }
    }).observe(document.body,{
      childList:!0,subtree:!0
    })
  })
}
chrome.runtime.onMessage.addListener((t,c,i)=>{
  t.action==="checkInteraction"?i({
    interacted:w
  }):t.action==="playSound"?(m(t.audioUrl,t.volume),i({
    status:"playing"
  })):t.action==="newTabData"&&(t.data.shouldBid&&(A=t.data.shouldBid),t.data.project&&(b=t.data.project),t.data.owner&&(h=t.data.owner))
});
function D(){
  const t=document.createElement("div");
  t.setAttribute("id","encrypt_key_div");
  const c=btoa(String.fromCharCode(...y));
  t.setAttribute("data-key",c),
  t.setAttribute("data-tab-id",d.toString()),
  A&&t.setAttribute("data-should-bid",JSON.stringify(A)),
  b&&t.setAttribute("data-project-details",JSON.stringify(b)),
  h&&t.setAttribute("data-project-owner",JSON.stringify(h)),
  document.body.appendChild(t),
  window.addEventListener("message",async e=>{
    if(e.source!==window||!e.data||!e.data.tabID||e.data.tabID!==d)return;const u=e.data?.storage==="session"?chrome.storage.session:chrome.storage.local;if(e.data.type==="getStorage"){
      const{
        key:a
      }
      =e.data;u.get(a,async o=>{
        const r=o[a];if(r){
          const s=await l(r);window.parent.postMessage({
            tabID:d,type:"storageResponse",key:a,data:s,status:"ok"
          },"*")
        }
        else window.parent.postMessage({
          tabID:d,type:"storageResponse",key:a,data:null,status:"error"
        },"*")
      })
    }
    if(e.data.type==="setStorage"){
      const{
        key:a,value:o
      }
      =e.data,r=await g(o.data,o.iv);u.set({
        [a]:r
      },()=>{
        window.parent.postMessage({
          tabID:d,type:"storageConfirmation",key:a,status:"ok"
        },"*")
      })
    }
    if(e.data.type==="navigateOptions"){
      const{
        pageHash:a
      }
      =e.data;((o="")=>{
        o===""&&chrome.runtime.openOptionsPage?chrome.runtime.openOptionsPage():window.open(chrome.runtime.getURL("options.html"+(o?"#/"+o:"")))
      })(a),window.parent.postMessage({
        tabID:d,type:"navigateResponse",status:"ok"
      },"*")
    }
    if(e.data.type==="playSound"){
      const{
        soundType:a
      }
      =e.data;switch(a){
        case"startBid":m("./static/media/alert(27).mp3");break;case"stopBid":m("./static/media/alert(16).mp3");break;case"stopChatAgent":m("./static/media/alert(6).mp3");break;case"startChatAgent":m("./static/media/alert(36).mp3")
      }
      window.parent.postMessage({
        tabID:d,type:"playSoundResponse",status:"ok"
      },"*")
    }
    if(e.data.type==="generateText"){
      const{
        data:a
      }
      =e.data,o=await g(a.data,a.iv),r=JSON.parse(o),s=await chrome.runtime.sendMessage({
        action:"getAIResponse",AIModel:r.AIModel,prompt:r.prompt
      });if(s?.valid){
        const n=await l(s.data);window.parent.postMessage({
          tabID:d,type:"generateTextResponse",status:"ok",data:n
        },"*")
      }
      else{
        const n=s?.error?.errorDescription?s?.error?.errorDescription:"AI API error happened, please try again or check AI API key.",p=await l(n);window.parent.postMessage({
          tabID:d,type:"generateTextResponse",status:s?.error?.errorCode||401,data:p
        },"*")
      }
    }
    if(e.data.type==="getFreelancerDATA"){
      const{
        data:a
      }
      =e.data,o=await g(a.data,a.iv),r=JSON.parse(o),s=await chrome.runtime.sendMessage({
        action:"getFreelancerData",freelancerAPI:r.freelancerAPI,url:r.url
      });if(s?.valid){
        const n=await l(JSON.stringify(s.data));window.parent.postMessage({
          tabID:d,type:"getFreelancerDATAResponse",status:"ok",data:n
        },"*")
      }
      else{
        const n=await l(s?.error?.errorDescription);window.parent.postMessage({
          tabID:d,type:"getFreelancerDATAResponse",status:s?.error?.errorCode||500,data:n
        },"*")
      }
    }
    if(e.data.type==="postFreelancerDATA"){
      const{
        data:a
      }
      =e.data,o=await g(a.data,a.iv),r=JSON.parse(o),s=await chrome.runtime.sendMessage({
        action:"postFreelancerData",freelancerAPI:r.freelancerAPI,url:r.url,dataPost:r.data
      });if(s?.valid){
        const n=await l(JSON.stringify(s.data));window.parent.postMessage({
          tabID:d,type:"postFreelancerDATAResponse",status:"ok",data:n
        },"*")
      }
      else{
        const n=await l(s?.error?.errorDescription);window.parent.postMessage({
          tabID:d,type:"postFreelancerDATAResponse",status:s?.error?.errorCode||500,data:n
        },"*")
      }
    }
    if(e.data.type==="OPEN_SIDE_PANEL"&&await chrome.runtime.sendMessage({
      action:"OPEN_SIDE_PANEL",page:e.data.page
    }),e.data.type==="INTER_NOTIFICATION"){
      const{
        data:a
      }
      =e.data;await chrome.runtime.sendMessage({
        action:"newNotifications",notifications:a
      })
    }
    if(e.data.type==="CHAT_DATA"){
      const{
        data:a
      }
      =e.data;await chrome.runtime.sendMessage({
        action:"CHAT_DATA",data:a
      })
    }
  }),
  document.addEventListener("visibilitychange",()=>{
    if(document.visibilityState==="visible")try{
      chrome.runtime.sendMessage({
        action:"checkExtensionStatus"
      },e=>{
        e&&e.enabled||window.location.reload()
      })
    }
    catch{
      window.location.reload()
    }
  }),
  chrome.storage.onChanged.addListener((e,u)=>{
    if(u==="local")for(let a in e)l(e[a].newValue).then(o=>{
      window.parent.postMessage({
        tabID:d,type:"storageChange",key:a,data:o,storage:u
      },"*")
    })
  });
  const i=document.createElement("script");
  i.setAttribute("type","module"),
  i.setAttribute("src",chrome.runtime.getURL("./componentScript.js")),
  document.head.appendChild(i)
}
async function l(t){
  const c=new TextEncoder().encode(t),
  i=await window.crypto.subtle.importKey("raw",y,{
    name:"AES-GCM"
  },!1,["encrypt"]),
  e=crypto.getRandomValues(new Uint8Array(12)),
  u=await window.crypto.subtle.encrypt({
    name:"AES-GCM",iv:e
  },i,c);
  return{
    iv:Array.from(e),
    data:Array.from(new Uint8Array(u))
  }
}
async function g(t,c){
  const i=await window.crypto.subtle.importKey("raw",y,{
    name:"AES-GCM"
  },!1,["decrypt"]),
  e=await window.crypto.subtle.decrypt({
    name:"AES-GCM",iv:new Uint8Array(c)
  },i,new Uint8Array(t));
  return new TextDecoder().decode(e)
}
new MutationObserver((t,c)=>{
  for(const i of t)if(i.type==="childList"&&document.querySelector("app-navigation app-navigation-primary")&&y){
    I("app-user-card fl-username .Username-userId").then(e=>{
      D()
    }).catch(e=>{
      
    }),c.disconnect();break
  }
}).observe(document.documentElement,{
  childList:!0,subtree:!0
}),
y=crypto.getRandomValues(new Uint8Array(32));
