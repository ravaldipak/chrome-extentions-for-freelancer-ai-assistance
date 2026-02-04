import{
  aa as St,
  j as Q,
  u as nt,
  ab as Mt,
  ac as Dt,
  l as Ct,
  ad as Et,
  _ as G
}
from"./index.js";
import{
  r as P,
  R as F
}
from"./GeneralFunctions.js";
class Lt extends P.Component{
  getSnapshotBeforeUpdate(a){
    const t=this.props.childRef.current;
    if(t&&a.isPresent&&!this.props.isPresent){
      const r=this.props.sizeRef.current;
      r.height=t.offsetHeight||0,
      r.width=t.offsetWidth||0,
      r.top=t.offsetTop,
      r.left=t.offsetLeft
    }
    return null
  }
  componentDidUpdate(){
    
  }
  render(){
    return this.props.children
  }
}
function jt({
  children:e,isPresent:a
}){
  const t=P.useId(),
  r=P.useRef(null),
  o=P.useRef({
    width:0,height:0,top:0,left:0
  }),
  {
    nonce:l
  }
  =P.useContext(St);
  return P.useInsertionEffect(()=>{
    const{
      width:u,height:c,top:p,left:x
    }
    =o.current;if(a||!r.current||!u||!c)return;r.current.dataset.motionPopId=t;const v=document.createElement("style");return l&&(v.nonce=l),document.head.appendChild(v),v.sheet&&v.sheet.insertRule(`
          [data-motion-pop-id="${t
    }"] {
            position: absolute !important;
            width: ${u
    }px !important;
            height: ${c
    }px !important;
            top: ${p
    }px !important;
            left: ${x
    }px !important;
          }
        `),()=>{
      document.head.removeChild(v)
    }
  },[a]),
  Q.jsx(Lt,{
    isPresent:a,childRef:r,sizeRef:o,children:P.cloneElement(e,{
      ref:r
    })
  })
}
const Ot=({
  children:e,initial:a,isPresent:t,onExitComplete:r,custom:o,presenceAffectsLayout:l,mode:u
})=>{
  const c=nt(Rt),
  p=P.useId(),
  x=P.useCallback(k=>{
    c.set(k,!0);for(const V of c.values())if(!V)return;r&&r()
  },[c,r]),
  v=P.useMemo(()=>({
    id:p,initial:a,isPresent:t,custom:o,onExitComplete:x,register:k=>(c.set(k,!1),()=>c.delete(k))
  }),l?[Math.random(),x]:[t,x]);
  return P.useMemo(()=>{
    c.forEach((k,V)=>c.set(V,!1))
  },[t]),
  P.useEffect(()=>{
    !t&&!c.size&&r&&r()
  },[t]),
  u==="popLayout"&&(e=Q.jsx(jt,{
    isPresent:t,children:e
  })),
  Q.jsx(Mt.Provider,{
    value:v,children:e
  })
};
function Rt(){
  return new Map
}
const we=e=>e.key||"";
function Ie(e){
  const a=[];
  return P.Children.forEach(e,t=>{
    P.isValidElement(t)&&a.push(t)
  }),
  a
}
const tr=({
  children:e,custom:a,initial:t=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1
})=>{
  const[c,p]=Dt(u),
  x=P.useMemo(()=>Ie(e),[e]),
  v=u&&!c?[]:x.map(we),
  k=P.useRef(!0),
  V=P.useRef(x),
  I=nt(()=>new Map),
  [U,L]=P.useState(x),
  [Z,ae]=P.useState(x);
  Ct(()=>{
    k.current=!1,V.current=x;for(let S=0;S<Z.length;S++){
      const g=we(Z[S]);v.includes(g)?I.delete(g):I.get(g)!==!0&&I.set(g,!1)
    }
  },[Z,v.length,v.join("-")]);
  const A=[];
  if(x!==U){
    let S=[...x];
    for(let g=0;g<Z.length;g++){
      const C=Z[g],
      T=we(C);
      v.includes(T)||(S.splice(g,0,C),A.push(C))
    }
    return l==="wait"&&A.length&&(S=A),
    ae(Ie(S)),
    void L(x)
  }
  const{
    forceRender:M
  }
  =P.useContext(Et);
  return Q.jsx(Q.Fragment,{
    children:Z.map(S=>{
      const g=we(S),C=!(u&&!c)&&(x===Z||v.includes(g));return Q.jsx(Ot,{
        isPresent:C,initial:!(k.current&&!t)&&void 0,custom:C?void 0:a,presenceAffectsLayout:o,mode:l,onExitComplete:C?void 0:()=>{
          if(!I.has(g))return;I.set(g,!0);let T=!0;I.forEach(W=>{
            W||(T=!1)
          }),T&&(M?.(),ae(V.current),u&&p?.(),r&&r())
        },children:S
      },g)
    })
  })
};
var Ve=e=>e.type==="checkbox",
de=e=>e instanceof Date,
q=e=>e==null;
const ot=e=>typeof e=="object";
var N=e=>!q(e)&&!Array.isArray(e)&&ot(e)&&!de(e),
lt=e=>N(e)&&e.target?Ve(e.target)?e.target.checked:e.target.value:e,
ut=(e,a)=>e.has((t=>t.substring(0,t.search(/\.\d+(\.|$)/))||t)(a)),
Be=typeof window<"u"&&window.HTMLElement!==void 0&&typeof document<"u";
function z(e){
  let a;
  const t=Array.isArray(e),
  r=typeof FileList<"u"&&e instanceof FileList;
  if(e instanceof Date)a=new Date(e);
  else{
    if(Be&&(e instanceof Blob||r)||!t&&!N(e))return e;
    if(a=t?[]:Object.create(Object.getPrototypeOf(e)),t||(o=>{
      const l=o.constructor&&o.constructor.prototype;return N(l)&&l.hasOwnProperty("isPrototypeOf")
    })(e))for(const o in e)e.hasOwnProperty(o)&&(a[o]=z(e[o]));
    else a=e
  }
  return a
}
var ke=e=>/^\w*$/.test(e),
R=e=>e===void 0,
Le=e=>Array.isArray(e)?e.filter(Boolean):[],
Pe=e=>Le(e.replace(/["|']|\]/g,"").split(/\.|\[/)),
h=(e,a,t)=>{
  if(!a||!N(e))return t;
  const r=(ke(a)?[a]:Pe(a)).reduce((o,l)=>q(o)?o:o[l],e);
  return R(r)||r===e?R(e[a])?t:e[a]:r
},
ee=e=>typeof e=="boolean",
D=(e,a,t)=>{
  let r=-1;
  const o=ke(a)?[a]:Pe(a),
  l=o.length,
  u=l-1;
  for(;++r<l;){
    const c=o[r];
    let p=t;
    if(r!==u){
      const x=e[c];
      p=N(x)||Array.isArray(x)?x:isNaN(+o[r+1])?{
        
      }
      :[]
    }
    if(c==="__proto__"||c==="constructor"||c==="prototype")return;
    e[c]=p,
    e=e[c]
  }
};
const dt="blur",
Bt="focusout",
Pt="change",
Nt="onBlur",
ct="onChange",
ft="onSubmit",
Ut="onTouched",
_e="all",
zt="max",
Tt="min",
Ht="maxLength",
Wt="minLength",
Ze="pattern",
qe="required",
$t="validate",
ht=F.createContext(null);
ht.displayName="HookFormContext";
const Ce=()=>F.useContext(ht);
var mt=(e,a,t,r=!0)=>{
  const o={
    defaultValues:a._defaultValues
  };
  for(const l in e)Object.defineProperty(o,l,{
    get:()=>{
      const u=l;return a._proxyFormState[u]!==_e&&(a._proxyFormState[u]=!r||_e),t&&(t[u]=!0),e[u]
    }
  });
  return o
};
const je=typeof window<"u"?F.useLayoutEffect:F.useEffect;
var te=e=>typeof e=="string",
yt=(e,a,t,r,o)=>te(e)?(r&&a.watch.add(e),h(t,e,o)):Array.isArray(e)?e.map(l=>(r&&a.watch.add(l),h(t,l))):(r&&(a.watchAll=!0),t),
Oe=e=>q(e)||!ot(e);
function ne(e,a,t=new WeakSet){
  if(Oe(e)||Oe(a))return e===a;
  if(de(e)&&de(a))return e.getTime()===a.getTime();
  const r=Object.keys(e),
  o=Object.keys(a);
  if(r.length!==o.length)return!1;
  if(t.has(e)||t.has(a))return!0;
  t.add(e),
  t.add(a);
  for(const l of r){
    const u=e[l];
    if(!o.includes(l))return!1;
    if(l!=="ref"){
      const c=a[l];
      if(de(u)&&de(c)||N(u)&&N(c)||Array.isArray(u)&&Array.isArray(c)?!ne(u,c,t):u!==c)return!1
    }
  }
  return!0
}
function It(e){
  const a=Ce(),
  {
    name:t,
    disabled:r,
    control:o=a.control,
    shouldUnregister:l,
    defaultValue:u
  }
  =e,
  c=ut(o._names.array,t),
  p=F.useMemo(()=>h(o._formValues,t,h(o._defaultValues,t,u)),[o,t,u]),
  x=(function(M){
    const S=Ce(),{
      control:g=S.control,name:C,defaultValue:T,disabled:W,exact:$,compute:X
    }
    =M||{
      
    },re=F.useRef(T),_=F.useRef(X),E=F.useRef(void 0);_.current=X;const j=F.useMemo(()=>g._getWatch(C,re.current),[g,C]),[H,J]=F.useState(_.current?_.current(j):j);return je(()=>g._subscribe({
      name:C,formState:{
        values:!0
      },exact:$,callback:Y=>{
        if(!W){
          const oe=yt(C,g._names,Y.values||g._formValues,!1,re.current);if(_.current){
            const ie=_.current(oe);ne(ie,E.current)||(J(ie),E.current=ie)
          }
          else J(oe)
        }
      }
    }),[g,W,C,$]),F.useEffect(()=>g._removeUnmounted()),H
  })({
    control:o,name:t,defaultValue:p,exact:!0
  }),
  v=(function(M){
    const S=Ce(),{
      control:g=S.control,disabled:C,name:T,exact:W
    }
    =M||{
      
    },[$,X]=F.useState(g._formState),re=F.useRef({
      isDirty:!1,isLoading:!1,dirtyFields:!1,touchedFields:!1,validatingFields:!1,isValidating:!1,isValid:!1,errors:!1
    });return je(()=>g._subscribe({
      name:T,formState:re.current,exact:W,callback:_=>{
        !C&&X({
          ...g._formState,..._
        })
      }
    }),[T,C,W]),F.useEffect(()=>{
      re.current.isValid&&g._setValid(!0)
    },[g]),F.useMemo(()=>mt($,g,re.current,!1),[$,g])
  })({
    control:o,name:t,exact:!0
  }),
  k=F.useRef(e),
  V=F.useRef(void 0),
  I=F.useRef(o.register(t,{
    ...e.rules,value:x,...ee(e.disabled)?{
      disabled:e.disabled
    }
    :{
      
    }
  }));
  k.current=e;
  const U=F.useMemo(()=>Object.defineProperties({
    
  },{
    invalid:{
      enumerable:!0,get:()=>!!h(v.errors,t)
    },isDirty:{
      enumerable:!0,get:()=>!!h(v.dirtyFields,t)
    },isTouched:{
      enumerable:!0,get:()=>!!h(v.touchedFields,t)
    },isValidating:{
      enumerable:!0,get:()=>!!h(v.validatingFields,t)
    },error:{
      enumerable:!0,get:()=>h(v.errors,t)
    }
  }),[v,t]),
  L=F.useCallback(M=>I.current.onChange({
    target:{
      value:lt(M),name:t
    },type:Pt
  }),[t]),
  Z=F.useCallback(()=>I.current.onBlur({
    target:{
      value:h(o._formValues,t),name:t
    },type:dt
  }),[t,o._formValues]),
  ae=F.useCallback(M=>{
    const S=h(o._fields,t);S&&M&&(S._f.ref={
      focus:()=>M.focus&&M.focus(),select:()=>M.select&&M.select(),setCustomValidity:g=>M.setCustomValidity(g),reportValidity:()=>M.reportValidity()
    })
  },[o._fields,t]),
  A=F.useMemo(()=>({
    name:t,value:x,...ee(r)||v.disabled?{
      disabled:v.disabled||r
    }
    :{
      
    },onChange:L,onBlur:Z,ref:ae
  }),[t,r,v.disabled,L,Z,ae,x]);
  return F.useEffect(()=>{
    const M=o._options.shouldUnregister||l,S=V.current;S&&S!==t&&!c&&o.unregister(S),o.register(t,{
      ...k.current.rules,...ee(k.current.disabled)?{
        disabled:k.current.disabled
      }
      :{
        
      }
    });const g=(C,T)=>{
      const W=h(o._fields,C);W&&W._f&&(W._f.mount=T)
    };if(g(t,!0),M){
      const C=z(h(o._options.defaultValues,t,k.current.defaultValue));D(o._defaultValues,t,C),R(h(o._formValues,t))&&D(o._formValues,t,C)
    }
    return!c&&o.register(t),V.current=t,()=>{
      (c?M&&!o._state.action:M)?o.unregister(t):g(t,!1)
    }
  },[t,o,c,l]),
  F.useEffect(()=>{
    o._setDisabledField({
      disabled:r,name:t
    })
  },[r,t,o]),
  F.useMemo(()=>({
    field:A,formState:v,fieldState:U
  }),[A,v,U])
}
const rr=e=>e.render(It(e));
var pt=(e,a,t,r,o)=>a?{
  ...t[e],
  types:{
    ...t[e]&&t[e].types?t[e].types:{
      
    },
    [r]:o||!0
  }
}
:{
  
},
ve=e=>Array.isArray(e)?e:[e],
Ge=()=>{
  let e=[];
  return{
    get observers(){
      return e
    },
    next:a=>{
      for(const t of e)t.next&&t.next(a)
    },
    subscribe:a=>(e.push(a),{
      unsubscribe:()=>{
        e=e.filter(t=>t!==a)
      }
    }),
    unsubscribe:()=>{
      e=[]
    }
  }
};
function gt(e,a){
  const t={
    
  };
  for(const r in e)if(e.hasOwnProperty(r)){
    const o=e[r],
    l=a[r];
    if(o&&N(o)&&l){
      const u=gt(o,l);
      N(u)&&(t[r]=u)
    }
    else e[r]&&(t[r]=l)
  }
  return t
}
var K=e=>N(e)&&!Object.keys(e).length,
Ne=e=>e.type==="file",
se=e=>typeof e=="function",
Ae=e=>{
  if(!Be)return!1;
  const a=e?e.ownerDocument:0;
  return e instanceof(a&&a.defaultView?a.defaultView.HTMLElement:HTMLElement)
},
vt=e=>e.type==="select-multiple",
Ue=e=>e.type==="radio",
Ee=e=>Ae(e)&&e.isConnected;
function B(e,a){
  const t=Array.isArray(a)?a:ke(a)?[a]:Pe(a),
  r=t.length===1?e:(function(u,c){
    const p=c.slice(0,-1).length;let x=0;for(;x<p;)u=R(u)?x++:u[c[x++]];return u
  })(e,t),
  o=t.length-1,
  l=t[o];
  return r&&delete r[l],
  o!==0&&(N(r)&&K(r)||Array.isArray(r)&&(function(u){
    for(const c in u)if(u.hasOwnProperty(c)&&!R(u[c]))return!1;return!0
  })(r))&&B(e,t.slice(0,-1)),
  e
}
function bt(e){
  return Array.isArray(e)||N(e)&&!(a=>{
    for(const t in a)if(se(a[t]))return!0;return!1
  })(e)
}
function Re(e,a={
  
}){
  for(const t in e)bt(e[t])?(a[t]=Array.isArray(e[t])?[]:{
    
  },Re(e[t],a[t])):q(e[t])||(a[t]=!0);
  return a
}
function ye(e,a,t){
  t||(t=Re(a));
  for(const r in e)bt(e[r])?R(a)||Oe(t[r])?t[r]=Re(e[r],Array.isArray(e[r])?[]:{
    
  }):ye(e[r],q(a)?{
    
  }
  :a[r],t[r]):t[r]=!ne(e[r],a[r]);
  return t
}
const Je={
  value:!1,
  isValid:!1
},
Ke={
  value:!0,
  isValid:!0
};
var Vt=e=>{
  if(Array.isArray(e)){
    if(e.length>1){
      const a=e.filter(t=>t&&t.checked&&!t.disabled).map(t=>t.value);
      return{
        value:a,
        isValid:!!a.length
      }
    }
    return e[0].checked&&!e[0].disabled?e[0].attributes&&!R(e[0].attributes.value)?R(e[0].value)||e[0].value===""?Ke:{
      value:e[0].value,
      isValid:!0
    }
    :Ke:Je
  }
  return Je
},
_t=(e,{
  valueAsNumber:a,valueAsDate:t,setValueAs:r
})=>R(e)?e:a?e===""?NaN:e&&+e:t&&te(e)?new Date(e):r?r(e):e;
const Qe={
  isValid:!1,
  value:null
};
var xt=e=>Array.isArray(e)?e.reduce((a,t)=>t&&t.checked&&!t.disabled?{
  isValid:!0,value:t.value
}
:a,Qe):Qe;
function Xe(e){
  const a=e.ref;
  return Ne(a)?a.files:Ue(a)?xt(e.refs).value:vt(a)?[...a.selectedOptions].map(({
    value:t
  })=>t):Ve(a)?Vt(e.refs).value:_t(R(a.value)?e.ref.value:a.value,e)
}
var Fe=e=>e instanceof RegExp,
ge=e=>R(e)?e:Fe(e)?e.source:N(e)?Fe(e.value)?e.value.source:e.value:e,
Ye=e=>({
  isOnSubmit:!e||e===ft,isOnBlur:e===Nt,isOnChange:e===ct,isOnAll:e===_e,isOnTouch:e===Ut
});
const et="AsyncFunction";
var Zt=e=>!!e&&!!e.validate&&!!(se(e.validate)&&e.validate.constructor.name===et||N(e.validate)&&Object.values(e.validate).find(a=>a.constructor.name===et)),
tt=(e,a,t)=>!t&&(a.watchAll||a.watch.has(e)||[...a.watch].some(r=>e.startsWith(r)&&/^\.\w+/.test(e.slice(r.length))));
const be=(e,a,t,r)=>{
  for(const o of t||Object.keys(e)){
    const l=h(e,o);
    if(l){
      const{
        _f:u,
        ...c
      }
      =l;
      if(u){
        if(u.refs&&u.refs[0]&&a(u.refs[0],o)&&!r||u.ref&&a(u.ref,u.name)&&!r)return!0;
        if(be(c,a))break
      }
      else if(N(c)&&be(c,a))break
    }
  }
};
function rt(e,a,t){
  const r=h(e,t);
  if(r||ke(t))return{
    error:r,
    name:t
  };
  const o=t.split(".");
  for(;o.length;){
    const l=o.join("."),
    u=h(a,l),
    c=h(e,l);
    if(u&&!Array.isArray(u)&&t!==l)return{
      name:t
    };
    if(c&&c.type)return{
      name:l,
      error:c
    };
    if(c&&c.root&&c.root.type)return{
      name:`${l
      }.root`,
      error:c.root
    };
    o.pop()
  }
  return{
    name:t
  }
}
var qt=(e,a,t)=>{
  const r=ve(h(e,t));
  return D(r,"root",a[t]),
  D(e,t,r),
  e
};
function st(e,a,t="validate"){
  if(te(e)||Array.isArray(e)&&e.every(te)||ee(e)&&!e)return{
    type:t,
    message:te(e)?e:"",
    ref:a
  }
}
var me=e=>N(e)&&!Fe(e)?e:{
  value:e,
  message:""
},
at=async(e,a,t,r,o,l)=>{
  const{
    ref:u,
    refs:c,
    required:p,
    maxLength:x,
    minLength:v,
    min:k,
    max:V,
    pattern:I,
    validate:U,
    name:L,
    valueAsNumber:Z,
    mount:ae
  }
  =e._f,
  A=h(t,L);
  if(!ae||a.has(L))return{
    
  };
  const M=c?c[0]:u,
  S=_=>{
    o&&M.reportValidity&&(M.setCustomValidity(ee(_)?"":_||""),M.reportValidity())
  },
  g={
    
  },
  C=Ue(u),
  T=Ve(u),
  W=C||T,
  $=(Z||Ne(u))&&R(u.value)&&R(A)||Ae(u)&&u.value===""||A===""||Array.isArray(A)&&!A.length,
  X=pt.bind(null,L,r,g),
  re=(_,E,j,H=Ht,J=Wt)=>{
    const Y=_?E:j;
    g[L]={
      type:_?H:J,
      message:Y,
      ref:u,
      ...X(_?H:J,Y)
    }
  };
  if(l?!Array.isArray(A)||!A.length:p&&(!W&&($||q(A))||ee(A)&&!A||T&&!Vt(c).isValid||C&&!xt(c).isValid)){
    const{
      value:_,
      message:E
    }
    =te(p)?{
      value:!!p,
      message:p
    }
    :me(p);
    if(_&&(g[L]={
      type:qe,message:E,ref:M,...X(qe,E)
    },!r))return S(E),
    g
  }
  if(!($||q(k)&&q(V))){
    let _,
    E;
    const j=me(V),
    H=me(k);
    if(q(A)||isNaN(A)){
      const J=u.valueAsDate||new Date(A),
      Y=pe=>new Date(new Date().toDateString()+" "+pe),
      oe=u.type=="time",
      ie=u.type=="week";
      te(j.value)&&A&&(_=oe?Y(A)>Y(j.value):ie?A>j.value:J>new Date(j.value)),
      te(H.value)&&A&&(E=oe?Y(A)<Y(H.value):ie?A<H.value:J<new Date(H.value))
    }
    else{
      const J=u.valueAsNumber||A&&+A;
      q(j.value)||(_=J>j.value),
      q(H.value)||(E=J<H.value)
    }
    if((_||E)&&(re(!!_,j.message,H.message,zt,Tt),!r))return S(g[L].message),
    g
  }
  if((x||v)&&!$&&(te(A)||l&&Array.isArray(A))){
    const _=me(x),
    E=me(v),
    j=!q(_.value)&&A.length>+_.value,
    H=!q(E.value)&&A.length<+E.value;
    if((j||H)&&(re(j,_.message,E.message),!r))return S(g[L].message),
    g
  }
  if(I&&!$&&te(A)){
    const{
      value:_,
      message:E
    }
    =me(I);
    if(Fe(_)&&!A.match(_)&&(g[L]={
      type:Ze,message:E,ref:u,...X(Ze,E)
    },!r))return S(E),
    g
  }
  if(U){
    if(se(U)){
      const _=st(await U(A,t),M);
      if(_&&(g[L]={
        ..._,...X($t,_.message)
      },!r))return S(_.message),
      g
    }
    else if(N(U)){
      let _={
        
      };
      for(const E in U){
        if(!K(_)&&!r)break;
        const j=st(await U[E](A,t),M,E);
        j&&(_={
          ...j,...X(E,j.message)
        },S(j.message),r&&(g[L]=_))
      }
      if(!K(_)&&(g[L]={
        ref:M,..._
      },!r))return g
    }
  }
  return S(!0),
  g
};
const Gt={
  mode:ft,
  reValidateMode:ct,
  shouldFocusError:!0
};
function Jt(e={
  
}){
  let a,
  t={
    ...Gt,
    ...e
  },
  r={
    submitCount:0,
    isDirty:!1,
    isReady:!1,
    isLoading:se(t.defaultValues),
    isValidating:!1,
    isSubmitted:!1,
    isSubmitting:!1,
    isSubmitSuccessful:!1,
    isValid:!1,
    touchedFields:{
      
    },
    dirtyFields:{
      
    },
    validatingFields:{
      
    },
    errors:t.errors||{
      
    },
    disabled:t.disabled||!1
  },
  o={
    
  },
  l=(N(t.defaultValues)||N(t.values))&&z(t.defaultValues||t.values)||{
    
  },
  u=t.shouldUnregister?{
    
  }
  :z(l),
  c={
    action:!1,
    mount:!1,
    watch:!1
  },
  p={
    mount:new Set,
    disabled:new Set,
    unMount:new Set,
    array:new Set,
    watch:new Set
  },
  x=0;
  const v={
    isDirty:!1,
    dirtyFields:!1,
    validatingFields:!1,
    touchedFields:!1,
    isValidating:!1,
    isValid:!1,
    errors:!1
  };
  let k={
    ...v
  };
  const V={
    array:Ge(),
    state:Ge()
  },
  I=t.criteriaMode===_e,
  U=async s=>{
    if(!t.disabled&&(v.isValid||k.isValid||s)){
      const i=t.resolver?K((await M()).errors):await S(o,!0);
      i!==r.isValid&&V.state.next({
        isValid:i
      })
    }
  },
  L=(s,i)=>{
    !t.disabled&&(v.isValidating||v.validatingFields||k.isValidating||k.validatingFields)&&((s||Array.from(p.mount)).forEach(n=>{
      n&&(i?D(r.validatingFields,n,i):B(r.validatingFields,n))
    }),V.state.next({
      validatingFields:r.validatingFields,isValidating:!K(r.validatingFields)
    }))
  },
  Z=(s,i,n,m)=>{
    const f=h(o,s);
    if(f){
      const d=h(u,s,R(n)?h(l,s):n);
      R(d)||m&&m.defaultChecked||i?D(u,s,i?d:Xe(f._f)):T(s,d),
      c.mount&&U()
    }
  },
  ae=(s,i,n,m,f)=>{
    let d=!1,
    y=!1;
    const b={
      name:s
    };
    if(!t.disabled){
      if(!n||m){
        (v.isDirty||k.isDirty)&&(y=r.isDirty,r.isDirty=b.isDirty=g(),d=y!==b.isDirty);
        const w=ne(h(l,s),i);
        y=!!h(r.dirtyFields,s),
        w?B(r.dirtyFields,s):D(r.dirtyFields,s,!0),
        b.dirtyFields=r.dirtyFields,
        d=d||(v.dirtyFields||k.dirtyFields)&&y!==!w
      }
      if(n){
        const w=h(r.touchedFields,s);
        w||(D(r.touchedFields,s,n),b.touchedFields=r.touchedFields,d=d||(v.touchedFields||k.touchedFields)&&w!==n)
      }
      d&&f&&V.state.next(b)
    }
    return d?b:{
      
    }
  },
  A=(s,i,n,m)=>{
    const f=h(r.errors,s),
    d=(v.isValid||k.isValid)&&ee(i)&&r.isValid!==i;
    var y;
    if(t.delayError&&n?(y=()=>((b,w)=>{
      D(r.errors,b,w),V.state.next({
        errors:r.errors
      })
    })(s,n),a=b=>{
      clearTimeout(x),x=setTimeout(y,b)
    },a(t.delayError)):(clearTimeout(x),a=null,n?D(r.errors,s,n):B(r.errors,s)),(n?!ne(f,n):f)||!K(m)||d){
      const b={
        ...m,
        ...d&&ee(i)?{
          isValid:i
        }
        :{
          
        },
        errors:r.errors,
        name:s
      };
      r={
        ...r,
        ...b
      },
      V.state.next(b)
    }
  },
  M=async s=>{
    L(s,!0);
    const i=await t.resolver(u,t.context,((n,m,f,d)=>{
      const y={
        
      };for(const b of n){
        const w=h(m,b);w&&D(y,b,w._f)
      }
      return{
        criteriaMode:f,names:[...n],fields:y,shouldUseNativeValidation:d
      }
    })(s||p.mount,o,t.criteriaMode,t.shouldUseNativeValidation));
    return L(s),
    i
  },
  S=async(s,i,n={
    valid:!0
  })=>{
    for(const m in s){
      const f=s[m];
      if(f){
        const{
          _f:d,
          ...y
        }
        =f;
        if(d){
          const b=p.array.has(d.name),
          w=f._f&&Zt(f._f);
          w&&v.validatingFields&&L([d.name],!0);
          const O=await at(f,p.disabled,u,I,t.shouldUseNativeValidation&&!i,b);
          if(w&&v.validatingFields&&L([d.name]),O[d.name]&&(n.valid=!1,i))break;
          !i&&(h(O,d.name)?b?qt(r.errors,O,d.name):D(r.errors,d.name,O[d.name]):B(r.errors,d.name))
        }
        !K(y)&&await S(y,i,n)
      }
    }
    return n.valid
  },
  g=(s,i)=>!t.disabled&&(s&&i&&D(u,s,i),!ne(E(),l)),
  C=(s,i,n)=>yt(s,p,{
    ...c.mount?u:R(i)?l:te(s)?{
      [s]:i
    }
    :i
  },n,i),
  T=(s,i,n={
    
  })=>{
    const m=h(o,s);
    let f=i;
    if(m){
      const d=m._f;
      d&&(!d.disabled&&D(u,s,_t(i,d)),f=Ae(d.ref)&&q(i)?"":i,vt(d.ref)?[...d.ref.options].forEach(y=>y.selected=f.includes(y.value)):d.refs?Ve(d.ref)?d.refs.forEach(y=>{
        y.defaultChecked&&y.disabled||(Array.isArray(f)?y.checked=!!f.find(b=>b===y.value):y.checked=f===y.value||!!f)
      }):d.refs.forEach(y=>y.checked=y.value===f):Ne(d.ref)?d.ref.value="":(d.ref.value=f,d.ref.type||V.state.next({
        name:s,values:z(u)
      })))
    }
    (n.shouldDirty||n.shouldTouch)&&ae(s,f,n.shouldTouch,n.shouldDirty,!0),
    n.shouldValidate&&_(s)
  },
  W=(s,i,n)=>{
    for(const m in i){
      if(!i.hasOwnProperty(m))return;
      const f=i[m],
      d=s+"."+m,
      y=h(o,d);
      (p.array.has(s)||N(f)||y&&!y._f)&&!de(f)?W(d,f,n):T(d,f,n)
    }
  },
  $=(s,i,n={
    
  })=>{
    const m=h(o,s),
    f=p.array.has(s),
    d=z(i);
    D(u,s,d),
    f?(V.array.next({
      name:s,values:z(u)
    }),(v.isDirty||v.dirtyFields||k.isDirty||k.dirtyFields)&&n.shouldDirty&&V.state.next({
      name:s,dirtyFields:ye(l,u),isDirty:g(s,d)
    })):!m||m._f||q(d)?T(s,d,n):W(s,d,n),
    tt(s,p)&&V.state.next({
      ...r,name:s
    }),
    V.state.next({
      name:c.mount?s:void 0,values:z(u)
    })
  },
  X=async s=>{
    c.mount=!0;
    const i=s.target;
    let n=i.name,
    m=!0;
    const f=h(o,n),
    d=O=>{
      m=Number.isNaN(O)||de(O)&&isNaN(O.getTime())||ne(O,h(u,n,O))
    },
    y=Ye(t.mode),
    b=Ye(t.reValidateMode);
    if(f){
      let O,
      le;
      const ce=i.type?Xe(f._f):lt(s),
      ue=s.type===dt||s.type===Bt,
      Ft=!((w=f._f).mount&&(w.required||w.min||w.max||w.maxLength||w.minLength||w.pattern||w.validate)||t.resolver||h(r.errors,n)||f._f.deps)||((fe,De,he,$e,xe)=>!xe.isOnAll&&(!he&&xe.isOnTouch?!(De||fe):(he?$e.isOnBlur:xe.isOnBlur)?!fe:!(he?$e.isOnChange:xe.isOnChange)||fe))(ue,h(r.touchedFields,n),r.isSubmitted,b,y),
      Se=tt(n,p,ue);
      D(u,n,ce),
      ue?i&&i.readOnly||(f._f.onBlur&&f._f.onBlur(s),a&&a(0)):f._f.onChange&&f._f.onChange(s);
      const Me=ae(n,ce,ue),
      kt=!K(Me)||Se;
      if(!ue&&V.state.next({
        name:n,type:s.type,values:z(u)
      }),Ft)return(v.isValid||k.isValid)&&(t.mode==="onBlur"?ue&&U():ue||U()),
      kt&&V.state.next({
        name:n,...Se?{
          
        }
        :Me
      });
      if(!ue&&Se&&V.state.next({
        ...r
      }),t.resolver){
        const{
          errors:fe
        }
        =await M([n]);
        if(d(ce),m){
          const De=rt(r.errors,o,n),
          he=rt(fe,o,De.name||n);
          O=he.error,
          n=he.name,
          le=K(fe)
        }
      }
      else L([n],!0),
      O=(await at(f,p.disabled,u,I,t.shouldUseNativeValidation))[n],
      L([n]),
      d(ce),
      m&&(O?le=!1:(v.isValid||k.isValid)&&(le=await S(o,!0)));
      m&&(f._f.deps&&(!Array.isArray(f._f.deps)||f._f.deps.length>0)&&_(f._f.deps),A(n,le,O,Me))
    }
    var w
  },
  re=(s,i)=>{
    if(h(r.errors,i)&&s.focus)return s.focus(),
    1
  },
  _=async(s,i={
    
  })=>{
    let n,
    m;
    const f=ve(s);
    if(t.resolver){
      const d=await(async y=>{
        const{
          errors:b
        }
        =await M(y);if(y)for(const w of y){
          const O=h(b,w);O?D(r.errors,w,O):B(r.errors,w)
        }
        else r.errors=b;return b
      })(R(s)?s:f);
      n=K(d),
      m=s?!f.some(y=>h(d,y)):n
    }
    else s?(m=(await Promise.all(f.map(async d=>{
      const y=h(o,d);return await S(y&&y._f?{
        [d]:y
      }
      :y)
    }))).every(Boolean),(m||r.isValid)&&U()):m=n=await S(o);
    return V.state.next({
      ...!te(s)||(v.isValid||k.isValid)&&n!==r.isValid?{
        
      }
      :{
        name:s
      },...t.resolver||!s?{
        isValid:n
      }
      :{
        
      },errors:r.errors
    }),
    i.shouldFocus&&!m&&be(o,re,s?f:p.mount),
    m
  },
  E=(s,i)=>{
    let n={
      ...c.mount?u:l
    };
    return i&&(n=gt(i.dirtyFields?r.dirtyFields:r.touchedFields,n)),
    R(s)?n:te(s)?h(n,s):s.map(m=>h(n,m))
  },
  j=(s,i)=>({
    invalid:!!h((i||r).errors,s),isDirty:!!h((i||r).dirtyFields,s),error:h((i||r).errors,s),isValidating:!!h(r.validatingFields,s),isTouched:!!h((i||r).touchedFields,s)
  }),
  H=(s,i,n)=>{
    const m=(h(o,s,{
      _f:{
        
      }
    })._f||{
      
    }).ref,
    f=h(r.errors,s)||{
      
    },
    {
      ref:d,
      message:y,
      type:b,
      ...w
    }
    =f;
    D(r.errors,s,{
      ...w,...i,ref:m
    }),
    V.state.next({
      name:s,errors:r.errors,isValid:!1
    }),
    n&&n.shouldFocus&&m&&m.focus&&m.focus()
  },
  J=s=>V.state.subscribe({
    next:i=>{
      var n,m,f;n=s.name,m=i.name,f=s.exact,n&&m&&n!==m&&!ve(n).some(d=>d&&(f?d===m:d.startsWith(m)||m.startsWith(d)))||!((d,y,b,w)=>{
        b(d);const{
          name:O,...le
        }
        =d;return K(le)||Object.keys(le).length>=Object.keys(y).length||Object.keys(le).find(ce=>y[ce]===(!w||_e))
      })(i,s.formState||v,At,s.reRenderRoot)||s.callback({
        values:{
          ...u
        },...r,...i,defaultValues:l
      })
    }
  }).unsubscribe,
  Y=(s,i={
    
  })=>{
    for(const n of s?ve(s):p.mount)p.mount.delete(n),
    p.array.delete(n),
    i.keepValue||(B(o,n),B(u,n)),
    !i.keepError&&B(r.errors,n),
    !i.keepDirty&&B(r.dirtyFields,n),
    !i.keepTouched&&B(r.touchedFields,n),
    !i.keepIsValidating&&B(r.validatingFields,n),
    !t.shouldUnregister&&!i.keepDefaultValue&&B(l,n);
    V.state.next({
      values:z(u)
    }),
    V.state.next({
      ...r,...i.keepDirty?{
        isDirty:g()
      }
      :{
        
      }
    }),
    !i.keepIsValid&&U()
  },
  oe=({
    disabled:s,name:i
  })=>{
    (ee(s)&&c.mount||s||p.disabled.has(i))&&(s?p.disabled.add(i):p.disabled.delete(i))
  },
  ie=(s,i={
    
  })=>{
    let n=h(o,s);
    const m=ee(i.disabled)||ee(t.disabled);
    return D(o,s,{
      ...n||{
        
      },_f:{
        ...n&&n._f?n._f:{
          ref:{
            name:s
          }
        },name:s,mount:!0,...i
      }
    }),
    p.mount.add(s),
    n?oe({
      disabled:ee(i.disabled)?i.disabled:t.disabled,name:s
    }):Z(s,!0,i.value),
    {
      ...m?{
        disabled:i.disabled||t.disabled
      }
      :{
        
      },
      ...t.progressive?{
        required:!!i.required,
        min:ge(i.min),
        max:ge(i.max),
        minLength:ge(i.minLength),
        maxLength:ge(i.maxLength),
        pattern:ge(i.pattern)
      }
      :{
        
      },
      name:s,
      onChange:X,
      onBlur:X,
      ref:f=>{
        if(f){
          ie(s,i),
          n=h(o,s);
          const d=R(f.value)&&f.querySelectorAll&&f.querySelectorAll("input,select,textarea")[0]||f,
          y=(w=>Ue(w)||Ve(w))(d),
          b=n._f.refs||[];
          if(y?b.find(w=>w===d):d===n._f.ref)return;
          D(o,s,{
            _f:{
              ...n._f,...y?{
                refs:[...b.filter(Ee),d,...Array.isArray(h(l,s))?[{
                  
                }]:[]],ref:{
                  type:d.type,name:s
                }
              }
              :{
                ref:d
              }
            }
          }),
          Z(s,!1,void 0,d)
        }
        else n=h(o,s,{
          
        }),
        n._f&&(n._f.mount=!1),
        (t.shouldUnregister||i.shouldUnregister)&&(!ut(p.array,s)||!c.action)&&p.unMount.add(s)
      }
    }
  },
  pe=()=>t.shouldFocusError&&be(o,re,p.mount),
  ze=(s,i)=>async n=>{
    let m;
    n&&(n.preventDefault&&n.preventDefault(),n.persist&&n.persist());
    let f=z(u);
    if(V.state.next({
      isSubmitting:!0
    }),t.resolver){
      const{
        errors:d,
        values:y
      }
      =await M();
      r.errors=d,
      f=z(y)
    }
    else await S(o);
    if(p.disabled.size)for(const d of p.disabled)B(f,d);
    if(B(r.errors,"root"),K(r.errors)){
      V.state.next({
        errors:{
          
        }
      });
      try{
        await s(f,n)
      }
      catch(d){
        m=d
      }
    }
    else i&&await i({
      ...r.errors
    },n),
    pe(),
    setTimeout(pe);
    if(V.state.next({
      isSubmitted:!0,isSubmitting:!1,isSubmitSuccessful:K(r.errors)&&!m,submitCount:r.submitCount+1,errors:r.errors
    }),m)throw m
  },
  Te=(s,i={
    
  })=>{
    const n=s?z(s):l,
    m=z(n),
    f=K(s),
    d=f?l:m;
    if(i.keepDefaultValues||(l=n),!i.keepValues){
      if(i.keepDirtyValues){
        const y=new Set([...p.mount,...Object.keys(ye(l,u))]);
        for(const b of Array.from(y))h(r.dirtyFields,b)?D(d,b,h(u,b)):$(b,h(d,b))
      }
      else{
        if(Be&&R(s))for(const y of p.mount){
          const b=h(o,y);
          if(b&&b._f){
            const w=Array.isArray(b._f.refs)?b._f.refs[0]:b._f.ref;
            if(Ae(w)){
              const O=w.closest("form");
              if(O){
                O.reset();
                break
              }
            }
          }
        }
        if(i.keepFieldsRef)for(const y of p.mount)$(y,h(d,y));
        else o={
          
        }
      }
      u=t.shouldUnregister?i.keepDefaultValues?z(l):{
        
      }
      :z(d),
      V.array.next({
        values:{
          ...d
        }
      }),
      V.state.next({
        values:{
          ...d
        }
      })
    }
    p={
      mount:i.keepDirtyValues?p.mount:new Set,
      unMount:new Set,
      array:new Set,
      disabled:new Set,
      watch:new Set,
      watchAll:!1,
      focus:""
    },
    c.mount=!v.isValid||!!i.keepIsValid||!!i.keepDirtyValues,
    c.watch=!!t.shouldUnregister,
    V.state.next({
      submitCount:i.keepSubmitCount?r.submitCount:0,isDirty:!f&&(i.keepDirty?r.isDirty:!(!i.keepDefaultValues||ne(s,l))),isSubmitted:!!i.keepIsSubmitted&&r.isSubmitted,dirtyFields:f?{
        
      }
      :i.keepDirtyValues?i.keepDefaultValues&&u?ye(l,u):r.dirtyFields:i.keepDefaultValues&&s?ye(l,s):i.keepDirty?r.dirtyFields:{
        
      },touchedFields:i.keepTouched?r.touchedFields:{
        
      },errors:i.keepErrors?r.errors:{
        
      },isSubmitSuccessful:!!i.keepIsSubmitSuccessful&&r.isSubmitSuccessful,isSubmitting:!1,defaultValues:l
    })
  },
  He=(s,i)=>Te(se(s)?s(u):s,i),
  At=s=>{
    r={
      ...r,
      ...s
    }
  },
  We={
    control:{
      register:ie,
      unregister:Y,
      getFieldState:j,
      handleSubmit:ze,
      setError:H,
      _subscribe:J,
      _runSchema:M,
      _focusError:pe,
      _getWatch:C,
      _getDirty:g,
      _setValid:U,
      _setFieldArray:(s,i=[],n,m,f=!0,d=!0)=>{
        if(m&&n&&!t.disabled){
          if(c.action=!0,d&&Array.isArray(h(o,s))){
            const y=n(h(o,s),m.argA,m.argB);
            f&&D(o,s,y)
          }
          if(d&&Array.isArray(h(r.errors,s))){
            const y=n(h(r.errors,s),m.argA,m.argB);
            f&&D(r.errors,s,y),
            ((b,w)=>{
              !Le(h(b,w)).length&&B(b,w)
            })(r.errors,s)
          }
          if((v.touchedFields||k.touchedFields)&&d&&Array.isArray(h(r.touchedFields,s))){
            const y=n(h(r.touchedFields,s),m.argA,m.argB);
            f&&D(r.touchedFields,s,y)
          }
          (v.dirtyFields||k.dirtyFields)&&(r.dirtyFields=ye(l,u)),
          V.state.next({
            name:s,isDirty:g(s,i),dirtyFields:r.dirtyFields,errors:r.errors,isValid:r.isValid
          })
        }
        else D(u,s,i)
      },
      _setDisabledField:oe,
      _setErrors:s=>{
        r.errors=s,
        V.state.next({
          errors:r.errors,isValid:!1
        })
      },
      _getFieldArray:s=>Le(h(c.mount?u:l,s,t.shouldUnregister?h(l,s,[]):[])),
      _reset:Te,
      _resetDefaultValues:()=>se(t.defaultValues)&&t.defaultValues().then(s=>{
        He(s,t.resetOptions),V.state.next({
          isLoading:!1
        })
      }),
      _removeUnmounted:()=>{
        for(const s of p.unMount){
          const i=h(o,s);
          i&&(i._f.refs?i._f.refs.every(n=>!Ee(n)):!Ee(i._f.ref))&&Y(s)
        }
        p.unMount=new Set
      },
      _disableForm:s=>{
        ee(s)&&(V.state.next({
          disabled:s
        }),be(o,(i,n)=>{
          const m=h(o,n);m&&(i.disabled=m._f.disabled||s,Array.isArray(m._f.refs)&&m._f.refs.forEach(f=>{
            f.disabled=m._f.disabled||s
          }))
        },0,!1))
      },
      _subjects:V,
      _proxyFormState:v,
      get _fields(){
        return o
      },
      get _formValues(){
        return u
      },
      get _state(){
        return c
      },
      set _state(s){
        c=s
      },
      get _defaultValues(){
        return l
      },
      get _names(){
        return p
      },
      set _names(s){
        p=s
      },
      get _formState(){
        return r
      },
      get _options(){
        return t
      },
      set _options(s){
        t={
          ...t,
          ...s
        }
      }
    },
    subscribe:s=>(c.mount=!0,k={
      ...k,...s.formState
    },J({
      ...s,formState:k
    })),
    trigger:_,
    register:ie,
    handleSubmit:ze,
    watch:(s,i)=>se(s)?V.state.subscribe({
      next:n=>"values"in n&&s(C(void 0,i),n)
    }):C(s,i,!0),
    setValue:$,
    getValues:E,
    reset:He,
    resetField:(s,i={
      
    })=>{
      h(o,s)&&(R(i.defaultValue)?$(s,z(h(l,s))):($(s,i.defaultValue),D(l,s,z(i.defaultValue))),i.keepTouched||B(r.touchedFields,s),i.keepDirty||(B(r.dirtyFields,s),r.isDirty=i.defaultValue?g(s,z(h(l,s))):g()),i.keepError||(B(r.errors,s),v.isValid&&U()),V.state.next({
        ...r
      }))
    },
    clearErrors:s=>{
      s&&ve(s).forEach(i=>B(r.errors,i)),
      V.state.next({
        errors:s?r.errors:{
          
        }
      })
    },
    unregister:Y,
    setError:H,
    setFocus:(s,i={
      
    })=>{
      const n=h(o,s),
      m=n&&n._f;
      if(m){
        const f=m.refs?m.refs[0]:m.ref;
        f.focus&&(f.focus(),i.shouldSelect&&se(f.select)&&f.select())
      }
    },
    getFieldState:j
  };
  return{
    ...We,
    formControl:We
  }
}
function sr(e={
  
}){
  const a=F.useRef(void 0),
  t=F.useRef(void 0),
  [r,o]=F.useState({
    isDirty:!1,isValidating:!1,isLoading:se(e.defaultValues),isSubmitted:!1,isSubmitting:!1,isSubmitSuccessful:!1,isValid:!1,submitCount:0,dirtyFields:{
      
    },touchedFields:{
      
    },validatingFields:{
      
    },errors:e.errors||{
      
    },disabled:e.disabled||!1,isReady:!1,defaultValues:se(e.defaultValues)?void 0:e.defaultValues
  });
  if(!a.current)if(e.formControl)a.current={
    ...e.formControl,
    formState:r
  },
  e.defaultValues&&!se(e.defaultValues)&&e.formControl.reset(e.defaultValues,e.resetOptions);
  else{
    const{
      formControl:u,
      ...c
    }
    =Jt(e);
    a.current={
      ...c,
      formState:r
    }
  }
  const l=a.current.control;
  return l._options=e,
  je(()=>{
    const u=l._subscribe({
      formState:l._proxyFormState,callback:()=>o({
        ...l._formState
      }),reRenderRoot:!0
    });return o(c=>({
      ...c,isReady:!0
    })),l._formState.isReady=!0,u
  },[l]),
  F.useEffect(()=>l._disableForm(e.disabled),[l,e.disabled]),
  F.useEffect(()=>{
    e.mode&&(l._options.mode=e.mode),e.reValidateMode&&(l._options.reValidateMode=e.reValidateMode)
  },[l,e.mode,e.reValidateMode]),
  F.useEffect(()=>{
    e.errors&&(l._setErrors(e.errors),l._focusError())
  },[l,e.errors]),
  F.useEffect(()=>{
    e.shouldUnregister&&l._subjects.state.next({
      values:l._getWatch()
    })
  },[l,e.shouldUnregister]),
  F.useEffect(()=>{
    if(l._proxyFormState.isDirty){
      const u=l._getDirty();u!==r.isDirty&&l._subjects.state.next({
        isDirty:u
      })
    }
  },[l,r.isDirty]),
  F.useEffect(()=>{
    e.values&&!ne(e.values,t.current)?(l._reset(e.values,{
      keepFieldsRef:!0,...l._options.resetOptions
    }),t.current=e.values,o(u=>({
      ...u
    }))):l._resetDefaultValues()
  },[l,e.values]),
  F.useEffect(()=>{
    l._state.mount||(l._setValid(),l._state.mount=!0),l._state.watch&&(l._state.watch=!1,l._subjects.state.next({
      ...l._formState
    })),l._removeUnmounted()
  }),
  a.current.formState=mt(r,l),
  a.current
}
const it=(e,a,t)=>{
  if(e&&"reportValidity"in e){
    const r=h(t,a);
    e.setCustomValidity(r&&r.message||""),
    e.reportValidity()
  }
},
wt=(e,a)=>{
  for(const t in a.fields){
    const r=a.fields[t];
    r&&r.ref&&"reportValidity"in r.ref?it(r.ref,t,e):r.refs&&r.refs.forEach(o=>it(o,t,e))
  }
},
Kt=(e,a)=>{
  a.shouldUseNativeValidation&&wt(e,a);
  const t={
    
  };
  for(const r in e){
    const o=h(a.fields,r),
    l=Object.assign(e[r]||{
      
    },{
      ref:o&&o.ref
    });
    if(Qt(a.names||Object.keys(e),r)){
      const u=Object.assign({
        
      },h(t,r));
      D(u,"root",l),
      D(t,r,u)
    }
    else D(t,r,l)
  }
  return t
},
Qt=(e,a)=>e.some(t=>t.startsWith(a+"."));
var Xt=function(e,a){
  for(var t={
    
  };e.length;){
    var r=e[0],
    o=r.code,
    l=r.message,
    u=r.path.join(".");
    if(!t[u])if("unionErrors"in r){
      var c=r.unionErrors[0].errors[0];
      t[u]={
        message:c.message,
        type:c.code
      }
    }
    else t[u]={
      message:l,
      type:o
    };
    if("unionErrors"in r&&r.unionErrors.forEach(function(v){
      return v.errors.forEach(function(k){
        return e.push(k)
      })
    }),a){
      var p=t[u].types,
      x=p&&p[r.code];
      t[u]=pt(u,a,t,o,x?[].concat(x,r.message):r.message)
    }
    e.shift()
  }
  return t
},
ar=function(e,a,t){
  return t===void 0&&(t={
    
  }),
  function(r,o,l){
    try{
      return Promise.resolve((function(u,c){
        try{
          var p=Promise.resolve(e[t.mode==="sync"?"parse":"parseAsync"](r,a)).then(function(x){
            return l.shouldUseNativeValidation&&wt({
              
            },l),{
              errors:{
                
              },values:t.raw?r:x
            }
          })
        }
        catch(x){
          return c(x)
        }
        return p&&p.then?p.then(void 0,c):p
      })(0,function(u){
        if((function(c){
          return Array.isArray(c?.errors)
        })(u))return{
          values:{
            
          },errors:Kt(Xt(u.errors,!l.shouldUseNativeValidation&&l.criteriaMode==="all"),l)
        };throw u
      }))
    }
    catch(u){
      return Promise.reject(u)
    }
  }
};
function ir(e){
  return G({
    attr:{
      viewBox:"0 0 448 512"
    },child:[{
      tag:"path",attr:{
        d:"M446.7 98.6l-67.6 318.8c-5.1 22.5-18.4 28.1-37.3 17.5l-103-75.9-49.7 47.8c-5.5 5.5-10.1 10.1-20.7 10.1l7.4-104.9 190.9-172.5c8.3-7.4-1.8-11.5-12.9-4.1L117.8 284 16.2 252.2c-22.1-6.9-22.5-22.1 4.6-32.7L418.2 66.4c18.4-6.9 34.5 4.1 28.5 32.2z"
      },child:[]
    }]
  })(e)
}
function nr(e){
  return G({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
      },child:[]
    }]
  })(e)
}
function or(e){
  return G({
    attr:{
      viewBox:"0 0 192 512"
    },child:[{
      tag:"path",attr:{
        d:"M176 432c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80zM25.26 25.199l13.6 272C39.499 309.972 50.041 320 62.83 320h66.34c12.789 0 23.331-10.028 23.97-22.801l13.6-272C167.425 11.49 156.496 0 142.77 0H49.23C35.504 0 24.575 11.49 25.26 25.199z"
      },child:[]
    }]
  })(e)
}
function lr(e){
  return G({
    attr:{
      viewBox:"0 0 352 512"
    },child:[{
      tag:"path",attr:{
        d:"M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"
      },child:[]
    }]
  })(e)
}
function ur(e){
  return G({
    attr:{
      role:"img",viewBox:"0 0 24 24"
    },child:[{
      tag:"path",attr:{
        d:"M14.096 3.076l1.634 2.292L24 3.076M5.503 20.924l4.474-4.374-2.692-2.89m6.133-10.584L11.027 5.23l4.022.15M4.124 3.077l.857 1.76 4.734.294m-3.058 7.072l3.497-6.522L0 5.13m7.064 7.485l3.303 3.548 3.643-3.57 1.13-6.652-4.439-.228Z"
      },child:[]
    }]
  })(e)
}
function dr(e){
  return G({
    attr:{
      version:"1.2",baseProfile:"tiny",viewBox:"0 0 24 24"
    },child:[{
      tag:"path",attr:{
        d:"M21.171 15.398l-5.912-9.854c-.776-1.293-1.963-2.033-3.259-2.033s-2.483.74-3.259 2.031l-5.912 9.856c-.786 1.309-.872 2.705-.235 3.83.636 1.126 1.878 1.772 3.406 1.772h12c1.528 0 2.77-.646 3.406-1.771.637-1.125.551-2.521-.235-3.831zm-9.171 2.151c-.854 0-1.55-.695-1.55-1.549 0-.855.695-1.551 1.55-1.551s1.55.696 1.55 1.551c0 .854-.696 1.549-1.55 1.549zm1.633-7.424c-.011.031-1.401 3.468-1.401 3.468-.038.094-.13.156-.231.156s-.193-.062-.231-.156l-1.391-3.438c-.09-.233-.129-.443-.129-.655 0-.965.785-1.75 1.75-1.75s1.75.785 1.75 1.75c0 .212-.039.422-.117.625z"
      },child:[]
    }]
  })(e)
}
function cr(e){
  return G({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M16 2v4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M8 2v4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M3 10h5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M17.5 17.5 16 16.3V14"
      },child:[]
    },{
      tag:"circle",attr:{
        cx:"16",cy:"16",r:"6"
      },child:[]
    }]
  })(e)
}
function fr(e){
  return G({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M8 2v4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M16 2v4"
      },child:[]
    },{
      tag:"rect",attr:{
        width:"18",height:"18",x:"3",y:"4",rx:"2"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M3 10h18"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M8 14h.01"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 14h.01"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M16 14h.01"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M8 18h.01"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 18h.01"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M16 18h.01"
      },child:[]
    }]
  })(e)
}
function hr(e){
  return G({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"m12 9 6 6"
      },child:[]
    },{
      tag:"path",attr:{
        d:"m18 9-6 6"
      },child:[]
    }]
  })(e)
}
function mr(e){
  return G({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"m12 14 4-4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M3.34 19a10 10 0 1 1 17.32 0"
      },child:[]
    }]
  })(e)
}
function yr(e){
  return G({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M9 18V5l12-2v13"
      },child:[]
    },{
      tag:"circle",attr:{
        cx:"6",cy:"18",r:"3"
      },child:[]
    },{
      tag:"circle",attr:{
        cx:"18",cy:"16",r:"3"
      },child:[]
    }]
  })(e)
}
function pr(e){
  return G({
    attr:{
      viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true"
    },child:[{
      tag:"path",attr:{
        fillRule:"evenodd",d:"M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"
      },child:[]
    }]
  })(e)
}
function gr(e){
  return G({
    attr:{
      viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true"
    },child:[{
      tag:"path",attr:{
        d:"M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"
      },child:[]
    },{
      tag:"path",attr:{
        fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z",clipRule:"evenodd"
      },child:[]
    }]
  })(e)
}
function vr(e){
  return G({
    attr:{
      viewBox:"0 0 256 256",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M124,216a12,12,0,0,1-12,12H48a12,12,0,0,1-12-12V40A12,12,0,0,1,48,28h64a12,12,0,0,1,0,24H60V204h52A12,12,0,0,1,124,216Zm108.49-96.49-40-40a12,12,0,0,0-17,17L195,116H112a12,12,0,0,0,0,24h83l-19.52,19.51a12,12,0,0,0,17,17l40-40A12,12,0,0,0,232.49,119.51Z"
      },child:[]
    }]
  })(e)
}
function br(e){
  return G({
    attr:{
      viewBox:"0 0 256 256",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M239.73,208H224V96a16,16,0,0,0-16-16H164a4,4,0,0,0-4,4V208H144V32.41a16.43,16.43,0,0,0-6.16-13,16,16,0,0,0-18.72-.69L39.12,72A16,16,0,0,0,32,85.34V208H16.27A8.18,8.18,0,0,0,8,215.47,8,8,0,0,0,16,224H240a8,8,0,0,0,8-8.53A8.18,8.18,0,0,0,239.73,208ZM76,184a8,8,0,0,1-8.53,8A8.18,8.18,0,0,1,60,183.72V168.27A8.19,8.19,0,0,1,67.47,160,8,8,0,0,1,76,168Zm0-56a8,8,0,0,1-8.53,8A8.19,8.19,0,0,1,60,127.72V112.27A8.19,8.19,0,0,1,67.47,104,8,8,0,0,1,76,112Zm40,56a8,8,0,0,1-8.53,8,8.18,8.18,0,0,1-7.47-8.26V168.27a8.19,8.19,0,0,1,7.47-8.26,8,8,0,0,1,8.53,8Zm0-56a8,8,0,0,1-8.53,8,8.19,8.19,0,0,1-7.47-8.26V112.27a8.19,8.19,0,0,1,7.47-8.26,8,8,0,0,1,8.53,8Z"
      },child:[]
    }]
  })(e)
}
const Vr=({
  rating:e,className:a
})=>{
  const t=Math.min(100,Math.max(0,e/5*100)),
  r=F.useId?F.useId():Math.random().toString(36).slice(2,9);
  return Q.jsxs("svg",{
    viewBox:"0 0 576 512",xmlns:"http://www.w3.org/2000/svg",className:`${a||""
    }`,children:[Q.jsx("defs",{
      children:Q.jsxs("linearGradient",{
        id:r,x1:"0%",x2:"100%",y1:"0%",y2:"0%",children:[Q.jsx("stop",{
          offset:"0%","stop-color":"#e60278"
        }),Q.jsx("stop",{
          offset:`${t
          }%`,"stop-color":"#e60278"
        }),Q.jsx("stop",{
          offset:`${t
          }%`,"stop-color":"#bcc5d3"
        }),Q.jsx("stop",{
          offset:"100%","stop-color":"#bcc5d3"
        })]
      })
    }),Q.jsx("path",{
      fill:`url(#${r
      })`,d:`M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 \r
        51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 \r
        113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 \r
        128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 \r
        542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 \r
        150.3 316.9 18z`
    })]
  })
};
export{
  tr as A,
  rr as C,
  lr as F,
  pr as H,
  cr as L,
  br as P,
  ur as S,
  dr as T,
  Vr as a,
  nr as b,
  hr as c,
  or as d,
  gr as e,
  mr as f,
  yr as g,
  fr as h,
  vr as i,
  ir as j,
  ar as t,
  sr as u
};
