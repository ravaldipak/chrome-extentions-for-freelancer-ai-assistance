import{
  l as S,
  v,
  cH as A,
  cI as I,
  aw as $,
  cJ as D,
  cK as M,
  cL as P
}
from"./GeneralFunctions.js";
function U(t){
  const e=[],
  n=t.childNodes;
  return n&&n.length>0?(n.forEach(r=>{
    if(r.nodeType===Node.ELEMENT_NODE){
      const a=r;if(a.tagName!=="SCRIPT"&&a.tagName!=="STYLE"){
        const i=a.textContent?.trim()||"";i&&e.push(i)
      }
    }
    else if(r.nodeType===Node.TEXT_NODE){
      const a=r.textContent?.trim()||"";a&&e.push(a)
    }
  }),e.reduce((r,a)=>r.length>a.length?r:a,"")):t.textContent?.trim()||""
}
function k(t,e=6e4){
  return new Promise(n=>{
    let r;const a=new MutationObserver((o,d)=>{
      const s=document.querySelector(t);s&&(d.disconnect(),clearTimeout(r),n(s))
    });a.observe(document.body,{
      childList:!0,subtree:!0
    });const i=document.querySelector(t);i?(a.disconnect(),n(i)):r=setTimeout(()=>{
      a.disconnect(),n(null)
    },e)
  })
}
function K(t){
  const e=atob(t),
  n=e.length,
  r=new Uint8Array(n);
  for(let a=0;a<n;a++)r[a]=e.charCodeAt(a);
  return r
}
async function g(t,e){
  const n=new TextEncoder().encode(e),
  r=await window.crypto.subtle.importKey("raw",t,{
    name:"AES-GCM"
  },!1,["encrypt"]),
  a=crypto.getRandomValues(new Uint8Array(12)),
  i=await window.crypto.subtle.encrypt({
    name:"AES-GCM",iv:a
  },r,n);
  return{
    iv:Array.from(a),
    data:Array.from(new Uint8Array(i))
  }
}
async function h(t,e,n){
  const r=await window.crypto.subtle.importKey("raw",t,{
    name:"AES-GCM"
  },!1,["decrypt"]),
  a=await window.crypto.subtle.decrypt({
    name:"AES-GCM",iv:new Uint8Array(n)
  },r,new Uint8Array(e));
  return new TextDecoder().decode(a)
}
async function x(t,e,n,r,a="local"){
  const i=await g(t,r);
  return new Promise(o=>{
    window.parent.postMessage({
      tabID:e,type:"setStorage",key:n,value:i,storage:a
    },"*"),window.addEventListener("message",function d(s){
      s.origin===window.location.origin&&s.data&&s.data.tabID&&s.data.tabID===e&&s.data.type==="storageConfirmation"&&s.data.key===n&&(o(s.data.status),window.removeEventListener("message",d))
    })
  })
}
const C=async(t,e,n,r,a,i,o,d="local")=>new Promise(async s=>{
  r(!0);const u=await(async function(w,_,m,l="local"){
    return new Promise(c=>{
      window.parent.postMessage({
        tabID:_,type:"getStorage",key:m,storage:l
      },"*"),window.addEventListener("message",function f(y){
        y.origin===window.location.origin&&y.data&&y.data.tabID&&y.data.tabID===_&&y.data.type==="storageResponse"&&y.data.key===m&&(y.data.status==="ok"?h(w,new Uint8Array(y.data.data.data),new Uint8Array(y.data.data.iv)).then(E=>{
          c(E)
        }).catch(E=>{
          c(null)
        }):c(null),window.removeEventListener("message",f))
      })
    })
  })(i,o,t,d);if(u){
    const w=JSON.parse(u);S(w,e)&&((p=w)!==null&&typeof p=="object"&&!Array.isArray(p)||w===e)||n(w),a(!0),s(!0)
  }
  else s(!1);var p;r(!1)
});
async function N(t,e,n=""){
  return e.preventDefault(),
  new Promise(r=>{
    window.parent.postMessage({
      tabID:t,type:"navigateOptions",pageHash:n
    },"*"),window.addEventListener("message",function(a){
      a.origin===window.location.origin&&a.data&&a.data.tabID&&a.data.tabID===t&&a.data.type==="navigateResponse"&&(a.data.status,r(null))
    })
  })
}
const R=4;
async function L(t,e,n){
  const r=await g(t,JSON.stringify(n));
  return new Promise(a=>{
    window.parent.postMessage({
      tabID:e,type:"generateText",data:r
    },"*"),window.addEventListener("message",function i(o){
      o.origin===window.location.origin&&o.data&&o.data.tabID&&o.data.tabID===e&&o.data.type==="generateTextResponse"&&(h(t,new Uint8Array(o.data.data.data),new Uint8Array(o.data.data.iv)).then(d=>{
        a({
          hasErr:o.data.status!=="ok",data:$.sanitize(d)
        })
      }).catch(d=>{
        a(null)
      }),window.removeEventListener("message",i))
    })
  })
}
const j=async(t,e,n,r,a,i,o)=>{
  a(!0),
  i({
    hasErr:!1,errMsg:""
  });
  try{
    const d=await(async function(s,u,p){
      const w=await g(s,JSON.stringify(p));return new Promise(_=>{
        window.parent.postMessage({
          tabID:u,type:"getFreelancerDATA",data:w
        },"*"),window.addEventListener("message",function m(l){
          l.origin===window.location.origin&&l.data&&l.data.tabID&&l.data.tabID===u&&l.data.type==="getFreelancerDATAResponse"&&(h(s,new Uint8Array(l.data.data.data),new Uint8Array(l.data.data.iv)).then(c=>{
            _({
              hasErr:l.data.status!=="ok",data:c
            })
          }).catch(c=>{
            _(null)
          }),window.removeEventListener("message",m))
        })
      })
    })(t,e,{
      freelancerAPI:n,url:r
    });
    return d.hasErr?(i({
      hasErr:!0,errMsg:d.data
    }),!1):(o(JSON.parse(d.data).result),!0)
  }
  catch(d){
    let s="An unexpected error occurred.";
    return d instanceof Error&&(s=d.message),
    i({
      hasErr:!0,errMsg:s
    }),
    !1
  }
  finally{
    a(!1)
  }
},
O=async(t,e,n,r,a,i,o,d)=>{
  i(!0),
  o({
    hasErr:!1,errMsg:""
  });
  try{
    const s=await(async function(u,p,w){
      const _=await g(u,JSON.stringify(w));return new Promise(m=>{
        window.parent.postMessage({
          tabID:p,type:"postFreelancerDATA",data:_
        },"*"),window.addEventListener("message",function l(c){
          c.origin===window.location.origin&&c.data&&c.data.tabID&&c.data.tabID===p&&c.data.type==="postFreelancerDATAResponse"&&(h(u,new Uint8Array(c.data.data.data),new Uint8Array(c.data.data.iv)).then(f=>{
            m({
              hasErr:c.data.status!=="ok",data:$.sanitize(f)
            })
          }).catch(f=>{
            m(null)
          }),window.removeEventListener("message",l))
        })
      })
    })(t,e,{
      freelancerAPI:n,url:r,dataPost:a
    });
    return s.hasErr?(o({
      hasErr:!0,errMsg:s.data
    }),!1):(d(JSON.parse(s.data).result),!0)
  }
  catch(s){
    let u="An unexpected error occurred.";
    return s instanceof Error&&(u=s.message),
    o({
      hasErr:!0,errMsg:u
    }),
    !1
  }
  finally{
    i(!1)
  }
},
J=t=>{
  const e=new URLSearchParams;
  return e.append("compact","true"),
  e.append("full_description","true"),
  e.append("job_details","true"),
  e.append("upgrade_details","true"),
  e.append("attachment_details","true"),
  e.append("file_details","true"),
  e.append("qualification_details","true"),
  e.append("selected_bids","true"),
  e.append("hireme_details","true"),
  e.append("user_details","true"),
  e.append("invited_freelancer_details","true"),
  e.append("location_details","true"),
  e.append("nda_signature_details","true"),
  e.append("review_availability_details","true"),
  e.append("drive_file_details","true"),
  e.append("nda_details","true"),
  e.append("local_details","true"),
  e.append("user_display_info","true"),
  e.append("service_offering_details","true"),
  e.append("owner_info","true"),
  e.append("projects[]",t?.toString()),
  `${A
  }?${e.toString()
  }`
},
q=(t,e="")=>{
  const n=new URLSearchParams;
  return n.append("compact","true"),
  n.append("status","all"),
  n.append("role",t),
  e.trim()!==""&&n.append("query",e.trim()),
  `${D
  }?${n.toString()
  }`
},
F=(t,e,n,r)=>{
  const a=new URLSearchParams;
  return a.append("message",e),
  `${P
  }${t.toString()
  }/messages/?${a.toString()
  }`
};
function G(t){
  const e=`${v
  }/projects/`.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),
  n=new RegExp(`${e
  }(.*?)(/details|/proposals)`),
  r=t.match(n);
  return r?r[1]:null
}
const z=t=>{
  const e=new URLSearchParams;
  return e.append("compact","true"),
  e.append("full_description","true"),
  e.append("job_details","true"),
  e.append("upgrade_details","true"),
  e.append("attachment_details","true"),
  e.append("file_details","true"),
  e.append("qualification_details","true"),
  e.append("selected_bids","true"),
  e.append("hireme_details","true"),
  e.append("user_details","true"),
  e.append("invited_freelancer_details","true"),
  e.append("location_details","true"),
  e.append("nda_signature_details","true"),
  e.append("review_availability_details","true"),
  e.append("drive_file_details","true"),
  e.append("nda_details","true"),
  e.append("local_details","true"),
  e.append("user_display_info","true"),
  e.append("service_offering_details","true"),
  e.append("owner_info","true"),
  e.append("seo_urls[]",t),
  `${A
  }?${e.toString()
  }`
},
W=t=>{
  const e=new URLSearchParams;
  return e.append("compact","true"),
  e.append("reputation","true"),
  e.append("buyer_project_fee","true"),
  e.append("award_status_possibilities","true"),
  e.append("user_details","true"),
  e.append("user_avatar","true"),
  e.append("user_country_details","true"),
  e.append("user_profile_description","true"),
  e.append("user_display_info","true"),
  e.append("user_qualification_details","true"),
  e.append("user_membership_details","true"),
  e.append("user_financial_details","true"),
  e.append("user_balance_details","true"),
  e.append("user_portfolio_details","true"),
  e.append("limited_account","true"),
  e.append("user_location_details","true"),
  e.append("user_preferred_details","true"),
  e.append("sanction_details","true"),
  e.append("corporate_users","true"),
  e.append("user_badge_details","true"),
  e.append("user_responsiveness","true"),
  e.append("user_status","true"),
  e.append("user_reputation","true"),
  e.append("user_reputation_extra","true"),
  e.append("user_recommendations","true"),
  e.append("limit","2000"),
  e.append("offset","0"),
  e.append("projects[]",t.toString()),
  `${M
  }?${e.toString()
  }`
},
H=t=>{
  const e=new URLSearchParams;
  return e.append("compact","true"),
  e.append("country_details","true"),
  e.append("display_info","true"),
  e.append("qualification_details","true"),
  e.append("financial_details","true"),
  e.append("location_details","true"),
  e.append("status","true"),
  e.append("reputation","true"),
  e.append("employer_reputation","true"),
  e.append("reputation_extra","true"),
  e.append("employer_reputation_extra","true"),
  e.append("deposit_methods","true"),
  e.append("completed_user_relevant_job_count","true"),
  e.append("shareholder_details","true"),
  e.append("staff_details","true"),
  e.append("avatar","true"),
  `${I
  }${t
  }/?${e.toString()
  }`
},
B=async t=>new Promise(e=>{
  navigator.clipboard.writeText(t).then(()=>{
    e(!0)
  }).catch(n=>{
    e(!0)
  })
}),
V=t=>{
  const e=`${v
  }/projects/`;
  return t.startsWith(e)
},
X=t=>{
  const e=`${v
  }/projects/`;
  return t.startsWith(e)&&t.endsWith("/details")
},
Y=t=>{
  const e=t.match(/(?:Project ID:|ID:|ID \d+:?)\s*(\d+)/i);
  if(e&&e[1])return parseInt(e[1],10);
  const n=t.match(/(\d+)/);
  return n&&n[0]?parseInt(n[0],10):null
},
Q=async(t,e,n)=>new Promise(async r=>{
  const a=await L(t,e,{
    prompt:n.promptTxt,AIModel:n.AIModel
  });!a||a.hasErr?r({
    hasErr:!0,msg:a?.data?a?.data:"Unknown Error happened."
  }):r({
    hasErr:!1,msg:a.data
  })
});
let b=null;
const Z=(t,e)=>{
  t.focus();
  let n=0;
  t.value="",
  b&&clearTimeout(b),
  (function r(){
    if(n<e.length){
      const a=e[n],i=a.charCodeAt(0),o=new KeyboardEvent("keydown",{
        bubbles:!0,cancelable:!0,keyCode:i,key:a,charCode:i,shiftKey:!1,ctrlKey:!1,altKey:!1,metaKey:!1
      });t.dispatchEvent(o);const d=new KeyboardEvent("keypress",{
        bubbles:!0,cancelable:!0,keyCode:i,key:a,charCode:i,shiftKey:!1,ctrlKey:!1,altKey:!1,metaKey:!1
      });t.dispatchEvent(d);const s=new KeyboardEvent("keyup",{
        bubbles:!0,cancelable:!0,keyCode:i,key:a,charCode:i,shiftKey:!1,ctrlKey:!1,altKey:!1,metaKey:!1
      });t.dispatchEvent(s),t.value+=a,n++,b=setTimeout(r,100)
    }
  })()
},
ee=(t,e)=>{
  if(!Number.isFinite(t)||!Number.isFinite(e))return"Invalid timestamp";
  const n=e-t;
  if(n<0)return"Before Project Reposted";
  if(n<1)return"Just now";
  const r=1e3*n,
  a=Math.floor(r/1e3),
  i=Math.floor(r/6e4),
  o=Math.floor(r/36e5),
  d=Math.floor(r/864e5),
  s=Math.floor(d/30),
  u=Math.floor(s/12),
  p=[];
  return u&&p.push(`${u
  } year${u===1?"":"s"
  }`),
  s%12&&p.push(`${s%12
  } month${s%12==1?"":"s"
  }`),
  d%30&&p.push(`${d%30
  } day${d%30==1?"":"s"
  }`),
  o%24&&p.push(`${o%24
  } hour${o%24==1?"":"s"
  }`),
  i%60&&p.push(`${i%60
  } minute${i%60==1?"":"s"
  }`),
  a%60&&i<5&&p.push(`${a%60
  } second${a%60==1?"":"s"
  }`),
  p.length>2&&(p.length=2),
  p.length?p.join(", "):"Just now"
},
te=(t,e=2)=>{
  const n=Math.pow(10,e);
  return Math.round(t*n)/n
};
export{
  j as a,
  F as b,
  B as c,
  q as d,
  N as e,
  Q as f,
  L as g,
  ee as h,
  W as i,
  K as j,
  C as k,
  U as l,
  R as m,
  V as n,
  X as o,
  O as p,
  G as q,
  te as r,
  x as s,
  z as t,
  Y as u,
  Z as v,
  k as w,
  J as x,
  H as y,
  h as z
};
