import{
  l as ee,
  c as Qe,
  E as dt,
  F as Ee,
  G as Le,
  e as ut,
  D as ze,
  f as Ue,
  H as Xe,
  I as he,
  A as be,
  z as Ze,
  J as xe,
  k as et,
  m as Re,
  K as tt,
  L as X,
  M as ae,
  N as Oe,
  O as gt,
  P as Ve,
  Q as ht,
  S as mt,
  T as pt,
  U as ft,
  V as yt,
  W as _t,
  X as fe,
  Y as bt,
  Z as at,
  _ as St,
  $ as wt,
  a0 as At,
  a1 as L,
  a2 as Me,
  v as re,
  a3 as Bt,
  a4 as Dt,
  a5 as Ct,
  p as Ot,
  a6 as F,
  a7 as Nt,
  a8 as Pt,
  a9 as rt,
  aa as vt,
  ab as It,
  ac as ce,
  ad as Y,
  ae as $e,
  af as oe,
  ag as Fe,
  ah as He,
  ai as qe,
  aj as Tt,
  ak as Lt,
  al as ot,
  am as Ft,
  an as Jt,
  ao as Ne,
  ap as jt,
  d as kt,
  aq as xt,
  ar as Vt,
  as as Mt,
  at as Et,
  au as Ut,
  av as Rt
}
from"./GeneralFunctions.js";
const E=chrome.runtime.id,
de="./static/img/Bloopi_on.png",
J="./static/img/Bloopi_warning.png",
Ge="./static/media/nda.mp3",
Pe="./static/media/alert(16).mp3",
it="resetDailyLimit",
st="cleanupSeen",
C=[];
let B=[];
chrome.storage.local.get("recentProjects",e=>{
  e.recentProjects?B=JSON.parse(e.recentProjects):(B=[],chrome.storage.local.set({
    recentProjects:JSON.stringify(B)
  }))
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.recentProjects&&(B=e.recentProjects.newValue?JSON.parse(e.recentProjects.newValue):[])
});
const Je=async()=>{
  const e=new Date;
  e.setHours(0,0,0,0),
  chrome.storage.local.get("autoBidDailyLimit",t=>{
    let r=t.autoBidDailyLimit?JSON.parse(t.autoBidDailyLimit):Me;const a=r.today_limit_date?new Date(r.today_limit_date):null;(!a||a<e)&&(r.today_limit_date=e,r.dailyAutoBidCount=0,chrome.storage.local.set({
      autoBidDailyLimit:JSON.stringify(r)
    },()=>{
      
    }))
  })
};
let ie="false";
chrome.storage.local.get("isFreelancer",function(e){
  e.isFreelancer&&(ie=e.isFreelancer)
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.isFreelancer&&(ie=e.isFreelancer.newValue?e.isFreelancer.newValue:"false")
}),
chrome.storage.local.get("userNeedUpdate",function(e){
  e.userNeedUpdate||chrome.storage.local.set({
    userNeedUpdate:"false"
  })
});
let De=!1;
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.userNeedUpdate&&e.userNeedUpdate.newValue==="true"&&!De&&lt()
});
let i=Qe,
nt=!1;
chrome.storage.local.get("user",function(e){
  if(e.user){
    const t=JSON.parse(e.user);ee(t,i)||(i=t),i&&(i.lastFDR!==""&&dt(i.lastFDR)&&!nt||!i.userSig&&!De)&&lt(),i&&i.userSig&&Ee(i).then(r=>{
      r||chrome.storage.local.clear(()=>{
        chrome.runtime.reload()
      })
    })
  }
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.user&&(i=e.user.newValue?JSON.parse(e.user.newValue):Qe,i&&i.userSig&&Ee(i).then(r=>{
    r||chrome.storage.local.clear(()=>{
      chrome.runtime.reload()
    })
  }))
});
const lt=async()=>{
  if(i){
    De=!0,
    i.userUpdating=!0,
    chrome.storage.local.set({
      user:JSON.stringify(i)
    });
    const e={
      username:i.username_account,
      token:i.token,
      ck:i.clientKeyID,
      cs:i.secretKeyID
    };
    await Le(E,at,e).then(async t=>{
      if(i&&t&&t.data?.meta_data?.subscription_end_date){
        i.account_name=t.data.first_name,i.account_family=t.data.last_name,i.token=t.headers.token,i.subscriptionStatus=t.data.meta_data.subscription_activated,i.subscriptionStartDate=t.data.meta_data.subscription_start_date,i.subscriptionExpireDate=t.data.meta_data.subscription_end_date,i.lastFDR=new Date().toString();const r=i.subscriptionExpireDate.toString(),a=i.clientKeyID+i.secretKeyID,o=await ut(r,a);i.userSig=o,nt=!0,i.userUpdating=!1,chrome.storage.local.set({
          user:JSON.stringify(i)
        }),chrome.storage.local.set({
          userNeedUpdate:"false"
        })
      }
    }).catch(t=>{
      i&&t.errorCode&&t.errorCode<500&&(i.token=t.headers.token,chrome.storage.local.set({
        user:JSON.stringify(i)
      }))
    }).then(()=>{
      De=!1
    })
  }
};
let p=ze,
Se=!1,
ue=!1;
chrome.storage.local.get("freelancerAPI",async e=>{
  if(e.freelancerAPI){
    const t=JSON.parse(e.freelancerAPI);if(ee(t,p)||(p=t),!p||p.key===""||Se||ue||await $t(),p.key===Ue&&(s.bid==="autoBid&OpenTab"||s.bid==="autoBidOnly")){
      const r={
        ...s,bid:"openTabAutoFill"
      };chrome.storage.local.set({
        notificationSetting:JSON.stringify(r)
      })
    }
  }
}),
chrome.storage.onChanged.addListener((e,t)=>{
  if(t==="local"&&e.freelancerAPI&&(p=e.freelancerAPI.newValue?JSON.parse(e.freelancerAPI.newValue):ze,p.key===Ue&&(s.bid==="autoBid&OpenTab"||s.bid==="autoBidOnly"))){
    const r={
      ...s,bid:"openTabAutoFill"
    };chrome.storage.local.set({
      notificationSetting:JSON.stringify(r)
    })
  }
});
const $t=async()=>{
  p&&p.key!==""&&i&&!ue&&(Se||ue||(ue=!0,await he(p,p,kt,i).then(e=>{
    Se=!0
  }).catch(e=>{
    e.errorCode&&e.errorCode>299&&e.errorCode<500&&(Se=!0)
  }).then(()=>{
    ue=!1
  })))
};
let j=be;
chrome.storage.local.get("AIModelListStorage",function(e){
  if(e.AIModelListStorage){
    const t=JSON.parse(e.AIModelListStorage);if(ee(t,j)||(j=t),j&&!ee(j,be)){
      const r=be.map(a=>{
        const o=j?.find(u=>a.id===u.id);return o?{
          ...a,key:o.key,status:o.status,errMsg:o.errMsg
        }
        :a
      });chrome.storage.local.set({
        AIModelListStorage:JSON.stringify(r)
      })
    }
  }
  else chrome.storage.local.set({
    AIModelListStorage:JSON.stringify(j)
  })
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.AIModelListStorage&&(j=e.AIModelListStorage.newValue?JSON.parse(e.AIModelListStorage.newValue):be)
});
let b=Ze,
ct=!1;
chrome.storage.local.get("aiModellocalStorage",function(e){
  if(e.aiModellocalStorage){
    const t=JSON.parse(e.aiModellocalStorage);ee(t,b)||(b=t),b&&b.key!==""&&!ct&&Ht()
  }
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.aiModellocalStorage&&(b=e.aiModellocalStorage.newValue?JSON.parse(e.aiModellocalStorage.newValue):Ze)
});
let ve=!1;
const Ht=async()=>{
  if(j&&b&&!ve){
    if(ve=!0,!b||!j)return{
      valid:!1,
      error:{
        errorCode:501,
        errorDescription:"AI Model is not setup yet."
      }
    };
    xe(b,b,j,"Write a very short story about a magic backpack. in max 10 words",e=>{
      (e.valid||e?.error?.errorCode>299&&e?.error?.errorCode<500)&&(ct=!0),ve=!1
    })
  }
};
let se=rt;
chrome.storage.local.get("queryConditions",function(e){
  e.queryConditions&&(se=JSON.parse(e.queryConditions))
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.queryConditions&&(se=e.queryConditions.newValue?JSON.parse(e.queryConditions.newValue):rt)
});
let s=Xe;
chrome.storage.local.get("notificationSetting",function(e){
  e.notificationSetting&&(s=JSON.parse(e.notificationSetting))
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.notificationSetting&&(s=e.notificationSetting.newValue?JSON.parse(e.notificationSetting.newValue):Xe)
});
let _=oe;
chrome.storage.local.get("autoBidConfig",function(e){
  e.autoBidConfig&&(_=JSON.parse(e.autoBidConfig))
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.autoBidConfig&&(_=e.autoBidConfig.newValue?JSON.parse(e.autoBidConfig.newValue):oe)
});
let Ce=ot;
chrome.storage.local.get("autoBidGeneralPriceCondition",function(e){
  e.autoBidGeneralPriceCondition&&(Ce=JSON.parse(e.autoBidGeneralPriceCondition))
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.autoBidGeneralPriceCondition&&(Ce=e.autoBidGeneralPriceCondition.newValue?JSON.parse(e.autoBidGeneralPriceCondition.newValue):ot)
});
let A=Me;
chrome.storage.local.get("autoBidDailyLimit",function(e){
  e.autoBidDailyLimit&&(A=JSON.parse(e.autoBidDailyLimit))
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.autoBidDailyLimit&&(A=e.autoBidDailyLimit.newValue?JSON.parse(e.autoBidDailyLimit.newValue):Me)
});
let N=et;
chrome.storage.local.get("autoBidHistory",function(e){
  if(e.autoBidHistory){
    const t=JSON.parse(e.autoBidHistory);ee(t,N)||(N=Re(t))
  }
  else chrome.storage.local.set({
    autoBidHistory:JSON.stringify(N)
  })
}),
chrome.storage.onChanged.addListener((e,t)=>{
  if(t==="local"&&e.autoBidHistory)if(e.autoBidHistory.newValue){
    const r=JSON.parse(e.autoBidHistory.newValue);N=Re(r)
  }
  else N=et
});
let R=tt;
chrome.storage.local.get("autoBidUserProfiles",function(e){
  e.autoBidUserProfiles&&(R=JSON.parse(e.autoBidUserProfiles))
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.autoBidUserProfiles&&(R=e.autoBidUserProfiles.newValue?JSON.parse(e.autoBidUserProfiles.newValue):tt)
});
let K=!1;
chrome.storage.local.get("isAiChatAgentActive",e=>{
  e.isAiChatAgentActive?K=JSON.parse(e.isAiChatAgentActive):chrome.storage.local.set({
    isAiChatAgentActive:JSON.stringify(K)
  })
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.isAiChatAgentActive&&(K=!!e.isAiChatAgentActive.newValue&&JSON.parse(e.isAiChatAgentActive.newValue),K||(ne?.shouldReplyOnlyOnce?me():me(new Set)))
});
let ne=X;
chrome.storage.local.get("aiChatAgent_UserConfig",function(e){
  if(e.aiChatAgent_UserConfig){
    const t=JSON.parse(e.aiChatAgent_UserConfig);ee(t,ne)||(ne=t)
  }
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.aiChatAgent_UserConfig&&(ne=e.aiChatAgent_UserConfig.newValue?JSON.parse(e.aiChatAgent_UserConfig.newValue):X)
});
const z="aiChatAgent_repliedThreads",
we=[];
let Ae=!1,
q=null,
Z=new Set;
chrome.storage.local.get(z,e=>{
  try{
    const t=e[z]?JSON.parse(e[z]):[];Array.isArray(t)?Z=new Set(t):me(new Set)
  }
  catch{
    Z=new Set,me(new Set)
  }
}),
chrome.storage.onChanged.addListener((e,t)=>{
  if(t==="local"&&e[z]){
    const r=e[z]?.newValue?JSON.parse(e[z].newValue):[];Z=Array.isArray(r)?new Set(r):new Set
  }
});
const me=async e=>{
  const t=Array.from(e||Z);
  await chrome.storage.local.set({
    [z]:JSON.stringify(t)
  })
},
Ke=e=>{
  if(q===null){
    let t=null;
    return new Promise(r=>{
      q=()=>{
        t&&clearTimeout(t),q=null,r()
      },t=setTimeout(()=>{
        q&&(q(),q=null)
      },e)
    })
  }
  return Promise.resolve()
},
qt=e=>{
  we.push({
    ...e
  }),
  Ae||Kt(),
  (()=>{
    if(q){
      try{
        q()
      }
      catch{
        
      }
      q=null
    }
  })()
},
Gt=async e=>{
  try{
    if(!K)return;
    const t=ne||X,
    r=t.shouldReplyOnlyOnce===!0,
    a=t.answerAsReply===!0,
    o=t.responseDelaySeconds??0;
    if(t.blackListIds&&t.blackListIds.includes(e.from_user)||t.whiteListIds&&t.whiteListIds.length>0&&!t.whiteListIds.includes(e.from_user)||r&&Z.has(e.thread_id))return;
    o>0&&await new Promise(y=>setTimeout(y,1e3*o));
    const u=e.messageText||"",
    f=X.prePrompt,
    w=t.userPrompt?t.userPrompt.trim():X.userPrompt,
    D=X.endPrompt;
    let l=i?.freelancer_details?.public_name||i?.freelancer_details?.display_name?.trim();
    i?.freelancer_details?.corporate?.status&&i?.freelancer_details?.corporate?.status==="active"&&i?.freelancer_details?.company?.trim()!==""&&(l=i?.freelancer_details?.company?.trim());
    const m=t.FreelancerName||l||"",
    h=t.profHeadLine||i?.freelancer_details?.tagline||"",
    S=t.profDescription?.trim()||i?.freelancer_details?.profile_description?.trim()||"",
    d=qe(t.userServices),
    c=qe(t.userProducts),
    n=Tt(e.projectDetails),
    g=[`${f
    }`,`Freelancer Name: ${m
    }. Freelancer Headline: ${h
    }. Freelancer Profile Description: ${S
    } ${d||""
    } ${c||""
    }`,n?`This chat has initially started about the client project with this details: """${n
    }"""`:"",`${w
    }`,`Client message: """${u
    }"""`,`Preferred tone: ${t.chatPreferredTone==="auto"?"freelancer previous chats tone or human tone":t.chatPreferredTone
    }.`,`${D
    }`].filter(Boolean).join(`

`);
    if(!b||!b.key||b.key.trim()==="")return;
    let v,
    x=null,
    U=!1,
    O=null;
    if(await new Promise(y=>{
      je(b,g,Q=>{
        Q&&Q.valid?(U=!0,x=Q.data):(U=!1,O=Q.error||Q),y()
      })
    }),U)v=Fe(x);
    else{
      if(!t.isStaticResponseEnabled||t.staticResponseText?.trim()===""){
        if(t.isAlertEnabled){
          const y=Y(t.alertId||0);
          y&&F(y)
        }
        if(t.enableNotification){
          const y=(Date.now()/1e3).toFixed(0).toString();
          L("Failed To Respond Chat",O?.errorDescription||O?.message||"unknown","errorAIChatAgent"+y,J,!0)
        }
        return
      }
      v=t.staticResponseText
    }
    const P=a?e.message_id:void 0,
    V=a?e.client_message_id:void 0,
    I=Lt(e.thread_id,v,V,P);
    if(!K)return;
    try{
      if(await Ve(p,I.url,I.body,"application/x-www-form-urlencoded;charset=UTF-8"),Z.add(e.thread_id),me(),t.isAlertEnabled){
        const y=Y(t.alertId||0);
        y&&F(y)
      }
    }
    catch(y){
      if(t.enableNotification){
        const Q=(Date.now()/1e3).toFixed(0).toString();
        L("Failed To Respond Chat",y?.errorDescription||y?.message||"unknown","errorAIChatAgent"+Q,J,!0)
      }
    }
  }
  catch{
    
  }
},
Kt=async()=>{
  if(!Ae){
    Ae=!0;
    try{
      for(;K&&we.length>0;){
        const e=we.shift();
        e?(await Gt(e),await new Promise(t=>setTimeout(t,50))):await Ke(3e4)
      }
      we.length===0&&await Ke(3e4)
    }
    finally{
      Ae=!1
    }
  }
},
$=new Map,
G=[];
let ye=null;
const pe=new Map,
Ye=3e5;
let W=[],
M=[],
We=0;
const Yt=2e3;
async function je(e,t,r){
  const a=Date.now(),
  o=Math.max(0,Yt-(a-We));
  o>0&&await new Promise(u=>setTimeout(u,o)),
  We=Date.now(),
  xe(e,e,j,t,r,!0)
}
const Ie=(e,t)=>{
  const r=new Set(t.map(o=>o.id)),
  a=new Set(B.map(o=>o.projectId));
  return e.filter(o=>!r.has(o.id)||(a.has(o.id)||T(o.id,"filtered","Project already processed or bided (possible repost)",o,!0),!1))
};
chrome.notifications.onClicked.addListener(e=>{
  if(e.startsWith("blerpifyURL:")){
    const t=e.split("blerpifyURL:")[1];ae(t,!0)
  }
  else if(e.startsWith("blerpifyOptionsURL:")){
    const t=e.split("blerpifyOptionsURL:")[1];chrome.tabs.create({
      url:"options.html"+("#/"+t)
    })
  }
});
const te=(e,t)=>{
  const r=C.findIndex(a=>a.id===e.id);
  return r!==-1&&(C[r]={
    ...C[r],...t
  },!0)
},
Wt=async e=>new Promise(async t=>{
  const r=e?.aiBidResponse;if(!r&&e.aiStatus==="failed")return t(!0);if(!r){
    T(e.id,"waiting","Waiting for AI response",e,!0);const h=Math.floor(Date.now()/1e3);return e.nextRetryTimestamp=h+2,ke([e],!0),t(!1)
  }
  T(e.id,"processing","Starting auto-bid",e,!0);const a=Math.floor((e.budget.minimum+e.budget.maximum)/2);let o,u;switch(Ce.generalAmount){
    case"mean":o=a;break;case"min":o=e.budget.minimum;break;case"max":o=e.budget.maximum
  }
  let f=o,w=Ce.generalPeriodDays;if(_.priceConditions.length>0){
    const h=_.priceConditions.find(S=>e.currency.id===S.currency_id&&e.type===S.project_type&&e.budget.minimum>=S.minPrice&&e.budget.maximum<=S.maxPrice);if(h)switch(u=h.customAmount,w=h.periodDays,u){
      case"mean":f=a;break;case"min":f=e.budget.minimum;break;case"max":f=e.budget.maximum;break;case"custom":f=h.customAmountValue?h.customAmountValue:a
    }
  }
  let D=null;R&&R?.autoBid_selectedProfile_ID!==null&&R?.autoBid_selectedProfile_ID!==-2&&R?.profiles?.length&&(R?.autoBid_selectedProfile_ID===-1?D=Ft(e.jobs,R.profiles)?.id??null:R?.profiles.some(S=>S.id===R?.autoBid_selectedProfile_ID)&&(D=R?.autoBid_selectedProfile_ID));const l={
    project_id:e.id,bidder_id:i.freelancer_details.id,milestone_percentage:_.milestone_percentage,amount:f,period:w,description:r,showcases:[],...D&&{
      profile_id:D
    }
  },m=re+"/projects/"+e.seo_url+"/proposals";k&&await Ve(p,Jt,l).then(async h=>{
    W.length>200&&W.splice(0,150);const S={
      id:e.id
    };var d,c;d=S,c=W,W=[...c,d],T(e.id,"bidded","Successful bid",e,!0);const n={
      bid_id:e.id,date:new Date,success:!0,aiFallback:e?.aiStatus==="fallback"
    },g=_.autobid_upgrade_sealed??!1,v=_.autobid_upgrade_highlight??!1,x=_.autobid_upgrade_sponsor??!1;if(g||v||x){
      const P=h?.result?.id,V=`${jt
      }${P
      }`,I={
        
      };if(_.autobid_upgrade_sealed)try{
        await Ne(p,V,{
          action:"seal"
        }),I.sealed={
          responseCode:0,responseDescription:""
        }
      }
      catch(y){
        I.sealed={
          responseCode:y.errorCode||500,responseDescription:y.errorDescription||"Failed to apply sealed upgrade"
        }
      }
      if(_.autobid_upgrade_highlight)try{
        await Ne(p,V,{
          action:"highlight"
        }),I.highlight={
          responseCode:0,responseDescription:""
        }
      }
      catch(y){
        I.highlight={
          responseCode:y.errorCode||500,responseDescription:y.errorDescription||"Failed to apply highlight upgrade"
        }
      }
      if(_.autobid_upgrade_sponsor)try{
        await Ne(p,V,{
          action:"sponsor",sponsor_amount:.1
        }),I.sponsor={
          responseCode:0,responseDescription:""
        }
      }
      catch(y){
        I.sponsor={
          responseCode:y.errorCode||500,responseDescription:y.errorDescription||"Failed to apply sponsor upgrade"
        }
      }
      n.upgrade=I
    }
    const U=Y(s.alert_id);U&&s.bidSound&&F(U),s.showToasts&&ce(e,de),s.bid==="autoBid&OpenTab"&&ae(m,s.focusOnActiveTab,{
      shouldBid:s.bid,project:e
    });const O={
      ...N,totalAutoBids:N.totalAutoBids+1,totalSuccessAutoBids:N.totalSuccessAutoBids+1
    };O.autoBids.push(n),chrome.storage.local.set({
      autoBidHistory:JSON.stringify(O)
    })
  }).catch(h=>{
    T(e.id,"error",`Auto Bid failed: ${h.errorDescription||h.message
    }`,e,!0);const S=(Date.now()/1e3).toFixed(0).toString();L("Failed To Bid",h.errorDescription,"errorFreelancer"+S,J,!0);const d={
      bid_id:e.id,date:new Date,success:!1,aiFallback:e?.aiStatus==="fallback",error:{
        source:"Freelancer",errCode:h.errorCode,errMsg:h.errorDescription
      }
    },c={
      ...N,totalAutoBids:N.totalAutoBids+1,totalFailedAutoBids:N.totalFailedAutoBids+1
    };c.autoBids.push(d),chrome.storage.local.set({
      autoBidHistory:JSON.stringify(c)
    })
  }).finally(async()=>(A.daily_limit!==null&&(A.dailyAutoBidCount=(A?.dailyAutoBidCount||0)+1,await chrome.storage.local.set({
    autoBidDailyLimit:JSON.stringify(A)
  })),t(!0)))
});
let Be=!1,
H=null;
const Te=e=>{
  if(H===null){
    let t=null;
    return new Promise(r=>{
      H=()=>{
        t&&clearTimeout(t),H=null,r()
      },e>0&&(t=setTimeout(()=>{
        H&&(H(),H=null)
      },e))
    })
  }
  return Promise.resolve()
},
ge=()=>{
  if(H){
    try{
      H()
    }
    catch{
      
    }
    H=null
  }
},
ke=(e,t=!1)=>{
  if(!e||!e.length)return;
  const r=e.map(a=>({
    ...a
  }));
  C.push(...r),
  e.forEach(a=>{
    t||T(a.id,"processed","Queued for auto-bid",a,!1)
  }),
  Be||Qt(),
  ge()
},
Qt=async()=>{
  if(!Be){
    Be=!0;
    try{
      for(;k&&C.length>0;){
        const e=new Date;
        e.setHours(0,0,0,0);
        const t=A.today_limit_date?new Date(A.today_limit_date):null;
        if((!t||t<e)&&(A.today_limit_date=e,A.dailyAutoBidCount=0,await chrome.storage.local.set({
          autoBidDailyLimit:JSON.stringify(A)
        })),A.daily_limit!==null&&A.dailyAutoBidCount!==null&&A.dailyAutoBidCount>=A.daily_limit){
          const l=Date.now().toString();
          L("Daily Auto Bid Limit Reached","The maximum number of auto bids for today has been reached.","dailyLimitError"+l,"./static/img/Bloopi_stop.png",!0);
          const m=Y(15);
          m&&F(m),
          chrome.storage.local.set({
            startBid:!1
          });
          break
        }
        if(!k)break;
        const r=Math.floor(Date.now()/1e3),
        a=_.autobid_interbids_delay??0;
        if(A.lastAutoBidTimestamp&&a>0){
          const l=r-A.lastAutoBidTimestamp;
          if(l<a){
            const m=a-l;
            await Promise.race([Te(1e3*m)]);
            continue
          }
        }
        let o=-1,
        u=Number.POSITIVE_INFINITY;
        for(let l=0;l<C.length;l++){
          const m=(C[l].submitdate||0)+(_.autoBid_delay_seconds||0),
          h=C[l].nextRetryTimestamp||0,
          S=Math.max(m,h);
          S<=r&&(o===-1||S<u)&&(o=l,u=S)
        }
        if(o!==-1){
          const l=C.splice(o,1)[0];
          try{
            await Wt(l)
          }
          catch{
            
          }
          finally{
            A.lastAutoBidTimestamp=Math.floor(Date.now()/1e3),
            await chrome.storage.local.set({
              autoBidDailyLimit:JSON.stringify(A)
            })
          }
          continue
        }
        if(C.length===0){
          await Te(3e4);
          continue
        }
        let f=C[0].submitdate||0;
        for(let l=1;l<C.length;l++)(C[l].submitdate||0)<f&&(f=C[l].submitdate||0);
        const w=(f||0)+(_.autoBid_delay_seconds||0),
        D=Math.max(0,1e3*(w-r));
        await Te(D||1e3)
      }
    }
    finally{
      Be=!1,
      H&&(H=null)
    }
  }
},
T=async(e,t,r,a,o)=>{
  const u=B.findIndex(w=>w.projectId===e),
  f={
    projectId:e,
    timestamp:Date.now(),
    status:t,
    reason:r,
    details:a,
    seen:!(!o||u===-1)&&B[u].seen
  };
  u!==-1?B[u]=f:(B.unshift(f),B.length>20&&B.pop()),
  chrome.storage.local.set({
    recentProjects:JSON.stringify(B)
  },()=>{
    
  })
},
zt=()=>{
  ye||(ye=setTimeout(async()=>{
    const e=[...G];if(G.length=0,ye=null,!k||!e.length)return;const t=new Set(W.map(o=>o.id)),r=e.filter(o=>!t.has(o)&&!M.includes(o));if(!r.length)return;M.push(...r);const a=((o,u)=>{
      const f=[];for(let w=0;w<o.length;w+=u)f.push(o.slice(w,w+u));return f
    })(r,50);try{
      for(const o of a){
        if(!k)break;const u=new Date,f=i?.subscriptionStatus&&Ot(i.subscriptionExpireDate.toString());if(!(i&&i.clientKeyID?.trim()!==""&&b&&b.key?.trim()!==""&&i.freelancer_details&&i.username_account===i.username_api&&i.username_account===i.username_current&&f&&f>=u&&p&&p.key!==""&&p.status<300&&p.errMsg===""&&i?.freelancer_details.jobs.length>0)){
          if(k){
            chrome.storage.local.set({
              startBid:!1
            }),F(Pe);const D=Date.now().toString();L("Failed to continue bidding","There is an error, you cannot continue bidding","autobidhistory"+D,J,!0)
          }
          break
        }
        const w=Nt({
          ids:o
        });try{
          const D=await he(p,p,w,i);if(!D?.result?.projects?.length||!k){
            o.forEach(d=>{
              M=M.filter(c=>c!==d)
            });continue
          }
          let l=D.result.projects;l=l.map(d=>{
            if(d.owner_id!=null)return d;const c=pe.get(d.id);return c?(pe.delete(d.id),{
              ...d,owner_id:c.userId??null
            }):{
              ...d,owner_id:null
            }
          });const m=l.filter(d=>{
            const c=Pt(d,se,i.freelancer_details,s.bid);return!!c.meets||(T(d.id,"filtered",c.reason,d,!0),!1)
          });if(!m?.length){
            o.forEach(d=>{
              M=M.filter(c=>c!==d)
            });continue
          }
          m.forEach(d=>{
            M=M.filter(c=>c!==d.id)
          });const h=vt(se.owner_status),S=se.project_countries.length>0;if(h||S){
            const d=m.filter(c=>{
              const n=It(c,se);return!!n.meets||(T(c?.id||0,"filtered",n.reason,c,!0),!1)
            });if(d&&d.length>0&&k){
              if(s.bid==="autoBidOnly"||s.bid==="autoBid&OpenTab"){
                const c=d.filter(g=>g.upgrades.NDA===!0),n=d.filter(g=>g.upgrades.NDA!==!0);if(c.forEach(g=>{
                  s.showToasts&&ce(g,de);const v=Y(s.alert_id);v&&s.bidSound&&F(v,.2),s.bidSound&&F(Ge,1);const x=re+"/projects/"+g.seo_url+"/details";ae(x,s.focusOnActiveTab,{
                    shouldBid:s.bid,project:g
                  }),T(g.id,"tabOpened","Tab opened for NDA project",g,!0)
                }),b&&b.key!=="")Ie(n,W).forEach(g=>{
                  const v=Math.floor(Date.now()/1e3),x={
                    ...g,aiBidResponse:null,aiStatus:"pending",nextRetryTimestamp:v+2
                  };ke([x]);const U=x.id,O=$e(oe.bid_initial_instruction,_.bid_prompt,oe.bid_middle_instruction,g);je(b,O,P=>{
                    if(P.valid)te(g,{
                      aiBidResponse:Fe(P.data),aiStatus:"ready"
                    })&&ge();else if(_.useAIFallback){
                      const V=_?.aiFallbackText?He(_?.aiFallbackText,{
                        projectTitle:g.title
                      }):`I am interested in your project ${g.title
                      }. Please contact me to discuss details of your requirements and project delivery time line.`;te(g,{
                        aiBidResponse:V,aiStatus:"fallback"
                      })&&ge()
                    }
                    else{
                      te(g,{
                        aiStatus:"failed"
                      }),T(U,"error",`${P.error.errorDescription||P.message
                      }`,g,!0);const V={
                        bid_id:U,date:new Date,success:!1,aiFallback:!1,error:{
                          source:"AI",errCode:P.error.errorCode,errMsg:P.error.errorDescription
                        }
                      },I={
                        ...N,totalAutoBids:N.totalAutoBids+1,totalFailedAutoBids:N.totalFailedAutoBids+1
                      };I.autoBids.push(V),chrome.storage.local.set({
                        autoBidHistory:JSON.stringify(I)
                      });const y=(Date.now()/1e3).toFixed(0).toString();L("Failed To Bid",`${P.error.errorDescription||P.message
                      }`,"errorAI"+y,J,!0)
                    }
                  })
                });else{
                  chrome.storage.local.set({
                    startBid:!1
                  }),F(Pe);const g=Date.now().toString();L("AI bid generation failed","You cannot continue bidding. please fix AI error","autobidhistory"+g,J,!0)
                }
              }
              else if(s.bid==="openTabAutoFill"||s.bid==="OpenTabOnly"){
                const c=Y(s.alert_id);c&&s.bidSound&&F(c),Ie(d,W).forEach(n=>{
                  s.showToasts&&ce(n,de);const g=re+"/projects/"+n.seo_url+"/details";ae(g,s.focusOnActiveTab,{
                    shouldBid:s.bid,project:n
                  }),T(n.id,"tabOpened","Tab opened for manual/auto-fill",n,!0)
                })
              }
            }
          }
          else if(s.bid==="autoBidOnly"||s.bid==="autoBid&OpenTab"){
            const d=m.filter(n=>n.upgrades.NDA===!0),c=m.filter(n=>n.upgrades.NDA!==!0);if(d.forEach(n=>{
              s.showToasts&&ce(n,de);const g=Y(s.alert_id);g&&s.bidSound&&F(g,.2),s.bidSound&&F(Ge,1);const v=re+"/projects/"+n.seo_url+"/details";ae(v,s.focusOnActiveTab,{
                shouldBid:s.bid,project:n
              }),T(n.id,"tabOpened","Tab opened for NDA project",n,!0)
            }),b&&b.key!=="")c.forEach(n=>{
              const g=Math.floor(Date.now()/1e3),v={
                ...n,aiBidResponse:null,aiStatus:"pending",nextRetryTimestamp:g+2
              };ke([v]);const x=v.id,U=$e(oe.bid_initial_instruction,_.bid_prompt,oe.bid_middle_instruction,n);je(b,U,O=>{
                if(O.valid)te(n,{
                  aiBidResponse:Fe(O.data),aiStatus:"ready"
                })&&ge();else if(_.useAIFallback){
                  const P=_?.aiFallbackText?He(_?.aiFallbackText,{
                    projectTitle:n.title
                  }):`I am interested in your project ${n.title
                  }. Please contact me to discuss details of your requirements and project delivery time line.`;te(n,{
                    aiBidResponse:P,aiStatus:"fallback"
                  })&&ge()
                }
                else{
                  te(n,{
                    aiStatus:"failed"
                  }),T(x,"error",`${O.error.errorDescription||O.message
                  }`,n,!0);const P={
                    bid_id:x,date:new Date,success:!1,aiFallback:!1,error:{
                      source:"AI",errCode:O.error.errorCode,errMsg:O.error.errorDescription
                    }
                  },V={
                    ...N,totalAutoBids:N.totalAutoBids+1,totalFailedAutoBids:N.totalFailedAutoBids+1
                  };V.autoBids.push(P),chrome.storage.local.set({
                    autoBidHistory:JSON.stringify(V)
                  });const I=(Date.now()/1e3).toFixed(0).toString();L("Failed To Bid",`${O.error.errorDescription||O.message
                  }`,"errorAI"+I,J,!0)
                }
              })
            });else{
              chrome.storage.local.set({
                startBid:!1
              }),F(Pe);const n=Date.now().toString();L("AI bid generation failed","You cannot continue bidding. please fix AI error.","autobidhistory"+n,J,!0)
            }
          }
          else if(s.bid==="openTabAutoFill"||s.bid==="OpenTabOnly"){
            const d=Y(s.alert_id);d&&s.bidSound&&F(d),Ie(m,W).forEach(c=>{
              s.showToasts&&ce(c,de);const n=re+"/projects/"+c.seo_url+"/details";ae(n,s.focusOnActiveTab,{
                shouldBid:s.bid,project:c
              }),T(c.id,"tabOpened","Tab opened for manual/auto-fill",c,!0)
            })
          }
        }
        catch(D){
          o.forEach(m=>{
            M=M.filter(h=>h!==m)
          });const l=Date.now().toString();D?.errorCode!==404&&L("Freelancer connection error",D?.errorDescription,"getFreelancerError"+l,J,!0)
        }
      }
    }
    catch(o){
      r.forEach(f=>{
        M=M.filter(w=>w!==f)
      });const u=Date.now().toString();o?.errorCode!==404&&L("Freelancer connection error",o?.errorDescription,"getFreelancerError"+u,J,!0)
    }
    finally{
      ye=null
    }
  },1500))
};
chrome.alarms.onAlarm.addListener(e=>{
  if(e.name===it&&Je(),e.name===st&&$){
    const t=Date.now();for(const[r,a]of $.entries())t-a>Ye&&$.delete(r);for(const[r,a]of pe.entries())t-a.timestamp>Ye&&pe.delete(r)
  }
});
let le,
k=!1;
function _e(){
  chrome.tabs.query({
    
  },e=>{
    let t=!1;e&&e.length>0&&e.forEach(r=>{
      r.url&&r.url.includes(re)&&(t=!0)
    }),t?(ie="true",chrome.storage.local.set({
      isFreelancer:ie
    },function(){
      
    }),chrome.action.setIcon({
      path:{
        16:"./static/img/Bloopi_on_16.png",32:"./static/img/Bloopi_on_32.png",48:"./static/img/Bloopi_on_48.png",128:"./static/img/Bloopi_on_128.png"
      }
    })):(ie="false",chrome.storage.local.set({
      isFreelancer:ie
    },function(){
      
    }),chrome.storage.local.set({
      startBid:!1
    }),$.clear(),G.length=0,chrome.storage.local.set({
      isAiChatAgentActive:JSON.stringify(!1)
    }),chrome.action.setIcon({
      path:{
        16:"./static/img/Bloopi_off_16.png",32:"./static/img/Bloopi_off_32.png",48:"./static/img/Bloopi_off_48.png",128:"./static/img/Bloopi_off_128.png"
      }
    }))
  })
}
function Xt(e){
  const t=new Date;
  return new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,0,e,0,0).getTime()
}
chrome.storage.local.get("startBid",function(e){
  e.startBid!==void 0?k=e.startBid===!0||e.startBid==="true":chrome.storage.local.set({
    startBid:!1
  }),k||($.clear(),G.length=0,C.splice(0,C.length))
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.startBid&&(k=e.startBid.newValue===!0||e.startBid.newValue==="true",k||($.clear(),G.length=0,C.splice(0,C.length)))
}),
chrome.storage.local.get("sidePanelStatus",e=>{
  le=e.sidePanelStatus!==void 0?JSON.parse(e.sidePanelStatus):xt
}),
chrome.storage.onChanged.addListener((e,t)=>{
  t==="local"&&e.sidePanelStatus&&(le=JSON.parse(e.sidePanelStatus.newValue))
}),
chrome.runtime.onSuspend.addListener(()=>{
  chrome.storage.local.set({
    startBid:!1
  }),chrome.storage.local.set({
    isAiChatAgentActive:JSON.stringify(!1)
  }),$.clear(),G.length=0
}),
_e(),
chrome.tabs.onUpdated.addListener(()=>{
  _e()
}),
chrome.tabs.onCreated.addListener(()=>{
  _e()
}),
chrome.tabs.onRemoved.addListener(()=>{
  _e()
}),
chrome.runtime.onInstalled.addListener(()=>{
  Oe(),Je(),chrome.alarms.create(it,{
    when:Xt(5),periodInMinutes:1440
  }),gt(st,"ADD",2),chrome.storage.local.get("recentProjects",e=>{
    e.recentProjects?B=JSON.parse(e.recentProjects):(B=[],chrome.storage.local.set({
      recentProjects:JSON.stringify(B)
    }))
  })
}),
chrome.runtime.onStartup.addListener(()=>{
  Je(),chrome.storage.local.get("recentProjects",e=>{
    e.recentProjects?B=JSON.parse(e.recentProjects):(B=[],chrome.storage.local.set({
      recentProjects:JSON.stringify(B)
    }))
  })
}),
chrome.management.onEnabled.addListener(()=>{
  chrome.storage.local.set({
    startBid:!1
  }),chrome.storage.local.set({
    isAiChatAgentActive:JSON.stringify(!1)
  }),$.clear(),G.length=0,Oe()
}),
chrome.management.onDisabled.addListener(()=>{
  chrome.storage.local.set({
    startBid:!1
  }),chrome.storage.local.set({
    isAiChatAgentActive:JSON.stringify(!1)
  }),$.clear(),G.length=0,chrome.storage.local.set({
    recentProjects:JSON.stringify([])
  },()=>{
    B=[]
  }),Oe()
}),
chrome.runtime.onMessage.addListener((e,t,r)=>{
  if(e.action==="getTabId"){
    const a=t.tab?.id;r({
      tabId:a
    })
  }
  else if(e.action==="checkExtensionStatus")r({
    enabled:!0
  });else if(e.action==="newNotifications")k?((function(a){
    const o=Date.now(),u=a.id;$.has(u)||($.set(u,o),G.push(u),pe.set(u,{
      id:u,userId:a?.userId??null,timestamp:o
    })),zt()
  })(e.notifications.wsProjectData),r({
    valid:!0
  })):r({
    valid:!1
  });else if(e.action==="getFreelancerData")he(p,e.freelancerAPI,e.url,i).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="postFreelancerData")Ve(p,e.url,e.dataPost).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="getAIResponse")e.AIModel&&j&&xe(b,e.AIModel,j,e.prompt,r,e.updateStorage===void 0||e.updateStorage);else if(e.action==="getUserData")ht(E,e.username,Vt).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="registerEmailAccount")mt(E,e.userData,Mt).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="confirmNewUser")pt(E,e.userData,Et).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="loginUser")ft(E,e.userData,Ut).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="sendTempPassforActiveUsers")yt(E,e.userData,Rt).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="getProductsList")Le(E,_t,e.userData).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="addToCart")fe(E,bt,e.userData).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="getCustomerInfo")Le(E,at,e.userData).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="updateCustomerInfo")chrome.storage.local.set({
    userNeedUpdate:"false"
  }),chrome.storage.local.set({
    userNeedUpdate:"true"
  }),r(!0);else if(e.action==="changeExCustomerEmail")fe(E,St,e.userData).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="changeExCustomerPass")fe(E,wt,e.userData).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="updateExCustomerDetails")fe(E,At,e.userData).then(a=>({
    valid:!0,data:a
  })).catch(a=>({
    valid:!1,error:a
  })).then(a=>{
    r(a)
  });else if(e.action==="OPEN_SIDE_PANEL"&&t.tab?.id){
    const a=t.tab.id;if(chrome.sidePanel?.setOptions&&chrome.sidePanel?.open)chrome.sidePanel.setOptions({
      tabId:a,path:"sidepanel.html",enabled:!0
    },()=>{
      chrome.sidePanel.open({
        tabId:a
      }).catch(o=>{
        
      })
    }),le={
      ...le,page:e.page
    },chrome.storage.local.set({
      sidePanelStatus:JSON.stringify(le)
    }),r({
      valid:!0
    });else{
      const o=Date.now().toString();L("Side Panel Not Supported","Your Chrome version does not support the side panel feature. Please update your browser to the latest version to enable this functionality.","unSupportedSideBar"+o,J,!0),r({
        valid:!1
      })
    }
  }
  else e.action==="CHAT_DATA"&&(K?((async a=>{
    if(!K)return;const o=a?.chatData;if(!o||!i?.freelancer_details?.id||o.to_user!==i.freelancer_details.id||o.from_user===i.freelancer_details.id)return;const u=ne||X,f=(o.message?o.message:"")+(o.message_rich_text?o.message_rich_text:"")+(o.rich_message?o.rich_message:"");if(!(u.shouldReplyEmptyMessages||f&&f.trim()!==""))return;let w=null;if(o.thread?.thread?.context?.type==="project"){
      const l=Bt(o.thread?.thread?.context?.id);try{
        const m=await he(p,p,l,i);m?.result&&(w=m?.result)
      }
      catch(m){
        const h=Date.now().toString();return void L("Freelancer error",m?.errorDescription,"getFreelancerError"+h,J,!0)
      }
    }
    const D=Dt([o.thread_id]);try{
      const l=await he(p,p,D,i);if(u.shouldReplyOnlyNewThreads&&l.result.messages.some(S=>S.id!==o.id&&S.time_created<o.time_created))return;const m=Ct(l.result.messages,i.freelancer_details,l.result.users[o.from_user]),h={
        receivedAt:Date.now(),thread_id:o.thread_id,message_id:o.id,client_message_id:o.client_message_id,from_user:o.from_user,to_user:o.to_user,messageText:f,attachments:o.attachments,raw:o,seen:!1,current_thread_history:m,projectDetails:w
      };if(u.shouldReplyOnlyOnce&&Z.has(h.thread_id))return;qt(h)
    }
    catch(l){
      const m=Date.now().toString();return void L("Freelancer error",l?.errorDescription,"getFreelancerError"+m,J,!0)
    }
  })(e.data),r({
    valid:!0
  })):r({
    valid:!1
  }));return!0
});
