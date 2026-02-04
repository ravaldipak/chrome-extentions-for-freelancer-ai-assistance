import{
  L as nt,
  B as lt
}
from"./LettersFadInUp.js";
import{
  G as ot,
  j as e,
  m as R,
  R as te,
  F as ct,
  a as Ws,
  b as Ts,
  c as _e,
  d as Ae,
  e as Me,
  f as ae,
  H as dt,
  J as pt,
  h as Hs,
  K as mt,
  L as ht,
  M as ut,
  N as xt,
  O as gt,
  P as jt,
  Q as bt,
  B as Js,
  S as ma,
  U as ha,
  V as vt,
  W as Nt,
  n as ye,
  X as sa,
  Y as aa,
  I as Ma,
  g as Ea,
  Z as yt,
  _ as Ee,
  q as ta,
  $ as us,
  a0 as Ba,
  a1 as ft,
  a2 as wt,
  a3 as Ct,
  a4 as kt,
  o as Da,
  a5 as $s,
  a6 as St,
  a7 as _t,
  a8 as ts,
  a9 as Pt,
  i as It
}
from"./index.js";
import{
  r as i,
  aG as At,
  o as fe,
  x as Mt,
  u as je,
  a as Ge,
  b as re,
  p as Te,
  s as ke,
  f as Je,
  h as Y,
  c as ls,
  d as As,
  e as ds,
  g as Fe,
  w as Ms,
  i as Cs,
  t as Se,
  A as He,
  y as Fa,
  z as ks,
  B as La,
  j as Ye,
  aH as me,
  aF as Gs,
  aI as Oa,
  v as ra,
  aJ as Ie,
  aK as ia,
  q as na,
  aL as Et,
  aB as Bt,
  aM as Dt,
  E as ua,
  aN as xa,
  aO as Ft,
  a9 as xs,
  aP as Lt,
  aQ as Rs,
  aR as Wa,
  aS as Ot,
  H as gs,
  aT as ga,
  aU as Ta,
  K as rs,
  a2 as js,
  al as bs,
  af as vs,
  aV as ja,
  aW as Wt,
  aX as Tt,
  aY as Rt,
  aZ as Ns,
  a_ as Ut,
  a$ as qt,
  b0 as Vt,
  b1 as Kt,
  aw as zt,
  b2 as Ht,
  b3 as Jt,
  b4 as $t,
  b5 as Ne,
  b6 as la,
  az as Gt,
  b7 as Yt,
  b8 as Zt,
  L as ba,
  C as Xt,
  l as ys,
  D as va,
  m as Us,
  k as Na,
  R as Qt
}
from"./GeneralFunctions.js";
import{
  u as he,
  t as ue,
  F as de,
  b as Ce,
  H as Ra,
  S as Ys,
  P as Ua,
  a as qa,
  C as V,
  c as ie,
  f as er,
  g as Va,
  h as sr,
  i as ar,
  T as qs,
  L as tr,
  d as rr,
  A as Zs,
  j as ir
}
from"./StarRatingSingle.js";
import{
  C as ge,
  f as nr,
  a as lr,
  b as or,
  d as cr,
  F as ya,
  g as ws,
  c as We,
  e as Ka
}
from"./CheckBox.js";
import{
  e as dr,
  d as pr,
  j as mr,
  f as hr,
  k as ur,
  l as xr,
  m as gr,
  z as jr,
  h as br,
  n as vr,
  o as Nr,
  p as yr,
  q as fr,
  B as wr,
  a as Cr,
  r as kr,
  s as Sr,
  t as _r,
  u as Pr
}
from"./index2.js";
import{
  h as Ir
}
from"./BrowserGeneralFunctions.js";
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function os(){
  return os=Object.assign?Object.assign.bind():function(t){
    for(var a=1;a<arguments.length;a++){
      var s=arguments[a];
      for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&(t[r]=s[r])
    }
    return t
  },
  os.apply(this,arguments)
}
var De;
ot(),
(function(t){
  t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"
})(De||(De={
  
}));
const fa="popstate";
function Ar(t){
  return t===void 0&&(t={
    
  }),
  (function(a,s,r,l){
    l===void 0&&(l={
      
    });let{
      window:c=document.defaultView,v5Compat:u=!1
    }
    =l,p=c.history,d=De.Pop,g=null,m=v();m==null&&(m=0,p.replaceState(os({
      
    },p.state,{
      idx:m
    }),""));function v(){
      return(p.state||{
        idx:null
      }).idx
    }
    function y(){
      d=De.Pop;let b=v(),N=b==null?null:b-m;m=b,g&&g({
        action:d,location:h.location,delta:N
      })
    }
    function x(b,N){
      d=De.Push;let o=Vs(h.location,b,N);r&&r(o,b),m=v()+1;let j=wa(o,m),B=h.createHref(o);try{
        p.pushState(j,"",B)
      }
      catch(D){
        if(D instanceof DOMException&&D.name==="DataCloneError")throw D;c.location.assign(B)
      }
      u&&g&&g({
        action:d,location:h.location,delta:1
      })
    }
    function S(b,N){
      d=De.Replace;let o=Vs(h.location,b,N);r&&r(o,b),m=v();let j=wa(o,m),B=h.createHref(o);p.replaceState(j,"",B),u&&g&&g({
        action:d,location:h.location,delta:0
      })
    }
    function w(b){
      let N=c.location.origin!=="null"?c.location.origin:c.location.href,o=typeof b=="string"?b:Ss(b);return o=o.replace(/ $/,"%20"),le(N,"No window.location.(origin|href) available to create URL for href: "+o),new URL(o,N)
    }
    let h={
      get action(){
        return d
      },get location(){
        return a(c,p)
      },listen(b){
        if(g)throw new Error("A history only accepts one active listener");return c.addEventListener(fa,y),g=b,()=>{
          c.removeEventListener(fa,y),g=null
        }
      },createHref:b=>s(c,b),createURL:w,encodeLocation(b){
        let N=w(b);return{
          pathname:N.pathname,search:N.search,hash:N.hash
        }
      },push:x,replace:S,go:b=>p.go(b)
    };return h
  })(function(a,s){
    let{
      pathname:r="/",search:l="",hash:c=""
    }
    =Re(a.location.hash.substr(1));return r.startsWith("/")||r.startsWith(".")||(r="/"+r),Vs("",{
      pathname:r,search:l,hash:c
    },s.state&&s.state.usr||null,s.state&&s.state.key||"default")
  },function(a,s){
    let r=a.document.querySelector("base"),l="";if(r&&r.getAttribute("href")){
      let c=a.location.href,u=c.indexOf("#");l=u===-1?c:c.slice(0,u)
    }
    return l+"#"+(typeof s=="string"?s:Ss(s))
  },function(a,s){
    oa(a.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(s)+")")
  },t)
}
function le(t,a){
  if(t===!1||t==null)throw new Error(a)
}
function oa(t,a){
  if(!t)try{
    throw new Error(a)
  }
  catch{
    
  }
}
function wa(t,a){
  return{
    usr:t.state,
    key:t.key,
    idx:a
  }
}
function Vs(t,a,s,r){
  return s===void 0&&(s=null),
  os({
    pathname:typeof t=="string"?t:t.pathname,search:"",hash:""
  },typeof a=="string"?Re(a):a,{
    state:s,key:a&&a.key||r||Math.random().toString(36).substr(2,8)
  })
}
function Ss(t){
  let{
    pathname:a="/",
    search:s="",
    hash:r=""
  }
  =t;
  return s&&s!=="?"&&(a+=s.charAt(0)==="?"?s:"?"+s),
  r&&r!=="#"&&(a+=r.charAt(0)==="#"?r:"#"+r),
  a
}
function Re(t){
  let a={
    
  };
  if(t){
    let s=t.indexOf("#");
    s>=0&&(a.hash=t.substr(s),t=t.substr(0,s));
    let r=t.indexOf("?");
    r>=0&&(a.search=t.substr(r),t=t.substr(0,r)),
    t&&(a.pathname=t)
  }
  return a
}
var Ca;
function Mr(t,a,s){
  return s===void 0&&(s="/"),
  (function(r,l,c){
    let u=typeof l=="string"?Re(l):l,p=$e(u.pathname||"/",c);if(p==null)return null;let d=za(r);(function(m){
      m.sort((v,y)=>v.score!==y.score?y.score-v.score:(function(x,S){
        return x.length===S.length&&x.slice(0,-1).every((h,b)=>h===S[b])?x[x.length-1]-S[S.length-1]:0
      })(v.routesMeta.map(x=>x.childrenIndex),y.routesMeta.map(x=>x.childrenIndex)))
    })(d);let g=null;for(let m=0;g==null&&m<d.length;++m){
      let v=Rr(p);g=Tr(d[m],v)
    }
    return g
  })(t,a,s)
}
function za(t,a,s,r){
  a===void 0&&(a=[]),
  s===void 0&&(s=[]),
  r===void 0&&(r="");
  let l=(c,u,p)=>{
    let d={
      relativePath:p===void 0?c.path||"":p,
      caseSensitive:c.caseSensitive===!0,
      childrenIndex:u,
      route:c
    };
    d.relativePath.startsWith("/")&&(le(d.relativePath.startsWith(r),'Absolute route path "'+d.relativePath+'" nested under path "'+r+'" is not valid. An absolute child route path must start with the combined path of all its parent routes.'),d.relativePath=d.relativePath.slice(r.length));
    let g=Le([r,d.relativePath]),
    m=s.concat(d);
    c.children&&c.children.length>0&&(le(c.index!==!0,'Index routes must not have child routes. Please remove all child routes from route path "'+g+'".'),za(c.children,a,m,g)),
    (c.path!=null||c.index)&&a.push({
      path:g,score:Wr(g,c.index),routesMeta:m
    })
  };
  return t.forEach((c,u)=>{
    var p;if(c.path!==""&&(p=c.path)!=null&&p.includes("?"))for(let d of Ha(c.path))l(c,u,d);else l(c,u)
  }),
  a
}
function Ha(t){
  let a=t.split("/");
  if(a.length===0)return[];
  let[s,...r]=a,
  l=s.endsWith("?"),
  c=s.replace(/\?$/,"");
  if(r.length===0)return l?[c,""]:[c];
  let u=Ha(r.join("/")),
  p=[];
  return p.push(...u.map(d=>d===""?c:[c,d].join("/"))),
  l&&p.push(...u),
  p.map(d=>t.startsWith("/")&&d===""?"/":d)
}
(function(t){
  t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"
})(Ca||(Ca={
  
}));
const Er=/^:[\w-]+$/,
Br=3,
Dr=2,
Fr=1,
Lr=10,
Or=-2,
ka=t=>t==="*";
function Wr(t,a){
  let s=t.split("/"),
  r=s.length;
  return s.some(ka)&&(r+=Or),
  a&&(r+=Dr),
  s.filter(l=>!ka(l)).reduce((l,c)=>l+(Er.test(c)?Br:c===""?Fr:Lr),r)
}
function Tr(t,a,s){
  let{
    routesMeta:r
  }
  =t,
  l={
    
  },
  c="/",
  u=[];
  for(let p=0;p<r.length;++p){
    let d=r[p],
    g=p===r.length-1,
    m=c==="/"?a:a.slice(c.length)||"/",
    v=Xs({
      path:d.relativePath,caseSensitive:d.caseSensitive,end:g
    },m),
    y=d.route;
    if(!v)return null;
    Object.assign(l,v.params),
    u.push({
      params:l,pathname:Le([c,v.pathname]),pathnameBase:Ur(Le([c,v.pathnameBase])),route:y
    }),
    v.pathnameBase!=="/"&&(c=Le([c,v.pathnameBase]))
  }
  return u
}
function Xs(t,a){
  typeof t=="string"&&(t={
    path:t,caseSensitive:!1,end:!0
  });
  let[s,r]=(function(d,g,m){
    g===void 0&&(g=!1),m===void 0&&(m=!0),oa(d==="*"||!d.endsWith("*")||d.endsWith("/*"),'Route path "'+d+'" will be treated as if it were "'+d.replace(/\*$/,"/*")+'" because the `*` character must always follow a `/` in the pattern. To get rid of this warning, please change the route path to "'+d.replace(/\*$/,"/*")+'".');let v=[],y="^"+d.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(S,w,h)=>(v.push({
      paramName:w,isOptional:h!=null
    }),h?"/?([^\\/]+)?":"/([^\\/]+)"));return d.endsWith("*")?(v.push({
      paramName:"*"
    }),y+=d==="*"||d==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):m?y+="\\/*$":d!==""&&d!=="/"&&(y+="(?:(?=\\/|$))"),[new RegExp(y,g?void 0:"i"),v]
  })(t.path,t.caseSensitive,t.end),
  l=a.match(s);
  if(!l)return null;
  let c=l[0],
  u=c.replace(/(.)\/+$/,"$1"),
  p=l.slice(1);
  return{
    params:r.reduce((d,g,m)=>{
      let{
        paramName:v,isOptional:y
      }
      =g;if(v==="*"){
        let S=p[m]||"";u=c.slice(0,c.length-S.length).replace(/(.)\/+$/,"$1")
      }
      const x=p[m];return d[v]=y&&!x?void 0:(x||"").replace(/%2F/g,"/"),d
    },{
      
    }),
    pathname:c,
    pathnameBase:u,
    pattern:t
  }
}
function Rr(t){
  try{
    return t.split("/").map(a=>decodeURIComponent(a).replace(/\//g,"%2F")).join("/")
  }
  catch(a){
    return oa(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent encoding ('+a+")."),
    t
  }
}
function $e(t,a){
  if(a==="/")return t;
  if(!t.toLowerCase().startsWith(a.toLowerCase()))return null;
  let s=a.endsWith("/")?a.length-1:a.length,
  r=t.charAt(s);
  return r&&r!=="/"?null:t.slice(s)||"/"
}
function Ks(t,a,s,r){
  return"Cannot include a '"+t+"' character in a manually specified `to."+a+"` field ["+JSON.stringify(r)+"].  Please separate it out to the `to."+s+'` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.'
}
function Ja(t,a){
  let s=(function(r){
    return r.filter((l,c)=>c===0||l.route.path&&l.route.path.length>0)
  })(t);
  return a?s.map((r,l)=>l===s.length-1?r.pathname:r.pathnameBase):s.map(r=>r.pathnameBase)
}
function $a(t,a,s,r){
  let l;
  r===void 0&&(r=!1),
  typeof t=="string"?l=Re(t):(l=os({
    
  },t),le(!l.pathname||!l.pathname.includes("?"),Ks("?","pathname","search",l)),le(!l.pathname||!l.pathname.includes("#"),Ks("#","pathname","hash",l)),le(!l.search||!l.search.includes("#"),Ks("#","search","hash",l)));
  let c,
  u=t===""||l.pathname==="",
  p=u?"/":l.pathname;
  if(p==null)c=s;
  else{
    let v=a.length-1;
    if(!r&&p.startsWith("..")){
      let y=p.split("/");
      for(;y[0]==="..";)y.shift(),
      v-=1;
      l.pathname=y.join("/")
    }
    c=v>=0?a[v]:"/"
  }
  let d=(function(v,y){
    y===void 0&&(y="/");let{
      pathname:x,search:S="",hash:w=""
    }
    =typeof v=="string"?Re(v):v;return{
      pathname:x?x.startsWith("/")?x:(function(b,N){
        let o=N.replace(/\/+$/,"").split("/");return b.split("/").forEach(j=>{
          j===".."?o.length>1&&o.pop():j!=="."&&o.push(j)
        }),o.length>1?o.join("/"):"/"
      })(x,y):y,search:qr(S),hash:Vr(w)
    }
  })(l,c),
  g=p&&p!=="/"&&p.endsWith("/"),
  m=(u||p===".")&&s.endsWith("/");
  return d.pathname.endsWith("/")||!g&&!m||(d.pathname+="/"),
  d
}
const Le=t=>t.join("/").replace(/\/\/+/g,"/"),
Ur=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),
qr=t=>t&&t!=="?"?t.startsWith("?")?t:"?"+t:"",
Vr=t=>t&&t!=="#"?t.startsWith("#")?t:"#"+t:"",
Ga=["post","put","patch","delete"];
new Set(Ga);
const Kr=["get",...Ga];
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function cs(){
  return cs=Object.assign?Object.assign.bind():function(t){
    for(var a=1;a<arguments.length;a++){
      var s=arguments[a];
      for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&(t[r]=s[r])
    }
    return t
  },
  cs.apply(this,arguments)
}
new Set(Kr);
const _s=i.createContext(null),
Ya=i.createContext(null),
Oe=i.createContext(null),
Es=i.createContext(null),
Ue=i.createContext({
  outlet:null,matches:[],isDataRoute:!1
}),
Za=i.createContext(null);
function ps(){
  return i.useContext(Es)!=null
}
function Ze(){
  return ps()||le(!1),
  i.useContext(Es).location
}
function Sa(t){
  i.useContext(Oe).static||i.useLayoutEffect(t)
}
function be(){
  let{
    isDataRoute:t
  }
  =i.useContext(Ue);
  return t?(function(){
    let{
      router:a
    }
    =(function(){
      let l=i.useContext(_s);return l||le(!1),l
    })(Xa.UseNavigateStable),s=et(Qa.UseNavigateStable),r=i.useRef(!1);return Sa(()=>{
      r.current=!0
    }),i.useCallback(function(l,c){
      c===void 0&&(c={
        
      }),r.current&&(typeof l=="number"?a.navigate(l):a.navigate(l,cs({
        fromRouteId:s
      },c)))
    },[a,s])
  })():(function(){
    ps()||le(!1);let a=i.useContext(_s),{
      basename:s,future:r,navigator:l
    }
    =i.useContext(Oe),{
      matches:c
    }
    =i.useContext(Ue),{
      pathname:u
    }
    =Ze(),p=JSON.stringify(Ja(c,r.v7_relativeSplatPath)),d=i.useRef(!1);return Sa(()=>{
      d.current=!0
    }),i.useCallback(function(g,m){
      if(m===void 0&&(m={
        
      }),!d.current)return;if(typeof g=="number")return void l.go(g);let v=$a(g,JSON.parse(p),u,m.relative==="path");a==null&&s!=="/"&&(v.pathname=v.pathname==="/"?s:Le([s,v.pathname])),(m.replace?l.replace:l.push)(v,m.state,m)
    },[s,l,p,u,a])
  })()
}
function Ps(t,a){
  let{
    relative:s
  }
  =a===void 0?{
    
  }
  :a,
  {
    future:r
  }
  =i.useContext(Oe),
  {
    matches:l
  }
  =i.useContext(Ue),
  {
    pathname:c
  }
  =Ze(),
  u=JSON.stringify(Ja(l,r.v7_relativeSplatPath));
  return i.useMemo(()=>$a(t,JSON.parse(u),c,s==="path"),[t,u,c,s])
}
function zr(t,a){
  return(function(s,r,l,c){
    ps()||le(!1);let{
      navigator:u
    }
    =i.useContext(Oe),{
      matches:p
    }
    =i.useContext(Ue),d=p[p.length-1],g=d?d.params:{
      
    };!d||d.pathname;let m=d?d.pathnameBase:"/";d&&d.route;let v,y=Ze();if(r){
      var x;let N=typeof r=="string"?Re(r):r;m==="/"||(x=N.pathname)!=null&&x.startsWith(m)||le(!1),v=N
    }
    else v=y;let S=v.pathname||"/",w=S;if(m!=="/"){
      let N=m.replace(/^\//,"").split("/");w="/"+S.replace(/^\//,"").split("/").slice(N.length).join("/")
    }
    let h=Mr(s,{
      pathname:w
    }),b=(function(N,o,j,B){
      var D;if(o===void 0&&(o=[]),j===void 0&&(j=null),B===void 0&&(B=null),N==null){
        var f;if(!j)return null;if(j.errors)N=j.matches;else{
          if(!((f=B)!=null&&f.v7_partialHydration&&o.length===0&&!j.initialized&&j.matches.length>0))return null;N=j.matches
        }
      }
      let C=N,K=(D=j)==null?void 0:D.errors;if(K!=null){
        let W=C.findIndex(E=>E.route.id&&K?.[E.route.id]!==void 0);W>=0||le(!1),C=C.slice(0,Math.min(C.length,W+1))
      }
      let $=!1,U=-1;if(j&&B&&B.v7_partialHydration)for(let W=0;W<C.length;W++){
        let E=C[W];if((E.route.HydrateFallback||E.route.hydrateFallbackElement)&&(U=W),E.route.id){
          let{
            loaderData:I,errors:F
          }
          =j,_=E.route.loader&&I[E.route.id]===void 0&&(!F||F[E.route.id]===void 0);if(E.route.lazy||_){
            $=!0,C=U>=0?C.slice(0,U+1):[C[0]];break
          }
        }
      }
      return C.reduceRight((W,E,I)=>{
        let F,_=!1,L=null,G=null;var q;j&&(F=K&&E.route.id?K[E.route.id]:void 0,L=E.route.errorElement||Jr,$&&(U<0&&I===0?(_a[q="route-fallback"]||(_a[q]=!0),_=!0,G=null):U===I&&(_=!0,G=E.route.hydrateFallbackElement||null)));let Z=o.concat(C.slice(0,I+1)),T=()=>{
          let O;return O=F?L:_?G:E.route.Component?i.createElement(E.route.Component,null):E.route.element?E.route.element:W,i.createElement(Gr,{
            match:E,routeContext:{
              outlet:W,matches:Z,isDataRoute:j!=null
            },children:O
          })
        };return j&&(E.route.ErrorBoundary||E.route.errorElement||I===0)?i.createElement($r,{
          location:j.location,revalidation:j.revalidation,component:L,error:F,children:T(),routeContext:{
            outlet:null,matches:Z,isDataRoute:!0
          }
        }):T()
      },null)
    })(h&&h.map(N=>Object.assign({
      
    },N,{
      params:Object.assign({
        
      },g,N.params),pathname:Le([m,u.encodeLocation?u.encodeLocation(N.pathname).pathname:N.pathname]),pathnameBase:N.pathnameBase==="/"?m:Le([m,u.encodeLocation?u.encodeLocation(N.pathnameBase).pathname:N.pathnameBase])
    })),p,l,c);return r&&b?i.createElement(Es.Provider,{
      value:{
        location:cs({
          pathname:"/",search:"",hash:"",state:null,key:"default"
        },v),navigationType:De.Pop
      }
    },b):b
  })(t,a)
}
function Hr(){
  let t=(function(){
    var l;let c=i.useContext(Za),u=(function(){
      let d=i.useContext(Ya);return d||le(!1),d
    })(),p=et();return c!==void 0?c:(l=u.errors)==null?void 0:l[p]
  })(),
  a=(function(l){
    return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l
  })(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),
  s=t instanceof Error?t.stack:null,
  r={
    padding:"0.5rem",
    backgroundColor:"rgba(200,200,200, 0.5)"
  };
  return i.createElement(i.Fragment,null,i.createElement("h2",null,"Unexpected Application Error!"),i.createElement("h3",{
    style:{
      fontStyle:"italic"
    }
  },a),s?i.createElement("pre",{
    style:r
  },s):null,null)
}
const Jr=i.createElement(Hr,null);
class $r extends i.Component{
  constructor(a){
    super(a),
    this.state={
      location:a.location,
      revalidation:a.revalidation,
      error:a.error
    }
  }
  static getDerivedStateFromError(a){
    return{
      error:a
    }
  }
  static getDerivedStateFromProps(a,s){
    return s.location!==a.location||s.revalidation!=="idle"&&a.revalidation==="idle"?{
      error:a.error,
      location:a.location,
      revalidation:a.revalidation
    }
    :{
      error:a.error!==void 0?a.error:s.error,
      location:s.location,
      revalidation:a.revalidation||s.revalidation
    }
  }
  componentDidCatch(a,s){
    
  }
  render(){
    return this.state.error!==void 0?i.createElement(Ue.Provider,{
      value:this.props.routeContext
    },i.createElement(Za.Provider,{
      value:this.state.error,children:this.props.component
    })):this.props.children
  }
}
function Gr(t){
  let{
    routeContext:a,
    match:s,
    children:r
  }
  =t,
  l=i.useContext(_s);
  return l&&l.static&&l.staticContext&&(s.route.errorElement||s.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=s.route.id),
  i.createElement(Ue.Provider,{
    value:a
  },r)
}
var Xa=(function(t){
  return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t
})(Xa||{
  
}),
Qa=(function(t){
  return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t
})(Qa||{
  
});
function et(t){
  let a=(function(){
    let r=i.useContext(Ue);return r||le(!1),r
  })(),
  s=a.matches[a.matches.length-1];
  return s.route.id||le(!1),
  s.route.id
}
const _a={
  
};
function ne(t){
  le(!1)
}
function Yr(t){
  let{
    basename:a="/",
    children:s=null,
    location:r,
    navigationType:l=De.Pop,
    navigator:c,
    static:u=!1,
    future:p
  }
  =t;
  ps()&&le(!1);
  let d=a.replace(/^\/*/,"/"),
  g=i.useMemo(()=>({
    basename:d,navigator:c,static:u,future:cs({
      v7_relativeSplatPath:!1
    },p)
  }),[d,p,c,u]);
  typeof r=="string"&&(r=Re(r));
  let{
    pathname:m="/",
    search:v="",
    hash:y="",
    state:x=null,
    key:S="default"
  }
  =r,
  w=i.useMemo(()=>{
    let h=$e(m,d);return h==null?null:{
      location:{
        pathname:h,search:v,hash:y,state:x,key:S
      },navigationType:l
    }
  },[d,m,v,y,x,S,l]);
  return w==null?null:i.createElement(Oe.Provider,{
    value:g
  },i.createElement(Es.Provider,{
    children:s,value:w
  }))
}
function Zr(t){
  let{
    children:a,
    location:s
  }
  =t;
  return zr(Qs(a),s)
}
function Qs(t,a){
  a===void 0&&(a=[]);
  let s=[];
  return i.Children.forEach(t,(r,l)=>{
    if(!i.isValidElement(r))return;let c=[...a,l];if(r.type===i.Fragment)return void s.push.apply(s,Qs(r.props.children,c));r.type!==ne&&le(!1),r.props.index&&r.props.children&&le(!1);let u={
      id:r.props.id||c.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy
    };r.props.children&&(u.children=Qs(r.props.children,c)),s.push(u)
  }),
  s
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Is(){
  return Is=Object.assign?Object.assign.bind():function(t){
    for(var a=1;a<arguments.length;a++){
      var s=arguments[a];
      for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&(t[r]=s[r])
    }
    return t
  },
  Is.apply(this,arguments)
}
function st(t,a){
  if(t==null)return{
    
  };
  var s,
  r,
  l={
    
  },
  c=Object.keys(t);
  for(r=0;r<c.length;r++)s=c[r],
  a.indexOf(s)>=0||(l[s]=t[s]);
  return l
}
new Promise(()=>{
  
});
const Xr=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],
Qr=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"];
try{
  window.__reactRouterVersion="6"
}
catch{
  
}
const ei=i.createContext({
  isTransitioning:!1
}),
Pa=At.startTransition;
function si(t){
  let{
    basename:a,
    children:s,
    future:r,
    window:l
  }
  =t,
  c=i.useRef();
  c.current==null&&(c.current=Ar({
    window:l,v5Compat:!0
  }));
  let u=c.current,
  [p,d]=i.useState({
    action:u.action,location:u.location
  }),
  {
    v7_startTransition:g
  }
  =r||{
    
  },
  m=i.useCallback(v=>{
    g&&Pa?Pa(()=>d(v)):d(v)
  },[d,g]);
  return i.useLayoutEffect(()=>u.listen(m),[u,m]),
  i.useEffect(()=>{
    return(v=r)==null||v.v7_startTransition,void(v==null||v.v7_relativeSplatPath);var v
  },[r]),
  i.createElement(Yr,{
    basename:a,children:s,location:p.location,navigationType:p.action,navigator:u,future:r
  })
}
const ai=typeof window<"u"&&window.document!==void 0&&window.document.createElement!==void 0,
ti=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
ri=i.forwardRef(function(t,a){
  let s,{
    onClick:r,relative:l,reloadDocument:c,replace:u,state:p,target:d,to:g,preventScrollReset:m,viewTransition:v
  }
  =t,y=st(t,Xr),{
    basename:x
  }
  =i.useContext(Oe),S=!1;if(typeof g=="string"&&ti.test(g)&&(s=g,ai))try{
    let b=new URL(window.location.href),N=g.startsWith("//")?new URL(b.protocol+g):new URL(g),o=$e(N.pathname,x);N.origin===b.origin&&o!=null?g=o+N.search+N.hash:S=!0
  }
  catch{
    
  }
  let w=(function(b,N){
    let{
      relative:o
    }
    =N===void 0?{
      
    }
    :N;ps()||le(!1);let{
      basename:j,navigator:B
    }
    =i.useContext(Oe),{
      hash:D,pathname:f,search:C
    }
    =Ps(b,{
      relative:o
    }),K=f;return j!=="/"&&(K=f==="/"?j:Le([j,f])),B.createHref({
      pathname:K,search:C,hash:D
    })
  })(g,{
    relative:l
  }),h=(function(b,N){
    let{
      target:o,replace:j,state:B,preventScrollReset:D,relative:f,viewTransition:C
    }
    =N===void 0?{
      
    }
    :N,K=be(),$=Ze(),U=Ps(b,{
      relative:f
    });return i.useCallback(W=>{
      if((function(E,I){
        return!(E.button!==0||I&&I!=="_self"||(function(F){
          return!!(F.metaKey||F.altKey||F.ctrlKey||F.shiftKey)
        })(E))
      })(W,o)){
        W.preventDefault();let E=j!==void 0?j:Ss($)===Ss(U);K(b,{
          replace:E,state:B,preventScrollReset:D,relative:f,viewTransition:C
        })
      }
    },[$,K,U,j,B,o,b,D,f,C])
  })(g,{
    replace:u,state:p,target:d,preventScrollReset:m,relative:l,viewTransition:v
  });return i.createElement("a",Is({
    
  },y,{
    href:s||w,onClick:S||c?r:function(b){
      r&&r(b),b.defaultPrevented||h(b)
    },ref:a,target:d
  }))
}),
ns=i.forwardRef(function(t,a){
  let{
    "aria-current":s="page",caseSensitive:r=!1,className:l="",end:c=!1,style:u,to:p,viewTransition:d,children:g
  }
  =t,m=st(t,Qr),v=Ps(p,{
    relative:m.relative
  }),y=Ze(),x=i.useContext(Ya),{
    navigator:S,basename:w
  }
  =i.useContext(Oe),h=x!=null&&(function(U,W){
    W===void 0&&(W={
      
    });let E=i.useContext(ei);E==null&&le(!1);let{
      basename:I
    }
    =(function(){
      let G=i.useContext(_s);return G||le(!1),G
    })(ea.useViewTransitionState),F=Ps(U,{
      relative:W.relative
    });if(!E.isTransitioning)return!1;let _=$e(E.currentLocation.pathname,I)||E.currentLocation.pathname,L=$e(E.nextLocation.pathname,I)||E.nextLocation.pathname;return Xs(F.pathname,L)!=null||Xs(F.pathname,_)!=null
  })(v)&&d===!0,b=S.encodeLocation?S.encodeLocation(v).pathname:v.pathname,N=y.pathname,o=x&&x.navigation&&x.navigation.location?x.navigation.location.pathname:null;r||(N=N.toLowerCase(),o=o?o.toLowerCase():null,b=b.toLowerCase()),o&&w&&(o=$e(o,w)||o);const j=b!=="/"&&b.endsWith("/")?b.length-1:b.length;let B,D=N===b||!c&&N.startsWith(b)&&N.charAt(j)==="/",f=o!=null&&(o===b||!c&&o.startsWith(b)&&o.charAt(b.length)==="/"),C={
    isActive:D,isPending:f,isTransitioning:h
  },K=D?s:void 0;B=typeof l=="function"?l(C):[l,D?"active":null,f?"pending":null,h?"transitioning":null].filter(Boolean).join(" ");let $=typeof u=="function"?u(C):u;return i.createElement(ri,Is({
    
  },m,{
    "aria-current":K,className:B,ref:a,style:$,to:p,viewTransition:d
  }),typeof g=="function"?g(C):g)
});
var ea,
is,
Ia,
zs;
(is=ea||(ea={
  
})).UseScrollRestoration="useScrollRestoration",
is.UseSubmit="useSubmit",
is.UseSubmitFetcher="useSubmitFetcher",
is.UseFetcher="useFetcher",
is.useViewTransitionState="useViewTransitionState",
(zs=Ia||(Ia={
  
})).UseFetcher="useFetcher",
zs.UseFetchers="useFetchers",
zs.UseScrollRestoration="useScrollRestoration";
const ii=({
  closeInitiaSetuplPage:t
})=>{
  const a=be(),
  [s,r]=i.useState("");
  i.useEffect(()=>{
    r("active")
  },[]);
  const l=fe({
    agreementCheck:Mt().refine(m=>m===!0,{
      message:"You must accept Terms and Conditions"
    })
  }),
  {
    register:c,
    handleSubmit:u,
    formState:{
      errors:p,
      isValid:d,
      isSubmitting:g
    }
  }
  =he({
    resolver:ue(l)
  });
  return e.jsx("div",{
    className:"content-section content-vcenter",children:e.jsxs("div",{
      className:"initial-setup-box",children:[e.jsxs("div",{
        className:"logo-wrapper",children:[e.jsx("div",{
          className:"mainLogo-wrapper",children:e.jsxs("svg",{
            className:`mainLogo ${s
            }`,viewBox:"0 0 155.681 36.271",xmlns:"http://www.w3.org/2000/svg",children:[e.jsx("path",{
              d:"M18.745 16.836c2.388-1.575 3.76-4.115 3.76-7.01 0-5.131-2.998-9.297-10.11-9.297H0v3.709l12.141-.051c5.03 0 6.401 2.54 6.401 5.639 0 3.098-1.727 5.638-6.756 5.638H0v20.625h13.259c7.772 0 11.277-4.775 11.277-10.465 0-3.911-2.133-7.112-5.79-8.788zm-5.588 15.596-9.449-.051V18.817h9.246c5.283 0 7.62 3.15 7.62 6.807 0 3.658-2.388 6.808-7.417 6.808z","aria-label":"B",className:"svg-elem-1"
            }),e.jsx("path",{
              d:"M32.258 10.11h-3.657v21.183l3.657-3.607zm0-10.11h-3.657v5.385h3.657zm3.048 31.902-3.708 3.658h18.339v-3.658z","aria-label":"L",className:"svg-elem-2"
            }),e.jsx("path",{
              d:"M65.594 0C55.587 0 48.322 8.128 48.322 18.136c0 10.007 7.265 18.135 17.272 18.135 10.008 0 17.222-8.128 17.222-18.135C82.816 8.128 75.602 0 65.594 0Zm0 32.664c-8.026 0-13.512-6.502-13.512-14.528 0-8.027 5.486-14.53 13.512-14.53 7.976 0 13.462 6.503 13.462 14.53 0 8.026-5.486 14.528-13.462 14.528zm-.05-17.322c-1.524 0-2.794 1.27-2.794 2.794a2.786 2.786 0 0 0 2.794 2.794 2.786 2.786 0 0 0 2.794-2.794c0-1.524-1.27-2.794-2.794-2.794z","aria-label":"O",className:"svg-elem-3"
            }),e.jsx("path",{
              d:"M102.25 0C92.242 0 84.977 8.128 84.977 18.136c0 10.007 7.265 18.135 17.272 18.135 10.008 0 17.222-8.128 17.222-18.135C119.471 8.128 112.257 0 102.249 0Zm0 32.664c-8.027 0-13.513-6.502-13.513-14.528 0-8.027 5.486-14.53 13.512-14.53 7.976 0 13.462 6.503 13.462 14.53 0 8.026-5.486 14.528-13.462 14.528zm-.051-17.322c-1.524 0-2.794 1.27-2.794 2.794a2.786 2.786 0 0 0 2.794 2.794 2.786 2.786 0 0 0 2.794-2.794c0-1.524-1.27-2.794-2.794-2.794z","aria-label":"O",className:"svg-elem-4"
            }),e.jsx("path",{
              d:"M136.473 0h-13.31v3.658h13.31c4.52 0 7.366 3.352 7.366 7.366 0 3.962-2.896 7.366-7.366 7.366h-13.31v17.17h3.708V22.047h9.602c6.451 0 11.176-5.029 11.176-11.023C147.649 4.978 143.127 0 136.473 0Z","aria-label":"P",className:"svg-elem-5"
            }),e.jsx("path",{
              d:"M152.023 35.56h3.658V10.11h-3.658zm0-35.56v5.385h3.658V0Z","aria-label":"I",className:"svg-elem-6"
            })]
          })
        }),e.jsx("h3",{
          className:"main-title",children:e.jsx(nt,{
            startDelay:.5,children:"Freelancer AI Assistant"
          })
        })]
      }),e.jsx("div",{
        className:"waves-wrapper",children:e.jsx(lt,{
          startDelay:1e3,direction:"left"
        })
      }),e.jsx(R.div,{
        initial:{
          scale:.5,opacity:0
        },animate:{
          scale:1,opacity:1
        },transition:{
          duration:.9,delay:1,type:"spring"
        },children:e.jsxs("form",{
          onSubmit:u(()=>{
            d&&t()
          }),style:{
            maxWidth:"450px"
          },children:[e.jsxs(R.div,{
            initial:{
              opacity:0
            },animate:{
              opacity:1
            },transition:{
              duration:.6,delay:1.6
            },className:"inputWrapper pd-tp-5 pd-bm-5 "+(p.agreementCheck?"inputError":""),children:[e.jsxs(ge,{
              ...c("agreementCheck"),disabled:g,id:"agreementCheck",children:["Enhance your freelancing with our Chrome extension! This tool helps with bidding and task management while complying with Google and Freelancer.com policies. By using it, you agree to our guidelines. Review our compliance practices ",e.jsx("button",{
                onClick:()=>a("/terms",{
                  replace:!0
                }),className:"btn-link",type:"button",children:"here"
              }),". Your success is our priority!"]
            }),p.agreementCheck&&e.jsx("p",{
              className:"errorMsgInput",children:p.agreementCheck.message
            })]
          }),e.jsx("div",{
            className:"submitWrapper mg-tp-20",children:e.jsxs(R.button,{
              initial:{
                opacity:0
              },animate:{
                opacity:1
              },transition:{
                duration:.6,delay:1.7
              },className:"btn border-rotate "+(d?"":"disabled"),type:"submit",disabled:g,children:[e.jsx("span",{
                className:"btn-text",children:"Agree"
              }),e.jsx(te,{
                
              })]
            })
          })]
        })
      })]
    })
  })
},
ca=({
  currentStep:t
})=>{
  const a=je(p=>p.freelancerAPI),
  s=Ge(p=>p.AIModel),
  r=re(p=>p.user),
  l=new Date,
  c=r?.subscriptionExpireDate&&Te(r?.subscriptionExpireDate.toString()),
  u=[{
    key:"freelancerAPI",label:"Freelancer",number:1
  },{
    key:"aiSetup",label:"AI Setup",number:2
  },{
    key:"accountAPI",label:"Blerpify",number:3
  }];
  return e.jsx("div",{
    className:"formHeaderWrapper",children:u.map((p,d)=>{
      const g=t===p.key,m=p.key==="freelancerAPI"?a?.key!=="":p.key==="aiSetup"?s?.key!=="":r?.username_current!==""&&r?.username_current===r?.username_api&&r?.subscriptionStatus!==""&&c&&l<c&&r?.username_account!==""&&r?.username_account===r?.username_api&&r?.clientKeyID!==""&&r?.email!==""&&r?.token!=="";return e.jsxs(e.Fragment,{
        children:[e.jsxs(R.div,{
          className:`formStep ${g?"current":""
          } ${m?"active":""
          }`,initial:{
            opacity:0
          },animate:{
            opacity:1
          },transition:{
            delay:.3*d,duration:.9
          },exit:{
            opacity:0,y:20
          },children:[e.jsx(R.span,{
            animate:g?{
              scale:[1,1.2,1]
            }
            :{
              
            },transition:{
              type:"spring",stiffness:100,damping:10
            },className:"stepNum",children:p.number
          }),e.jsx("h2",{
            children:p.label
          })]
        },`${p.key
        }Title`),d<u.length-1&&e.jsx(ct,{
          
        },`${p.key
        }Arrow`)]
      })
    })
  })
},
da=({
  currentStep:t
})=>{
  const a=je(g=>g.freelancerAPI),
  s=Ge(g=>g.AIModel),
  r=re(g=>g.user),
  l=new Date,
  c=r?.subscriptionExpireDate&&Te(r?.subscriptionExpireDate.toString());
  let u=!1,
  p=!1,
  d=!1;
  return a?.key!==""&&(u=!0),
  s?.key!==""&&(p=!0),
  r?.username_current!==""&&r?.username_current===r?.username_api&&r?.subscriptionStatus!==""&&c&&l<c&&r?.username_account!==""&&r?.username_account===r?.username_api&&r?.clientKeyID!==""&&r?.email!==""&&r?.token!==""&&(d=!0),
  e.jsxs(R.div,{
    variants:{
      hidden:{
        opacity:0,x:20
      },visible:g=>({
        opacity:1,x:0,transition:{
          delay:.05*g,duration:.4
        }
      })
    },initial:"hidden",animate:"visible",custom:2,className:"iconsWrapper mg-tp-30",children:[e.jsxs("div",{
      className:`singleIcon ${t==="freelancerAPI"?"current":""
      } ${u?"active":""
      }`,children:[u&&e.jsx(Ws,{
        
      }),!u&&t==="freelancerAPI"&&e.jsx(Ts,{
        
      }),e.jsx("img",{
        src:nr,alt:"Freelancer API",title:"Freelancer API"
      })]
    }),e.jsxs("div",{
      className:`singleIcon ${t==="aiSetup"?"current":""
      } ${p?"active":""
      }`,children:[p&&e.jsx(Ws,{
        
      }),!p&&t==="aiSetup"&&e.jsx(Ts,{
        
      }),e.jsx("img",{
        src:lr,alt:"AI Setup",title:"AI Setup"
      })]
    }),e.jsxs("div",{
      className:`singleIcon ${t==="accountAPI"?"current":""
      } ${d?"active":""
      }`,children:[d&&e.jsx(Ws,{
        
      }),t==="accountAPI"&&e.jsx(Ts,{
        
      }),e.jsx("img",{
        src:or,alt:"BLERPIFY Registration",title:"BLERPIFY Registration"
      })]
    })]
  })
},
ni=({
  setInitialStep:t
})=>{
  const a=be(),
  s=je(o=>o.freelancerAPI),
  [r,l]=i.useState(!1),
  [c,u]=i.useState({
    err:!1,errMsg:""
  }),
  p=fe({
    freelancerAPIDefault:ke().optional(),freelancerAPI:ke().optional().refine(o=>!o||/^[A-Za-z0-9]{20,}$/.test(o),{
      message:"API Key is not valid"
    })
  }).refine(o=>!!o.freelancerAPIDefault||!!o.freelancerAPI,{
    message:"API Key is not valid"
  }),
  {
    register:d,
    handleSubmit:g,
    formState:{
      errors:m,
      isValid:v,
      isSubmitting:y
    },
    watch:x,
    setError:S,
    getValues:w
  }
  =he({
    resolver:ue(p),defaultValues:{
      freelancerAPIDefault:Je
    },mode:"onBlur"
  }),
  h=async(o,j)=>{
    let B;
    await chrome.storage.local.set({
      user:JSON.stringify(ls)
    }),
    u({
      err:!1,errMsg:""
    }),
    B=j==="default"?o.freelancerAPIDefault:o.freelancerAPI;
    const D={
      ...s,
      key:B
    },
    f=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:D,url:As
    });
    if(f?.valid)t({
      isBack:!1,step:""
    });
    else{
      let C=f?.error.errorDescription.trim();
      f?.error.errorCode>299&&f?.error.errorCode<500?(S(j==="default"?"freelancerAPIDefault":"freelancerAPI",{
        type:"manual",message:C
      }),u({
        err:!1,errMsg:""
      })):u({
        err:!0,errMsg:C
      })
    }
  };
  x("freelancerAPI");
  const b=w("freelancerAPI"),
  N={
    hidden:{
      opacity:0,
      x:20
    },
    visible:o=>({
      opacity:1,x:0,transition:{
        delay:.05*o,duration:.4
      }
    })
  };
  return e.jsx("div",{
    className:"content-section",children:e.jsxs("div",{
      className:"initial-setup-box mg-tp-40",children:[e.jsx(ca,{
        currentStep:"freelancerAPI"
      }),e.jsx("div",{
        className:"step-wrapper",children:e.jsx("div",{
          children:e.jsxs("div",{
            children:[e.jsx(R.h3,{
              variants:N,initial:"hidden",animate:"visible",custom:0,className:"title-xlg pd-tp-10",children:"Freelancer"
            }),e.jsx(R.p,{
              variants:N,initial:"hidden",animate:"visible",custom:1,className:"description-md pd-bm-10 pd-tp-10",children:"This extension utilizes the Freelancer API to automate assistant processes. This token is essential for using our Chrome extension to query projects and automate bids."
            }),e.jsx(da,{
              currentStep:"freelancerAPI"
            }),!r&&e.jsxs("form",{
              onSubmit:g(o=>h(o,"default")),children:[e.jsxs("div",{
                className:"inputWrapper mg-tp-20 "+(m.freelancerAPIDefault?"inputError":""),children:[e.jsxs("div",{
                  children:[e.jsx(R.h5,{
                    variants:N,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-30",children:"Connect Without Token"
                  }),e.jsxs(R.p,{
                    variants:N,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["You must be logged into your ",e.jsx("a",{
                      className:"btn-link",href:"https://Freelancer.com",target:"_blank",children:"Freelancer.com"
                    })," account to connect without a personal token"]
                  })]
                }),e.jsx("input",{
                  ...d("freelancerAPIDefault"),type:"hidden"
                }),m.freelancerAPIDefault&&e.jsxs("p",{
                  className:"errorMsgInput top",children:[m.freelancerAPIDefault.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              }),e.jsxs("div",{
                className:"submitWrapper mg-tp-20",children:[e.jsxs(R.button,{
                  variants:N,initial:"hidden",animate:"visible",custom:5,className:"btn border-rotate",type:"submit",disabled:y,children:[y&&e.jsx("svg",{
                    className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                      cx:"50",cy:"50",r:"20"
                    })
                  }),e.jsx("span",{
                    className:"btn-text",children:y?"Validating...":"Connect Freelancer"
                  }),e.jsx(te,{
                    
                  })]
                }),c.err&&e.jsx("p",{
                  className:"errorMsgInput mg-tp-5",children:c.errMsg
                })]
              }),e.jsx("div",{
                className:"mg-tp-30",children:e.jsxs(R.div,{
                  variants:N,initial:"hidden",animate:"visible",custom:6,className:"divider-text-center",children:[e.jsx("span",{
                    className:"border"
                  }),e.jsx("span",{
                    className:"text",children:"Or"
                  }),e.jsx("span",{
                    className:"border"
                  })]
                })
              }),e.jsx("div",{
                className:"submitWrapper mg-tp-30",children:e.jsx(R.button,{
                  variants:N,initial:"hidden",animate:"visible",custom:7,onClick:()=>l(!0),className:"btn btn-border",type:"button",children:"Connect with Personal Token"
                })
              })]
            }),r&&e.jsxs("form",{
              onSubmit:g(o=>h(o,"apikey")),children:[e.jsxs("div",{
                className:"inputWrapper mg-tp-20 "+(m.freelancerAPI?"inputError":""),children:[e.jsxs("div",{
                  children:[e.jsx(R.h5,{
                    variants:N,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-15",children:"Connect Freelancer with Personal Token"
                  }),e.jsxs(R.p,{
                    variants:N,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["If you need assistance with generating a Freelancer API key, please refer to the provided ",e.jsx("button",{
                      onClick:()=>a("/freelancerapihelp",{
                        replace:!0
                      }),className:"btn-link",type:"button",children:"guide here."
                    })]
                  })]
                }),e.jsxs(R.div,{
                  variants:N,initial:"hidden",animate:"visible",custom:5,className:"input-box mg-tp-20",children:[e.jsx("input",{
                    ...d("freelancerAPI"),disabled:y,id:"freelancerAPI",className:"mg-tp-10 "+(b&&b.trim()!==""?"has-value":""),type:"text"
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"freelancerAPI",children:"Freelancer API Key"
                  }),m.freelancerAPI&&e.jsxs("p",{
                    className:"errorMsgInput top",children:[m.freelancerAPI.message,e.jsx("button",{
                      type:"button",onClick:Y,children:"X"
                    })]
                  })]
                })]
              }),e.jsxs(R.div,{
                variants:N,initial:"hidden",animate:"visible",custom:6,className:"submitWrapper mg-tp-20",children:[e.jsxs("button",{
                  className:"btn border-rotate "+(v?"":"disabled"),type:"submit",disabled:y,children:[y&&e.jsx("svg",{
                    className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                      cx:"50",cy:"50",r:"20"
                    })
                  }),e.jsx("span",{
                    className:"btn-text",children:y?"Validating...":"Validate Key"
                  }),e.jsx(te,{
                    
                  })]
                }),c.err&&e.jsx("p",{
                  className:"errorMsgInput mg-tp-5",children:c.errMsg
                })]
              }),e.jsx("div",{
                className:"mg-tp-30",children:e.jsxs(R.div,{
                  variants:N,initial:"hidden",animate:"visible",custom:7,className:"divider-text-center",children:[e.jsx("span",{
                    className:"border"
                  }),e.jsx("span",{
                    className:"text",children:"Or"
                  }),e.jsx("span",{
                    className:"border"
                  })]
                })
              }),e.jsx("div",{
                className:"submitWrapper mg-tp-30",children:e.jsx(R.button,{
                  variants:N,initial:"hidden",animate:"visible",custom:8,onClick:()=>l(!1),className:"btn btn-border",type:"button",children:"Connect without Personal Token"
                })
              })]
            }),e.jsxs(R.div,{
              variants:N,initial:"hidden",animate:"visible",custom:7,className:"noticeWrapper pd-tp-10 mg-tp-20",children:[e.jsxs("div",{
                className:"notice-title",children:[e.jsx(_e,{
                  
                }),e.jsx("h6",{
                  className:"title-xs",children:"Important"
                })]
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"The Freelancer API is free to use, and the current version is 0.1. Your API key is securely stored in your browser's local storage and will not be shared. For your convenience, we recommend keeping a backup in case you clear your browser's site data."
              })]
            })]
          })
        })
      })]
    })
  })
},
li=()=>{
  const t=be(),
  a=re(r=>r.user),
  s={
    hidden:{
      opacity:0,
      x:20
    },
    visible:r=>({
      opacity:1,x:0,transition:{
        delay:.05*r,duration:.4
      }
    })
  };
  return e.jsxs(e.Fragment,{
    children:[e.jsxs(R.h5,{
      variants:s,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-20",children:[e.jsx("span",{
        children:"Freelancer API and account"
      })," ",e.jsx("span",{
        className:"color-error",children:"mismatched"
      })]
    }),e.jsxs(R.p,{
      variants:s,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["Please log in to your correct freelancer account or register a new account. If you have any questions, please visit our ",e.jsx("button",{
        onClick:()=>t("/faq",{
          replace:!0
        }),className:"btn-link",type:"button",children:"FAQ page."
      })]
    }),e.jsxs("div",{
      className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx(R.button,{
        variants:s,initial:"hidden",animate:"visible",custom:5,onClick:()=>{
          const r={
            ...ls,username_api:a.username_api,freelancer_details:a.freelancer_details
          };chrome.storage.local.set({
            user:JSON.stringify(r)
          })
        },className:"btn btn-border",type:"button",children:e.jsx("span",{
          children:"Existing Freelancer"
        })
      }),e.jsxs(R.button,{
        variants:s,initial:"hidden",animate:"visible",custom:6,onClick:()=>{
          chrome.storage.local.clear()
        },className:"btn border-rotate",type:"button",children:[e.jsx("span",{
          className:"btn-text",children:"New Freelancer API"
        }),e.jsx(te,{
          
        })]
      })]
    }),e.jsxs(R.div,{
      variants:s,initial:"hidden",animate:"visible",custom:7,className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
        className:"notice-title",children:[e.jsx(_e,{
          
        }),e.jsx("h6",{
          className:"title-xs",children:"Important"
        })]
      }),e.jsx("p",{
        className:"description-xs mg-tp-5",children:"Your account will only be synchronized for subscription data, prioritizing your privacy and security by not storing personal information or activities."
      })]
    })]
  })
},
oi=({
  setIsExUser:t,setIsNewUser:a
})=>{
  const s=re(h=>h.user),
  [r,l]=i.useState({
    err:!1,errMsg:""
  }),
  c=fe({
    accountEmail:ke({
      required_error:"Email is required",invalid_type_error:"Email is not valid"
    }).email({
      message:"Invalid email address"
    })
  }),
  {
    register:u,
    handleSubmit:p,
    formState:{
      errors:d,
      isValid:g,
      isSubmitting:m
    },
    watch:v,
    setError:y,
    getValues:x
  }
  =he({
    resolver:ue(c)
  });
  v("accountEmail");
  const S=x("accountEmail"),
  w={
    hidden:{
      opacity:0,
      x:20
    },
    visible:h=>({
      opacity:1,x:0,transition:{
        delay:.05*h,duration:.4
      }
    })
  };
  return e.jsx(e.Fragment,{
    children:e.jsxs("form",{
      onSubmit:p(async h=>{
        const b=await chrome.runtime.sendMessage({
          action:"registerEmailAccount",userData:{
            email:h.accountEmail,exEmail:s.username_account===""?s.email:"",username:s.username_api,token:s.token
          }
        });if(b?.valid&&b.data?.data?.username){
          s.username_api=b.data.data.username,s.username_account=b.data.data.username,s.account_id=b.data.data.id,s.account_name=b.data.data.first_name,s.account_family=b.data.data.last_name,s.email=b.data.data.email,s.token=b?.data.headers.token,s.lastFDR=new Date().toString();const N=s.subscriptionExpireDate.toString(),o=s.clientKeyID+s.secretKeyID,j=await ds(N,o);s.userSig=j,t(!0),a(!1),chrome.storage.local.set({
            user:JSON.stringify(s)
          })
        }
        else{
          let N=b?.error?.errorDescription?.trim();b?.error?.errorCode&&b?.error.errorCode===402&&(a(!0),N+=" please try again.",s.token=b?.error.headers.token,chrome.storage.local.set({
            user:JSON.stringify(s)
          })),b?.error?.errorCode>200&&b?.error.errorCode<500?(N=N===""?"Unknown Error. please try again":N,y("accountEmail",{
            type:"manual",message:N
          }),l({
            err:!1,errMsg:""
          })):(N=N&&N!==""?N:"Could not connect. Please try again",l({
            err:!0,errMsg:N||"Unknown Error"
          }))
        }
      }),children:[e.jsxs("div",{
        className:"inputWrapper "+(d.accountEmail?"inputError":""),children:[e.jsx("div",{
          children:e.jsx(R.h5,{
            variants:w,initial:"hidden",animate:"visible",custom:0,className:"title-sm mg-tp-20",children:"Email:"
          })
        }),e.jsxs(R.div,{
          variants:w,initial:"hidden",animate:"visible",custom:1,className:"input-box",children:[e.jsx("input",{
            ...u("accountEmail"),disabled:m,id:"accountEmail",className:"mg-tp-10 "+(S&&S.trim()!==""?"has-value":""),type:"email"
          }),e.jsx("span",{
            className:"brd"
          }),e.jsx("label",{
            htmlFor:"accountEmail",children:"Email"
          })]
        }),d.accountEmail&&e.jsxs("p",{
          className:"errorMsgInput top",children:[d.accountEmail.message,e.jsx("button",{
            type:"button",onClick:Y,children:"X"
          })]
        })]
      }),e.jsxs("div",{
        className:"submitWrapper mg-tp-10 pd-bm-10",children:[e.jsxs(R.button,{
          variants:w,initial:"hidden",animate:"visible",custom:2,className:"btn border-rotate "+(g?"":"disabled"),type:"submit",disabled:m,children:[m&&e.jsx("svg",{
            className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("span",{
            className:"btn-text",children:m?"Validating...":"Validate Email"
          }),e.jsx(te,{
            
          })]
        }),r.err&&e.jsx("p",{
          className:"errorMsgInput mg-tp-5",children:r.errMsg
        }),s.username_account===""&&s.email!==""&&e.jsx(R.button,{
          variants:w,initial:"hidden",animate:"visible",custom:3,className:"btn btn-border mg-tp-20",onClick:()=>{
            t(!1),a(!1)
          },type:"button",children:e.jsx("span",{
            className:"btn-text",children:"Cancel Email Change"
          })
        })]
      })]
    })
  })
},
ci=({
  setIsExUser:t,setIsNewUser:a
})=>{
  const s=re(T=>T.user),
  [r,l]=i.useState(!1),
  [c,u]=i.useState(!1),
  [p,d]=i.useState(!1),
  [g,m]=i.useState({
    err:!1,errMsg:""
  }),
  v=fe({
    tempPassword:Ms,newPassword:Fe,repeatPassword:Fe
  }).refine(T=>T.newPassword===T.repeatPassword,{
    message:"Passwords do not match",path:["repeatPassword"]
  }),
  {
    register:y,
    handleSubmit:x,
    formState:{
      errors:S,
      isValid:w,
      isSubmitting:h
    },
    watch:b,
    setError:N,
    getValues:o
  }
  =he({
    resolver:ue(v)
  }),
  [j,B]=i.useState({
    length:!1,uppercase:!1,number:!1,specialCharacter:!1,matches:!0
  }),
  [D,f]=i.useState({
    length:!1,uppercase:!1,number:!1,specialCharacter:!1,matches:!1
  });
  b("tempPassword"),
  b("newPassword"),
  b("repeatPassword");
  const C=o("tempPassword"),
  K=o("newPassword"),
  $=o("repeatPassword");
  i.useEffect(()=>{
    B(Cs(K,K))
  },[K]),
  i.useEffect(()=>{
    f(Cs($,K))
  },[$,K]);
  const[U,W]=i.useState(!1),
  [E,I]=i.useState(Se),
  F=i.useRef(null);
  i.useEffect(()=>{
    if(U)return F.current=window.setInterval(()=>{
      I(T=>T-1),E===1&&W(!1)
    },1e3),()=>{
      F.current&&window.clearInterval(F.current)
    }
  },[U,E]);
  const[_,L]=i.useState(!1),
  [G,q]=i.useState({
    err:!1,errMsg:""
  }),
  Z={
    hidden:{
      opacity:0,
      x:20
    },
    visible:T=>({
      opacity:1,x:0,transition:{
        delay:.05*T,duration:.4
      }
    })
  };
  return e.jsxs("form",{
    onSubmit:x(async T=>{
      const O=await chrome.runtime.sendMessage({
        action:"confirmNewUser",userData:{
          email:s.email,username:s.username_api,token:s.token,password:T.newPassword,tempPassword:T.tempPassword
        }
      });if(O?.valid&&O.data?.data?.meta_data?.subscription_end_date){
        s.username_account=s.username_api,s.username_current=s.username_api,s.account_id=O.data.data.id,s.account_name=O.data.data.first_name,s.account_family=O.data.data.last_name,s.clientKeyID=O?.data.headers.consumerKey,s.secretKeyID=O?.data.headers.consumerSecret,s.token=O?.data.headers.token,s.subscriptionStatus=O.data.data.meta_data.subscription_activated,s.subscriptionStartDate=O.data.data.meta_data.subscription_start_date,s.subscriptionExpireDate=O.data.data.meta_data.subscription_end_date,s.lastFDR=new Date().toString();const H=s.subscriptionExpireDate.toString(),X=s.clientKeyID+s.secretKeyID,ee=await ds(H,X);s.userSig=ee,t(!1),a(!1),m({
          err:!1,errMsg:""
        }),chrome.storage.local.set({
          user:JSON.stringify(s)
        })
      }
      else{
        let H=O?.error?.errorDescription?.trim();O?.error?.errorCode&&O?.error.errorCode===402&&(a(!0),H+=" please try again.",s.token=O?.error.headers.token,chrome.storage.local.set({
          user:JSON.stringify(s)
        })),O?.error?.errorCode==422?(N("tempPassword",{
          type:"manual",message:H
        }),m({
          err:!1,errMsg:""
        })):(H=O?.error?.errorCode>200&&O?.error.errorCode<500?H===""?"Unknown Error. please try again":H:H&&H!==""?H:"Could not connect. Please try again",m({
          err:!0,errMsg:H||"Unknown Error"
        }))
      }
    }),children:[e.jsxs("div",{
      className:"inputWrapper pd-bm-15 "+(S.tempPassword?"inputError":""),children:[e.jsxs("div",{
        className:"relative-position",children:[e.jsx(R.h5,{
          variants:Z,initial:"hidden",animate:"visible",custom:0,className:"title-sm mg-tp-20",children:"Confirm Email"
        }),e.jsxs(R.p,{
          variants:Z,initial:"hidden",animate:"visible",custom:1,className:"description-sm mg-tp-5",children:[e.jsxs("span",{
            children:["Temporary password sent to: ",s.email,". (",e.jsx("button",{
              disabled:h||_,onClick:()=>{
                t(!1),a(!0),s.username_account="",chrome.storage.local.set({
                  user:JSON.stringify(s)
                })
              },className:"btn-link",type:"button",children:"Change Email"
            }),").  or  "]
          }),!U&&e.jsx("button",{
            className:"btn-link",onClick:async T=>{
              T.preventDefault(),L(!0);const O=await chrome.runtime.sendMessage({
                action:"registerEmailAccount",userData:{
                  email:s.email,exEmail:s.email,username:s.username_api,token:s.token
                }
              });if(O?.valid)q({
                err:!1,errMsg:""
              }),s.token=O?.data.headers.token,s.lastFDR=new Date().toString(),chrome.storage.local.set({
                user:JSON.stringify(s)
              }),I(Se),W(!0);else{
                W(!1);let H=O?.error.errorDescription.trim();O?.error.errorCode&&O?.error.errorCode===402&&(s.token=O?.error.headers.token,chrome.storage.local.set({
                  user:JSON.stringify(s)
                })),H=O?.error.errorCode>200&&O?.error.errorCode<500?H===""?"Unknown Error. please try again":H:H===""?"Could not connect. Please try again":H,q({
                  err:!0,errMsg:H
                })
              }
              L(!1)
            },disabled:h||_,type:"button",children:e.jsx("span",{
              className:"btn-text",children:_?" Sending...":" Resend Temporary Password"
            })
          }),U&&e.jsxs("span",{
            className:"resendTempPassCounter mg-tp-20",children:[" Resend in ",E," seconds"]
          })]
        }),G.err&&e.jsxs("p",{
          className:"errorMsgInput",children:[G.errMsg," Try again"]
        })]
      }),e.jsxs(R.div,{
        variants:Z,initial:"hidden",animate:"visible",custom:2,className:"input-box",children:[e.jsx("input",{
          ...y("tempPassword"),disabled:h||_,id:"tempPassword",className:"mg-tp-10 "+(C&&C.trim()!==""?"has-value":""),type:r?"text":"password"
        }),e.jsx("span",{
          className:"brd"
        }),e.jsx("label",{
          htmlFor:"tempPassword",children:"Temporary Password"
        }),e.jsxs("button",{
          type:"button",onClick:()=>l(!r),className:"password-icon",children:[r&&e.jsx(Ae,{
            
          }),!r&&e.jsx(Me,{
            
          })]
        })]
      }),S.tempPassword&&e.jsxs("p",{
        className:"errorMsgInput top",children:[S.tempPassword.message,e.jsx("button",{
          type:"button",onClick:Y,children:"X"
        })]
      })]
    }),e.jsxs(R.div,{
      variants:Z,initial:"hidden",animate:"visible",custom:3,className:"inputWrapper "+(S.newPassword?"inputError":""),children:[e.jsxs("div",{
        className:"input-box",children:[e.jsx("input",{
          ...y("newPassword"),disabled:h||_,id:"newPassword",className:"mg-tp-10 "+(K&&K.trim()!==""?"has-value":""),type:c?"text":"password"
        }),e.jsx("span",{
          className:"brd"
        }),e.jsx("label",{
          htmlFor:"newPassword",children:"New Password"
        }),e.jsxs("button",{
          type:"button",onClick:()=>u(!c),className:"password-icon",children:[c&&e.jsx(Ae,{
            
          }),!c&&e.jsx(Me,{
            
          })]
        }),e.jsxs("div",{
          className:"input-tooltip",children:[e.jsxs("p",{
            className:j.length?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"Minimum length (8 characters):"
            })," ",j.length?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          }),e.jsxs("p",{
            className:j.uppercase?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one uppercase letter:"
            })," ",j.uppercase?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          }),e.jsxs("p",{
            className:j.number?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one number:"
            })," ",j.number?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          }),e.jsxs("p",{
            className:j.specialCharacter?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one special character:"
            })," ",j.specialCharacter?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          })]
        })]
      }),S.newPassword&&e.jsxs("p",{
        className:"errorMsgInput top",children:[S.newPassword.message,e.jsx("button",{
          type:"button",onClick:Y,children:"X"
        })]
      })]
    }),e.jsxs(R.div,{
      variants:Z,initial:"hidden",animate:"visible",custom:4,className:"inputWrapper "+(S.repeatPassword?"inputError":""),children:[e.jsxs("div",{
        className:"input-box",children:[e.jsx("input",{
          ...y("repeatPassword"),disabled:h||_,id:"repeatPassword",className:"mg-tp-10 "+($&&$.trim()!==""?"has-value":""),type:p?"text":"password"
        }),e.jsx("span",{
          className:"brd"
        }),e.jsx("label",{
          htmlFor:"repeatPassword",children:"Repeat New Password"
        }),e.jsxs("button",{
          type:"button",onClick:()=>d(!p),className:"password-icon",children:[p&&e.jsx(Ae,{
            
          }),!p&&e.jsx(Me,{
            
          })]
        }),e.jsxs("div",{
          className:"input-tooltip",children:[e.jsxs("p",{
            className:D.length?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"Minimum length (8 characters):"
            })," ",D.length?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          }),e.jsxs("p",{
            className:D.uppercase?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one uppercase letter:"
            })," ",D.uppercase?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          }),e.jsxs("p",{
            className:D.number?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one number:"
            })," ",D.number?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          }),e.jsxs("p",{
            className:D.specialCharacter?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one special character:"
            })," ",D.specialCharacter?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          }),e.jsxs("p",{
            className:D.matches?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"Passwords match:"
            })," ",D.matches?e.jsx(ae,{
              
            }):e.jsx(de,{
              
            })]
          })]
        })]
      }),S.repeatPassword&&e.jsxs("p",{
        className:"errorMsgInput top",children:[S.repeatPassword.message,e.jsx("button",{
          type:"button",onClick:Y,children:"X"
        })]
      })]
    }),e.jsxs(R.div,{
      variants:Z,initial:"hidden",animate:"visible",custom:5,className:"submitWrapper mg-tp-10 pd-bm-10",children:[e.jsxs("button",{
        className:"btn border-rotate "+(w?"":"disabled"),type:"submit",disabled:h||_,children:[h&&e.jsx("svg",{
          className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
            cx:"50",cy:"50",r:"20"
          })
        }),e.jsx("span",{
          className:"btn-text",children:h?"Validating...":"Confirm Email"
        }),e.jsx(te,{
          
        })]
      }),g.err&&e.jsx("p",{
        className:"errorMsgInput mg-tp-5",children:g.errMsg
      })]
    })]
  })
},
di=({
  setIsExUser:t,setIsNewUser:a
})=>{
  const s=re(U=>U.user),
  [r,l]=i.useState(!1),
  [c,u]=i.useState({
    err:!1,errMsg:""
  }),
  p=fe({
    password:Fe
  }),
  {
    register:d,
    handleSubmit:g,
    formState:{
      errors:m,
      isValid:v,
      isSubmitting:y
    },
    watch:x,
    setError:S,
    getValues:w
  }
  =he({
    resolver:ue(p)
  });
  x("password");
  const h=w("password"),
  [b,N]=i.useState(!1),
  [o,j]=i.useState(Se),
  B=i.useRef(null);
  i.useEffect(()=>{
    if(b)return B.current=window.setInterval(()=>{
      j(U=>U-1),o===1&&N(!1)
    },1e3),()=>{
      B.current&&window.clearInterval(B.current)
    }
  },[b,o]);
  const[D,f]=i.useState(!1),
  [C,K]=i.useState({
    err:!1,errMsg:""
  }),
  $={
    hidden:{
      opacity:0,
      x:20
    },
    visible:U=>({
      opacity:1,x:0,transition:{
        delay:.05*U,duration:.4
      }
    })
  };
  return e.jsx(e.Fragment,{
    children:e.jsxs("form",{
      onSubmit:g(async U=>{
        const W=await chrome.runtime.sendMessage({
          action:"loginUser",userData:{
            email:s.email,username:s.username_api,token:s.token,password:U.password
          }
        });if(W?.valid&&W.data?.data?.meta_data?.subscription_end_date){
          s.username_current=s.username_api,s.username_account=s.username_api,s.account_id=W?.data.data.id,s.account_name=W.data.data.first_name,s.account_family=W.data.data.last_name,s.clientKeyID=W?.data.headers.consumerKey,s.secretKeyID=W?.data.headers.consumerSecret,s.token=W?.data.headers.token,s.subscriptionStatus=W.data.data.meta_data.subscription_activated,s.subscriptionStartDate=W.data.data.meta_data.subscription_start_date,s.subscriptionExpireDate=W.data.data.meta_data.subscription_end_date,s.lastFDR=new Date().toString();const E=s.subscriptionExpireDate.toString(),I=s.clientKeyID+s.secretKeyID,F=await ds(E,I);s.userSig=F,t(!1),a(!1),u({
            err:!1,errMsg:""
          }),chrome.storage.local.set({
            user:JSON.stringify(s)
          })
        }
        else{
          let E=W?.error?.errorDescription?.trim();W?.error?.errorCode&&W?.error.errorCode===402&&(t(!0),E+=" please try again.",s.token=W?.error.headers.token,chrome.storage.local.set({
            user:JSON.stringify(s)
          })),W?.error?.errorCode==422?(S("password",{
            type:"manual",message:E
          }),u({
            err:!1,errMsg:""
          })):(E=W?.error?.errorCode>200&&W?.error.errorCode<500?E===""?"Unknown Error. please try again":E:E&&E!==""?E:"Could not connect. Please try again",u({
            err:!0,errMsg:E||"Unknown Error"
          }))
        }
      }),children:[e.jsxs("div",{
        className:"inputWrapper "+(m.password?"inputError":""),children:[e.jsx("div",{
          children:e.jsx(R.h5,{
            variants:$,initial:"hidden",animate:"visible",custom:0,className:"title-sm mg-tp-20",children:"Login:"
          })
        }),e.jsxs(R.div,{
          variants:$,initial:"hidden",animate:"visible",custom:1,className:"input-box",children:[e.jsx("input",{
            ...d("password"),disabled:y,id:"password",className:"mg-tp-5 "+(h&&h.trim()!==""?"has-value":""),type:r?"text":"password"
          }),e.jsx("span",{
            className:"brd"
          }),e.jsx("label",{
            htmlFor:"password",children:"Enter Password"
          }),e.jsxs("button",{
            type:"button",onClick:()=>l(!r),className:"password-icon",children:[r&&e.jsx(Ae,{
              
            }),!r&&e.jsx(Me,{
              
            })]
          })]
        }),m.password&&e.jsxs("p",{
          className:"errorMsgInput top",children:[m.password.message,e.jsx("button",{
            type:"button",onClick:Y,children:"X"
          })]
        })]
      }),e.jsxs("div",{
        className:"submitWrapper mg-tp-10 pd-bm-10",children:[e.jsxs(R.button,{
          variants:$,initial:"hidden",animate:"visible",custom:2,className:"btn border-rotate "+(v?"":"disabled"),type:"submit",disabled:y,children:[y&&e.jsx("svg",{
            className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("span",{
            className:"btn-text",children:y?"Validating...":"Login"
          }),e.jsx(te,{
            
          })]
        }),c.err&&e.jsx("p",{
          className:"errorMsgInput mg-tp-5",children:c.errMsg
        }),!b&&e.jsxs(R.button,{
          variants:$,initial:"hidden",animate:"visible",custom:3,className:"btn btn-border mg-tp-20",onClick:async U=>{
            U.preventDefault(),f(!0);const W=await chrome.runtime.sendMessage({
              action:"sendTempPassforActiveUsers",userData:{
                email:s.email,username:s.username_api,token:s.token
              }
            });if(W?.valid)K({
              err:!1,errMsg:""
            }),s.token=W?.data.headers.token,chrome.storage.local.set({
              user:JSON.stringify(s)
            }),j(Se),N(!0);else{
              N(!1);let E=W?.error.errorDescription.trim();W?.error.errorCode&&W?.error.errorCode===402&&(s.token=W?.error.headers.token,chrome.storage.local.set({
                user:JSON.stringify(s)
              })),E=W?.error.errorCode>200&&W?.error.errorCode<500?E===""?"Unknown Error. please try again":E:E===""?"Could not connect. Please try again":E,K({
                err:!0,errMsg:E
              })
            }
            f(!1)
          },disabled:y||D,type:"button",children:[D&&e.jsx("svg",{
            className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("span",{
            className:"btn-text",children:D?"Sending...":"Send Temporary Password"
          })]
        }),C.err&&e.jsxs("p",{
          className:"errorMsgInput",children:[C.errMsg," Try again"]
        }),b&&e.jsxs("p",{
          className:"resendTempPassCounter mg-tp-20",children:["Resend in ",o," seconds"]
        })]
      })]
    })
  })
},
pi=({
  setIsExUser:t,setIsNewUser:a
})=>{
  const s=re(r=>r.user);
  return e.jsxs(e.Fragment,{
    children:[(!s.subscriptionStatus||s.subscriptionStatus?.trim()==="")&&e.jsx(ci,{
      setIsExUser:t,setIsNewUser:a
    }),s.subscriptionStatus?.trim()!==""&&e.jsx(di,{
      setIsExUser:t,setIsNewUser:a
    })]
  })
},
mi=({
  setInitialStep:t
})=>{
  const a=be(),
  s=re(y=>y.user),
  [r,l]=i.useState(!1),
  [c,u]=i.useState({
    hasErr:!1,errMsg:""
  }),
  [p,d]=i.useState(!1),
  [g,m]=i.useState(!1),
  v={
    hidden:{
      opacity:0,
      x:20
    },
    visible:y=>({
      opacity:1,x:0,transition:{
        delay:.05*y,duration:.4
      }
    })
  };
  return e.jsxs(e.Fragment,{
    children:[e.jsx(R.h5,{
      variants:v,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-30",children:"Your account"
    }),e.jsxs(R.p,{
      variants:v,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["If you have any questions, please visit our ",e.jsx("button",{
        onClick:()=>a("/faq",{
          replace:!0
        }),className:"btn-link",type:"button",children:"FAQ page."
      })]
    }),!p&&!g&&e.jsxs("div",{
      className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx(R.button,{
        variants:v,initial:"hidden",animate:"visible",custom:5,onClick:()=>{
          t({
            isBack:!0,step:"AISetup"
          })
        },className:"btn btn-border",type:"button",children:"Back"
      }),e.jsxs(R.button,{
        variants:v,initial:"hidden",animate:"visible",custom:6,onClick:async y=>{
          if(y.preventDefault(),l(!0),s?.username_account?.trim()!==""&&(s?.username_account!==s?.username_api||s?.username_account!==s?.username_current||s?.username_current!==s?.username_api)){
            const S={
              ...ls,username_api:s.username_api,freelancer_details:s.freelancer_details
            };return await chrome.storage.local.set({
              user:JSON.stringify(S)
            }),void t({
              isBack:!0,step:"freelancerAPI"
            })
          }
          const x=await chrome.runtime.sendMessage({
            action:"getUserData",username:s.username_api
          });if(x?.valid&&x.data?.data?.meta_data?.subscription_end_date){
            m(!0),u({
              hasErr:!1,errMsg:""
            }),s.username_current=x.data.data.username,s.username_account=x.data.data.username,s.account_id=x.data.data.id,s.account_name=x.data.data.first_name,s.account_family=x.data.data.last_name,s.email=x.data.data.email,s.token=x?.data.headers.token,s.subscriptionStatus=x.data.data.meta_data.subscription_activated,s.subscriptionStartDate=x.data.data.meta_data.subscription_start_date,s.subscriptionExpireDate=x.data.data.meta_data.subscription_end_date,s.lastFDR=new Date().toString();const S=s.subscriptionExpireDate.toString(),w=s.clientKeyID+s.secretKeyID,h=await ds(S,w);s.userSig=h,chrome.storage.local.set({
              user:JSON.stringify(s)
            }),t({
              isBack:!1,step:""
            })
          }
          else if(x?.error?.errorCode&&x?.error.errorCode===402)d(!0),s.token=x?.error.headers.token,chrome.storage.local.set({
            user:JSON.stringify(s)
          });else{
            const S=x?.error?.errorDescription?.trim();u({
              hasErr:!0,errMsg:S||"Could not connect."
            })
          }
          l(!1)
        },className:"btn border-rotate",type:"button",disabled:r,children:[r&&e.jsx("svg",{
          className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
            cx:"50",cy:"50",r:"20"
          })
        }),e.jsx("span",{
          className:"btn-text",children:r?"Checking...":"Setup Account"
        }),e.jsx(te,{
          
        })]
      }),c.hasErr&&e.jsx("p",{
        className:"errorMsgInput mg-tp-5",children:c.errMsg
      })]
    }),p&&e.jsx(oi,{
      setIsExUser:m,setIsNewUser:d
    }),g&&e.jsx(pi,{
      setIsExUser:m,setIsNewUser:d
    }),e.jsx("div",{
      className:"mg-tp-10"
    }),e.jsxs(R.div,{
      variants:v,initial:"hidden",animate:"visible",custom:11,className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
        className:"notice-title",children:[e.jsx(_e,{
          
        }),e.jsx("h6",{
          className:"title-xs",children:"Important"
        })]
      }),e.jsx("p",{
        className:"description-xs mg-tp-10",children:"Your account will only be synchronized for subscription data and will not share any other information. We do not store or sync any personal details related to your freelancer account or any other data or activities. Your privacy and security are our top priorities."
      })]
    })]
  })
},
hi=({
  setInitialStep:t
})=>{
  const a=re(c=>c.user);
  let s=!1,
  r=!1;
  a.username_account!==""&&a.email!==""&&a.secretKeyID!==""&&a.token!==""&&a.username_api===a.username_account&&a.subscriptionStatus&&a.subscriptionStatus?.trim()!==""?a.username_current!==""&&a.username_api!==a.username_current&&(r=!0):s=!0;
  const l={
    hidden:{
      opacity:0,
      x:20
    },
    visible:c=>({
      opacity:1,x:0,transition:{
        delay:.05*c,duration:.4
      }
    })
  };
  return e.jsx("div",{
    className:"content-section",children:e.jsxs("div",{
      className:"initial-setup-box mg-tp-40",children:[e.jsx(ca,{
        currentStep:"accountAPI"
      }),e.jsx("div",{
        className:"step-wrapper",children:e.jsx("div",{
          children:e.jsxs("div",{
            children:[e.jsx(R.h3,{
              variants:l,initial:"hidden",animate:"visible",custom:0,className:"title-xlg pd-tp-10",children:"Extension Account"
            }),e.jsx(R.p,{
              variants:l,initial:"hidden",animate:"visible",custom:1,className:"description-md mg-tp-10 pd-bm-10",children:"Setup your account quickly and effortlessly. Enjoy complimentary access to all features for free during trial period."
            }),e.jsx(da,{
              currentStep:"accountAPI"
            }),s&&e.jsx(mi,{
              setInitialStep:t
            }),r&&e.jsx(li,{
              
            })]
          })
        })
      })]
    })
  })
},
ui=({
  setInitialStep:t
})=>{
  const a=be(),
  s=Ge(N=>N.AIModel),
  [r,l]=i.useState({
    err:!1,errMsg:""
  }),
  c=He.map(N=>N.id.toString()),
  u=fe({
    aiModelKey:ke({
      required_error:"AI API Key is required",invalid_type_error:"API Key is not valid"
    }).regex(/^(?:[A-Za-z0-9-_]{20,}|AIza[0-9A-Za-z_-]+)$/,{
      message:"API Key is not valid"
    }),aiModel:Fa(c||[],{
      required_error:"AI Model is required",invalid_type_error:"AI Model is not valid"
    })
  }),
  {
    register:p,
    handleSubmit:d,
    formState:{
      errors:g,
      isValid:m,
      isSubmitting:v
    },
    watch:y,
    setError:x,
    getValues:S
  }
  =he({
    resolver:ue(u),defaultValues:{
      aiModel:Number(s.id)>-1?s.id.toString():He[He.findIndex(N=>N.sort_id===ks.sort_id)].id.toString()
    }
  });
  y("aiModelKey");
  const w=S("aiModelKey"),
  h={
    hidden:{
      opacity:0,
      x:20
    },
    visible:N=>({
      opacity:1,x:0,transition:{
        delay:.05*N,duration:.4
      }
    })
  },
  b=He.sort((N,o)=>N.sort_id-o.sort_id);
  return e.jsx("div",{
    className:"content-section",children:e.jsxs("div",{
      className:"initial-setup-box mg-tp-40",children:[e.jsx(ca,{
        currentStep:"aiSetup"
      }),e.jsx("div",{
        className:"step-wrapper",children:e.jsx("div",{
          children:e.jsxs("div",{
            children:[e.jsx(R.h3,{
              variants:h,initial:"hidden",animate:"visible",custom:0,className:"title-xlg pd-tp-10",children:"AI Model"
            }),e.jsx(R.p,{
              variants:h,initial:"hidden",animate:"visible",custom:1,className:"description-md pd-tp-10",children:"Integrate your preferred AI model from our selection of available models APIs. Our extension leverages these APIs to enhance your freelancing capabilities and efficiency."
            }),e.jsx(da,{
              currentStep:"aiSetup"
            }),e.jsx(R.h5,{
              variants:h,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-30",children:"Connect AI API"
            }),e.jsxs(R.p,{
              variants:h,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["If you need help generating an AI API key, please visit the following resources: ",e.jsx("button",{
                onClick:()=>a("/geminiapihelp",{
                  replace:!0
                }),className:"btn-link-attention",type:"button",children:"Gemini API Guide"
              }),", ",e.jsx("button",{
                onClick:()=>a("/chatgptapihelp",{
                  replace:!0
                }),className:"btn-link-attention",type:"button",children:"ChatGPT API Guide"
              })," and ",e.jsx("button",{
                onClick:()=>a("/groqapihelp",{
                  replace:!0
                }),className:"btn-link-attention",type:"button",children:"groq API Guide"
              }),". ",e.jsx("strong",{
                children:"groq"
              })," API is almost free, ",e.jsx("span",{
                className:"color-freelancer-pink",children:"No Credit Card Needed"
              }),"."]
            }),e.jsxs("form",{
              className:"mg-tp-10",onSubmit:d(async N=>{
                const o=La(Number(N.aiModel),He);if(o){
                  const j={
                    ...o,key:N.aiModelKey
                  };l({
                    err:!1,errMsg:""
                  });const B=await chrome.runtime.sendMessage({
                    action:"getAIResponse",AIModel:j,prompt:"Write a very short story about a magic backpack."
                  });if(B?.valid)t({
                    isBack:!1,step:""
                  }),l({
                    err:!1,errMsg:""
                  });else{
                    let D=B?.error?.errorDescription?.trim();B?.error?.errorCode>299&&B?.error?.errorCode<500?(D===""&&B?.error.errorCode==403?D="Not Allowed to use the API.":D===""&&(D="API Key is not valid."),x("aiModelKey",{
                      type:"manual",message:D
                    }),l({
                      err:!1,errMsg:""
                    })):(D=D===""?"Could not connect. Please try again":D,l({
                      err:!0,errMsg:D
                    }))
                  }
                }
              }),children:[e.jsxs(R.div,{
                variants:h,initial:"hidden",animate:"visible",custom:5,className:"inputWrapper pd-bm-5 pd-tp-5 "+(g.aiModelKey?"inputError":""),children:[e.jsxs("div",{
                  className:"input-box",children:[e.jsx("input",{
                    ...p("aiModelKey"),disabled:v,id:"aiModelKey",className:w&&w.trim()!==""?"has-value":"",type:"text"
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"aiModelKey",children:"AI API Key"
                  })]
                }),g.aiModelKey&&e.jsxs("p",{
                  className:"errorMsgInput top",children:[g.aiModelKey.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              }),e.jsx(R.div,{
                variants:h,initial:"hidden",animate:"visible",custom:6,className:"inputWrapper mg-tp-10 pd-bm-15",children:e.jsxs("div",{
                  className:"input-box",children:[e.jsx("select",{
                    ...p("aiModel"),disabled:v,id:"aiModel",children:b.map(N=>e.jsx("option",{
                      value:N.id,children:`${N.provider
                      } : ${N.model
                      }`
                    },N.id))
                  }),e.jsx("label",{
                    htmlFor:"aiModel",children:"AI Model"
                  })]
                })
              }),e.jsxs("div",{
                className:"submitWrapper dual-btn-wrapper mg-tp-10 pd-bm-10",children:[e.jsx(R.button,{
                  variants:h,initial:"hidden",animate:"visible",custom:7,onClick:()=>{
                    t({
                      isBack:!0,step:"freelancerAPI"
                    })
                  },className:"btn btn-border",type:"button",children:"Back"
                }),e.jsxs(R.button,{
                  variants:h,initial:"hidden",animate:"visible",custom:8,className:"btn border-rotate "+(m?"":"disabled"),type:"submit",disabled:v,children:[v&&e.jsx("svg",{
                    className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                      cx:"50",cy:"50",r:"20"
                    })
                  }),e.jsx("span",{
                    className:"btn-text",children:v?"Validating...":"Validate API"
                  }),e.jsx(te,{
                    
                  })]
                }),r.err&&e.jsx("p",{
                  className:"errorMsgInput mg-tp-5",children:r.errMsg
                })]
              })]
            }),e.jsxs(R.div,{
              variants:h,initial:"hidden",animate:"visible",custom:9,className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
                className:"notice-title",children:[e.jsx(_e,{
                  
                }),e.jsx("h6",{
                  className:"title-xs",children:"Important"
                })]
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Please note that while some AI APIs are offered at no cost, others may incur charges. For example, Groc is a rapid/cheap and complimentary option that does not necessitate a credit card. We would like to assure you that your API keys are securely stored exclusively in your browser’s local storage and will not be disclosed to any third parties. We recommend keeping a backup of your API keys to safeguard against potential loss, particularly if you clear your browser data."
              })]
            })]
          })
        })
      })]
    })
  })
},
we=({
  to:t,iconDefault:a,iconOnHover:s,children:r
})=>{
  const[l,c]=i.useState(!1);
  return e.jsx(ns,{
    to:t,className:({
      isActive:u
    })=>u?"active sidebar-navLink":"sidebar-navLink",onMouseEnter:()=>c(!0),onMouseLeave:()=>c(!1),children:({
      isActive:u
    })=>e.jsxs(e.Fragment,{
      children:[l||u?s:a,e.jsx("span",{
        children:r
      })," "]
    })
  })
},
xi=({
  showOptions:t,initialStep:a
})=>{
  const s=Ye(x=>x.theme),
  [r,l]=i.useState({
    top:20
  }),
  c=i.useRef(null),
  u=i.useRef(null),
  [p,d]=i.useState("down"),
  g=i.useRef(window.scrollY),
  [m,v]=i.useState(window.scrollY),
  y=()=>{
    const x=window.scrollY;
    x>g.current?d("down"):x<g.current&&d("up"),
    g.current=x,
    v(x)
  };
  return i.useEffect(()=>{
    (()=>{
      if(!u.current||!c.current)return;const x=c.current.getBoundingClientRect(),S=u.current.getBoundingClientRect(),w=window.innerHeight,h=x.top,b=x.bottom-w;if(p==="down"){
        if(S.bottom-w<=0&&b>=0&&h<=0){
          let N;N=S.height<w?Math.abs(h):Math.abs(h)-Math.abs(w-S.height),l({
            top:N+20
          })
        }
      }
      else if(p==="up"&&S.top>=0&&h<=0){
        const N=Math.min(h,-20);l({
          top:Math.abs(N)
        })
      }
    })()
  },[p,m]),
  i.useEffect(()=>(window.addEventListener("scroll",y),g.current=window.scrollY,()=>{
    window.removeEventListener("scroll",y)
  }),[]),
  e.jsxs("div",{
    className:"side-panel-wrapper",children:[e.jsx("div",{
      className:"side-panel-header-wrapper box-wrapper",children:s==="theme-dark"?e.jsx(dr,{
        className:"side-panel-logo"
      }):e.jsx(pr,{
        className:"side-panel-logo"
      })
    }),e.jsx("div",{
      ref:c,className:"side-panel-nav-wrapper box-wrapper",children:e.jsxs("nav",{
        ref:u,style:{
          top:r.top
        },children:[e.jsx("h3",{
          className:"title",children:"Navigation"
        }),e.jsxs("ul",{
          children:[e.jsx("li",{
            children:e.jsx(we,{
              to:"/",iconDefault:e.jsx(pt,{
                
              }),iconOnHover:e.jsx(dt,{
                
              }),children:me("/")
            })
          }),!a.isBack&&t&&e.jsxs(e.Fragment,{
            children:[e.jsx("li",{
              children:e.jsx(we,{
                to:"/autobidhistory",iconDefault:e.jsx(Hs,{
                  
                }),iconOnHover:e.jsx(Hs,{
                  
                }),children:me("/autobidhistory")
              })
            }),e.jsx("li",{
              children:e.jsx(we,{
                to:"/profile",iconDefault:e.jsx(ht,{
                  
                }),iconOnHover:e.jsx(mt,{
                  
                }),children:me("/profile")
              })
            }),e.jsx("li",{
              children:e.jsx(we,{
                to:"/setting",iconDefault:e.jsx(xt,{
                  
                }),iconOnHover:e.jsx(ut,{
                  
                }),children:me("/setting")
              })
            }),e.jsx("li",{
              children:e.jsx(we,{
                to:"/aimodels",iconDefault:e.jsx(hr,{
                  className:"currentColor"
                }),iconOnHover:e.jsx(mr,{
                  
                }),children:me("/aimodels")
              })
            }),e.jsx("li",{
              children:e.jsx(we,{
                to:"/membership",iconDefault:e.jsx(jt,{
                  
                }),iconOnHover:e.jsx(gt,{
                  
                }),children:me("/membership")
              })
            })]
          }),e.jsx("li",{
            children:e.jsxs("div",{
              className:"sidebar-navLink-wrapper",children:[e.jsxs("div",{
                className:"sidebar-navLink",children:[e.jsx(bt,{
                  
                }),e.jsx("span",{
                  children:"Help"
                })]
              }),e.jsxs("ul",{
                className:"sidebar-submenu",children:[e.jsx("li",{
                  children:e.jsx(ns,{
                    to:"/freelancerapihelp",className:({
                      isActive:x
                    })=>x?"active sidebar-navLink":"sidebar-navLink",children:me("/freelancerapihelp")
                  })
                }),e.jsx("li",{
                  children:e.jsx(ns,{
                    to:"/geminiapihelp",className:({
                      isActive:x
                    })=>x?"active sidebar-navLink":"sidebar-navLink",children:me("/geminiapihelp")
                  })
                }),e.jsx("li",{
                  children:e.jsx(ns,{
                    to:"/chatgptapihelp",className:({
                      isActive:x
                    })=>x?"active sidebar-navLink":"sidebar-navLink",children:me("/chatgptapihelp")
                  })
                }),e.jsx("li",{
                  children:e.jsx(ns,{
                    to:"/groqapihelp",className:({
                      isActive:x
                    })=>x?"active sidebar-navLink":"sidebar-navLink",children:me("/groqapihelp")
                  })
                })]
              })]
            })
          }),e.jsx("li",{
            children:e.jsx(we,{
              to:"/about",iconDefault:e.jsx(Js,{
                
              }),iconOnHover:e.jsx(Js,{
                
              }),children:me("/about")
            })
          }),e.jsx("li",{
            children:e.jsx(we,{
              to:"/faq",iconDefault:e.jsx(ma,{
                
              }),iconOnHover:e.jsx(ma,{
                
              }),children:me("/faq")
            })
          }),e.jsx("li",{
            children:e.jsx(we,{
              to:"/terms",iconDefault:e.jsx(ha,{
                
              }),iconOnHover:e.jsx(ha,{
                
              }),children:me("/terms")
            })
          }),e.jsx("li",{
            children:e.jsx(we,{
              to:"/privacypolicy",iconDefault:e.jsx(Nt,{
                
              }),iconOnHover:e.jsx(vt,{
                
              }),children:me("/privacypolicy")
            })
          })]
        })]
      })
    }),e.jsx("div",{
      className:"side-panel-footer-wrapper box-wrapper",children:e.jsx("div",{
        className:"ads-wrapper",children:e.jsxs("div",{
          className:"ad-box options-box",children:[e.jsx("h4",{
            className:"title",children:"Empowering Decisions with AI. Need an advanced chrome extension?"
          }),e.jsxs("div",{
            className:"btns-wrapper",children:[e.jsx("a",{
              target:"_blank",href:Gs+"/contact-us",className:"btn btn-border gray",type:"button",children:e.jsx("span",{
                className:"btn-text",children:"Contact Us"
              })
            }),e.jsxs("div",{
              className:"relative-position",children:[e.jsxs("a",{
                href:Gs+"/portfolio",target:"_blank",className:"btn border-rotate btn-gradient",type:"button",children:[e.jsx("span",{
                  className:"btn-text",children:"Portfolio"
                }),e.jsx(te,{
                  
                })]
              }),e.jsx("span",{
                className:"btn-shadow"
              })]
            })]
          })]
        })
      })
    })]
  })
},
gi=({
  setShowPopup:t,setConnectionFreelancerErr:a
})=>{
  const s=je(o=>o.freelancerAPI),
  [r,l]=i.useState(!1),
  [c,u]=i.useState({
    err:!1,errMsg:""
  }),
  p=fe({
    freelancerAPIDefault:ke().optional(),freelancerAPI:ke().optional().refine(o=>!o||/^[A-Za-z0-9]{20,}$/.test(o),{
      message:"API Key is not valid"
    })
  }).refine(o=>!!o.freelancerAPIDefault||!!o.freelancerAPI,{
    message:"API Key is not valid"
  }),
  {
    register:d,
    handleSubmit:g,
    formState:{
      errors:m,
      isValid:v,
      isSubmitting:y
    },
    watch:x,
    setError:S,
    getValues:w
  }
  =he({
    resolver:ue(p),defaultValues:{
      freelancerAPIDefault:Je
    },mode:"onBlur"
  }),
  h=async(o,j)=>{
    let B;
    u({
      err:!1,errMsg:""
    }),
    B=j==="default"?o.freelancerAPIDefault:o.freelancerAPI;
    const D={
      ...s,
      key:B
    },
    f=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:D,url:As
    });
    if(f?.valid)a({
      err:!1,errMsg:""
    }),
    l(!0);
    else{
      let C=f?.error.errorDescription.trim();
      f?.error.errorCode>200&&f?.error.errorCode<500?(S(j==="default"?"freelancerAPIDefault":"freelancerAPI",{
        type:"manual",message:C
      }),u({
        err:!1,errMsg:""
      })):u({
        err:!0,errMsg:C
      })
    }
  };
  x("freelancerAPI");
  const b=w("freelancerAPI"),
  N=()=>{
    t(!1),
    window.location.reload()
  };
  return e.jsx("div",{
    className:"popup-wrapper",children:e.jsxs("div",{
      className:"popup-inner",children:[e.jsx("button",{
        onClick:N,className:"popup-overlay",type:"button"
      }),e.jsx("div",{
        className:"popup-box",children:e.jsxs("div",{
          className:"popup-box-wrapper",children:[e.jsx("button",{
            onClick:N,className:"popup-close",type:"button",children:e.jsx(ye,{
              
            })
          }),e.jsxs("div",{
            className:"content-wrapper",style:{
              maxWidth:"400px"
            },children:[e.jsx("h4",{
              className:"title-xlg",children:"Freelancer API Key"
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"You can easily modify your Freelancer API Key through our interface. However, changing your API Key to a different username will result in data loss and require you to create a new account with new subscription plan."
            }),!r&&e.jsxs("form",{
              onSubmit:g(o=>h(o,"default")),children:[e.jsxs("div",{
                className:"inputWrapper mg-tp-20 "+(m.freelancerAPIDefault?"inputError":""),children:[e.jsxs("div",{
                  children:[e.jsx("h5",{
                    className:"title-sm mg-tp-15",children:"Connect Without Token"
                  }),e.jsxs("p",{
                    className:"description-sm mg-tp-5",children:["You must be logged into your ",e.jsx("a",{
                      className:"btn-link",href:"https://Freelancer.com",target:"_blank",children:"Freelancer.com"
                    })," account to connect without a personal token"]
                  })]
                }),e.jsx("input",{
                  ...d("freelancerAPIDefault"),type:"hidden"
                }),m.freelancerAPIDefault&&e.jsxs("p",{
                  className:"errorMsgInput top",children:[m.freelancerAPIDefault.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              }),e.jsxs("div",{
                className:"submitWrapper mg-tp-20",children:[e.jsxs("button",{
                  className:"btn border-rotate",type:"submit",disabled:y,children:[y&&e.jsx("svg",{
                    className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                      cx:"50",cy:"50",r:"20"
                    })
                  }),e.jsx("span",{
                    className:"btn-text",children:y?"Validating...":"Connect Without Token"
                  }),e.jsx(te,{
                    
                  })]
                }),c.err&&e.jsx("p",{
                  className:"errorMsgInput mg-tp-5",children:c.errMsg
                })]
              })]
            }),!r&&e.jsx("div",{
              className:"mg-tp-15",children:e.jsxs("div",{
                className:"divider-text-center",children:[e.jsx("span",{
                  className:"border"
                }),e.jsx("span",{
                  className:"text",children:"Or"
                }),e.jsx("span",{
                  className:"border"
                })]
              })
            }),s&&s.key?.trim()!==""&&s.key!==Je&&e.jsx("div",{
              className:"mg-tp-15",children:e.jsx("p",{
                className:"key-box description-xs mg-tp-5",children:Oa(s.key)
              })
            }),!r&&e.jsxs("div",{
              className:"popup-formWrapper mg-tp-10",children:[e.jsxs("form",{
                onSubmit:g(o=>h(o,"apikey")),children:[e.jsxs("div",{
                  className:"inputWrapper "+(m.freelancerAPI?"inputError":""),children:[e.jsx("div",{
                    children:e.jsx("h5",{
                      className:"title-xs",children:"Connect with Personal Token"
                    })
                  }),e.jsxs("div",{
                    className:"input-box",children:[e.jsx("input",{
                      ...d("freelancerAPI"),disabled:y,id:"freelancerAPI",className:"mg-tp-5 "+(b&&b.trim()!==""?"has-value":""),type:"text"
                    }),e.jsx("span",{
                      className:"brd"
                    }),e.jsx("label",{
                      htmlFor:"freelancerAPI",children:"Freelancer Personal Token"
                    })]
                  }),m.freelancerAPI&&e.jsxs("p",{
                    className:"errorMsgInput top",children:[m.freelancerAPI.message,e.jsx("button",{
                      type:"button",onClick:Y,children:"X"
                    })]
                  })]
                }),e.jsxs("div",{
                  className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx("button",{
                    onClick:N,className:"btn btn-border",type:"button",children:e.jsx("span",{
                      className:"btn-text",children:"Cancel"
                    })
                  }),e.jsxs("button",{
                    className:"btn border-rotate "+(v?"":"disabled"),type:"submit",disabled:y,children:[y&&e.jsx("svg",{
                      className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                        cx:"50",cy:"50",r:"20"
                      })
                    }),e.jsx("span",{
                      className:"btn-text",children:y?"Validating...":"Validate Token"
                    }),e.jsx(te,{
                      
                    })]
                  }),c.err&&e.jsx("p",{
                    className:"errorMsgInput mg-tp-5",children:c.errMsg
                  })]
                })]
              }),e.jsxs("div",{
                className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
                  className:"notice-title",children:[e.jsx(_e,{
                    
                  }),e.jsx("h6",{
                    className:"title-xs",children:"Important"
                  })]
                }),e.jsx("p",{
                  className:"description-xs mg-tp-5",children:"The Freelancer API is free to use, and the current version is 0.1. Your API key is securely stored in your browser's local storage and will not be shared. For your convenience, we recommend keeping a backup in case you clear your browser's site data."
                })]
              })]
            }),r&&e.jsx("div",{
              className:"popup-success-wrapper",children:e.jsxs("p",{
                className:"description-lg color-success mg-tp-10",children:["Your Freelancer API Key is changed. ",e.jsx(Ce,{
                  className:"color-success"
                })]
              })
            })]
          })]
        })
      })]
    })
  })
},
ji=({
  isFreelancerLoaded:t,isFreelancerLoading:a,connectionFreelancerErr:s,setConnectionFreelancerErr:r,getFreelancer:l
})=>{
  const c=re(g=>g.user),
  [u,p]=i.useState(!1);
  let d=c.freelancer_details?.public_name||c.freelancer_details?.display_name?.trim();
  return c.freelancer_details?.corporate?.status&&c.freelancer_details?.corporate?.status==="active"&&c.freelancer_details?.company?.trim()!==""&&(d=c.freelancer_details?.company?.trim()),
  e.jsx("div",{
    className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
      className:"freelancer-profile options-box",children:e.jsxs("div",{
        className:"box-wrapper relative-position",children:[e.jsxs("div",{
          className:"heading-box-wrapper",children:[a&&e.jsx("div",{
            className:"skeleton",style:{
              position:"absolute",zIndex:0,left:0,top:0,width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"15px"
            },children:e.jsx("p",{
              className:"description-md",children:"Loading..."
            })
          }),e.jsx("h3",{
            className:"title-lg",children:"Freelancer Profile"
          }),e.jsxs("div",{
            className:"heading-icon-box",children:[!a&&e.jsx("button",{
              onClick:()=>p(!0),type:"button",title:"Change Freelancer API",className:"btn btn-round btn-white icon-only",children:e.jsx(sa,{
                className:"btn-icon"
              })
            }),u&&e.jsx(gi,{
              setShowPopup:p,setConnectionFreelancerErr:r
            }),!a&&e.jsx("button",{
              onClick:()=>l(),type:"button",title:"Refresh Freelancer",className:"btn btn-round btn-white icon-only",children:e.jsx(aa,{
                className:"btn-icon"
              })
            })]
          })]
        }),s.err&&e.jsx("p",{
          className:"errorMsgBox mg-tp-10",children:s.errMsg
        }),t&&!a&&!s.err&&e.jsx(e.Fragment,{
          children:e.jsxs("div",{
            className:"freelancer-profile-details mg-tp-20",children:[e.jsxs("div",{
              className:"profile-header",children:[e.jsx("div",{
                className:"img-wrapper",children:e.jsx("img",{
                  src:`https:${c.freelancer_details.avatar_cdn
                  }`,alt:"Profile"
                })
              }),e.jsxs("div",{
                className:"profile-content-wrapper",children:[e.jsxs("div",{
                  className:"profile-header-titles",children:[e.jsxs("div",{
                    className:"title-wrapper",children:[e.jsx("h4",{
                      className:"title-xlg",children:d
                    }),e.jsxs("a",{
                      className:"description-md",href:`${ra
                      }/u/${c.freelancer_details.username
                      }`,target:"_blank",children:["@",c.freelancer_details.username]
                    })]
                  }),e.jsxs("div",{
                    className:"badges-wrapper",children:[c.freelancer_details.status.freelancer_verified_user&&e.jsx(Ra,{
                      title:"Verified Freelancer",className:"icon color-verified"
                    }),c.freelancer_details.preferred_freelancer&&e.jsx(Ys,{
                      title:"Preferred Freelancer",className:"icon color-preferred-freelancer"
                    }),c.freelancer_details?.corporate?.status&&c.freelancer_details?.corporate?.status==="active"&&e.jsx(Ua,{
                      title:"Corporate Freelancer",className:"icon color-company"
                    })]
                  })]
                }),e.jsxs("div",{
                  className:"profile-subheader-details mg-tp-5",children:[e.jsxs("p",{
                    className:"description-sm",children:[c.freelancer_details.location.city,", ",c.freelancer_details.location.country.name]
                  }),e.jsxs("div",{
                    className:"icons-summary-wrapper",children:[e.jsxs("div",{
                      title:"Overall Rating",className:"icon-summary",children:[e.jsx(qa,{
                        rating:c.freelancer_details?.reputation.entire_history.overall.toFixed(1),className:"icon"
                      }),e.jsx("span",{
                        className:"description-md",children:c.freelancer_details.reputation.entire_history.overall.toFixed(1)
                      })]
                    }),e.jsxs("div",{
                      title:"Number of reviews",className:"icon-summary",children:[e.jsx(Ma,{
                        className:"icon color-warning"
                      }),e.jsx("span",{
                        className:"description-md",children:c.freelancer_details.reputation.entire_history.reviews
                      })]
                    }),e.jsxs("div",{
                      title:"Percentage of successfully completed jobs",className:"icon-summary",children:[e.jsx(Ea,{
                        className:"icon color-verified"
                      }),e.jsxs("span",{
                        className:"description-md",children:[(100*c.freelancer_details.reputation.entire_history.completion_rate).toFixed(0),"%"]
                      })]
                    })]
                  })]
                })]
              })]
            }),e.jsxs("div",{
              className:"profile-details lw-row no-wrap",style:{
                gap:"20px"
              },children:[e.jsxs("div",{
                className:"mg-tp-20 lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:[e.jsxs("div",{
                  className:"content-detail-box",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"On Budget"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.on_budget))
                  })]
                }),e.jsxs("div",{
                  className:"content-detail-box mg-tp-5",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"On Time"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.on_time))
                  })]
                }),e.jsxs("div",{
                  className:"content-detail-box mg-tp-5",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"Positive"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.positive))
                  })]
                }),e.jsxs("div",{
                  className:"content-detail-box mg-tp-5",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"Completion Rate"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.completion_rate))
                  })]
                }),e.jsxs("div",{
                  className:"content-detail-box mg-tp-5",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"Total Projects"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:c.freelancer_details.reputation.entire_history.all
                  })]
                })]
              }),e.jsxs("div",{
                className:"mg-tp-20 lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:[e.jsxs("div",{
                  className:"content-detail-box",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"Communication"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.category_ratings.communication))
                  })]
                }),e.jsxs("div",{
                  className:"content-detail-box mg-tp-5",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"Expertise"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.category_ratings.expertise))
                  })]
                }),e.jsxs("div",{
                  className:"content-detail-box mg-tp-5",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"Hire Again"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.category_ratings.hire_again))
                  })]
                }),e.jsxs("div",{
                  className:"content-detail-box mg-tp-5",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"Professionalism"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.category_ratings.professionalism))
                  })]
                }),e.jsxs("div",{
                  className:"content-detail-box mg-tp-5",children:[e.jsx("p",{
                    className:"title-sm title-normal-weight",children:"Quality"
                  }),e.jsx("p",{
                    className:"title-sm title-normal-weight",children:Ie(Number(c.freelancer_details.reputation.entire_history.category_ratings.quality))
                  })]
                })]
              })]
            })]
          })
        })]
      })
    })
  })
},
bi=({
  setShowEmailPopup:t
})=>{
  const a=re(E=>E.user),
  [s,r]=i.useState(!1),
  [l,c]=i.useState(!1),
  [u,p]=i.useState({
    err:!1,errMsg:""
  }),
  d=fe({
    accountEmail:ke({
      required_error:"Email is required",invalid_type_error:"Email is not valid"
    }).email({
      message:"Invalid email address"
    }).refine(E=>E!==a.email,{
      message:"New email cannot be the same as existing email"
    }),tempPassword:ia([Ms,Fe])
  }),
  {
    register:g,
    handleSubmit:m,
    formState:{
      errors:v,
      isValid:y,
      isSubmitting:x
    },
    watch:S,
    setError:w,
    getValues:h
  }
  =he({
    resolver:ue(d)
  });
  S("accountEmail");
  const b=h("accountEmail"),
  [N,o]=i.useState(!1),
  [j,B]=i.useState(Se),
  D=i.useRef(null);
  i.useEffect(()=>{
    if(N)return D.current=window.setInterval(()=>{
      B(E=>E-1),j===1&&o(!1)
    },1e3),()=>{
      D.current&&window.clearInterval(D.current)
    }
  },[N,j]);
  const[f,C]=i.useState(!1),
  [K,$]=i.useState({
    err:!1,errMsg:""
  });
  S("tempPassword");
  const U=h("tempPassword"),
  W=()=>{
    t(!1)
  };
  return e.jsx("div",{
    className:"popup-wrapper",children:e.jsxs("div",{
      className:"popup-inner",children:[e.jsx("button",{
        onClick:W,className:"popup-overlay",type:"button"
      }),e.jsx("div",{
        className:"popup-box",children:e.jsxs("div",{
          className:"popup-box-wrapper",children:[e.jsx("button",{
            onClick:W,className:"popup-close",type:"button",children:e.jsx(ye,{
              
            })
          }),e.jsxs("div",{
            className:"content-wrapper",style:{
              maxWidth:"400px"
            },children:[e.jsx("h4",{
              className:"title-xlg",children:"Modify Account Email"
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"Easily update your account Email. Ensure your profile is current with our user-friendly interface"
            }),!s&&e.jsxs("div",{
              className:"popup-formWrapper mg-tp-10",children:[e.jsxs("form",{
                onSubmit:m(async E=>{
                  const I=await chrome.runtime.sendMessage({
                    action:"changeExCustomerEmail",userData:{
                      email:E.accountEmail,exEmail:a.email,username:a.username_api,xusername:a.username_api,password:E.tempPassword,token:a.token,xtoken:a.token,ck:a.clientKeyID,cs:a.secretKeyID
                    }
                  });if(I?.valid&&I.data?.data?.meta_data?.subscription_end_date)a.email=I.data.data.email,a.token=I?.data.headers.token,a.subscriptionStatus=I.data.data.meta_data.subscription_activated,a.subscriptionStartDate=I.data.data.meta_data.subscription_start_date,a.subscriptionExpireDate=I.data.data.meta_data.subscription_end_date,a.lastFDR=new Date().toString(),chrome.storage.local.set({
                    user:JSON.stringify(a)
                  }),p({
                    err:!1,errMsg:""
                  }),r(!0);else{
                    let F=I?.error?.errorDescription?.trim();I?.error?.errorCode&&I?.error.errorCode===402&&(F+=" Token updated, please try again.",a.token=I?.error.headers.token,chrome.storage.local.set({
                      user:JSON.stringify(a)
                    })),I?.error?.errorCode>200&&I?.error.errorCode<500?(F=F===""?"Unknown Error. please try again":F,w(I?.error?.errorCode===422?"tempPassword":"accountEmail",{
                      type:"manual",message:F
                    }),p({
                      err:!1,errMsg:""
                    })):(F=F&&F!==""?F:"Could not connect. Please try again",p({
                      err:!0,errMsg:F||"Unknown Error"
                    }))
                  }
                }),children:[e.jsxs("div",{
                  className:"inputWrapper "+(v.accountEmail?"inputError":""),children:[e.jsx("div",{
                    children:e.jsx("h5",{
                      className:"title-xs mg-tp-10",children:"New Email"
                    })
                  }),e.jsxs("div",{
                    className:"input-box",children:[e.jsx("input",{
                      ...g("accountEmail"),disabled:x,id:"accountEmail",className:"mg-tp-5 "+(b&&b.trim()!==""?"has-value":""),type:"email"
                    }),e.jsx("span",{
                      className:"brd"
                    }),e.jsx("label",{
                      htmlFor:"accountEmail",children:"Email"
                    })]
                  }),v.accountEmail&&e.jsxs("p",{
                    className:"errorMsgInput top",children:[v.accountEmail.message,e.jsx("button",{
                      type:"button",onClick:Y,children:"X"
                    })]
                  })]
                }),e.jsxs("div",{
                  className:"lw-row no-wrap-until-mobile mg-tp-10",style:{
                    gap:"10px",alignItems:"flex-end"
                  },children:[e.jsx("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:e.jsxs("div",{
                      className:"inputWrapper "+(v.tempPassword?"inputError":""),children:[e.jsx("div",{
                        children:e.jsx("h5",{
                          className:"title-xs",children:"Account Password"
                        })
                      }),e.jsxs("div",{
                        className:"input-box",children:[e.jsx("input",{
                          ...g("tempPassword"),disabled:x||f,id:"tempPassword",className:"mg-tp-5 "+(U&&U.trim()!==""?"has-value":""),type:l?"text":"password"
                        }),e.jsx("span",{
                          className:"brd"
                        }),e.jsx("label",{
                          htmlFor:"tempPassword",children:"Password"
                        }),e.jsxs("button",{
                          type:"button",onClick:()=>c(!l),className:"password-icon",children:[l&&e.jsx(Ae,{
                            
                          }),!l&&e.jsx(Me,{
                            
                          })]
                        })]
                      }),v.tempPassword&&e.jsxs("p",{
                        className:"errorMsgInput",children:[v.tempPassword.message,e.jsx("button",{
                          type:"button",onClick:Y,children:"X"
                        })]
                      })]
                    })
                  }),e.jsxs("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:[!N&&e.jsx("button",{
                      onClick:async E=>{
                        E.preventDefault(),C(!0);const I=await chrome.runtime.sendMessage({
                          action:"sendTempPassforActiveUsers",userData:{
                            email:a.email,username:a.username_account,token:a.token
                          }
                        });if(I?.valid)$({
                          err:!1,errMsg:""
                        }),a.token=I?.data.headers.token,chrome.storage.local.set({
                          user:JSON.stringify(a)
                        }),B(Se),o(!0);else{
                          o(!1);let F=I?.error.errorDescription.trim();I?.error.errorCode&&I?.error.errorCode<500&&(a.token=I?.error.headers.token,chrome.storage.local.set({
                            user:JSON.stringify(a)
                          })),F=I?.error.errorCode>200&&I?.error.errorCode<500?F===""?"Unknown Error. please try again":F:F===""?"Could not connect. Please try again":F,$({
                            err:!0,errMsg:F
                          })
                        }
                        C(!1)
                      },className:"btn btn-border",disabled:x||f,type:"button",children:e.jsx("span",{
                        className:"btn-text",children:f?" Sending...":" Send Temporary Password"
                      })
                    }),K.err&&e.jsxs("p",{
                      className:"errorMsgInput",children:[K.errMsg," Try again"]
                    }),N&&e.jsxs("span",{
                      className:"resendTempPassCounter mg-tp-20",children:[" Resend in ",j," seconds"]
                    })]
                  })]
                }),e.jsxs("div",{
                  className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx("button",{
                    onClick:W,className:"btn btn-border",type:"button",children:e.jsx("span",{
                      className:"btn-text",children:"Cancel"
                    })
                  }),e.jsxs("button",{
                    className:"btn border-rotate "+(y?"":"disabled"),type:"submit",disabled:x,children:[x&&e.jsx("svg",{
                      className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                        cx:"50",cy:"50",r:"20"
                      })
                    }),e.jsx("span",{
                      className:"btn-text",children:x?"Validating...":"Validate Email"
                    }),e.jsx(te,{
                      
                    })]
                  }),u.err&&e.jsx("p",{
                    className:"errorMsgInput mg-tp-5",children:u.errMsg
                  })]
                })]
              }),e.jsxs("div",{
                className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
                  className:"notice-title",children:[e.jsx(_e,{
                    
                  }),e.jsx("h6",{
                    className:"title-xs",children:"Important"
                  })]
                }),e.jsx("p",{
                  className:"description-xs mg-tp-5",children:"Your privacy and security are our top priorities."
                })]
              })]
            }),s&&e.jsx("div",{
              className:"popup-success-wrapper",children:e.jsxs("p",{
                className:"description-lg color-success mg-tp-10",children:["Your account email are changed. ",e.jsx(Ce,{
                  className:"color-success"
                })]
              })
            })]
          })]
        })
      })]
    })
  })
},
vi=({
  setShowPasswordPopup:t
})=>{
  const a=re(H=>H.user),
  [s,r]=i.useState(!1),
  [l,c]=i.useState(!1),
  [u,p]=i.useState(!1),
  [d,g]=i.useState(!1),
  [m,v]=i.useState({
    err:!1,errMsg:""
  }),
  y=Fe,
  x=fe({
    tempPassword:ia([Ms,Fe]),newPassword:Fe,repeatPassword:y
  }).refine(H=>H.newPassword===H.repeatPassword,{
    message:"Passwords do not match",path:["repeatPassword"]
  }),
  {
    register:S,
    handleSubmit:w,
    formState:{
      errors:h,
      isValid:b,
      isSubmitting:N
    },
    watch:o,
    setError:j,
    getValues:B
  }
  =he({
    resolver:ue(x)
  }),
  [D,f]=i.useState({
    length:!1,uppercase:!1,number:!1,specialCharacter:!1,matches:!0
  }),
  [C,K]=i.useState({
    length:!1,uppercase:!1,number:!1,specialCharacter:!1,matches:!1
  });
  o("tempPassword"),
  o("newPassword"),
  o("repeatPassword");
  const $=B("tempPassword"),
  U=B("newPassword"),
  W=B("repeatPassword");
  i.useEffect(()=>{
    f(Cs(U,U))
  },[U]),
  i.useEffect(()=>{
    K(Cs(W,U))
  },[W,U]);
  const[E,I]=i.useState(!1),
  [F,_]=i.useState(Se),
  L=i.useRef(null);
  i.useEffect(()=>{
    if(E)return L.current=window.setInterval(()=>{
      _(H=>H-1),F===1&&I(!1)
    },1e3),()=>{
      L.current&&window.clearInterval(L.current)
    }
  },[E,F]);
  const[G,q]=i.useState(!1),
  [Z,T]=i.useState({
    err:!1,errMsg:""
  }),
  O=()=>{
    t(!1)
  };
  return e.jsx("div",{
    className:"popup-wrapper",children:e.jsxs("div",{
      className:"popup-inner",children:[e.jsx("button",{
        onClick:O,className:"popup-overlay",type:"button"
      }),e.jsx("div",{
        className:"popup-box",children:e.jsxs("div",{
          className:"popup-box-wrapper",children:[e.jsx("button",{
            onClick:O,className:"popup-close",type:"button",children:e.jsx(ye,{
              
            })
          }),e.jsxs("div",{
            className:"content-wrapper",style:{
              maxWidth:"400px"
            },children:[e.jsx("h4",{
              className:"title-xlg",children:"Modify Account Password"
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"Easily update your account password. Ensure your profile is current with our user-friendly interface"
            }),!s&&e.jsxs("div",{
              className:"popup-formWrapper mg-tp-10",children:[e.jsxs("form",{
                onSubmit:w(async H=>{
                  const X=await chrome.runtime.sendMessage({
                    action:"changeExCustomerPass",userData:{
                      username:a.username_api,xusername:a.username_api,password:H.newPassword,tempPassword:H.tempPassword,token:a.token,xtoken:a.token,ck:a.clientKeyID,cs:a.secretKeyID
                    }
                  });if(X?.valid&&X.data?.data?.meta_data?.subscription_end_date)a.token=X?.data.headers.token,a.subscriptionStatus=X.data.data.meta_data.subscription_activated,a.subscriptionStartDate=X.data.data.meta_data.subscription_start_date,a.subscriptionExpireDate=X.data.data.meta_data.subscription_end_date,a.lastFDR=new Date().toString(),chrome.storage.local.set({
                    user:JSON.stringify(a)
                  }),v({
                    err:!1,errMsg:""
                  }),r(!0);else{
                    let ee=X?.error?.errorDescription?.trim();X?.error?.errorCode&&X?.error.errorCode===402&&(ee+=" Token updated, please try again.",a.token=X?.error.headers.token,chrome.storage.local.set({
                      user:JSON.stringify(a)
                    })),X?.error?.errorCode==422?(j("tempPassword",{
                      type:"manual",message:ee
                    }),v({
                      err:!1,errMsg:""
                    })):(ee=X?.error?.errorCode>200&&X?.error.errorCode<500?ee===""?"Unknown Error. please try again":ee:ee&&ee!==""?ee:"Could not connect. Please try again",v({
                      err:!0,errMsg:ee||"Unknown Error"
                    }))
                  }
                }),children:[e.jsxs("div",{
                  className:"lw-row no-wrap-until-mobile",style:{
                    gap:"10px",alignItems:"flex-end"
                  },children:[e.jsx("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:e.jsxs("div",{
                      className:"inputWrapper "+(h.tempPassword?"inputError":""),children:[e.jsx("h5",{
                        className:"title-xs",children:"Account Password"
                      }),e.jsxs("div",{
                        className:"input-box",children:[e.jsx("input",{
                          ...S("tempPassword"),disabled:N||G,id:"tempPassword",className:"mg-tp-5 "+($&&$.trim()!==""?"has-value":""),type:l?"text":"password"
                        }),e.jsx("span",{
                          className:"brd"
                        }),e.jsx("label",{
                          htmlFor:"tempPassword",children:"Account Password"
                        }),e.jsxs("button",{
                          type:"button",onClick:()=>c(!l),className:"password-icon",children:[l&&e.jsx(Ae,{
                            
                          }),!l&&e.jsx(Me,{
                            
                          })]
                        })]
                      }),h.tempPassword&&e.jsxs("p",{
                        className:"errorMsgInput top",children:[h.tempPassword.message,e.jsx("button",{
                          type:"button",onClick:Y,children:"X"
                        })]
                      })]
                    })
                  }),e.jsxs("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:[!E&&e.jsx("button",{
                      onClick:async H=>{
                        H.preventDefault(),q(!0);const X=await chrome.runtime.sendMessage({
                          action:"sendTempPassforActiveUsers",userData:{
                            email:a.email,username:a.username_account,token:a.token
                          }
                        });if(X?.valid)T({
                          err:!1,errMsg:""
                        }),a.token=X?.data.headers.token,chrome.storage.local.set({
                          user:JSON.stringify(a)
                        }),_(Se),I(!0);else{
                          I(!1);let ee=X?.error.errorDescription.trim();X?.error.errorCode&&X?.error.errorCode<500&&(a.token=X?.error.headers.token,chrome.storage.local.set({
                            user:JSON.stringify(a)
                          })),ee=X?.error.errorCode>200&&X?.error.errorCode<500?ee===""?"Unknown Error. please try again":ee:ee===""?"Could not connect. Please try again":ee,T({
                            err:!0,errMsg:ee
                          })
                        }
                        q(!1)
                      },className:"btn btn-border",disabled:N||G,type:"button",children:e.jsx("span",{
                        className:"btn-text",children:G?" Sending...":" Send Temporary Password"
                      })
                    }),Z.err&&e.jsxs("p",{
                      className:"errorMsgInput",children:[Z.errMsg," Try again"]
                    }),E&&e.jsxs("span",{
                      className:"resendTempPassCounter mg-tp-20",children:[" Resend in ",F," seconds"]
                    })]
                  })]
                }),e.jsxs("div",{
                  className:"lw-row no-wrap-until-mobile mg-tp-10",style:{
                    gap:"10px",position:"relative",zIndex:3
                  },children:[e.jsx("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:e.jsxs("div",{
                      className:"inputWrapper "+(h.newPassword?"inputError":""),children:[e.jsx("h5",{
                        className:"title-xs",children:"New Password"
                      }),e.jsxs("div",{
                        className:"input-box",children:[e.jsx("input",{
                          ...S("newPassword"),disabled:N||G,id:"newPassword",className:"mg-tp-5 "+(U&&U.trim()!==""?"has-value":""),type:u?"text":"password"
                        }),e.jsx("span",{
                          className:"brd"
                        }),e.jsx("label",{
                          htmlFor:"newPassword",children:"New Password"
                        }),e.jsxs("button",{
                          type:"button",onClick:()=>p(!u),className:"password-icon",children:[u&&e.jsx(Ae,{
                            
                          }),!u&&e.jsx(Me,{
                            
                          })]
                        }),e.jsxs("div",{
                          className:"input-tooltip",children:[e.jsxs("p",{
                            className:D.length?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"Minimum length (8 characters):"
                            })," ",D.length?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          }),e.jsxs("p",{
                            className:D.uppercase?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"At least one uppercase letter:"
                            })," ",D.uppercase?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          }),e.jsxs("p",{
                            className:D.number?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"At least one number:"
                            })," ",D.number?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          }),e.jsxs("p",{
                            className:D.specialCharacter?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"At least one special character:"
                            })," ",D.specialCharacter?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          })]
                        })]
                      }),h.newPassword&&e.jsxs("p",{
                        className:"errorMsgInput",children:[h.newPassword.message,e.jsx("button",{
                          type:"button",onClick:Y,children:"X"
                        })]
                      })]
                    })
                  }),e.jsx("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:e.jsxs("div",{
                      className:"inputWrapper "+(h.repeatPassword?"inputError":""),children:[e.jsx("h5",{
                        className:"title-xs",children:"Repeat New Password"
                      }),e.jsxs("div",{
                        className:"input-box",children:[e.jsx("input",{
                          ...S("repeatPassword"),disabled:N||G,id:"repeatPassword",className:"mg-tp-5 "+(W&&W.trim()!==""?"has-value":""),type:d?"text":"password"
                        }),e.jsx("span",{
                          className:"brd"
                        }),e.jsx("label",{
                          htmlFor:"repeatPassword",children:"Repeat New Password"
                        }),e.jsxs("button",{
                          type:"button",onClick:()=>g(!d),className:"password-icon",children:[d&&e.jsx(Ae,{
                            
                          }),!d&&e.jsx(Me,{
                            
                          })]
                        }),e.jsxs("div",{
                          className:"input-tooltip",children:[e.jsxs("p",{
                            className:C.length?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"Minimum length (8 characters):"
                            })," ",C.length?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          }),e.jsxs("p",{
                            className:C.uppercase?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"At least one uppercase letter:"
                            })," ",C.uppercase?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          }),e.jsxs("p",{
                            className:C.number?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"At least one number:"
                            })," ",C.number?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          }),e.jsxs("p",{
                            className:C.specialCharacter?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"At least one special character:"
                            })," ",C.specialCharacter?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          }),e.jsxs("p",{
                            className:C.matches?"compliant":"not-compliant",children:[e.jsx("span",{
                              children:"Passwords match:"
                            })," ",C.matches?e.jsx(ae,{
                              
                            }):e.jsx(de,{
                              
                            })]
                          })]
                        })]
                      }),h.repeatPassword&&e.jsxs("p",{
                        className:"errorMsgInput",children:[h.repeatPassword.message,e.jsx("button",{
                          type:"button",onClick:Y,children:"X"
                        })]
                      })]
                    })
                  })]
                }),e.jsxs("div",{
                  className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx("button",{
                    onClick:O,className:"btn btn-border",type:"button",children:e.jsx("span",{
                      className:"btn-text",children:"Cancel"
                    })
                  }),e.jsxs("button",{
                    className:"btn border-rotate "+(b?"":"disabled"),type:"submit",disabled:N||G,children:[N&&e.jsx("svg",{
                      className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                        cx:"50",cy:"50",r:"20"
                      })
                    }),e.jsx("span",{
                      className:"btn-text",children:N?"Validating...":"Confirm Password"
                    }),e.jsx(te,{
                      
                    })]
                  }),m.err&&e.jsx("p",{
                    className:"errorMsgInput mg-tp-5",children:m.errMsg
                  })]
                })]
              }),e.jsxs("div",{
                className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
                  className:"notice-title",children:[e.jsx(_e,{
                    
                  }),e.jsx("h6",{
                    className:"title-xs",children:"Important"
                  })]
                }),e.jsx("p",{
                  className:"description-xs mg-tp-5",children:"Your privacy and security are our top priorities."
                })]
              })]
            }),s&&e.jsx("div",{
              className:"popup-success-wrapper",children:e.jsxs("p",{
                className:"description-lg color-success mg-tp-10",children:["Your account password is changed. ",e.jsx(Ce,{
                  className:"color-success"
                })]
              })
            })]
          })]
        })
      })]
    })
  })
},
Ni=({
  setShowAccountPopup:t
})=>{
  const a=re(I=>I.user),
  [s,r]=i.useState(!1),
  [l,c]=i.useState(!1),
  [u,p]=i.useState({
    err:!1,errMsg:""
  }),
  d=fe({
    firstName:ke().optional().nullable(),lastName:ke().optional().nullable(),tempPassword:ia([Ms,Fe])
  }),
  {
    register:g,
    handleSubmit:m,
    formState:{
      errors:v,
      isValid:y,
      isSubmitting:x
    },
    watch:S,
    setError:w,
    getValues:h
  }
  =he({
    resolver:ue(d),defaultValues:{
      firstName:a.account_name??"",lastName:a.account_family??""
    }
  });
  S("firstName");
  const b=h("firstName");
  S("lastName");
  const N=h("lastName"),
  [o,j]=i.useState(!1),
  [B,D]=i.useState(Se),
  f=i.useRef(null);
  i.useEffect(()=>{
    if(o)return f.current=window.setInterval(()=>{
      D(I=>I-1),B===1&&j(!1)
    },1e3),()=>{
      f.current&&window.clearInterval(f.current)
    }
  },[o,B]);
  const[C,K]=i.useState(!1),
  [$,U]=i.useState({
    err:!1,errMsg:""
  });
  S("tempPassword");
  const W=h("tempPassword"),
  E=()=>{
    t(!1)
  };
  return e.jsx("div",{
    className:"popup-wrapper",children:e.jsxs("div",{
      className:"popup-inner",children:[e.jsx("button",{
        onClick:E,className:"popup-overlay",type:"button"
      }),e.jsx("div",{
        className:"popup-box",children:e.jsxs("div",{
          className:"popup-box-wrapper",children:[e.jsx("button",{
            onClick:E,className:"popup-close",type:"button",children:e.jsx(ye,{
              
            })
          }),e.jsxs("div",{
            className:"content-wrapper",style:{
              maxWidth:"400px"
            },children:[e.jsx("h4",{
              className:"title-xlg",children:"Modify Account Details"
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"Easily update your account information, including personal details. Ensure your profile is current with our user-friendly interface"
            }),!s&&e.jsxs("div",{
              className:"popup-formWrapper mg-tp-10",children:[e.jsxs("form",{
                onSubmit:m(async I=>{
                  const F=await chrome.runtime.sendMessage({
                    action:"updateExCustomerDetails",userData:{
                      firstName:I.firstName,lastName:I.lastName,username:a.username_api,xusername:a.username_api,password:I.tempPassword,token:a.token,xtoken:a.token,ck:a.clientKeyID,cs:a.secretKeyID
                    }
                  });if(F?.valid&&F.data?.data?.meta_data?.subscription_end_date)a.account_name=F.data.data.first_name,a.account_family=F.data.data.last_name,a.token=F?.data.headers.token,a.subscriptionStatus=F.data.data.meta_data.subscription_activated,a.subscriptionStartDate=F.data.data.meta_data.subscription_start_date,a.subscriptionExpireDate=F.data.data.meta_data.subscription_end_date,a.lastFDR=new Date().toString(),chrome.storage.local.set({
                    user:JSON.stringify(a)
                  }),p({
                    err:!1,errMsg:""
                  }),r(!0);else{
                    let _=F?.error?.errorDescription?.trim();F?.error?.errorCode&&F?.error.errorCode===402&&(_+=" Token updated, please try again.",a.token=F?.error.headers.token,chrome.storage.local.set({
                      user:JSON.stringify(a)
                    })),F?.error?.errorCode>200&&F?.error.errorCode<500?(_=_===""?"Unknown Error. please try again":_,F?.error?.errorCode===422?(w("tempPassword",{
                      type:"manual",message:_
                    }),p({
                      err:!1,errMsg:""
                    })):p({
                      err:!0,errMsg:_||"Unknown Error"
                    })):(_=_&&_!==""?_:"Could not connect. Please try again",p({
                      err:!0,errMsg:_||"Unknown Error"
                    }))
                  }
                }),children:[e.jsxs("div",{
                  className:"lw-row no-wrap-until-mobile",style:{
                    gap:"10px"
                  },children:[e.jsxs("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:[e.jsx("h5",{
                      className:"title-xs",children:"First Name"
                    }),e.jsxs("div",{
                      className:"inputWrapper mg-tp-5 "+(v.firstName?"inputError":""),children:[e.jsxs("div",{
                        className:"input-box",children:[e.jsx("input",{
                          ...g("firstName"),disabled:x,id:"firstName",className:b&&b.trim()!==""?"has-value":"",type:"text"
                        }),e.jsx("span",{
                          className:"brd"
                        }),e.jsx("label",{
                          htmlFor:"firstName",children:"First Name"
                        })]
                      }),v.firstName&&e.jsxs("p",{
                        className:"errorMsgInput top",children:[v.firstName.message,e.jsx("button",{
                          type:"button",onClick:Y,children:"X"
                        })]
                      })]
                    })]
                  }),e.jsxs("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:[e.jsx("h5",{
                      className:"title-xs",children:"Last Name"
                    }),e.jsxs("div",{
                      className:"inputWrapper mg-tp-5 "+(v.lastName?"inputError":""),children:[e.jsxs("div",{
                        className:"input-box",children:[e.jsx("input",{
                          ...g("lastName"),disabled:x,id:"lastName",className:N&&N.trim()!==""?"has-value":"",type:"text"
                        }),e.jsx("span",{
                          className:"brd"
                        }),e.jsx("label",{
                          htmlFor:"lastName",children:"Last Name"
                        })]
                      }),v.lastName&&e.jsxs("p",{
                        className:"errorMsgInput top",children:[v.lastName.message,e.jsx("button",{
                          type:"button",onClick:Y,children:"X"
                        })]
                      })]
                    })]
                  })]
                }),e.jsxs("div",{
                  className:"lw-row no-wrap-until-mobile mg-tp-10",style:{
                    gap:"10px",alignItems:"flex-end"
                  },children:[e.jsx("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:e.jsxs("div",{
                      className:"inputWrapper "+(v.tempPassword?"inputError":""),children:[e.jsx("div",{
                        children:e.jsx("h5",{
                          className:"title-xs",children:"Account Password"
                        })
                      }),e.jsxs("div",{
                        className:"input-box",children:[e.jsx("input",{
                          ...g("tempPassword"),disabled:x||C,id:"tempPassword",className:"mg-tp-5 "+(W&&W.trim()!==""?"has-value":""),type:l?"text":"password"
                        }),e.jsx("span",{
                          className:"brd"
                        }),e.jsx("label",{
                          htmlFor:"tempPassword",children:"Password"
                        }),e.jsxs("button",{
                          type:"button",onClick:()=>c(!l),className:"password-icon",children:[l&&e.jsx(Ae,{
                            
                          }),!l&&e.jsx(Me,{
                            
                          })]
                        })]
                      }),v.tempPassword&&e.jsxs("p",{
                        className:"errorMsgInput",children:[v.tempPassword.message,e.jsx("button",{
                          type:"button",onClick:Y,children:"X"
                        })]
                      })]
                    })
                  }),e.jsxs("div",{
                    className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-12",children:[!o&&e.jsx("button",{
                      onClick:async I=>{
                        I.preventDefault(),K(!0);const F=await chrome.runtime.sendMessage({
                          action:"sendTempPassforActiveUsers",userData:{
                            email:a.email,username:a.username_account,token:a.token
                          }
                        });if(F?.valid)U({
                          err:!1,errMsg:""
                        }),a.token=F?.data.headers.token,chrome.storage.local.set({
                          user:JSON.stringify(a)
                        }),D(Se),j(!0);else{
                          j(!1);let _=F?.error.errorDescription.trim();F?.error.errorCode&&F?.error.errorCode<500&&(a.token=F?.error.headers.token,chrome.storage.local.set({
                            user:JSON.stringify(a)
                          })),_=F?.error.errorCode>200&&F?.error.errorCode<500?_===""?"Unknown Error. please try again":_:_===""?"Could not connect. Please try again":_,U({
                            err:!0,errMsg:_
                          })
                        }
                        K(!1)
                      },className:"btn btn-border",disabled:x||C,type:"button",children:e.jsx("span",{
                        className:"btn-text",children:C?" Sending...":" Send Temporary Password"
                      })
                    }),$.err&&e.jsxs("p",{
                      className:"errorMsgInput",children:[$.errMsg," Try again"]
                    }),o&&e.jsxs("span",{
                      className:"resendTempPassCounter mg-tp-20",children:[" Resend in ",B," seconds"]
                    })]
                  })]
                }),e.jsxs("div",{
                  className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx("button",{
                    onClick:E,className:"btn btn-border",type:"button",children:e.jsx("span",{
                      className:"btn-text",children:"Cancel"
                    })
                  }),e.jsxs("button",{
                    className:"btn border-rotate "+(y?"":"disabled"),type:"submit",disabled:x,children:[x&&e.jsx("svg",{
                      className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                        cx:"50",cy:"50",r:"20"
                      })
                    }),e.jsx("span",{
                      className:"btn-text",children:x?"Validating...":"Save"
                    }),e.jsx(te,{
                      
                    })]
                  }),u.err&&e.jsx("p",{
                    className:"errorMsgInput mg-tp-5",children:u.errMsg
                  })]
                })]
              }),e.jsxs("div",{
                className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
                  className:"notice-title",children:[e.jsx(_e,{
                    
                  }),e.jsx("h6",{
                    className:"title-xs",children:"Important"
                  })]
                }),e.jsx("p",{
                  className:"description-xs mg-tp-5",children:"Your privacy and security are our top priorities."
                })]
              })]
            }),s&&e.jsx("div",{
              className:"popup-success-wrapper",children:e.jsxs("p",{
                className:"description-lg color-success mg-tp-10",children:["Your account details are saved. ",e.jsx(Ce,{
                  className:"color-success"
                })]
              })
            })]
          })]
        })
      })]
    })
  })
},
yi=({
  isCustomerLoaded:t,isCustomerLoading:a,errCustomerLoading:s,getCustomer:r
})=>{
  const l=re(y=>y.user),
  [c,u]=i.useState(!1),
  [p,d]=i.useState(!1),
  [g,m]=i.useState(!1),
  v=na(l.subscriptionExpireDate.toString());
  return e.jsx("div",{
    className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
      className:"blerpify-profile options-box",children:e.jsxs("div",{
        className:"box-wrapper relative-position",children:[e.jsxs("div",{
          className:"heading-box-wrapper",children:[a&&e.jsx("div",{
            className:"skeleton",style:{
              position:"absolute",zIndex:0,left:0,top:0,width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"15px"
            },children:e.jsx("p",{
              className:"description-md",children:"Loading..."
            })
          }),e.jsx("h3",{
            className:"title-lg",children:"Account Profile"
          }),e.jsx("div",{
            className:"heading-icon-box",children:!a&&e.jsx("button",{
              onClick:()=>r(),type:"button",title:"Refresh Account",className:"btn btn-round btn-white icon-only",children:e.jsx(aa,{
                className:"btn-icon"
              })
            })
          })]
        }),s.hasErr&&e.jsx("p",{
          className:"errorMsgBox mg-tp-10",children:s.errMsg
        }),t&&!a&&!s.hasErr&&e.jsxs(e.Fragment,{
          children:[e.jsxs("div",{
            className:"flex-box mg-tp-10",children:[e.jsxs("div",{
              children:[e.jsx("h4",{
                className:"title-xs",children:"Name"
              }),e.jsx("p",{
                className:"description-md mg-tp-5",children:l.account_name?.trim()!==""?l.account_name?.trim():"-"
              })]
            }),e.jsxs("div",{
              children:[e.jsx("h4",{
                className:"title-xs",children:"Family"
              }),e.jsx("p",{
                className:"description-md mg-tp-5",children:l.account_family?.trim()!==""?l.account_family.trim():"-"
              })]
            }),!a&&!s.hasErr&&e.jsx("button",{
              onClick:()=>m(!0),type:"button",className:"btn btn-round btn-white icon-only",title:"Modify Account Details",children:e.jsx(sa,{
                className:"btn-icon"
              })
            }),g&&e.jsx(Ni,{
              setShowAccountPopup:m
            })]
          }),e.jsx("div",{
            className:"lw-row mg-tp-10",children:e.jsxs("div",{
              className:"lw-col-md-12 mg-tp-10 lw-col-sm-12 lw-col-xs-12",children:[e.jsxs("div",{
                className:"heading-box-wrapper",children:[e.jsx("h4",{
                  className:"title-xs",children:"Email"
                }),e.jsxs("div",{
                  className:"heading-icon-box",children:[!a&&!s.hasErr&&e.jsx("button",{
                    onClick:()=>u(!0),type:"button",className:"btn btn-round btn-white icon-only",title:"Change Email",children:e.jsx(ur,{
                      className:"btn-icon"
                    })
                  }),c&&e.jsx(bi,{
                    setShowEmailPopup:u
                  }),!a&&!s.hasErr&&e.jsx("button",{
                    onClick:()=>d(!0),type:"button",className:"btn btn-round btn-white icon-only",title:"Change Password",children:e.jsx(yt,{
                      className:"btn-icon"
                    })
                  }),p&&e.jsx(vi,{
                    setShowPasswordPopup:d
                  })]
                })]
              }),e.jsx("p",{
                className:"description-md",children:l.email?.trim()!==""?Et(l.email.trim()):"-"
              })]
            })
          }),e.jsx("div",{
            className:"lw-row mg-tp-10",children:e.jsxs("div",{
              className:"lw-col-md-12 mg-tp-10 lw-col-sm-12 lw-col-xs-12",children:[e.jsxs("p",{
                className:"description-md",children:["Registered on: ",Te(l.subscriptionStartDate.toString())?.toDateString()]
              }),e.jsxs("p",{
                className:"description-md",children:[e.jsx("span",{
                  children:"Subscription End:"
                })," ",e.jsx("span",{
                  className:`${v&&"color-"+v.status
                  }`,children:Te(l.subscriptionExpireDate.toString())?.toDateString()
                })]
              })]
            })
          })]
        })]
      })
    })
  })
},
fi=({
  isFreelancerLoaded:t,isFreelancerLoading:a,connectionFreelancerErr:s
})=>{
  const r=re(l=>l.user);
  return e.jsx("div",{
    className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
      className:"freelancer-profile options-box",children:e.jsxs("div",{
        className:"box-wrapper relative-position",children:[a&&e.jsx("div",{
          className:"skeleton",style:{
            position:"absolute",zIndex:0,left:0,top:0,width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"15px"
          },children:e.jsx("p",{
            className:"description-md",children:"Loading..."
          })
        }),e.jsx("div",{
          className:"heading-box-wrapper",children:e.jsx("h3",{
            className:"title-lg",children:"Freelancer Achievements"
          })
        }),s.err&&e.jsx("p",{
          className:"errorMsgBox mg-tp-10",children:s.errMsg
        }),t&&!a&&!s.err&&e.jsx("div",{
          className:"freelancer-profile-details",children:e.jsx("div",{
            className:"profile-badges",children:e.jsx("div",{
              className:"lw-row mg-tp-10",children:r.freelancer_details.badges.map(l=>e.jsxs("div",{
                className:"badge lw-col-md-3 lw-col-sm-6 lw-col-xs-12",style:{
                  padding:"10px 20px 10px 0"
                },children:[e.jsx("p",{
                  className:"title-xs title-normal-weight",children:l.description
                }),e.jsx("p",{
                  className:"description-xs mg-tp-5",children:Bt(l.time_awarded,!1)
                })]
              },l.id))
            })
          })
        })]
      })
    })
  })
},
wi=()=>{
  const t=re(h=>h.user),
  a=je(h=>h.freelancerAPI),
  {
    isCustomerLoaded:s,
    setCustomerLoaded:r,
    isFreelancerLoaded:l,
    setFreelancerLoaded:c
  }
  =Dt(),
  [u,p]=i.useState(!1),
  [d,g]=i.useState({
    hasErr:!1,errMsg:""
  }),
  m=i.useCallback(async()=>{
    if(t.userUpdating)return;p(!0),g({
      hasErr:!1,errMsg:""
    });const h=await chrome.runtime.sendMessage({
      action:"getCustomerInfo",userData:{
        username:t.username_api,token:t.token,ck:t.clientKeyID,cs:t.secretKeyID
      }
    });if(h.valid&&h.data?.data?.meta_data?.subscription_end_date){
      const b=t.subscriptionExpireDate.toString(),N=t.clientKeyID+t.secretKeyID,o=await ds(b,N),j={
        ...t,username_account:h?.data.data.username,email:h?.data.data.email,account_id:h?.data.data.id,account_name:h.data.data.first_name,account_family:h.data.data.last_name,token:h?.data.headers.token,subscriptionStatus:h.data.data.meta_data.subscription_activated,subscriptionStartDate:h.data.data.meta_data.subscription_start_date,subscriptionExpireDate:h.data.data.meta_data.subscription_end_date,lastFDR:new Date().toString(),userSig:o
      };chrome.storage.local.set({
        user:JSON.stringify(j)
      }),r(!0)
    }
    else{
      let b=h?.error?.errorDescription;b&&b!==""||(b="Connection Error. Please Try Again"),g({
        hasErr:!0,errMsg:b
      }),h?.error?.errorCode<500&&(t.token=h.error.headers.token,chrome.storage.local.set({
        user:JSON.stringify(t)
      }))
    }
    p(!1)
  },[s]),
  [v,y]=i.useState(!1),
  [x,S]=i.useState({
    err:!1,errMsg:""
  }),
  w=i.useCallback(async()=>{
    y(!0),S({
      err:!1,errMsg:""
    });const h=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:a,url:As
    });if(h?.valid)c(!0);else{
      let b=h?.error.errorDescription.trim();S({
        err:!0,errMsg:b
      })
    }
    y(!1)
  },[l]);
  return i.useEffect(()=>{
    v||l||w(),t?.lastFDR&&!ua(t.lastFDR)?r(!0):!ua(t.lastFDR)||u||s||m()
  },[t,a]),
  e.jsx("div",{
    className:"content-section",children:e.jsxs("div",{
      className:"content-wrapper options-page-content",children:[e.jsxs("div",{
        className:"lw-row no-wrap",style:{
          gap:"30px"
        },children:[e.jsx(yi,{
          isCustomerLoaded:s,isCustomerLoading:u,errCustomerLoading:d,getCustomer:m
        }),e.jsx(ji,{
          isFreelancerLoaded:l,isFreelancerLoading:v,connectionFreelancerErr:x,setConnectionFreelancerErr:S,getFreelancer:w
        })]
      }),e.jsx("div",{
        className:"lw-row",children:e.jsx(fi,{
          isFreelancerLoaded:l,isFreelancerLoading:v,connectionFreelancerErr:x
        })
      })]
    })
  })
};
function Aa(t){
  return Ee({
    attr:{
      viewBox:"0 0 24 24"
    },child:[{
      tag:"circle",attr:{
        cx:"12",cy:"12",r:"3"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M13 4.069V2h-2v2.069A8.008 8.008 0 0 0 4.069 11H2v2h2.069A8.007 8.007 0 0 0 11 19.931V22h2v-2.069A8.007 8.007 0 0 0 19.931 13H22v-2h-2.069A8.008 8.008 0 0 0 13 4.069zM12 18c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6z"
      },child:[]
    }]
  })(t)
}
function Ci(t){
  return Ee({
    attr:{
      viewBox:"0 0 24 24"
    },child:[{
      tag:"path",attr:{
        d:"M19.965 8.521C19.988 8.347 20 8.173 20 8c0-2.379-2.143-4.288-4.521-3.965C14.786 2.802 13.466 2 12 2s-2.786.802-3.479 2.035C6.138 3.712 4 5.621 4 8c0 .173.012.347.035.521C2.802 9.215 2 10.535 2 12s.802 2.785 2.035 3.479A3.976 3.976 0 0 0 4 16c0 2.379 2.138 4.283 4.521 3.965C9.214 21.198 10.534 22 12 22s2.786-.802 3.479-2.035C17.857 20.283 20 18.379 20 16c0-.173-.012-.347-.035-.521C21.198 14.785 22 13.465 22 12s-.802-2.785-2.035-3.479z"
      },child:[]
    }]
  })(t)
}
function ki(t){
  return Ee({
    attr:{
      viewBox:"0 0 1024 1024"
    },child:[{
      tag:"path",attr:{
        d:"M360 184h-8c4.4 0 8-3.6 8-8v8h304v-8c0 4.4 3.6 8 8 8h-8v72h72v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80h72v-72zm504 72H160c-17.7 0-32 14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zM731.3 840H292.7l-24.2-512h487l-24.2 512z"
      },child:[]
    }]
  })(t)
}
function Si(t){
  return Ee({
    attr:{
      viewBox:"0 0 1024 1024"
    },child:[{
      tag:"path",attr:{
        d:"M608 112c-167.9 0-304 136.1-304 304 0 70.3 23.9 135 63.9 186.5L255.8 713.6l-62.3-62.3c-3.148-3.08-8.252-3.08-11.4 0l-39.8 39.8c-3.08 3.148-3.08 8.252 0 11.4l62.3 62.3-44.9 44.9-62.3-62.3c-3.148-3.08-8.252-3.08-11.4 0l-39.8 39.8c-3.08 3.148-3.08 8.252 0 11.4l110.3 111.2c3.1 3.1 8.2 3.1 11.3 0l253.6-253.6A304.1 304.1 0 0 0 608 720c167.9 0 304-136.1 304-304S775.9 112 608 112m161.2 465.2C726.2 620.3 668.9 644 608 644s-118.2-23.7-161.2-66.8C403.7 534.2 380 476.9 380 416s23.7-118.2 66.8-161.2c43-43.1 100.3-66.8 161.2-66.8s118.2 23.7 161.2 66.8c43.1 43 66.8 100.3 66.8 161.2s-23.7 118.2-66.8 161.2"
      },child:[]
    }]
  })(t)
}
function _i(t){
  return Ee({
    attr:{
      viewBox:"0 0 16 16",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        fillRule:"evenodd",clipRule:"evenodd",d:"M3.60962 12.6877L11.6096 2.68765L12.3905 3.31235L4.39049 13.3123L3.60962 12.6877Z"
      },child:[]
    },{
      tag:"path",attr:{
        fillRule:"evenodd",clipRule:"evenodd",d:"M4.5 6.5C3.67157 6.5 3 5.82843 3 5C3 4.17157 3.67157 3.5 4.5 3.5C5.32843 3.5 6 4.17157 6 5C6 5.82843 5.32843 6.5 4.5 6.5ZM4.5 7.5C5.88071 7.5 7 6.38071 7 5C7 3.61929 5.88071 2.5 4.5 2.5C3.11929 2.5 2 3.61929 2 5C2 6.38071 3.11929 7.5 4.5 7.5Z"
      },child:[]
    },{
      tag:"path",attr:{
        fillRule:"evenodd",clipRule:"evenodd",d:"M11.5 12.5C10.6716 12.5 10 11.8284 10 11C10 10.1716 10.6716 9.5 11.5 9.5C12.3284 9.5 13 10.1716 13 11C13 11.8284 12.3284 12.5 11.5 12.5ZM11.5 13.5C12.8807 13.5 14 12.3807 14 11C14 9.61929 12.8807 8.5 11.5 8.5C10.1193 8.5 9 9.61929 9 11C9 12.3807 10.1193 13.5 11.5 13.5Z"
      },child:[]
    }]
  })(t)
}
function fs(t){
  return Ee({
    attr:{
      viewBox:"0 0 16 16",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M15 4h-5V3h5v1zm-1 3h-2v1h2V7zm-4 0H1v1h9V7zm2 6H1v1h11v-1zm-5-3H1v1h6v-1zm8 0h-5v1h5v-1zM8 2v3H1V2h7zM7 3H2v1h5V3z"
      },child:[]
    }]
  })(t)
}
const Pi=({
  freelancerCurrencies:t,freelancerCurrenciesLoading:a,freelancerCurrenciesLoaded:s,freelancerCurrenciesErr:r
})=>{
  const l=je(n=>n.freelancerAPI),
  c=re(n=>n.user),
  [u,p]=i.useState(null),
  [d,g]=i.useState(null),
  [m,v]=i.useState(xa),
  [y,x]=i.useState(!1),
  [S,w]=i.useState(!1),
  [h,b]=i.useState(!1),
  [N,o]=i.useState(!1),
  [j,B]=i.useState({
    hasErr:!1,errMsg:""
  }),
  [D,f]=i.useState({
    hasErr:!1,errMsg:""
  }),
  C=i.useCallback(async()=>{
    x(!0);const n=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:l,url:As
    });if(n?.valid)B({
      hasErr:!1,errMsg:""
    }),w(!0),p(n.data.result.jobs);else{
      const k=n?.error.errorDescription.trim();B({
        hasErr:!0,errMsg:k
      })
    }
    x(!1)
  },[l]);
  i.useEffect(()=>{
    u||S||y||C()
  },[u,S,C]),
  i.useEffect(()=>{
    u&&c.freelancer_details?.preferred_freelancer===!1&&v(xa.filter(n=>n!=="pf_only"))
  },[u]);
  const K=i.useCallback(async()=>{
    b(!0);const n=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:l,url:Ft
    });if(n?.valid)f({
      hasErr:!1,errMsg:""
    }),o(!0),g(n.data.result.countries);else{
      const k=n?.error.errorDescription.trim();f({
        hasErr:!0,errMsg:k
      })
    }
    b(!1)
  },[l]);
  i.useEffect(()=>{
    d||N||h||K()
  },[d,N,K]);
  const[$,U]=i.useState({
    saved:!1,type:null
  }),
  [W,E]=i.useState(xs),
  {
    control:I,
    handleSubmit:F,
    getValues:_,
    setValue:L,
    formState:{
      isValid:G
    }
  }
  =he({
    defaultValues:W,resolver:ue(Lt)
  }),
  [q,Z]=i.useState(""),
  T=i.useRef(null),
  [O,H]=i.useState(""),
  X=i.useRef(null),
  [ee,ms]=i.useState(""),
  hs=i.useRef(null),
  [ve,Xe]=i.useState(""),
  P=i.useRef(null),
  [A,J]=i.useState(""),
  z=i.useRef(null),
  [se,oe]=i.useState(u?.map(n=>n.id)||[]),
  [pe,Pe]=i.useState(d?.map(n=>n.code)||[]),
  [qe,Qe]=i.useState(Rs.map(n=>n.code)),
  [Ve,es]=i.useState(t?.map(n=>n.id)||[]),
  [Be,Ke]=i.useState(d?.map(n=>n.code)||[]),
  [ss,Bs]=i.useState(!1),
  [as,Ds]=i.useState(!1),
  [ze,tt]=i.useState(!1),
  [Fs,rt]=i.useState(!1),
  [Ls,it]=i.useState(!1);
  i.useEffect(()=>{
    chrome.storage.local.get("queryConditions",function(n){
      let k;k=n.queryConditions?JSON.parse(n.queryConditions):xs,E(k),Object.entries(k).forEach(([M,Q])=>{
        L(M,Q)
      })
    })
  },[L]),
  i.useEffect(()=>{
    u&&oe(u.filter(n=>n.name.toLowerCase().includes(q.toLowerCase())).map(n=>n.id))
  },[q,u]),
  i.useEffect(()=>{
    d&&Pe(d.filter(n=>n.name.toLowerCase().includes(O.toLowerCase())).map(n=>n.code))
  },[O,d]),
  i.useEffect(()=>{
    const n=ee.toLowerCase();Qe(Rs.filter(k=>k.name.toLowerCase().includes(n)||k.code.toLowerCase().includes(n)).map(k=>k.code))
  },[ee]),
  i.useEffect(()=>{
    t&&es(t.filter(n=>n.name.toLowerCase().includes(ve.toLowerCase())||n.code.toLowerCase().includes(ve.toLowerCase())).map(n=>n.id))
  },[ve,t]),
  i.useEffect(()=>{
    d&&Ke(d.filter(n=>n.name.toLowerCase().includes(A.toLowerCase())).map(n=>n.code))
  },[A,d]);
  const ce=(n,k,M)=>{
    const Q=n.target.value,
    xe=Q?.trim()===""?null:M?parseFloat(n.target.value):Math.round(parseFloat(Q)),
    Os=xe===null?null:M?xe.toString().replace(/[^0-9.]/g,"").replace(/(\..*?)\..+/g,"$1"):xe.toString().replace(/\D/g,""),
    pa=Os===null||Os?.trim()===""?null:Number(Os);
    k.onChange(pa),
    L(k.name,pa)
  };
  return e.jsx("div",{
    className:"options-box",children:e.jsxs("div",{
      children:[e.jsxs("div",{
        className:"box-wrapper",children:[e.jsxs("div",{
          className:"flex-box",children:[e.jsx("h3",{
            className:"title-lg",children:"Project Filter Settings"
          }),e.jsxs("div",{
            className:"flex-box tutorial-box",children:[e.jsx("p",{
              className:"description-md",children:"Tutorial"
            }),e.jsxs("a",{
              className:"tutorial-btn",href:"https://www.youtube.com/watch?v=CAnIb_m5jCc",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("video",{
                src:"/testi.mp4",autoPlay:!0,loop:!0,muted:!0,playsInline:!0,className:"tutorial-video"
              }),e.jsx(ta,{
                className:"play-icon"
              })]
            })]
          })]
        }),e.jsxs("div",{
          className:"noticeWrapper mg-tp-10",children:[e.jsxs("div",{
            className:"notice-title",children:[e.jsx(_e,{
              
            }),e.jsx("h6",{
              className:"title-xs",children:"Important"
            })]
          }),e.jsx("p",{
            className:"description-xs mg-tp-10",children:"Leave checkboxes unchecked and inputs empty to select all options by default. Only Select those or fill in the inputs that matter for filtering. (Do not select all options in a single filter category)"
          })]
        }),(y||h||a)&&e.jsxs("div",{
          className:"loader-box mg-tp-20",children:[e.jsx("svg",{
            className:"el-loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("p",{
            className:"description-md",children:"Loading settings..."
          })]
        }),(j.hasErr||D.hasErr||r.hasErr)&&e.jsxs("div",{
          className:"mg-tp-20",children:[j.hasErr&&e.jsx("p",{
            className:"errorMsgBox",children:j.errMsg
          }),D.hasErr&&e.jsx("p",{
            className:"errorMsgBox",children:D.errMsg
          }),r.hasErr&&e.jsx("p",{
            className:"errorMsgBox",children:r.errMsg
          })]
        })]
      }),S&&N&&s&&e.jsxs("form",{
        onSubmit:F(n=>{
          const k={
            ...n,query:n.query&&n.query?.trim()!==""?n.query?.trim().replace(/\s+/g," "):null,include_query:n.include_query.filter(Q=>Q.trim()!=="").map(Q=>Q.trim().replace(/\s+/g," ")),exclude_query:n.exclude_query.filter(Q=>Q.trim()!=="").map(Q=>Q.trim().replace(/\s+/g," ")),include_or_search_query:n.include_or_search_query.filter(Q=>Q.trim()!=="").map(Q=>Q.trim().replace(/\s+/g," ")),exclude_or_search_query:n.exclude_or_search_query.filter(Q=>Q.trim()!=="").map(Q=>Q.trim().replace(/\s+/g," "))
          },M={
            ...W,...k
          };chrome.storage.local.set({
            queryConditions:JSON.stringify(M)
          },()=>{
            U({
              saved:!0,type:"success"
            }),setTimeout(()=>U({
              saved:!1,type:null
            }),3e3)
          })
        }),children:[e.jsxs("div",{
          className:"lw-row",children:[e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("h5",{
                className:"title-sm",children:"Project type"
              }),e.jsx("div",{
                className:"input-group mg-tp-10",children:Wa.map(n=>e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:I,name:"project_types",render:({
                      field:k
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",value:n,checked:k.value.includes(n),onChange:({
                        target:M
                      })=>{
                        M.checked?k.onChange([...k.value,n]):k.onChange(k.value.filter(Q=>Q!==n))
                      }
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg capitalLetter",children:n
                    })
                  })]
                },n))
              })]
            }),e.jsxs("div",{
              className:"inputWrapper mg-tp-40",children:[e.jsx("div",{
                className:"input-group",children:e.jsxs("label",{
                  className:"checkbox",children:[e.jsx(V,{
                    control:I,name:"bidOnLocalJobs",render:({
                      field:n
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:n.value??!1,onChange:k=>n.onChange(k.target.checked?k.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"title-sm",children:"Bid On Local Jobs"
                    })
                  })]
                })
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Selecting this option includes local projects, but you may be bidding on jobs outside your immediate area."
              })]
            }),e.jsxs("div",{
              className:"inputWrapper mg-tp-20",children:[e.jsx("div",{
                className:"input-group",children:e.jsxs("label",{
                  className:"checkbox",children:[e.jsx(V,{
                    control:I,name:"bidOnHireMe",render:({
                      field:n
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:n.value??!1,onChange:k=>n.onChange(k.target.checked?k.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"title-sm",children:"Bid On Hire Me Projects"
                    })
                  })]
                })
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Selecting this option includes 'Hire Me' projects directed to specific freelancers, which may result in bidding on jobs not intended for all freelancers."
              })]
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("h4",{
              className:"title-sm",children:"Fixed price"
            }),e.jsx(V,{
              control:I,name:"min_price",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:`inputWrapper ${k.invalid?"inputError":""
                } mg-tp-10`,children:[e.jsxs("div",{
                  className:"input-box",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(us,{
                      
                    })
                  }),e.jsx("div",{
                    className:"simple-icon",children:e.jsx("span",{
                      className:"description-xs",children:"USD"
                    })
                  }),e.jsx("input",{
                    type:"number",id:"min_price",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",...n,value:n.value??"",onChange:M=>ce(M,n,!0),onInput:M=>ce(M,n,!0)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"min_price",children:"Min Price"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsx(V,{
              control:I,name:"max_price",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:`inputWrapper ${k.invalid?"inputError":""
                } mg-tp-10`,children:[e.jsxs("div",{
                  className:"input-box",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(us,{
                      
                    })
                  }),e.jsx("div",{
                    className:"simple-icon",children:e.jsx("span",{
                      className:"description-xs",children:"USD"
                    })
                  }),e.jsx("input",{
                    type:"number",id:"max_price",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",...n,value:n.value??"",onChange:M=>ce(M,n,!0),onInput:M=>ce(M,n,!0)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"max_price",children:"Max Price"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"Enter in USD, Project budget will be converted to USD (e.g., 250 - 750 AED becomes approximately 68 - 204 USD)."
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("h4",{
              className:"title-sm",children:"Hourly rate"
            }),e.jsx(V,{
              control:I,name:"min_hourly_rate",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:`inputWrapper ${k.invalid?"inputError":""
                } mg-tp-10`,children:[e.jsxs("div",{
                  className:"input-box",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(us,{
                      
                    })
                  }),e.jsx("div",{
                    className:"simple-icon",children:e.jsx("span",{
                      className:"description-xs",children:"USD"
                    })
                  }),e.jsx("input",{
                    type:"number",id:"min_hourly_rate",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",...n,value:n.value??"",onChange:M=>ce(M,n,!0),onInput:M=>ce(M,n,!0)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"min_hourly_rate",children:"Min Price"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsx(V,{
              control:I,name:"max_hourly_rate",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:`inputWrapper ${k.invalid?"inputError":""
                } mg-tp-10`,children:[e.jsxs("div",{
                  className:"input-box",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(us,{
                      
                    })
                  }),e.jsx("div",{
                    className:"simple-icon",children:e.jsx("span",{
                      className:"description-xs",children:"USD"
                    })
                  }),e.jsx("input",{
                    type:"number",id:"max_hourly_rate",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",...n,value:n.value??"",onChange:M=>ce(M,n,!0),onInput:M=>ce(M,n,!0)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"max_hourly_rate",children:"Max Price"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"Enter in USD, Project hourly rate will be converted to USD (e.g., 10 - 15 AED becomes approximately 2.72 - 4 USD)."
            })]
          }),e.jsx("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("h5",{
                className:"title-sm",children:"Listing type"
              }),e.jsx("div",{
                className:"input-group mg-tp-10",children:m.map(n=>e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:I,name:"project_upgrades",render:({
                      field:k
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",value:n,checked:k.value.includes(n),onChange:({
                        target:M
                      })=>{
                        M.checked?k.onChange([...k.value,n]):k.onChange(k.value.filter(Q=>Q!==n))
                      }
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg capitalLetter",children:Ot(n)
                    })
                  })]
                },n))
              })]
            })
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsxs("div",{
                className:"flex-heading",children:[e.jsx("h5",{
                  className:"title-sm",children:"Project Required Skills"
                }),e.jsxs("label",{
                  className:"checkbox small",children:[e.jsx("input",{
                    type:"checkbox",className:"checkbox__trigger",checked:ss,onChange:()=>Bs(!ss)
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-xs",children:"Checked"
                    })
                  })]
                })]
              }),e.jsxs("div",{
                className:"input-box",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx(Ba,{
                    
                  })
                }),q&&q.toString()!==""&&e.jsx("button",{
                  type:"button",onClick:()=>{
                    T?.current&&(T.current.value=""),Z("")
                  },className:"simple-icon",children:e.jsx(ie,{
                    stroke:"#e60278"
                  })
                }),e.jsx("input",{
                  ref:T,type:"text",value:q,onChange:n=>Z(n.target.value),id:"search_jobs",className:q&&q.toString()!==""?"has-value mg-tp-10":"mg-tp-10"
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"search_jobs",children:"Search skills..."
                })]
              })]
            }),e.jsx("div",{
              className:"inputWrapper",children:e.jsx("div",{
                className:"input-group max-scroll max-scroll-300 mg-tp-10",children:(ss?se.filter(n=>_("jobs").includes(n)):se).map(n=>{
                  const k=u?.find(M=>M.id===n);return e.jsxs("label",{
                    className:"checkbox mg-tp-5",children:[e.jsx(V,{
                      control:I,name:"jobs",render:({
                        field:M
                      })=>e.jsx("input",{
                        type:"checkbox",className:"checkbox__trigger",value:n,checked:M.value.includes(n),onChange:({
                          target:Q
                        })=>{
                          Q.checked?M.onChange([...M.value,n]):M.onChange(M.value.filter(xe=>xe!==n))
                        }
                      })
                    }),e.jsx("span",{
                      className:"checkbox__symbol",children:e.jsx("svg",{
                        "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                          d:"M4 14l8 7L24 7"
                        })
                      })
                    }),e.jsx("p",{
                      className:"checkbox__textwrapper",children:e.jsx("span",{
                        className:"description-lg capitalLetter",children:k?.name
                      })
                    })]
                  },n)
                })
              })
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsxs("div",{
                className:"flex-heading",children:[e.jsx("h5",{
                  className:"title-sm",children:"Project Languages"
                }),e.jsxs("label",{
                  className:"checkbox small",children:[e.jsx("input",{
                    type:"checkbox",className:"checkbox__trigger",checked:ze,onChange:()=>tt(!ze)
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-xs",children:"Checked"
                    })
                  })]
                })]
              }),e.jsxs("div",{
                className:"input-box",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx(ft,{
                    
                  })
                }),ee&&ee.toString()!==""&&e.jsx("button",{
                  type:"button",onClick:()=>{
                    X?.current&&(X.current.value=""),ms("")
                  },className:"simple-icon",children:e.jsx(ie,{
                    stroke:"#e60278"
                  })
                }),e.jsx("input",{
                  ref:hs,type:"text",value:ee,onChange:n=>ms(n.target.value),id:"searchLanguages",className:ee&&ee.toString()!==""?"has-value mg-tp-10":"mg-tp-10"
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"searchLanguages",children:"Search language..."
                })]
              })]
            }),e.jsx("div",{
              className:"inputWrapper",children:e.jsx("div",{
                className:"input-group max-scroll max-scroll-300 mg-tp-10",children:(ze?qe.filter(n=>_("languages").includes(n)):qe).map(n=>{
                  const k=Rs.find(M=>M.code===n);return e.jsxs("label",{
                    className:"checkbox mg-tp-5",children:[e.jsx(V,{
                      control:I,name:"languages",render:({
                        field:M
                      })=>e.jsx("input",{
                        type:"checkbox",className:"checkbox__trigger",value:n,checked:M.value.includes(n),onChange:({
                          target:Q
                        })=>{
                          Q.checked?M.onChange([...M.value,n]):M.onChange(M.value.filter(xe=>xe!==n))
                        }
                      })
                    }),e.jsx("span",{
                      className:"checkbox__symbol",children:e.jsx("svg",{
                        "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                          d:"M4 14l8 7L24 7"
                        })
                      })
                    }),e.jsx("p",{
                      className:"checkbox__textwrapper",children:e.jsxs("span",{
                        className:"description-lg capitalLetter",children:[k?.name," (",k?.code,")"]
                      })
                    })]
                  },n)
                })
              })
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsxs("div",{
                className:"flex-heading",children:[e.jsx("h5",{
                  className:"title-sm",children:"Project Currencies"
                }),e.jsxs("label",{
                  className:"checkbox small",children:[e.jsx("input",{
                    type:"checkbox",className:"checkbox__trigger",checked:Fs,onChange:()=>rt(!Fs)
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-xs",children:"Checked"
                    })
                  })]
                })]
              }),e.jsxs("div",{
                className:"input-box",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx(xr,{
                    
                  })
                }),ve&&ve.toString()!==""&&e.jsx("button",{
                  type:"button",onClick:()=>{
                    P?.current&&(P.current.value=""),Xe("")
                  },className:"simple-icon",children:e.jsx(ie,{
                    stroke:"#e60278"
                  })
                }),e.jsx("input",{
                  ref:P,type:"text",value:ve,onChange:n=>Xe(n.target.value),id:"searchCurrencies",className:ve&&ve.toString()!==""?"has-value mg-tp-10":"mg-tp-10"
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"searchCurrencies",children:"Search Currency..."
                })]
              })]
            }),e.jsx("div",{
              className:"inputWrapper",children:e.jsx("div",{
                className:"input-group max-scroll mg-tp-10",children:(Fs?Ve.filter(n=>_("currencies").includes(n)):Ve).map(n=>{
                  const k=t?.find(M=>M.id===n);return e.jsxs("label",{
                    className:"checkbox mg-tp-5",children:[e.jsx(V,{
                      control:I,name:"currencies",render:({
                        field:M
                      })=>e.jsx("input",{
                        type:"checkbox",className:"checkbox__trigger",value:n,checked:M.value.includes(n),onChange:({
                          target:Q
                        })=>{
                          Q.checked?M.onChange([...M.value,n]):M.onChange(M.value.filter(xe=>xe!==n))
                        }
                      })
                    }),e.jsx("span",{
                      className:"checkbox__symbol",children:e.jsx("svg",{
                        "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                          d:"M4 14l8 7L24 7"
                        })
                      })
                    }),e.jsx("p",{
                      className:"checkbox__textwrapper",children:e.jsxs("span",{
                        className:"description-lg capitalLetter",children:[k?.name," (",k?.code,")"]
                      })
                    })]
                  },n)
                })
              })
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx(V,{
              control:I,name:"maxBids",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:"inputWrapper "+(k.invalid?"inputError":""),children:[e.jsx("div",{
                  children:e.jsx("h5",{
                    className:"title-sm",children:"Max Bid Threshold"
                  })
                }),e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(wt,{
                      
                    })
                  }),n.value&&n.value.toString()!==""?e.jsx("button",{
                    type:"button",onClick:()=>{
                      L(n.name,null)
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }):"",e.jsx("input",{
                    type:"number",id:"maxBids",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",step:"1",...n,value:n.value??"",onChange:M=>ce(M,n,!1),onInput:M=>ce(M,n,!1)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"maxBids",children:"Max Bids"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"To bid on projects with fewer bids than a specified threshold, please set your desired bid limit. Bids exceeding this limit will be skipped to prioritize less competitive opportunities."
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx(V,{
              control:I,name:"bidOnOldProjectsMins",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:"inputWrapper "+(k.invalid?"inputError":""),children:[e.jsx("div",{
                  children:e.jsx("h5",{
                    className:"title-sm",children:"Projects Age (Minutes)"
                  })
                }),e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(Ct,{
                      
                    })
                  }),n.value&&n.value.toString()!==""?e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("bidOnOldProjectsMins",null)
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }):"",e.jsx("input",{
                    type:"number",id:"bidOnOldProjectsMins",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",step:"1",...n,value:n.value??"",onChange:M=>ce(M,n,!1),onInput:M=>ce(M,n,!1)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"bidOnOldProjectsMins",children:"Minutes"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"To filter for recent projects, specify the duration in minutes to determine project age during bidding (recommended minimum: 4 minutes). Leave blank to view all projects."
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("div",{
                children:e.jsxs("h5",{
                  className:"title-sm",children:["Keywords Filter ",e.jsx("span",{
                    className:"color-danger",children:"(Deprecated: Use Phrase Filter instead)"
                  })]
                })
              }),e.jsx(V,{
                control:I,name:"query",render:({
                  field:n
                })=>e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(Si,{
                      
                    })
                  }),n.value&&n.value.toString()!==""&&e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("query",null)
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }),e.jsx("input",{
                    type:"text",id:"query",className:n.value&&n.value.toString()!==""?"has-value":"",...n,value:n.value??""
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"query",children:"Keywords"
                  })]
                })
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Enter space-separated keywords to filter project names and descriptions based on all keywords (All keywords need to match)."
              })]
            }),e.jsxs("div",{
              className:"inputWrapper mg-tp-20",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"Phrase Filter (All phrases need to match)"
                })
              }),e.jsx(V,{
                control:I,name:"include_query",render:({
                  field:n
                })=>e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(fs,{
                      
                    })
                  }),n.value&&n.value.toString()!==""&&e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("include_query",[])
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }),e.jsx("textarea",{
                    id:"include_query",className:n.value&&n.value.toString()!==""?"has-value no-label":"no-label",...n,rows:4,placeholder:"Each line is one phrase",value:Array.isArray(n.value)?n.value.join(`
`):"",onChange:k=>n.onChange(k.target.value.split(`
`))
                  }),e.jsx("span",{
                    className:"brd"
                  })]
                })
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Enter phrases, one per line, to filter project names and descriptions (All phrases need to match)."
              })]
            }),e.jsxs("div",{
              className:"inputWrapper mg-tp-20",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"Phrase Filter (OR) - (Any phrase that match)"
                })
              }),e.jsx(V,{
                control:I,name:"include_or_search_query",render:({
                  field:n
                })=>e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(fs,{
                      
                    })
                  }),n.value&&n.value.toString()!==""&&e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("include_or_search_query",[])
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }),e.jsx("textarea",{
                    id:"include_or_search_query",className:n.value&&n.value.toString()!==""?"has-value no-label":"no-label",...n,rows:4,placeholder:"Each line is one phrase",value:Array.isArray(n.value)?n.value.join(`
`):"",onChange:k=>n.onChange(k.target.value.split(`
`))
                  }),e.jsx("span",{
                    className:"brd"
                  })]
                })
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Enter phrases, one per line. If any of these phrases are found in project names or descriptions, a bid will be placed. This allows for flexible searching based on any matching criteria (Any phrase that match)."
              })]
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"Exclude Phrase Filter (All phrases need to match)"
                })
              }),e.jsx(V,{
                control:I,name:"exclude_query",render:({
                  field:n
                })=>e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(fs,{
                      
                    })
                  }),n.value&&n.value.toString()!==""&&e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("exclude_query",[])
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }),e.jsx("textarea",{
                    id:"exclude_query",className:n.value&&n.value.toString()!==""?"has-value no-label":"no-label",...n,rows:4,placeholder:"Each line is one phrase",value:Array.isArray(n.value)?n.value.join(`
`):"",onChange:k=>n.onChange(k.target.value.split(`
`))
                  }),e.jsx("span",{
                    className:"brd"
                  })]
                })
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Enter phrases, one per line, to exclude bids by filtering project names and descriptions."
              })]
            }),e.jsxs("div",{
              className:"inputWrapper mg-tp-20",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"Exclude Phrase Filter (OR) - (Any phrase that match)"
                })
              }),e.jsx(V,{
                control:I,name:"exclude_or_search_query",render:({
                  field:n
                })=>e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(fs,{
                      
                    })
                  }),n.value&&n.value.toString()!==""&&e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("exclude_or_search_query",[])
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }),e.jsx("textarea",{
                    id:"exclude_or_search_query",className:n.value&&n.value.toString()!==""?"has-value no-label":"no-label",...n,rows:4,placeholder:"Each line is one phrase",value:Array.isArray(n.value)?n.value.join(`
`):"",onChange:k=>n.onChange(k.target.value.split(`
`))
                  }),e.jsx("span",{
                    className:"brd"
                  })]
                })
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Enter phrases, one per line. If any of these phrases are found in project names or descriptions, a bid will NOT be placed. This allows for flexible searching based on any matching criteria."
              })]
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("h5",{
              className:"title-lg mg-tp-10",children:"Project Owner Filter"
            }),e.jsx("hr",{
              className:"border-bm-light mg-tp-15"
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsxs("div",{
                className:"flex-heading",children:[e.jsx("h5",{
                  className:"title-sm",children:"Include Owner locations"
                }),e.jsxs("label",{
                  className:"checkbox small",children:[e.jsx("input",{
                    type:"checkbox",className:"checkbox__trigger",checked:as,onChange:()=>Ds(!as)
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-xs",children:"Checked"
                    })
                  })]
                })]
              }),e.jsxs("div",{
                className:"input-box",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx(Aa,{
                    
                  })
                }),O&&O.toString()!==""&&e.jsx("button",{
                  type:"button",onClick:()=>{
                    X?.current&&(X.current.value=""),H("")
                  },className:"simple-icon",children:e.jsx(ie,{
                    stroke:"#e60278"
                  })
                }),e.jsx("input",{
                  ref:X,type:"text",value:O,onChange:n=>H(n.target.value),id:"searchProjectCountries",className:O&&O.toString()!==""?"has-value mg-tp-10":"mg-tp-10"
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"searchProjectCountries",children:"Search location..."
                })]
              })]
            }),e.jsx("div",{
              className:"inputWrapper",children:e.jsx("div",{
                className:"input-group max-scroll max-scroll-300 mg-tp-10",children:(as?pe.filter(n=>_("project_countries").includes(n)):pe).map(n=>{
                  const k=d?.find(M=>M.code===n);return e.jsxs("label",{
                    className:"checkbox mg-tp-5",children:[e.jsx(V,{
                      control:I,name:"project_countries",render:({
                        field:M
                      })=>e.jsx("input",{
                        type:"checkbox",className:"checkbox__trigger",value:n,checked:M.value.includes(n),onChange:({
                          target:Q
                        })=>{
                          Q.checked?M.onChange([...M.value,n]):M.onChange(M.value.filter(xe=>xe!==n))
                        }
                      })
                    }),e.jsx("span",{
                      className:"checkbox__symbol",children:e.jsx("svg",{
                        "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                          d:"M4 14l8 7L24 7"
                        })
                      })
                    }),e.jsx("p",{
                      className:"checkbox__textwrapper",children:e.jsx("span",{
                        className:"description-lg capitalLetter",children:k?.name
                      })
                    })]
                  },n)
                })
              })
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsxs("div",{
                className:"flex-heading",children:[e.jsx("h5",{
                  className:"title-sm",children:"Exclude Owner locations"
                }),e.jsxs("label",{
                  className:"checkbox small",children:[e.jsx("input",{
                    type:"checkbox",className:"checkbox__trigger",checked:Ls,onChange:()=>it(!Ls)
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-xs",children:"Checked"
                    })
                  })]
                })]
              }),e.jsxs("div",{
                className:"input-box",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx(Aa,{
                    
                  })
                }),A&&A.toString()!==""&&e.jsx("button",{
                  type:"button",onClick:()=>{
                    z?.current&&(z.current.value=""),J("")
                  },className:"simple-icon",children:e.jsx(ie,{
                    stroke:"#e60278"
                  })
                }),e.jsx("input",{
                  ref:z,type:"text",value:A,onChange:n=>J(n.target.value),id:"searchExcludeCountries",className:A&&A.toString()!==""?"has-value mg-tp-10":"mg-tp-10"
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"searchExcludeCountries",children:"Search exclude..."
                })]
              })]
            }),e.jsx("div",{
              className:"inputWrapper",children:e.jsx("div",{
                className:"input-group max-scroll max-scroll-300 mg-tp-10",children:(Ls?Be.filter(n=>_("owner_status.exclude_owner_countries").includes(n)):Be).map(n=>{
                  const k=d?.find(M=>M.code===n);return e.jsxs("label",{
                    className:"checkbox mg-tp-5",children:[e.jsx(V,{
                      control:I,name:"owner_status.exclude_owner_countries",render:({
                        field:M
                      })=>e.jsx("input",{
                        type:"checkbox",className:"checkbox__trigger",value:n,checked:M.value.includes(n),onChange:({
                          target:Q
                        })=>{
                          Q.checked?M.onChange([...M.value,n]):M.onChange(M.value.filter(xe=>xe!==n))
                        }
                      })
                    }),e.jsx("span",{
                      className:"checkbox__symbol",children:e.jsx("svg",{
                        "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                          d:"M4 14l8 7L24 7"
                        })
                      })
                    }),e.jsx("p",{
                      className:"checkbox__textwrapper",children:e.jsx("span",{
                        className:"description-lg capitalLetter",children:k?.name
                      })
                    })]
                  },n)
                })
              })
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx(V,{
              control:I,name:"owner_status.hireProbability",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:"inputWrapper "+(k.invalid?"inputError":""),children:[e.jsx("div",{
                  children:e.jsx("h5",{
                    className:"title-sm",children:"Project Feasibility Min Percentage"
                  })
                }),e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(er,{
                      
                    })
                  }),n.value&&n.value.toString()!==""?e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("owner_status.hireProbability",null)
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }):"",e.jsx("input",{
                    type:"number",id:"hireProbability",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",max:"100",...n,value:n.value??"",onChange:M=>ce(M,n,!0),onInput:M=>ce(M,n,!0)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"hireProbability",children:"Min Percentage (0 - 100)"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsx(V,{
              control:I,name:"owner_status.min_rating",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:"inputWrapper mg-tp-20 "+(k.invalid?"inputError":""),children:[e.jsx("div",{
                  children:e.jsx("h5",{
                    className:"title-sm",children:"Owner Min Rating"
                  })
                }),e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(gr,{
                      
                    })
                  }),n.value&&n.value.toString()!==""?e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("owner_status.min_rating",null)
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }):"",e.jsx("input",{
                    type:"number",id:"min_rating",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",max:"5",...n,value:n.value??"",onChange:M=>ce(M,n,!0),onInput:M=>ce(M,n,!0)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"min_rating",children:"Min Rating"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsx(V,{
              control:I,name:"owner_status.min_completedProjects",render:({
                field:n,fieldState:k
              })=>e.jsxs("div",{
                className:`inputWrapper ${k.invalid?"inputError":""
                } mg-tp-20`,children:[e.jsx("div",{
                  children:e.jsx("h5",{
                    className:"title-sm",children:"Min Completed Projects"
                  })
                }),e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(kt,{
                      
                    })
                  }),n.value&&n.value.toString()!==""?e.jsx("button",{
                    type:"button",onClick:()=>{
                      L("owner_status.min_completedProjects",null)
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }):"",e.jsx("input",{
                    type:"number",id:"min_completedProjects",className:!n.value&&n.value!==0||n.value.toString()===""?"":"has-value",min:"0",step:"1",...n,value:n.value??"",onChange:M=>ce(M,n,!1),onInput:M=>ce(M,n,!1)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"min_completedProjects",children:"Min Projects"
                  })]
                }),k.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[k?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            }),e.jsxs("div",{
              className:"inputWrapper mg-tp-20",children:[e.jsx("h5",{
                className:"title-sm",children:"Owner Status"
              }),e.jsxs("div",{
                className:"input-group mg-tp-10",children:[e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:I,name:"owner_status.payment_verified",render:({
                      field:n
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:n.value??!1,onChange:k=>n.onChange(k.target.checked?k.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg capitalLetter",children:"Payment Verified"
                    })
                  })]
                }),e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:I,name:"owner_status.identity_verified",render:({
                      field:n
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:n.value??!1,onChange:k=>n.onChange(k.target.checked?k.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg capitalLetter",children:"Identity Verified"
                    })
                  })]
                }),e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:I,name:"owner_status.deposit_made",render:({
                      field:n
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:n.value??!1,onChange:k=>n.onChange(k.target.checked?k.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg capitalLetter",children:"Deposit Made"
                    })
                  })]
                }),e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:I,name:"owner_status.email_verified",render:({
                      field:n
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:n.value??!1,onChange:k=>n.onChange(k.target.checked?k.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg capitalLetter",children:"Email Verified"
                    })
                  })]
                }),e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:I,name:"owner_status.phone_verified",render:({
                      field:n
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:n.value??!1,onChange:k=>n.onChange(k.target.checked?k.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg capitalLetter",children:"Phone Verified"
                    })
                  })]
                }),e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:I,name:"owner_status.profile_complete",render:({
                      field:n
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:n.value??!1,onChange:k=>n.onChange(k.target.checked?k.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg capitalLetter",children:"Profile Complete"
                    })
                  })]
                })]
              })]
            })]
          })]
        }),e.jsxs("div",{
          className:"submitWrapper dual-btn-wrapper box-wrapper",children:[e.jsxs("button",{
            onClick:()=>{
              chrome.storage.local.remove("queryConditions",function(){
                
              }),E(xs),Object.entries(xs).forEach(([n,k])=>{
                L(n,k)
              }),U({
                saved:!0,type:"reset"
              }),setTimeout(()=>U({
                saved:!1,type:null
              }),3e3)
            },className:"btn btn-border",type:"button",children:[$.type==="reset"&&$.saved&&e.jsx(ae,{
              className:"btn-icon"
            }),e.jsx("span",{
              className:"btn-text",children:"Reset"
            })]
          }),e.jsxs("button",{
            type:"submit",className:"btn border-rotate "+(G?"":"disabled"),children:[$.type==="success"&&$.saved&&e.jsx(ae,{
              className:"btn-icon"
            }),e.jsx("span",{
              className:"btn-text",children:"Save Setting"
            }),e.jsx(te,{
              
            })]
          })]
        })]
      })]
    })
  })
},
Ii=()=>{
  const t=be(),
  a=je(w=>w.freelancerAPI),
  [s,r]=i.useState(!1),
  [l,c]=i.useState({
    saved:!1,type:null
  }),
  [u,p]=i.useState(gs),
  {
    register:d,
    handleSubmit:g,
    setValue:m,
    watch:v
  }
  =he({
    defaultValues:u,resolver:ue(ga)
  }),
  [y,x]=i.useState(!0);
  i.useEffect(()=>{
    chrome.storage.local.get("notificationSetting",h=>{
      let b;b=h.notificationSetting?JSON.parse(h.notificationSetting):gs,p(b),Object.entries(b).forEach(([N,o])=>{
        m(N,o)
      }),x(!1)
    });const w=(h,b)=>{
      if(b==="local"&&h.notificationSetting){
        const N=h.notificationSetting.newValue?JSON.parse(h.notificationSetting.newValue):{
          
        },o=ga.safeParse(N);o.success&&(m("showToasts",o.data.showToasts??!0,{
          shouldValidate:!0
        }),m("bid",o.data.bid??"openTabAutoFill",{
          shouldValidate:!0
        }),m("alert_id",Number(o.data.alert_id)??0,{
          shouldValidate:!0
        }),m("bidSound",o.data.bidSound??!0,{
          shouldValidate:!0
        }),m("focusOnActiveTab",o.data.focusOnActiveTab??!1,{
          shouldValidate:!0
        }))
      }
    };return chrome.storage.onChanged.addListener(w),()=>{
      chrome.storage.onChanged.removeListener(w)
    }
  },[m]);
  const S=()=>{
    r(!1)
  };
  return e.jsx("div",{
    className:"options-box",children:e.jsxs("div",{
      children:[e.jsx("div",{
        className:"heading-box-wrapper box-wrapper",children:e.jsx("h3",{
          className:"title-lg",children:"General Settings"
        })
      }),!y&&e.jsxs("form",{
        onSubmit:g(w=>{
          w.alert_id!==void 0&&(w.alert_id=Number(w.alert_id));const h={
            ...u,...w
          };chrome.storage.local.set({
            notificationSetting:JSON.stringify(h)
          },()=>{
            c({
              saved:!0,type:"success"
            }),setTimeout(()=>c({
              saved:!1,type:null
            }),3e3)
          })
        }),children:[e.jsxs("div",{
          className:"lw-row",children:[e.jsxs("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("h5",{
                className:"title-sm",children:"Choose Bid Type"
              }),e.jsxs("div",{
                className:"input-box mg-tp-5",children:[e.jsxs("select",{
                  ...d("bid"),id:"bid",children:[e.jsx("option",{
                    value:"OpenTabOnly",children:"Open Tab Only"
                  }),e.jsx("option",{
                    value:"openTabAutoFill",children:"Open Tab & Auto Fill"
                  }),e.jsx("option",{
                    value:"autoBidOnly",disabled:a.key===Je,children:"Auto Bid Only"
                  }),e.jsx("option",{
                    value:"autoBid&OpenTab",disabled:a.key===Je,children:"Auto Bid & Open Tab"
                  })]
                }),e.jsx("label",{
                  htmlFor:"bid",children:"Choose Bid Type:"
                })]
              }),e.jsxs("div",{
                className:"noticeWrapper mg-tp-10",children:[e.jsxs("div",{
                  className:"notice-title",children:[e.jsx(_e,{
                    
                  }),e.jsx("h6",{
                    className:"title-xs",children:"Important"
                  })]
                }),e.jsx("p",{
                  className:"description-xs mg-tp-10",children:a.key===Je?e.jsxs(e.Fragment,{
                    children:["You cannot use the Auto Bidding functionality because you have not created your Freelancer Personal Token. To enable Auto Bidding, please follow the guide provided ",e.jsx("button",{
                      className:"btn-link",onClick:()=>{
                        t("/freelancerapihelp",{
                          replace:!0
                        })
                      },children:"here"
                    })]
                  }):'Auto Bids cannot be placed on NDA projects, instead a new tab will open. Exercise caution when utilizing "Auto Bid", as AI-generated proposals may include irrelevant content'
                })]
              })]
            }),e.jsx("div",{
              className:"inputWrapper mg-tp-20",children:e.jsx(ge,{
                xs_description:!0,...d("focusOnActiveTab"),id:"focusOnActiveTab",heading:"Focus on Active Tab",children:"By selecting this option, the focus will shift to the new active tab when a new tab is opened. Be aware that this may result in a loss of focus upon opening the new tab, potentially leading to a suboptimal user experience."
              })
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("div",{
              className:"inputWrapper",children:e.jsx(ge,{
                xs_description:!0,...d("showToasts"),id:"showToasts",heading:"Show Notifications",children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
              })
            }),e.jsx("div",{
              className:"inputWrapper mg-tp-20",children:e.jsx(ge,{
                xs_description:!0,...d("bidSound"),id:"bidSound",heading:"Alarm Sound ",children:"By selecting this option, an alarm sound will play when a project is selected or bid on."
              })
            }),v("bidSound")&&e.jsxs(e.Fragment,{
              children:[e.jsxs("button",{
                onClick:()=>r(!0),type:"button",className:"btn btn-border btn-white",style:{
                  width:"auto",margin:"10px 0 0 auto"
                },children:[e.jsx(Va,{
                  className:"btn-icon"
                }),e.jsx("span",{
                  className:"btn-text",children:"Select Alarm"
                })]
              }),e.jsx("div",{
                className:"popup-wrapper popup-class-based "+(s?"show":""),children:e.jsxs("div",{
                  className:"popup-inner",children:[e.jsx("button",{
                    onClick:S,className:"popup-overlay",type:"button"
                  }),e.jsx("div",{
                    className:"popup-box",children:e.jsxs("div",{
                      className:"popup-box-wrapper",children:[e.jsx("button",{
                        onClick:S,className:"popup-close",type:"button",children:e.jsx(ye,{
                          
                        })
                      }),e.jsxs("div",{
                        className:"content-wrapper",style:{
                          maxWidth:"400px"
                        },children:[e.jsx("h4",{
                          className:"title-xlg",children:"Select Alarm Sound"
                        }),e.jsx("p",{
                          className:"description-xs mg-tp-10",children:"Customize your experience by choosing the alarm sound that will alert you when a bid is placed or when a new project tab opens. Please note that this alarm will only be played if you have interacted with any of the freelancer tabs at least once, as Chrome requires user interaction for sound playback. Select from our available sounds to ensure you never miss an important update!"
                        }),e.jsx("ul",{
                          className:"alarms-sound-list mg-tp-10",children:Ta.map(w=>e.jsxs("li",{
                            className:"flex-heading align-center inputWrapper",children:[e.jsxs("label",{
                              className:"checkbox",children:[e.jsx("input",{
                                type:"radio",className:"checkbox__trigger",value:w.id,...d("alert_id"),checked:Number(v("alert_id"))===w.id
                              }),e.jsx("span",{
                                className:"checkbox__symbol",children:e.jsx("svg",{
                                  "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                                    d:"M4 14l8 7L24 7"
                                  })
                                })
                              }),e.jsx("p",{
                                className:"checkbox__textwrapper",children:e.jsx("span",{
                                  className:"title-sm title-normal-weight capitalLetter",children:w.name
                                })
                              })]
                            }),e.jsxs("button",{
                              type:"button",className:"btn btn-round btn-border small",style:{
                                width:"auto"
                              },onClick:()=>{
                                return h=w.link,void new Audio(h).play();var h
                              },children:[e.jsx(ta,{
                                className:"btn-icon"
                              }),e.jsx("span",{
                                className:"btn-text",children:"Play"
                              })]
                            })]
                          },w.id))
                        })]
                      })]
                    })
                  })]
                })
              })]
            })]
          })]
        }),e.jsxs("div",{
          className:"submitWrapper dual-btn-wrapper box-wrapper",children:[e.jsxs("button",{
            onClick:()=>{
              chrome.storage.local.remove("notificationSetting",function(){
                
              }),p(gs),Object.entries(gs).forEach(([w,h])=>{
                m(w,h)
              }),c({
                saved:!0,type:"reset"
              }),setTimeout(()=>c({
                saved:!1,type:null
              }),3e3)
            },className:"btn btn-border",type:"button",children:[l.type==="reset"&&l.saved&&e.jsx(ae,{
              className:"btn-icon"
            }),e.jsx("span",{
              className:"btn-text",children:"Reset"
            })]
          }),e.jsxs("button",{
            type:"submit",className:"btn border-rotate",children:[l.type==="success"&&l.saved&&e.jsx(ae,{
              className:"btn-icon"
            }),e.jsx("span",{
              className:"btn-text",children:"Save Setting"
            }),e.jsx(te,{
              
            })]
          })]
        })]
      })]
    })
  })
};
function at(t){
  return Ee({
    attr:{
      viewBox:"0 0 24 24"
    },child:[{
      tag:"g",attr:{
        id:"Edit"
      },child:[{
        tag:"g",attr:{
          
        },child:[{
          tag:"path",attr:{
            d:"M3.548,20.938h16.9a.5.5,0,0,0,0-1H3.548a.5.5,0,0,0,0,1Z"
          },child:[]
        },{
          tag:"path",attr:{
            d:"M9.71,17.18a2.587,2.587,0,0,0,1.12-.65l9.54-9.54a1.75,1.75,0,0,0,0-2.47l-.94-.93a1.788,1.788,0,0,0-2.47,0L7.42,13.12a2.473,2.473,0,0,0-.64,1.12L6.04,17a.737.737,0,0,0,.19.72.767.767,0,0,0,.53.22Zm.41-1.36a1.468,1.468,0,0,1-.67.39l-.97.26-1-1,.26-.97a1.521,1.521,0,0,1,.39-.67l.38-.37,1.99,1.99Zm1.09-1.08L9.22,12.75l6.73-6.73,1.99,1.99Zm8.45-8.45L18.65,7.3,16.66,5.31l1.01-1.02a.748.748,0,0,1,1.06,0l.93.94A.754.754,0,0,1,19.66,6.29Z"
          },child:[]
        }]
      }]
    }]
  })(t)
}
const Ai=({
  id:t,name:a,value:s,onChange:r,onBlur:l,variables:c,setValue:u,className:p,placeholder:d,rows:g=6,error:m,startIcon:v
})=>{
  const[y,x]=i.useState(!1),
  S=i.useRef(null);
  return e.jsxs(e.Fragment,{
    children:[e.jsxs("div",{
      className:`input-box ${p||""
      }`,children:[v&&e.jsx("div",{
        className:"start-icon",children:v
      }),s&&s.toString()!==""&&e.jsx("button",{
        type:"button",onClick:()=>{
          u(a,"")
        },className:"simple-icon",children:e.jsx(ie,{
          stroke:"#e60278"
        })
      }),e.jsx("textarea",{
        ref:S,id:t,name:a,value:s||"",onChange:w=>r(w.target.value),onBlur:l,rows:g,placeholder:d,className:s?"has-value no-label":"no-label",onKeyUp:w=>{
          const h=w.currentTarget.selectionStart,b=w.currentTarget.value;h>=2&&b.slice(h-2,h)==="{{"&&(h===2||b.charAt(h-3)!=="{")?x(!0):x(!1)
        }
      }),e.jsx("span",{
        className:"brd"
      }),y&&e.jsx("ul",{
        className:"textarea-dropdown",children:c.map(w=>e.jsxs("li",{
          className:"textarea-dropdown-item title-xs",onClick:()=>(h=>{
            const b=S.current;if(!b)return;const N=b.selectionStart,o=b.selectionEnd,j=s?.toString()||"",B=N-1,D=j.substring(0,B)+h+j.substring(o);r(D),requestAnimationFrame(()=>{
              b.selectionStart=b.selectionEnd=B+h.length,b.focus()
            }),x(!1)
          })(`{${w.key
          }}}`),children:[e.jsx("span",{
            className:"title-xs",children:`{{${w.key
            }}}`
          })," ",e.jsxs("span",{
            className:"description-xs",children:["– ",w.label]
          })]
        },w.key))
      })]
    }),m&&e.jsxs("p",{
      className:"errorMsgInput",children:[m,e.jsx("button",{
        type:"button",onClick:Y,children:"X"
      })]
    }),e.jsxs("p",{
      className:"mg-tp-5",children:[e.jsx("span",{
        className:"description-xs",children:"Available variables:"
      }),c.map(w=>e.jsx("code",{
        className:"title-xs tag-code",style:{
          marginLeft:"5px"
        },children:`{{${w.key
        }}}`
      },w.key))]
    })]
  })
},
Mi=({
  freelancerCurrencies:t,freelancerCurrenciesLoading:a,freelancerCurrenciesLoaded:s,freelancerCurrenciesErr:r
})=>{
  const l=je(P=>P.freelancerAPI),
  c=re(P=>P.user),
  [u,p]=i.useState(!1),
  [d,g]=i.useState({
    saved:!1,type:null
  }),
  m={
    ...vs,
    ...bs,
    ...Ns,
    ...js,
    ...rs
  },
  v=jr.object({
    ...Rt.shape,...Tt.shape,...Wt.shape,...ja.shape
  }).superRefine((P,A)=>{
    P.useAIFallback&&(!P.aiFallbackText||P.aiFallbackText.trim().length<100)&&A.addIssue({
      code:"custom",path:["aiFallbackText"],message:"AI Fallback text must contain at least 100 characters when enabled"
    })
  }),
  y=()=>{
    p(!1)
  },
  {
    control:x,
    handleSubmit:S,
    reset:w,
    getValues:h,
    setValue:b,
    watch:N,
    formState:{
      isValid:o,
      errors:j
    }
  }
  =he({
    resolver:ue(v),defaultValues:m,mode:"onChange",reValidateMode:"onChange",shouldUnregister:!1
  }),
  B=N("useAIFallback");
  i.useEffect(()=>{
    if(Object.keys(j).length>0){
      const P=Object.keys(j)[0];let A=`#${P.replace(/\[\d+\]/g,"").replace(/\./g,"_")
      }`;P.includes(".")||(A=`#${P
      }`);const J=document.querySelector(A);J&&J.scrollIntoView({
        behavior:"smooth",block:"center",inline:"nearest"
      })
    }
  },[j]);
  const[D,f]=i.useState(null),
  [C,K]=i.useState(null),
  [$,U]=i.useState(!1),
  [W,E]=i.useState(!1),
  [I,F]=i.useState({
    hasErr:!1,errMsg:""
  }),
  _=i.useCallback(async P=>{
    U(!0),F({
      hasErr:!1,errMsg:""
    });const A=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:l,url:Ut+c.freelancer_details.id.toString()
    });if(!A?.valid){
      const Pe=A?.error?.errorDescription?.trim()??"Unknown error";return F({
        hasErr:!0,errMsg:Pe
      }),void U(!1)
    }
    E(!0);const J=A.data?.result?.profiles||[],z=P.autoBid_selectedProfile_ID;let se=z;const oe=J.some(Pe=>Pe.id===z);z===-1||z===-2||oe||(se=-2),J.length===0&&(se=-2);const pe={
      ...P,profiles:J,autoBid_selectedProfile_ID:se
    };chrome.storage.local.set({
      autoBidUserProfiles:JSON.stringify({
        autoBid_selectedProfile_ID:se,profiles:J
      })
    },()=>{
      K({
        autoBid_selectedProfile_ID:se,profiles:J
      }),w(pe)
    }),U(!1)
  },[l]);
  i.useEffect(()=>{
    !D||$||W||_(D)
  },[D,W,_]);
  const L=i.useMemo(()=>C?.profiles?[{
    id:-2,label:"General",value:-2
  },{
    id:-1,label:"Auto",value:-1
  },...C.profiles.map(P=>({
    id:P.id,label:P.profile_name,value:P.id
  }))]:[],[C]);
  i.useEffect(()=>{
    chrome.storage.local.get(["autoBidConfig","autoBidGeneralPriceCondition","autoBidPromptOwnerGreeting","autoBidDailyLimit","autoBidUserProfiles"],A=>{
      const J=A.autoBidConfig?JSON.parse(A.autoBidConfig):{
        
      },z=A.autoBidGeneralPriceCondition?JSON.parse(A.autoBidGeneralPriceCondition):{
        
      },se=A.autoBidPromptOwnerGreeting?JSON.parse(A.autoBidPromptOwnerGreeting):{
        
      },oe=A.autoBidDailyLimit?JSON.parse(A.autoBidDailyLimit):{
        
      },pe=A.autoBidUserProfiles?JSON.parse(A.autoBidUserProfiles):{
        
      };K(pe),((Pe,qe,Qe,Ve,es)=>{
        let Be={
          ...vs,...bs,...Ns,...js,...rs,...C,...Pe,...qe,...Qe,...Ve,...es
        };if(v.safeParse(Be).success)f(Be),w(Be);else{
          let Ke={
            ...vs,...bs,...Ns,...js,...rs,...C
          };f(Ke),w(Ke)
        }
      })(J,z,se,oe,pe)
    });const P=(A,J)=>{
      if(J==="local"&&A.autoBidDailyLimit){
        const z=A.autoBidDailyLimit.newValue?JSON.parse(A.autoBidDailyLimit.newValue):{
          
        },se=ja.safeParse(z);se.success&&(b("daily_limit",se.data.daily_limit??null,{
          shouldValidate:!0
        }),b("today_limit_date",se.data.today_limit_date??null,{
          shouldValidate:!0
        }),b("dailyAutoBidCount",se.data.dailyAutoBidCount??null,{
          shouldValidate:!0
        }),b("lastAutoBidTimestamp",se.data.lastAutoBidTimestamp??null,{
          shouldValidate:!0
        }))
      }
      if(J==="local"&&A.autoBidUserProfiles){
        const z=A.autoBidUserProfiles.newValue?JSON.parse(A.autoBidUserProfiles.newValue):{
          
        };K(z);const se={
          ...D,...z
        };f(se)
      }
    };return chrome.storage.onChanged.addListener(P),()=>{
      chrome.storage.onChanged.removeListener(P)
    }
  },[w]);
  const[G,q]=i.useState({
    hasErr:!1,errMsg:""
  }),
  Z=(P,A,J)=>{
    const z=P.target.value,
    se=z?.trim()===""?null:Math.round(parseFloat(z)),
    oe=se===null?null:se.toString().replace(/\D/g,""),
    pe=oe===null||oe?.trim()===""?null:Number(oe);
    A.onChange(pe),
    b(A.name,pe)
  },
  [T,O]=i.useState(null),
  [H,X]=i.useState(!1),
  [ee,ms]=i.useState(!1),
  [hs,ve]=i.useState({
    hasErr:!1,errMsg:""
  }),
  Xe=i.useCallback(async()=>{
    X(!0),ve({
      hasErr:!1,errMsg:""
    });const P=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:l,url:qt+c.freelancer_details.primary_currency.id
    });if(P?.valid)ms(!0),O(P.data.result.bid_upgrade_fees[0]);else{
      const A=P?.error.errorDescription.trim();ve({
        hasErr:!0,errMsg:A
      })
    }
    X(!1)
  },[l]);
  return i.useEffect(()=>{
    T||H||ee||Xe()
  },[T,ee,Xe]),
  e.jsx("div",{
    className:"options-box",children:e.jsxs("div",{
      children:[e.jsxs("div",{
        className:"box-wrapper",children:[e.jsx("h3",{
          className:"title-lg",children:"AI Proposal Prompt and Auto Bid Settings"
        }),(a||$)&&e.jsxs("div",{
          className:"loader-box mg-tp-20",children:[e.jsx("svg",{
            className:"el-loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("p",{
            className:"description-md",children:"Loading settings..."
          })]
        }),r.hasErr&&e.jsx("p",{
          className:"mg-tp-20 errorMsgBox",children:r.errMsg
        }),I.hasErr&&e.jsx("p",{
          className:"mg-tp-20 errorMsgBox",children:I.errMsg
        })]
      }),s&&W&&e.jsxs("form",{
        onSubmit:S(P=>{
          q({
            hasErr:!1,errMsg:""
          });const A={
            ...vs,...bs,...Ns,...js,...rs,...C,...P
          },J=A.priceConditions||[],z=[],se=new Set;if(J.forEach(oe=>{
            const pe=`${oe.project_type
            }-${oe.minPrice
            }-${oe.maxPrice
            }-${oe.currency_id
            }`;se.has(pe)?z.push(oe):se.add(pe)
          }),z.length>0)q({
            hasErr:!0,errMsg:"Duplicate Price Conditions."
          });else{
            const{
              generalPeriodDays:oe,generalAmount:pe,prompt_owner_greeting:Pe,daily_limit:qe,today_limit_date:Qe,dailyAutoBidCount:Ve,lastAutoBidTimestamp:es,autoBid_selectedProfile_ID:Be,profiles:Ke,...ss
            }
            =A,Bs={
              generalPeriodDays:oe,generalAmount:pe
            },as={
              prompt_owner_greeting:Pe
            },Ds={
              daily_limit:qe,today_limit_date:Qe,dailyAutoBidCount:Ve,lastAutoBidTimestamp:es
            },ze={
              autoBid_selectedProfile_ID:Be,profiles:Ke
            };chrome.storage.local.set({
              autoBidConfig:JSON.stringify(ss)
            },()=>{
              chrome.storage.local.set({
                autoBidDailyLimit:JSON.stringify(Ds)
              },()=>{
                chrome.storage.local.set({
                  autoBidGeneralPriceCondition:JSON.stringify(Bs)
                },()=>{
                  chrome.storage.local.set({
                    autoBidPromptOwnerGreeting:JSON.stringify(as)
                  },()=>{
                    chrome.storage.local.set({
                      autoBidUserProfiles:JSON.stringify(ze)
                    },()=>{
                      K(ze),g({
                        saved:!0,type:"success"
                      }),setTimeout(()=>g({
                        saved:!1,type:null
                      }),3e3)
                    })
                  })
                })
              })
            })
          }
        }),children:[e.jsxs("div",{
          className:"lw-row",children:[e.jsxs("div",{
            className:"lw-col-md-8 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx(V,{
              control:x,name:"bid_prompt",render:({
                field:P,fieldState:A
              })=>e.jsxs("div",{
                className:"inputWrapper "+(A.invalid?"inputError":""),children:[e.jsx("div",{
                  children:e.jsx("h5",{
                    className:"title-sm",children:"AI Bid Prompt"
                  })
                }),e.jsxs("div",{
                  className:"input-box mg-tp-10",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(Da,{
                      
                    })
                  }),P.value&&P.value.toString()!==""&&e.jsx("button",{
                    type:"button",onClick:()=>{
                      b("bid_prompt","")
                    },className:"simple-icon",children:e.jsx(ie,{
                      stroke:"#e60278"
                    })
                  }),e.jsx("textarea",{
                    id:"bid_prompt",className:P.value&&P.value.toString()!==""?"has-value no-label":"no-label",...P,rows:6,placeholder:"Ask AI how to bid..."
                  }),e.jsx("span",{
                    className:"brd"
                  })]
                }),A.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[A?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                }),e.jsx("p",{
                  className:"description-xs mg-tp-10",children:"Project titles and descriptions will be analyzed by AI to help you create compelling bids for freelancer projects. Use this input to guide the AI with tips for effective proposals, and avoid common pitfalls. You can also share your skills and preferences to enhance project analysis and improve your chances of winning jobs."
                })]
              })
            }),B&&e.jsx(V,{
              control:x,name:"aiFallbackText",render:({
                field:P,fieldState:A
              })=>e.jsxs("div",{
                className:`inputWrapper ${A.invalid?"inputError":""
                } mg-tp-20`,children:[e.jsx("div",{
                  children:e.jsx("h5",{
                    className:"title-sm",children:"Static Proposal Fallback"
                  })
                }),e.jsx(Ai,{
                  ...P,setValue:b,id:"aiFallbackText",variables:Vt,className:"mg-tp-10",placeholder:"Enter fallback proposal (min 50 characters required)",error:A.error?.message,startIcon:e.jsx(at,{
                    
                  })
                }),e.jsx("p",{
                  className:"description-xs mg-tp-5",children:"Set a static fallback proposal with at least 100 characters to be used if AI proposal generation fails, ensuring no bids are missed. Dynamic variables, such as a project title with schema, can be included."
                })]
              })
            })]
          }),e.jsx("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsxs("div",{
              className:"inputWrapper mg-tp-20",children:[e.jsx("h5",{
                className:"title-sm",children:"Enable AI Proposal Fallback"
              }),e.jsx("div",{
                className:"input-group mg-tp-10",children:e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:x,name:"useAIFallback",render:({
                      field:P
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:P.value??!1,onChange:A=>P.onChange(A.target.checked,{
                        shouldValidate:!0
                      })
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",children:e.jsx("span",{
                      className:"description-lg",children:"Enable AI Fallback"
                    })
                  })]
                })
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"Enables a static fallback proposal to ensure Auto Bids are placed even if AI generation fails."
              })]
            })
          }),e.jsx("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"Auto Bid Min Delay (Seconds)"
                })
              }),e.jsxs("div",{
                className:"input-box mg-tp-10",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx($s,{
                    
                  })
                }),e.jsx(V,{
                  control:x,name:"autoBid_delay_seconds",render:({
                    field:P
                  })=>e.jsx("input",{
                    type:"number",id:"autoBid_delay_seconds",className:!P.value&&P.value!==0||P.value.toString()===""?"":"has-value",min:"0",step:"1",...P,value:P.value??0,onChange:A=>P.onChange(A.target.value?Math.round(parseFloat(A.target.value)):0)
                  })
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"autoBid_delay_seconds",children:"Delay (Seconds)"
                })]
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"This minimum delay is set between the auto bid and the project creation date/time to prevent penalties associated with fast bidding (Recommended 120)."
              })]
            })
          }),e.jsx("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"Consecutive Inter Auto Bids Min Delay (Seconds)"
                })
              }),e.jsxs("div",{
                className:"input-box mg-tp-10",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx($s,{
                    
                  })
                }),e.jsx(V,{
                  control:x,name:"autobid_interbids_delay",render:({
                    field:P
                  })=>e.jsx("input",{
                    type:"number",id:"autobid_interbids_delay",className:!P.value&&P.value!==0||P.value.toString()===""?"":"has-value",min:"0",step:"1",...P,value:P.value??0,onChange:A=>P.onChange(A.target.value?Math.round(parseFloat(A.target.value)):0)
                  })
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"autobid_interbids_delay",children:"Delay (Seconds)"
                })]
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"This minimum delay is set between two consecutive auto bids to minimize the risk of detection as a Millenium Proposal submitter (Recommended 120)."
              })]
            })
          }),e.jsx("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"Auto Bid Milestone Percentage"
                })
              }),e.jsxs("div",{
                className:"input-box mg-tp-10",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx(_i,{
                    
                  })
                }),e.jsx(V,{
                  control:x,name:"milestone_percentage",render:({
                    field:P
                  })=>e.jsx("input",{
                    type:"number",id:"milestone_percentage",className:!P.value&&P.value!==0||P.value.toString()===""?"":"has-value",min:"0",max:"100",...P,value:P.value??100,onChange:A=>P.onChange(A.target.value?Number(A.target.value):0)
                  })
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"milestone_percentage",children:"Milestone Percentage"
                })]
              })]
            })
          }),e.jsx("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"Auto Bids Daily Limit"
                })
              }),e.jsxs("div",{
                className:"input-box mg-tp-10",children:[e.jsx("div",{
                  className:"start-icon",children:e.jsx(br,{
                    className:"icon"
                  })
                }),e.jsx(V,{
                  control:x,name:"daily_limit",render:({
                    field:P
                  })=>e.jsx("input",{
                    type:"number",id:"daily_limit",className:!P.value&&P.value!==0||P.value.toString()===""?"":"has-value",min:"0",step:"1",...P,value:P.value??"",onChange:A=>Z(A,P),onInput:A=>Z(A,P)
                  })
                }),e.jsx("span",{
                  className:"brd"
                }),e.jsx("label",{
                  htmlFor:"daily_limit",children:"Daily Limit"
                })]
              }),e.jsx("p",{
                className:"description-xs mg-tp-10",children:"You can set a daily limit to restrict the number of auto bids submitted each day. (Leave it empty for unlimited)"
              })]
            })
          })]
        }),e.jsxs("div",{
          className:"lw-row",children:[e.jsxs("div",{
            className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12 box-wrapper mg-bm-20-minus",children:[e.jsxs("h4",{
              className:"title-lg mg-tp-20",children:["Auto Bid Amount and Delivery Conditions ",e.jsxs("span",{
                className:h("priceConditions")?.length?"color-danger":"",children:["(",h("priceConditions")?.length,")"]
              })]
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:'Utilize "Auto Bid Conditions" to establish custom amount and delivery days for "Auto Bids" only (NOT Auto Fills). Define the project type, minimum and maximum prices, and project currency. Bids will be automatically submitted with your specified prices and delivery days when these conditions are met.'
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("h5",{
              className:"title-sm",children:"General Delivery Days"
            }),e.jsx(V,{
              control:x,name:"generalPeriodDays",render:({
                field:P,fieldState:A
              })=>e.jsxs("div",{
                className:`inputWrapper ${A.invalid?"inputError":""
                } mg-tp-10`,children:[e.jsxs("div",{
                  className:"input-box",children:[e.jsx("div",{
                    className:"start-icon",children:e.jsx(sr,{
                      
                    })
                  }),e.jsx("input",{
                    type:"number",id:"generalPeriodDays",min:"1",step:"1",...P,className:!P.value&&P.value!==0||P.value.toString()===""?"":"has-value",value:P.value??1,onChange:J=>P.onChange(J.target.value?Math.abs(Math.round(parseFloat(J.target.value))):1)
                  }),e.jsx("span",{
                    className:"brd"
                  }),e.jsx("label",{
                    htmlFor:"generalPeriodDays",children:"General Delivery Days"
                  })]
                }),A.invalid&&e.jsxs("p",{
                  className:"errorMsgInput",children:[A?.error?.message,e.jsx("button",{
                    type:"button",onClick:Y,children:"X"
                  })]
                })]
              })
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("h5",{
              className:"title-sm",children:"General Bid Amount"
            }),e.jsx(V,{
              control:x,name:"generalAmount",render:({
                field:P
              })=>e.jsx("div",{
                className:"inputWrapper mg-tp-10",children:e.jsxs("div",{
                  className:"input-box",children:[e.jsxs("select",{
                    id:"generalAmount",...P,children:[e.jsx("option",{
                      value:"mean",children:"Average Project Price"
                    }),e.jsx("option",{
                      value:"min",children:"Min Project Price"
                    }),e.jsx("option",{
                      value:"max",children:"Max Project Price"
                    })]
                  }),e.jsx("label",{
                    htmlFor:"generalAmount",children:"General Bid Amount"
                  })]
                })
              })
            })]
          }),e.jsx("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsxs("div",{
              className:"inputWrapper "+(G.hasErr?"inputError":""),children:[e.jsx("h5",{
                className:"title-sm",children:"Add/Remove Conditions"
              }),e.jsxs("button",{
                type:"button",className:"btn btn-white mg-tp-10 "+(h("priceConditions")?.length?"border-rotate":""),onClick:()=>{
                  p(!0)
                },children:[e.jsx(St,{
                  className:"btn-icon"
                }),e.jsx("span",{
                  className:"btn-text",children:h("priceConditions")?.length?e.jsxs(e.Fragment,{
                    children:["Modify Conditions ",e.jsxs("span",{
                      className:"color-danger bold",children:["(",h("priceConditions")?.length,")"]
                    })]
                  }):"Add Condition"
                })]
              }),G.hasErr&&e.jsxs("p",{
                className:"errorMsgInput",children:[G.errMsg,e.jsx("button",{
                  type:"button",onClick:Y,children:"X"
                })]
              })]
            })
          })]
        }),e.jsx("div",{
          className:"popup-wrapper popup-class-based "+(u?"show":""),children:e.jsxs("div",{
            className:"popup-inner",children:[e.jsx("button",{
              onClick:y,className:"popup-overlay",type:"button"
            }),e.jsx("div",{
              className:"popup-box",children:e.jsxs("div",{
                className:"popup-box-wrapper",children:[e.jsx("button",{
                  onClick:y,className:"popup-close",type:"button",children:e.jsx(ye,{
                    
                  })
                }),e.jsxs("div",{
                  className:"content-wrapper",style:{
                    maxWidth:"600px"
                  },children:[e.jsx("h4",{
                    className:"title-xlg",children:"Add Price Conditions"
                  }),e.jsx("p",{
                    className:"description-xs mg-tp-10",children:'Utilize "Auto Bid Conditions" to establish custom prices and delivery days for "Auto Bids" only (NOT Auto Fills). Define the project type, minimum and maximum prices, and project currency. Bids will be automatically submitted with your specified prices and delivery days when these conditions are met.'
                  }),e.jsxs("div",{
                    className:"price-conditions-section mg-tp-10",children:[h("priceConditions")?.map((P,A)=>e.jsxs("div",{
                      className:"lw-row",children:[e.jsx("div",{
                        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12 box-wrapper-5",children:e.jsxs("h5",{
                          className:"title-sm",children:["Condition ",A+1]
                        })
                      }),e.jsx("div",{
                        className:"lw-col-md-3 lw-col-sm-12 lw-col-xs-12 box-wrapper-5",children:e.jsxs("div",{
                          className:"inputWrapper",children:[e.jsx("h5",{
                            className:"description-xs",children:"Project type"
                          }),e.jsxs("div",{
                            className:"input-box",children:[e.jsx(V,{
                              name:`priceConditions.${A
                              }.project_type`,control:x,render:({
                                field:J
                              })=>e.jsx("select",{
                                ...J,id:"priceConditions_project_type",children:Wa.map(z=>e.jsx("option",{
                                  value:z,children:z
                                },z))
                              })
                            }),e.jsx("label",{
                              htmlFor:"priceConditions_project_type",children:"Project type"
                            })]
                          })]
                        })
                      }),e.jsx("div",{
                        className:"lw-col-md-3 lw-col-sm-12 lw-col-xs-12 box-wrapper-5",children:e.jsxs("div",{
                          className:"inputWrapper",children:[e.jsx("h5",{
                            className:"description-xs",children:"Min Price"
                          }),e.jsxs("div",{
                            className:"input-box",children:[e.jsx(V,{
                              name:`priceConditions.${A
                              }.minPrice`,control:x,render:({
                                field:J
                              })=>e.jsx("input",{
                                type:"number",id:"priceConditions_min_price",min:"0",className:"has-value",...J,onChange:z=>J.onChange(z.target.value?parseFloat(z.target.value):0)
                              })
                            }),e.jsx("span",{
                              className:"brd"
                            }),e.jsx("label",{
                              htmlFor:"priceConditions_min_price",children:"Min Price"
                            })]
                          })]
                        })
                      }),e.jsx("div",{
                        className:"lw-col-md-3 lw-col-sm-12 lw-col-xs-12 box-wrapper-5",children:e.jsxs("div",{
                          className:"inputWrapper",children:[e.jsx("h5",{
                            className:"description-xs",children:"Max Price"
                          }),e.jsxs("div",{
                            className:"input-box",children:[e.jsx(V,{
                              name:`priceConditions.${A
                              }.maxPrice`,control:x,render:({
                                field:J
                              })=>e.jsx("input",{
                                type:"number",id:"priceConditions_max_price",min:"0",className:"has-value",...J,onChange:z=>J.onChange(z.target.value?parseFloat(z.target.value):0)
                              })
                            }),e.jsx("span",{
                              className:"brd"
                            }),e.jsx("label",{
                              htmlFor:"priceConditions_max_price",children:"Max Price"
                            })]
                          })]
                        })
                      }),e.jsx("div",{
                        className:"lw-col-md-3 lw-col-sm-12 lw-col-xs-12 box-wrapper-5",children:e.jsxs("div",{
                          className:"inputWrapper",children:[e.jsx("h5",{
                            className:"description-xs",children:"Project Currency"
                          }),e.jsxs("div",{
                            className:"input-box",children:[e.jsx(V,{
                              name:`priceConditions.${A
                              }.currency_id`,control:x,render:({
                                field:J
                              })=>e.jsx("select",{
                                ...J,onChange:z=>J.onChange(Number(z.target.value)),children:t?.map(z=>e.jsx("option",{
                                  value:z.id,children:z.name
                                },z.id))
                              })
                            }),e.jsx("label",{
                              htmlFor:"priceConditions_project_type",children:"Currency"
                            })]
                          })]
                        })
                      }),e.jsx("div",{
                        className:"lw-col-md-2 lw-col-sm-12 lw-col-xs-12 box-wrapper-5",children:e.jsxs("div",{
                          className:"inputWrapper",children:[e.jsx("h5",{
                            className:"description-xs",children:"Delivery Days"
                          }),e.jsxs("div",{
                            className:"input-box",children:[e.jsx(V,{
                              name:`priceConditions.${A
                              }.periodDays`,control:x,render:({
                                field:J
                              })=>e.jsx("input",{
                                type:"number",id:"priceConditions_periodDays",className:"has-value",min:"1",step:"1",...J,onChange:z=>J.onChange(z.target.value?Math.round(parseFloat(z.target.value)):1)
                              })
                            }),e.jsx("span",{
                              className:"brd"
                            }),e.jsx("label",{
                              htmlFor:"priceConditions_periodDays",children:"Days"
                            })]
                          })]
                        })
                      }),e.jsx(V,{
                        name:`priceConditions.${A
                        }.customAmount`,control:x,render:({
                          field:J
                        })=>e.jsxs(e.Fragment,{
                          children:[e.jsx("div",{
                            className:"lw-col-md-5 lw-col-sm-12 lw-col-xs-12 box-wrapper-5",children:e.jsxs("div",{
                              className:"inputWrapper",children:[e.jsx("h5",{
                                className:"description-xs",children:"Bid Amount"
                              }),e.jsxs("div",{
                                className:"input-box",children:[e.jsxs("select",{
                                  id:"bid_price",...J,onChange:z=>{
                                    J.onChange(z.target.value)
                                  },children:[e.jsx("option",{
                                    value:"min",children:"Project Min Budget"
                                  }),e.jsx("option",{
                                    value:"max",children:"Project Max Budget"
                                  }),e.jsx("option",{
                                    value:"mean",children:"Project Average Budget"
                                  }),e.jsx("option",{
                                    value:"custom",children:"Custom Bid Amount"
                                  })]
                                }),e.jsx("label",{
                                  htmlFor:"bid_price",children:"Bid Amount"
                                })]
                              })]
                            })
                          }),e.jsx("div",{
                            className:"lw-col-md-3 lw-col-sm-12 lw-col-xs-12 box-wrapper-5 "+(J.value==="custom"?"show":"hide"),children:e.jsxs("div",{
                              className:"inputWrapper",children:[e.jsx("h5",{
                                className:"description-xs",children:"Custom Bid Amount"
                              }),e.jsxs("div",{
                                className:"input-box",children:[e.jsx(V,{
                                  name:`priceConditions.${A
                                  }.customAmountValue`,control:x,render:({
                                    field:z
                                  })=>e.jsx("input",{
                                    type:"number",id:"custom_bid_amount",className:"has-value",min:"0",...z,onChange:se=>z.onChange(se.target.value?parseFloat(se.target.value):0)
                                  })
                                }),e.jsx("span",{
                                  className:"brd"
                                }),e.jsx("label",{
                                  htmlFor:"custom_bid_amount",children:"Custom Amount"
                                })]
                              })]
                            })
                          })]
                        })
                      }),e.jsx("div",{
                        className:"lw-col-md-2 lw-col-sm-12 lw-col-xs-12 box-wrapper-5",style:{
                          display:"flex",alignItems:"flex-end"
                        },children:e.jsx("button",{
                          className:"btn btn-border icon-only danger",type:"button",onClick:()=>(J=>{
                            const z=(h("priceConditions")||[]).filter((se,oe)=>oe!==J);w({
                              ...h(),priceConditions:z
                            })
                          })(A),children:e.jsx(ki,{
                            className:"btn-icon xlg"
                          })
                        })
                      })]
                    },A)),e.jsxs("div",{
                      className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx("button",{
                        onClick:y,className:"btn btn-border",type:"button",children:"Close Popup"
                      }),e.jsxs("button",{
                        type:"button",className:"btn border-rotate",onClick:()=>{
                          const P=[...h("priceConditions")||[],{
                            project_type:"fixed",minPrice:30,maxPrice:250,currency_id:t?.[0]?.id||0,periodDays:7,customAmount:"mean",customAmountValue:140
                          }];w({
                            ...h(),priceConditions:P
                          })
                        },children:[e.jsx(_t,{
                          className:"btn-icon"
                        }),e.jsx("span",{
                          className:"btn-text",children:"Add Condition"
                        }),e.jsx(te,{
                          
                        })]
                      })]
                    })]
                  })]
                })]
              })
            })]
          })
        }),e.jsxs("div",{
          className:"lw-row mg-tp-10",children:[e.jsx("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsxs("div",{
              className:"inputWrapper",children:[e.jsx("div",{
                children:e.jsx("h5",{
                  className:"title-sm",children:"AutoBid Bid Upgrades"
                })
              }),e.jsx("div",{
                className:"input-group mg-tp-10",children:e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:x,name:"autobid_upgrade_sealed",render:({
                      field:P
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:P.value??!1,onChange:A=>P.onChange(A.target.checked?A.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",style:{
                      flex:1
                    },children:e.jsx("span",{
                      className:"description-md btn-upgrade sealed",children:"Sealed"
                    })
                  })]
                })
              }),e.jsx("div",{
                className:"input-group mg-tp-10",children:e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:x,name:"autobid_upgrade_highlight",render:({
                      field:P
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:P.value??!1,onChange:A=>P.onChange(A.target.checked?A.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",style:{
                      flex:1
                    },children:e.jsx("span",{
                      className:"description-md btn-upgrade highlight",children:"Highlighted"
                    })
                  })]
                })
              }),e.jsx("div",{
                className:"input-group mg-tp-10",children:e.jsxs("label",{
                  className:"checkbox mg-tp-5",children:[e.jsx(V,{
                    control:x,name:"autobid_upgrade_sponsor",render:({
                      field:P
                    })=>e.jsx("input",{
                      type:"checkbox",className:"checkbox__trigger",checked:P.value??!1,onChange:A=>P.onChange(A.target.checked?A.target.checked:null)
                    })
                  }),e.jsx("span",{
                    className:"checkbox__symbol",children:e.jsx("svg",{
                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",version:"1",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{
                        d:"M4 14l8 7L24 7"
                      })
                    })
                  }),e.jsx("p",{
                    className:"checkbox__textwrapper",style:{
                      flex:1
                    },children:e.jsx("span",{
                      className:"description-md btn-upgrade sponsor",children:"Sponsored"
                    })
                  })]
                })
              })]
            })
          }),e.jsxs("div",{
            className:"lw-col-md-8 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("div",{
              children:e.jsx("h5",{
                className:"title-sm",children:"Freelancer Bid Upgrades Fees"
              })
            }),e.jsxs("p",{
              className:"description-xs mg-tp-10",children:["Charges for bid upgrades vary by freelancer. The ",e.jsx("strong",{
                className:"color-verified",children:"SEALED"
              })," upgrade option is only available for members of the ",e.jsx("strong",{
                className:"color-preferred-freelancer",children:"Preferred Freelancer Program"
              }),". While freelancers may apply additional charges for these upgrades, they can be waived for members who have free bid upgrades."]
            }),ee&&!H&&e.jsxs(e.Fragment,{
              children:[e.jsxs("p",{
                className:"description-xs mg-tp-10",children:[e.jsx("strong",{
                  children:"Sealed:"
                })," ",T?.bid_sealed_price?T?.bid_sealed_price+" "+T?.currency?.code:"Free"]
              }),e.jsxs("p",{
                className:"description-xs",children:[e.jsx("strong",{
                  children:"Highlighted:"
                })," ",T?.bid_highlight_price?T?.bid_highlight_price+" "+T?.currency?.code:"Free"," ",T?.free_highlight&&e.jsx("span",{
                  className:"tag-success",children:"Free Highlight Eligible"
                })]
              }),e.jsxs("p",{
                className:"description-xs",children:[e.jsx("strong",{
                  children:"Sponsored:"
                })," 0.75% of bid amount (Max 20 USD)"]
              })]
            }),hs.hasErr&&e.jsx("p",{
              className:"mg-tp-20 errorMsgBox",children:hs.errMsg
            })]
          })]
        }),C?.profiles?.length>0&&e.jsxs("div",{
          className:"lw-row mg-tp-10",children:[e.jsxs("div",{
            className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("h5",{
              className:"title-sm",children:"Auto Bid Profile Selection"
            }),e.jsx(V,{
              control:x,name:"autoBid_selectedProfile_ID",render:({
                field:P,fieldState:A
              })=>e.jsx("div",{
                className:`inputWrapper mg-tp-10 ${A.invalid?"inputError":""
                } `,children:e.jsxs("div",{
                  className:"input-box",children:[e.jsx("select",{
                    ...P,value:P.value??"",onChange:J=>{
                      const z=J.target.value;P.onChange(z===""||z===null?-2:Number(z))
                    },children:L.map(J=>e.jsx("option",{
                      value:J.value??-2,children:J.label
                    },J.label+J.id.toString()))
                  }),e.jsx("label",{
                    htmlFor:"autoBid_selectedProfile_ID",children:"Select Profile"
                  })]
                })
              })
            })]
          }),e.jsxs("div",{
            className:"lw-col-md-8 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("div",{
              children:e.jsx("h5",{
                className:"title-sm",children:"Auto Bid Profile Selection"
              })
            }),e.jsxs("p",{
              className:"description-xs mg-tp-10",children:["Selecting ",e.jsx("strong",{
                className:"color-verified",children:"AUTO"
              })," enables intelligent profile matching. Your best-suited profile will be automatically selected based on the highest number of matching project skills. To ensure optimal matching, please verify that each profile on your account has a unique and distinct set of skills."]
            })]
          })]
        }),e.jsxs("div",{
          className:"submitWrapper dual-btn-wrapper box-wrapper",children:[e.jsxs("button",{
            onClick:()=>{
              chrome.storage.local.remove("autoBidConfig",function(){
                
              }),chrome.storage.local.remove("autoBidGeneralPriceCondition",function(){
                
              }),chrome.storage.local.remove("autoBidPromptOwnerGreeting",function(){
                
              }),chrome.storage.local.remove("autoBidDailyLimit",function(){
                
              }),chrome.storage.local.remove("autoBidUserProfiles",function(){
                K(rs);const P={
                  ...m,...C,autoBid_selectedProfile_ID:-2
                };f(P),w(P),E(!1)
              }),q({
                hasErr:!1,errMsg:""
              }),g({
                saved:!0,type:"reset"
              }),setTimeout(()=>g({
                saved:!1,type:null
              }),3e3)
            },className:"btn btn-border",type:"button",children:[d.type==="reset"&&d.saved&&e.jsx(ae,{
              className:"btn-icon"
            }),e.jsx("span",{
              className:"btn-text",children:"Reset"
            })]
          }),e.jsxs("button",{
            type:"submit",className:"btn border-rotate "+(o?"":"disabled"),children:[d.type==="success"&&d.saved&&e.jsx(ae,{
              className:"btn-icon"
            }),e.jsx("span",{
              className:"btn-text",children:"Save Setting"
            }),e.jsx(te,{
              
            })]
          })]
        })]
      })]
    })
  })
},
Ei=()=>{
  const t=je(m=>m.freelancerAPI),
  [a,s]=i.useState(null),
  [r,l]=i.useState(!1),
  [c,u]=i.useState(!1),
  [p,d]=i.useState({
    hasErr:!1,errMsg:""
  }),
  g=i.useCallback(async()=>{
    l(!0),d({
      hasErr:!1,errMsg:""
    });const m=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:t,url:Kt
    });if(m?.valid)u(!0),s(m.data.result.currencies);else{
      const v=m?.error.errorDescription.trim();d({
        hasErr:!0,errMsg:v
      })
    }
    l(!1)
  },[t]);
  return i.useEffect(()=>{
    a||c||r||g()
  },[a,c]),
  e.jsx("div",{
    className:"content-section",children:e.jsxs("div",{
      className:"content-wrapper options-page-content",children:[e.jsx(Ii,{
        
      }),e.jsx(Pi,{
        freelancerCurrencies:a,freelancerCurrenciesLoading:r,freelancerCurrenciesLoaded:c,freelancerCurrenciesErr:p
      }),e.jsx(Mi,{
        freelancerCurrencies:a,freelancerCurrenciesLoading:r,freelancerCurrenciesLoaded:c,freelancerCurrenciesErr:p
      })]
    })
  })
},
Bi=({
  isAddingToCart:t,setIsAddingToCart:a,product:s
})=>{
  const r=re(y=>y.user),
  l=be(),
  [c,u]=i.useState(!1),
  [p,d]=i.useState({
    hasErr:!1,errMsg:""
  }),
  g={
    isOnSale:s.sale_price?.trim()!=="",
    onSaleDiscountPercent:s.sale_price?.trim()!==""?Math.round((Number(s.regular_price)-Number(s.sale_price))/Number(s.regular_price)*100):0
  },
  m=s.thumbnail,
  v=zt.sanitize(s.description);
  return e.jsxs("div",{
    className:"options-box border-box box-wrapper",children:[g.isOnSale&&g.onSaleDiscountPercent>0&&e.jsxs("div",{
      className:"onsale",children:[e.jsx(Ci,{
        
      }),e.jsxs("div",{
        className:"text",children:[e.jsxs("span",{
          children:[g.onSaleDiscountPercent,"%"]
        }),e.jsx("em",{
          children:"OFF"
        })]
      })]
    }),m&&e.jsx("div",{
      className:"product-img",children:e.jsx("img",{
        src:m,alt:s.name
      })
    }),e.jsx("div",{
      className:"title-lg mg-tp-10",children:s.name
    }),e.jsx("div",{
      className:"product-description description-xs mg-tp-15",dangerouslySetInnerHTML:{
        __html:v
      }
    }),e.jsxs("div",{
      className:"product-price mg-tp-30",children:[g.isOnSale&&g.onSaleDiscountPercent>0&&e.jsxs(e.Fragment,{
        children:[e.jsx("del",{
          children:s.regular_price
        }),e.jsx("span",{
          children:s.sale_price
        })]
      }),(!g.isOnSale||g.onSaleDiscountPercent===0)&&e.jsx("span",{
        children:s.regular_price
      }),e.jsx("em",{
        children:s.currency.code
      })]
    }),e.jsx("div",{
      className:"relative-position mg-tp-25",children:e.jsxs("button",{
        className:"btn -border-rotate btn-gradient btn-round add-to-card",onClick:async()=>{
          a(!0),u(!0);const y=await chrome.runtime.sendMessage({
            action:"addToCart",userData:{
              id:s.id,quantity:1,username:r.username_api,token:r.token,ck:r.clientKeyID,cs:r.secretKeyID
            }
          });if(y.valid)d({
            hasErr:!1,errMsg:""
          }),l("/checkout",{
            replace:!0
          });else{
            let x=y.error.errorDescription;x===""&&(x="Connection Error. Please Try Again"),d({
              hasErr:!0,errMsg:x
            })
          }
          a(!1),u(!1)
        },disabled:t,children:[c&&e.jsx("svg",{
          className:"el-loader btn-icon",viewBox:"25 25 50 50",children:e.jsx("circle",{
            cx:"50",cy:"50",r:"20"
          })
        }),e.jsx("span",{
          className:"btn-text",children:c?"Adding...":"Add to current plan"
        }),e.jsx(te,{
          
        })]
      })
    }),p.hasErr&&e.jsx("p",{
      className:"color-error description-sm mg-tp-10",children:p.errMsg
    })]
  })
},
Di=()=>{
  const t=re(h=>h.user),
  {
    productList:a,
    setProductList:s
  }
  =Ht(),
  [r,l]=i.useState(!1),
  [c,u]=i.useState({
    hasErr:!1,errMsg:""
  }),
  [p,d]=i.useState(!1),
  [g,m]=i.useState(!1),
  v=async()=>{
    l(!0),
    u({
      hasErr:!1,errMsg:""
    });
    const h=await chrome.runtime.sendMessage({
      action:"getProductsList",userData:{
        username:t.username_api,token:t.token,ck:t.clientKeyID,cs:t.secretKeyID
      }
    });
    if(h.valid)s(h.data.data),
    t.token=h.data.headers.token,
    chrome.storage.local.set({
      user:JSON.stringify(t)
    });
    else{
      let b=h.error.errorDescription;
      b===""&&(b="Connection Error. Please Try Again"),
      s(null),
      u({
        hasErr:!0,errMsg:b
      }),
      h.error?.errorCode<500&&(t.token=h.error.headers.token,chrome.storage.local.set({
        user:JSON.stringify(t)
      }),p||(s(null),d(!0)))
    }
    l(!1)
  };
  i.useEffect(()=>{
    a||r||v()
  },[a,p]);
  const y=a?.slice().sort((h,b)=>{
    const N=h.meta_data.find(j=>j.key==="period_lenth")?.value||"0",o=b.meta_data.find(j=>j.key==="period_lenth")?.value||"0";return parseInt(o)-parseInt(N)
  }),
  x=Te(t.subscriptionStartDate.toString()),
  S=Te(t.subscriptionExpireDate.toString()),
  w=na(t.subscriptionExpireDate.toString());
  return e.jsx("div",{
    className:"content-section",children:e.jsx("div",{
      className:"content-wrapper options-page-content",children:e.jsxs("div",{
        className:"membershipTabWrapper",children:[e.jsxs("div",{
          className:"banner ad-content-box ad-switch-bg lw-row",children:[e.jsx("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:e.jsxs("div",{
              className:"banner-ad-content",children:[e.jsxs("div",{
                className:"ad-content-title-box",style:{
                  display:"flex",alignItems:"flex-end",gap:"0.5em"
                },children:[e.jsx("h4",{
                  className:"title-sm",style:{
                    fontSize:"18px"
                  },children:"Unlock a Free Month!"
                }),e.jsx("img",{
                  src:"/party-popper-svgrepo-com.svg",alt:"Unlock a Free Month Icon",style:{
                    height:"24px"
                  }
                })]
              }),e.jsxs("div",{
                className:"ad-content-description",children:[e.jsx("p",{
                  className:"description-sm",children:"Rate Our Extension on the Web Store"
                }),e.jsxs("div",{
                  className:"rate5stars mg-tp-15",style:{
                    display:"flex",alignItems:"center",gap:"0"
                  },children:[e.jsx(ts,{
                    fill:"#ffc83d",style:{
                      height:"32px",width:"auto"
                    }
                  }),e.jsx(ts,{
                    fill:"#ffc83d",style:{
                      height:"24px",width:"auto"
                    }
                  }),e.jsx(ts,{
                    fill:"#ffc83d",style:{
                      height:"24px",width:"auto"
                    }
                  }),e.jsx(ts,{
                    fill:"#ffc83d",style:{
                      height:"24px",width:"auto"
                    }
                  }),e.jsx(ts,{
                    fill:"#ffc83d",style:{
                      height:"24px",width:"auto"
                    }
                  })]
                }),e.jsx("p",{
                  className:"description-xs",children:"Get 1 Month FREE Subscription!"
                }),e.jsx("a",{
                  href:"https://chromewebstore.google.com/detail/bloopi-freelancer-ai-assi/pgfgkllnaamdlccplcdgglbonhfjmfhe/reviews",target:"_blank",rel:"noopener noreferrer",className:"btn btn-border btn-round gray mg-tp-15",style:{
                    padding:"10px 15px",fontSize:"12px"
                  },children:e.jsx("span",{
                    className:"btn-text",children:"Rate Now & Claim Your Reward!"
                  })
                })]
              })]
            })
          }),e.jsx("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:e.jsx("img",{
              src:"/Cloud-Gen_AI_Banner-rate-new-min.png",alt:"Membership Background Image",className:"--banner-bg",style:{
                width:"auto",height:"100%",maxHeight:"240px",float:"right"
              }
            })
          })]
        }),e.jsxs("div",{
          className:"membership-status-wrapper lw-row no-wrap mg-tp-40",style:{
            gap:"30px"
          },children:[e.jsx("div",{
            className:"lw-col-md-3 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
              className:"options-box",children:e.jsxs("div",{
                className:"box-wrapper",children:[e.jsx("h4",{
                  className:"title-sm",children:"Registered On"
                }),e.jsx("p",{
                  className:"description-md mg-tp-5",children:x?.toDateString()
                })]
              })
            })
          }),e.jsx("div",{
            className:"lw-col-md-3 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
              className:"options-box",children:e.jsxs("div",{
                className:"box-wrapper",children:[e.jsx("h4",{
                  className:"title-sm",children:"Expire Date"
                }),e.jsx("p",{
                  className:"description-md mg-tp-5",children:S?.toDateString()
                })]
              })
            })
          }),e.jsx("div",{
            className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
              className:"options-box",children:e.jsxs("div",{
                className:"box-wrapper flex-heading",children:[e.jsxs("div",{
                  children:[e.jsx("h4",{
                    className:"title-sm",children:"Days to End"
                  }),e.jsx("p",{
                    className:`description-md mg-tp-5 ${w&&"color-"+w.status
                    }`,children:w&&w.msg
                  })]
                }),e.jsx("div",{
                  children:e.jsx("p",{
                    style:{
                      fontSize:"28px",fontWeight:"bold"
                    },className:w?"color-"+w.status:"",children:w&&w.days>=0?w.days:0
                  })
                })]
              })
            })
          })]
        }),e.jsx("div",{
          className:"lw-row mg-tp-60",children:e.jsxs("div",{
            className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12 content-center",children:[e.jsx("h2",{
              className:"title-lg",children:"Choose Your Plan"
            }),e.jsx("p",{
              className:"description-xs mg-tp-5",children:"This subscription will be applied in addition to your current plan"
            })]
          })
        }),e.jsxs("div",{
          className:"products-list-wrapper mg-tp-40",children:[r&&e.jsx("div",{
            className:"loading-products",children:e.jsxs("div",{
              className:"loader-box",children:[e.jsx("svg",{
                className:"el-loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                  cx:"50",cy:"50",r:"20"
                })
              }),e.jsx("p",{
                className:"description-md",children:"Loading..."
              })]
            })
          }),c.hasErr&&e.jsx("p",{
            className:"errorMsgBox",children:c.errMsg
          }),c.hasErr&&e.jsx("button",{
            className:"btn btn-border mg-tp-10",type:"button",onClick:async()=>{
              s(null),u({
                hasErr:!1,errMsg:""
              }),await v()
            },disabled:r,children:"Reload Products"
          }),e.jsxs("div",{
            className:"lw-row no-wrap",style:{
              gap:"30px"
            },children:[y&&!r&&y?.length===0&&e.jsx("div",{
              className:"single-product lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:e.jsx("p",{
                className:"title-sm title-normal-weight content-center",children:"No Products found."
              })
            }),y&&!r&&y?.map((h,b)=>e.jsx("div",{
              className:`single-product lw-col-md-${12/y?.length
              } lw-col-sm-12 lw-col-xs-12`,style:{
                gap:"30px"
              },children:e.jsx(Bi,{
                isAddingToCart:g,setIsAddingToCart:m,product:h
              })
            },b))]
          })]
        }),e.jsxs("div",{
          className:"payment-icons-wrapper mg-tp-40",children:[e.jsx("h6",{
            className:"title-sm",children:"Secure Payment Options"
          }),e.jsx("p",{
            className:"description-sm mg-tp-10",children:"We accept a variety of payment methods for your convenience, including credit cards, debit cards, PayPal, and cryptocurrency. Shop with confidence knowing your transactions are safe and easy!"
          }),e.jsx("img",{
            className:"mg-tp-10",src:"/cryptoicons.png",alt:"Payment Icons",style:{
              width:"60%",maxWidth:"400px"
            }
          })]
        })]
      })
    })
  })
},
Fi=()=>{
  const t=re(p=>p.user),
  a=Ye(p=>p.theme),
  s=be(),
  r=i.useRef(null),
  [l,c]=i.useState(!1);
  i.useEffect(()=>{
    const p=r.current,d=()=>{
      p?.contentWindow&&c(!0)
    },g=m=>{
      if(m.origin===$t){
        const{
          type:v,data:y
        }
        =m.data;v==="updateHeight"&&p?p&&(p.style.height=y+"px"):v==="page"?y==="single-product"?s("/membership",{
          replace:!0
        }):y!=="checkout"&&s("/",{
          replace:!0
        }):v==="order"&&y==="complete"?chrome.storage.local.set({
          userNeedUpdate:"true"
        }):v==="getTheme"&&chrome.storage.local.get("theme",function(x){
          let S;x.theme?S=x.theme:S=window.matchMedia("(prefers-color-scheme: dark)").matches?"theme-dark":"theme-light",r.current?.contentWindow&&r.current.contentWindow.postMessage({
            type:"themeMode",data:S
          },"*")
        })
      }
    };return window.addEventListener("message",g),p?.addEventListener("load",d),()=>{
      window.removeEventListener("message",g),p?.removeEventListener("load",d)
    }
  },[r]);
  const u=i.useRef(null);
  return i.useEffect(()=>{
    const p=u.current;p?.submit(),p?.remove()
  },[u]),
  i.useEffect(()=>{
    l&&r.current?.contentWindow&&r.current.contentWindow.postMessage({
      type:"themeMode",data:a
    },"*")
  },[a,l]),
  e.jsx("div",{
    className:"checkout-iframe-wrapper content-section",children:e.jsx("div",{
      className:"iframe-inner content-wrapper options-page-content",children:e.jsx("div",{
        className:"iframe-box",children:e.jsx("div",{
          className:"iframe-box-wrapper",children:e.jsxs("div",{
            className:"content-wrapper",children:[!l&&e.jsx("div",{
              className:"iframe-loader",children:e.jsxs("div",{
                className:"checkout-skeleton-loader",children:[e.jsxs("div",{
                  className:"lw-row no-wrap",style:{
                    gap:"20px"
                  },children:[e.jsx("div",{
                    className:"lw-col-md-8 lw-col-sm-8 lw-col-xs-12",children:e.jsx("div",{
                      className:"skeleton",style:{
                        height:"60vh",borderRadius:"15px"
                      }
                    })
                  }),e.jsx("div",{
                    className:"lw-col-md-4 lw-col-sm-4 lw-col-xs-12",children:e.jsx("div",{
                      className:"skeleton",style:{
                        height:"60vh",borderRadius:"15px"
                      }
                    })
                  })]
                }),e.jsxs("div",{
                  className:"lw-row no-wrap",style:{
                    gap:"20px",marginTop:"20px"
                  },children:[e.jsx("div",{
                    className:"lw-col-md-8 lw-col-sm-8 lw-col-xs-12",children:e.jsx("div",{
                      className:"skeleton",style:{
                        height:"15vh",borderRadius:"15px"
                      }
                    })
                  }),e.jsx("div",{
                    className:"lw-col-md-4 lw-col-sm-4 lw-col-xs-12",children:e.jsx("div",{
                      className:"skeleton",style:{
                        height:"15vh",borderRadius:"15px"
                      }
                    })
                  })]
                })]
              })
            }),e.jsxs("form",{
              ref:u,action:Jt,method:"POST",target:"iframeCheckout",children:[e.jsx("input",{
                type:"hidden",name:"username",value:t.username_account
              }),e.jsx("input",{
                type:"hidden",name:"clientKey",value:t.clientKeyID
              }),e.jsx("input",{
                type:"hidden",name:"clientSecretId",value:t.secretKeyID
              })]
            }),e.jsx("iframe",{
              ref:r,className:"checkout-iframe "+(l?"show":""),name:"iframeCheckout",id:"iframeCheckout",title:"Checkout"
            })]
          })
        })
      })
    })
  })
};
function Li(t){
  return Ee({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"
      },child:[]
    }]
  })(t)
}
const Oi=[{
  question:"How do I install the extension?",answer:e.jsx("p",{
    children:"To install the extension, follow these steps: Visit the Chrome Web Store. Search for 'BLOOPI' Click 'Add to Chrome' and confirm the installation."
  })
},{
  question:"Do I need to pay to use the extension?",answer:e.jsx("p",{
    children:"The extension offers a free trial for the first month. After the trial, users will need to select a subscription plan to continue using premium features."
  })
},{
  question:"How do I acquire my Freelancer API key?",answer:e.jsx("p",{
    children:"To use our extension, you need to acquire your API key from Freelancer.com. Please visit the Freelancer API Guide page."
  })
},{
  question:"How do I ensure my API key and personal information are secure?",answer:e.jsx("p",{
    children:"Your API key is stored in your browser's local storage and is never transmitted or stored on our servers. We do not collect or share personal data from our users."
  })
},{
  question:"What features does the extension offer?",answer:e.jsx("p",{
    children:"BLOOPI offers features such as auto bidding, proposal generation, chat assistance, and more."
  })
},{
  question:"What if I encounter issues while using the extension?",answer:e.jsxs("p",{
    children:["If you experience any issues or have questions, please contact our support team at ",e.jsx("a",{
      className:"btn-link",href:`mailto:${Ne
      }`,children:Ne
    }),"."]
  })
},{
  question:"Can I use the extension on multiple devices?",answer:e.jsx("p",{
    children:"Yes! The extension can be installed on any Chrome browser. However, your API keys are stored locally, so you’ll need to set them up separately on each device."
  })
},{
  question:"What should I do if I forget my subscription details?",answer:e.jsxs("p",{
    children:["If you forget your subscription details or need to reset your account, please contact our support team at ",e.jsx("a",{
      className:"btn-link",href:`mailto:${Ne
      }`,children:Ne
    })," for assistance."]
  })
},{
  question:"Is there a limit to how many proposals I can generate?",answer:e.jsx("p",{
    children:"Not from our extension however you might be limited by your Freelancer membership plan and/or your AI rate limit. Please refer to your subscriptions level for detailed information"
  })
},{
  question:"How can I cancel my subscription?",answer:e.jsx("p",{
    children:"Please note that we do not charge your account automatically. When your subscription expires, you will need to manually recharge if you wish to continue using premium features. Additionally, please be aware that we do not offer refunds for any unused portion of the subscription if you choose to cancel."
  })
},{
  question:"What happens when my subscription expires?",answer:e.jsx("p",{
    children:"When your subscription expires, you will retain access to the free features of the extension but will lose access to premium features. If you wish to continue utilizing premium features, you will need to manually purchase a new subscription. Please note that there are no refunds provided for any unused subscription period upon cancellation."
  })
},{
  question:"How can I provide feedback or suggestions?",answer:e.jsxs("p",{
    children:["Please share your thoughts by contacting us at ",e.jsx("a",{
      className:"btn-link",href:`mailto:${Ne
      }`,children:Ne
    })]
  })
}],
Wi=()=>{
  const[t,a]=i.useState(-1),
  [s,r]=i.useState(""),
  l=i.useRef(null),
  c=Oi.filter(u=>u.question.toLowerCase().includes(s.toLowerCase())||typeof u.answer=="string"&&u.answer.toLowerCase().includes(s.toLowerCase()));
  return e.jsx("div",{
    className:"content-section",children:e.jsx("div",{
      className:"content-wrapper options-page-content",children:e.jsxs("div",{
        className:"lw-row",children:[e.jsxs("div",{
          className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("h2",{
            className:"title-xlg",style:{
              fontSize:"32px"
            },children:"Frequently Asked Questions (FAQ)"
          }),e.jsx("p",{
            className:"description-md mg-tp-20",children:"BLOOPI is a Chrome extension designed to assist users on the Freelancer.com platform by providing AI-driven features such as auto bidding, proposal generation, and chat support with employers."
          }),e.jsx("div",{
            className:"inputWrapper mg-tp-30",children:e.jsxs("div",{
              className:"input-box",children:[e.jsx("div",{
                className:"start-icon",children:e.jsx(Ba,{
                  
                })
              }),s&&s?.trim()!==""&&e.jsx("button",{
                type:"button",onClick:()=>{
                  l?.current&&(l.current.value=""),r("")
                },className:"simple-icon",children:e.jsx(ie,{
                  stroke:"#e60278"
                })
              }),e.jsx("input",{
                type:"text",ref:l,value:s,onChange:u=>r(u.target.value),className:"faq-search-box "+(s&&s?.trim()!==""?"has-value":"")
              }),e.jsx("span",{
                className:"brd"
              }),e.jsx("label",{
                htmlFor:"freelancerAPI",children:"Search FAQs..."
              })]
            })
          })]
        }),e.jsx("ul",{
          className:"faqs-wrapper lw-col-md-12 lw-col-sm-12 lw-col-xs-12 mg-tp-20",children:c.length>0?c.map((u,p)=>e.jsxs("li",{
            className:"faq-item "+(t===p?"active":""),children:[e.jsxs("button",{
              className:"faq-question",onClick:()=>(d=>{
                a(t===d?-1:d)
              })(p),children:[e.jsx("span",{
                className:"text",children:u.question
              }),e.jsx(Li,{
                className:"icon"
              })]
            }),e.jsx("div",{
              className:"faq-answer "+(t===p?"visible":""),children:u.answer
            })]
          },p)):e.jsx("li",{
            className:"description-md",children:"No FAQs found for your search."
          })
        })]
      })
    })
  })
},
Ti=()=>e.jsx("div",{
  className:"content-section",children:e.jsx("div",{
    className:"content-wrapper options-page-content",children:e.jsx("div",{
      className:"lw-row",children:e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("h2",{
          className:"title-xlg",style:{
            fontSize:"32px"
          },children:"Terms and Conditions"
        }),e.jsx("p",{
          className:"title-xs title-normal-weight mg-tp-20",children:"Last Updated: Dec 01 2024"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"Welcome to BLOOPI! These Terms and Conditions govern your use of our Chrome extension, which assists users on the Freelancer.com platform by providing AI-driven features such as auto bidding, proposal generation, and chat support."
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"By using our Chrome extension, you agree to these Terms and Conditions. If you do not agree, please do not use our service."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"1. Acceptance of Terms"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"By accessing or using BLOOPI, you agree to comply with these Terms and Conditions. If you are using the service on behalf of an organization, you are agreeing to these Terms on behalf of that organization."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"2. Eligibility"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"You must be at least 18 years of age to use this extension. By using the extension, you represent and warrant that you meet this requirement"
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"3. User Obligations"
        }),e.jsxs("ul",{
          className:"list-style mg-tp-15",children:[e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Personal API Keys: "
            }),"Users are responsible for acquiring their own Freelancer API key and any relevant AI keys. The extension does not provide these keys."]
          }),e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Subscription Plan: "
            }),"Access to certain features of the extension requires a subscription. Users can try the extension for free for the first month. After the trial, a subscription fee will be charged."]
          }),e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Usage Restrictions: "
            }),"Users agree to use the extension in compliance with all applicable laws and agree not to engage in any fraudulent or deceptive activities."]
          })]
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"4. User-generated Content"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"You may generate content (such as proposals and messages) using our extension. You retain ownership of any content you create; however, you grant us a non-exclusive, royalty-free, perpetual, and worldwide license to use, reproduce, modify, and distribute this content for the purpose of operating the extension."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"5. Third-party Services"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"BLOOPI may integrate with third-party services, including Freelancer.com. You acknowledge that your use of these services is governed by their respective terms and privacy policies."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"6. Intellectual Property"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"All content, trademarks, and other intellectual property associated with BLOOPI are owned or licensed by us. You may not use any of our intellectual property without our express written permission."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"7. Disclaimer of Warranties"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"The extension is provided on an “as is” and “as available” basis. We do not warrant that the extension will be uninterrupted or error-free. You acknowledge that you use the extension at your own risk."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"8. Limitation of Liability"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"In no event shall BLOOPI be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of your use of the extension or any services or content obtained through the extension."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"9. Changes to the Terms"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"We reserve the right to modify these Terms and Conditions at any time. We will notify you of any significant changes. Your continued use of the extension after changes are made will constitute your acceptance of the new Terms."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"10. Governing Law"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"These Terms and Conditions shall be governed by and construed in accordance with the laws of the laws of the Province of Ontario."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"11. Contact Information"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:["For any questions regarding these Terms and Conditions, please contact us at ",e.jsx("a",{
            className:"btn-link",href:`mailto:${Ne
            }`,children:Ne
          }),"."]
        })]
      })
    })
  })
});
function Ri(){
  const t=Ye(a=>a.theme);
  return e.jsxs("button",{
    "aria-label":"theme toggler",className:"theme-toggler-btn",onClick:a=>{
      a.preventDefault(),t==="theme-light"?chrome.storage.local.set({
        theme:"theme-dark"
      }):chrome.storage.local.set({
        theme:"theme-light"
      })
    },children:[e.jsx("svg",{
      viewBox:"0 0 16 16",className:"sun-icon",children:e.jsx("path",{
        d:"M4.50663 3.2267L3.30663 2.03337L2.36663 2.97337L3.55996 4.1667L4.50663 3.2267ZM2.66663 7.00003H0.666626V8.33337H2.66663V7.00003ZM8.66663 0.366699H7.33329V2.33337H8.66663V0.366699ZM13.6333 2.97337L12.6933 2.03337L11.5 3.2267L12.44 4.1667L13.6333 2.97337ZM11.4933 12.1067L12.6866 13.3067L13.6266 12.3667L12.4266 11.1734L11.4933 12.1067ZM13.3333 7.00003V8.33337H15.3333V7.00003H13.3333ZM7.99996 3.6667C5.79329 3.6667 3.99996 5.46003 3.99996 7.6667C3.99996 9.87337 5.79329 11.6667 7.99996 11.6667C10.2066 11.6667 12 9.87337 12 7.6667C12 5.46003 10.2066 3.6667 7.99996 3.6667ZM7.33329 14.9667H8.66663V13H7.33329V14.9667ZM2.36663 12.36L3.30663 13.3L4.49996 12.1L3.55996 11.16L2.36663 12.36Z"
      })
    }),e.jsx("svg",{
      viewBox:"0 0 13 15",className:"moon-icon",children:e.jsx("path",{
        d:"M10.6111 12.855C11.591 12.1394 12.3151 11.1979 12.7723 10.1623C10.4824 10.4065 8.1342 9.46314 6.67948 7.47109C5.22476 5.47905 5.04093 2.95516 5.97054 0.848179C4.84491 0.968503 3.72768 1.37162 2.74781 2.08719C-0.224105 4.25747 -0.874706 8.43084 1.29558 11.4028C3.46586 14.3747 7.63923 15.0253 10.6111 12.855Z"
      })
    })]
  })
}
const Ui=({
  setShowSignOutPopup:t
})=>{
  const[a,s]=i.useState(""),
  r=Ze();
  return i.useEffect(()=>{
    s(me(r.pathname))
  },[r]),
  e.jsxs("header",{
    className:"options-header-wrapper lw-container",children:[e.jsx("div",{
      className:"header-left",children:e.jsx("h1",{
        className:"header-title",children:a
      })
    }),e.jsxs("div",{
      className:"header-right",children:[e.jsx(Ri,{
        
      }),e.jsxs("button",{
        onClick:()=>t(!0),type:"button",className:"btn btn-round btn-white sign-out-btn",title:"Sign Out",children:[e.jsx("span",{
          className:"btn-text",children:"Sign Out"
        }),e.jsx(ar,{
          className:"btn-icon"
        })]
      })]
    })]
  })
},
qi=()=>e.jsx("div",{
  className:"content-section",children:e.jsx("div",{
    className:"content-wrapper options-page-content",children:e.jsx("div",{
      className:"lw-row",children:e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("h2",{
          className:"title-xlg content-center mg-tp-40",children:"404 - Not Found"
        }),e.jsx("p",{
          className:"description-lg mg-tp-10 content-center",children:"The page you are looking for does not exist."
        })]
      })
    })
  })
}),
Vi=()=>{
  const t=new Date().getFullYear(),
  [a,s]=i.useState("");
  return i.useEffect(()=>{
    if(chrome&&chrome.runtime&&chrome.runtime.getManifest){
      const r=chrome.runtime.getManifest();s(r.version)
    }
    else s("Unknown")
  },[]),
  e.jsxs("footer",{
    className:"options-footer-wrapper",children:[e.jsx("div",{
      className:"footer-left",children:e.jsxs("p",{
        className:"footerNote",children:["© ",t," BLERPIFY. All rights reserved. Version: ",a]
      })
    }),e.jsx("div",{
      className:"footer-btn",children:e.jsx("a",{
        href:Gs,title:"BLOOPI Website",className:"btn btn-circle",target:"_blank",type:"button",children:e.jsx(vr,{
          className:"btn-icon"
        })
      })
    })]
  })
},
Ki=()=>{
  const t=be(),
  a=Ye(x=>x.theme),
  s=je(x=>x.freelancerAPI),
  r=Ge(x=>x.AIModel),
  l=re(x=>x.user),
  c=la(x=>x.autoBidHistory),
  u=new Date,
  p=l?.subscriptionExpireDate&&Te(l?.subscriptionExpireDate.toString());
  let d={
    hasErr:!1,
    errMsg:""
  };
  s&&(s.status>299||s.errMsg!=="")&&(d={
    hasErr:!0,errMsg:s.errMsg!==""?s.errMsg:"Freelancer API Key missing."
  });
  let g={
    hasErr:!1,
    errMsg:""
  };
  r&&(r.status>299||r.errMsg!=="")&&(g={
    hasErr:!0,errMsg:r.errMsg!==""?r.errMsg:"AI API Key missing."
  });
  let m,
  v={
    hasErr:!1,
    errMsg:""
  };
  !l||l.username_account!==""&&l.username_account===l.username_api&&l.username_account===l.username_current?l&&l?.subscriptionStatus!==""&&p&&p<u&&(v={
    hasErr:!0,errMsg:"Subscription Expired."
  }):v={
    hasErr:!0,
    errMsg:"Account setup is required."
  },
  l&&l.subscriptionExpireDate?.toString().trim()!==""&&(m=na(l.subscriptionExpireDate.toString()));
  const y=l?.freelancer_details?.cover_image?.current_image?.url&&l?.freelancer_details?.cover_image?.current_image?.url?.trim()!==""?"https:"+l.freelancer_details.cover_image.current_image.url:cr;
  return e.jsx("div",{
    className:"content-section",children:e.jsxs("div",{
      className:"content-wrapper options-page-content",children:[e.jsx("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:e.jsxs("div",{
          className:"dashboard-banner",children:[e.jsx("img",{
            src:y,alt:"Dashboard Banner Background Image",className:"banner-bg"
          }),e.jsxs("div",{
            className:"profile-header",children:[e.jsx("div",{
              className:"img-wrapper",children:e.jsx("img",{
                src:`https:${l.freelancer_details.avatar_large_cdn
                }`,alt:"Profile"
              })
            }),e.jsxs("div",{
              className:"profile-content-wrapper",children:[e.jsxs("div",{
                className:"profile-header-titles",children:[e.jsx("div",{
                  className:"title-wrapper",children:e.jsx("h4",{
                    className:"title-xlg",style:{
                      fontSize:"32px"
                    },children:l.freelancer_details.public_name
                  })
                }),e.jsxs("div",{
                  className:"badges-wrapper",children:[l.freelancer_details.status.freelancer_verified_user&&e.jsx(Ra,{
                    title:"Verified Freelancer",className:"icon color-verified"
                  }),l.freelancer_details.preferred_freelancer&&e.jsx(Ys,{
                    title:"Preferred Freelancer",className:"icon color-preferred-freelancer"
                  }),l.freelancer_details?.corporate?.status&&l.freelancer_details?.corporate?.status==="active"&&e.jsx(Ua,{
                    title:"Corporate Freelancer",className:"icon color-company"
                  })]
                })]
              }),e.jsxs("div",{
                className:"profile-subheader-details",children:[e.jsxs("a",{
                  className:"description-lg",style:{
                    fontSize:"21px"
                  },href:`${ra
                  }/u/${l.freelancer_details.username
                  }`,target:"_blank",children:["@",l.freelancer_details.username]
                }),e.jsxs("div",{
                  className:"icons-summary-wrapper",children:[e.jsxs("div",{
                    title:"Overall Rating",className:"icon-summary",children:[e.jsx(qa,{
                      rating:l.freelancer_details?.reputation.entire_history.overall.toFixed(1),className:"icon"
                    }),e.jsx("span",{
                      className:"description-lg",children:l.freelancer_details.reputation.entire_history.overall.toFixed(1)
                    })]
                  }),e.jsxs("div",{
                    title:"Number of reviews",className:"icon-summary",children:[e.jsx(Ma,{
                      className:"icon color-warning"
                    }),e.jsx("span",{
                      className:"description-lg",children:l.freelancer_details.reputation.entire_history.reviews
                    })]
                  }),e.jsxs("div",{
                    title:"Percentage of successfully completed jobs",className:"icon-summary",children:[e.jsx(Ea,{
                      className:"icon color-verified"
                    }),e.jsxs("span",{
                      className:"description-lg",children:[(100*l.freelancer_details.reputation.entire_history.completion_rate).toFixed(0),"%"]
                    })]
                  })]
                })]
              })]
            })]
          })]
        })
      }),e.jsxs("div",{
        className:"lw-row no-wrap mg-tp-30",style:{
          gap:"30px"
        },children:[e.jsx("div",{
          className:"lw-col-md-8 lw-col-sm-12 lw-col-xs-12",children:e.jsxs("div",{
            className:"lw-row no-wrap",style:{
              gap:"30px"
            },children:[e.jsx("div",{
              className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
                className:"options-box-border",style:{
                  height:"100%"
                },children:e.jsx("div",{
                  className:"box-wrapper",style:{
                    height:"100%"
                  },children:e.jsxs("div",{
                    className:"card-box",style:{
                      height:"100%",width:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between"
                    },children:[e.jsxs("div",{
                      className:"card-heading",children:[e.jsx(Ys,{
                        className:"card-img",fill:"#29b2fe"
                      }),e.jsx("h3",{
                        className:"title-xs",children:"API"
                      })]
                    }),e.jsxs("div",{
                      className:"card-content mg-tp-20",children:[l&&l.username_api&&e.jsxs("div",{
                        children:[e.jsx("h4",{
                          className:"title-sm",children:"Freelancer"
                        }),e.jsxs("p",{
                          className:"description-xs mg-tp-5",children:["@",l.username_api," ",d.hasErr?e.jsx(qs,{
                            className:"color-warning"
                          }):e.jsx(Ce,{
                            className:"color-success"
                          })]
                        })]
                      }),e.jsx("button",{
                        onClick:()=>{
                          t("/profile",{
                            replace:!0
                          })
                        },type:"button",className:"btn btn-round btn-white icon-only xlg",title:"Modify Freelancer API",children:e.jsx(ya,{
                          className:"btn-icon"
                        })
                      })]
                    }),d.hasErr&&e.jsx("p",{
                      className:"errorMsgBox mg-tp-5",children:d.errMsg
                    })]
                  })
                })
              })
            }),e.jsx("div",{
              className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
                className:"options-box-border",style:{
                  height:"100%"
                },children:e.jsx("div",{
                  className:"box-wrapper",style:{
                    height:"100%"
                  },children:e.jsxs("div",{
                    className:"card-box",style:{
                      height:"100%",width:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between"
                    },children:[e.jsxs("div",{
                      className:"card-heading",children:[(r&&r.provider)==="Gemini"&&e.jsx("img",{
                        className:"card-img",src:ws,alt:"Gemini Logo"
                      }),(r&&r.provider)==="ChatGPT"&&e.jsx("img",{
                        className:"card-img",src:We,alt:"ChatGPT Logo"
                      }),(r&&r.provider)==="groq"&&e.jsx("img",{
                        className:"card-img",src:Ka,alt:"Groc Logo"
                      }),e.jsx("h3",{
                        className:"title-xs",children:"API"
                      })]
                    }),e.jsxs("div",{
                      className:"card-content mg-tp-20",children:[r&&r.model&&e.jsxs("div",{
                        children:[e.jsx("h4",{
                          className:"title-sm",children:r.provider
                        }),e.jsxs("p",{
                          className:"description-xs mg-tp-5",children:[r.model," ",g.hasErr?e.jsx(qs,{
                            className:"color-warning"
                          }):e.jsx(Ce,{
                            className:"color-success"
                          })]
                        })]
                      }),e.jsx("button",{
                        onClick:()=>{
                          t("/aimodels",{
                            replace:!0
                          })
                        },type:"button",className:"btn btn-round btn-white icon-only xlg",title:"Modify AI API",children:e.jsx(ya,{
                          className:"btn-icon"
                        })
                      })]
                    }),g.hasErr&&e.jsx("p",{
                      className:"errorMsgBox mg-tp-5",children:g.errMsg
                    })]
                  })
                })
              })
            })]
          })
        }),e.jsx("div",{
          className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
            className:"options-box-border",style:{
              height:"100%"
            },children:e.jsx("div",{
              className:"box-wrapper",style:{
                height:"100%"
              },children:e.jsxs("div",{
                className:"card-box",style:{
                  height:"100%",width:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between"
                },children:[e.jsxs("div",{
                  className:"card-heading",children:[e.jsx(Js,{
                    className:"card-img"
                  }),e.jsx("h3",{
                    className:"title-xs",children:"BLOOPI"
                  })]
                }),e.jsxs("div",{
                  className:"card-content mg-tp-20",children:[e.jsxs("div",{
                    children:[e.jsx("h3",{
                      className:"title-sm",children:"Subscription"
                    }),m&&e.jsxs("p",{
                      className:`description-xs mg-tp-5 ${m&&"color-"+m.status
                      }`,children:[m.msg," ",v.hasErr?e.jsx(qs,{
                        className:"color-warning"
                      }):e.jsx(Ce,{
                        className:"color-success"
                      })]
                    })]
                  }),e.jsx("button",{
                    onClick:()=>{
                      t("/membership",{
                        replace:!0
                      })
                    },type:"button",className:"btn btn-round btn-white icon-only xlg",title:"Renew Subscription",children:e.jsx(tr,{
                      className:"btn-icon"
                    })
                  })]
                }),v.hasErr&&e.jsx("p",{
                  className:"errorMsgBox mg-tp-5",children:v.errMsg
                })]
              })
            })
          })
        })]
      }),e.jsxs("div",{
        className:"lw-row no-wrap",style:{
          gap:"30px"
        },children:[e.jsx("div",{
          className:"lw-col-md-8 lw-col-sm-12 lw-col-xs-12",children:e.jsx("div",{
            className:"options-box",children:e.jsx("div",{
              className:"box-wrapper",children:e.jsxs("div",{
                className:"card-box",children:[e.jsxs("div",{
                  className:"card-heading",children:[e.jsxs("div",{
                    children:[e.jsxs("h3",{
                      className:"title-sm",children:["Total Auto Bids ",e.jsx("em",{
                        className:"description-xs",style:{
                          fontSize:"0.75em"
                        },children:"(Last 2 Days)"
                      })]
                    }),e.jsx("p",{
                      className:"title-xlg mg-tp-5",children:c.totalAutoBids
                    })]
                  }),e.jsx("img",{
                    className:"card-img",src:"/autobid.svg",alt:"Auto Bid Image",style:{
                      height:"120px"
                    }
                  })]
                }),e.jsxs("div",{
                  className:"card-content mg-tp-20",children:[c&&e.jsxs(e.Fragment,{
                    children:[e.jsxs("div",{
                      children:[e.jsx("h6",{
                        className:"description-sm",children:"Successful"
                      }),e.jsx("p",{
                        className:"title-lg mg-tp-5",children:c.totalSuccessAutoBids
                      })]
                    }),e.jsxs("div",{
                      children:[e.jsx("h6",{
                        className:"description-sm",children:"Failed"
                      }),e.jsx("p",{
                        className:"title-lg mg-tp-5",children:c.totalFailedAutoBids
                      })]
                    })]
                  }),e.jsx("button",{
                    onClick:()=>{
                      t("/autobidhistory",{
                        replace:!0
                      })
                    },type:"button",className:"btn btn-round btn-white icon-only xlg",title:"Auto Bids Page",children:e.jsx(Hs,{
                      className:"btn-icon"
                    })
                  })]
                })]
              })
            })
          })
        }),e.jsx("div",{
          className:"lw-col-md-4 lw-col-sm-12 lw-col-xs-12",style:{
            display:"flex",alignItems:"flex-end",justifyContent:"flex-end"
          },children:e.jsxs("svg",{
            fill:a==="theme-dark"?"#eee":"#666",style:{
              width:"50%",height:"auto"
            },version:"1.1",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 412 200",children:[e.jsx("path",{
              d:"M0 0 C2.27780172 -0.00322033 4.55560324 -0.00658496 6.83340454 -0.01008606 C11.56830323 -0.01602691 16.30318379 -0.01793068 21.03808594 -0.01733398 C27.11206395 -0.01723144 33.18592748 -0.03100015 39.25987816 -0.04810619 C43.94547059 -0.0591917 48.63103474 -0.06125443 53.31663895 -0.06072426 C55.5581973 -0.06190509 57.79975637 -0.06633264 60.04130173 -0.07405663 C63.15701348 -0.08380727 66.27246809 -0.08100048 69.38818359 -0.07495117 C70.31381607 -0.08057068 71.23944855 -0.08619019 72.19313049 -0.09197998 C73.46245171 -0.08568825 73.46245171 -0.08568825 74.75741577 -0.07926941 C75.4921279 -0.07981418 76.22684002 -0.08035894 76.98381615 -0.08092022 C78.9140625 0.16796875 78.9140625 0.16796875 81.9140625 2.16796875 C82.2890625 4.66796875 82.2890625 4.66796875 81.9140625 7.16796875 C78.04604488 9.74664716 74.98936724 9.32549944 70.52734375 9.14453125 C69.71033493 9.11950531 68.89332611 9.09447937 68.05155945 9.06869507 C65.44280213 8.98654151 62.83480718 8.88993487 60.2265625 8.79296875 C58.45771341 8.73472438 56.68883305 8.6774212 54.91992188 8.62109375 C50.58419716 8.48096976 46.24910062 8.32788194 41.9140625 8.16796875 C39.98671656 30.47498395 39.29424986 52.81534171 38.61181641 75.18920898 C38.55292488 77.04119904 38.55292488 77.04119904 38.49284363 78.93060303 C38.41820299 81.28427721 38.34750916 83.63808064 38.28120422 85.99200439 C38.24762314 87.04031433 38.21404205 88.08862427 38.17944336 89.16870117 C38.1521666 90.08938889 38.12488983 91.0100766 38.0967865 91.95866394 C37.9140625 94.16796875 37.9140625 94.16796875 36.9140625 96.16796875 C35.2640625 95.83796875 33.6140625 95.50796875 31.9140625 95.16796875 C30.97848187 90.43657157 30.7770594 85.85640751 30.80053711 81.05126953 C30.80039108 80.26035416 30.80024506 79.46943878 30.8000946 78.65455627 C30.80078761 76.05743606 30.80855121 73.46038884 30.81640625 70.86328125 C30.8182726 69.05581705 30.81969548 67.24835234 30.82069397 65.44088745 C30.82450201 60.69639679 30.83431762 55.95193701 30.84539795 51.2074585 C30.85564895 46.36096616 30.86019948 41.51446881 30.86523438 36.66796875 C30.87594148 27.16795522 30.89299725 17.66796456 30.9140625 8.16796875 C27.6140625 8.16796875 24.3140625 8.16796875 20.9140625 8.16796875 C20.52927734 9.20050781 20.52927734 9.20050781 20.13671875 10.25390625 C18.25307201 14.74336461 15.81869336 18.94416963 13.47265625 23.20703125 C8.64669814 33.9326093 10.60945366 48.73372084 10.43725586 60.31054688 C10.39767477 62.8570092 10.34618558 65.40301004 10.29296875 67.94921875 C10.2845546 68.73043091 10.27614044 69.51164307 10.26747131 70.31652832 C10.18036873 74.11140733 10.06872063 75.93598155 7.9140625 79.16796875 C4.0390625 78.29296875 4.0390625 78.29296875 2.9140625 77.16796875 C2.81980655 75.02053326 2.79663602 72.86995849 2.80053711 70.72045898 C2.80039108 70.04731659 2.80024506 69.37417419 2.8000946 68.68063354 C2.80079372 66.44591091 2.80858598 64.21127065 2.81640625 61.9765625 C2.81827044 60.43099513 2.81969434 58.88542718 2.82069397 57.33985901 C2.8245191 53.26439798 2.83434933 49.18897238 2.84539795 45.11352539 C2.85561218 40.95784993 2.86019161 36.80216876 2.86523438 32.64648438 C2.87597161 24.48696288 2.89304796 16.32747022 2.9140625 8.16796875 C-37.66143125 10.03568959 -37.66143125 10.03568959 -78.1484375 13.23046875 C-79.00756744 13.31228394 -79.86669739 13.39409912 -80.75186157 13.47839355 C-85.46321717 13.93203118 -90.16990677 14.41784126 -94.87481689 14.93389893 C-97.13880419 15.17356523 -99.40436244 15.38447515 -101.67138672 15.59326172 C-103.12085026 15.74105965 -104.57023582 15.88962499 -106.01953125 16.0390625 C-107.28724365 16.16079834 -108.55495605 16.28253418 -109.86108398 16.40795898 C-113.56160932 17.28007159 -114.55061745 18.45352283 -117.0859375 21.16796875 C-119.56860352 22.06518555 -119.56860352 22.06518555 -122.33984375 22.6171875 C-123.36013672 22.82537109 -124.38042969 23.03355469 -125.43164062 23.24804688 C-126.49318359 23.44849609 -127.55472656 23.64894531 -128.6484375 23.85546875 C-130.20014648 24.17354492 -130.20014648 24.17354492 -131.78320312 24.49804688 C-136.87252333 25.50826259 -141.98211845 26.37853958 -147.12890625 27.0390625 C-148.42671021 27.2100647 -148.42671021 27.2100647 -149.75073242 27.38452148 C-152.88416307 27.09394616 -153.84648584 25.90558975 -155.8359375 23.54296875 C-157.54864608 20.74080084 -158.09424887 19.55860296 -158.0234375 16.23046875 C-157.0859375 14.16796875 -157.0859375 14.16796875 -156.0859375 13.16796875 C-154.3314308 12.85855696 -152.56631988 12.60907823 -150.79907227 12.38354492 C-149.65741104 12.23623932 -148.51574982 12.08893372 -147.3394928 11.93716431 C-146.08148361 11.78000946 -144.82347443 11.62285461 -143.52734375 11.4609375 C-142.22055161 11.29540375 -140.91375946 11.12987 -139.56736755 10.95932007 C-135.26209128 10.41626018 -130.95533717 9.88547196 -126.6484375 9.35546875 C-125.91810303 9.2651173 -125.18776855 9.17476585 -124.43530273 9.08167648 C-97.6830077 5.77250403 -70.9126807 3.08244992 -44.00601196 1.35704041 C-41.83952572 1.21676277 -39.67373671 1.06562759 -37.50839233 0.90870667 C-25.00770646 0.04332719 -12.52627116 0.00420002 0 0 Z ",fill:"#129EEF",transform:"translate(320.0859375,95.83203125)"
            }),e.jsx("path",{
              d:"M0 0 C1.6875 1.27734375 1.6875 1.27734375 3 3 C3.44997552 7.75337779 2.49368368 12.01263264 0.375 16.25 C-4.10503154 21.43740494 -8.67314125 25.2223547 -15 28 C-15 29.65 -15 31.3 -15 33 C-8.90208777 32.43275235 -5.99699289 30.11446305 -1.875 25.75 C0 24 0 24 3 24 C3.14695312 23.39414063 3.29390625 22.78828125 3.4453125 22.1640625 C5.95276388 12.79714643 9.80708946 4.49626018 18.046875 -1.0703125 C20 -2 20 -2 23.25 -2.0625 C26 -1 26 -1 27.9375 0.5 C30.8107887 2.58966451 33.52015033 2.66539907 37 3 C38.44490842 6.81346082 37.49383755 9.19443733 36.125 12.9375 C34.17305065 18.33607321 32.85149158 23.04993578 32.9375 28.8125 C32.94652344 29.60269531 32.95554687 30.39289063 32.96484375 31.20703125 C32.97644531 31.79871094 32.98804688 32.39039063 33 33 C33.66 33 34.32 33 35 33 C35 33.66 35 34.32 35 35 C32.08291076 36.98362069 30.87619096 36.9876191 27.25 36.625 C26.1775 36.41875 25.105 36.2125 24 36 C23.01 33.03 23.01 33.03 22 30 C21.56429687 30.49371094 21.12859375 30.98742187 20.6796875 31.49609375 C17.87355182 34.51481547 15.74244431 36.70302227 11.875 38.25 C9 38 9 38 6.25 35.8125 C4.41367634 33.51709542 3.23301003 31.61734402 2 29 C1.63648438 29.45890625 1.27296875 29.9178125 0.8984375 30.390625 C-6.47324793 39.38786157 -6.47324793 39.38786157 -11.98046875 40.34375 C-16.49714828 40.54712769 -19.48921329 39.80862937 -23 37 C-26.55243932 33.57443352 -26.73342015 29.70651327 -27 25 C-27 23.68 -27 22.36 -27 21 C-27.66 21.33 -28.32 21.66 -29 22 C-31.31 20.35 -33.62 18.7 -36 17 C-43.90102361 24.24260497 -45.94589381 31.651662 -48 42 C-51.73487777 41.5020163 -53.81237635 41.12508244 -57 39 C-57.78399268 32.64284194 -55.89099715 26.73140285 -54.25 20.625 C-53.99734375 19.635 -53.7446875 18.645 -53.484375 17.625 C-51.85579305 11.45267441 -49.79832775 5.7385476 -47 0 C-45.741875 0.12375 -44.48375 0.2475 -43.1875 0.375 C-42.12595703 0.47941406 -42.12595703 0.47941406 -41.04296875 0.5859375 C-39 1 -39 1 -36 3 C-36.33 3.78375 -36.66 4.5675 -37 5.375 C-38.11866511 7.84332497 -38.11866511 7.84332497 -38 10 C-35.69 7.03 -33.38 4.06 -31 1 C-28.03 1.495 -28.03 1.495 -25 2 C-25.01160156 2.78246094 -25.02320313 3.56492187 -25.03515625 4.37109375 C-25.04417969 5.38300781 -25.05320312 6.39492188 -25.0625 7.4375 C-25.07410156 8.44683594 -25.08570313 9.45617187 -25.09765625 10.49609375 C-25.28612676 12.94021067 -25.28612676 12.94021067 -24 14 C-23.6596875 13.41992188 -23.319375 12.83984375 -22.96875 12.2421875 C-19.21281417 6.18873774 -14.92172539 0.68744871 -7.94921875 -1.703125 C-4.91211693 -2.16568961 -2.78418532 -1.18475971 0 0 Z M20.88671875 10.88671875 C16.81993573 15.44185252 13.18407336 21.70014836 12.83984375 27.87109375 C12.91912109 28.92490234 12.91912109 28.92490234 13 30 C17.08584028 28.63805324 17.73397912 26.65420736 19.9375 23 C20.28941406 22.41710205 20.64132812 21.8342041 21.00390625 21.23364258 C23.74126286 16.62259072 25.98201444 11.96088117 28 7 C24.86448034 7 23.14736666 8.90095046 20.88671875 10.88671875 Z M-8.4375 10.35546875 C-11.33224362 13.74955564 -13.6822924 16.65156493 -15 21 C-10.78247239 19.43795274 -8.62600654 16.54865748 -6 13 C-5.14720662 10.78264561 -5.14720662 10.78264561 -5 9 C-7.08677606 8.77131908 -7.08677606 8.77131908 -8.4375 10.35546875 Z ",transform:"translate(301,45)"
            }),e.jsx("path",{
              d:"M0 0 C4.21769142 0.59509893 6.76893469 1.14174992 10 4 C9.835 4.969375 9.67 5.93875 9.5 6.9375 C9.14007707 8.95983571 9.14007707 8.95983571 9 11 C9.49628906 10.50628906 9.99257813 10.01257813 10.50390625 9.50390625 C13.84355762 6.35436786 16.23945714 4.23203003 20.6875 2.875 C24.36932167 3.01393667 26.09201707 3.79698263 29 6 C28.67 7.65 28.34 9.3 28 11 C28.721875 10.071875 29.44375 9.14375 30.1875 8.1875 C33.62298094 4.11688814 36.2336002 2.1496949 41.6875 1.6875 C45 2 45 2 47 4 C46.67236002 9.45384053 45.01732314 14.06201268 43 19.0625 C41.13332162 23.71598831 39.62645293 27.98054592 39 33 C40.98 32.505 40.98 32.505 43 32 C43.495 34.475 43.495 34.475 44 37 C40.92643725 39.04904183 40.02401425 39.31626643 36.5 39.375 C35.33984375 39.41753906 35.33984375 39.41753906 34.15625 39.4609375 C32 39 32 39 30.23046875 37.35546875 C28.66799021 34.3644384 28.70015195 32.29545838 28.8125 28.9375 C28.85310547 27.37322266 28.85310547 27.37322266 28.89453125 25.77734375 C28.92933594 24.86082031 28.96414062 23.94429687 29 23 C29 22.01 29 21.02 29 20 C24.71 26.6 20.42 33.2 16 40 C11 39 11 39 9.13671875 37.3203125 C7.58364326 34.15011716 8.09387671 32.29581497 8.8125 28.875 C9.02519531 27.82054688 9.23789062 26.76609375 9.45703125 25.6796875 C9.63621094 24.79539062 9.81539062 23.91109375 10 23 C10 22.34 10 21.68 10 21 C5.1546953 27.43235239 0.68304154 33.82869316 -3 41 C-5.68820331 40.62921334 -6.81056038 40.19631272 -8.72265625 38.21484375 C-11.47119581 33.44902745 -10.4698326 28.09699297 -9.30859375 22.9140625 C-6.98760112 14.89255659 -3.67435773 7.48344192 0 0 Z ",transform:"translate(20,57)"
            }),e.jsx("path",{
              d:"M0 0 C4.38249366 1.33909529 6.57949251 3.08994944 9 7 C8.66331477 10.70353756 6.77853304 12.65594525 4.375 15.375 C-0.60296736 21.37731443 -3.7574182 27.96765073 -7 35 C-6.05253906 34.20335937 -5.10507813 33.40671875 -4.12890625 32.5859375 C1.45637584 27.88974113 1.45637584 27.88974113 5.625 28.1875 C8 29 8 29 10 32 C10.93397581 36.98448142 10.36188978 41.02720809 7.75 45.375 C5.82203766 48.13237064 3.93232183 50.26232781 1 52 C2.90603702 59.62414808 7.63466842 65.50682477 14 70 C11.80421064 73.4254314 10.53908891 74.8203037 6.625 76.125 C2.97859203 75.99926179 1.08233734 75.58981124 -1.58203125 73.046875 C-4.90281616 68.25323508 -6.40503553 62.55097872 -8 57 C-8.36738281 55.75476563 -8.36738281 55.75476563 -8.7421875 54.484375 C-9.1875 52.4375 -9.1875 52.4375 -9 49 C-6.375 46.5 -6.375 46.5 -4.703125 45.36328125 C-1.62583934 42.90004113 0.0941474 39.39848938 2 36 C-5.69304341 39.07046908 -9.7376232 48.84786626 -13 56 C-14.0541518 59.16245541 -14.31275672 61.86948218 -14.5625 65.1875 C-14.64628906 66.27417969 -14.73007813 67.36085938 -14.81640625 68.48046875 C-14.87699219 69.31191406 -14.93757813 70.14335938 -15 71 C-19.71875 70.265625 -19.71875 70.265625 -22.25 67.875 C-26.16450803 61.44402253 -24.83088382 55.15809449 -23.203125 48.203125 C-18.80074315 32.01927999 -12.06723137 12.06723137 0 0 Z M-9 36 C-8 38 -8 38 -8 38 Z ",transform:"translate(125,24)"
            }),e.jsx("path",{
              d:"M0 0 C0.99 0.66 1.98 1.32 3 2 C5.33572197 2.55319731 7.67183149 2.94530525 10.0390625 3.33984375 C11.00972656 3.66662109 11.00972656 3.66662109 12 4 C13.3508699 8.0526097 11.9239437 10.70648554 10.5625 14.5625 C8.45341611 20.83792968 7.27791643 26.32473851 8 33 C8.66 33.33 9.32 33.66 10 34 C10 34.66 10 35.32 10 36 C7.27075574 37.8558861 5.80802824 37.99663207 2.4375 37.9375 C-1 37 -1 37 -2.9375 34.4375 C-3.288125 33.633125 -3.63875 32.82875 -4 32 C-4.50789063 32.51691406 -5.01578125 33.03382812 -5.5390625 33.56640625 C-11.18508553 38.96924851 -11.18508553 38.96924851 -15.3125 39.125 C-17.95991435 38.01678004 -19.32057108 37.29816589 -21 35 C-23.61382784 27.15851648 -21.67450459 20.5693801 -18.62890625 13.16796875 C-14.91073387 5.93670304 -8.98799942 -2.76553828 0 0 Z M1 8 C-5.28851978 12.71248877 -9.38080405 17.511313 -12 25 C-12.4258991 28.42154456 -12.4258991 28.42154456 -12 31 C-6.96640769 27.65024284 -4.79783279 23.61515903 -2.125 18.375 C-1.70992187 17.59898438 -1.29484375 16.82296875 -0.8671875 16.0234375 C0.69821889 13.07019008 0.69821889 13.07019008 2 10 C1.67 9.34 1.34 8.68 1 8 Z ",transform:"translate(89,56)"
            }),e.jsx("path",{
              d:"M0 0 C4.40867812 0.29391187 7.36337396 1.53992944 11 4 C9.50696356 8.09823267 7.49528148 11.64156685 5.25 15.375 C-4.66627709 32.46341302 -10.59546456 52.17776341 -11 72 C-13.89509796 71.50150631 -15.77879209 71.14747194 -18.25 69.5 C-22.09911132 64.00126954 -21.18740408 57.91992488 -20.125 51.625 C-11.21838521 11.21838521 -11.21838521 11.21838521 0 0 Z ",transform:"translate(359,13)"
            }),e.jsx("path",{
              d:"M0 0 C2.09041822 3.34466915 1.74085421 5.45766559 1.09375 9.265625 C-0.59657052 16.37491424 -4.74766146 20.25673058 -10.4375 24.5 C-12.41529358 25.68251237 -14.31137188 26.59639555 -16.4375 27.5 C-16.4375 29.15 -16.4375 30.8 -16.4375 32.5 C-12.9564406 32.5 -10.92138991 31.91017908 -8.2578125 29.65234375 C-6.26614006 27.6429518 -4.32710677 25.60542481 -2.4375 23.5 C-1.4475 24.16 -0.4575 24.82 0.5625 25.5 C-0.00294425 29.26400202 -1.56060093 31.00046584 -4.25 33.625 C-4.93707031 34.30820313 -5.62414062 34.99140625 -6.33203125 35.6953125 C-10.16768354 38.98301446 -13.26383865 40.01712921 -18.40625 39.8828125 C-22.1621102 39.17497731 -23.84813007 37.27432493 -26.4375 34.5 C-29.14089465 29.02063634 -28.70940485 24.36280401 -27.4375 18.5 C-24.12033158 9.2830926 -19.32279086 2.86302335 -10.8125 -2 C-6.59577596 -2.88773138 -3.6490979 -2.24559871 0 0 Z M-10.1640625 10.14453125 C-11.10378906 11.21767578 -11.10378906 11.21767578 -12.0625 12.3125 C-12.69414062 13.02019531 -13.32578125 13.72789063 -13.9765625 14.45703125 C-15.72833974 16.48811153 -15.72833974 16.48811153 -15.4375 19.5 C-11.62947555 18.0039904 -9.74325443 15.83936849 -7.4375 12.5 C-6.65916466 10.31785432 -6.65916466 10.31785432 -6.4375 8.5 C-8.59353849 8.27010131 -8.59353849 8.27010131 -10.1640625 10.14453125 Z ",transform:"translate(164.4375,52.5)"
            }),e.jsx("path",{
              d:"M0 0 C1.48206495 0.254496 2.96068615 0.52911762 4.4375 0.8125 C5.67306641 1.03873047 5.67306641 1.03873047 6.93359375 1.26953125 C7.61550781 1.51058594 8.29742187 1.75164063 9 2 C10 5 10 5 9.00390625 7.04296875 C8.52824219 7.75066406 8.05257812 8.45835938 7.5625 9.1875 C7.08941406 9.90292969 6.61632812 10.61835937 6.12890625 11.35546875 C5.57009766 12.16951172 5.57009766 12.16951172 5 13 C7.475 13.495 7.475 13.495 10 14 C9.67 15.65 9.34 17.3 9 19 C7.783125 19.020625 6.56625 19.04125 5.3125 19.0625 C3.0147253 19.49293392 3.0147253 19.49293392 1 21 C-3.22628646 29.1038017 -4.62769605 37.94060384 -5 47 C-1.7 46.01 1.6 45.02 5 44 C5 45.32 5 46.64 5 48 C1.89566323 51.03378366 -0.63978164 53.4020272 -5 54 C-8.74442185 53.23099206 -12.03568308 51.7835075 -15 49.375 C-18.6017453 40.82085491 -14.32777919 30.46937517 -12 22 C-12.99 21.67 -13.98 21.34 -15 21 C-15.33 18.69 -15.66 16.38 -16 14 C-13.36 14 -10.72 14 -8 14 C-7.79375 13.175 -7.5875 12.35 -7.375 11.5 C-5.62311015 7.04064403 -2.98989535 3.70446154 0 0 Z ",transform:"translate(220,36)"
            }),e.jsx("path",{
              d:"M0 0 C4.23169259 0.37615045 6.8083482 1.17661571 10 4 C9.56352225 7.38270259 8.53485584 10.17737526 7.125 13.25 C3.85310498 20.42437344 1.71525436 27.13220203 1 35 C-2 36 -2 36 -4.0625 35.25 C-6 34 -6 34 -8 31 C-8.85349159 20.75810096 -7.22785078 9.30795294 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z ",transform:"translate(193,53)"
            }),e.jsx("path",{
              d:"M0 0 C4.99911924 0.47610659 7.97832683 2.03162219 12 5 C10.40956621 10.08938811 7.2553049 13.87456643 4 18 C2.35 17.67 0.7 17.34 -1 17 C-3.00366625 10.98900126 -1.90288558 5.82758708 0 0 Z ",transform:"translate(199,32)"
            }),e.jsx("path",{
              d:"M0 0 C4.99911924 0.47610659 7.97832683 2.03162219 12 5 C11.81450876 8.98806169 11.17479512 11.26768702 8.25 13.9375 C5 16 5 16 2.25 15.9375 C0 15 0 15 -2 13 C-2.01171875 10.46875 -2.01171875 10.46875 -1.6875 7.5 C-1.58824219 6.5203125 -1.48898437 5.540625 -1.38671875 4.53125 C-1 2 -1 2 0 0 Z ",transform:"translate(356,66)"
            })]
          })
        })]
      })]
    })
  })
},
zi=()=>e.jsx("div",{
  className:"content-section",children:e.jsx("div",{
    className:"content-wrapper options-page-content",children:e.jsx("div",{
      className:"lw-row",children:e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("h1",{
          className:"title-xlg",style:{
            fontSize:"32px"
          },children:"How to Create Your Freelancer Personal Token"
        }),e.jsx("p",{
          className:"description-md mg-tp-20",children:"This token is essential for using our Chrome extension to query projects and automate bids. Follow the steps below to generate your token easily."
        }),e.jsx("h3",{
          className:"title-lg mg-tp-30",children:"Step 1: Generate a Personal Access Token from the following link"
        }),e.jsxs("ol",{
          className:"mg-tp-20 list-style",children:[e.jsxs("li",{
            className:"description-md",children:["Open your web browser and go to: ",e.jsx("a",{
              className:"btn-link",href:"https://accounts.freelancer.com/settings/develop",target:"_blank",rel:"noopener noreferrer",children:"https://accounts.freelancer.com/settings/develop"
            })]
          }),e.jsx("li",{
            className:"description-md",children:"If you are not logged in, you may be asked to enter your credentials to access your account."
          }),e.jsx("li",{
            className:"description-md",children:'Under "Generate Token" section, click on "Generate Token" button'
          })]
        }),e.jsx("img",{
          className:"block mg-tp-20",src:"/freelancer-token.jpg",alt:"Freelancer Token generate image"
        }),e.jsx("h3",{
          className:"title-lg mg-tp-30",children:"Step 2: Copy Your Personal Token"
        }),e.jsxs("ol",{
          className:"mg-tp-20 list-style",children:[e.jsx("li",{
            className:"description-md",children:"Once the token is generated, it will be displayed on the screen."
          }),e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Important: "
            }),"Copy this token and store it in a safe place. You will need it for the Chrome extension."]
          })]
        }),e.jsx("h3",{
          className:"title-lg mg-tp-30",children:"Step 3: Add Your Token to the Chrome Extension"
        }),e.jsxs("ol",{
          className:"mg-tp-20 list-style",children:[e.jsx("li",{
            className:"description-md",children:"Open your Chrome extension."
          }),e.jsx("li",{
            className:"description-md",children:"Paste your personal token into the designated field."
          }),e.jsxs("li",{
            className:"description-md",children:[e.jsx("span",{
              children:"If have already setup your account, you may navigate to profile page and follow below steps."
            }),e.jsx("img",{
              className:"block mg-tp-20",src:"/profile-freelancerAPI-change-1-min.jpg",alt:"Go to profile page"
            }),e.jsx("img",{
              className:"block mg-tp-20",src:"/profile-freelancerAPI-change-2-min.jpg",alt:"Validate your Personal Key"
            })]
          }),e.jsx("li",{
            className:"description-md",children:"Validate and Save your changes."
          })]
        }),e.jsx("h3",{
          className:"title-lg mg-tp-30",children:"Important Security Information"
        }),e.jsxs("ul",{
          className:"mg-tp-20 list-style",children:[e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Token Privacy: "
            }),"We do not share your API token with anyone. It is securely saved in your browser's local storage, ensuring that it remains private."]
          }),e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Backup Recommendation: "
            }),"It is recommended to keep a backup of your token. If you ever clear your browser data, you will lose access to the token, and you will need to generate a new one."]
          })]
        }),e.jsx("h3",{
          className:"title-lg mg-tp-30",children:"Troubleshooting Common Issues"
        }),e.jsxs("ul",{
          className:"mg-tp-20 list-style",children:[e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Freelancer Bad Gateway or invalid SSL certificate: "
            }),"Occasionally, you may encounter a 'Bad Gateway' or 'Invalid SSL' error when accessing the personal token page on Freelancer. If this occurs, we recommend waiting a few hours before attempting to access the page again. This issue has been identified as a known bug on the Freelancer platform."]
          }),e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Invalid Token Error: "
            }),"If you receive an error stating that your token is invalid, please double-check that you copied it correctly without any extra spaces."]
          }),e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Token Expiration "
            }),"If your token expires, you will need to regenerate it by following the steps above."]
          })]
        }),e.jsx("h3",{
          className:"title-lg mg-tp-40",children:"Need Help?"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"If you have any questions or need further assistance, feel free to reach out to our support team or check our FAQ section."
        })]
      })
    })
  })
}),
Hi=()=>e.jsx("div",{
  className:"content-section",children:e.jsx("div",{
    className:"content-wrapper options-page-content",children:e.jsxs("div",{
      className:"lw-row",children:[e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("h1",{
          className:"title-xlg",style:{
            fontSize:"32px"
          },children:"How to Create Your Gemini API Key"
        }),e.jsx("p",{
          className:"description-md mg-tp-20",children:"This key is essential for using our Chrome extension to generate bid proposal for projects based on project titles and descriptions. Please follow the steps below to create your API key easily."
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 1: Visit the Google AI Studio"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:["Open your web browser and go to: ",e.jsx("a",{
            className:"btn-link",href:"https://ai.google.dev/aistudio/",target:"_blank",rel:"noopener noreferrer",children:"https://ai.google.dev/aistudio/"
          })]
        }),e.jsx("li",{
          className:"description-md",children:"If you are not logged in, you may be asked to enter your credentials to access your account."
        }),e.jsx("li",{
          className:"description-md",children:"Use your Google account credentials to log in. If you don’t have an account, you can create one for free."
        })]
      }),e.jsx("img",{
        className:"block mg-tp-20",src:"/goggle-studio0-min.jpg",alt:"Gemini step 1 Google Studio"
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 2: Create a New Keys"
      }),e.jsx("ol",{
        className:"mg-tp-20 list-style",children:e.jsx("li",{
          className:"description-md",children:'In the Google Studio, click on "Get API Key"'
        })
      }),e.jsx("img",{
        className:"block mg-tp-20",src:"/goggle-studio1-min.jpg",alt:"Gemini step 2 Click on Get API Key"
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 3: Copy API Key"
      }),e.jsx("ol",{
        className:"mg-tp-20 list-style",children:e.jsxs("li",{
          className:"description-md",children:[e.jsx("span",{
            children:"Click on API Key and copy the key"
          }),e.jsx("img",{
            className:"block mg-tp-20",src:"/goggle-studio2-min.jpg",alt:"Gemini step 3 Click On Key"
          }),e.jsx("img",{
            className:"block mg-tp-20",src:"/goggle-studio3-min.jpg",alt:"Gemini step 3 Copy Key"
          })]
        })
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 4: Add Your Key to the Chrome Extension"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsx("li",{
          className:"description-md",children:"Open your Chrome extension."
        }),e.jsx("li",{
          className:"description-md",children:"Paste your API Key into the designated field."
        }),e.jsx("li",{
          className:"description-md",children:"Validate and Save your changes."
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Important Security Information"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Privacy and Security: "
          }),"Your API key will not be shared with anyone. It is stored securely in your browser’s local storage."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Backup Recommendation: "
          }),"We recommend keeping a backup of your API key. If you clear your browser data, you will lose access to the key and will need to generate a new one."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Troubleshooting Common Issues"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Invalid Token Error: "
          }),"If you encounter any issues, double-check that the API is enabled for your project and that you copied the key correctly."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Token Expiration: "
          }),"If your token expires, you will need to regenerate it by following the steps above."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Usage Limitations"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"API Quota: "
          }),"Be aware that the Gemini API may have quota limits on usage (e.g., the number of requests per minute or per day). Check the official documentation for specific limits. Exceeding these limits may result in temporary restrictions on usage."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Rate Limiting: "
          }),"If you encounter errors while querying the API, you may be hitting the rate limits. In such cases, try reducing the frequency of your requests."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Content Guidelines: "
          }),"Ensure that the content you generate using the API complies with any specified content guidelines or usage policies set by Google. Avoid using the API for prohibited or harmful content."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Monitoring Usage: "
          }),"Regularly monitor your API usage through the Google Cloud Console to ensure you are staying within your limits and to avoid unexpected charges."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-40",children:"Need Help?"
      }),e.jsx("p",{
        className:"description-md mg-tp-10",children:"If you have any questions or need further assistance, feel free to reach out to our support team or check our FAQ section."
      })]
    })
  })
}),
Ji=()=>e.jsx("div",{
  className:"content-section",children:e.jsx("div",{
    className:"content-wrapper options-page-content",children:e.jsxs("div",{
      className:"lw-row",children:[e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("h1",{
          className:"title-xlg",style:{
            fontSize:"32px"
          },children:"How to Create Your ChatGPT API Key"
        }),e.jsx("p",{
          className:"description-md mg-tp-20",children:"This key is essential for using our Chrome extension to generate bid proposal for projects based on project titles and descriptions. Please follow the steps below to create your API key easily."
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 1: Sign Up or Log In to OpenAI"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:["Visit OpenAI’s Website, Open your web browser and go to ",e.jsx("a",{
            className:"btn-link",href:"https://platform.openai.com/",target:"_blank",rel:"noopener noreferrer",children:"https://platform.openai.com/"
          })]
        }),e.jsx("li",{
          className:"description-md",children:"Create an Account, Click on the “Sign Up” button in the top right corner"
        }),e.jsx("li",{
          className:"description-md",children:"If you have an account, click “Sign In” to your existing account"
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 2: Your first API Key"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:["Once you signed up with your gmail account, you can fill in the forms and finally see a page with title: ",e.jsx("strong",{
            children:'"Make your first API call"'
          })]
        }),e.jsx("li",{
          className:"description-md",children:"Copy Your first API Key, Your newly created API key will be displayed. Click on the “Copy” button to save it to your clipboard."
        })]
      }),e.jsx("img",{
        className:"block mg-tp-20",src:"/chatgpt-fisrt-apikey.jpg",alt:"ChatGPT API Dashboard image"
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 3: Add Your Key to the Chrome Extension"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsx("li",{
          className:"description-md",children:"Open your Chrome extension."
        }),e.jsx("li",{
          className:"description-md",children:"Paste your API Key into the designated field."
        }),e.jsx("li",{
          className:"description-md",children:"Validate and Save your changes."
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("p",{
            children:'If you have setup your extension and now you are adding ChatGPT API key, you should go to "AI Models" page and add keys as shown in the image below'
          }),e.jsx("p",{
            className:"noticeWrapper description-sm mg-tp-5",children:"Please note that your ChatGPT API key can be used across all available ChatGPT models. For users on the free plan, we recommend utilizing the mini models to benefit from higher rate limits."
          })]
        })]
      }),e.jsx("img",{
        className:"block mg-tp-20",src:"/chaGPT-api-insert.jpg",alt:"ChatGPT API Dashboard image"
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 4: Future Access the API Key"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:["Go to the API Dashboard in OpenAI, After logging in, navigate to the ",e.jsx("a",{
            className:"btn-link",href:"https://platform.openai.com/settings/organization/api-keys",target:"_blank",rel:"noopener noreferrer",children:"API Dashboard"
          })]
        }),e.jsx("li",{
          className:"description-md",children:"Find the section titled “API Keys.”"
        }),e.jsx("li",{
          className:"description-md",children:"In this page, you can see all your API keys as well as generating a new key by Click on “Create API Key”."
        }),e.jsx("li",{
          className:"description-md",children:"Copy Your API Key, Your newly created API key will be displayed. Click on the “Copy” button to save it to your clipboard."
        })]
      }),e.jsx("img",{
        className:"block mg-tp-20",src:"/chatgpt_token.jpg",alt:"ChatGPT API Dashboard image"
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Important Security Information"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Privacy and Security: "
          }),"Your API key will not be shared with anyone. It is stored securely in your browser’s local storage."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Backup Recommendation: "
          }),"We recommend keeping a backup of your API key. If you clear your browser data, you will lose access to the key and will need to generate a new one."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Troubleshooting Common Issues"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Invalid Token Error: "
          }),"If you encounter any issues, double-check that the API is enabled for your project and that you copied the key correctly."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Token Expiration: "
          }),"If your token expires, you will need to regenerate it by following the steps above."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Usage Limitations"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"API Quota: "
          }),"The ChatGPT API may have limitations on the number of requests you can make (e.g., requests per minute and daily limits). Please refer to the OpenAI API documentation for specific limits applicable to your API key."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Rate Limiting: "
          }),"If you exceed these limits, you may experience rate-limiting errors. To avoid this, try to manage the frequency of your requests."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Pricing Information: "
          }),"Usage of the ChatGPT API may incur costs depending on your usage tier. Refer to the OpenAI pricing page ",e.jsx("a",{
            className:"btn-link",href:"https://openai.com/chatgpt/pricing/",target:"_blank",rel:"noopener noreferrer",children:"here"
          })," to understand the costs associated with different levels of usage."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Content Guidelines: "
          }),"Make sure that any requests comply with the usage policies and content guidelines outlined by OpenAI to prevent any potential issues."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Monitoring Usage: "
          }),"Regularly monitor your API usage through the Google Cloud Console to ensure you are staying within your limits and to avoid unexpected charges."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-40",children:"Need Help?"
      }),e.jsx("p",{
        className:"description-md mg-tp-10",children:"If you have any questions or need further assistance, feel free to reach out to our support team or check our FAQ section."
      })]
    })
  })
}),
$i=()=>{
  const t=i.useRef(null),
  a=i.useRef([]),
  s=i.useRef(null);
  return i.useEffect(()=>{
    const r=l=>{
      const c=t.current,u=a.current;u&&u.length&&u.forEach(p=>{
        if(p){
          const d=p.getBoundingClientRect(),g=(l.clientX-d.left)/window.innerWidth,m=(l.clientY-d.top)/window.innerHeight/2,v=Math.abs(g)<d.width?g:d.width,y=Math.abs(m)*d.height/1.8<d.height/4?m*d.height/1.8:d.height/4;p.style.transform=`translate3d(${v*d.width/2
          }px, ${y
          }px, 0)`,c?.classList.remove("-not-active"),s.current&&clearTimeout(s.current),s.current=setTimeout(()=>{
            t.current&&t.current?.classList.add("-not-active")
          },2e3)
        }
      })
    };return document.addEventListener("mousemove",r),()=>{
      document.removeEventListener("mousemove",r),s.current&&clearTimeout(s.current)
    }
  },[]),
  e.jsxs("div",{
    className:"eyeSvg",children:[e.jsx("img",{
      className:"rotate-banner rotating",src:"/blerpify-text-opt.svg",alt:"Blerpify Banner"
    }),e.jsxs("svg",{
      xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 69.036 50.348",fill:"none",ref:t,children:[e.jsx("path",{
        fill:"#777777",d:"M40.266 6.342a6.55 6.55 0 0 0 .462-.862c.657-1.55.438-4.072.327-4.999a.429.429 0 0 1 .297-.462.405.405 0 0 1 .514.28c.26.98.882 3.533.786 5.327-.03.547-.136 1.222-.246 1.803-.13.698-.857 1.091-1.526.854-.777-.276-1.05-1.24-.614-1.94z"
      }),e.jsx("path",{
        fill:"#777777",d:"M40.266 6.342a6.55 6.55 0 0 0 .462-.862c.657-1.55.438-4.072.327-4.999a.429.429 0 0 1 .297-.462.405.405 0 0 1 .514.28c.26.98.882 3.533.786 5.327-.03.547-.136 1.222-.246 1.803-.13.698-.857 1.091-1.526.854-.777-.276-1.05-1.24-.614-1.94z"
      }),e.jsx("path",{
        fill:"#777777",d:"M40.266 6.342a6.55 6.55 0 0 0 .462-.862c.657-1.55.438-4.072.327-4.999a.429.429 0 0 1 .297-.462.405.405 0 0 1 .514.28c.26.98.882 3.533.786 5.327-.03.547-.136 1.222-.246 1.803-.13.698-.857 1.091-1.526.854-.777-.276-1.05-1.24-.614-1.94z"
      }),e.jsx("path",{
        fill:"#777777",d:"M40.266 6.342a6.55 6.55 0 0 0 .462-.862c.657-1.55.438-4.072.327-4.999a.429.429 0 0 1 .297-.462.405.405 0 0 1 .514.28c.26.98.882 3.533.786 5.327-.03.547-.136 1.222-.246 1.803-.13.698-.857 1.091-1.526.854-.777-.276-1.05-1.24-.614-1.94zm23.935 9.401c.314-.13.624-.278.877-.433 1.435-.882 2.72-3.063 3.167-3.882a.428.428 0 0 1 .51-.203c.22.073.336.31.255.526-.356.95-1.33 3.39-2.45 4.794-.34.428-.82.916-1.246 1.326-.512.492-1.33.391-1.738-.19-.473-.676-.136-1.62.625-1.938z"
      }),e.jsx("path",{
        fill:"#777777",d:"M64.201 15.743c.314-.13.624-.278.877-.433 1.435-.882 2.72-3.063 3.167-3.882a.428.428 0 0 1 .51-.203c.22.073.336.31.255.526-.356.95-1.33 3.39-2.45 4.794-.34.428-.82.916-1.246 1.326-.512.492-1.33.391-1.738-.19-.473-.676-.136-1.62.625-1.938z"
      }),e.jsx("path",{
        fill:"#777777",d:"M64.201 15.743c.314-.13.624-.278.877-.433 1.435-.882 2.72-3.063 3.167-3.882a.428.428 0 0 1 .51-.203c.22.073.336.31.255.526-.356.95-1.33 3.39-2.45 4.794-.34.428-.82.916-1.246 1.326-.512.492-1.33.391-1.738-.19-.473-.676-.136-1.62.625-1.938z"
      }),e.jsx("path",{
        fill:"#777777",d:"M64.201 15.743c.314-.13.624-.278.877-.433 1.435-.882 2.72-3.063 3.167-3.882a.428.428 0 0 1 .51-.203c.22.073.336.31.255.526-.356.95-1.33 3.39-2.45 4.794-.34.428-.82.916-1.246 1.326-.512.492-1.33.391-1.738-.19-.473-.676-.136-1.62.625-1.938zM27.118 7.051a5.098 5.098 0 0 1-.362-.673c-.514-1.213-.342-3.185-.255-3.91a.335.335 0 0 0-.233-.36.317.317 0 0 0-.402.218c-.204.766-.69 2.763-.614 4.166.023.427.106.956.191 1.41a.897.897 0 0 0 1.194.668c.608-.216.821-.97.48-1.518z"
      }),e.jsx("path",{
        fill:"#777777",d:"M27.118 7.051a5.098 5.098 0 0 1-.362-.673c-.514-1.213-.342-3.185-.255-3.91a.335.335 0 0 0-.233-.36.317.317 0 0 0-.402.218c-.204.766-.69 2.763-.614 4.166.023.427.106.956.191 1.41a.897.897 0 0 0 1.194.668c.608-.216.821-.97.48-1.518z"
      }),e.jsx("path",{
        fill:"#777777",d:"M27.118 7.051a5.098 5.098 0 0 1-.362-.673c-.514-1.213-.342-3.185-.255-3.91a.335.335 0 0 0-.233-.36.317.317 0 0 0-.402.218c-.204.766-.69 2.763-.614 4.166.023.427.106.956.191 1.41a.897.897 0 0 0 1.194.668c.608-.216.821-.97.48-1.518z"
      }),e.jsx("path",{
        fill:"#777777",d:"M27.118 7.051a5.098 5.098 0 0 1-.362-.673c-.514-1.213-.342-3.185-.255-3.91a.335.335 0 0 0-.233-.36.317.317 0 0 0-.402.218c-.204.766-.69 2.763-.614 4.166.023.427.106.956.191 1.41a.897.897 0 0 0 1.194.668c.608-.216.821-.97.48-1.518zm26.02 3.32c.21-.163.414-.337.574-.506.906-.956 1.434-2.864 1.606-3.573a.335.335 0 0 1 .344-.257.317.317 0 0 1 .3.346c-.076.79-.32 2.83-.88 4.117a11.63 11.63 0 0 1-.673 1.254.897.897 0 0 1-1.352.21c-.494-.416-.43-1.198.08-1.59z"
      }),e.jsx("path",{
        fill:"#777777",d:"M53.138 10.371c.21-.163.414-.337.574-.506.906-.956 1.434-2.864 1.606-3.573a.335.335 0 0 1 .344-.257.317.317 0 0 1 .3.346c-.076.79-.32 2.83-.88 4.117a11.63 11.63 0 0 1-.673 1.254.897.897 0 0 1-1.352.21c-.494-.416-.43-1.198.08-1.59z"
      }),e.jsx("path",{
        fill:"#777777",d:"M53.138 10.371c.21-.163.414-.337.574-.506.906-.956 1.434-2.864 1.606-3.573a.335.335 0 0 1 .344-.257.317.317 0 0 1 .3.346c-.076.79-.32 2.83-.88 4.117a11.63 11.63 0 0 1-.673 1.254.897.897 0 0 1-1.352.21c-.494-.416-.43-1.198.08-1.59z"
      }),e.jsx("path",{
        fill:"#777777",d:"M53.138 10.371c.21-.163.414-.337.574-.506.906-.956 1.434-2.864 1.606-3.573a.335.335 0 0 1 .344-.257.317.317 0 0 1 .3.346c-.076.79-.32 2.83-.88 4.117a11.63 11.63 0 0 1-.673 1.254.897.897 0 0 1-1.352.21c-.494-.416-.43-1.198.08-1.59zm-39.63 1.941a6.933 6.933 0 0 1-.576-.864c-.852-1.573-.875-4.26-.85-5.25a.455.455 0 0 0-.362-.459.43.43 0 0 0-.515.35c-.177 1.06-.575 3.822-.292 5.71.087.573.268 1.276.442 1.88.21.723 1.016 1.066 1.7.747.793-.37.984-1.417.453-2.114z"
      }),e.jsx("path",{
        fill:"#777777",d:"M13.508 12.312a6.933 6.933 0 0 1-.576-.864c-.852-1.573-.875-4.26-.85-5.25a.455.455 0 0 0-.362-.459.43.43 0 0 0-.515.35c-.177 1.06-.575 3.822-.292 5.71.087.573.268 1.276.442 1.88.21.723 1.016 1.066 1.7.747.793-.37.984-1.417.453-2.114z"
      }),e.jsx("path",{
        fill:"#777777",d:"M13.508 12.312a6.933 6.933 0 0 1-.576-.864c-.852-1.573-.875-4.26-.85-5.25a.455.455 0 0 0-.362-.459.43.43 0 0 0-.515.35c-.177 1.06-.575 3.822-.292 5.71.087.573.268 1.276.442 1.88.21.723 1.016 1.066 1.7.747.793-.37.984-1.417.453-2.114z"
      }),e.jsx("path",{
        fill:"#777777",d:"M13.508 12.312a6.933 6.933 0 0 1-.576-.864c-.852-1.573-.875-4.26-.85-5.25a.455.455 0 0 0-.362-.459.43.43 0 0 0-.515.35c-.177 1.06-.575 3.822-.292 5.71.087.573.268 1.276.442 1.88.21.723 1.016 1.066 1.7.747.793-.37.984-1.417.453-2.114zm-9.739 6.86a5.114 5.114 0 0 1-.68-.333C1.966 18.161.963 16.481.614 15.851a.334.334 0 0 0-.395-.157.316.316 0 0 0-.2.412c.28.735 1.04 2.606 1.91 3.685.27.334.65.715.985 1.033a.888.888 0 0 0 1.337-.146c.372-.524.11-1.26-.484-1.505z"
      }),e.jsx("path",{
        fill:"#777777",d:"M3.77 19.171a5.114 5.114 0 0 1-.682-.332c-1.12-.678-2.124-2.358-2.473-2.988a.334.334 0 0 0-.395-.157.316.316 0 0 0-.2.412c.28.735 1.04 2.606 1.91 3.685.27.334.65.715.985 1.033a.888.888 0 0 0 1.337-.146c.372-.524.11-1.26-.484-1.505z"
      }),e.jsx("path",{
        fill:"#777777",d:"M3.77 19.171a5.114 5.114 0 0 1-.682-.332c-1.12-.678-2.124-2.358-2.473-2.988a.334.334 0 0 0-.395-.157.316.316 0 0 0-.2.412c.28.735 1.04 2.606 1.91 3.685.27.334.65.715.985 1.033a.888.888 0 0 0 1.337-.146c.372-.524.11-1.26-.484-1.505z"
      }),e.jsx("path",{
        fill:"#777777",d:"M3.77 19.171a5.114 5.114 0 0 1-.682-.332c-1.12-.678-2.124-2.358-2.473-2.988a.334.334 0 0 0-.395-.157.316.316 0 0 0-.2.412c.28.735 1.04 2.606 1.91 3.685.27.334.65.715.985 1.033a.888.888 0 0 0 1.337-.146c.372-.524.11-1.26-.484-1.505z"
      }),e.jsx("path",{
        fill:"#dad2f4",d:"M35.073 11.697c-13.91.324-30.26 13.627-30.26 18.81 0 5.185 16.727 16.605 30.26 16.904 14.094.311 31.898-11.719 31.898-16.903 0-5.184-17.44-19.149-31.898-18.81z"
      }),e.jsx("circle",{
        cx:"35.618",cy:"29.411",r:"11.178",fill:"#000",className:"black-circle",ref:r=>a.current[0]=r
      }),e.jsx("circle",{
        cx:"31.17",cy:"25.201",r:"1.646",fill:"#fff",className:"white-circle",ref:r=>a.current[1]=r
      }),e.jsx("path",{
        className:"eye-top",fill:"#fee",d:"M34.921 11.046c-14.006.335-30.465 14.067-30.465 19.419 0 5.351 3.72-6.543 30.463-6.543 26.744 0 32.11 11.894 32.11 6.543 0-5.352-17.557-19.766-32.109-19.419z"
      }),e.jsx("path",{
        className:"eye-bottom",fill:"#fee",d:"M34.921 39.832c-24.228 0-30.464-16.048-30.464-9.815 0 6.233 16.84 19.964 30.463 20.324 14.189.374 32.11-14.09 32.11-20.324 0-6.233-7.881 9.814-32.11 9.814z"
      })]
    })]
  })
},
Gi=()=>e.jsx("div",{
  className:"content-section",children:e.jsx("div",{
    className:"content-wrapper options-page-content",children:e.jsxs("div",{
      className:"lw-row",children:[e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",style:{
          width:"auto"
        },children:[e.jsxs("div",{
          className:"flex-heading",children:[e.jsx("div",{
            style:{
              width:"60px"
            },children:e.jsx($i,{
              
            })
          }),e.jsx("h1",{
            className:"title-xlg title-normal-weight color-primary",style:{
              fontSize:"36px",letterSpacing:"5px"
            },children:"BLOOPI"
          })]
        }),e.jsx("h1",{
          className:"title-xlg title-normal-weight",style:{
            fontSize:"36px",letterSpacing:"5px"
          },children:"FREELANCER AI ASSISTANT"
        })]
      }),e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12 mg-tp-30",children:[e.jsxs("p",{
          className:"description-md",children:["Welcome to ",e.jsx("span",{
            className:"title-sm",children:"BLOOPI"
          }),", your ultimate ",e.jsx("span",{
            className:"title-sm",children:"Freelancer AI Assistant!"
          })," We are dedicated to empowering freelancers like you with innovative tools that enhance your bidding experience and streamline your workflow. Discover what BLOOPI can do for you:"]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-40",children:"Smart Project Filtering"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Effortlessly sift through new projects tailored to your specific requirements."
          }),"Spend less time searching and more time bidding on opportunities that truly match your skills. Our intelligent filtering system ensures that you only see projects relevant to your expertise."]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"Instant Access to New Projects"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Be the first to know!"
          }),"Receive real-time notifications as soon as new projects are posted, allowing you to seize opportunities before they disappear. With BLOOPI, you’ll never miss out on potential projects again."]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"AI-Powered Bidding"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Maximize your chances of winning projects with our AI-driven auto-bidding feature."
          }),"Let technology work for you, ensuring you never miss a chance to land a job. Our sophisticated algorithms optimize your bids to enhance your success rate."]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"Comprehensive Project Insights"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Gain valuable information about each project and its owner."
          }),"Access details including past projects and client feedback. Use this information to make informed decisions and tailor your bids to stand out from the competition."]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"Enhanced Communication"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Improve your interactions with clients using AI-assisted chat suggestions."
          }),"Craft compelling messages that resonate with potential clients, significantly increasing your chances of securing projects"]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"Time-Saving Automation"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Focus on what you do best while BLOOPI handles the tedious tasks."
          }),"Automate your bidding process and project monitoring to streamline your freelancing experience, allowing you to spend more time perfecting your craft."]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"Stay Ahead of the Competition"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"With our advanced tools at your fingertips, you’ll have the edge over other freelancers."
          }),"Position yourself as a top contender in the marketplace and maximize your earning potential."]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"Continuous Improvement"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"BLOOPI is regularly updated with new features and enhancements based on user feedback."
          }),"Your subscription supports ongoing improvements that benefit you directly, ensuring you always have the best tools available."]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"Dedicated Support"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Enjoy peace of mind with our dedicated customer support team."
          }),"We’re here to assist you with any questions or concerns, ensuring you get the most out of your subscription and the extension."]
        }),e.jsx("h4",{
          className:"title-sm mg-tp-30",children:"Community and Resources"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Join a community of like-minded freelancers and access exclusive resources."
          }),"Share tips, strategies, and success stories with fellow users, and benefit from collective knowledge to help grow your business."]
        }),e.jsx("h3",{
          className:"title-lg mg-tp-40",children:"Get Started with BLOOPI Today!"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:["Experience the difference with ",e.jsx("span",{
            className:"title-sm",children:"BLOOPI: Freelancer AI Assistant"
          })," and take your freelancing to the next level. If you have any questions or need assistance, don’t hesitate to reach out!"]
        })]
      })]
    })
  })
}),
Yi=({
  className:t
})=>e.jsxs("svg",{
  className:`wifiloader ${t
  }`,stroke:"currentColor",fill:"currentColor",strokeWidth:"0",viewBox:"0 0 24 24",height:"1em",width:"1em",xmlns:"http://www.w3.org/2000/svg",children:[e.jsx("path",{
    className:"wifi-path path1",d:"M20.437 11.292c-4.572-4.573-12.301-4.573-16.873 0l1.414 1.414c3.807-3.807 10.238-3.807 14.045 0l1.414-1.414z"
  }),e.jsx("path",{
    className:"wifi-path path2",d:"M17.671 14.307C16.184 12.819 14.17 12 12 12s-4.184.819-5.671 2.307l1.414 1.414c1.11-1.11 2.621-1.722 4.257-1.722 1.636.001 3.147.612 4.257 1.722l1.414-1.414z"
  }),e.jsx("circle",{
    className:"wifi-circle",cx:"12",cy:"18",r:"2"
  })]
}),
Zi={
  gemini:ws,
  "gemini-flash":ws,
  "gemini-pro":ws,
  chatgpt:We,
  "gpt-4o-mini":We,
  "gpt-4o":We,
  "gpt-4.1-mini":We,
  "gpt-4.1":We,
  "llama-3.1":Ka,
  "gpt-5":We
},
Xi=()=>{
  const t=be(),
  a=Ge(_=>_.AIModel),
  [s,r]=i.useState(null),
  [l,c]=i.useState([]),
  [u,p]=i.useState([]),
  [d,g]=i.useState([]),
  [m,v]=i.useState(null),
  [y,x]=i.useState(null),
  [S,w]=i.useState(!1);
  i.useEffect(()=>(s||chrome.storage.local.get("AIModelListStorage",function(_){
    if(_.AIModelListStorage){
      const L=JSON.parse(_.AIModelListStorage);r(L)
    }
    else r(He)
  }),chrome.storage.onChanged.addListener((_,L)=>{
    L==="local"&&_.AIModelListStorage&&r(JSON.parse(_.AIModelListStorage.newValue))
  }),()=>{
    chrome.storage.onChanged.removeListener((_,L)=>{
      L==="local"&&_.AIModelListStorage&&r(JSON.parse(_.AIModelListStorage.newValue))
    })
  }),[s]),
  i.useEffect(()=>{
    s&&s?.length>0&&(async()=>{
      const _=[],L=[];c([]),p([]);for(let G=0;G<s.length;G++){
        const q=s[G];if(q?.key?.trim()!==""){
          g(Z=>{
            const T=[...Z];return T[G]=!0,T
          });try{
            const Z=await chrome.runtime.sendMessage({
              action:"getAIResponse",AIModel:q,updateStorage:Number(a.id)===Number(q.id),prompt:"Write a very short story about a magic backpack."
            });if(Z?.valid)_[G]=!0,L[G]=null;else{
              let T=Z?.error?.errorDescription?.trim();Z?.error?.errorCode>299&&Z?.error?.errorCode<500?T===""&&Z?.error.errorCode==403?T="Not Allowed to use the API.":T===""&&(T="API Key is not valid."):T=T===""?"Network error. Please try again":T,_[G]=!1,L[G]=T||"Unknown error"
            }
          }
          catch{
            _[G]=!1,L[G]="No background script response."
          }
          finally{
            g(Z=>{
              const T=[...Z];return T[G]=!1,T
            })
          }
        }
        else _[G]=!1,L[G]="API key is not set"
      }
      c(_),p(L)
    })()
  },[s]);
  const h=()=>{
    v(null),
    w(!1),
    o({
      hasErr:!1,errMsg:""
    })
  },
  b=()=>{
    x(null)
  },
  [N,o]=i.useState({
    hasErr:!1,errMsg:""
  }),
  j=s?.map(_=>_.id.toString()),
  B=fe({
    aiModelKey:ke({
      required_error:"AI API Key is required",invalid_type_error:"API Key is not valid"
    }).regex(/^(?:[A-Za-z0-9-_]{20,}|AIza[0-9A-Za-z_-]+)$/,{
      message:"API Key is not valid"
    }),aiModel:Fa(j||[],{
      required_error:"AI Model is required",invalid_type_error:"AI Model is not valid"
    })
  }),
  {
    register:D,
    handleSubmit:f,
    formState:{
      errors:C,
      isValid:K,
      isSubmitting:$
    },
    watch:U,
    reset:W,
    setError:E
  }
  =he({
    resolver:ue(B)
  });
  i.useEffect(()=>{
    if(m!==null&&s){
      const _=s[m];W({
        aiModelKey:"",aiModel:_.id.toString()
      })
    }
  },[m,s,W]);
  const I=async _=>{
    if(s){
      o({
        hasErr:!1,errMsg:""
      });
      const L={
        ...La(Number(_.aiModel),s),
        key:_.aiModelKey
      },
      G=await chrome.runtime.sendMessage({
        action:"getAIResponse",AIModel:L,updateStorage:Number(a.id)===Number(_.aiModel),prompt:"Write a very short story about a magic backpack."
      });
      if(G?.valid){
        if(Number(a.id)!==Number(_.aiModel)){
          const q={
            ...L,
            status:200,
            errMsg:""
          },
          Z=s.map(T=>T.id===q.id?q:T);
          chrome.storage.local.set({
            AIModelListStorage:JSON.stringify(Z)
          })
        }
        w(!0)
      }
      else{
        let q=G?.error?.errorDescription?.trim();
        G?.error?.errorCode>299&&G?.error?.errorCode<500?(q===""&&G?.error.errorCode==403?q="Not Allowed to use the API.":q===""&&(q="API Key is not valid."),E("aiModelKey",{
          type:"manual",message:q
        })):(q=q===""?"Network error. Please try again":q,o({
          hasErr:!0,errMsg:q||"Unknown error"
        }))
      }
    }
  },
  F=(s?s.map((_,L)=>({
    ..._,originalIndex:L
  })).sort((_,L)=>_.sort_id-L.sort_id):[]).filter(_=>_.isHidden!==!0);
  return e.jsx("div",{
    className:"content-section",children:e.jsxs("div",{
      className:"content-wrapper options-page-content",children:[e.jsxs("div",{
        children:[e.jsx("h1",{
          className:"title-lg",children:"AI API Key Management"
        }),e.jsxs("p",{
          className:"description-sm  mg-tp-10",children:["Easily manage and monitor your AI service API keys. Add, modify, and delete keys while checking their operational status. Be mindful of geographical restrictions and varying API costs. Always follow usage limits and security best practices. ",e.jsxs("span",{
            className:"color-verified",children:[e.jsx("strong",{
              children:"groq"
            })," offers a cost-effective (free/cheap) AI API, but its text generation quality is lower."]
          })]
        })]
      }),F&&F.map(_=>{
        const L=_.originalIndex;return e.jsxs("div",{
          className:"single-aIAgent-wrapper options-box lw-row "+(a.id===_.id?"active":""),children:[e.jsxs("div",{
            className:"provider-box box-wrapper lw-col-md-3 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("div",{
              className:"img-wrapper",children:e.jsx("img",{
                src:(G=_.modelLogo,Zi[G]),alt:_.model
              })
            }),e.jsxs("div",{
              className:"headings",children:[e.jsx("h4",{
                className:"title-sm",children:_.provider
              }),e.jsx("p",{
                className:"description-md",children:_.model
              })]
            })]
          }),e.jsxs("div",{
            className:"key-status-box box-wrapper lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:[e.jsxs("div",{
              className:"status-box",children:[e.jsx("h4",{
                className:"title-xs",children:"Key"
              }),d[L]&&e.jsx("p",{
                className:"description-xs",children:"Loading..."
              }),!d[L]&&l[L]&&e.jsxs("p",{
                className:"description-xs color-success",children:["valid ",e.jsx(Ce,{
                  
                })]
              }),!d[L]&&!l[L]&&u[L]&&u[L]?.trim()!==""&&e.jsxs("div",{
                className:"relative-position",children:[_.key?.trim()!==""&&e.jsxs("button",{
                  onClick:()=>(async q=>{
                    const Z=s&&s[q];if(Z?.key?.trim()!==""){
                      g(T=>{
                        const O=[...T];return O[q]=!0,O
                      });try{
                        const T=await chrome.runtime.sendMessage({
                          action:"getAIResponse",AIModel:Z,updateStorage:Number(a.id)===Number(Z?.id),prompt:"Write a very short story about a magic backpack."
                        });if(T?.valid)c(O=>{
                          const H=[...O];return H[q]=!0,H
                        }),p(O=>{
                          const H=[...O];return H[q]="",H
                        });else{
                          let O=T?.error?.errorDescription?.trim();l[q]=!1,T?.error?.errorCode>299&&T?.error?.errorCode<500?O===""&&T?.error.errorCode==403?O="Not Allowed to use the API.":O===""&&(O="API Key is not valid."):O=O===""?"Network error. Please try again":O,p(H=>{
                            const X=[...H];return X[q]=O||"Unknown error",X
                          })
                        }
                      }
                      catch{
                        c(O=>{
                          const H=[...O];return H[q]=!1,H
                        }),p(O=>{
                          const H=[...O];return H[q]="No background script response.",H
                        })
                      }
                      finally{
                        g(T=>{
                          const O=[...T];return O[q]=!1,O
                        })
                      }
                    }
                    else c(T=>{
                      const O=[...T];return O[q]=!1,O
                    }),p(T=>{
                      const O=[...T];return O[q]="API key is not set",O
                    })
                  })(L),className:"btn btn-white",type:"button",style:{
                    fontSize:"12px",width:"auto",padding:"5px 15px",position:"absolute",zIndex:1,top:0,right:0,transform:"translateY(-100%)",transformOrigin:"center center"
                  },children:[e.jsx("span",{
                    className:"btn-text",children:"Refresh"
                  }),e.jsx(aa,{
                    className:"btn-icon"
                  })]
                }),e.jsx("p",{
                  className:"errorMsgBox "+(_.key?.trim()===""?"natural":""),children:u[L]
                })]
              }),!d[L]&&(l[L]===null||l[L]===void 0)&&e.jsx("p",{
                className:"errorMsgBox natural",children:"Waiting..."
              })]
            }),e.jsx("div",{
              className:"mg-tp-5",children:e.jsx("p",{
                className:"key-box description-xs mg-tp-5",children:_.key?.trim()!==""&&Oa(_.key)
              })
            })]
          }),e.jsxs("div",{
            className:"btn-box box-wrapper lw-col-md-3 lw-col-sm-12 lw-col-xs-12",children:[_.key?.trim()!==""&&e.jsx("div",{
              children:e.jsxs("button",{
                onClick:()=>{
                  if(l[L]&&a.id!==_.id){
                    const q={
                      ..._,status:200,errMsg:""
                    };chrome.storage.local.set({
                      aiModellocalStorage:JSON.stringify(q)
                    })
                  }
                },title:a.id===_.id?"Live":"Go Live",disabled:d[L]||a.id===_.id||!l[L],className:"btn btn-border icon-only "+(a.id===_.id?l[L]?"success":"warning":""),type:"button",children:[l[L]&&a.id===_.id&&e.jsx(Yi,{
                  className:"btn-icon"
                }),l[L]&&a.id!==_.id&&e.jsx(Nr,{
                  className:"btn-icon"
                }),!l[L]&&e.jsx(yr,{
                  className:"btn-icon"
                })]
              })
            }),e.jsxs("div",{
              children:[e.jsx("button",{
                onClick:()=>(q=>{
                  v(q)
                })(L),disabled:d[L],className:"btn btn-border icon-only",type:"button",children:e.jsx(sa,{
                  className:"btn-icon"
                })
              }),m===L&&e.jsx("div",{
                className:"popup-wrapper",children:e.jsxs("div",{
                  className:"popup-inner",children:[e.jsx("button",{
                    onClick:h,className:"popup-overlay",type:"button"
                  }),e.jsx("div",{
                    className:"popup-box",children:e.jsxs("div",{
                      className:"popup-box-wrapper",children:[e.jsx("button",{
                        onClick:h,className:"popup-close",type:"button",children:e.jsx(ye,{
                          
                        })
                      }),e.jsxs("div",{
                        className:"content-wrapper",style:{
                          maxWidth:"400px"
                        },children:[e.jsx("h4",{
                          className:"title-sm",children:"AI API Key"
                        }),e.jsx("p",{
                          className:"description-xs mg-tp-10",children:"Effortlessly update your AI API Key to ensure seamless functionality and optimal performance. Verify that your AI API is operational without any issues."
                        }),!S&&e.jsxs("div",{
                          className:"popup-formWrapper mg-tp-10",children:[e.jsxs("form",{
                            onSubmit:f(I),children:[e.jsxs("div",{
                              className:"inputWrapper "+(C.aiModelKey?"inputError":""),children:[e.jsx("h5",{
                                className:"title-xs",children:"New AI API Key"
                              }),e.jsxs("div",{
                                className:"input-box",children:[e.jsx("input",{
                                  ...D("aiModelKey"),disabled:$,id:"aiModelKey",className:"input mg-tp-5 "+(U("aiModelKey")?"has-value":""),type:"text"
                                }),e.jsx("span",{
                                  className:"brd"
                                }),e.jsx("label",{
                                  htmlFor:"aiModelKey",children:"AI API Key"
                                })]
                              }),C.aiModelKey&&e.jsxs("p",{
                                className:"errorMsgInput top",children:[C.aiModelKey.message,e.jsx("button",{
                                  type:"button",onClick:Y,children:"X"
                                })]
                              })]
                            }),e.jsx("input",{
                              ...D("aiModel"),type:"hidden"
                            }),e.jsxs("div",{
                              className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx("button",{
                                onClick:h,className:"btn btn-border",type:"button",children:e.jsx("span",{
                                  className:"btn-text",children:"Cancel"
                                })
                              }),e.jsxs("button",{
                                className:"btn border-rotate "+(K?"":"disabled"),type:"submit",disabled:$,children:[$&&e.jsx("svg",{
                                  className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                                    cx:"50",cy:"50",r:"20"
                                  })
                                }),e.jsx("span",{
                                  className:"btn-text",children:$?"Validating...":"Validate API"
                                }),e.jsx(te,{
                                  
                                })]
                              }),N.hasErr&&e.jsx("p",{
                                className:"errorMsgInput mg-tp-5",children:N.errMsg
                              })]
                            })]
                          }),e.jsxs("div",{
                            className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
                              className:"notice-title",children:[e.jsx(rr,{
                                
                              }),e.jsx("h6",{
                                className:"title-xs",children:"Important"
                              })]
                            }),e.jsx("p",{
                              className:"description-xs mg-tp-5",children:"Please be aware that while some AI model APIs are free, others may have costs based on their quality and performance. Your API keys are stored securely in your browser’s local storage and are not shared with any third parties. We recommend backing up your keys, as they may be lost if you clear your browser data."
                            })]
                          })]
                        }),S&&e.jsx("div",{
                          className:"popup-success-wrapper",children:e.jsxs("p",{
                            className:"description-lg color-success mg-tp-10",children:["Your AI API Key is updated. ",e.jsx(Ce,{
                              className:"color-success"
                            })]
                          })
                        })]
                      })]
                    })
                  })]
                })
              })]
            }),_.key?.trim()!==""&&e.jsxs("div",{
              children:[e.jsx("button",{
                disabled:d[L],onClick:()=>(q=>{
                  x(q)
                })(L),type:"button",className:"btn btn-border icon-only danger",children:e.jsx(fr,{
                  className:"btn-icon"
                })
              }),y!==null&&y===L&&e.jsx("div",{
                className:"popup-wrapper",children:e.jsxs("div",{
                  className:"popup-inner",children:[e.jsx("button",{
                    onClick:b,className:"popup-overlay",type:"button"
                  }),e.jsx("div",{
                    className:"popup-box",children:e.jsxs("div",{
                      className:"popup-box-wrapper",children:[e.jsx("button",{
                        onClick:b,className:"popup-close",type:"button",children:e.jsx(ye,{
                          
                        })
                      }),e.jsxs("div",{
                        className:"content-wrapper",style:{
                          maxWidth:"400px"
                        },children:[e.jsx("h4",{
                          className:"title-sm",children:"Delete API Key"
                        }),e.jsx("p",{
                          className:"description-xs mg-tp-10",children:"Easily delete your AI API Key as needed. However, if this key is associated with your live AI environment, please ensure that you activate an alternative AI model beforehand to avoid any disruption in functionality."
                        }),e.jsxs("div",{
                          className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx("button",{
                            onClick:b,className:"btn btn-border",type:"button",children:e.jsx("span",{
                              className:"btn-text",children:"Cancel"
                            })
                          }),e.jsxs("button",{
                            onClick:()=>{
                              const q={
                                ..._,status:404,errMsg:"",key:""
                              },Z=s?.map(T=>T.id===_.id?q:T);chrome.storage.local.set({
                                AIModelListStorage:JSON.stringify(Z)
                              }),Number(a.id)===Number(_.id)&&(chrome.storage.local.set({
                                aiModellocalStorage:JSON.stringify(ks)
                              }),t("/",{
                                replace:!0
                              })),b()
                            },className:"btn border-rotate danger",type:"button",disabled:d[L],children:[e.jsx("span",{
                              className:"btn-text",children:"Delete API Key"
                            }),e.jsx(te,{
                              
                            })]
                          })]
                        })]
                      })]
                    })
                  })]
                })
              })]
            })]
          })]
        },_.id);var G
      }),e.jsxs("div",{
        children:[e.jsx("h2",{
          className:"title-lg mg-tp-30",children:"Important Information:"
        }),e.jsxs("p",{
          className:"description-md mg-tp-20",children:[e.jsx("strong",{
            children:"Free vs. Paid APIs: "
          }),e.jsx("span",{
            children:"Some APIs are free to use, while others may incur charges but higher bid generation quality. Review the pricing details carefully to avoid unexpected fees."
          })]
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Usage Limits: "
          }),e.jsx("span",{
            children:"Each API may have specific usage limits or quotas. Familiarize yourself with these limits to optimize your usage and avoid service disruptions."
          })]
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Security Best Practices: "
          }),e.jsx("span",{
            children:"Keep your API keys secure. Do not share them publicly or expose them to any other person. Regularly review and rotate your keys for enhanced security."
          })]
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:[e.jsx("strong",{
            children:"Future Updates: "
          }),e.jsx("span",{
            children:"We are continuously expanding our offerings. Stay tuned for the addition of new APIs and features to enhance your AI capabilities."
          })]
        })]
      })]
    })
  })
},
Qi=({
  text:t,limit:a=100
})=>{
  const[s,r]=i.useState(!1);
  if(!t)return null;
  const l=t.length>a,
  c=s||!l?t:t.slice(0,a)+"...";
  return e.jsxs("p",{
    className:"description-sm",children:[c,l&&e.jsx("button",{
      type:"button",onClick:()=>r(!s),className:"btn-link",style:{
        marginLeft:"5px"
      },children:s?"Show less":"Show more"
    })]
  })
},
en=()=>{
  const t=la(o=>o.autoBidHistory),
  a=je(o=>o.freelancerAPI),
  s=re(o=>o.user),
  [r,l]=i.useState([]),
  [c,u]=i.useState(!1),
  [p,d]=i.useState("all"),
  [g,m]=i.useState(!1),
  [v,y]=i.useState({
    hasErr:!1,errMsg:""
  }),
  x=i.useRef(new Set),
  S=i.useRef({
    
  }),
  w=async()=>{
    const o=t.autoBids.map(B=>B.bid_id).filter(B=>!x.current.has(B));
    if(o.length!==0){
      m(!0),
      y({
        hasErr:!1,errMsg:""
      });
      try{
        const B=await chrome.runtime.sendMessage({
          action:"getFreelancerData",freelancerAPI:a,url:Gt(o)
        });
        if(B?.valid){
          const D=B.data.result.projects,
          f=N([...r,...D],c);
          try{
            const C=await chrome.runtime.sendMessage({
              action:"getFreelancerData",freelancerAPI:a,url:Yt(o,s)
            });
            if(C?.valid){
              const K=C.data.result.bids,
              $=(j=f,K.forEach(U=>{
                S.current[U.project_id]=U
              }),j.map(U=>({
                ...U,myBid:S.current[U.id]||null
              })));
              l($),
              o.forEach(U=>x.current.add(U))
            }
            else y({
              hasErr:!0,errMsg:C?.error.errorDescription.trim()||"Unknown error"
            })
          }
          catch(C){
            y({
              hasErr:!0,errMsg:C.message
            })
          }
        }
        else y({
          hasErr:!0,errMsg:B?.error.errorDescription.trim()||"Unknown error"
        })
      }
      catch(B){
        y({
          hasErr:!0,errMsg:B.message
        })
      }
      var j;
      m(!1)
    }
  };
  i.useEffect(()=>{
    g||w()
  },[t]);
  const h=t.autoBids.reduce((o,j)=>(o[j.bid_id]={
    success:j.success,aiFallback:j.aiFallback??!1
  },o),{
    
  }),
  b=r.filter(o=>{
    const j=h[o.id].success;return p==="success"?j===!0:p!=="failed"||j===!1
  }),
  N=(o,j)=>o.sort((B,D)=>{
    const f=t.autoBids.find(U=>U.bid_id===B.id),C=t.autoBids.find(U=>U.bid_id===D.id),K=f?.date,$=C?.date;return K||$?K?$?j?new Date(K).getTime()-new Date($).getTime():new Date($).getTime()-new Date(K).getTime():j?-1:1:j?1:-1:0
  });
  return e.jsx("div",{
    className:"content-section",children:e.jsx("div",{
      className:"content-wrapper options-page-content",children:e.jsxs("div",{
        children:[e.jsx("h1",{
          className:"title-lg",children:"Auto Bids History"
        }),e.jsx("p",{
          className:"description-sm mg-tp-10",children:"Here, you can view all your auto bids from the past 2 days. This section allows you to track the success or failure of your auto bids and provides insights into the reasons behind each outcome."
        }),e.jsx("p",{
          className:"description-sm mg-tp-5",children:"Please note that due to limitations in browser local storage, we can only retain a history of the last 2 days. This means that older auto bid records will not be available. Additionally, this history pertains exclusively to auto bids and does not include other types of bids. We hope this feature helps you make informed decisions in your bidding strategy!"
        }),e.jsxs("div",{
          className:"autobid-header mg-tp-40",children:[g&&e.jsx("div",{
            className:"loading-box",children:e.jsxs("p",{
              className:"loading-text description-sm",children:[e.jsx("svg",{
                className:"el-loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                  cx:"50",cy:"50",r:"20"
                })
              }),e.jsx("span",{
                children:"Updating..."
              })]
            })
          }),!g&&e.jsxs("div",{
            className:"stat-box",children:[e.jsxs("div",{
              children:[e.jsx("span",{
                className:"title-sm",children:"Total Bids:"
              })," ",e.jsx("span",{
                className:"title-sm",children:t.totalAutoBids
              })]
            }),e.jsxs("div",{
              children:[e.jsx("span",{
                className:"description-sm color-success",children:"Success Bids:"
              })," ",e.jsx("span",{
                className:"title-sm color-success",children:t.totalSuccessAutoBids
              })]
            }),e.jsxs("div",{
              children:[e.jsx("span",{
                className:"description-sm color-danger",children:"Failed Bids:"
              })," ",e.jsx("span",{
                className:"title-sm color-danger",children:t.totalFailedAutoBids
              })]
            })]
          }),e.jsxs("div",{
            className:"filter-box",children:[e.jsx("div",{
              className:"inputWrapper inline-label",children:e.jsxs("div",{
                className:"input-box mg-tp-5",children:[e.jsx("label",{
                  htmlFor:"autobidfilter",style:{
                    opacity:"0.6"
                  },children:"Filter By"
                }),e.jsxs("select",{
                  id:"autobidfilter",value:p,onChange:o=>d(o.target.value),children:[e.jsx("option",{
                    value:"all",children:"All"
                  }),e.jsx("option",{
                    value:"success",children:"Successful Auto Bids"
                  }),e.jsx("option",{
                    value:"failed",children:"Failed Auto Bids"
                  })]
                })]
              })
            }),e.jsxs("button",{
              onClick:()=>{
                const o=N([...b],!c);l(o),u(!c)
              },type:"button",className:"btn btn-round btn-white",title:"Sort by Bid Date",style:{
                padding:"0 10px",fontSize:"12px",width:"auto"
              },children:[e.jsx("span",{
                className:"btn-text",style:{
                  opacity:"0.6"
                },children:"Sort "
              }),c?e.jsx(wr,{
                className:"btn-icon",style:{
                  height:"22px"
                }
              }):e.jsx(Cr,{
                className:"btn-icon",style:{
                  height:"22px"
                }
              })]
            })]
          })]
        }),v.hasErr&&e.jsx("p",{
          className:"errorMsgBox mg-tp-10",children:v.errMsg
        }),b.length===0?e.jsx("p",{
          className:"title-sm title-normal-weight mg-tp-20",children:"No auto bided projects to display."
        }):e.jsx("ul",{
          className:"list-view mg-tp-10",children:b.map(o=>{
            const j=t.autoBids.find(B=>B.bid_id===o.id);return e.jsx("li",{
              className:"list-item",children:e.jsxs("div",{
                className:"list-header",children:[e.jsxs("div",{
                  className:"header-title",children:[e.jsx("h4",{
                    className:"title-lg color-primary",children:e.jsx("a",{
                      style:{
                        font:"inherit",color:"inherit"
                      },href:ra+"/projects/"+o.seo_url+"/details",target:"_blank",rel:"noopener noreferrer",children:o?.title
                    })
                  }),e.jsxs("div",{
                    className:"mg-tp-5",style:{
                      display:"flex",flexWrap:"wrap",columnGap:"30px",rowGap:"5px"
                    },children:[h[o?.id].success?e.jsxs("p",{
                      children:[e.jsx("span",{
                        className:"title-xs",children:"Auto bid: "
                      }),e.jsx("span",{
                        className:"description-xs tag-success",children:"Successful"
                      }),h[o?.id].aiFallback?e.jsx("span",{
                        className:"description-xs tag-warning",style:{
                          marginLeft:"4px"
                        },children:"Bid Fallback"
                      }):""]
                    }):e.jsxs("p",{
                      children:[e.jsx("span",{
                        className:"title-xs",children:"Auto bid: "
                      }),e.jsx("span",{
                        className:"description-sm tag-danger",children:"Failed"
                      }),e.jsx("span",{
                        className:"errorMsgBox",style:{
                          display:"inline",padding:"5px",marginLeft:"5px",width:"auto"
                        },children:j?.error?.errMsg||"An unknown error occurred."
                      })]
                    }),j?.upgrade&&e.jsxs("div",{
                      className:"upgrade-status",children:[j.upgrade.sealed&&e.jsxs("p",{
                        style:{
                          display:"flex",alignItems:"center",gap:"5px"
                        },children:[e.jsx("span",{
                          className:"description-xs btn-upgrade sealed",style:{
                            fontSize:"12px",padding:"0.3em 1em 0.25em"
                          },children:"Sealed"
                        }),e.jsx("span",{
                          className:"description-xs "+(j.upgrade.sealed.responseCode===0?"tag-success":"tag-danger"),children:j.upgrade.sealed.responseCode===0?"Applied":"Failed"
                        }),j.upgrade.sealed.responseCode!==0&&e.jsx("span",{
                          className:"errorMsgBox",style:{
                            display:"inline",padding:"5px",width:"auto"
                          },children:j.upgrade.sealed.responseDescription||"Unknown error"
                        })]
                      }),j.upgrade.highlight&&e.jsxs("p",{
                        style:{
                          display:"flex",alignItems:"center",gap:"5px"
                        },children:[e.jsx("span",{
                          className:"description-xs btn-upgrade highlight",style:{
                            fontSize:"12px",padding:"0.3em 1em 0.25em"
                          },children:"Highlighted"
                        }),e.jsx("span",{
                          className:"description-xs "+(j.upgrade.highlight.responseCode===0?"tag-success":"tag-danger"),children:j.upgrade.highlight.responseCode===0?"Applied":"Failed"
                        }),j.upgrade.highlight.responseCode!==0&&e.jsx("span",{
                          className:"errorMsgBox",style:{
                            display:"inline",padding:"5px",width:"auto"
                          },children:j.upgrade.highlight.responseDescription||"Unknown error"
                        })]
                      }),j.upgrade.sponsor&&e.jsxs("p",{
                        style:{
                          display:"flex",alignItems:"center",gap:"5px"
                        },children:[e.jsx("span",{
                          className:"description-xs btn-upgrade sponsor",style:{
                            fontSize:"12px",padding:"0.3em 1em 0.25em"
                          },children:"Sponsored"
                        }),e.jsx("span",{
                          className:"description-xs "+(j.upgrade.sponsor.responseCode===0?"tag-success":"tag-danger"),children:j.upgrade.sponsor.responseCode===0?"Applied":"Failed"
                        }),j.upgrade.sponsor.responseCode!==0&&e.jsx("span",{
                          className:"errorMsgBox",style:{
                            display:"inline",padding:"5px",width:"auto"
                          },children:j.upgrade.sponsor.responseDescription||"Unknown error"
                        })]
                      })]
                    })]
                  }),e.jsx("div",{
                    className:"mg-tp-5",children:o.myBid?.description&&e.jsx(Qi,{
                      text:o.myBid?.description,limit:120
                    })
                  })]
                }),e.jsxs("div",{
                  className:"header-details",children:[e.jsxs("div",{
                    children:[e.jsxs("span",{
                      className:"title-lg",children:[o.budget.minimum," - ",o.budget.maximum]
                    })," ",e.jsx("span",{
                      className:"title-xs title-normal-weight",children:o.currency.code
                    }),o.type==="hourly"&&e.jsx("span",{
                      className:"title-xs title-normal-weight",children:"/Hourly"
                    })]
                  }),o.myBid?.amount&&e.jsxs(e.Fragment,{
                    children:[e.jsxs("div",{
                      children:[e.jsx("span",{
                        className:"description-xs",children:"Bid:"
                      })," ",e.jsxs("span",{
                        className:"title-sm color-success",children:[o.myBid?.amount," "]
                      })," ",e.jsxs("span",{
                        className:"description-xs",children:[o.currency.code," in"]
                      })," ",e.jsx("span",{
                        className:"title-sm color-success",children:o.myBid?.period
                      }),e.jsxs("span",{
                        className:"description-xs",children:["/day",o.myBid?.period>1?"s":""]
                      })]
                    }),e.jsx("div",{
                      children:e.jsx("span",{
                        className:"description-xs",children:Ir(o.submitdate,o.myBid?.submitdate)
                      })
                    })]
                  }),e.jsx("div",{
                    children:e.jsxs("span",{
                      className:"description-xs",style:{
                        textTransform:"capitalize"
                      },children:[o.status," - ",o.bid_stats.bid_count," Bids"]
                    })
                  })]
                })]
              })
            })
          })
        })]
      })
    })
  })
},
sn=()=>e.jsx("div",{
  className:"content-section",children:e.jsx("div",{
    className:"content-wrapper options-page-content",children:e.jsx("div",{
      className:"lw-row",children:e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("h2",{
          className:"title-xlg",style:{
            fontSize:"32px"
          },children:"Privacy Policy"
        }),e.jsx("p",{
          className:"title-xs title-normal-weight mg-tp-20",children:"Last Updated: Dec 01 2024"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"At BLOOPI, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and disclose information when you use our Chrome extension"
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-30",children:"1. Information We Collect"
        }),e.jsx("h3",{
          className:"title-lg mg-tp-20",children:"1.1 Personal Data"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"We do not collect any personally identifiable information unless you voluntarily provide it to us. This includes any input you provide through our extension."
        }),e.jsx("h3",{
          className:"title-lg mg-tp-20",children:"1.2 API Keys"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"Users must acquire their own Freelancer API key and any AI keys. We do not collect, store, or transmit your API keys beyond the following:"
        }),e.jsx("ul",{
          className:"list-style mg-tp-15",children:e.jsxs("li",{
            className:"description-md",children:[e.jsx("strong",{
              children:"Local Storage: "
            }),"Your API keys and any relevant data are stored exclusively in your browser’s local storage. We do not expose or store these keys on our servers or share them with third parties."]
          })
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"2. Usage of Information"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"We may use the information collected to:"
        }),e.jsxs("ul",{
          className:"list-style mg-tp-15",children:[e.jsx("li",{
            className:"description-md",children:"Provide and maintain our service."
          }),e.jsx("li",{
            className:"description-md",children:"Improve our service quality."
          }),e.jsx("li",{
            className:"description-md",children:"Respond to user inquiries and support needs."
          })]
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"3. Data Sharing and Disclosure"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"We do not share, sell, or trade your personal data or any data related to Freelancer projects with any third parties. Your information will remain private and secure."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"4. Data Security"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"We take data security seriously. We implement reasonable measures to protect your information from unauthorized access or disclosure. However, no method of transmission over the internet or method of electronic storage is 100% secure. Therefore, while we endeavor to protect your information, we cannot guarantee its absolute security."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"5. Local Storage"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"As noted, your API keys and any generated content generated by our extension are stored in your browser’s local storage. This means that only you have access to this information on your own device."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"6. Children’s Privacy"
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"Our service is not intended for use by children under the age of 13, and we do not knowingly collect data from children. If we become aware that we have collected personal information from a child under age 13, we will take steps to delete such information."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"7. Changes to This Privacy "
        }),e.jsx("p",{
          className:"description-md mg-tp-10",children:"We may update this Privacy Policy from time to time. We will notify you of any significant changes by revising the “Last Updated” date at the top of this Privacy Policy. Your continued use of the extension after any changes constitutes your acceptance of the new terms."
        }),e.jsx("h3",{
          className:"title-xlg mg-tp-20",children:"8. Contact Us"
        }),e.jsxs("p",{
          className:"description-md mg-tp-10",children:["If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at ",e.jsx("a",{
            className:"btn-link",href:`mailto:${Ne
            }`,children:Ne
          }),"."]
        })]
      })
    })
  })
}),
an=()=>{
  const[t,a]=i.useState(!1),
  s={
    open:{
      opacity:1,
      scale:1
    },
    closed:{
      opacity:0,
      scale:0
    }
  },
  r={
    open:{
      opacity:1,
      x:"-100%",
      y:"-50%",
      transition:{
        delay:.3,
        duration:.2
      }
    },
    closed:{
      opacity:0,
      x:"-150%",
      y:"-50%",
      transition:{
        duration:.2
      }
    }
  },
  l={
    open:{
      opacity:1,
      scale:1,
      transition:{
        duration:.3
      }
    },
    closed:{
      opacity:0,
      scale:.5,
      transition:{
        duration:.3
      }
    }
  };
  return e.jsxs(e.Fragment,{
    children:[e.jsx(R.button,{
      onClick:()=>{
        a(c=>!c)
      },className:"fab-main-btn",children:e.jsx(Zs,{
        initial:!1,children:t?e.jsx(R.div,{
          variants:l,initial:"closed",animate:"open",exit:"closed",children:e.jsx(ye,{
            
          })
        },"close-icon"):e.jsx(R.div,{
          variants:l,initial:"closed",animate:"open",exit:"closed",children:e.jsx(kr,{
            
          })
        },"support-icon")
      })
    }),e.jsx(Zs,{
      children:t&&e.jsxs(R.div,{
        className:"fab-hidden-btns-wrapper",initial:"closed",animate:"open",exit:"closed",variants:{
          open:{
            transition:{
              staggerChildren:.1
            }
          },closed:{
            transition:{
              staggerChildren:.1,staggerDirection:-1
            }
          }
        },children:[e.jsxs(R.a,{
          href:`mailto:${Ne
          }`,variants:s,className:"fab-hidden-btn",children:[e.jsx(R.span,{
            variants:r,initial:"closed",animate:"open",exit:"closed",className:"description-sm",children:"Email"
          }),e.jsx(Sr,{
            style:{
              backgroundColor:"#444"
            }
          })]
        }),e.jsxs(R.a,{
          href:"https://t.me/blerpify",target:"_blank",variants:s,className:"fab-hidden-btn",children:[e.jsx(R.span,{
            variants:r,initial:"closed",animate:"open",exit:"closed",className:"description-sm",children:"Telegram"
          }),e.jsx(ir,{
            style:{
              backgroundColor:"#0088cc"
            }
          })]
        }),e.jsxs(R.a,{
          href:"https://wa.me/message/7RQLGCYRJATEB1",target:"_blank",variants:s,className:"fab-hidden-btn",children:[e.jsx(R.span,{
            variants:r,initial:"closed",animate:"open",exit:"closed",className:"description-sm",children:"Whatsapp"
          }),e.jsx(Pt,{
            style:{
              backgroundColor:"#25D366"
            }
          })]
        })]
      })
    })]
  })
},
tn=({
  setShowSignOutPopup:t
})=>{
  const a=be(),
  [s,r]=i.useState(!1),
  l=()=>{
    t(!1)
  };
  return e.jsx("div",{
    className:"popup-wrapper",children:e.jsxs("div",{
      className:"popup-inner",children:[e.jsx("button",{
        onClick:l,className:"popup-overlay",type:"button"
      }),e.jsx("div",{
        className:"popup-box",children:e.jsxs("div",{
          className:"popup-box-wrapper",children:[e.jsx("button",{
            onClick:l,className:"popup-close",type:"button",children:e.jsx(ye,{
              
            })
          }),e.jsxs("div",{
            className:"content-wrapper",style:{
              maxWidth:"400px"
            },children:[e.jsx("h4",{
              className:"title-xlg",children:"Sign Out Account"
            }),e.jsx("p",{
              className:"description-xs mg-tp-10",children:"By signing out, you will lose access to your bid history, all personalized settings and API Keys. We recommend saving any important information before proceeding."
            }),!s&&e.jsx("div",{
              className:"popup-formWrapper mg-tp-10",children:e.jsxs("div",{
                className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx("button",{
                  onClick:l,className:"btn btn-border",type:"button",children:e.jsx("span",{
                    className:"btn-text",children:"Cancel"
                  })
                }),e.jsxs("button",{
                  onClick:()=>{
                    a("/",{
                      replace:!0
                    }),chrome.storage.local.clear(()=>{
                      chrome.runtime.reload()
                    }),r(!0)
                  },className:"btn border-rotate danger",type:"button",children:[e.jsx("span",{
                    className:"btn-text",children:"Sign Out"
                  }),e.jsx(te,{
                    
                  })]
                })]
              })
            }),s&&e.jsx("div",{
              className:"popup-success-wrapper",children:e.jsxs("p",{
                className:"description-lg color-success mg-tp-10",children:["Your are sign out. ",e.jsx(Ce,{
                  className:"color-success"
                })]
              })
            })]
          })]
        })
      })]
    })
  })
},
rn=()=>e.jsx("div",{
  className:"content-section",children:e.jsx("div",{
    className:"content-wrapper options-page-content",children:e.jsxs("div",{
      className:"lw-row",children:[e.jsxs("div",{
        className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[e.jsx("h1",{
          className:"title-xlg",style:{
            fontSize:"32px"
          },children:"How to create your groq API key"
        }),e.jsx("p",{
          className:"description-md mg-tp-20",children:"This key is essential for using our Chrome extension to generate bid proposal for projects based on project titles and descriptions. Please follow the steps below to create your API key easily."
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 1: Sign Up or Log In to groq"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:["Visit groq Website, Open your web browser and go to ",e.jsx("a",{
            className:"btn-link",href:"https://console.groq.com/keys/",target:"_blank",rel:"noopener noreferrer",children:"https://console.groq.com/keys/"
          })]
        }),e.jsx("li",{
          className:"description-md",children:"Create an Account, Click on the “Sign Up” button"
        }),e.jsx("li",{
          className:"description-md",children:"If you have an account, click “Sign In” to your existing account"
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 2: Your first API Key"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:["Once you signed up with your gmail account, you can finally see a page with title: ",e.jsx("strong",{
            children:'"API Keys"'
          })]
        }),e.jsx("li",{
          className:"description-md",children:'Click on the "Create API Key" button and copy your first API Key, then enter a display name for your key and finally your newly created API key will be displayed. Click on the “Copy” button to save it to your clipboard.'
        })]
      }),e.jsx("img",{
        className:"block mg-tp-20",src:"/groq-apikey1-min.jpg",alt:"groq API Dashboard image"
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Step 3: Add Your Key to the Chrome Extension"
      }),e.jsxs("ol",{
        className:"mg-tp-20 list-style",children:[e.jsx("li",{
          className:"description-md",children:"Open your Chrome extension."
        }),e.jsx("li",{
          className:"description-md",children:"Paste your API Key into the designated field."
        }),e.jsx("li",{
          className:"description-md",children:"Validate and Save your changes."
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("p",{
            children:'If you have setup your extension and now you are adding groq API key, you should go to "AI Models" page and add keys as shown in the image below'
          }),e.jsx("p",{
            className:"noticeWrapper description-sm mg-tp-5",children:"Please note that your groq API key can be used across all available groq models."
          })]
        })]
      }),e.jsx("img",{
        className:"block mg-tp-20",src:"/groq-aipage-min.jpg",alt:"ChatGPT API Dashboard image"
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Important Security Information"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Privacy and Security: "
          }),"Your API key will not be shared with anyone. It is stored securely in your browser’s local storage."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Backup Recommendation: "
          }),"We recommend keeping a backup of your API key. If you clear your browser data, you will lose access to the key and will need to generate a new one."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Troubleshooting Common Issues"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Invalid Token Error: "
          }),"If you encounter any issues, double-check that the API is enabled for your project and that you copied the key correctly."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Token Expiration: "
          }),"If your token expires, you will need to regenerate it by following the steps above."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-30",children:"Usage Limitations"
      }),e.jsxs("ul",{
        className:"mg-tp-20 list-style",children:[e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"API Quota: "
          }),"The groq API may have limitations on the number of requests you can make (e.g., requests per minute and daily limits). Please refer to the groq API documentation for specific limits applicable to your API key."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Rate Limiting: "
          }),"If you exceed these limits, you may experience rate-limiting errors. To avoid this, try to manage the frequency of your requests."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Pricing Information: "
          }),"Usage of the groq API may incur costs depending on your usage tier. Refer to the groq pricing page ",e.jsx("a",{
            className:"btn-link",href:"https://groq.com/pricing/",target:"_blank",rel:"noopener noreferrer",children:"here"
          })," to understand the costs associated with different levels of usage."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Content Guidelines: "
          }),"Make sure that any requests comply with the usage policies and content guidelines outlined by groq to prevent any potential issues."]
        }),e.jsxs("li",{
          className:"description-md",children:[e.jsx("strong",{
            children:"Monitoring Usage: "
          }),"Regularly monitor your API usage through the Google Cloud Console to ensure you are staying within your limits and to avoid unexpected charges."]
        })]
      }),e.jsx("h3",{
        className:"title-lg mg-tp-40",children:"Need Help?"
      }),e.jsx("p",{
        className:"description-md mg-tp-10",children:"If you have any questions or need further assistance, feel free to reach out to our support team or check our FAQ section."
      })]
    })
  })
});
function nn(t){
  return Ee({
    attr:{
      viewBox:"0 0 24 24"
    },child:[{
      tag:"path",attr:{
        d:"M12 2.5a5.5 5.5 0 0 1 3.096 10.047 9.005 9.005 0 0 1 5.9 8.181.75.75 0 1 1-1.499.044 7.5 7.5 0 0 0-14.993 0 .75.75 0 0 1-1.5-.045 9.005 9.005 0 0 1 5.9-8.18A5.5 5.5 0 0 1 12 2.5ZM8 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z"
      },child:[]
    }]
  })(t)
}
const ln=()=>{
  const t=re(o=>o.user),
  [a,s]=i.useState(!1),
  [r,l]=i.useState({
    saved:!1,type:null
  }),
  [c,u]=i.useState(!1),
  p=i.useRef(null),
  d=(o=>{
    const j=o;return o.FreelancerName&&o?.FreelancerName?.trim()!==""||(j.FreelancerName=t.freelancer_details?.public_name||""),o.profHeadLine&&o?.profHeadLine?.trim()!==""||(j.profHeadLine=t.freelancer_details?.tagline||""),o.profDescription&&o?.profDescription?.trim()!==""||(j.profDescription=t.freelancer_details?.profile_description||""),j
  })(ba),
  {
    control:g,
    register:m,
    handleSubmit:v,
    reset:y,
    watch:x,
    setValue:S,
    formState:{
      isValid:w,
      errors:h
    }
  }
  =he({
    resolver:ue(Zt),defaultValues:d,mode:"onChange"
  });
  i.useEffect(()=>{
    chrome.storage.local.get(["isAiChatAgentActive","aiChatAgent_UserConfig"],j=>{
      j.isAiChatAgentActive&&s(JSON.parse(j.isAiChatAgentActive)),j.aiChatAgent_UserConfig&&y(JSON.parse(j.aiChatAgent_UserConfig))
    });const o=(j,B)=>{
      B==="local"&&(j.aiChatAgent_UserConfig?.newValue&&y(JSON.parse(j.aiChatAgent_UserConfig.newValue)),j.isAiChatAgentActive?.newValue&&s(JSON.parse(j.isAiChatAgentActive.newValue)))
    };return chrome.storage.onChanged.addListener(o),()=>chrome.storage.onChanged.removeListener(o)
  },[y]),
  i.useEffect(()=>{
    if(Object.keys(h).length>0){
      const o=Object.keys(h)[0];let j=`#${o.replace(/\[\d+\]/g,"").replace(/\./g,"_")
      }`;o.includes(".")||(j=`#${o
      }`);const B=document.querySelector(j);B&&B.scrollIntoView({
        behavior:"smooth",block:"center",inline:"nearest"
      })
    }
  },[h]);
  const b=o=>{
    p.current&&p.current.pause(),
    p.current=new Audio(o),
    p.current.play().catch(j=>{
      
    })
  },
  N=()=>u(!1);
  return e.jsx("div",{
    className:"content-section",children:e.jsxs("div",{
      className:"content-wrapper options-page-content",children:[e.jsxs("div",{
        children:[e.jsx("h1",{
          className:"title-lg",children:"AI Chat Agent"
        }),e.jsx("p",{
          className:"description-sm mg-tp-10",children:"Configure how your AI chat assistant behaves when responding to clients on Freelancer."
        }),e.jsxs("button",{
          onClick:()=>{
            const o=!a;s(o),chrome.storage.local.set({
              isAiChatAgentActive:JSON.stringify(o)
            },()=>{
              b(a?"./static/media/alert(6).mp3":"./static/media/alert(36).mp3")
            })
          },className:"btn border-rotate btn-gradient",type:"button",children:[e.jsx("span",{
            className:"btn-text",children:a?"Deactivate":"Activate"
          }),e.jsx(te,{
            
          })]
        })]
      }),e.jsx("div",{
        className:"options-box",children:e.jsxs("div",{
          children:[e.jsx("div",{
            className:"heading-box-wrapper box-wrapper",children:e.jsx("h2",{
              className:"title-lg",children:"Settings"
            })
          }),e.jsxs("form",{
            onSubmit:v(o=>{
              
            }),children:[e.jsxs("div",{
              className:"lw-row",children:[e.jsxs("div",{
                className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("div",{
                  className:"inputWrapper",children:e.jsx(ge,{
                    ...m("isFrontEnabled"),id:"isFrontEnabled",heading:"Frontend Enabled",xs_description:!0,children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
                  })
                }),e.jsx("div",{
                  className:"inputWrapper mg-tp-20",children:e.jsx(ge,{
                    ...m("shouldReplyOnlyOnce"),id:"shouldReplyOnlyOnce",heading:"Reply Only Once",xs_description:!0,children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
                  })
                }),e.jsx("div",{
                  className:"inputWrapper mg-tp-20",children:e.jsx(ge,{
                    ...m("shouldReplyOnlyNewThreads"),id:"shouldReplyOnlyNewThreads",heading:"Reply Only New Threads",xs_description:!0,children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
                  })
                }),e.jsx("div",{
                  className:"inputWrapper mg-tp-20",children:e.jsx(ge,{
                    ...m("shouldReplyEmptyMessages"),id:"shouldReplyEmptyMessages",heading:"Reply to Empty Messages",xs_description:!0,children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
                  })
                }),e.jsx("div",{
                  className:"inputWrapper mg-tp-20",children:e.jsx(ge,{
                    ...m("answerAsReply"),id:"answerAsReply",heading:"Answer as Reply",xs_description:!0,children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
                  })
                }),e.jsx("div",{
                  className:"inputWrapper",children:e.jsx(ge,{
                    ...m("enableNotification"),id:"enableNotification",heading:"Enable Notifications",xs_description:!0,children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
                  })
                }),e.jsx("div",{
                  className:"inputWrapper mg-tp-20",children:e.jsx(ge,{
                    ...m("isAlertEnabled"),id:"isAlertEnabled",heading:"Enable Alert Sound",xs_description:!0,children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
                  })
                }),x("isAlertEnabled")&&e.jsxs(e.Fragment,{
                  children:[e.jsxs("button",{
                    onClick:()=>u(!0),type:"button",className:"btn btn-border btn-white",style:{
                      width:"auto",margin:"10px 0 0 auto"
                    },children:[e.jsx(Va,{
                      className:"btn-icon"
                    }),e.jsx("span",{
                      className:"btn-text",children:"Select Alarm"
                    })]
                  }),e.jsx("div",{
                    className:"popup-wrapper popup-class-based "+(c?"show":""),children:e.jsxs("div",{
                      className:"popup-inner",children:[e.jsx("button",{
                        onClick:N,className:"popup-overlay",type:"button"
                      }),e.jsx("div",{
                        className:"popup-box",children:e.jsxs("div",{
                          className:"popup-box-wrapper",children:[e.jsx("button",{
                            onClick:N,className:"popup-close",type:"button",children:e.jsx(ye,{
                              
                            })
                          }),e.jsxs("div",{
                            className:"content-wrapper",style:{
                              maxWidth:"400px"
                            },children:[e.jsx("h4",{
                              className:"title-xlg",children:"Select Alarm Sound"
                            }),e.jsx("p",{
                              className:"description-xs mg-tp-10",children:"Choose the alarm sound that will alert you when a message arrives. This sound plays only after you’ve interacted with the extension (required by Chrome)."
                            }),e.jsx("ul",{
                              className:"alarms-sound-list mg-tp-10",children:Ta.map(o=>e.jsxs("li",{
                                className:"flex-heading align-center inputWrapper",children:[e.jsxs("label",{
                                  className:"checkbox",children:[e.jsx("input",{
                                    type:"radio",className:"checkbox__trigger",value:o.id,...m("alertId",{
                                      valueAsNumber:!0
                                    }),checked:Number(x("alertId"))===o.id
                                  }),e.jsx("span",{
                                    className:"checkbox__symbol",children:e.jsx("svg",{
                                      "aria-hidden":"true",className:"icon-checkbox",viewBox:"0 0 28 28",children:e.jsx("path",{
                                        d:"M4 14l8 7L24 7"
                                      })
                                    })
                                  }),e.jsx("p",{
                                    className:"checkbox__textwrapper",children:e.jsx("span",{
                                      className:"title-sm title-normal-weight capitalLetter",children:o.name
                                    })
                                  })]
                                }),e.jsxs("button",{
                                  type:"button",className:"btn btn-round btn-border small",onClick:()=>b(o.link),children:[e.jsx(ta,{
                                    className:"btn-icon"
                                  }),e.jsx("span",{
                                    className:"btn-text",children:"Play"
                                  })]
                                })]
                              },o.id))
                            })]
                          })]
                        })
                      })]
                    })
                  })]
                })]
              }),e.jsxs("div",{
                className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsxs("div",{
                  className:"inputWrapper",children:[e.jsx("h5",{
                    className:"title-sm",children:"Preferred Response Tone"
                  }),e.jsxs("div",{
                    className:"input-box mg-tp-5",children:[e.jsxs("select",{
                      ...m("chatPreferredTone"),children:[e.jsx("option",{
                        value:"auto",children:"Auto"
                      }),e.jsx("option",{
                        value:"professional",children:"Professional"
                      }),e.jsx("option",{
                        value:"polite",children:"Polite"
                      }),e.jsx("option",{
                        value:"formal",children:"Formal"
                      }),e.jsx("option",{
                        value:"casual",children:"Casual"
                      }),e.jsx("option",{
                        value:"inspirational",children:"Inspirational"
                      }),e.jsx("option",{
                        value:"interested",children:"Interested"
                      })]
                    }),e.jsx("label",{
                      htmlFor:"bid",children:"Choose Response Tone"
                    })]
                  })]
                }),e.jsx(V,{
                  control:g,name:"responseDelaySeconds",render:({
                    field:o,fieldState:j
                  })=>e.jsxs("div",{
                    className:"inputWrapper mg-tp-20 "+(j.invalid?"inputError":""),children:[e.jsx("div",{
                      children:e.jsx("h5",{
                        className:"title-sm",children:"Response Delay (seconds)"
                      })
                    }),e.jsxs("div",{
                      className:"input-box mg-tp-5",children:[e.jsx("div",{
                        className:"start-icon",children:e.jsx($s,{
                          
                        })
                      }),e.jsx("input",{
                        type:"number",id:"responseDelaySeconds",className:!o.value&&o.value!==0||o.value.toString()===""?"":"has-value",min:"0",step:"1",...o,value:o.value??0,onChange:B=>o.onChange(B.target.value?Math.round(parseFloat(B.target.value)):0)
                      }),e.jsx("span",{
                        className:"brd"
                      }),e.jsx("label",{
                        htmlFor:"responseDelaySeconds",children:"Delay (Seconds)"
                      })]
                    }),j.invalid&&e.jsxs("p",{
                      className:"errorMsgInput",children:[j?.error?.message,e.jsx("button",{
                        type:"button",onClick:Y,children:"X"
                      })]
                    }),e.jsx("p",{
                      className:"description-xs mg-tp-10",children:"This minimum delay is set between the auto bid and the project creation date/time to prevent penalties associated with fast bidding (Recommended 120)."
                    })]
                  })
                }),e.jsx(V,{
                  control:g,name:"FreelancerName",render:({
                    field:o,fieldState:j
                  })=>e.jsxs("div",{
                    className:"inputWrapper mg-tp-20 "+(j.invalid?"inputError":""),children:[e.jsx("div",{
                      children:e.jsx("h5",{
                        className:"title-sm",children:"Public Name"
                      })
                    }),e.jsxs("div",{
                      className:"input-box mg-tp-5",children:[e.jsx("div",{
                        className:"start-icon",children:e.jsx(nn,{
                          
                        })
                      }),o.value&&o.value.toString()!==""&&e.jsx("button",{
                        type:"button",onClick:()=>{
                          S("FreelancerName",null)
                        },className:"simple-icon",children:e.jsx(ie,{
                          stroke:"#e60278"
                        })
                      }),e.jsx("input",{
                        type:"text",id:"FreelancerName",className:o.value&&o.value.toString()!==""?"has-value":"",...o,value:o.value??""
                      }),e.jsx("span",{
                        className:"brd"
                      }),e.jsx("label",{
                        htmlFor:"FreelancerName",children:"Public Name"
                      })]
                    }),j.invalid&&e.jsxs("p",{
                      className:"errorMsgInput",children:[j?.error?.message,e.jsx("button",{
                        type:"button",onClick:Y,children:"X"
                      })]
                    }),e.jsx("p",{
                      className:"description-xs mg-tp-10",children:"Enter space-separated keywords to filter project names and descriptions based on all keywords (All keywords need to match)."
                    })]
                  })
                }),e.jsx(V,{
                  control:g,name:"profHeadLine",render:({
                    field:o,fieldState:j
                  })=>e.jsxs("div",{
                    className:"inputWrapper mg-tp-20 "+(j.invalid?"inputError":""),children:[e.jsx("div",{
                      children:e.jsx("h5",{
                        className:"title-sm",children:"Professional Headline"
                      })
                    }),e.jsxs("div",{
                      className:"input-box mg-tp-5",children:[e.jsx("div",{
                        className:"start-icon",children:e.jsx(_r,{
                          
                        })
                      }),o.value&&o.value.toString()!==""&&e.jsx("button",{
                        type:"button",onClick:()=>{
                          S("profHeadLine",null)
                        },className:"simple-icon",children:e.jsx(ie,{
                          stroke:"#e60278"
                        })
                      }),e.jsx("input",{
                        type:"text",id:"profHeadLine",className:o.value&&o.value.toString()!==""?"has-value":"",...o,value:o.value??""
                      }),e.jsx("span",{
                        className:"brd"
                      }),e.jsx("label",{
                        htmlFor:"profHeadLine",children:"Headline"
                      })]
                    }),j.invalid&&e.jsxs("p",{
                      className:"errorMsgInput",children:[j?.error?.message,e.jsx("button",{
                        type:"button",onClick:Y,children:"X"
                      })]
                    }),e.jsx("p",{
                      className:"description-xs mg-tp-10",children:"Enter space-separated keywords to filter project names and descriptions based on all keywords (All keywords need to match)."
                    })]
                  })
                }),e.jsx(V,{
                  control:g,name:"profDescription",render:({
                    field:o,fieldState:j
                  })=>e.jsxs("div",{
                    className:"inputWrapper mg-tp-20 "+(j.invalid?"inputError":""),children:[e.jsx("div",{
                      children:e.jsx("h5",{
                        className:"title-sm",children:"Professional Description"
                      })
                    }),e.jsxs("div",{
                      className:"input-box mg-tp-10",children:[e.jsx("div",{
                        className:"start-icon",children:e.jsx(Pr,{
                          
                        })
                      }),o.value&&o.value.toString()!==""&&e.jsx("button",{
                        type:"button",onClick:()=>{
                          S("profDescription","")
                        },className:"simple-icon",children:e.jsx(ie,{
                          stroke:"#e60278"
                        })
                      }),e.jsx("textarea",{
                        id:"profDescription",className:o.value&&o.value.toString()!==""?"has-value no-label":"no-label",...o,rows:6,placeholder:"Professional description..."
                      }),e.jsx("span",{
                        className:"brd"
                      })]
                    }),j.invalid&&e.jsxs("p",{
                      className:"errorMsgInput",children:[j?.error?.message,e.jsx("button",{
                        type:"button",onClick:Y,children:"X"
                      })]
                    }),e.jsx("p",{
                      className:"description-xs mg-tp-10",children:"Project titles and descriptions will be analyzed by AI to help you create compelling bids for freelancer projects. Use this input to guide the AI with tips for effective proposals, and avoid common pitfalls. You can also share your skills and preferences to enhance project analysis and improve your chances of winning jobs."
                    })]
                  })
                })]
              }),e.jsx("div",{
                className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:e.jsx(V,{
                  control:g,name:"userPrompt",render:({
                    field:o,fieldState:j
                  })=>e.jsxs("div",{
                    className:"inputWrapper "+(j.invalid?"inputError":""),children:[e.jsx("div",{
                      children:e.jsx("h5",{
                        className:"title-sm",children:"AI Instruction Prompt"
                      })
                    }),e.jsxs("div",{
                      className:"input-box mg-tp-5",children:[e.jsx("div",{
                        className:"start-icon",children:e.jsx(Da,{
                          
                        })
                      }),o.value&&o.value.toString()!==""&&e.jsx("button",{
                        type:"button",onClick:()=>{
                          S("userPrompt","")
                        },className:"simple-icon",children:e.jsx(ie,{
                          stroke:"#e60278"
                        })
                      }),e.jsx("textarea",{
                        id:"userPrompt",className:o.value&&o.value.toString()!==""?"has-value no-label":"no-label",...o,rows:6,placeholder:"Instruction Prompt..."
                      }),e.jsx("span",{
                        className:"brd"
                      })]
                    }),j.invalid&&e.jsxs("p",{
                      className:"errorMsgInput",children:[j?.error?.message,e.jsx("button",{
                        type:"button",onClick:Y,children:"X"
                      })]
                    }),e.jsx("p",{
                      className:"description-xs mg-tp-10",children:"Project titles and descriptions will be analyzed by AI to help you create compelling bids for freelancer projects. Use this input to guide the AI with tips for effective proposals, and avoid common pitfalls. You can also share your skills and preferences to enhance project analysis and improve your chances of winning jobs."
                    })]
                  })
                })
              }),e.jsxs("div",{
                className:"lw-col-md-6 lw-col-sm-12 lw-col-xs-12 box-wrapper",children:[e.jsx("div",{
                  className:"inputWrapper mg-tp-20",children:e.jsx(ge,{
                    ...m("isStaticResponseEnabled"),id:"isStaticResponseEnabled",heading:"Enable Static Response",xs_description:!0,children:"By selecting this option, Chrome notifications will be displayed for each project when a project is selected or bid on."
                  })
                }),x("isStaticResponseEnabled")&&e.jsx(V,{
                  control:g,name:"staticResponseText",render:({
                    field:o,fieldState:j
                  })=>e.jsxs("div",{
                    className:"inputWrapper "+(j.invalid?"inputError":""),children:[e.jsx("div",{
                      children:e.jsx("h5",{
                        className:"title-sm",children:"Static Response Text"
                      })
                    }),e.jsxs("div",{
                      className:"input-box mg-tp-5",children:[e.jsx("div",{
                        className:"start-icon",children:e.jsx(at,{
                          
                        })
                      }),o.value&&o.value.toString()!==""&&e.jsx("button",{
                        type:"button",onClick:()=>{
                          S("staticResponseText","")
                        },className:"simple-icon",children:e.jsx(ie,{
                          stroke:"#e60278"
                        })
                      }),e.jsx("textarea",{
                        id:"staticResponseText",className:o.value&&o.value.toString()!==""?"has-value no-label":"no-label",...o,rows:6,placeholder:"Static response..."
                      }),e.jsx("span",{
                        className:"brd"
                      })]
                    }),j.invalid&&e.jsxs("p",{
                      className:"errorMsgInput",children:[j?.error?.message,e.jsx("button",{
                        type:"button",onClick:Y,children:"X"
                      })]
                    }),e.jsx("p",{
                      className:"description-xs mg-tp-10",children:"Project titles and descriptions will be analyzed by AI to help you create compelling bids for freelancer projects. Use this input to guide the AI with tips for effective proposals, and avoid common pitfalls. You can also share your skills and preferences to enhance project analysis and improve your chances of winning jobs."
                    })]
                  })
                })]
              })]
            }),e.jsxs("div",{
              className:"submitWrapper dual-btn-wrapper box-wrapper",children:[e.jsxs("button",{
                onClick:()=>{
                  y(d),chrome.storage.local.set({
                    aiChatAgent_UserConfig:JSON.stringify(ba)
                  }),l({
                    saved:!0,type:"reset"
                  }),setTimeout(()=>l({
                    saved:!1,type:null
                  }),3e3)
                },className:"btn btn-border",type:"button",children:[r.type==="reset"&&r.saved&&e.jsx(ae,{
                  className:"btn-icon"
                }),e.jsx("span",{
                  className:"btn-text",children:"Reset"
                })]
              }),e.jsxs("button",{
                type:"submit",className:"btn border-rotate "+(w?"":"disabled"),children:[r.type==="success"&&r.saved&&e.jsx(ae,{
                  className:"btn-icon"
                }),e.jsx("span",{
                  className:"btn-text",children:"Save Setting"
                }),e.jsx(te,{
                  
                })]
              })]
            })]
          })]
        })
      })]
    })
  })
},
on=()=>{
  const[t,a]=i.useState("true"),
  [s,r]=i.useState(!1);
  i.useEffect(()=>(chrome.storage.local.get("showInitialSetupPage",function(f){
    f.showInitialSetupPage?a(f.showInitialSetupPage):a("true")
  }),chrome.storage.onChanged.addListener((f,C)=>{
    C==="local"&&f.showInitialSetupPage&&(f.showInitialSetupPage.newValue?a(f.showInitialSetupPage.newValue):a("true"))
  }),()=>{
    chrome.storage.onChanged.removeListener((f,C)=>{
      C==="local"&&f.showInitialSetupPage&&(f.showInitialSetupPage.newValue?a(f.showInitialSetupPage.newValue):a("true"))
    })
  }),[t]);
  const{
    theme:l,
    setTheme:c
  }
  =Ye();
  i.useEffect(()=>(chrome.storage.local.get("theme",function(f){
    f.theme?f.theme!==l&&c(f.theme):window.matchMedia("(prefers-color-scheme: dark)").matches?c("theme-dark"):c("theme-light")
  }),chrome.storage.onChanged.addListener((f,C)=>{
    C==="local"&&f.theme&&c(f.theme.newValue)
  }),()=>{
    chrome.storage.onChanged.removeListener((f,C)=>{
      C==="local"&&f.theme&&c(f.theme.newValue)
    })
  }),[l]);
  const{
    freelancerAPI:u,
    setFreelancerAPI:p
  }
  =je(),
  {
    AIModel:d,
    setAIModel:g
  }
  =Ge(),
  {
    user:m,
    setUser:v
  }
  =re(),
  {
    autoBidHistory:y,
    setAutoBidHistory:x
  }
  =la(),
  {
    startBid:S,
    setStartBid:w
  }
  =Xt();
  i.useEffect(()=>(chrome.storage.local.get("startBid",function(f){
    f.startBid&&w(f.startBid)
  }),chrome.storage.onChanged.addListener((f,C)=>{
    C==="local"&&f.startBid&&(f.startBid.newValue?w(f.startBid.newValue):w(!1))
  }),()=>{
    chrome.storage.onChanged.removeListener((f,C)=>{
      C==="local"&&f.startBid&&(f.startBid.newValue?w(f.startBid.newValue):w(!1))
    })
  }),[S]),
  i.useEffect(()=>(chrome.storage.local.get("freelancerAPI",function(f){
    if(f.freelancerAPI){
      const C=JSON.parse(f.freelancerAPI);ys(C,u)||p(C)
    }
  }),chrome.storage.onChanged.addListener((f,C)=>{
    C==="local"&&f.freelancerAPI&&(f.freelancerAPI.newValue?p(JSON.parse(f.freelancerAPI.newValue)):p(va))
  }),()=>{
    chrome.storage.onChanged.removeListener((f,C)=>{
      C==="local"&&f.freelancerAPI&&(f.freelancerAPI.newValue?p(JSON.parse(f.freelancerAPI.newValue)):p(va))
    })
  }),[u]),
  i.useEffect(()=>(chrome.storage.local.get("aiModellocalStorage",function(f){
    if(f.aiModellocalStorage){
      const C=JSON.parse(f.aiModellocalStorage);ys(C,d)||g(C)
    }
  }),chrome.storage.onChanged.addListener((f,C)=>{
    C==="local"&&f.aiModellocalStorage&&(f.aiModellocalStorage.newValue?g(JSON.parse(f.aiModellocalStorage.newValue)):g(ks))
  }),()=>{
    chrome.storage.onChanged.removeListener((f,C)=>{
      C==="local"&&f.aiModellocalStorage&&(f.aiModellocalStorage.newValue?g(JSON.parse(f.aiModellocalStorage.newValue)):g(ks))
    })
  }),[d]),
  i.useEffect(()=>(chrome.storage.local.get("user",function(f){
    if(f.user){
      const C=JSON.parse(f.user);ys(C,m)||v(C)
    }
  }),chrome.storage.onChanged.addListener((f,C)=>{
    C==="local"&&f.user&&(f.user.newValue?v(JSON.parse(f.user.newValue)):v(ls))
  }),()=>{
    chrome.storage.onChanged.removeListener((f,C)=>{
      C==="local"&&f.user&&(f.user.newValue?v(JSON.parse(f.user.newValue)):v(ls))
    })
  }),[m]),
  i.useEffect(()=>(chrome.storage.local.get("autoBidHistory",function(f){
    if(f.autoBidHistory){
      const C=JSON.parse(f.autoBidHistory);ys(C,y)||x(Us(C))
    }
  }),chrome.storage.onChanged.addListener((f,C)=>{
    if(C==="local"&&f.autoBidHistory)if(f.autoBidHistory.newValue){
      const K=JSON.parse(f.autoBidHistory.newValue);x(Us(K))
    }
    else x(Na)
  }),()=>{
    chrome.storage.onChanged.removeListener((f,C)=>{
      if(C==="local"&&f.autoBidHistory)if(f.autoBidHistory.newValue){
        const K=JSON.parse(f.autoBidHistory.newValue);x(Us(K))
      }
      else x(Na)
    })
  }),[y]);
  const[h,b]=i.useState({
    isBack:!1,step:""
  });
  let N=t!=="false",
  o=!1,
  j=!1,
  B=!1,
  D=!1;
  return N||(u&&u.key&&u.key!==""?d&&d.key&&d.key!==""?m&&m.username_api&&m.username_account&&m.secretKeyID!==""&&(m.username_current===""||m.username_api===m.username_current)&&m.username_api===m.username_account&&m.subscriptionStatus&&m.subscriptionStatus?.trim()!==""?D=!0:B=!0:j=!0:o=!0),
  e.jsx(Zs,{
    children:e.jsx("div",{
      className:"page-content lw-container",children:e.jsxs("div",{
        className:"lw-row",children:[e.jsx("div",{
          className:"lw-col-md-3 lw-col-sm-4 lw-col-xs-12",children:e.jsx(xi,{
            showOptions:D,initialStep:h
          })
        }),e.jsxs("div",{
          className:"page-structure lw-col-md-9 lw-col-sm-8 lw-col-xs-12",children:[e.jsxs("div",{
            className:"main-content-section",children:[s&&e.jsx(tn,{
              setShowSignOutPopup:r
            }),e.jsx(Ui,{
              setShowSignOutPopup:r
            }),e.jsxs(Zr,{
              children:[!h.isBack&&N&&e.jsx(ne,{
                path:"/",element:e.jsx(ii,{
                  closeInitiaSetuplPage:()=>{
                    t&&(a("false"),chrome.storage.local.set({
                      showInitialSetupPage:"false"
                    },function(){
                      
                    }))
                  }
                })
              }),(o&&!h.isBack||h.isBack&&h.step==="freelancerAPI")&&e.jsx(ne,{
                path:"/",element:e.jsx(ni,{
                  setInitialStep:b
                })
              }),(j&&!h.isBack||h.isBack&&h.step==="AISetup")&&e.jsx(ne,{
                path:"/",element:e.jsx(ui,{
                  setInitialStep:b
                })
              }),!h.isBack&&B&&e.jsx(ne,{
                path:"/",element:e.jsx(hi,{
                  setInitialStep:b
                })
              }),!h.isBack&&D&&e.jsxs(e.Fragment,{
                children:[e.jsx(ne,{
                  path:"/",element:e.jsx(Ki,{
                    
                  })
                }),e.jsx(ne,{
                  path:"/autobidhistory",element:e.jsx(en,{
                    
                  })
                }),e.jsx(ne,{
                  path:"/profile",element:e.jsx(wi,{
                    
                  })
                }),e.jsx(ne,{
                  path:"/setting",element:e.jsx(Ei,{
                    
                  })
                }),e.jsx(ne,{
                  path:"/chatagent",element:e.jsx(ln,{
                    
                  })
                }),e.jsx(ne,{
                  path:"/aimodels",element:e.jsx(Xi,{
                    
                  })
                }),e.jsx(ne,{
                  path:"/membership",element:e.jsx(Di,{
                    
                  })
                }),e.jsx(ne,{
                  path:"/checkout",element:e.jsx(Fi,{
                    
                  })
                })]
              }),e.jsx(ne,{
                path:"/faq",element:e.jsx(Wi,{
                  
                })
              }),e.jsx(ne,{
                path:"/terms",element:e.jsx(Ti,{
                  
                })
              }),e.jsx(ne,{
                path:"/privacypolicy",element:e.jsx(sn,{
                  
                })
              }),e.jsx(ne,{
                path:"/about",element:e.jsx(Gi,{
                  
                })
              }),e.jsx(ne,{
                path:"/freelancerapihelp",element:e.jsx(zi,{
                  
                })
              }),e.jsx(ne,{
                path:"/geminiapihelp",element:e.jsx(Hi,{
                  
                })
              }),e.jsx(ne,{
                path:"/chatgptapihelp",element:e.jsx(Ji,{
                  
                })
              }),e.jsx(ne,{
                path:"/groqapihelp",element:e.jsx(rn,{
                  
                })
              }),e.jsx(ne,{
                path:"*",element:e.jsx(qi,{
                  
                })
              })]
            }),e.jsx(Vi,{
              
            })]
          }),e.jsx(an,{
            
          })]
        })]
      })
    })
  })
};
function cn(){
  const t=Ye(a=>a.theme);
  return e.jsx("main",{
    className:`theme-wrapper options-page ${t
    } main-padding`,children:e.jsx(si,{
      children:e.jsx(on,{
        
      })
    })
  })
}
It.createRoot(document.getElementById("root")).render(e.jsx(Qt.StrictMode,{
  children:e.jsx(cn,{
    
  })
}));
