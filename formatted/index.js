import{
  cM as kf,
  ay as vp,
  R as Tn,
  r as nt
}
from"./GeneralFunctions.js";
var Hd,
Wd,
$d={
  exports:{
    
  }
},
qr={
  
},
Kd,
Qd,
Yd,
Xd,
Zd,
Ut=(Wd||(Wd=1,$d.exports=(function(){
  if(Hd)return qr;Hd=1;var n=kf(),i=Symbol.for("react.element"),o=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,c=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={
    key:!0,ref:!0,__self:!0,__source:!0
  };function h(f,m,g){
    var v,w={
      
    },x=null,E=null;for(v in g!==void 0&&(x=""+g),m.key!==void 0&&(x=""+m.key),m.ref!==void 0&&(E=m.ref),m)l.call(m,v)&&!d.hasOwnProperty(v)&&(w[v]=m[v]);if(f&&f.defaultProps)for(v in m=f.defaultProps)w[v]===void 0&&(w[v]=m[v]);return{
      $$typeof:i,type:f,key:x,ref:E,props:w,_owner:c.current
    }
  }
  return qr.Fragment=o,qr.jsx=h,qr.jsxs=h,qr
})()),$d.exports),
wa={
  
},
Bs={
  exports:{
    
  }
},
Qt={
  
},
qd={
  exports:{
    
  }
},
Gd={
  
};
function yp(){
  return Qd||(Qd=1,qd.exports=(Kd||(Kd=1,(function(n){
    function i(_,G){
      var it=_.length;_.push(G);t:for(;0<it;){
        var ft=it-1>>>1,Ct=_[ft];if(!(0<c(Ct,G)))break t;_[ft]=G,_[it]=Ct,it=ft
      }
    }
    function o(_){
      return _.length===0?null:_[0]
    }
    function l(_){
      if(_.length===0)return null;var G=_[0],it=_.pop();if(it!==G){
        _[0]=it;t:for(var ft=0,Ct=_.length,je=Ct>>>1;ft<je;){
          var Le=2*(ft+1)-1,re=_[Le],ye=Le+1,Me=_[ye];if(0>c(re,it))ye<Ct&&0>c(Me,re)?(_[ft]=Me,_[ye]=it,ft=ye):(_[ft]=re,_[Le]=it,ft=Le);else{
            if(!(ye<Ct&&0>c(Me,it)))break t;_[ft]=Me,_[ye]=it,ft=ye
          }
        }
      }
      return G
    }
    function c(_,G){
      var it=_.sortIndex-G.sortIndex;return it!==0?it:_.id-G.id
    }
    if(typeof performance=="object"&&typeof performance.now=="function"){
      var d=performance;n.unstable_now=function(){
        return d.now()
      }
    }
    else{
      var h=Date,f=h.now();n.unstable_now=function(){
        return h.now()-f
      }
    }
    var m=[],g=[],v=1,w=null,x=3,E=!1,P=!1,M=!1,F=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,j=typeof setImmediate<"u"?setImmediate:null;function B(_){
      for(var G=o(g);G!==null;){
        if(G.callback===null)l(g);else{
          if(!(G.startTime<=_))break;l(g),G.sortIndex=G.expirationTime,i(m,G)
        }
        G=o(g)
      }
    }
    function K(_){
      if(M=!1,B(_),!P)if(o(m)!==null)P=!0,Et(I);else{
        var G=o(g);G!==null&&Ot(K,G.startTime-_)
      }
    }
    function I(_,G){
      P=!1,M&&(M=!1,R(X),X=-1),E=!0;var it=x;try{
        for(B(G),w=o(m);w!==null&&(!(w.expirationTime>G)||_&&!xt());){
          var ft=w.callback;if(typeof ft=="function"){
            w.callback=null,x=w.priorityLevel;var Ct=ft(w.expirationTime<=G);G=n.unstable_now(),typeof Ct=="function"?w.callback=Ct:w===o(m)&&l(m),B(G)
          }
          else l(m);w=o(m)
        }
        if(w!==null)var je=!0;else{
          var Le=o(g);Le!==null&&Ot(K,Le.startTime-G),je=!1
        }
        return je
      }
      finally{
        w=null,x=it,E=!1
      }
    }
    typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);var H,Q=!1,q=null,X=-1,at=5,wt=-1;function xt(){
      return!(n.unstable_now()-wt<at)
    }
    function lt(){
      if(q!==null){
        var _=n.unstable_now();wt=_;var G=!0;try{
          G=q(!0,_)
        }
        finally{
          G?H():(Q=!1,q=null)
        }
      }
      else Q=!1
    }
    if(typeof j=="function")H=function(){
      j(lt)
    };else if(typeof MessageChannel<"u"){
      var Vt=new MessageChannel,ne=Vt.port2;Vt.port1.onmessage=lt,H=function(){
        ne.postMessage(null)
      }
    }
    else H=function(){
      F(lt,0)
    };function Et(_){
      q=_,Q||(Q=!0,H())
    }
    function Ot(_,G){
      X=F(function(){
        _(n.unstable_now())
      },G)
    }
    n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(_){
      _.callback=null
    },n.unstable_continueExecution=function(){
      P||E||(P=!0,Et(I))
    },n.unstable_forceFrameRate=function(_){
      0>_||125<_||(at=0<_?Math.floor(1e3/_):5)
    },n.unstable_getCurrentPriorityLevel=function(){
      return x
    },n.unstable_getFirstCallbackNode=function(){
      return o(m)
    },n.unstable_next=function(_){
      switch(x){
        case 1:case 2:case 3:var G=3;break;default:G=x
      }
      var it=x;x=G;try{
        return _()
      }
      finally{
        x=it
      }
    },n.unstable_pauseExecution=function(){
      
    },n.unstable_requestPaint=function(){
      
    },n.unstable_runWithPriority=function(_,G){
      switch(_){
        case 1:case 2:case 3:case 4:case 5:break;default:_=3
      }
      var it=x;x=_;try{
        return G()
      }
      finally{
        x=it
      }
    },n.unstable_scheduleCallback=function(_,G,it){
      var ft=n.unstable_now();switch(it=typeof it=="object"&&it!==null&&typeof(it=it.delay)=="number"&&0<it?ft+it:ft,_){
        case 1:var Ct=-1;break;case 2:Ct=250;break;case 5:Ct=1073741823;break;case 4:Ct=1e4;break;default:Ct=5e3
      }
      return _={
        id:v++,callback:G,priorityLevel:_,startTime:it,expirationTime:Ct=it+Ct,sortIndex:-1
      },it>ft?(_.sortIndex=it,i(g,_),o(m)===null&&_===o(g)&&(M?(R(X),X=-1):M=!0,Ot(K,it-ft))):(_.sortIndex=Ct,i(m,_),P||E||(P=!0,Et(I))),_
    },n.unstable_shouldYield=xt,n.unstable_wrapCallback=function(_){
      var G=x;return function(){
        var it=x;x=G;try{
          return _.apply(this,arguments)
        }
        finally{
          x=it
        }
      }
    }
  })(Gd)),Gd)),
  qd.exports
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function bp(){
  if(Yd)return Qt;
  Yd=1;
  var n=kf(),
  i=yp();
  function o(t){
    for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,r=1;r<arguments.length;r++)e+="&args[]="+encodeURIComponent(arguments[r]);
    return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  }
  var l=new Set,
  c={
    
  };
  function d(t,e){
    h(t,e),
    h(t+"Capture",e)
  }
  function h(t,e){
    for(c[t]=e,t=0;t<e.length;t++)l.add(e[t])
  }
  var f=!(typeof window>"u"||window.document===void 0||window.document.createElement===void 0),
  m=Object.prototype.hasOwnProperty,
  g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  v={
    
  },
  w={
    
  };
  function x(t,e,r,a,s,u,p){
    this.acceptsBooleans=e===2||e===3||e===4,
    this.attributeName=a,
    this.attributeNamespace=s,
    this.mustUseProperty=r,
    this.propertyName=t,
    this.type=e,
    this.sanitizeURL=u,
    this.removeEmptyString=p
  }
  var E={
    
  };
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){
    E[t]=new x(t,0,!1,t,null,!1,!1)
  }),
  [["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){
    var e=t[0];E[e]=new x(e,1,!1,t[1],null,!1,!1)
  }),
  ["contentEditable","draggable","spellCheck","value"].forEach(function(t){
    E[t]=new x(t,2,!1,t.toLowerCase(),null,!1,!1)
  }),
  ["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){
    E[t]=new x(t,2,!1,t,null,!1,!1)
  }),
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){
    E[t]=new x(t,3,!1,t.toLowerCase(),null,!1,!1)
  }),
  ["checked","multiple","muted","selected"].forEach(function(t){
    E[t]=new x(t,3,!0,t,null,!1,!1)
  }),
  ["capture","download"].forEach(function(t){
    E[t]=new x(t,4,!1,t,null,!1,!1)
  }),
  ["cols","rows","size","span"].forEach(function(t){
    E[t]=new x(t,6,!1,t,null,!1,!1)
  }),
  ["rowSpan","start"].forEach(function(t){
    E[t]=new x(t,5,!1,t.toLowerCase(),null,!1,!1)
  });
  var P=/[\-:]([a-z])/g;
  function M(t){
    return t[1].toUpperCase()
  }
  function F(t,e,r,a){
    var s=E.hasOwnProperty(e)?E[e]:null;
    (s!==null?s.type!==0:a||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&((function(u,p,y,b){
      if(p==null||(function(S,C,A,L){
        if(A!==null&&A.type===0)return!1;switch(typeof C){
          case"function":case"symbol":return!0;case"boolean":return!L&&(A!==null?!A.acceptsBooleans:(S=S.toLowerCase().slice(0,5))!=="data-"&&S!=="aria-");default:return!1
        }
      })(u,p,y,b))return!0;if(b)return!1;if(y!==null)switch(y.type){
        case 3:return!p;case 4:return p===!1;case 5:return isNaN(p);case 6:return isNaN(p)||1>p
      }
      return!1
    })(e,r,s,a)&&(r=null),a||s===null?(function(u){
      return!!m.call(w,u)||!m.call(v,u)&&(g.test(u)?w[u]=!0:(v[u]=!0,!1))
    })(e)&&(r===null?t.removeAttribute(e):t.setAttribute(e,""+r)):s.mustUseProperty?t[s.propertyName]=r===null?s.type!==3&&"":r:(e=s.attributeName,a=s.attributeNamespace,r===null?t.removeAttribute(e):(r=(s=s.type)===3||s===4&&r===!0?"":""+r,a?t.setAttributeNS(a,e,r):t.setAttribute(e,r))))
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){
    var e=t.replace(P,M);E[e]=new x(e,1,!1,t,null,!1,!1)
  }),
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){
    var e=t.replace(P,M);E[e]=new x(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)
  }),
  ["xml:base","xml:lang","xml:space"].forEach(function(t){
    var e=t.replace(P,M);E[e]=new x(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)
  }),
  ["tabIndex","crossOrigin"].forEach(function(t){
    E[t]=new x(t,1,!1,t.toLowerCase(),null,!1,!1)
  }),
  E.xlinkHref=new x("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),
  ["src","href","action","formAction"].forEach(function(t){
    E[t]=new x(t,1,!1,t.toLowerCase(),null,!0,!0)
  });
  var R=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  j=Symbol.for("react.element"),
  B=Symbol.for("react.portal"),
  K=Symbol.for("react.fragment"),
  I=Symbol.for("react.strict_mode"),
  H=Symbol.for("react.profiler"),
  Q=Symbol.for("react.provider"),
  q=Symbol.for("react.context"),
  X=Symbol.for("react.forward_ref"),
  at=Symbol.for("react.suspense"),
  wt=Symbol.for("react.suspense_list"),
  xt=Symbol.for("react.memo"),
  lt=Symbol.for("react.lazy"),
  Vt=Symbol.for("react.offscreen"),
  ne=Symbol.iterator;
  function Et(t){
    return t===null||typeof t!="object"?null:typeof(t=ne&&t[ne]||t["@@iterator"])=="function"?t:null
  }
  var Ot,
  _=Object.assign;
  function G(t){
    if(Ot===void 0)try{
      throw Error()
    }
    catch(r){
      var e=r.stack.trim().match(/\n( *(at )?)/);
      Ot=e&&e[1]||""
    }
    return`
`+Ot+t
  }
  var it=!1;
  function ft(t,e){
    if(!t||it)return"";
    it=!0;
    var r=Error.prepareStackTrace;
    Error.prepareStackTrace=void 0;
    try{
      if(e)if(e=function(){
        throw Error()
      },Object.defineProperty(e.prototype,"props",{
        set:function(){
          throw Error()
        }
      }),typeof Reflect=="object"&&Reflect.construct){
        try{
          Reflect.construct(e,[])
        }
        catch(S){
          var a=S
        }
        Reflect.construct(t,[],e)
      }
      else{
        try{
          e.call()
        }
        catch(S){
          a=S
        }
        t.call(e.prototype)
      }
      else{
        try{
          throw Error()
        }
        catch(S){
          a=S
        }
        t()
      }
    }
    catch(S){
      if(S&&a&&typeof S.stack=="string"){
        for(var s=S.stack.split(`
`),u=a.stack.split(`
`),p=s.length-1,y=u.length-1;1<=p&&0<=y&&s[p]!==u[y];)y--;
        for(;1<=p&&0<=y;p--,y--)if(s[p]!==u[y]){
          if(p!==1||y!==1)do if(p--,0>--y||s[p]!==u[y]){
            var b=`
`+s[p].replace(" at new "," at ");
            return t.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",t.displayName)),
            b
          }
          while(1<=p&&0<=y);
          break
        }
      }
    }
    finally{
      it=!1,
      Error.prepareStackTrace=r
    }
    return(t=t?t.displayName||t.name:"")?G(t):""
  }
  function Ct(t){
    switch(t.tag){
      case 5:return G(t.type);
      case 16:return G("Lazy");
      case 13:return G("Suspense");
      case 19:return G("SuspenseList");
      case 0:case 2:case 15:return t=ft(t.type,!1);
      case 11:return t=ft(t.type.render,!1);
      case 1:return t=ft(t.type,!0);
      default:return""
    }
  }
  function je(t){
    if(t==null)return null;
    if(typeof t=="function")return t.displayName||t.name||null;
    if(typeof t=="string")return t;
    switch(t){
      case K:return"Fragment";
      case B:return"Portal";
      case H:return"Profiler";
      case I:return"StrictMode";
      case at:return"Suspense";
      case wt:return"SuspenseList"
    }
    if(typeof t=="object")switch(t.$$typeof){
      case q:return(t.displayName||"Context")+".Consumer";
      case Q:return(t._context.displayName||"Context")+".Provider";
      case X:var e=t.render;
      return(t=t.displayName)||(t=(t=e.displayName||e.name||"")!==""?"ForwardRef("+t+")":"ForwardRef"),
      t;
      case xt:return(e=t.displayName||null)!==null?e:je(t.type)||"Memo";
      case lt:e=t._payload,
      t=t._init;
      try{
        return je(t(e))
      }
      catch{
        
      }
    }
    return null
  }
  function Le(t){
    var e=t.type;
    switch(t.tag){
      case 24:return"Cache";
      case 9:return(e.displayName||"Context")+".Consumer";
      case 10:return(e._context.displayName||"Context")+".Provider";
      case 18:return"DehydratedFragment";
      case 11:return t=(t=e.render).displayName||t.name||"",
      e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");
      case 7:return"Fragment";
      case 5:return e;
      case 4:return"Portal";
      case 3:return"Root";
      case 6:return"Text";
      case 16:return je(e);
      case 8:return e===I?"StrictMode":"Mode";
      case 22:return"Offscreen";
      case 12:return"Profiler";
      case 21:return"Scope";
      case 13:return"Suspense";
      case 19:return"SuspenseList";
      case 25:return"TracingMarker";
      case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;
      if(typeof e=="string")return e
    }
    return null
  }
  function re(t){
    switch(typeof t){
      case"boolean":case"number":case"string":case"undefined":case"object":return t;
      default:return""
    }
  }
  function ye(t){
    var e=t.type;
    return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")
  }
  function Me(t){
    t._valueTracker||(t._valueTracker=(function(e){
      var r=ye(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,r),s=""+e[r];if(!e.hasOwnProperty(r)&&a!==void 0&&typeof a.get=="function"&&typeof a.set=="function"){
        var u=a.get,p=a.set;return Object.defineProperty(e,r,{
          configurable:!0,get:function(){
            return u.call(this)
          },set:function(y){
            s=""+y,p.call(this,y)
          }
        }),Object.defineProperty(e,r,{
          enumerable:a.enumerable
        }),{
          getValue:function(){
            return s
          },setValue:function(y){
            s=""+y
          },stopTracking:function(){
            e._valueTracker=null,delete e[r]
          }
        }
      }
    })(t))
  }
  function $l(t){
    if(!t)return!1;
    var e=t._valueTracker;
    if(!e)return!0;
    var r=e.getValue(),
    a="";
    return t&&(a=ye(t)?t.checked?"true":"false":t.value),
    (t=a)!==r&&(e.setValue(t),!0)
  }
  function mi(t){
    if((t=t||(typeof document<"u"?document:void 0))===void 0)return null;
    try{
      return t.activeElement||t.body
    }
    catch{
      return t.body
    }
  }
  function Ia(t,e){
    var r=e.checked;
    return _({
      
    },e,{
      defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??t._wrapperState.initialChecked
    })
  }
  function Kl(t,e){
    var r=e.defaultValue==null?"":e.defaultValue,
    a=e.checked!=null?e.checked:e.defaultChecked;
    r=re(e.value!=null?e.value:r),
    t._wrapperState={
      initialChecked:a,
      initialValue:r,
      controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null
    }
  }
  function Ql(t,e){
    (e=e.checked)!=null&&F(t,"checked",e,!1)
  }
  function Ua(t,e){
    Ql(t,e);
    var r=re(e.value),
    a=e.type;
    if(r!=null)a==="number"?(r===0&&t.value===""||t.value!=r)&&(t.value=""+r):t.value!==""+r&&(t.value=""+r);
    else if(a==="submit"||a==="reset")return void t.removeAttribute("value");
    e.hasOwnProperty("value")?Ha(t,e.type,r):e.hasOwnProperty("defaultValue")&&Ha(t,e.type,re(e.defaultValue)),
    e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)
  }
  function Yl(t,e,r){
    if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){
      var a=e.type;
      if(!(a!=="submit"&&a!=="reset"||e.value!==void 0&&e.value!==null))return;
      e=""+t._wrapperState.initialValue,
      r||e===t.value||(t.value=e),
      t.defaultValue=e
    }
    (r=t.name)!==""&&(t.name=""),
    t.defaultChecked=!!t._wrapperState.initialChecked,
    r!==""&&(t.name=r)
  }
  function Ha(t,e,r){
    e==="number"&&mi(t.ownerDocument)===t||(r==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+r&&(t.defaultValue=""+r))
  }
  var fr=Array.isArray;
  function zn(t,e,r,a){
    if(t=t.options,e){
      e={
        
      };
      for(var s=0;s<r.length;s++)e["$"+r[s]]=!0;
      for(r=0;r<t.length;r++)s=e.hasOwnProperty("$"+t[r].value),
      t[r].selected!==s&&(t[r].selected=s),
      s&&a&&(t[r].defaultSelected=!0)
    }
    else{
      for(r=""+re(r),e=null,s=0;s<t.length;s++){
        if(t[s].value===r)return t[s].selected=!0,
        void(a&&(t[s].defaultSelected=!0));
        e!==null||t[s].disabled||(e=t[s])
      }
      e!==null&&(e.selected=!0)
    }
  }
  function Wa(t,e){
    if(e.dangerouslySetInnerHTML!=null)throw Error(o(91));
    return _({
      
    },e,{
      value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue
    })
  }
  function Xl(t,e){
    var r=e.value;
    if(r==null){
      if(r=e.children,e=e.defaultValue,r!=null){
        if(e!=null)throw Error(o(92));
        if(fr(r)){
          if(1<r.length)throw Error(o(93));
          r=r[0]
        }
        e=r
      }
      e==null&&(e=""),
      r=e
    }
    t._wrapperState={
      initialValue:re(r)
    }
  }
  function Zl(t,e){
    var r=re(e.value),
    a=re(e.defaultValue);
    r!=null&&((r=""+r)!==t.value&&(t.value=r),e.defaultValue==null&&t.defaultValue!==r&&(t.defaultValue=r)),
    a!=null&&(t.defaultValue=""+a)
  }
  function ql(t){
    var e=t.textContent;
    e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)
  }
  function Gl(t){
    switch(t){
      case"svg":return"http://www.w3.org/2000/svg";
      case"math":return"http://www.w3.org/1998/Math/MathML";
      default:return"http://www.w3.org/1999/xhtml"
    }
  }
  function $a(t,e){
    return t==null||t==="http://www.w3.org/1999/xhtml"?Gl(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t
  }
  var Ka,
  Qa,
  Jl=(Qa=function(t,e){
    if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{
      for((Ka=Ka||document.createElement("div")).innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ka.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)
    }
  },typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,e,r,a){
    MSApp.execUnsafeLocalFunction(function(){
      return Qa(t,e)
    })
  }
  :Qa);
  function pr(t,e){
    if(e){
      var r=t.firstChild;
      if(r&&r===t.lastChild&&r.nodeType===3)return void(r.nodeValue=e)
    }
    t.textContent=e
  }
  var mr={
    animationIterationCount:!0,
    aspectRatio:!0,
    borderImageOutset:!0,
    borderImageSlice:!0,
    borderImageWidth:!0,
    boxFlex:!0,
    boxFlexGroup:!0,
    boxOrdinalGroup:!0,
    columnCount:!0,
    columns:!0,
    flex:!0,
    flexGrow:!0,
    flexPositive:!0,
    flexShrink:!0,
    flexNegative:!0,
    flexOrder:!0,
    gridArea:!0,
    gridRow:!0,
    gridRowEnd:!0,
    gridRowSpan:!0,
    gridRowStart:!0,
    gridColumn:!0,
    gridColumnEnd:!0,
    gridColumnSpan:!0,
    gridColumnStart:!0,
    fontWeight:!0,
    lineClamp:!0,
    lineHeight:!0,
    opacity:!0,
    order:!0,
    orphans:!0,
    tabSize:!0,
    widows:!0,
    zIndex:!0,
    zoom:!0,
    fillOpacity:!0,
    floodOpacity:!0,
    stopOpacity:!0,
    strokeDasharray:!0,
    strokeDashoffset:!0,
    strokeMiterlimit:!0,
    strokeOpacity:!0,
    strokeWidth:!0
  },
  X1=["Webkit","ms","Moz","O"];
  function tu(t,e,r){
    return e==null||typeof e=="boolean"||e===""?"":r||typeof e!="number"||e===0||mr.hasOwnProperty(t)&&mr[t]?(""+e).trim():e+"px"
  }
  function eu(t,e){
    for(var r in t=t.style,e)if(e.hasOwnProperty(r)){
      var a=r.indexOf("--")===0,
      s=tu(r,e[r],a);
      r==="float"&&(r="cssFloat"),
      a?t.setProperty(r,s):t[r]=s
    }
  }
  Object.keys(mr).forEach(function(t){
    X1.forEach(function(e){
      e=e+t.charAt(0).toUpperCase()+t.substring(1),mr[e]=mr[t]
    })
  });
  var Z1=_({
    menuitem:!0
  },{
    area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0
  });
  function Ya(t,e){
    if(e){
      if(Z1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(o(137,t));
      if(e.dangerouslySetInnerHTML!=null){
        if(e.children!=null)throw Error(o(60));
        if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(o(61))
      }
      if(e.style!=null&&typeof e.style!="object")throw Error(o(62))
    }
  }
  function Xa(t,e){
    if(t.indexOf("-")===-1)return typeof e.is=="string";
    switch(t){
      case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;
      default:return!0
    }
  }
  var Za=null;
  function qa(t){
    return(t=t.target||t.srcElement||window).correspondingUseElement&&(t=t.correspondingUseElement),
    t.nodeType===3?t.parentNode:t
  }
  var Ga=null,
  An=null,
  Vn=null;
  function nu(t){
    if(t=Fr(t)){
      if(typeof Ga!="function")throw Error(o(280));
      var e=t.stateNode;
      e&&(e=Fi(e),Ga(t.stateNode,t.type,e))
    }
  }
  function ru(t){
    An?Vn?Vn.push(t):Vn=[t]:An=t
  }
  function iu(){
    if(An){
      var t=An,
      e=Vn;
      if(Vn=An=null,nu(t),e)for(t=0;t<e.length;t++)nu(e[t])
    }
  }
  function au(t,e){
    return t(e)
  }
  function ou(){
    
  }
  var Ja=!1;
  function su(t,e,r){
    if(Ja)return t(e,r);
    Ja=!0;
    try{
      return au(t,e,r)
    }
    finally{
      Ja=!1,
      (An!==null||Vn!==null)&&(ou(),iu())
    }
  }
  function gr(t,e){
    var r=t.stateNode;
    if(r===null)return null;
    var a=Fi(r);
    if(a===null)return null;
    r=a[e];
    t:switch(e){
      case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(a=!((t=t.type)==="button"||t==="input"||t==="select"||t==="textarea")),
      t=!a;
      break t;
      default:t=!1
    }
    if(t)return null;
    if(r&&typeof r!="function")throw Error(o(231,e,typeof r));
    return r
  }
  var to=!1;
  if(f)try{
    var vr={
      
    };
    Object.defineProperty(vr,"passive",{
      get:function(){
        to=!0
      }
    }),
    window.addEventListener("test",vr,vr),
    window.removeEventListener("test",vr,vr)
  }
  catch{
    to=!1
  }
  function q1(t,e,r,a,s,u,p,y,b){
    var S=Array.prototype.slice.call(arguments,3);
    try{
      e.apply(r,S)
    }
    catch(C){
      this.onError(C)
    }
  }
  var yr=!1,
  gi=null,
  vi=!1,
  eo=null,
  G1={
    onError:function(t){
      yr=!0,
      gi=t
    }
  };
  function J1(t,e,r,a,s,u,p,y,b){
    yr=!1,
    gi=null,
    q1.apply(G1,arguments)
  }
  function cn(t){
    var e=t,
    r=t;
    if(t.alternate)for(;e.return;)e=e.return;
    else{
      t=e;
      do 4098&(e=t).flags&&(r=e.return),
      t=e.return;
      while(t)
    }
    return e.tag===3?r:null
  }
  function lu(t){
    if(t.tag===13){
      var e=t.memoizedState;
      if(e===null&&(t=t.alternate)!==null&&(e=t.memoizedState),e!==null)return e.dehydrated
    }
    return null
  }
  function uu(t){
    if(cn(t)!==t)throw Error(o(188))
  }
  function cu(t){
    return(t=(function(e){
      var r=e.alternate;if(!r){
        if((r=cn(e))===null)throw Error(o(188));return r!==e?null:e
      }
      for(var a=e,s=r;;){
        var u=a.return;if(u===null)break;var p=u.alternate;if(p===null){
          if((s=u.return)!==null){
            a=s;continue
          }
          break
        }
        if(u.child===p.child){
          for(p=u.child;p;){
            if(p===a)return uu(u),e;if(p===s)return uu(u),r;p=p.sibling
          }
          throw Error(o(188))
        }
        if(a.return!==s.return)a=u,s=p;else{
          for(var y=!1,b=u.child;b;){
            if(b===a){
              y=!0,a=u,s=p;break
            }
            if(b===s){
              y=!0,s=u,a=p;break
            }
            b=b.sibling
          }
          if(!y){
            for(b=p.child;b;){
              if(b===a){
                y=!0,a=p,s=u;break
              }
              if(b===s){
                y=!0,s=p,a=u;break
              }
              b=b.sibling
            }
            if(!y)throw Error(o(189))
          }
        }
        if(a.alternate!==s)throw Error(o(190))
      }
      if(a.tag!==3)throw Error(o(188));return a.stateNode.current===a?e:r
    })(t))!==null?du(t):null
  }
  function du(t){
    if(t.tag===5||t.tag===6)return t;
    for(t=t.child;t!==null;){
      var e=du(t);
      if(e!==null)return e;
      t=t.sibling
    }
    return null
  }
  var hu=i.unstable_scheduleCallback,
  fu=i.unstable_cancelCallback,
  t0=i.unstable_shouldYield,
  e0=i.unstable_requestPaint,
  kt=i.unstable_now,
  n0=i.unstable_getCurrentPriorityLevel,
  no=i.unstable_ImmediatePriority,
  pu=i.unstable_UserBlockingPriority,
  ro=i.unstable_NormalPriority,
  r0=i.unstable_LowPriority,
  mu=i.unstable_IdlePriority,
  yi=null,
  be=null,
  he=Math.clz32?Math.clz32:function(t){
    return t>>>=0,
    t===0?32:31-(i0(t)/a0|0)|0
  },
  i0=Math.log,
  a0=Math.LN2,
  io=64,
  ao=4194304;
  function br(t){
    switch(t&-t){
      case 1:return 1;
      case 2:return 2;
      case 4:return 4;
      case 8:return 8;
      case 16:return 16;
      case 32:return 32;
      case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return 4194240&t;
      case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return 130023424&t;
      case 134217728:return 134217728;
      case 268435456:return 268435456;
      case 536870912:return 536870912;
      case 1073741824:return 1073741824;
      default:return t
    }
  }
  function bi(t,e){
    var r=t.pendingLanes;
    if(r===0)return 0;
    var a=0,
    s=t.suspendedLanes,
    u=t.pingedLanes,
    p=268435455&r;
    if(p!==0){
      var y=p&~s;
      y!==0?a=br(y):(u&=p)!==0&&(a=br(u))
    }
    else(p=r&~s)!==0?a=br(p):u!==0&&(a=br(u));
    if(a===0)return 0;
    if(e!==0&&e!==a&&(e&s)===0&&((s=a&-a)>=(u=e&-e)||s===16&&4194240&u))return e;
    if(4&a&&(a|=16&r),(e=t.entangledLanes)!==0)for(t=t.entanglements,e&=a;0<e;)s=1<<(r=31-he(e)),
    a|=t[r],
    e&=~s;
    return a
  }
  function o0(t,e){
    switch(t){
      case 1:case 2:case 4:return e+250;
      case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;
      default:return-1
    }
  }
  function oo(t){
    return(t=-1073741825&t.pendingLanes)!==0?t:1073741824&t?1073741824:0
  }
  function gu(){
    var t=io;
    return!(4194240&(io<<=1))&&(io=64),
    t
  }
  function so(t){
    for(var e=[],r=0;31>r;r++)e.push(t);
    return e
  }
  function wr(t,e,r){
    t.pendingLanes|=e,
    e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),
    (t=t.eventTimes)[e=31-he(e)]=r
  }
  function lo(t,e){
    var r=t.entangledLanes|=e;
    for(t=t.entanglements;r;){
      var a=31-he(r),
      s=1<<a;
      s&e|t[a]&e&&(t[a]|=e),
      r&=~s
    }
  }
  var ut=0;
  function vu(t){
    return 1<(t&=-t)?4<t?268435455&t?16:536870912:4:1
  }
  var yu,
  uo,
  bu,
  wu,
  xu,
  co=!1,
  wi=[],
  Ie=null,
  Ue=null,
  He=null,
  xr=new Map,
  kr=new Map,
  We=[],
  s0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ku(t,e){
    switch(t){
      case"focusin":case"focusout":Ie=null;
      break;
      case"dragenter":case"dragleave":Ue=null;
      break;
      case"mouseover":case"mouseout":He=null;
      break;
      case"pointerover":case"pointerout":xr.delete(e.pointerId);
      break;
      case"gotpointercapture":case"lostpointercapture":kr.delete(e.pointerId)
    }
  }
  function Sr(t,e,r,a,s,u){
    return t===null||t.nativeEvent!==u?(t={
      blockedOn:e,domEventName:r,eventSystemFlags:a,nativeEvent:u,targetContainers:[s]
    },e!==null&&(e=Fr(e))!==null&&uo(e),t):(t.eventSystemFlags|=a,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)
  }
  function Su(t){
    var e=hn(t.target);
    if(e!==null){
      var r=cn(e);
      if(r!==null){
        if((e=r.tag)===13){
          if((e=lu(r))!==null)return t.blockedOn=e,
          void xu(t.priority,function(){
            bu(r)
          })
        }
        else if(e===3&&r.stateNode.current.memoizedState.isDehydrated)return void(t.blockedOn=r.tag===3?r.stateNode.containerInfo:null)
      }
    }
    t.blockedOn=null
  }
  function xi(t){
    if(t.blockedOn!==null)return!1;
    for(var e=t.targetContainers;0<e.length;){
      var r=fo(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);
      if(r!==null)return(e=Fr(r))!==null&&uo(e),
      t.blockedOn=r,
      !1;
      var a=new(r=t.nativeEvent).constructor(r.type,r);
      Za=a,
      r.target.dispatchEvent(a),
      Za=null,
      e.shift()
    }
    return!0
  }
  function Cu(t,e,r){
    xi(t)&&r.delete(e)
  }
  function l0(){
    co=!1,
    Ie!==null&&xi(Ie)&&(Ie=null),
    Ue!==null&&xi(Ue)&&(Ue=null),
    He!==null&&xi(He)&&(He=null),
    xr.forEach(Cu),
    kr.forEach(Cu)
  }
  function Cr(t,e){
    t.blockedOn===e&&(t.blockedOn=null,co||(co=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,l0)))
  }
  function Pr(t){
    function e(s){
      return Cr(s,t)
    }
    if(0<wi.length){
      Cr(wi[0],t);
      for(var r=1;r<wi.length;r++){
        var a=wi[r];
        a.blockedOn===t&&(a.blockedOn=null)
      }
    }
    for(Ie!==null&&Cr(Ie,t),Ue!==null&&Cr(Ue,t),He!==null&&Cr(He,t),xr.forEach(e),kr.forEach(e),r=0;r<We.length;r++)(a=We[r]).blockedOn===t&&(a.blockedOn=null);
    for(;0<We.length&&(r=We[0]).blockedOn===null;)Su(r),
    r.blockedOn===null&&We.shift()
  }
  var Dn=R.ReactCurrentBatchConfig,
  ki=!0;
  function u0(t,e,r,a){
    var s=ut,
    u=Dn.transition;
    Dn.transition=null;
    try{
      ut=1,
      ho(t,e,r,a)
    }
    finally{
      ut=s,
      Dn.transition=u
    }
  }
  function c0(t,e,r,a){
    var s=ut,
    u=Dn.transition;
    Dn.transition=null;
    try{
      ut=4,
      ho(t,e,r,a)
    }
    finally{
      ut=s,
      Dn.transition=u
    }
  }
  function ho(t,e,r,a){
    if(ki){
      var s=fo(t,e,r,a);
      if(s===null)zo(t,e,a,Si,r),
      ku(t,a);
      else if((function(p,y,b,S,C){
        switch(y){
          case"focusin":return Ie=Sr(Ie,p,y,b,S,C),!0;case"dragenter":return Ue=Sr(Ue,p,y,b,S,C),!0;case"mouseover":return He=Sr(He,p,y,b,S,C),!0;case"pointerover":var A=C.pointerId;return xr.set(A,Sr(xr.get(A)||null,p,y,b,S,C)),!0;case"gotpointercapture":return A=C.pointerId,kr.set(A,Sr(kr.get(A)||null,p,y,b,S,C)),!0
        }
        return!1
      })(s,t,e,r,a))a.stopPropagation();
      else if(ku(t,a),4&e&&-1<s0.indexOf(t)){
        for(;s!==null;){
          var u=Fr(s);
          if(u!==null&&yu(u),(u=fo(t,e,r,a))===null&&zo(t,e,a,Si,r),u===s)break;
          s=u
        }
        s!==null&&a.stopPropagation()
      }
      else zo(t,e,a,null,r)
    }
  }
  var Si=null;
  function fo(t,e,r,a){
    if(Si=null,(t=hn(t=qa(a)))!==null)if((e=cn(t))===null)t=null;
    else if((r=e.tag)===13){
      if((t=lu(e))!==null)return t;
      t=null
    }
    else if(r===3){
      if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;
      t=null
    }
    else e!==t&&(t=null);
    return Si=t,
    null
  }
  function Pu(t){
    switch(t){
      case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;
      case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;
      case"message":switch(n0()){
        case no:return 1;
        case pu:return 4;
        case ro:case r0:return 16;
        case mu:return 536870912;
        default:return 16
      }
      default:return 16
    }
  }
  var dn=null,
  po=null,
  Ci=null;
  function Eu(){
    if(Ci)return Ci;
    var t,
    e,
    r=po,
    a=r.length,
    s="value"in dn?dn.value:dn.textContent,
    u=s.length;
    for(t=0;t<a&&r[t]===s[t];t++);
    var p=a-t;
    for(e=1;e<=p&&r[a-e]===s[u-e];e++);
    return Ci=s.slice(t,1<e?1-e:void 0)
  }
  function Pi(t){
    var e=t.keyCode;
    return"charCode"in t?(t=t.charCode)===0&&e===13&&(t=13):t=e,
    t===10&&(t=13),
    32<=t||t===13?t:0
  }
  function Ei(){
    return!0
  }
  function Tu(){
    return!1
  }
  function Yt(t){
    function e(r,a,s,u,p){
      for(var y in this._reactName=r,this._targetInst=s,this.type=a,this.nativeEvent=u,this.target=p,this.currentTarget=null,t)t.hasOwnProperty(y)&&(r=t[y],this[y]=r?r(u):u[y]);
      return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ei:Tu,
      this.isPropagationStopped=Tu,
      this
    }
    return _(e.prototype,{
      preventDefault:function(){
        this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Ei)
      },stopPropagation:function(){
        var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Ei)
      },persist:function(){
        
      },isPersistent:Ei
    }),
    e
  }
  var mo,
  go,
  Er,
  Rn={
    eventPhase:0,
    bubbles:0,
    cancelable:0,
    timeStamp:function(t){
      return t.timeStamp||Date.now()
    },
    defaultPrevented:0,
    isTrusted:0
  },
  vo=Yt(Rn),
  Tr=_({
    
  },Rn,{
    view:0,detail:0
  }),
  d0=Yt(Tr),
  Ti=_({
    
  },Tr,{
    screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bo,button:0,buttons:0,relatedTarget:function(t){
      return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget
    },movementX:function(t){
      return"movementX"in t?t.movementX:(t!==Er&&(Er&&t.type==="mousemove"?(mo=t.screenX-Er.screenX,go=t.screenY-Er.screenY):go=mo=0,Er=t),mo)
    },movementY:function(t){
      return"movementY"in t?t.movementY:go
    }
  }),
  Lu=Yt(Ti),
  h0=Yt(_({
    
  },Ti,{
    dataTransfer:0
  })),
  yo=Yt(_({
    
  },Tr,{
    relatedTarget:0
  })),
  f0=Yt(_({
    
  },Rn,{
    animationName:0,elapsedTime:0,pseudoElement:0
  })),
  p0=_({
    
  },Rn,{
    clipboardData:function(t){
      return"clipboardData"in t?t.clipboardData:window.clipboardData
    }
  }),
  m0=Yt(p0),
  Mu=Yt(_({
    
  },Rn,{
    data:0
  })),
  g0={
    Esc:"Escape",
    Spacebar:" ",
    Left:"ArrowLeft",
    Up:"ArrowUp",
    Right:"ArrowRight",
    Down:"ArrowDown",
    Del:"Delete",
    Win:"OS",
    Menu:"ContextMenu",
    Apps:"ContextMenu",
    Scroll:"ScrollLock",
    MozPrintableKey:"Unidentified"
  },
  v0={
    8:"Backspace",
    9:"Tab",
    12:"Clear",
    13:"Enter",
    16:"Shift",
    17:"Control",
    18:"Alt",
    19:"Pause",
    20:"CapsLock",
    27:"Escape",
    32:" ",
    33:"PageUp",
    34:"PageDown",
    35:"End",
    36:"Home",
    37:"ArrowLeft",
    38:"ArrowUp",
    39:"ArrowRight",
    40:"ArrowDown",
    45:"Insert",
    46:"Delete",
    112:"F1",
    113:"F2",
    114:"F3",
    115:"F4",
    116:"F5",
    117:"F6",
    118:"F7",
    119:"F8",
    120:"F9",
    121:"F10",
    122:"F11",
    123:"F12",
    144:"NumLock",
    145:"ScrollLock",
    224:"Meta"
  },
  y0={
    Alt:"altKey",
    Control:"ctrlKey",
    Meta:"metaKey",
    Shift:"shiftKey"
  };
  function b0(t){
    var e=this.nativeEvent;
    return e.getModifierState?e.getModifierState(t):!!(t=y0[t])&&!!e[t]
  }
  function bo(){
    return b0
  }
  var w0=_({
    
  },Tr,{
    key:function(t){
      if(t.key){
        var e=g0[t.key]||t.key;if(e!=="Unidentified")return e
      }
      return t.type==="keypress"?(t=Pi(t))===13?"Enter":String.fromCharCode(t):t.type==="keydown"||t.type==="keyup"?v0[t.keyCode]||"Unidentified":""
    },code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bo,charCode:function(t){
      return t.type==="keypress"?Pi(t):0
    },keyCode:function(t){
      return t.type==="keydown"||t.type==="keyup"?t.keyCode:0
    },which:function(t){
      return t.type==="keypress"?Pi(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0
    }
  }),
  x0=Yt(w0),
  zu=Yt(_({
    
  },Ti,{
    pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0
  })),
  k0=Yt(_({
    
  },Tr,{
    touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bo
  })),
  S0=Yt(_({
    
  },Rn,{
    propertyName:0,elapsedTime:0,pseudoElement:0
  })),
  C0=_({
    
  },Ti,{
    deltaX:function(t){
      return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0
    },deltaY:function(t){
      return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0
    },deltaZ:0,deltaMode:0
  }),
  P0=Yt(C0),
  E0=[9,13,27,32],
  wo=f&&"CompositionEvent"in window,
  Lr=null;
  f&&"documentMode"in document&&(Lr=document.documentMode);
  var T0=f&&"TextEvent"in window&&!Lr,
  Au=f&&(!wo||Lr&&8<Lr&&11>=Lr),
  Vu=" ",
  Du=!1;
  function Ru(t,e){
    switch(t){
      case"keyup":return E0.indexOf(e.keyCode)!==-1;
      case"keydown":return e.keyCode!==229;
      case"keypress":case"mousedown":case"focusout":return!0;
      default:return!1
    }
  }
  function Nu(t){
    return typeof(t=t.detail)=="object"&&"data"in t?t.data:null
  }
  var Nn=!1,
  L0={
    color:!0,
    date:!0,
    datetime:!0,
    "datetime-local":!0,
    email:!0,
    month:!0,
    number:!0,
    password:!0,
    range:!0,
    search:!0,
    tel:!0,
    text:!0,
    time:!0,
    url:!0,
    week:!0
  };
  function Fu(t){
    var e=t&&t.nodeName&&t.nodeName.toLowerCase();
    return e==="input"?!!L0[t.type]:e==="textarea"
  }
  function _u(t,e,r,a){
    ru(a),
    0<(e=Di(e,"onChange")).length&&(r=new vo("onChange","change",null,r,a),t.push({
      event:r,listeners:e
    }))
  }
  var Li=null,
  Mr=null;
  function M0(t){
    ec(t,0)
  }
  function Mi(t){
    if($l(jn(t)))return t
  }
  function z0(t,e){
    if(t==="change")return e
  }
  var Ou=!1;
  if(f){
    var xo;
    if(f){
      var ko="oninput"in document;
      if(!ko){
        var Bu=document.createElement("div");
        Bu.setAttribute("oninput","return;"),
        ko=typeof Bu.oninput=="function"
      }
      xo=ko
    }
    else xo=!1;
    Ou=xo&&(!document.documentMode||9<document.documentMode)
  }
  function ju(){
    Li&&(Li.detachEvent("onpropertychange",Iu),Mr=Li=null)
  }
  function Iu(t){
    if(t.propertyName==="value"&&Mi(Mr)){
      var e=[];
      _u(e,Mr,t,qa(t)),
      su(M0,e)
    }
  }
  function A0(t,e,r){
    t==="focusin"?(ju(),Mr=r,(Li=e).attachEvent("onpropertychange",Iu)):t==="focusout"&&ju()
  }
  function V0(t){
    if(t==="selectionchange"||t==="keyup"||t==="keydown")return Mi(Mr)
  }
  function D0(t,e){
    if(t==="click")return Mi(e)
  }
  function R0(t,e){
    if(t==="input"||t==="change")return Mi(e)
  }
  var fe=typeof Object.is=="function"?Object.is:function(t,e){
    return t===e&&(t!==0||1/t==1/e)||t!=t&&e!=e
  };
  function zr(t,e){
    if(fe(t,e))return!0;
    if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;
    var r=Object.keys(t),
    a=Object.keys(e);
    if(r.length!==a.length)return!1;
    for(a=0;a<r.length;a++){
      var s=r[a];
      if(!m.call(e,s)||!fe(t[s],e[s]))return!1
    }
    return!0
  }
  function Uu(t){
    for(;t&&t.firstChild;)t=t.firstChild;
    return t
  }
  function Hu(t,e){
    var r,
    a=Uu(t);
    for(t=0;a;){
      if(a.nodeType===3){
        if(r=t+a.textContent.length,t<=e&&r>=e)return{
          node:a,
          offset:e-t
        };
        t=r
      }
      t:{
        for(;a;){
          if(a.nextSibling){
            a=a.nextSibling;
            break t
          }
          a=a.parentNode
        }
        a=void 0
      }
      a=Uu(a)
    }
  }
  function Wu(t,e){
    return!(!t||!e)&&(t===e||(!t||t.nodeType!==3)&&(e&&e.nodeType===3?Wu(t,e.parentNode):"contains"in t?t.contains(e):!!t.compareDocumentPosition&&!!(16&t.compareDocumentPosition(e))))
  }
  function $u(){
    for(var t=window,e=mi();e instanceof t.HTMLIFrameElement;){
      try{
        var r=typeof e.contentWindow.location.href=="string"
      }
      catch{
        r=!1
      }
      if(!r)break;
      e=mi((t=e.contentWindow).document)
    }
    return e
  }
  function So(t){
    var e=t&&t.nodeName&&t.nodeName.toLowerCase();
    return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")
  }
  function N0(t){
    var e=$u(),
    r=t.focusedElem,
    a=t.selectionRange;
    if(e!==r&&r&&r.ownerDocument&&Wu(r.ownerDocument.documentElement,r)){
      if(a!==null&&So(r)){
        if(e=a.start,(t=a.end)===void 0&&(t=e),"selectionStart"in r)r.selectionStart=e,
        r.selectionEnd=Math.min(t,r.value.length);
        else if((t=(e=r.ownerDocument||document)&&e.defaultView||window).getSelection){
          t=t.getSelection();
          var s=r.textContent.length,
          u=Math.min(a.start,s);
          a=a.end===void 0?u:Math.min(a.end,s),
          !t.extend&&u>a&&(s=a,a=u,u=s),
          s=Hu(r,u);
          var p=Hu(r,a);
          s&&p&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&((e=e.createRange()).setStart(s.node,s.offset),t.removeAllRanges(),u>a?(t.addRange(e),t.extend(p.node,p.offset)):(e.setEnd(p.node,p.offset),t.addRange(e)))
        }
      }
      for(e=[],t=r;t=t.parentNode;)t.nodeType===1&&e.push({
        element:t,left:t.scrollLeft,top:t.scrollTop
      });
      for(typeof r.focus=="function"&&r.focus(),r=0;r<e.length;r++)(t=e[r]).element.scrollLeft=t.left,
      t.element.scrollTop=t.top
    }
  }
  var F0=f&&"documentMode"in document&&11>=document.documentMode,
  Fn=null,
  Co=null,
  Ar=null,
  Po=!1;
  function Ku(t,e,r){
    var a=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;
    Po||Fn==null||Fn!==mi(a)||("selectionStart"in(a=Fn)&&So(a)?a={
      start:a.selectionStart,end:a.selectionEnd
    }
    :a={
      anchorNode:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection()).anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset
    },Ar&&zr(Ar,a)||(Ar=a,0<(a=Di(Co,"onSelect")).length&&(e=new vo("onSelect","select",null,e,r),t.push({
      event:e,listeners:a
    }),e.target=Fn)))
  }
  function zi(t,e){
    var r={
      
    };
    return r[t.toLowerCase()]=e.toLowerCase(),
    r["Webkit"+t]="webkit"+e,
    r["Moz"+t]="moz"+e,
    r
  }
  var _n={
    animationend:zi("Animation","AnimationEnd"),
    animationiteration:zi("Animation","AnimationIteration"),
    animationstart:zi("Animation","AnimationStart"),
    transitionend:zi("Transition","TransitionEnd")
  },
  Eo={
    
  },
  Qu={
    
  };
  function Ai(t){
    if(Eo[t])return Eo[t];
    if(!_n[t])return t;
    var e,
    r=_n[t];
    for(e in r)if(r.hasOwnProperty(e)&&e in Qu)return Eo[t]=r[e];
    return t
  }
  f&&(Qu=document.createElement("div").style,"AnimationEvent"in window||(delete _n.animationend.animation,delete _n.animationiteration.animation,delete _n.animationstart.animation),"TransitionEvent"in window||delete _n.transitionend.transition);
  var Yu=Ai("animationend"),
  Xu=Ai("animationiteration"),
  Zu=Ai("animationstart"),
  qu=Ai("transitionend"),
  Gu=new Map,
  Ju="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function $e(t,e){
    Gu.set(t,e),
    d(e,[t])
  }
  for(var To=0;To<Ju.length;To++){
    var Lo=Ju[To];
    $e(Lo.toLowerCase(),"on"+(Lo[0].toUpperCase()+Lo.slice(1)))
  }
  $e(Yu,"onAnimationEnd"),
  $e(Xu,"onAnimationIteration"),
  $e(Zu,"onAnimationStart"),
  $e("dblclick","onDoubleClick"),
  $e("focusin","onFocus"),
  $e("focusout","onBlur"),
  $e(qu,"onTransitionEnd"),
  h("onMouseEnter",["mouseout","mouseover"]),
  h("onMouseLeave",["mouseout","mouseover"]),
  h("onPointerEnter",["pointerout","pointerover"]),
  h("onPointerLeave",["pointerout","pointerover"]),
  d("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),
  d("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
  d("onBeforeInput",["compositionend","keypress","textInput","paste"]),
  d("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),
  d("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),
  d("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Vr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
  _0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Vr));
  function tc(t,e,r){
    var a=t.type||"unknown-event";
    t.currentTarget=r,
    (function(s,u,p,y,b,S,C,A,L){
      if(J1.apply(this,arguments),yr){
        if(!yr)throw Error(o(198));var V=gi;yr=!1,gi=null,vi||(vi=!0,eo=V)
      }
    })(a,e,void 0,t),
    t.currentTarget=null
  }
  function ec(t,e){
    e=!!(4&e);
    for(var r=0;r<t.length;r++){
      var a=t[r],
      s=a.event;
      a=a.listeners;
      t:{
        var u=void 0;
        if(e)for(var p=a.length-1;0<=p;p--){
          var y=a[p],
          b=y.instance,
          S=y.currentTarget;
          if(y=y.listener,b!==u&&s.isPropagationStopped())break t;
          tc(s,y,S),
          u=b
        }
        else for(p=0;p<a.length;p++){
          if(b=(y=a[p]).instance,S=y.currentTarget,y=y.listener,b!==u&&s.isPropagationStopped())break t;
          tc(s,y,S),
          u=b
        }
      }
    }
    if(vi)throw t=eo,
    vi=!1,
    eo=null,
    t
  }
  function dt(t,e){
    var r=e[Fo];
    r===void 0&&(r=e[Fo]=new Set);
    var a=t+"__bubble";
    r.has(a)||(nc(e,t,2,!1),r.add(a))
  }
  function Mo(t,e,r){
    var a=0;
    e&&(a|=4),
    nc(r,t,a,e)
  }
  var Vi="_reactListening"+Math.random().toString(36).slice(2);
  function Dr(t){
    if(!t[Vi]){
      t[Vi]=!0,
      l.forEach(function(r){
        r!=="selectionchange"&&(_0.has(r)||Mo(r,!1,t),Mo(r,!0,t))
      });
      var e=t.nodeType===9?t:t.ownerDocument;
      e===null||e[Vi]||(e[Vi]=!0,Mo("selectionchange",!1,e))
    }
  }
  function nc(t,e,r,a){
    switch(Pu(e)){
      case 1:var s=u0;
      break;
      case 4:s=c0;
      break;
      default:s=ho
    }
    r=s.bind(null,e,r,t),
    s=void 0,
    !to||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),
    a?s!==void 0?t.addEventListener(e,r,{
      capture:!0,passive:s
    }):t.addEventListener(e,r,!0):s!==void 0?t.addEventListener(e,r,{
      passive:s
    }):t.addEventListener(e,r,!1)
  }
  function zo(t,e,r,a,s){
    var u=a;
    if(!(1&e||2&e||a===null))t:for(;;){
      if(a===null)return;
      var p=a.tag;
      if(p===3||p===4){
        var y=a.stateNode.containerInfo;
        if(y===s||y.nodeType===8&&y.parentNode===s)break;
        if(p===4)for(p=a.return;p!==null;){
          var b=p.tag;
          if((b===3||b===4)&&((b=p.stateNode.containerInfo)===s||b.nodeType===8&&b.parentNode===s))return;
          p=p.return
        }
        for(;y!==null;){
          if((p=hn(y))===null)return;
          if((b=p.tag)===5||b===6){
            a=u=p;
            continue t
          }
          y=y.parentNode
        }
      }
      a=a.return
    }
    su(function(){
      var S=u,C=qa(r),A=[];t:{
        var L=Gu.get(t);if(L!==void 0){
          var V=vo,N=t;switch(t){
            case"keypress":if(Pi(r)===0)break t;case"keydown":case"keyup":V=x0;break;case"focusin":N="focus",V=yo;break;case"focusout":N="blur",V=yo;break;case"beforeblur":case"afterblur":V=yo;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":V=Lu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":V=h0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":V=k0;break;case Yu:case Xu:case Zu:V=f0;break;case qu:V=S0;break;case"scroll":V=d0;break;case"wheel":V=P0;break;case"copy":case"cut":case"paste":V=m0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":V=zu
          }
          var O=!!(4&e),z=!O&&t==="scroll",k=O?L!==null?L+"Capture":null:L;O=[];for(var T,D=S;D!==null;){
            var W=(T=D).stateNode;if(T.tag===5&&W!==null&&(T=W,k!==null&&(W=gr(D,k))!=null&&O.push(Rr(D,W,T))),z)break;D=D.return
          }
          0<O.length&&(L=new V(L,N,null,r,C),A.push({
            event:L,listeners:O
          }))
        }
      }
      if(!(7&e)){
        if(V=t==="mouseout"||t==="pointerout",(!(L=t==="mouseover"||t==="pointerover")||r===Za||!(N=r.relatedTarget||r.fromElement)||!hn(N)&&!N[ze])&&(V||L)&&(L=C.window===C?C:(L=C.ownerDocument)?L.defaultView||L.parentWindow:window,V?(V=S,(N=(N=r.relatedTarget||r.toElement)?hn(N):null)!==null&&(N!==(z=cn(N))||N.tag!==5&&N.tag!==6)&&(N=null)):(V=null,N=S),V!==N)){
          if(O=Lu,W="onMouseLeave",k="onMouseEnter",D="mouse",t!=="pointerout"&&t!=="pointerover"||(O=zu,W="onPointerLeave",k="onPointerEnter",D="pointer"),z=V==null?L:jn(V),T=N==null?L:jn(N),(L=new O(W,D+"leave",V,r,C)).target=z,L.relatedTarget=T,W=null,hn(C)===S&&((O=new O(k,D+"enter",N,r,C)).target=T,O.relatedTarget=z,W=O),z=W,V&&N)t:{
            for(k=N,D=0,T=O=V;T;T=On(T))D++;for(T=0,W=k;W;W=On(W))T++;for(;0<D-T;)O=On(O),D--;for(;0<T-D;)k=On(k),T--;for(;D--;){
              if(O===k||k!==null&&O===k.alternate)break t;O=On(O),k=On(k)
            }
            O=null
          }
          else O=null;V!==null&&rc(A,L,V,O,!1),N!==null&&z!==null&&rc(A,z,N,O,!0)
        }
        if((V=(L=S?jn(S):window).nodeName&&L.nodeName.toLowerCase())==="select"||V==="input"&&L.type==="file")var et=z0;else if(Fu(L))if(Ou)et=R0;else{
          et=V0;var U=A0
        }
        else(V=L.nodeName)&&V.toLowerCase()==="input"&&(L.type==="checkbox"||L.type==="radio")&&(et=D0);switch(et&&(et=et(t,S))?_u(A,et,r,C):(U&&U(t,L,S),t==="focusout"&&(U=L._wrapperState)&&U.controlled&&L.type==="number"&&Ha(L,"number",L.value)),U=S?jn(S):window,t){
          case"focusin":(Fu(U)||U.contentEditable==="true")&&(Fn=U,Co=S,Ar=null);break;case"focusout":Ar=Co=Fn=null;break;case"mousedown":Po=!0;break;case"contextmenu":case"mouseup":case"dragend":Po=!1,Ku(A,r,C);break;case"selectionchange":if(F0)break;case"keydown":case"keyup":Ku(A,r,C)
        }
        var rt;if(wo)t:{
          switch(t){
            case"compositionstart":var J="onCompositionStart";break t;case"compositionend":J="onCompositionEnd";break t;case"compositionupdate":J="onCompositionUpdate";break t
          }
          J=void 0
        }
        else Nn?Ru(t,r)&&(J="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(J="onCompositionStart");J&&(Au&&r.locale!=="ko"&&(Nn||J!=="onCompositionStart"?J==="onCompositionEnd"&&Nn&&(rt=Eu()):(po="value"in(dn=C)?dn.value:dn.textContent,Nn=!0)),0<(U=Di(S,J)).length&&(J=new Mu(J,t,null,r,C),A.push({
          event:J,listeners:U
        }),(rt||(rt=Nu(r))!==null)&&(J.data=rt))),(rt=T0?(function(tt,st){
          switch(tt){
            case"compositionend":return Nu(st);case"keypress":return st.which!==32?null:(Du=!0,Vu);case"textInput":return(tt=st.data)===Vu&&Du?null:tt;default:return null
          }
        })(t,r):(function(tt,st){
          if(Nn)return tt==="compositionend"||!wo&&Ru(tt,st)?(tt=Eu(),Ci=po=dn=null,Nn=!1,tt):null;switch(tt){
            case"paste":default:return null;case"keypress":if(!(st.ctrlKey||st.altKey||st.metaKey)||st.ctrlKey&&st.altKey){
              if(st.char&&1<st.char.length)return st.char;if(st.which)return String.fromCharCode(st.which)
            }
            return null;case"compositionend":return Au&&st.locale!=="ko"?null:st.data
          }
        })(t,r))&&0<(S=Di(S,"onBeforeInput")).length&&(C=new Mu("onBeforeInput","beforeinput",null,r,C),A.push({
          event:C,listeners:S
        }),C.data=rt)
      }
      ec(A,e)
    })
  }
  function Rr(t,e,r){
    return{
      instance:t,
      listener:e,
      currentTarget:r
    }
  }
  function Di(t,e){
    for(var r=e+"Capture",a=[];t!==null;){
      var s=t,
      u=s.stateNode;
      s.tag===5&&u!==null&&(s=u,(u=gr(t,r))!=null&&a.unshift(Rr(t,u,s)),(u=gr(t,e))!=null&&a.push(Rr(t,u,s))),
      t=t.return
    }
    return a
  }
  function On(t){
    if(t===null)return null;
    do t=t.return;
    while(t&&t.tag!==5);
    return t||null
  }
  function rc(t,e,r,a,s){
    for(var u=e._reactName,p=[];r!==null&&r!==a;){
      var y=r,
      b=y.alternate,
      S=y.stateNode;
      if(b!==null&&b===a)break;
      y.tag===5&&S!==null&&(y=S,s?(b=gr(r,u))!=null&&p.unshift(Rr(r,b,y)):s||(b=gr(r,u))!=null&&p.push(Rr(r,b,y))),
      r=r.return
    }
    p.length!==0&&t.push({
      event:e,listeners:p
    })
  }
  var O0=/\r\n?/g,
  B0=/\u0000|\uFFFD/g;
  function ic(t){
    return(typeof t=="string"?t:""+t).replace(O0,`
`).replace(B0,"")
  }
  function Ri(t,e,r){
    if(e=ic(e),ic(t)!==e&&r)throw Error(o(425))
  }
  function Ni(){
    
  }
  var Ao=null,
  Vo=null;
  function Do(t,e){
    return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null
  }
  var Ro=typeof setTimeout=="function"?setTimeout:void 0,
  j0=typeof clearTimeout=="function"?clearTimeout:void 0,
  ac=typeof Promise=="function"?Promise:void 0,
  I0=typeof queueMicrotask=="function"?queueMicrotask:ac!==void 0?function(t){
    return ac.resolve(null).then(t).catch(U0)
  }
  :Ro;
  function U0(t){
    setTimeout(function(){
      throw t
    })
  }
  function No(t,e){
    var r=e,
    a=0;
    do{
      var s=r.nextSibling;
      if(t.removeChild(r),s&&s.nodeType===8)if((r=s.data)==="/$"){
        if(a===0)return t.removeChild(s),
        void Pr(e);
        a--
      }
      else r!=="$"&&r!=="$?"&&r!=="$!"||a++;
      r=s
    }
    while(r);
    Pr(e)
  }
  function Ke(t){
    for(;t!=null;t=t.nextSibling){
      var e=t.nodeType;
      if(e===1||e===3)break;
      if(e===8){
        if((e=t.data)==="$"||e==="$!"||e==="$?")break;
        if(e==="/$")return null
      }
    }
    return t
  }
  function oc(t){
    t=t.previousSibling;
    for(var e=0;t;){
      if(t.nodeType===8){
        var r=t.data;
        if(r==="$"||r==="$!"||r==="$?"){
          if(e===0)return t;
          e--
        }
        else r==="/$"&&e++
      }
      t=t.previousSibling
    }
    return null
  }
  var Bn=Math.random().toString(36).slice(2),
  we="__reactFiber$"+Bn,
  Nr="__reactProps$"+Bn,
  ze="__reactContainer$"+Bn,
  Fo="__reactEvents$"+Bn,
  H0="__reactListeners$"+Bn,
  W0="__reactHandles$"+Bn;
  function hn(t){
    var e=t[we];
    if(e)return e;
    for(var r=t.parentNode;r;){
      if(e=r[ze]||r[we]){
        if(r=e.alternate,e.child!==null||r!==null&&r.child!==null)for(t=oc(t);t!==null;){
          if(r=t[we])return r;
          t=oc(t)
        }
        return e
      }
      r=(t=r).parentNode
    }
    return null
  }
  function Fr(t){
    return!(t=t[we]||t[ze])||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t
  }
  function jn(t){
    if(t.tag===5||t.tag===6)return t.stateNode;
    throw Error(o(33))
  }
  function Fi(t){
    return t[Nr]||null
  }
  var _o=[],
  In=-1;
  function Qe(t){
    return{
      current:t
    }
  }
  function pt(t){
    0>In||(t.current=_o[In],_o[In]=null,In--)
  }
  function ct(t,e){
    In++,
    _o[In]=t.current,
    t.current=e
  }
  var Ye={
    
  },
  Dt=Qe(Ye),
  Ht=Qe(!1),
  fn=Ye;
  function Un(t,e){
    var r=t.type.contextTypes;
    if(!r)return Ye;
    var a=t.stateNode;
    if(a&&a.__reactInternalMemoizedUnmaskedChildContext===e)return a.__reactInternalMemoizedMaskedChildContext;
    var s,
    u={
      
    };
    for(s in r)u[s]=e[s];
    return a&&((t=t.stateNode).__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=u),
    u
  }
  function Xt(t){
    return(t=t.childContextTypes)!=null
  }
  function Oo(){
    pt(Ht),
    pt(Dt)
  }
  function sc(t,e,r){
    if(Dt.current!==Ye)throw Error(o(168));
    ct(Dt,e),
    ct(Ht,r)
  }
  function lc(t,e,r){
    var a=t.stateNode;
    if(e=e.childContextTypes,typeof a.getChildContext!="function")return r;
    for(var s in a=a.getChildContext())if(!(s in e))throw Error(o(108,Le(t)||"Unknown",s));
    return _({
      
    },r,a)
  }
  function _i(t){
    return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ye,
    fn=Dt.current,
    ct(Dt,t),
    ct(Ht,Ht.current),
    !0
  }
  function uc(t,e,r){
    var a=t.stateNode;
    if(!a)throw Error(o(169));
    r?(t=lc(t,e,fn),a.__reactInternalMemoizedMergedChildContext=t,pt(Ht),pt(Dt),ct(Dt,t)):pt(Ht),
    ct(Ht,r)
  }
  var Ae=null,
  Oi=!1,
  Bo=!1;
  function cc(t){
    Ae===null?Ae=[t]:Ae.push(t)
  }
  function Xe(){
    if(!Bo&&Ae!==null){
      Bo=!0;
      var t=0,
      e=ut;
      try{
        var r=Ae;
        for(ut=1;t<r.length;t++){
          var a=r[t];
          do a=a(!0);
          while(a!==null)
        }
        Ae=null,
        Oi=!1
      }
      catch(s){
        throw Ae!==null&&(Ae=Ae.slice(t+1)),
        hu(no,Xe),
        s
      }
      finally{
        ut=e,
        Bo=!1
      }
    }
    return null
  }
  var Hn=[],
  Wn=0,
  Bi=null,
  ji=0,
  ie=[],
  ae=0,
  pn=null,
  xe=1,
  Ve="";
  function mn(t,e){
    Hn[Wn++]=ji,
    Hn[Wn++]=Bi,
    Bi=t,
    ji=e
  }
  function dc(t,e,r){
    ie[ae++]=xe,
    ie[ae++]=Ve,
    ie[ae++]=pn,
    pn=t;
    var a=xe;
    t=Ve;
    var s=32-he(a)-1;
    a&=~(1<<s),
    r+=1;
    var u=32-he(e)+s;
    if(30<u){
      var p=s-s%5;
      u=(a&(1<<p)-1).toString(32),
      a>>=p,
      s-=p,
      xe=1<<32-he(e)+s|r<<s|a,
      Ve=u+t
    }
    else xe=1<<u|r<<s|a,
    Ve=t
  }
  function jo(t){
    t.return!==null&&(mn(t,1),dc(t,1,0))
  }
  function Io(t){
    for(;t===Bi;)Bi=Hn[--Wn],
    Hn[Wn]=null,
    ji=Hn[--Wn],
    Hn[Wn]=null;
    for(;t===pn;)pn=ie[--ae],
    ie[ae]=null,
    Ve=ie[--ae],
    ie[ae]=null,
    xe=ie[--ae],
    ie[ae]=null
  }
  var Zt=null,
  qt=null,
  mt=!1,
  pe=null;
  function hc(t,e){
    var r=ue(5,null,null,0);
    r.elementType="DELETED",
    r.stateNode=e,
    r.return=t,
    (e=t.deletions)===null?(t.deletions=[r],t.flags|=16):e.push(r)
  }
  function fc(t,e){
    switch(t.tag){
      case 5:var r=t.type;
      return(e=e.nodeType!==1||r.toLowerCase()!==e.nodeName.toLowerCase()?null:e)!==null&&(t.stateNode=e,Zt=t,qt=Ke(e.firstChild),!0);
      case 6:return(e=t.pendingProps===""||e.nodeType!==3?null:e)!==null&&(t.stateNode=e,Zt=t,qt=null,!0);
      case 13:return(e=e.nodeType!==8?null:e)!==null&&(r=pn!==null?{
        id:xe,overflow:Ve
      }
      :null,t.memoizedState={
        dehydrated:e,treeContext:r,retryLane:1073741824
      },(r=ue(18,null,null,0)).stateNode=e,r.return=t,t.child=r,Zt=t,qt=null,!0);
      default:return!1
    }
  }
  function Uo(t){
    return!(!(1&t.mode)||128&t.flags)
  }
  function Ho(t){
    if(mt){
      var e=qt;
      if(e){
        var r=e;
        if(!fc(t,e)){
          if(Uo(t))throw Error(o(418));
          e=Ke(r.nextSibling);
          var a=Zt;
          e&&fc(t,e)?hc(a,r):(t.flags=-4097&t.flags|2,mt=!1,Zt=t)
        }
      }
      else{
        if(Uo(t))throw Error(o(418));
        t.flags=-4097&t.flags|2,
        mt=!1,
        Zt=t
      }
    }
  }
  function pc(t){
    for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;
    Zt=t
  }
  function Ii(t){
    if(t!==Zt)return!1;
    if(!mt)return pc(t),
    mt=!0,
    !1;
    var e;
    if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=(e=t.type)!=="head"&&e!=="body"&&!Do(t.type,t.memoizedProps)),e&&(e=qt)){
      if(Uo(t))throw mc(),
      Error(o(418));
      for(;e;)hc(t,e),
      e=Ke(e.nextSibling)
    }
    if(pc(t),t.tag===13){
      if(!(t=(t=t.memoizedState)!==null?t.dehydrated:null))throw Error(o(317));
      t:{
        for(t=t.nextSibling,e=0;t;){
          if(t.nodeType===8){
            var r=t.data;
            if(r==="/$"){
              if(e===0){
                qt=Ke(t.nextSibling);
                break t
              }
              e--
            }
            else r!=="$"&&r!=="$!"&&r!=="$?"||e++
          }
          t=t.nextSibling
        }
        qt=null
      }
    }
    else qt=Zt?Ke(t.stateNode.nextSibling):null;
    return!0
  }
  function mc(){
    for(var t=qt;t;)t=Ke(t.nextSibling)
  }
  function $n(){
    qt=Zt=null,
    mt=!1
  }
  function Wo(t){
    pe===null?pe=[t]:pe.push(t)
  }
  var $0=R.ReactCurrentBatchConfig;
  function _r(t,e,r){
    if((t=r.ref)!==null&&typeof t!="function"&&typeof t!="object"){
      if(r._owner){
        if(r=r._owner){
          if(r.tag!==1)throw Error(o(309));
          var a=r.stateNode
        }
        if(!a)throw Error(o(147,t));
        var s=a,
        u=""+t;
        return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===u?e.ref:(e=function(p){
          var y=s.refs;p===null?delete y[u]:y[u]=p
        },e._stringRef=u,e)
      }
      if(typeof t!="string")throw Error(o(284));
      if(!r._owner)throw Error(o(290,t))
    }
    return t
  }
  function Ui(t,e){
    throw t=Object.prototype.toString.call(e),
    Error(o(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))
  }
  function gc(t){
    return(0,t._init)(t._payload)
  }
  function vc(t){
    function e(z,k){
      if(t){
        var T=z.deletions;
        T===null?(z.deletions=[k],z.flags|=16):T.push(k)
      }
    }
    function r(z,k){
      if(!t)return null;
      for(;k!==null;)e(z,k),
      k=k.sibling;
      return null
    }
    function a(z,k){
      for(z=new Map;k!==null;)k.key!==null?z.set(k.key,k):z.set(k.index,k),
      k=k.sibling;
      return z
    }
    function s(z,k){
      return(z=an(z,k)).index=0,
      z.sibling=null,
      z
    }
    function u(z,k,T){
      return z.index=T,
      t?(T=z.alternate)!==null?(T=T.index)<k?(z.flags|=2,k):T:(z.flags|=2,k):(z.flags|=1048576,k)
    }
    function p(z){
      return t&&z.alternate===null&&(z.flags|=2),
      z
    }
    function y(z,k,T,D){
      return k===null||k.tag!==6?((k=Ds(T,z.mode,D)).return=z,k):((k=s(k,T)).return=z,k)
    }
    function b(z,k,T,D){
      var W=T.type;
      return W===K?C(z,k,T.props.children,D,T.key):k!==null&&(k.elementType===W||typeof W=="object"&&W!==null&&W.$$typeof===lt&&gc(W)===k.type)?((D=s(k,T.props)).ref=_r(z,k,T),D.return=z,D):((D=ha(T.type,T.key,T.props,null,z.mode,D)).ref=_r(z,k,T),D.return=z,D)
    }
    function S(z,k,T,D){
      return k===null||k.tag!==4||k.stateNode.containerInfo!==T.containerInfo||k.stateNode.implementation!==T.implementation?((k=Rs(T,z.mode,D)).return=z,k):((k=s(k,T.children||[])).return=z,k)
    }
    function C(z,k,T,D,W){
      return k===null||k.tag!==7?((k=kn(T,z.mode,D,W)).return=z,k):((k=s(k,T)).return=z,k)
    }
    function A(z,k,T){
      if(typeof k=="string"&&k!==""||typeof k=="number")return(k=Ds(""+k,z.mode,T)).return=z,
      k;
      if(typeof k=="object"&&k!==null){
        switch(k.$$typeof){
          case j:return(T=ha(k.type,k.key,k.props,null,z.mode,T)).ref=_r(z,null,k),
          T.return=z,
          T;
          case B:return(k=Rs(k,z.mode,T)).return=z,
          k;
          case lt:return A(z,(0,k._init)(k._payload),T)
        }
        if(fr(k)||Et(k))return(k=kn(k,z.mode,T,null)).return=z,
        k;
        Ui(z,k)
      }
      return null
    }
    function L(z,k,T,D){
      var W=k!==null?k.key:null;
      if(typeof T=="string"&&T!==""||typeof T=="number")return W!==null?null:y(z,k,""+T,D);
      if(typeof T=="object"&&T!==null){
        switch(T.$$typeof){
          case j:return T.key===W?b(z,k,T,D):null;
          case B:return T.key===W?S(z,k,T,D):null;
          case lt:return L(z,k,(W=T._init)(T._payload),D)
        }
        if(fr(T)||Et(T))return W!==null?null:C(z,k,T,D,null);
        Ui(z,T)
      }
      return null
    }
    function V(z,k,T,D,W){
      if(typeof D=="string"&&D!==""||typeof D=="number")return y(k,z=z.get(T)||null,""+D,W);
      if(typeof D=="object"&&D!==null){
        switch(D.$$typeof){
          case j:return b(k,z=z.get(D.key===null?T:D.key)||null,D,W);
          case B:return S(k,z=z.get(D.key===null?T:D.key)||null,D,W);
          case lt:return V(z,k,T,(0,D._init)(D._payload),W)
        }
        if(fr(D)||Et(D))return C(k,z=z.get(T)||null,D,W,null);
        Ui(k,D)
      }
      return null
    }
    function N(z,k,T,D){
      for(var W=null,et=null,U=k,rt=k=0,J=null;U!==null&&rt<T.length;rt++){
        U.index>rt?(J=U,U=null):J=U.sibling;
        var tt=L(z,U,T[rt],D);
        if(tt===null){
          U===null&&(U=J);
          break
        }
        t&&U&&tt.alternate===null&&e(z,U),
        k=u(tt,k,rt),
        et===null?W=tt:et.sibling=tt,
        et=tt,
        U=J
      }
      if(rt===T.length)return r(z,U),
      mt&&mn(z,rt),
      W;
      if(U===null){
        for(;rt<T.length;rt++)(U=A(z,T[rt],D))!==null&&(k=u(U,k,rt),et===null?W=U:et.sibling=U,et=U);
        return mt&&mn(z,rt),
        W
      }
      for(U=a(z,U);rt<T.length;rt++)(J=V(U,z,rt,T[rt],D))!==null&&(t&&J.alternate!==null&&U.delete(J.key===null?rt:J.key),k=u(J,k,rt),et===null?W=J:et.sibling=J,et=J);
      return t&&U.forEach(function(st){
        return e(z,st)
      }),
      mt&&mn(z,rt),
      W
    }
    function O(z,k,T,D){
      var W=Et(T);
      if(typeof W!="function")throw Error(o(150));
      if((T=W.call(T))==null)throw Error(o(151));
      for(var et=W=null,U=k,rt=k=0,J=null,tt=T.next();U!==null&&!tt.done;rt++,tt=T.next()){
        U.index>rt?(J=U,U=null):J=U.sibling;
        var st=L(z,U,tt.value,D);
        if(st===null){
          U===null&&(U=J);
          break
        }
        t&&U&&st.alternate===null&&e(z,U),
        k=u(st,k,rt),
        et===null?W=st:et.sibling=st,
        et=st,
        U=J
      }
      if(tt.done)return r(z,U),
      mt&&mn(z,rt),
      W;
      if(U===null){
        for(;!tt.done;rt++,tt=T.next())(tt=A(z,tt.value,D))!==null&&(k=u(tt,k,rt),et===null?W=tt:et.sibling=tt,et=tt);
        return mt&&mn(z,rt),
        W
      }
      for(U=a(z,U);!tt.done;rt++,tt=T.next())(tt=V(U,z,rt,tt.value,D))!==null&&(t&&tt.alternate!==null&&U.delete(tt.key===null?rt:tt.key),k=u(tt,k,rt),et===null?W=tt:et.sibling=tt,et=tt);
      return t&&U.forEach(function(nr){
        return e(z,nr)
      }),
      mt&&mn(z,rt),
      W
    }
    return function z(k,T,D,W){
      if(typeof D=="object"&&D!==null&&D.type===K&&D.key===null&&(D=D.props.children),typeof D=="object"&&D!==null){
        switch(D.$$typeof){
          case j:t:{
            for(var et=D.key,U=T;U!==null;){
              if(U.key===et){
                if((et=D.type)===K){
                  if(U.tag===7){
                    r(k,U.sibling),
                    (T=s(U,D.props.children)).return=k,
                    k=T;
                    break t
                  }
                }
                else if(U.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===lt&&gc(et)===U.type){
                  r(k,U.sibling),
                  (T=s(U,D.props)).ref=_r(k,U,D),
                  T.return=k,
                  k=T;
                  break t
                }
                r(k,U);
                break
              }
              e(k,U),
              U=U.sibling
            }
            D.type===K?((T=kn(D.props.children,k.mode,W,D.key)).return=k,k=T):((W=ha(D.type,D.key,D.props,null,k.mode,W)).ref=_r(k,T,D),W.return=k,k=W)
          }
          return p(k);
          case B:t:{
            for(U=D.key;T!==null;){
              if(T.key===U){
                if(T.tag===4&&T.stateNode.containerInfo===D.containerInfo&&T.stateNode.implementation===D.implementation){
                  r(k,T.sibling),
                  (T=s(T,D.children||[])).return=k,
                  k=T;
                  break t
                }
                r(k,T);
                break
              }
              e(k,T),
              T=T.sibling
            }
            (T=Rs(D,k.mode,W)).return=k,
            k=T
          }
          return p(k);
          case lt:return z(k,T,(U=D._init)(D._payload),W)
        }
        if(fr(D))return N(k,T,D,W);
        if(Et(D))return O(k,T,D,W);
        Ui(k,D)
      }
      return typeof D=="string"&&D!==""||typeof D=="number"?(D=""+D,T!==null&&T.tag===6?(r(k,T.sibling),(T=s(T,D)).return=k,k=T):(r(k,T),(T=Ds(D,k.mode,W)).return=k,k=T),p(k)):r(k,T)
    }
  }
  var Kn=vc(!0),
  yc=vc(!1),
  Hi=Qe(null),
  Wi=null,
  Qn=null,
  $o=null;
  function Ko(){
    $o=Qn=Wi=null
  }
  function Qo(t){
    var e=Hi.current;
    pt(Hi),
    t._currentValue=e
  }
  function Yo(t,e,r){
    for(;t!==null;){
      var a=t.alternate;
      if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===r)break;
      t=t.return
    }
  }
  function Yn(t,e){
    Wi=t,
    $o=Qn=null,
    (t=t.dependencies)!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(Wt=!0),t.firstContext=null)
  }
  function oe(t){
    var e=t._currentValue;
    if($o!==t)if(t={
      context:t,memoizedValue:e,next:null
    },Qn===null){
      if(Wi===null)throw Error(o(308));
      Qn=t,
      Wi.dependencies={
        lanes:0,
        firstContext:t
      }
    }
    else Qn=Qn.next=t;
    return e
  }
  var gn=null;
  function Xo(t){
    gn===null?gn=[t]:gn.push(t)
  }
  function bc(t,e,r,a){
    var s=e.interleaved;
    return s===null?(r.next=r,Xo(e)):(r.next=s.next,s.next=r),
    e.interleaved=r,
    De(t,a)
  }
  function De(t,e){
    t.lanes|=e;
    var r=t.alternate;
    for(r!==null&&(r.lanes|=e),r=t,t=t.return;t!==null;)t.childLanes|=e,
    (r=t.alternate)!==null&&(r.childLanes|=e),
    r=t,
    t=t.return;
    return r.tag===3?r.stateNode:null
  }
  var Ze=!1;
  function Zo(t){
    t.updateQueue={
      baseState:t.memoizedState,
      firstBaseUpdate:null,
      lastBaseUpdate:null,
      shared:{
        pending:null,
        interleaved:null,
        lanes:0
      },
      effects:null
    }
  }
  function wc(t,e){
    t=t.updateQueue,
    e.updateQueue===t&&(e.updateQueue={
      baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects
    })
  }
  function Re(t,e){
    return{
      eventTime:t,
      lane:e,
      tag:0,
      payload:null,
      callback:null,
      next:null
    }
  }
  function qe(t,e,r){
    var a=t.updateQueue;
    if(a===null)return null;
    if(a=a.shared,2&ot){
      var s=a.pending;
      return s===null?e.next=e:(e.next=s.next,s.next=e),
      a.pending=e,
      De(t,r)
    }
    return(s=a.interleaved)===null?(e.next=e,Xo(a)):(e.next=s.next,s.next=e),
    a.interleaved=e,
    De(t,r)
  }
  function $i(t,e,r){
    if((e=e.updateQueue)!==null&&(e=e.shared,4194240&r)){
      var a=e.lanes;
      r|=a&=t.pendingLanes,
      e.lanes=r,
      lo(t,r)
    }
  }
  function xc(t,e){
    var r=t.updateQueue,
    a=t.alternate;
    if(a!==null&&r===(a=a.updateQueue)){
      var s=null,
      u=null;
      if((r=r.firstBaseUpdate)!==null){
        do{
          var p={
            eventTime:r.eventTime,
            lane:r.lane,
            tag:r.tag,
            payload:r.payload,
            callback:r.callback,
            next:null
          };
          u===null?s=u=p:u=u.next=p,
          r=r.next
        }
        while(r!==null);
        u===null?s=u=e:u=u.next=e
      }
      else s=u=e;
      return r={
        baseState:a.baseState,
        firstBaseUpdate:s,
        lastBaseUpdate:u,
        shared:a.shared,
        effects:a.effects
      },
      void(t.updateQueue=r)
    }
    (t=r.lastBaseUpdate)===null?r.firstBaseUpdate=e:t.next=e,
    r.lastBaseUpdate=e
  }
  function Ki(t,e,r,a){
    var s=t.updateQueue;
    Ze=!1;
    var u=s.firstBaseUpdate,
    p=s.lastBaseUpdate,
    y=s.shared.pending;
    if(y!==null){
      s.shared.pending=null;
      var b=y,
      S=b.next;
      b.next=null,
      p===null?u=S:p.next=S,
      p=b;
      var C=t.alternate;
      C!==null&&(y=(C=C.updateQueue).lastBaseUpdate)!==p&&(y===null?C.firstBaseUpdate=S:y.next=S,C.lastBaseUpdate=b)
    }
    if(u!==null){
      var A=s.baseState;
      for(p=0,C=S=b=null,y=u;;){
        var L=y.lane,
        V=y.eventTime;
        if((a&L)===L){
          C!==null&&(C=C.next={
            eventTime:V,lane:0,tag:y.tag,payload:y.payload,callback:y.callback,next:null
          });
          t:{
            var N=t,
            O=y;
            switch(L=e,V=r,O.tag){
              case 1:if(typeof(N=O.payload)=="function"){
                A=N.call(V,A,L);
                break t
              }
              A=N;
              break t;
              case 3:N.flags=-65537&N.flags|128;
              case 0:if((L=typeof(N=O.payload)=="function"?N.call(V,A,L):N)==null)break t;
              A=_({
                
              },A,L);
              break t;
              case 2:Ze=!0
            }
          }
          y.callback!==null&&y.lane!==0&&(t.flags|=64,(L=s.effects)===null?s.effects=[y]:L.push(y))
        }
        else V={
          eventTime:V,
          lane:L,
          tag:y.tag,
          payload:y.payload,
          callback:y.callback,
          next:null
        },
        C===null?(S=C=V,b=A):C=C.next=V,
        p|=L;
        if((y=y.next)===null){
          if((y=s.shared.pending)===null)break;
          y=(L=y).next,
          L.next=null,
          s.lastBaseUpdate=L,
          s.shared.pending=null
        }
      }
      if(C===null&&(b=A),s.baseState=b,s.firstBaseUpdate=S,s.lastBaseUpdate=C,(e=s.shared.interleaved)!==null){
        s=e;
        do p|=s.lane,
        s=s.next;
        while(s!==e)
      }
      else u===null&&(s.shared.lanes=0);
      bn|=p,
      t.lanes=p,
      t.memoizedState=A
    }
  }
  function kc(t,e,r){
    if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){
      var a=t[e],
      s=a.callback;
      if(s!==null){
        if(a.callback=null,a=r,typeof s!="function")throw Error(o(191,s));
        s.call(a)
      }
    }
  }
  var Or={
    
  },
  ke=Qe(Or),
  Br=Qe(Or),
  jr=Qe(Or);
  function vn(t){
    if(t===Or)throw Error(o(174));
    return t
  }
  function qo(t,e){
    switch(ct(jr,e),ct(Br,t),ct(ke,Or),t=e.nodeType){
      case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:$a(null,"");
      break;
      default:e=$a(e=(t=t===8?e.parentNode:e).namespaceURI||null,t=t.tagName)
    }
    pt(ke),
    ct(ke,e)
  }
  function Xn(){
    pt(ke),
    pt(Br),
    pt(jr)
  }
  function Sc(t){
    vn(jr.current);
    var e=vn(ke.current),
    r=$a(e,t.type);
    e!==r&&(ct(Br,t),ct(ke,r))
  }
  function Go(t){
    Br.current===t&&(pt(ke),pt(Br))
  }
  var yt=Qe(0);
  function Qi(t){
    for(var e=t;e!==null;){
      if(e.tag===13){
        var r=e.memoizedState;
        if(r!==null&&((r=r.dehydrated)===null||r.data==="$?"||r.data==="$!"))return e
      }
      else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){
        if(128&e.flags)return e
      }
      else if(e.child!==null){
        e.child.return=e,
        e=e.child;
        continue
      }
      if(e===t)break;
      for(;e.sibling===null;){
        if(e.return===null||e.return===t)return null;
        e=e.return
      }
      e.sibling.return=e.return,
      e=e.sibling
    }
    return null
  }
  var Jo=[];
  function ts(){
    for(var t=0;t<Jo.length;t++)Jo[t]._workInProgressVersionPrimary=null;
    Jo.length=0
  }
  var Yi=R.ReactCurrentDispatcher,
  es=R.ReactCurrentBatchConfig,
  yn=0,
  gt=null,
  Tt=null,
  Lt=null,
  Xi=!1,
  Ir=!1,
  Ur=0,
  K0=0;
  function Rt(){
    throw Error(o(321))
  }
  function ns(t,e){
    if(e===null)return!1;
    for(var r=0;r<e.length&&r<t.length;r++)if(!fe(t[r],e[r]))return!1;
    return!0
  }
  function rs(t,e,r,a,s,u){
    if(yn=u,gt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Yi.current=t===null||t.memoizedState===null?Z0:q0,t=r(a,s),Ir){
      u=0;
      do{
        if(Ir=!1,Ur=0,25<=u)throw Error(o(301));
        u+=1,
        Lt=Tt=null,
        e.updateQueue=null,
        Yi.current=G0,
        t=r(a,s)
      }
      while(Ir)
    }
    if(Yi.current=Gi,e=Tt!==null&&Tt.next!==null,yn=0,Lt=Tt=gt=null,Xi=!1,e)throw Error(o(300));
    return t
  }
  function is(){
    var t=Ur!==0;
    return Ur=0,
    t
  }
  function Se(){
    var t={
      memoizedState:null,
      baseState:null,
      baseQueue:null,
      queue:null,
      next:null
    };
    return Lt===null?gt.memoizedState=Lt=t:Lt=Lt.next=t,
    Lt
  }
  function se(){
    if(Tt===null){
      var t=gt.alternate;
      t=t!==null?t.memoizedState:null
    }
    else t=Tt.next;
    var e=Lt===null?gt.memoizedState:Lt.next;
    if(e!==null)Lt=e,
    Tt=t;
    else{
      if(t===null)throw Error(o(310));
      t={
        memoizedState:(Tt=t).memoizedState,
        baseState:Tt.baseState,
        baseQueue:Tt.baseQueue,
        queue:Tt.queue,
        next:null
      },
      Lt===null?gt.memoizedState=Lt=t:Lt=Lt.next=t
    }
    return Lt
  }
  function Hr(t,e){
    return typeof e=="function"?e(t):e
  }
  function as(t){
    var e=se(),
    r=e.queue;
    if(r===null)throw Error(o(311));
    r.lastRenderedReducer=t;
    var a=Tt,
    s=a.baseQueue,
    u=r.pending;
    if(u!==null){
      if(s!==null){
        var p=s.next;
        s.next=u.next,
        u.next=p
      }
      a.baseQueue=s=u,
      r.pending=null
    }
    if(s!==null){
      u=s.next,
      a=a.baseState;
      var y=p=null,
      b=null,
      S=u;
      do{
        var C=S.lane;
        if((yn&C)===C)b!==null&&(b=b.next={
          lane:0,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null
        }),
        a=S.hasEagerState?S.eagerState:t(a,S.action);
        else{
          var A={
            lane:C,
            action:S.action,
            hasEagerState:S.hasEagerState,
            eagerState:S.eagerState,
            next:null
          };
          b===null?(y=b=A,p=a):b=b.next=A,
          gt.lanes|=C,
          bn|=C
        }
        S=S.next
      }
      while(S!==null&&S!==u);
      b===null?p=a:b.next=y,
      fe(a,e.memoizedState)||(Wt=!0),
      e.memoizedState=a,
      e.baseState=p,
      e.baseQueue=b,
      r.lastRenderedState=a
    }
    if((t=r.interleaved)!==null){
      s=t;
      do u=s.lane,
      gt.lanes|=u,
      bn|=u,
      s=s.next;
      while(s!==t)
    }
    else s===null&&(r.lanes=0);
    return[e.memoizedState,r.dispatch]
  }
  function os(t){
    var e=se(),
    r=e.queue;
    if(r===null)throw Error(o(311));
    r.lastRenderedReducer=t;
    var a=r.dispatch,
    s=r.pending,
    u=e.memoizedState;
    if(s!==null){
      r.pending=null;
      var p=s=s.next;
      do u=t(u,p.action),
      p=p.next;
      while(p!==s);
      fe(u,e.memoizedState)||(Wt=!0),
      e.memoizedState=u,
      e.baseQueue===null&&(e.baseState=u),
      r.lastRenderedState=u
    }
    return[u,a]
  }
  function Cc(){
    
  }
  function Pc(t,e){
    var r=gt,
    a=se(),
    s=e(),
    u=!fe(a.memoizedState,s);
    if(u&&(a.memoizedState=s,Wt=!0),a=a.queue,ss(Lc.bind(null,r,a,t),[t]),a.getSnapshot!==e||u||Lt!==null&&1&Lt.memoizedState.tag){
      if(r.flags|=2048,Wr(9,Tc.bind(null,r,a,s,e),void 0,null),Mt===null)throw Error(o(349));
      30&yn||Ec(r,e,s)
    }
    return s
  }
  function Ec(t,e,r){
    t.flags|=16384,
    t={
      getSnapshot:e,
      value:r
    },
    (e=gt.updateQueue)===null?(e={
      lastEffect:null,stores:null
    },gt.updateQueue=e,e.stores=[t]):(r=e.stores)===null?e.stores=[t]:r.push(t)
  }
  function Tc(t,e,r,a){
    e.value=r,
    e.getSnapshot=a,
    Mc(e)&&zc(t)
  }
  function Lc(t,e,r){
    return r(function(){
      Mc(e)&&zc(t)
    })
  }
  function Mc(t){
    var e=t.getSnapshot;
    t=t.value;
    try{
      var r=e();
      return!fe(t,r)
    }
    catch{
      return!0
    }
  }
  function zc(t){
    var e=De(t,1);
    e!==null&&ge(e,t,1,-1)
  }
  function Ac(t){
    var e=Se();
    return typeof t=="function"&&(t=t()),
    e.memoizedState=e.baseState=t,
    t={
      pending:null,
      interleaved:null,
      lanes:0,
      dispatch:null,
      lastRenderedReducer:Hr,
      lastRenderedState:t
    },
    e.queue=t,
    t=t.dispatch=X0.bind(null,gt,t),
    [e.memoizedState,t]
  }
  function Wr(t,e,r,a){
    return t={
      tag:t,
      create:e,
      destroy:r,
      deps:a,
      next:null
    },
    (e=gt.updateQueue)===null?(e={
      lastEffect:null,stores:null
    },gt.updateQueue=e,e.lastEffect=t.next=t):(r=e.lastEffect)===null?e.lastEffect=t.next=t:(a=r.next,r.next=t,t.next=a,e.lastEffect=t),
    t
  }
  function Vc(){
    return se().memoizedState
  }
  function Zi(t,e,r,a){
    var s=Se();
    gt.flags|=t,
    s.memoizedState=Wr(1|e,r,void 0,a===void 0?null:a)
  }
  function qi(t,e,r,a){
    var s=se();
    a=a===void 0?null:a;
    var u=void 0;
    if(Tt!==null){
      var p=Tt.memoizedState;
      if(u=p.destroy,a!==null&&ns(a,p.deps))return void(s.memoizedState=Wr(e,r,u,a))
    }
    gt.flags|=t,
    s.memoizedState=Wr(1|e,r,u,a)
  }
  function Dc(t,e){
    return Zi(8390656,8,t,e)
  }
  function ss(t,e){
    return qi(2048,8,t,e)
  }
  function Rc(t,e){
    return qi(4,2,t,e)
  }
  function Nc(t,e){
    return qi(4,4,t,e)
  }
  function Fc(t,e){
    return typeof e=="function"?(t=t(),e(t),function(){
      e(null)
    }):e!=null?(t=t(),e.current=t,function(){
      e.current=null
    }):void 0
  }
  function _c(t,e,r){
    return r=r!=null?r.concat([t]):null,
    qi(4,4,Fc.bind(null,e,t),r)
  }
  function ls(){
    
  }
  function Oc(t,e){
    var r=se();
    e=e===void 0?null:e;
    var a=r.memoizedState;
    return a!==null&&e!==null&&ns(e,a[1])?a[0]:(r.memoizedState=[t,e],t)
  }
  function Bc(t,e){
    var r=se();
    e=e===void 0?null:e;
    var a=r.memoizedState;
    return a!==null&&e!==null&&ns(e,a[1])?a[0]:(t=t(),r.memoizedState=[t,e],t)
  }
  function jc(t,e,r){
    return 21&yn?(fe(r,e)||(r=gu(),gt.lanes|=r,bn|=r,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Wt=!0),t.memoizedState=r)
  }
  function Q0(t,e){
    var r=ut;
    ut=r!==0&&4>r?r:4,
    t(!0);
    var a=es.transition;
    es.transition={
      
    };
    try{
      t(!1),
      e()
    }
    finally{
      ut=r,
      es.transition=a
    }
  }
  function Ic(){
    return se().memoizedState
  }
  function Y0(t,e,r){
    var a=nn(t);
    r={
      lane:a,
      action:r,
      hasEagerState:!1,
      eagerState:null,
      next:null
    },
    Uc(t)?Hc(e,r):(r=bc(t,e,r,a))!==null&&(ge(r,t,a,It()),Wc(r,e,a))
  }
  function X0(t,e,r){
    var a=nn(t),
    s={
      lane:a,
      action:r,
      hasEagerState:!1,
      eagerState:null,
      next:null
    };
    if(Uc(t))Hc(e,s);
    else{
      var u=t.alternate;
      if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer)!==null)try{
        var p=e.lastRenderedState,
        y=u(p,r);
        if(s.hasEagerState=!0,s.eagerState=y,fe(y,p)){
          var b=e.interleaved;
          return b===null?(s.next=s,Xo(e)):(s.next=b.next,b.next=s),
          void(e.interleaved=s)
        }
      }
      catch{
        
      }
      (r=bc(t,e,s,a))!==null&&(ge(r,t,a,s=It()),Wc(r,e,a))
    }
  }
  function Uc(t){
    var e=t.alternate;
    return t===gt||e!==null&&e===gt
  }
  function Hc(t,e){
    Ir=Xi=!0;
    var r=t.pending;
    r===null?e.next=e:(e.next=r.next,r.next=e),
    t.pending=e
  }
  function Wc(t,e,r){
    if(4194240&r){
      var a=e.lanes;
      r|=a&=t.pendingLanes,
      e.lanes=r,
      lo(t,r)
    }
  }
  var Gi={
    readContext:oe,
    useCallback:Rt,
    useContext:Rt,
    useEffect:Rt,
    useImperativeHandle:Rt,
    useInsertionEffect:Rt,
    useLayoutEffect:Rt,
    useMemo:Rt,
    useReducer:Rt,
    useRef:Rt,
    useState:Rt,
    useDebugValue:Rt,
    useDeferredValue:Rt,
    useTransition:Rt,
    useMutableSource:Rt,
    useSyncExternalStore:Rt,
    useId:Rt,
    unstable_isNewReconciler:!1
  },
  Z0={
    readContext:oe,
    useCallback:function(t,e){
      return Se().memoizedState=[t,e===void 0?null:e],
      t
    },
    useContext:oe,
    useEffect:Dc,
    useImperativeHandle:function(t,e,r){
      return r=r!=null?r.concat([t]):null,
      Zi(4194308,4,Fc.bind(null,e,t),r)
    },
    useLayoutEffect:function(t,e){
      return Zi(4194308,4,t,e)
    },
    useInsertionEffect:function(t,e){
      return Zi(4,2,t,e)
    },
    useMemo:function(t,e){
      var r=Se();
      return e=e===void 0?null:e,
      t=t(),
      r.memoizedState=[t,e],
      t
    },
    useReducer:function(t,e,r){
      var a=Se();
      return e=r!==void 0?r(e):e,
      a.memoizedState=a.baseState=e,
      t={
        pending:null,
        interleaved:null,
        lanes:0,
        dispatch:null,
        lastRenderedReducer:t,
        lastRenderedState:e
      },
      a.queue=t,
      t=t.dispatch=Y0.bind(null,gt,t),
      [a.memoizedState,t]
    },
    useRef:function(t){
      return t={
        current:t
      },
      Se().memoizedState=t
    },
    useState:Ac,
    useDebugValue:ls,
    useDeferredValue:function(t){
      return Se().memoizedState=t
    },
    useTransition:function(){
      var t=Ac(!1),
      e=t[0];
      return t=Q0.bind(null,t[1]),
      Se().memoizedState=t,
      [e,t]
    },
    useMutableSource:function(){
      
    },
    useSyncExternalStore:function(t,e,r){
      var a=gt,
      s=Se();
      if(mt){
        if(r===void 0)throw Error(o(407));
        r=r()
      }
      else{
        if(r=e(),Mt===null)throw Error(o(349));
        30&yn||Ec(a,e,r)
      }
      s.memoizedState=r;
      var u={
        value:r,
        getSnapshot:e
      };
      return s.queue=u,
      Dc(Lc.bind(null,a,u,t),[t]),
      a.flags|=2048,
      Wr(9,Tc.bind(null,a,u,r,e),void 0,null),
      r
    },
    useId:function(){
      var t=Se(),
      e=Mt.identifierPrefix;
      if(mt){
        var r=Ve;
        e=":"+e+"R"+(r=(xe&~(1<<32-he(xe)-1)).toString(32)+r),
        0<(r=Ur++)&&(e+="H"+r.toString(32)),
        e+=":"
      }
      else e=":"+e+"r"+(r=K0++).toString(32)+":";
      return t.memoizedState=e
    },
    unstable_isNewReconciler:!1
  },
  q0={
    readContext:oe,
    useCallback:Oc,
    useContext:oe,
    useEffect:ss,
    useImperativeHandle:_c,
    useInsertionEffect:Rc,
    useLayoutEffect:Nc,
    useMemo:Bc,
    useReducer:as,
    useRef:Vc,
    useState:function(){
      return as(Hr)
    },
    useDebugValue:ls,
    useDeferredValue:function(t){
      return jc(se(),Tt.memoizedState,t)
    },
    useTransition:function(){
      return[as(Hr)[0],se().memoizedState]
    },
    useMutableSource:Cc,
    useSyncExternalStore:Pc,
    useId:Ic,
    unstable_isNewReconciler:!1
  },
  G0={
    readContext:oe,
    useCallback:Oc,
    useContext:oe,
    useEffect:ss,
    useImperativeHandle:_c,
    useInsertionEffect:Rc,
    useLayoutEffect:Nc,
    useMemo:Bc,
    useReducer:os,
    useRef:Vc,
    useState:function(){
      return os(Hr)
    },
    useDebugValue:ls,
    useDeferredValue:function(t){
      var e=se();
      return Tt===null?e.memoizedState=t:jc(e,Tt.memoizedState,t)
    },
    useTransition:function(){
      return[os(Hr)[0],se().memoizedState]
    },
    useMutableSource:Cc,
    useSyncExternalStore:Pc,
    useId:Ic,
    unstable_isNewReconciler:!1
  };
  function me(t,e){
    if(t&&t.defaultProps){
      for(var r in e=_({
        
      },e),t=t.defaultProps)e[r]===void 0&&(e[r]=t[r]);
      return e
    }
    return e
  }
  function us(t,e,r,a){
    r=(r=r(a,e=t.memoizedState))==null?e:_({
      
    },e,r),
    t.memoizedState=r,
    t.lanes===0&&(t.updateQueue.baseState=r)
  }
  var Ji={
    isMounted:function(t){
      return!!(t=t._reactInternals)&&cn(t)===t
    },
    enqueueSetState:function(t,e,r){
      t=t._reactInternals;
      var a=It(),
      s=nn(t),
      u=Re(a,s);
      u.payload=e,
      r!=null&&(u.callback=r),
      (e=qe(t,u,s))!==null&&(ge(e,t,s,a),$i(e,t,s))
    },
    enqueueReplaceState:function(t,e,r){
      t=t._reactInternals;
      var a=It(),
      s=nn(t),
      u=Re(a,s);
      u.tag=1,
      u.payload=e,
      r!=null&&(u.callback=r),
      (e=qe(t,u,s))!==null&&(ge(e,t,s,a),$i(e,t,s))
    },
    enqueueForceUpdate:function(t,e){
      t=t._reactInternals;
      var r=It(),
      a=nn(t),
      s=Re(r,a);
      s.tag=2,
      e!=null&&(s.callback=e),
      (e=qe(t,s,a))!==null&&(ge(e,t,a,r),$i(e,t,a))
    }
  };
  function $c(t,e,r,a,s,u,p){
    return typeof(t=t.stateNode).shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,p):!e.prototype||!e.prototype.isPureReactComponent||!zr(r,a)||!zr(s,u)
  }
  function Kc(t,e,r){
    var a=!1,
    s=Ye,
    u=e.contextType;
    return typeof u=="object"&&u!==null?u=oe(u):(s=Xt(e)?fn:Dt.current,u=(a=(a=e.contextTypes)!=null)?Un(t,s):Ye),
    e=new e(r,u),
    t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,
    e.updater=Ji,
    t.stateNode=e,
    e._reactInternals=t,
    a&&((t=t.stateNode).__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=u),
    e
  }
  function Qc(t,e,r,a){
    t=e.state,
    typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(r,a),
    typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(r,a),
    e.state!==t&&Ji.enqueueReplaceState(e,e.state,null)
  }
  function cs(t,e,r,a){
    var s=t.stateNode;
    s.props=r,
    s.state=t.memoizedState,
    s.refs={
      
    },
    Zo(t);
    var u=e.contextType;
    typeof u=="object"&&u!==null?s.context=oe(u):(u=Xt(e)?fn:Dt.current,s.context=Un(t,u)),
    s.state=t.memoizedState,
    typeof(u=e.getDerivedStateFromProps)=="function"&&(us(t,e,u,r),s.state=t.memoizedState),
    typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Ji.enqueueReplaceState(s,s.state,null),Ki(t,r,s,a),s.state=t.memoizedState),
    typeof s.componentDidMount=="function"&&(t.flags|=4194308)
  }
  function Zn(t,e){
    try{
      var r="",
      a=e;
      do r+=Ct(a),
      a=a.return;
      while(a);
      var s=r
    }
    catch(u){
      s=`
Error generating stack: `+u.message+`
`+u.stack
    }
    return{
      value:t,
      source:e,
      stack:s,
      digest:null
    }
  }
  function ds(t,e,r){
    return{
      value:t,
      source:null,
      stack:r??null,
      digest:e??null
    }
  }
  var J0=typeof WeakMap=="function"?WeakMap:Map;
  function Yc(t,e,r){
    (r=Re(-1,r)).tag=3,
    r.payload={
      element:null
    };
    var a=e.value;
    return r.callback=function(){
      oa||(oa=!0,Ps=a)
    },
    r
  }
  function Xc(t,e,r){
    (r=Re(-1,r)).tag=3;
    var a=t.type.getDerivedStateFromError;
    if(typeof a=="function"){
      var s=e.value;
      r.payload=function(){
        return a(s)
      },
      r.callback=function(){
        
      }
    }
    var u=t.stateNode;
    return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){
      typeof a!="function"&&(tn===null?tn=new Set([this]):tn.add(this));var p=e.stack;this.componentDidCatch(e.value,{
        componentStack:p!==null?p:""
      })
    }),
    r
  }
  function Zc(t,e,r){
    var a=t.pingCache;
    if(a===null){
      a=t.pingCache=new J0;
      var s=new Set;
      a.set(e,s)
    }
    else(s=a.get(e))===void 0&&(s=new Set,a.set(e,s));
    s.has(r)||(s.add(r),t=lp.bind(null,t,e,r),e.then(t,t))
  }
  function qc(t){
    do{
      var e;
      if((e=t.tag===13)&&(e=(e=t.memoizedState)===null||e.dehydrated!==null),e)return t;
      t=t.return
    }
    while(t!==null);
    return null
  }
  function Gc(t,e,r,a,s){
    return 1&t.mode?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:((e=Re(-1,1)).tag=2,qe(r,e,1))),r.lanes|=1),t)
  }
  var tp=R.ReactCurrentOwner,
  Wt=!1;
  function $t(t,e,r,a){
    e.child=t===null?yc(e,null,r,a):Kn(e,t.child,r,a)
  }
  function Jc(t,e,r,a,s){
    r=r.render;
    var u=e.ref;
    return Yn(e,s),
    a=rs(t,e,r,a,u,s),
    r=is(),
    t===null||Wt?(mt&&r&&jo(e),e.flags|=1,$t(t,e,a,s),e.child):(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Ne(t,e,s))
  }
  function td(t,e,r,a,s){
    if(t===null){
      var u=r.type;
      return typeof u!="function"||Vs(u)||u.defaultProps!==void 0||r.compare!==null||r.defaultProps!==void 0?((t=ha(r.type,null,a,e,e.mode,s)).ref=e.ref,t.return=e,e.child=t):(e.tag=15,e.type=u,ed(t,e,u,a,s))
    }
    if(u=t.child,(t.lanes&s)===0){
      var p=u.memoizedProps;
      if((r=(r=r.compare)!==null?r:zr)(p,a)&&t.ref===e.ref)return Ne(t,e,s)
    }
    return e.flags|=1,
    (t=an(u,a)).ref=e.ref,
    t.return=e,
    e.child=t
  }
  function ed(t,e,r,a,s){
    if(t!==null){
      var u=t.memoizedProps;
      if(zr(u,a)&&t.ref===e.ref){
        if(Wt=!1,e.pendingProps=a=u,(t.lanes&s)===0)return e.lanes=t.lanes,
        Ne(t,e,s);
        131072&t.flags&&(Wt=!0)
      }
    }
    return hs(t,e,r,a,s)
  }
  function nd(t,e,r){
    var a=e.pendingProps,
    s=a.children,
    u=t!==null?t.memoizedState:null;
    if(a.mode==="hidden")if(1&e.mode){
      if(!(1073741824&r))return t=u!==null?u.baseLanes|r:r,
      e.lanes=e.childLanes=1073741824,
      e.memoizedState={
        baseLanes:t,
        cachePool:null,
        transitions:null
      },
      e.updateQueue=null,
      ct(Gn,Gt),
      Gt|=t,
      null;
      e.memoizedState={
        baseLanes:0,
        cachePool:null,
        transitions:null
      },
      a=u!==null?u.baseLanes:r,
      ct(Gn,Gt),
      Gt|=a
    }
    else e.memoizedState={
      baseLanes:0,
      cachePool:null,
      transitions:null
    },
    ct(Gn,Gt),
    Gt|=r;
    else u!==null?(a=u.baseLanes|r,e.memoizedState=null):a=r,
    ct(Gn,Gt),
    Gt|=a;
    return $t(t,e,s,r),
    e.child
  }
  function rd(t,e){
    var r=e.ref;
    (t===null&&r!==null||t!==null&&t.ref!==r)&&(e.flags|=512,e.flags|=2097152)
  }
  function hs(t,e,r,a,s){
    var u=Xt(r)?fn:Dt.current;
    return u=Un(e,u),
    Yn(e,s),
    r=rs(t,e,r,a,u,s),
    a=is(),
    t===null||Wt?(mt&&a&&jo(e),e.flags|=1,$t(t,e,r,s),e.child):(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Ne(t,e,s))
  }
  function id(t,e,r,a,s){
    if(Xt(r)){
      var u=!0;
      _i(e)
    }
    else u=!1;
    if(Yn(e,s),e.stateNode===null)ea(t,e),
    Kc(e,r,a),
    cs(e,r,a,s),
    a=!0;
    else if(t===null){
      var p=e.stateNode,
      y=e.memoizedProps;
      p.props=y;
      var b=p.context,
      S=r.contextType;
      typeof S=="object"&&S!==null?S=oe(S):S=Un(e,S=Xt(r)?fn:Dt.current);
      var C=r.getDerivedStateFromProps,
      A=typeof C=="function"||typeof p.getSnapshotBeforeUpdate=="function";
      A||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(y!==a||b!==S)&&Qc(e,p,a,S),
      Ze=!1;
      var L=e.memoizedState;
      p.state=L,
      Ki(e,a,p,s),
      b=e.memoizedState,
      y!==a||L!==b||Ht.current||Ze?(typeof C=="function"&&(us(e,r,C,a),b=e.memoizedState),(y=Ze||$c(e,r,y,a,L,b,S))?(A||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(e.flags|=4194308)):(typeof p.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=b),p.props=a,p.state=b,p.context=S,a=y):(typeof p.componentDidMount=="function"&&(e.flags|=4194308),a=!1)
    }
    else{
      p=e.stateNode,
      wc(t,e),
      y=e.memoizedProps,
      S=e.type===e.elementType?y:me(e.type,y),
      p.props=S,
      A=e.pendingProps,
      L=p.context,
      typeof(b=r.contextType)=="object"&&b!==null?b=oe(b):b=Un(e,b=Xt(r)?fn:Dt.current);
      var V=r.getDerivedStateFromProps;
      (C=typeof V=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(y!==A||L!==b)&&Qc(e,p,a,b),
      Ze=!1,
      L=e.memoizedState,
      p.state=L,
      Ki(e,a,p,s);
      var N=e.memoizedState;
      y!==A||L!==N||Ht.current||Ze?(typeof V=="function"&&(us(e,r,V,a),N=e.memoizedState),(S=Ze||$c(e,r,S,a,L,N,b)||!1)?(C||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,N,b),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,N,b)),typeof p.componentDidUpdate=="function"&&(e.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof p.componentDidUpdate!="function"||y===t.memoizedProps&&L===t.memoizedState||(e.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&L===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=N),p.props=a,p.state=N,p.context=b,a=S):(typeof p.componentDidUpdate!="function"||y===t.memoizedProps&&L===t.memoizedState||(e.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&L===t.memoizedState||(e.flags|=1024),a=!1)
    }
    return fs(t,e,r,a,u,s)
  }
  function fs(t,e,r,a,s,u){
    rd(t,e);
    var p=!!(128&e.flags);
    if(!a&&!p)return s&&uc(e,r,!1),
    Ne(t,e,u);
    a=e.stateNode,
    tp.current=e;
    var y=p&&typeof r.getDerivedStateFromError!="function"?null:a.render();
    return e.flags|=1,
    t!==null&&p?(e.child=Kn(e,t.child,null,u),e.child=Kn(e,null,y,u)):$t(t,e,y,u),
    e.memoizedState=a.state,
    s&&uc(e,r,!0),
    e.child
  }
  function ad(t){
    var e=t.stateNode;
    e.pendingContext?sc(0,e.pendingContext,e.pendingContext!==e.context):e.context&&sc(0,e.context,!1),
    qo(t,e.containerInfo)
  }
  function od(t,e,r,a,s){
    return $n(),
    Wo(s),
    e.flags|=256,
    $t(t,e,r,a),
    e.child
  }
  var sd,
  ps,
  ld,
  ud,
  ms={
    dehydrated:null,
    treeContext:null,
    retryLane:0
  };
  function gs(t){
    return{
      baseLanes:t,
      cachePool:null,
      transitions:null
    }
  }
  function cd(t,e,r){
    var a,
    s=e.pendingProps,
    u=yt.current,
    p=!1,
    y=!!(128&e.flags);
    if((a=y)||(a=(t===null||t.memoizedState!==null)&&!!(2&u)),a?(p=!0,e.flags&=-129):t!==null&&t.memoizedState===null||(u|=1),ct(yt,1&u),t===null)return Ho(e),
    (t=e.memoizedState)!==null&&(t=t.dehydrated)!==null?(1&e.mode?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(y=s.children,t=s.fallback,p?(s=e.mode,p=e.child,y={
      mode:"hidden",children:y
    },1&s||p===null?p=fa(y,s,0,null):(p.childLanes=0,p.pendingProps=y),t=kn(t,s,r,null),p.return=e,t.return=e,p.sibling=t,e.child=p,e.child.memoizedState=gs(r),e.memoizedState=ms,t):vs(e,y));
    if((u=t.memoizedState)!==null&&(a=u.dehydrated)!==null)return(function(S,C,A,L,V,N,O){
      if(A)return 256&C.flags?(C.flags&=-257,ta(S,C,O,L=ds(Error(o(422))))):C.memoizedState!==null?(C.child=S.child,C.flags|=128,null):(N=L.fallback,V=C.mode,L=fa({
        mode:"visible",children:L.children
      },V,0,null),(N=kn(N,V,O,null)).flags|=2,L.return=C,N.return=C,L.sibling=N,C.child=L,1&C.mode&&Kn(C,S.child,null,O),C.child.memoizedState=gs(O),C.memoizedState=ms,N);if(!(1&C.mode))return ta(S,C,O,null);if(V.data==="$!"){
        if(L=V.nextSibling&&V.nextSibling.dataset)var z=L.dgst;return L=z,ta(S,C,O,L=ds(N=Error(o(419)),L,void 0))
      }
      if(z=(O&S.childLanes)!==0,Wt||z){
        if((L=Mt)!==null){
          switch(O&-O){
            case 4:V=2;break;case 16:V=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:V=32;break;case 536870912:V=268435456;break;default:V=0
          }
          (V=(V&(L.suspendedLanes|O))!==0?0:V)!==0&&V!==N.retryLane&&(N.retryLane=V,De(S,V),ge(L,S,V,-1))
        }
        return As(),ta(S,C,O,L=ds(Error(o(421))))
      }
      return V.data==="$?"?(C.flags|=128,C.child=S.child,C=up.bind(null,S),V._reactRetry=C,null):(S=N.treeContext,qt=Ke(V.nextSibling),Zt=C,mt=!0,pe=null,S!==null&&(ie[ae++]=xe,ie[ae++]=Ve,ie[ae++]=pn,xe=S.id,Ve=S.overflow,pn=C),C=vs(C,L.children),C.flags|=4096,C)
    })(t,e,y,s,a,u,r);
    if(p){
      p=s.fallback,
      y=e.mode,
      a=(u=t.child).sibling;
      var b={
        mode:"hidden",
        children:s.children
      };
      return 1&y||e.child===u?(s=an(u,b)).subtreeFlags=14680064&u.subtreeFlags:((s=e.child).childLanes=0,s.pendingProps=b,e.deletions=null),
      a!==null?p=an(a,p):(p=kn(p,y,r,null)).flags|=2,
      p.return=e,
      s.return=e,
      s.sibling=p,
      e.child=s,
      s=p,
      p=e.child,
      y=(y=t.child.memoizedState)===null?gs(r):{
        baseLanes:y.baseLanes|r,
        cachePool:null,
        transitions:y.transitions
      },
      p.memoizedState=y,
      p.childLanes=t.childLanes&~r,
      e.memoizedState=ms,
      s
    }
    return t=(p=t.child).sibling,
    s=an(p,{
      mode:"visible",children:s.children
    }),
    !(1&e.mode)&&(s.lanes=r),
    s.return=e,
    s.sibling=null,
    t!==null&&((r=e.deletions)===null?(e.deletions=[t],e.flags|=16):r.push(t)),
    e.child=s,
    e.memoizedState=null,
    s
  }
  function vs(t,e){
    return(e=fa({
      mode:"visible",children:e
    },t.mode,0,null)).return=t,
    t.child=e
  }
  function ta(t,e,r,a){
    return a!==null&&Wo(a),
    Kn(e,t.child,null,r),
    (t=vs(e,e.pendingProps.children)).flags|=2,
    e.memoizedState=null,
    t
  }
  function dd(t,e,r){
    t.lanes|=e;
    var a=t.alternate;
    a!==null&&(a.lanes|=e),
    Yo(t.return,e,r)
  }
  function ys(t,e,r,a,s){
    var u=t.memoizedState;
    u===null?t.memoizedState={
      isBackwards:e,
      rendering:null,
      renderingStartTime:0,
      last:a,
      tail:r,
      tailMode:s
    }
    :(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=r,u.tailMode=s)
  }
  function hd(t,e,r){
    var a=e.pendingProps,
    s=a.revealOrder,
    u=a.tail;
    if($t(t,e,a.children,r),2&(a=yt.current))a=1&a|2,
    e.flags|=128;
    else{
      if(t!==null&&128&t.flags)t:for(t=e.child;t!==null;){
        if(t.tag===13)t.memoizedState!==null&&dd(t,r,e);
        else if(t.tag===19)dd(t,r,e);
        else if(t.child!==null){
          t.child.return=t,
          t=t.child;
          continue
        }
        if(t===e)break t;
        for(;t.sibling===null;){
          if(t.return===null||t.return===e)break t;
          t=t.return
        }
        t.sibling.return=t.return,
        t=t.sibling
      }
      a&=1
    }
    if(ct(yt,a),1&e.mode)switch(s){
      case"forwards":for(r=e.child,s=null;r!==null;)(t=r.alternate)!==null&&Qi(t)===null&&(s=r),
      r=r.sibling;
      (r=s)===null?(s=e.child,e.child=null):(s=r.sibling,r.sibling=null),
      ys(e,!1,s,r,u);
      break;
      case"backwards":for(r=null,s=e.child,e.child=null;s!==null;){
        if((t=s.alternate)!==null&&Qi(t)===null){
          e.child=s;
          break
        }
        t=s.sibling,
        s.sibling=r,
        r=s,
        s=t
      }
      ys(e,!0,r,null,u);
      break;
      case"together":ys(e,!1,null,null,void 0);
      break;
      default:e.memoizedState=null
    }
    else e.memoizedState=null;
    return e.child
  }
  function ea(t,e){
    !(1&e.mode)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)
  }
  function Ne(t,e,r){
    if(t!==null&&(e.dependencies=t.dependencies),bn|=e.lanes,(r&e.childLanes)===0)return null;
    if(t!==null&&e.child!==t.child)throw Error(o(153));
    if(e.child!==null){
      for(r=an(t=e.child,t.pendingProps),e.child=r,r.return=e;t.sibling!==null;)t=t.sibling,
      (r=r.sibling=an(t,t.pendingProps)).return=e;
      r.sibling=null
    }
    return e.child
  }
  function $r(t,e){
    if(!mt)switch(t.tailMode){
      case"hidden":e=t.tail;
      for(var r=null;e!==null;)e.alternate!==null&&(r=e),
      e=e.sibling;
      r===null?t.tail=null:r.sibling=null;
      break;
      case"collapsed":r=t.tail;
      for(var a=null;r!==null;)r.alternate!==null&&(a=r),
      r=r.sibling;
      a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null
    }
  }
  function Bt(t){
    var e=t.alternate!==null&&t.alternate.child===t.child,
    r=0,
    a=0;
    if(e)for(var s=t.child;s!==null;)r|=s.lanes|s.childLanes,
    a|=14680064&s.subtreeFlags,
    a|=14680064&s.flags,
    s.return=t,
    s=s.sibling;
    else for(s=t.child;s!==null;)r|=s.lanes|s.childLanes,
    a|=s.subtreeFlags,
    a|=s.flags,
    s.return=t,
    s=s.sibling;
    return t.subtreeFlags|=a,
    t.childLanes=r,
    e
  }
  function ep(t,e,r){
    var a=e.pendingProps;
    switch(Io(e),e.tag){
      case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bt(e),
      null;
      case 1:case 17:return Xt(e.type)&&Oo(),
      Bt(e),
      null;
      case 3:return a=e.stateNode,
      Xn(),
      pt(Ht),
      pt(Dt),
      ts(),
      a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),
      t!==null&&t.child!==null||(Ii(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(256&e.flags)||(e.flags|=1024,pe!==null&&(Ls(pe),pe=null))),
      ps(t,e),
      Bt(e),
      null;
      case 5:Go(e);
      var s=vn(jr.current);
      if(r=e.type,t!==null&&e.stateNode!=null)ld(t,e,r,a,s),
      t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);
      else{
        if(!a){
          if(e.stateNode===null)throw Error(o(166));
          return Bt(e),
          null
        }
        if(t=vn(ke.current),Ii(e)){
          a=e.stateNode,
          r=e.type;
          var u=e.memoizedProps;
          switch(a[we]=e,a[Nr]=u,t=!!(1&e.mode),r){
            case"dialog":dt("cancel",a),
            dt("close",a);
            break;
            case"iframe":case"object":case"embed":dt("load",a);
            break;
            case"video":case"audio":for(s=0;s<Vr.length;s++)dt(Vr[s],a);
            break;
            case"source":dt("error",a);
            break;
            case"img":case"image":case"link":dt("error",a),
            dt("load",a);
            break;
            case"details":dt("toggle",a);
            break;
            case"input":Kl(a,u),
            dt("invalid",a);
            break;
            case"select":a._wrapperState={
              wasMultiple:!!u.multiple
            },
            dt("invalid",a);
            break;
            case"textarea":Xl(a,u),
            dt("invalid",a)
          }
          for(var p in Ya(r,u),s=null,u)if(u.hasOwnProperty(p)){
            var y=u[p];
            p==="children"?typeof y=="string"?a.textContent!==y&&(u.suppressHydrationWarning!==!0&&Ri(a.textContent,y,t),s=["children",y]):typeof y=="number"&&a.textContent!==""+y&&(u.suppressHydrationWarning!==!0&&Ri(a.textContent,y,t),s=["children",""+y]):c.hasOwnProperty(p)&&y!=null&&p==="onScroll"&&dt("scroll",a)
          }
          switch(r){
            case"input":Me(a),
            Yl(a,u,!0);
            break;
            case"textarea":Me(a),
            ql(a);
            break;
            case"select":case"option":break;
            default:typeof u.onClick=="function"&&(a.onclick=Ni)
          }
          a=s,
          e.updateQueue=a,
          a!==null&&(e.flags|=4)
        }
        else{
          p=s.nodeType===9?s:s.ownerDocument,
          t==="http://www.w3.org/1999/xhtml"&&(t=Gl(r)),
          t==="http://www.w3.org/1999/xhtml"?r==="script"?((t=p.createElement("div")).innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(r,{
            is:a.is
          }):(t=p.createElement(r),r==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,r),
          t[we]=e,
          t[Nr]=a,
          sd(t,e,!1,!1),
          e.stateNode=t;
          t:{
            switch(p=Xa(r,a),r){
              case"dialog":dt("cancel",t),
              dt("close",t),
              s=a;
              break;
              case"iframe":case"object":case"embed":dt("load",t),
              s=a;
              break;
              case"video":case"audio":for(s=0;s<Vr.length;s++)dt(Vr[s],t);
              s=a;
              break;
              case"source":dt("error",t),
              s=a;
              break;
              case"img":case"image":case"link":dt("error",t),
              dt("load",t),
              s=a;
              break;
              case"details":dt("toggle",t),
              s=a;
              break;
              case"input":Kl(t,a),
              s=Ia(t,a),
              dt("invalid",t);
              break;
              case"option":default:s=a;
              break;
              case"select":t._wrapperState={
                wasMultiple:!!a.multiple
              },
              s=_({
                
              },a,{
                value:void 0
              }),
              dt("invalid",t);
              break;
              case"textarea":Xl(t,a),
              s=Wa(t,a),
              dt("invalid",t)
            }
            for(u in Ya(r,s),y=s)if(y.hasOwnProperty(u)){
              var b=y[u];
              u==="style"?eu(t,b):u==="dangerouslySetInnerHTML"?(b=b?b.__html:void 0)!=null&&Jl(t,b):u==="children"?typeof b=="string"?(r!=="textarea"||b!=="")&&pr(t,b):typeof b=="number"&&pr(t,""+b):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(c.hasOwnProperty(u)?b!=null&&u==="onScroll"&&dt("scroll",t):b!=null&&F(t,u,b,p))
            }
            switch(r){
              case"input":Me(t),
              Yl(t,a,!1);
              break;
              case"textarea":Me(t),
              ql(t);
              break;
              case"option":a.value!=null&&t.setAttribute("value",""+re(a.value));
              break;
              case"select":t.multiple=!!a.multiple,
              (u=a.value)!=null?zn(t,!!a.multiple,u,!1):a.defaultValue!=null&&zn(t,!!a.multiple,a.defaultValue,!0);
              break;
              default:typeof s.onClick=="function"&&(t.onclick=Ni)
            }
            switch(r){
              case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;
              break t;
              case"img":a=!0;
              break t;
              default:a=!1
            }
          }
          a&&(e.flags|=4)
        }
        e.ref!==null&&(e.flags|=512,e.flags|=2097152)
      }
      return Bt(e),
      null;
      case 6:if(t&&e.stateNode!=null)ud(t,e,t.memoizedProps,a);
      else{
        if(typeof a!="string"&&e.stateNode===null)throw Error(o(166));
        if(r=vn(jr.current),vn(ke.current),Ii(e)){
          if(a=e.stateNode,r=e.memoizedProps,a[we]=e,(u=a.nodeValue!==r)&&(t=Zt)!==null)switch(t.tag){
            case 3:Ri(a.nodeValue,r,!!(1&t.mode));
            break;
            case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ri(a.nodeValue,r,!!(1&t.mode))
          }
          u&&(e.flags|=4)
        }
        else(a=(r.nodeType===9?r:r.ownerDocument).createTextNode(a))[we]=e,
        e.stateNode=a
      }
      return Bt(e),
      null;
      case 13:if(pt(yt),a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){
        if(mt&&qt!==null&&1&e.mode&&!(128&e.flags))mc(),
        $n(),
        e.flags|=98560,
        u=!1;
        else if(u=Ii(e),a!==null&&a.dehydrated!==null){
          if(t===null){
            if(!u)throw Error(o(318));
            if(!(u=(u=e.memoizedState)!==null?u.dehydrated:null))throw Error(o(317));
            u[we]=e
          }
          else $n(),
          !(128&e.flags)&&(e.memoizedState=null),
          e.flags|=4;
          Bt(e),
          u=!1
        }
        else pe!==null&&(Ls(pe),pe=null),
        u=!0;
        if(!u)return 65536&e.flags?e:null
      }
      return 128&e.flags?(e.lanes=r,e):((a=a!==null)!=(t!==null&&t.memoizedState!==null)&&a&&(e.child.flags|=8192,1&e.mode&&(t===null||1&yt.current?Pt===0&&(Pt=3):As())),e.updateQueue!==null&&(e.flags|=4),Bt(e),null);
      case 4:return Xn(),
      ps(t,e),
      t===null&&Dr(e.stateNode.containerInfo),
      Bt(e),
      null;
      case 10:return Qo(e.type._context),
      Bt(e),
      null;
      case 19:if(pt(yt),(u=e.memoizedState)===null)return Bt(e),
      null;
      if(a=!!(128&e.flags),(p=u.rendering)===null)if(a)$r(u,!1);
      else{
        if(Pt!==0||t!==null&&128&t.flags)for(t=e.child;t!==null;){
          if((p=Qi(t))!==null){
            for(e.flags|=128,$r(u,!1),(a=p.updateQueue)!==null&&(e.updateQueue=a,e.flags|=4),e.subtreeFlags=0,a=r,r=e.child;r!==null;)t=a,
            (u=r).flags&=14680066,
            (p=u.alternate)===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{
              lanes:t.lanes,firstContext:t.firstContext
            }),
            r=r.sibling;
            return ct(yt,1&yt.current|2),
            e.child
          }
          t=t.sibling
        }
        u.tail!==null&&kt()>Jn&&(e.flags|=128,a=!0,$r(u,!1),e.lanes=4194304)
      }
      else{
        if(!a)if((t=Qi(p))!==null){
          if(e.flags|=128,a=!0,(r=t.updateQueue)!==null&&(e.updateQueue=r,e.flags|=4),$r(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!mt)return Bt(e),
          null
        }
        else 2*kt()-u.renderingStartTime>Jn&&r!==1073741824&&(e.flags|=128,a=!0,$r(u,!1),e.lanes=4194304);
        u.isBackwards?(p.sibling=e.child,e.child=p):((r=u.last)!==null?r.sibling=p:e.child=p,u.last=p)
      }
      return u.tail!==null?(e=u.tail,u.rendering=e,u.tail=e.sibling,u.renderingStartTime=kt(),e.sibling=null,r=yt.current,ct(yt,a?1&r|2:1&r),e):(Bt(e),null);
      case 22:case 23:return zs(),
      a=e.memoizedState!==null,
      t!==null&&t.memoizedState!==null!==a&&(e.flags|=8192),
      a&&1&e.mode?1073741824&Gt&&(Bt(e),6&e.subtreeFlags&&(e.flags|=8192)):Bt(e),
      null;
      case 24:case 25:return null
    }
    throw Error(o(156,e.tag))
  }
  function np(t,e){
    switch(Io(e),e.tag){
      case 1:return Xt(e.type)&&Oo(),
      65536&(t=e.flags)?(e.flags=-65537&t|128,e):null;
      case 3:return Xn(),
      pt(Ht),
      pt(Dt),
      ts(),
      65536&(t=e.flags)&&!(128&t)?(e.flags=-65537&t|128,e):null;
      case 5:return Go(e),
      null;
      case 13:if(pt(yt),(t=e.memoizedState)!==null&&t.dehydrated!==null){
        if(e.alternate===null)throw Error(o(340));
        $n()
      }
      return 65536&(t=e.flags)?(e.flags=-65537&t|128,e):null;
      case 19:return pt(yt),
      null;
      case 4:return Xn(),
      null;
      case 10:return Qo(e.type._context),
      null;
      case 22:case 23:return zs(),
      null;
      default:return null
    }
  }
  sd=function(t,e){
    for(var r=e.child;r!==null;){
      if(r.tag===5||r.tag===6)t.appendChild(r.stateNode);
      else if(r.tag!==4&&r.child!==null){
        r.child.return=r,
        r=r.child;
        continue
      }
      if(r===e)break;
      for(;r.sibling===null;){
        if(r.return===null||r.return===e)return;
        r=r.return
      }
      r.sibling.return=r.return,
      r=r.sibling
    }
  },
  ps=function(){
    
  },
  ld=function(t,e,r,a){
    var s=t.memoizedProps;
    if(s!==a){
      t=e.stateNode,
      vn(ke.current);
      var u,
      p=null;
      switch(r){
        case"input":s=Ia(t,s),
        a=Ia(t,a),
        p=[];
        break;
        case"select":s=_({
          
        },s,{
          value:void 0
        }),
        a=_({
          
        },a,{
          value:void 0
        }),
        p=[];
        break;
        case"textarea":s=Wa(t,s),
        a=Wa(t,a),
        p=[];
        break;
        default:typeof s.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Ni)
      }
      for(S in Ya(r,a),r=null,s)if(!a.hasOwnProperty(S)&&s.hasOwnProperty(S)&&s[S]!=null)if(S==="style"){
        var y=s[S];
        for(u in y)y.hasOwnProperty(u)&&(r||(r={
          
        }),r[u]="")
      }
      else S!=="dangerouslySetInnerHTML"&&S!=="children"&&S!=="suppressContentEditableWarning"&&S!=="suppressHydrationWarning"&&S!=="autoFocus"&&(c.hasOwnProperty(S)?p||(p=[]):(p=p||[]).push(S,null));
      for(S in a){
        var b=a[S];
        if(y=s?.[S],a.hasOwnProperty(S)&&b!==y&&(b!=null||y!=null))if(S==="style")if(y){
          for(u in y)!y.hasOwnProperty(u)||b&&b.hasOwnProperty(u)||(r||(r={
            
          }),r[u]="");
          for(u in b)b.hasOwnProperty(u)&&y[u]!==b[u]&&(r||(r={
            
          }),r[u]=b[u])
        }
        else r||(p||(p=[]),p.push(S,r)),
        r=b;
        else S==="dangerouslySetInnerHTML"?(b=b?b.__html:void 0,y=y?y.__html:void 0,b!=null&&y!==b&&(p=p||[]).push(S,b)):S==="children"?typeof b!="string"&&typeof b!="number"||(p=p||[]).push(S,""+b):S!=="suppressContentEditableWarning"&&S!=="suppressHydrationWarning"&&(c.hasOwnProperty(S)?(b!=null&&S==="onScroll"&&dt("scroll",t),p||y===b||(p=[])):(p=p||[]).push(S,b))
      }
      r&&(p=p||[]).push("style",r);
      var S=p;
      (e.updateQueue=S)&&(e.flags|=4)
    }
  },
  ud=function(t,e,r,a){
    r!==a&&(e.flags|=4)
  };
  var na=!1,
  Nt=!1,
  rp=typeof WeakSet=="function"?WeakSet:Set,
  $=null;
  function qn(t,e){
    var r=t.ref;
    if(r!==null)if(typeof r=="function")try{
      r(null)
    }
    catch(a){
      bt(t,e,a)
    }
    else r.current=null
  }
  function fd(t,e,r){
    try{
      r()
    }
    catch(a){
      bt(t,e,a)
    }
  }
  var pd=!1;
  function Kr(t,e,r){
    var a=e.updateQueue;
    if((a=a!==null?a.lastEffect:null)!==null){
      var s=a=a.next;
      do{
        if((s.tag&t)===t){
          var u=s.destroy;
          s.destroy=void 0,
          u!==void 0&&fd(e,r,u)
        }
        s=s.next
      }
      while(s!==a)
    }
  }
  function ra(t,e){
    if((e=(e=e.updateQueue)!==null?e.lastEffect:null)!==null){
      var r=e=e.next;
      do{
        if((r.tag&t)===t){
          var a=r.create;
          r.destroy=a()
        }
        r=r.next
      }
      while(r!==e)
    }
  }
  function bs(t){
    var e=t.ref;
    if(e!==null){
      var r=t.stateNode;
      t.tag,
      t=r,
      typeof e=="function"?e(t):e.current=t
    }
  }
  function md(t){
    var e=t.alternate;
    e!==null&&(t.alternate=null,md(e)),
    t.child=null,
    t.deletions=null,
    t.sibling=null,
    t.tag===5&&(e=t.stateNode)!==null&&(delete e[we],delete e[Nr],delete e[Fo],delete e[H0],delete e[W0]),
    t.stateNode=null,
    t.return=null,
    t.dependencies=null,
    t.memoizedProps=null,
    t.memoizedState=null,
    t.pendingProps=null,
    t.stateNode=null,
    t.updateQueue=null
  }
  function gd(t){
    return t.tag===5||t.tag===3||t.tag===4
  }
  function vd(t){
    t:for(;;){
      for(;t.sibling===null;){
        if(t.return===null||gd(t.return))return null;
        t=t.return
      }
      for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){
        if(2&t.flags||t.child===null||t.tag===4)continue t;
        t.child.return=t,
        t=t.child
      }
      if(!(2&t.flags))return t.stateNode
    }
  }
  function ws(t,e,r){
    var a=t.tag;
    if(a===5||a===6)t=t.stateNode,
    e?r.nodeType===8?r.parentNode.insertBefore(t,e):r.insertBefore(t,e):(r.nodeType===8?(e=r.parentNode).insertBefore(t,r):(e=r).appendChild(t),(r=r._reactRootContainer)!=null||e.onclick!==null||(e.onclick=Ni));
    else if(a!==4&&(t=t.child)!==null)for(ws(t,e,r),t=t.sibling;t!==null;)ws(t,e,r),
    t=t.sibling
  }
  function xs(t,e,r){
    var a=t.tag;
    if(a===5||a===6)t=t.stateNode,
    e?r.insertBefore(t,e):r.appendChild(t);
    else if(a!==4&&(t=t.child)!==null)for(xs(t,e,r),t=t.sibling;t!==null;)xs(t,e,r),
    t=t.sibling
  }
  var jt=null,
  Ce=!1;
  function Ge(t,e,r){
    for(r=r.child;r!==null;)yd(t,e,r),
    r=r.sibling
  }
  function yd(t,e,r){
    if(be&&typeof be.onCommitFiberUnmount=="function")try{
      be.onCommitFiberUnmount(yi,r)
    }
    catch{
      
    }
    switch(r.tag){
      case 5:Nt||qn(r,e);
      case 6:var a=jt,
      s=Ce;
      jt=null,
      Ge(t,e,r),
      Ce=s,
      (jt=a)!==null&&(Ce?(t=jt,r=r.stateNode,t.nodeType===8?t.parentNode.removeChild(r):t.removeChild(r)):jt.removeChild(r.stateNode));
      break;
      case 18:jt!==null&&(Ce?(t=jt,r=r.stateNode,t.nodeType===8?No(t.parentNode,r):t.nodeType===1&&No(t,r),Pr(t)):No(jt,r.stateNode));
      break;
      case 4:a=jt,
      s=Ce,
      jt=r.stateNode.containerInfo,
      Ce=!0,
      Ge(t,e,r),
      jt=a,
      Ce=s;
      break;
      case 0:case 11:case 14:case 15:if(!Nt&&(a=r.updateQueue)!==null&&(a=a.lastEffect)!==null){
        s=a=a.next;
        do{
          var u=s,
          p=u.destroy;
          u=u.tag,
          p!==void 0&&(2&u||4&u)&&fd(r,e,p),
          s=s.next
        }
        while(s!==a)
      }
      Ge(t,e,r);
      break;
      case 1:if(!Nt&&(qn(r,e),typeof(a=r.stateNode).componentWillUnmount=="function"))try{
        a.props=r.memoizedProps,
        a.state=r.memoizedState,
        a.componentWillUnmount()
      }
      catch(y){
        bt(r,e,y)
      }
      Ge(t,e,r);
      break;
      case 21:Ge(t,e,r);
      break;
      case 22:1&r.mode?(Nt=(a=Nt)||r.memoizedState!==null,Ge(t,e,r),Nt=a):Ge(t,e,r);
      break;
      default:Ge(t,e,r)
    }
  }
  function bd(t){
    var e=t.updateQueue;
    if(e!==null){
      t.updateQueue=null;
      var r=t.stateNode;
      r===null&&(r=t.stateNode=new rp),
      e.forEach(function(a){
        var s=cp.bind(null,t,a);r.has(a)||(r.add(a),a.then(s,s))
      })
    }
  }
  function Pe(t,e){
    var r=e.deletions;
    if(r!==null)for(var a=0;a<r.length;a++){
      var s=r[a];
      try{
        var u=t,
        p=e,
        y=p;
        t:for(;y!==null;){
          switch(y.tag){
            case 5:jt=y.stateNode,
            Ce=!1;
            break t;
            case 3:case 4:jt=y.stateNode.containerInfo,
            Ce=!0;
            break t
          }
          y=y.return
        }
        if(jt===null)throw Error(o(160));
        yd(u,p,s),
        jt=null,
        Ce=!1;
        var b=s.alternate;
        b!==null&&(b.return=null),
        s.return=null
      }
      catch(S){
        bt(s,e,S)
      }
    }
    if(12854&e.subtreeFlags)for(e=e.child;e!==null;)wd(e,t),
    e=e.sibling
  }
  function wd(t,e){
    var r=t.alternate,
    a=t.flags;
    switch(t.tag){
      case 0:case 11:case 14:case 15:if(Pe(e,t),Fe(t),4&a){
        try{
          Kr(3,t,t.return),
          ra(3,t)
        }
        catch(O){
          bt(t,t.return,O)
        }
        try{
          Kr(5,t,t.return)
        }
        catch(O){
          bt(t,t.return,O)
        }
      }
      break;
      case 1:Pe(e,t),
      Fe(t),
      512&a&&r!==null&&qn(r,r.return);
      break;
      case 5:if(Pe(e,t),Fe(t),512&a&&r!==null&&qn(r,r.return),32&t.flags){
        var s=t.stateNode;
        try{
          pr(s,"")
        }
        catch(O){
          bt(t,t.return,O)
        }
      }
      if(4&a&&(s=t.stateNode)!=null){
        var u=t.memoizedProps,
        p=r!==null?r.memoizedProps:u,
        y=t.type,
        b=t.updateQueue;
        if(t.updateQueue=null,b!==null)try{
          y==="input"&&u.type==="radio"&&u.name!=null&&Ql(s,u),
          Xa(y,p);
          var S=Xa(y,u);
          for(p=0;p<b.length;p+=2){
            var C=b[p],
            A=b[p+1];
            C==="style"?eu(s,A):C==="dangerouslySetInnerHTML"?Jl(s,A):C==="children"?pr(s,A):F(s,C,A,S)
          }
          switch(y){
            case"input":Ua(s,u);
            break;
            case"textarea":Zl(s,u);
            break;
            case"select":var L=s._wrapperState.wasMultiple;
            s._wrapperState.wasMultiple=!!u.multiple;
            var V=u.value;
            V!=null?zn(s,!!u.multiple,V,!1):L!==!!u.multiple&&(u.defaultValue!=null?zn(s,!!u.multiple,u.defaultValue,!0):zn(s,!!u.multiple,u.multiple?[]:"",!1))
          }
          s[Nr]=u
        }
        catch(O){
          bt(t,t.return,O)
        }
      }
      break;
      case 6:if(Pe(e,t),Fe(t),4&a){
        if(t.stateNode===null)throw Error(o(162));
        s=t.stateNode,
        u=t.memoizedProps;
        try{
          s.nodeValue=u
        }
        catch(O){
          bt(t,t.return,O)
        }
      }
      break;
      case 3:if(Pe(e,t),Fe(t),4&a&&r!==null&&r.memoizedState.isDehydrated)try{
        Pr(e.containerInfo)
      }
      catch(O){
        bt(t,t.return,O)
      }
      break;
      case 4:default:Pe(e,t),
      Fe(t);
      break;
      case 13:Pe(e,t),
      Fe(t),
      8192&(s=t.child).flags&&(u=s.memoizedState!==null,s.stateNode.isHidden=u,!u||s.alternate!==null&&s.alternate.memoizedState!==null||(Cs=kt())),
      4&a&&bd(t);
      break;
      case 22:if(C=r!==null&&r.memoizedState!==null,1&t.mode?(Nt=(S=Nt)||C,Pe(e,t),Nt=S):Pe(e,t),Fe(t),8192&a){
        if(S=t.memoizedState!==null,(t.stateNode.isHidden=S)&&!C&&1&t.mode)for($=t,C=t.child;C!==null;){
          for(A=$=C;$!==null;){
            switch(V=(L=$).child,L.tag){
              case 0:case 11:case 14:case 15:Kr(4,L,L.return);
              break;
              case 1:qn(L,L.return);
              var N=L.stateNode;
              if(typeof N.componentWillUnmount=="function"){
                a=L,
                r=L.return;
                try{
                  e=a,
                  N.props=e.memoizedProps,
                  N.state=e.memoizedState,
                  N.componentWillUnmount()
                }
                catch(O){
                  bt(a,r,O)
                }
              }
              break;
              case 5:qn(L,L.return);
              break;
              case 22:if(L.memoizedState!==null){
                Sd(A);
                continue
              }
            }
            V!==null?(V.return=L,$=V):Sd(A)
          }
          C=C.sibling
        }
        t:for(C=null,A=t;;){
          if(A.tag===5){
            if(C===null){
              C=A;
              try{
                s=A.stateNode,
                S?typeof(u=s.style).setProperty=="function"?u.setProperty("display","none","important"):u.display="none":(y=A.stateNode,p=(b=A.memoizedProps.style)!=null&&b.hasOwnProperty("display")?b.display:null,y.style.display=tu("display",p))
              }
              catch(O){
                bt(t,t.return,O)
              }
            }
          }
          else if(A.tag===6){
            if(C===null)try{
              A.stateNode.nodeValue=S?"":A.memoizedProps
            }
            catch(O){
              bt(t,t.return,O)
            }
          }
          else if((A.tag!==22&&A.tag!==23||A.memoizedState===null||A===t)&&A.child!==null){
            A.child.return=A,
            A=A.child;
            continue
          }
          if(A===t)break t;
          for(;A.sibling===null;){
            if(A.return===null||A.return===t)break t;
            C===A&&(C=null),
            A=A.return
          }
          C===A&&(C=null),
          A.sibling.return=A.return,
          A=A.sibling
        }
      }
      break;
      case 19:Pe(e,t),
      Fe(t),
      4&a&&bd(t);
      case 21:
    }
  }
  function Fe(t){
    var e=t.flags;
    if(2&e){
      try{
        t:{
          for(var r=t.return;r!==null;){
            if(gd(r)){
              var a=r;
              break t
            }
            r=r.return
          }
          throw Error(o(160))
        }
        switch(a.tag){
          case 5:var s=a.stateNode;
          32&a.flags&&(pr(s,""),a.flags&=-33),
          xs(t,vd(t),s);
          break;
          case 3:case 4:var u=a.stateNode.containerInfo;
          ws(t,vd(t),u);
          break;
          default:throw Error(o(161))
        }
      }
      catch(p){
        bt(t,t.return,p)
      }
      t.flags&=-3
    }
    4096&e&&(t.flags&=-4097)
  }
  function ip(t,e,r){
    $=t,
    xd(t)
  }
  function xd(t,e,r){
    for(var a=!!(1&t.mode);$!==null;){
      var s=$,
      u=s.child;
      if(s.tag===22&&a){
        var p=s.memoizedState!==null||na;
        if(!p){
          var y=s.alternate,
          b=y!==null&&y.memoizedState!==null||Nt;
          y=na;
          var S=Nt;
          if(na=p,(Nt=b)&&!S)for($=s;$!==null;)b=(p=$).child,
          p.tag===22&&p.memoizedState!==null?Cd(s):b!==null?(b.return=p,$=b):Cd(s);
          for(;u!==null;)$=u,
          xd(u),
          u=u.sibling;
          $=s,
          na=y,
          Nt=S
        }
        kd(t)
      }
      else 8772&s.subtreeFlags&&u!==null?(u.return=s,$=u):kd(t)
    }
  }
  function kd(t){
    for(;$!==null;){
      var e=$;
      if(8772&e.flags){
        var r=e.alternate;
        try{
          if(8772&e.flags)switch(e.tag){
            case 0:case 11:case 15:Nt||ra(5,e);
            break;
            case 1:var a=e.stateNode;
            if(4&e.flags&&!Nt)if(r===null)a.componentDidMount();
            else{
              var s=e.elementType===e.type?r.memoizedProps:me(e.type,r.memoizedProps);
              a.componentDidUpdate(s,r.memoizedState,a.__reactInternalSnapshotBeforeUpdate)
            }
            var u=e.updateQueue;
            u!==null&&kc(e,u,a);
            break;
            case 3:var p=e.updateQueue;
            if(p!==null){
              if(r=null,e.child!==null)switch(e.child.tag){
                case 5:case 1:r=e.child.stateNode
              }
              kc(e,p,r)
            }
            break;
            case 5:var y=e.stateNode;
            if(r===null&&4&e.flags){
              r=y;
              var b=e.memoizedProps;
              switch(e.type){
                case"button":case"input":case"select":case"textarea":b.autoFocus&&r.focus();
                break;
                case"img":b.src&&(r.src=b.src)
              }
            }
            break;
            case 6:case 4:case 12:case 19:case 17:case 21:case 22:case 23:case 25:break;
            case 13:if(e.memoizedState===null){
              var S=e.alternate;
              if(S!==null){
                var C=S.memoizedState;
                if(C!==null){
                  var A=C.dehydrated;
                  A!==null&&Pr(A)
                }
              }
            }
            break;
            default:throw Error(o(163))
          }
          Nt||512&e.flags&&bs(e)
        }
        catch(L){
          bt(e,e.return,L)
        }
      }
      if(e===t){
        $=null;
        break
      }
      if((r=e.sibling)!==null){
        r.return=e.return,
        $=r;
        break
      }
      $=e.return
    }
  }
  function Sd(t){
    for(;$!==null;){
      var e=$;
      if(e===t){
        $=null;
        break
      }
      var r=e.sibling;
      if(r!==null){
        r.return=e.return,
        $=r;
        break
      }
      $=e.return
    }
  }
  function Cd(t){
    for(;$!==null;){
      var e=$;
      try{
        switch(e.tag){
          case 0:case 11:case 15:var r=e.return;
          try{
            ra(4,e)
          }
          catch(b){
            bt(e,r,b)
          }
          break;
          case 1:var a=e.stateNode;
          if(typeof a.componentDidMount=="function"){
            var s=e.return;
            try{
              a.componentDidMount()
            }
            catch(b){
              bt(e,s,b)
            }
          }
          var u=e.return;
          try{
            bs(e)
          }
          catch(b){
            bt(e,u,b)
          }
          break;
          case 5:var p=e.return;
          try{
            bs(e)
          }
          catch(b){
            bt(e,p,b)
          }
        }
      }
      catch(b){
        bt(e,e.return,b)
      }
      if(e===t){
        $=null;
        break
      }
      var y=e.sibling;
      if(y!==null){
        y.return=e.return,
        $=y;
        break
      }
      $=e.return
    }
  }
  var Pd,
  ap=Math.ceil,
  ia=R.ReactCurrentDispatcher,
  ks=R.ReactCurrentOwner,
  le=R.ReactCurrentBatchConfig,
  ot=0,
  Mt=null,
  St=null,
  zt=0,
  Gt=0,
  Gn=Qe(0),
  Pt=0,
  Qr=null,
  bn=0,
  aa=0,
  Ss=0,
  Yr=null,
  Jt=null,
  Cs=0,
  Jn=1/0,
  Je=null,
  oa=!1,
  Ps=null,
  tn=null,
  sa=!1,
  en=null,
  la=0,
  Xr=0,
  Es=null,
  ua=-1,
  ca=0;
  function It(){
    return 6&ot?kt():ua!==-1?ua:ua=kt()
  }
  function nn(t){
    return 1&t.mode?2&ot&&zt!==0?zt&-zt:$0.transition!==null?(ca===0&&(ca=gu()),ca):(t=ut)!==0?t:t=(t=window.event)===void 0?16:Pu(t.type):1
  }
  function ge(t,e,r,a){
    if(50<Xr)throw Xr=0,
    Es=null,
    Error(o(185));
    wr(t,r,a),
    2&ot&&t===Mt||(t===Mt&&(!(2&ot)&&(aa|=r),Pt===4&&rn(t,zt)),Kt(t,a),r===1&&ot===0&&!(1&e.mode)&&(Jn=kt()+500,Oi&&Xe()))
  }
  function Kt(t,e){
    var r=t.callbackNode;
    (function(s,u){
      for(var p=s.suspendedLanes,y=s.pingedLanes,b=s.expirationTimes,S=s.pendingLanes;0<S;){
        var C=31-he(S),A=1<<C,L=b[C];L===-1?(A&p)!==0&&(A&y)===0||(b[C]=o0(A,u)):L<=u&&(s.expiredLanes|=A),S&=~A
      }
    })(t,e);
    var a=bi(t,t===Mt?zt:0);
    if(a===0)r!==null&&fu(r),
    t.callbackNode=null,
    t.callbackPriority=0;
    else if(e=a&-a,t.callbackPriority!==e){
      if(r!=null&&fu(r),e===1)t.tag===0?(function(s){
        Oi=!0,cc(s)
      })(Td.bind(null,t)):cc(Td.bind(null,t)),
      I0(function(){
        !(6&ot)&&Xe()
      }),
      r=null;
      else{
        switch(vu(a)){
          case 1:r=no;
          break;
          case 4:r=pu;
          break;
          case 16:default:r=ro;
          break;
          case 536870912:r=mu
        }
        r=Rd(r,Ed.bind(null,t))
      }
      t.callbackPriority=e,
      t.callbackNode=r
    }
  }
  function Ed(t,e){
    if(ua=-1,ca=0,6&ot)throw Error(o(327));
    var r=t.callbackNode;
    if(er()&&t.callbackNode!==r)return null;
    var a=bi(t,t===Mt?zt:0);
    if(a===0)return null;
    if(30&a||(a&t.expiredLanes)!==0||e)e=da(t,a);
    else{
      e=a;
      var s=ot;
      ot|=2;
      var u=Md();
      for(Mt===t&&zt===e||(Je=null,Jn=kt()+500,xn(t,e));;)try{
        sp();
        break
      }
      catch(y){
        Ld(t,y)
      }
      Ko(),
      ia.current=u,
      ot=s,
      St!==null?e=0:(Mt=null,zt=0,e=Pt)
    }
    if(e!==0){
      if(e===2&&(s=oo(t))!==0&&(a=s,e=Ts(t,s)),e===1)throw r=Qr,
      xn(t,0),
      rn(t,a),
      Kt(t,kt()),
      r;
      if(e===6)rn(t,a);
      else{
        if(s=t.current.alternate,!(30&a||(function(y){
          for(var b=y;;){
            if(16384&b.flags){
              var S=b.updateQueue;if(S!==null&&(S=S.stores)!==null)for(var C=0;C<S.length;C++){
                var A=S[C],L=A.getSnapshot;A=A.value;try{
                  if(!fe(L(),A))return!1
                }
                catch{
                  return!1
                }
              }
            }
            if(S=b.child,16384&b.subtreeFlags&&S!==null)S.return=b,b=S;else{
              if(b===y)break;for(;b.sibling===null;){
                if(b.return===null||b.return===y)return!0;b=b.return
              }
              b.sibling.return=b.return,b=b.sibling
            }
          }
          return!0
        })(s)||(e=da(t,a),e===2&&(u=oo(t),u!==0&&(a=u,e=Ts(t,u))),e!==1)))throw r=Qr,
        xn(t,0),
        rn(t,a),
        Kt(t,kt()),
        r;
        switch(t.finishedWork=s,t.finishedLanes=a,e){
          case 0:case 1:throw Error(o(345));
          case 2:case 5:tr(t,Jt,Je);
          break;
          case 3:if(rn(t,a),(130023424&a)===a&&10<(e=Cs+500-kt())){
            if(bi(t,0)!==0)break;
            if(((s=t.suspendedLanes)&a)!==a){
              It(),
              t.pingedLanes|=t.suspendedLanes&s;
              break
            }
            t.timeoutHandle=Ro(tr.bind(null,t,Jt,Je),e);
            break
          }
          tr(t,Jt,Je);
          break;
          case 4:if(rn(t,a),(4194240&a)===a)break;
          for(e=t.eventTimes,s=-1;0<a;){
            var p=31-he(a);
            u=1<<p,
            (p=e[p])>s&&(s=p),
            a&=~u
          }
          if(a=s,10<(a=(120>(a=kt()-a)?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*ap(a/1960))-a)){
            t.timeoutHandle=Ro(tr.bind(null,t,Jt,Je),a);
            break
          }
          tr(t,Jt,Je);
          break;
          default:throw Error(o(329))
        }
      }
    }
    return Kt(t,kt()),
    t.callbackNode===r?Ed.bind(null,t):null
  }
  function Ts(t,e){
    var r=Yr;
    return t.current.memoizedState.isDehydrated&&(xn(t,e).flags|=256),
    (t=da(t,e))!==2&&(e=Jt,Jt=r,e!==null&&Ls(e)),
    t
  }
  function Ls(t){
    Jt===null?Jt=t:Jt.push.apply(Jt,t)
  }
  function rn(t,e){
    for(e&=~Ss,e&=~aa,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){
      var r=31-he(e),
      a=1<<r;
      t[r]=-1,
      e&=~a
    }
  }
  function Td(t){
    if(6&ot)throw Error(o(327));
    er();
    var e=bi(t,0);
    if(!(1&e))return Kt(t,kt()),
    null;
    var r=da(t,e);
    if(t.tag!==0&&r===2){
      var a=oo(t);
      a!==0&&(e=a,r=Ts(t,a))
    }
    if(r===1)throw r=Qr,
    xn(t,0),
    rn(t,e),
    Kt(t,kt()),
    r;
    if(r===6)throw Error(o(345));
    return t.finishedWork=t.current.alternate,
    t.finishedLanes=e,
    tr(t,Jt,Je),
    Kt(t,kt()),
    null
  }
  function Ms(t,e){
    var r=ot;
    ot|=1;
    try{
      return t(e)
    }
    finally{
      (ot=r)===0&&(Jn=kt()+500,Oi&&Xe())
    }
  }
  function wn(t){
    en!==null&&en.tag===0&&!(6&ot)&&er();
    var e=ot;
    ot|=1;
    var r=le.transition,
    a=ut;
    try{
      if(le.transition=null,ut=1,t)return t()
    }
    finally{
      ut=a,
      le.transition=r,
      !(6&(ot=e))&&Xe()
    }
  }
  function zs(){
    Gt=Gn.current,
    pt(Gn)
  }
  function xn(t,e){
    t.finishedWork=null,
    t.finishedLanes=0;
    var r=t.timeoutHandle;
    if(r!==-1&&(t.timeoutHandle=-1,j0(r)),St!==null)for(r=St.return;r!==null;){
      var a=r;
      switch(Io(a),a.tag){
        case 1:(a=a.type.childContextTypes)!=null&&Oo();
        break;
        case 3:Xn(),
        pt(Ht),
        pt(Dt),
        ts();
        break;
        case 5:Go(a);
        break;
        case 4:Xn();
        break;
        case 13:case 19:pt(yt);
        break;
        case 10:Qo(a.type._context);
        break;
        case 22:case 23:zs()
      }
      r=r.return
    }
    if(Mt=t,St=t=an(t.current,null),zt=Gt=e,Pt=0,Qr=null,Ss=aa=bn=0,Jt=Yr=null,gn!==null){
      for(e=0;e<gn.length;e++)if((a=(r=gn[e]).interleaved)!==null){
        r.interleaved=null;
        var s=a.next,
        u=r.pending;
        if(u!==null){
          var p=u.next;
          u.next=s,
          a.next=p
        }
        r.pending=a
      }
      gn=null
    }
    return t
  }
  function Ld(t,e){
    for(;;){
      var r=St;
      try{
        if(Ko(),Yi.current=Gi,Xi){
          for(var a=gt.memoizedState;a!==null;){
            var s=a.queue;
            s!==null&&(s.pending=null),
            a=a.next
          }
          Xi=!1
        }
        if(yn=0,Lt=Tt=gt=null,Ir=!1,Ur=0,ks.current=null,r===null||r.return===null){
          Pt=1,
          Qr=e,
          St=null;
          break
        }
        t:{
          var u=t,
          p=r.return,
          y=r,
          b=e;
          if(e=zt,y.flags|=32768,b!==null&&typeof b=="object"&&typeof b.then=="function"){
            var S=b,
            C=y,
            A=C.tag;
            if(!(1&C.mode||A!==0&&A!==11&&A!==15)){
              var L=C.alternate;
              L?(C.updateQueue=L.updateQueue,C.memoizedState=L.memoizedState,C.lanes=L.lanes):(C.updateQueue=null,C.memoizedState=null)
            }
            var V=qc(p);
            if(V!==null){
              V.flags&=-257,
              Gc(V,p,y,0,e),
              1&V.mode&&Zc(u,S,e),
              b=S;
              var N=(e=V).updateQueue;
              if(N===null){
                var O=new Set;
                O.add(b),
                e.updateQueue=O
              }
              else N.add(b);
              break t
            }
            if(!(1&e)){
              Zc(u,S,e),
              As();
              break t
            }
            b=Error(o(426))
          }
          else if(mt&&1&y.mode){
            var z=qc(p);
            if(z!==null){
              !(65536&z.flags)&&(z.flags|=256),
              Gc(z,p,y,0,e),
              Wo(Zn(b,y));
              break t
            }
          }
          u=b=Zn(b,y),
          Pt!==4&&(Pt=2),
          Yr===null?Yr=[u]:Yr.push(u),
          u=p;
          do{
            switch(u.tag){
              case 3:u.flags|=65536,
              e&=-e,
              u.lanes|=e,
              xc(u,Yc(0,b,e));
              break t;
              case 1:y=b;
              var k=u.type,
              T=u.stateNode;
              if(!(128&u.flags||typeof k.getDerivedStateFromError!="function"&&(T===null||typeof T.componentDidCatch!="function"||tn!==null&&tn.has(T)))){
                u.flags|=65536,
                e&=-e,
                u.lanes|=e,
                xc(u,Xc(u,y,e));
                break t
              }
            }
            u=u.return
          }
          while(u!==null)
        }
        Ad(r)
      }
      catch(D){
        e=D,
        St===r&&r!==null&&(St=r=r.return);
        continue
      }
      break
    }
  }
  function Md(){
    var t=ia.current;
    return ia.current=Gi,
    t===null?Gi:t
  }
  function As(){
    Pt!==0&&Pt!==3&&Pt!==2||(Pt=4),
    Mt===null||!(268435455&bn)&&!(268435455&aa)||rn(Mt,zt)
  }
  function da(t,e){
    var r=ot;
    ot|=2;
    var a=Md();
    for(Mt===t&&zt===e||(Je=null,xn(t,e));;)try{
      op();
      break
    }
    catch(s){
      Ld(t,s)
    }
    if(Ko(),ot=r,ia.current=a,St!==null)throw Error(o(261));
    return Mt=null,
    zt=0,
    Pt
  }
  function op(){
    for(;St!==null;)zd(St)
  }
  function sp(){
    for(;St!==null&&!t0();)zd(St)
  }
  function zd(t){
    var e=Pd(t.alternate,t,Gt);
    t.memoizedProps=t.pendingProps,
    e===null?Ad(t):St=e,
    ks.current=null
  }
  function Ad(t){
    var e=t;
    do{
      var r=e.alternate;
      if(t=e.return,32768&e.flags){
        if((r=np(r,e))!==null)return r.flags&=32767,
        void(St=r);
        if(t===null)return Pt=6,
        void(St=null);
        t.flags|=32768,
        t.subtreeFlags=0,
        t.deletions=null
      }
      else if((r=ep(r,e,Gt))!==null)return void(St=r);
      if((e=e.sibling)!==null)return void(St=e);
      St=e=t
    }
    while(e!==null);
    Pt===0&&(Pt=5)
  }
  function tr(t,e,r){
    var a=ut,
    s=le.transition;
    try{
      le.transition=null,
      ut=1,
      (function(u,p,y,b){
        do er();while(en!==null);if(6&ot)throw Error(o(327));y=u.finishedWork;var S=u.finishedLanes;if(y===null)return null;if(u.finishedWork=null,u.finishedLanes=0,y===u.current)throw Error(o(177));u.callbackNode=null,u.callbackPriority=0;var C=y.lanes|y.childLanes;if((function(V,N){
          var O=V.pendingLanes&~N;V.pendingLanes=N,V.suspendedLanes=0,V.pingedLanes=0,V.expiredLanes&=N,V.mutableReadLanes&=N,V.entangledLanes&=N,N=V.entanglements;var z=V.eventTimes;for(V=V.expirationTimes;0<O;){
            var k=31-he(O),T=1<<k;N[k]=0,z[k]=-1,V[k]=-1,O&=~T
          }
        })(u,C),u===Mt&&(St=Mt=null,zt=0),!(2064&y.subtreeFlags)&&!(2064&y.flags)||sa||(sa=!0,Rd(ro,function(){
          return er(),null
        })),C=!!(15990&y.flags),!!(15990&y.subtreeFlags)||C){
          C=le.transition,le.transition=null;var A=ut;ut=1;var L=ot;ot|=4,ks.current=null,(function(V,N){
            if(Ao=ki,So(V=$u())){
              if("selectionStart"in V)var O={
                start:V.selectionStart,end:V.selectionEnd
              };else t:{
                var z=(O=(O=V.ownerDocument)&&O.defaultView||window).getSelection&&O.getSelection();if(z&&z.rangeCount!==0){
                  O=z.anchorNode;var k=z.anchorOffset,T=z.focusNode;z=z.focusOffset;try{
                    O.nodeType,T.nodeType
                  }
                  catch{
                    O=null;break t
                  }
                  var D=0,W=-1,et=-1,U=0,rt=0,J=V,tt=null;e:for(;;){
                    for(var st;J!==O||k!==0&&J.nodeType!==3||(W=D+k),J!==T||z!==0&&J.nodeType!==3||(et=D+z),J.nodeType===3&&(D+=J.nodeValue.length),(st=J.firstChild)!==null;)tt=J,J=st;for(;;){
                      if(J===V)break e;if(tt===O&&++U===k&&(W=D),tt===T&&++rt===z&&(et=D),(st=J.nextSibling)!==null)break;tt=(J=tt).parentNode
                    }
                    J=st
                  }
                  O=W===-1||et===-1?null:{
                    start:W,end:et
                  }
                }
                else O=null
              }
              O=O||{
                start:0,end:0
              }
            }
            else O=null;for(Vo={
              focusedElem:V,selectionRange:O
            },ki=!1,$=N;$!==null;)if(V=(N=$).child,1028&N.subtreeFlags&&V!==null)V.return=N,$=V;else for(;$!==null;){
              N=$;try{
                var nr=N.alternate;if(1024&N.flags)switch(N.tag){
                  case 0:case 11:case 15:case 5:case 6:case 4:case 17:break;case 1:if(nr!==null){
                    var jd=nr.memoizedProps,mp=nr.memoizedState,Id=N.stateNode,gp=Id.getSnapshotBeforeUpdate(N.elementType===N.type?jd:me(N.type,jd),mp);Id.__reactInternalSnapshotBeforeUpdate=gp
                  }
                  break;case 3:var rr=N.stateNode.containerInfo;rr.nodeType===1?rr.textContent="":rr.nodeType===9&&rr.documentElement&&rr.removeChild(rr.documentElement);break;default:throw Error(o(163))
                }
              }
              catch(Ud){
                bt(N,N.return,Ud)
              }
              if((V=N.sibling)!==null){
                V.return=N.return,$=V;break
              }
              $=N.return
            }
            nr=pd,pd=!1
          })(u,y),wd(y,u),N0(Vo),ki=!!Ao,Vo=Ao=null,u.current=y,ip(y),e0(),ot=L,ut=A,le.transition=C
        }
        else u.current=y;if(sa&&(sa=!1,en=u,la=S),C=u.pendingLanes,C===0&&(tn=null),(function(V){
          if(be&&typeof be.onCommitFiberRoot=="function")try{
            be.onCommitFiberRoot(yi,V,void 0,!(128&~V.current.flags))
          }
          catch{
            
          }
        })(y.stateNode),Kt(u,kt()),p!==null)for(b=u.onRecoverableError,y=0;y<p.length;y++)S=p[y],b(S.value,{
          componentStack:S.stack,digest:S.digest
        });if(oa)throw oa=!1,u=Ps,Ps=null,u;1&la&&u.tag!==0&&er(),C=u.pendingLanes,1&C?u===Es?Xr++:(Xr=0,Es=u):Xr=0,Xe()
      })(t,e,r,a)
    }
    finally{
      le.transition=s,
      ut=a
    }
    return null
  }
  function er(){
    if(en!==null){
      var t=vu(la),
      e=le.transition,
      r=ut;
      try{
        if(le.transition=null,ut=16>t?16:t,en===null)var a=!1;
        else{
          if(t=en,en=null,la=0,6&ot)throw Error(o(331));
          var s=ot;
          for(ot|=4,$=t.current;$!==null;){
            var u=$,
            p=u.child;
            if(16&$.flags){
              var y=u.deletions;
              if(y!==null){
                for(var b=0;b<y.length;b++){
                  var S=y[b];
                  for($=S;$!==null;){
                    var C=$;
                    switch(C.tag){
                      case 0:case 11:case 15:Kr(8,C,u)
                    }
                    var A=C.child;
                    if(A!==null)A.return=C,
                    $=A;
                    else for(;$!==null;){
                      var L=(C=$).sibling,
                      V=C.return;
                      if(md(C),C===S){
                        $=null;
                        break
                      }
                      if(L!==null){
                        L.return=V,
                        $=L;
                        break
                      }
                      $=V
                    }
                  }
                }
                var N=u.alternate;
                if(N!==null){
                  var O=N.child;
                  if(O!==null){
                    N.child=null;
                    do{
                      var z=O.sibling;
                      O.sibling=null,
                      O=z
                    }
                    while(O!==null)
                  }
                }
                $=u
              }
            }
            if(2064&u.subtreeFlags&&p!==null)p.return=u,
            $=p;
            else t:for(;$!==null;){
              if(2048&(u=$).flags)switch(u.tag){
                case 0:case 11:case 15:Kr(9,u,u.return)
              }
              var k=u.sibling;
              if(k!==null){
                k.return=u.return,
                $=k;
                break t
              }
              $=u.return
            }
          }
          var T=t.current;
          for($=T;$!==null;){
            var D=(p=$).child;
            if(2064&p.subtreeFlags&&D!==null)D.return=p,
            $=D;
            else t:for(p=T;$!==null;){
              if(2048&(y=$).flags)try{
                switch(y.tag){
                  case 0:case 11:case 15:ra(9,y)
                }
              }
              catch(et){
                bt(y,y.return,et)
              }
              if(y===p){
                $=null;
                break t
              }
              var W=y.sibling;
              if(W!==null){
                W.return=y.return,
                $=W;
                break t
              }
              $=y.return
            }
          }
          if(ot=s,Xe(),be&&typeof be.onPostCommitFiberRoot=="function")try{
            be.onPostCommitFiberRoot(yi,t)
          }
          catch{
            
          }
          a=!0
        }
        return a
      }
      finally{
        ut=r,
        le.transition=e
      }
    }
    return!1
  }
  function Vd(t,e,r){
    t=qe(t,e=Yc(0,e=Zn(r,e),1),1),
    e=It(),
    t!==null&&(wr(t,1,e),Kt(t,e))
  }
  function bt(t,e,r){
    if(t.tag===3)Vd(t,t,r);
    else for(;e!==null;){
      if(e.tag===3){
        Vd(e,t,r);
        break
      }
      if(e.tag===1){
        var a=e.stateNode;
        if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(tn===null||!tn.has(a))){
          e=qe(e,t=Xc(e,t=Zn(r,t),1),1),
          t=It(),
          e!==null&&(wr(e,1,t),Kt(e,t));
          break
        }
      }
      e=e.return
    }
  }
  function lp(t,e,r){
    var a=t.pingCache;
    a!==null&&a.delete(e),
    e=It(),
    t.pingedLanes|=t.suspendedLanes&r,
    Mt===t&&(zt&r)===r&&(Pt===4||Pt===3&&(130023424&zt)===zt&&500>kt()-Cs?xn(t,0):Ss|=r),
    Kt(t,e)
  }
  function Dd(t,e){
    e===0&&(1&t.mode?(e=ao,!(130023424&(ao<<=1))&&(ao=4194304)):e=1);
    var r=It();
    (t=De(t,e))!==null&&(wr(t,e,r),Kt(t,r))
  }
  function up(t){
    var e=t.memoizedState,
    r=0;
    e!==null&&(r=e.retryLane),
    Dd(t,r)
  }
  function cp(t,e){
    var r=0;
    switch(t.tag){
      case 13:var a=t.stateNode,
      s=t.memoizedState;
      s!==null&&(r=s.retryLane);
      break;
      case 19:a=t.stateNode;
      break;
      default:throw Error(o(314))
    }
    a!==null&&a.delete(e),
    Dd(t,r)
  }
  function Rd(t,e){
    return hu(t,e)
  }
  function dp(t,e,r,a){
    this.tag=t,
    this.key=r,
    this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,
    this.index=0,
    this.ref=null,
    this.pendingProps=e,
    this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,
    this.mode=a,
    this.subtreeFlags=this.flags=0,
    this.deletions=null,
    this.childLanes=this.lanes=0,
    this.alternate=null
  }
  function ue(t,e,r,a){
    return new dp(t,e,r,a)
  }
  function Vs(t){
    return!(!(t=t.prototype)||!t.isReactComponent)
  }
  function an(t,e){
    var r=t.alternate;
    return r===null?((r=ue(t.tag,e,t.key,t.mode)).elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=e,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),
    r.flags=14680064&t.flags,
    r.childLanes=t.childLanes,
    r.lanes=t.lanes,
    r.child=t.child,
    r.memoizedProps=t.memoizedProps,
    r.memoizedState=t.memoizedState,
    r.updateQueue=t.updateQueue,
    e=t.dependencies,
    r.dependencies=e===null?null:{
      lanes:e.lanes,
      firstContext:e.firstContext
    },
    r.sibling=t.sibling,
    r.index=t.index,
    r.ref=t.ref,
    r
  }
  function ha(t,e,r,a,s,u){
    var p=2;
    if(a=t,typeof t=="function")Vs(t)&&(p=1);
    else if(typeof t=="string")p=5;
    else t:switch(t){
      case K:return kn(r.children,s,u,e);
      case I:p=8,
      s|=8;
      break;
      case H:return(t=ue(12,r,e,2|s)).elementType=H,
      t.lanes=u,
      t;
      case at:return(t=ue(13,r,e,s)).elementType=at,
      t.lanes=u,
      t;
      case wt:return(t=ue(19,r,e,s)).elementType=wt,
      t.lanes=u,
      t;
      case Vt:return fa(r,s,u,e);
      default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){
        case Q:p=10;
        break t;
        case q:p=9;
        break t;
        case X:p=11;
        break t;
        case xt:p=14;
        break t;
        case lt:p=16,
        a=null;
        break t
      }
      throw Error(o(130,t==null?t:typeof t,""))
    }
    return(e=ue(p,r,e,s)).elementType=t,
    e.type=a,
    e.lanes=u,
    e
  }
  function kn(t,e,r,a){
    return(t=ue(7,t,a,e)).lanes=r,
    t
  }
  function fa(t,e,r,a){
    return(t=ue(22,t,a,e)).elementType=Vt,
    t.lanes=r,
    t.stateNode={
      isHidden:!1
    },
    t
  }
  function Ds(t,e,r){
    return(t=ue(6,t,null,e)).lanes=r,
    t
  }
  function Rs(t,e,r){
    return(e=ue(4,t.children!==null?t.children:[],t.key,e)).lanes=r,
    e.stateNode={
      containerInfo:t.containerInfo,
      pendingChildren:null,
      implementation:t.implementation
    },
    e
  }
  function hp(t,e,r,a,s){
    this.tag=e,
    this.containerInfo=t,
    this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,
    this.timeoutHandle=-1,
    this.callbackNode=this.pendingContext=this.context=null,
    this.callbackPriority=0,
    this.eventTimes=so(0),
    this.expirationTimes=so(-1),
    this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,
    this.entanglements=so(0),
    this.identifierPrefix=a,
    this.onRecoverableError=s,
    this.mutableSourceEagerHydrationData=null
  }
  function Ns(t,e,r,a,s,u,p,y,b){
    return t=new hp(t,e,r,y,b),
    e===1?(e=1,u===!0&&(e|=8)):e=0,
    u=ue(3,null,null,e),
    t.current=u,
    u.stateNode=t,
    u.memoizedState={
      element:a,
      isDehydrated:r,
      cache:null,
      transitions:null,
      pendingSuspenseBoundaries:null
    },
    Zo(u),
    t
  }
  function Nd(t){
    if(!t)return Ye;
    t:{
      if(cn(t=t._reactInternals)!==t||t.tag!==1)throw Error(o(170));
      var e=t;
      do{
        switch(e.tag){
          case 3:e=e.stateNode.context;
          break t;
          case 1:if(Xt(e.type)){
            e=e.stateNode.__reactInternalMemoizedMergedChildContext;
            break t
          }
        }
        e=e.return
      }
      while(e!==null);
      throw Error(o(171))
    }
    if(t.tag===1){
      var r=t.type;
      if(Xt(r))return lc(t,r,e)
    }
    return e
  }
  function Fd(t,e,r,a,s,u,p,y,b){
    return(t=Ns(r,a,!0,t,0,u,0,y,b)).context=Nd(null),
    r=t.current,
    (u=Re(a=It(),s=nn(r))).callback=e??null,
    qe(r,u,s),
    t.current.lanes=s,
    wr(t,s,a),
    Kt(t,a),
    t
  }
  function pa(t,e,r,a){
    var s=e.current,
    u=It(),
    p=nn(s);
    return r=Nd(r),
    e.context===null?e.context=r:e.pendingContext=r,
    (e=Re(u,p)).payload={
      element:t
    },
    (a=a===void 0?null:a)!==null&&(e.callback=a),
    (t=qe(s,e,p))!==null&&(ge(t,s,p,u),$i(t,s,p)),
    p
  }
  function ma(t){
    return(t=t.current).child?(t.child.tag,t.child.stateNode):null
  }
  function _d(t,e){
    if((t=t.memoizedState)!==null&&t.dehydrated!==null){
      var r=t.retryLane;
      t.retryLane=r!==0&&r<e?r:e
    }
  }
  function Fs(t,e){
    _d(t,e),
    (t=t.alternate)&&_d(t,e)
  }
  Pd=function(t,e,r){
    if(t!==null)if(t.memoizedProps!==e.pendingProps||Ht.current)Wt=!0;
    else{
      if((t.lanes&r)===0&&!(128&e.flags))return Wt=!1,
      (function(A,L,V){
        switch(L.tag){
          case 3:ad(L),$n();break;case 5:Sc(L);break;case 1:Xt(L.type)&&_i(L);break;case 4:qo(L,L.stateNode.containerInfo);break;case 10:var N=L.type._context,O=L.memoizedProps.value;ct(Hi,N._currentValue),N._currentValue=O;break;case 13:if((N=L.memoizedState)!==null)return N.dehydrated!==null?(ct(yt,1&yt.current),L.flags|=128,null):(V&L.child.childLanes)!==0?cd(A,L,V):(ct(yt,1&yt.current),(A=Ne(A,L,V))!==null?A.sibling:null);ct(yt,1&yt.current);break;case 19:if(N=(V&L.childLanes)!==0,128&A.flags){
            if(N)return hd(A,L,V);L.flags|=128
          }
          if((O=L.memoizedState)!==null&&(O.rendering=null,O.tail=null,O.lastEffect=null),ct(yt,yt.current),N)break;return null;case 22:case 23:return L.lanes=0,nd(A,L,V)
        }
        return Ne(A,L,V)
      })(t,e,r);
      Wt=!!(131072&t.flags)
    }
    else Wt=!1,
    mt&&1048576&e.flags&&dc(e,ji,e.index);
    switch(e.lanes=0,e.tag){
      case 2:var a=e.type;
      ea(t,e),
      t=e.pendingProps;
      var s=Un(e,Dt.current);
      Yn(e,r),
      s=rs(null,e,a,t,s,r);
      var u=is();
      return e.flags|=1,
      typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xt(a)?(u=!0,_i(e)):u=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Zo(e),s.updater=Ji,e.stateNode=s,s._reactInternals=e,cs(e,a,t,r),e=fs(null,e,a,!0,u,r)):(e.tag=0,mt&&u&&jo(e),$t(null,e,s,r),e=e.child),
      e;
      case 16:a=e.elementType;
      t:{
        switch(ea(t,e),t=e.pendingProps,a=(s=a._init)(a._payload),e.type=a,s=e.tag=(function(A){
          if(typeof A=="function")return Vs(A)?1:0;if(A!=null){
            if((A=A.$$typeof)===X)return 11;if(A===xt)return 14
          }
          return 2
        })(a),t=me(a,t),s){
          case 0:e=hs(null,e,a,t,r);
          break t;
          case 1:e=id(null,e,a,t,r);
          break t;
          case 11:e=Jc(null,e,a,t,r);
          break t;
          case 14:e=td(null,e,a,me(a.type,t),r);
          break t
        }
        throw Error(o(306,a,""))
      }
      return e;
      case 0:return a=e.type,
      s=e.pendingProps,
      hs(t,e,a,s=e.elementType===a?s:me(a,s),r);
      case 1:return a=e.type,
      s=e.pendingProps,
      id(t,e,a,s=e.elementType===a?s:me(a,s),r);
      case 3:t:{
        if(ad(e),t===null)throw Error(o(387));
        a=e.pendingProps,
        s=(u=e.memoizedState).element,
        wc(t,e),
        Ki(e,a,null,r);
        var p=e.memoizedState;
        if(a=p.element,u.isDehydrated){
          if(u={
            element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions
          },e.updateQueue.baseState=u,e.memoizedState=u,256&e.flags){
            e=od(t,e,a,r,s=Zn(Error(o(423)),e));
            break t
          }
          if(a!==s){
            e=od(t,e,a,r,s=Zn(Error(o(424)),e));
            break t
          }
          for(qt=Ke(e.stateNode.containerInfo.firstChild),Zt=e,mt=!0,pe=null,r=yc(e,null,a,r),e.child=r;r;)r.flags=-3&r.flags|4096,
          r=r.sibling
        }
        else{
          if($n(),a===s){
            e=Ne(t,e,r);
            break t
          }
          $t(t,e,a,r)
        }
        e=e.child
      }
      return e;
      case 5:return Sc(e),
      t===null&&Ho(e),
      a=e.type,
      s=e.pendingProps,
      u=t!==null?t.memoizedProps:null,
      p=s.children,
      Do(a,s)?p=null:u!==null&&Do(a,u)&&(e.flags|=32),
      rd(t,e),
      $t(t,e,p,r),
      e.child;
      case 6:return t===null&&Ho(e),
      null;
      case 13:return cd(t,e,r);
      case 4:return qo(e,e.stateNode.containerInfo),
      a=e.pendingProps,
      t===null?e.child=Kn(e,null,a,r):$t(t,e,a,r),
      e.child;
      case 11:return a=e.type,
      s=e.pendingProps,
      Jc(t,e,a,s=e.elementType===a?s:me(a,s),r);
      case 7:return $t(t,e,e.pendingProps,r),
      e.child;
      case 8:case 12:return $t(t,e,e.pendingProps.children,r),
      e.child;
      case 10:t:{
        if(a=e.type._context,s=e.pendingProps,u=e.memoizedProps,p=s.value,ct(Hi,a._currentValue),a._currentValue=p,u!==null)if(fe(u.value,p)){
          if(u.children===s.children&&!Ht.current){
            e=Ne(t,e,r);
            break t
          }
        }
        else for((u=e.child)!==null&&(u.return=e);u!==null;){
          var y=u.dependencies;
          if(y!==null){
            p=u.child;
            for(var b=y.firstContext;b!==null;){
              if(b.context===a){
                if(u.tag===1){
                  (b=Re(-1,r&-r)).tag=2;
                  var S=u.updateQueue;
                  if(S!==null){
                    var C=(S=S.shared).pending;
                    C===null?b.next=b:(b.next=C.next,C.next=b),
                    S.pending=b
                  }
                }
                u.lanes|=r,
                (b=u.alternate)!==null&&(b.lanes|=r),
                Yo(u.return,r,e),
                y.lanes|=r;
                break
              }
              b=b.next
            }
          }
          else if(u.tag===10)p=u.type===e.type?null:u.child;
          else if(u.tag===18){
            if((p=u.return)===null)throw Error(o(341));
            p.lanes|=r,
            (y=p.alternate)!==null&&(y.lanes|=r),
            Yo(p,r,e),
            p=u.sibling
          }
          else p=u.child;
          if(p!==null)p.return=u;
          else for(p=u;p!==null;){
            if(p===e){
              p=null;
              break
            }
            if((u=p.sibling)!==null){
              u.return=p.return,
              p=u;
              break
            }
            p=p.return
          }
          u=p
        }
        $t(t,e,s.children,r),
        e=e.child
      }
      return e;
      case 9:return s=e.type,
      a=e.pendingProps.children,
      Yn(e,r),
      a=a(s=oe(s)),
      e.flags|=1,
      $t(t,e,a,r),
      e.child;
      case 14:return s=me(a=e.type,e.pendingProps),
      td(t,e,a,s=me(a.type,s),r);
      case 15:return ed(t,e,e.type,e.pendingProps,r);
      case 17:return a=e.type,
      s=e.pendingProps,
      s=e.elementType===a?s:me(a,s),
      ea(t,e),
      e.tag=1,
      Xt(a)?(t=!0,_i(e)):t=!1,
      Yn(e,r),
      Kc(e,a,s),
      cs(e,a,s,r),
      fs(null,e,a,!0,t,r);
      case 19:return hd(t,e,r);
      case 22:return nd(t,e,r)
    }
    throw Error(o(156,e.tag))
  };
  var Od=typeof reportError=="function"?reportError:function(t){
    
  };
  function _s(t){
    this._internalRoot=t
  }
  function ga(t){
    this._internalRoot=t
  }
  function Os(t){
    return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)
  }
  function va(t){
    return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))
  }
  function Bd(){
    
  }
  function ya(t,e,r,a,s){
    var u=r._reactRootContainer;
    if(u){
      var p=u;
      if(typeof s=="function"){
        var y=s;
        s=function(){
          var b=ma(p);
          y.call(b)
        }
      }
      pa(e,p,t,s)
    }
    else p=(function(b,S,C,A,L){
      if(L){
        if(typeof A=="function"){
          var V=A;A=function(){
            var k=ma(N);V.call(k)
          }
        }
        var N=Fd(S,A,b,0,null,!1,0,"",Bd);return b._reactRootContainer=N,b[ze]=N.current,Dr(b.nodeType===8?b.parentNode:b),wn(),N
      }
      for(;L=b.lastChild;)b.removeChild(L);if(typeof A=="function"){
        var O=A;A=function(){
          var k=ma(z);O.call(k)
        }
      }
      var z=Ns(b,0,!1,null,0,!1,0,"",Bd);return b._reactRootContainer=z,b[ze]=z.current,Dr(b.nodeType===8?b.parentNode:b),wn(function(){
        pa(S,z,C,A)
      }),z
    })(r,e,t,s,a);
    return ma(p)
  }
  ga.prototype.render=_s.prototype.render=function(t){
    var e=this._internalRoot;
    if(e===null)throw Error(o(409));
    pa(t,e,null,null)
  },
  ga.prototype.unmount=_s.prototype.unmount=function(){
    var t=this._internalRoot;
    if(t!==null){
      this._internalRoot=null;
      var e=t.containerInfo;
      wn(function(){
        pa(null,t,null,null)
      }),
      e[ze]=null
    }
  },
  ga.prototype.unstable_scheduleHydration=function(t){
    if(t){
      var e=wu();
      t={
        blockedOn:null,
        target:t,
        priority:e
      };
      for(var r=0;r<We.length&&e!==0&&e<We[r].priority;r++);
      We.splice(r,0,t),
      r===0&&Su(t)
    }
  },
  yu=function(t){
    switch(t.tag){
      case 3:var e=t.stateNode;
      if(e.current.memoizedState.isDehydrated){
        var r=br(e.pendingLanes);
        r!==0&&(lo(e,1|r),Kt(e,kt()),!(6&ot)&&(Jn=kt()+500,Xe()))
      }
      break;
      case 13:wn(function(){
        var a=De(t,1);if(a!==null){
          var s=It();ge(a,t,1,s)
        }
      }),
      Fs(t,1)
    }
  },
  uo=function(t){
    if(t.tag===13){
      var e=De(t,134217728);
      e!==null&&ge(e,t,134217728,It()),
      Fs(t,134217728)
    }
  },
  bu=function(t){
    if(t.tag===13){
      var e=nn(t),
      r=De(t,e);
      r!==null&&ge(r,t,e,It()),
      Fs(t,e)
    }
  },
  wu=function(){
    return ut
  },
  xu=function(t,e){
    var r=ut;
    try{
      return ut=t,
      e()
    }
    finally{
      ut=r
    }
  },
  Ga=function(t,e,r){
    switch(e){
      case"input":if(Ua(t,r),e=r.name,r.type==="radio"&&e!=null){
        for(r=t;r.parentNode;)r=r.parentNode;
        for(r=r.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<r.length;e++){
          var a=r[e];
          if(a!==t&&a.form===t.form){
            var s=Fi(a);
            if(!s)throw Error(o(90));
            $l(a),
            Ua(a,s)
          }
        }
      }
      break;
      case"textarea":Zl(t,r);
      break;
      case"select":(e=r.value)!=null&&zn(t,!!r.multiple,e,!1)
    }
  },
  au=Ms,
  ou=wn;
  var fp={
    usingClientEntryPoint:!1,
    Events:[Fr,jn,Fi,ru,iu,Ms]
  },
  Zr={
    findFiberByHostInstance:hn,
    bundleType:0,
    version:"18.3.1",
    rendererPackageName:"react-dom"
  },
  pp={
    bundleType:Zr.bundleType,
    version:Zr.version,
    rendererPackageName:Zr.rendererPackageName,
    rendererConfig:Zr.rendererConfig,
    overrideHookState:null,
    overrideHookStateDeletePath:null,
    overrideHookStateRenamePath:null,
    overrideProps:null,
    overridePropsDeletePath:null,
    overridePropsRenamePath:null,
    setErrorHandler:null,
    setSuspenseHandler:null,
    scheduleUpdate:null,
    currentDispatcherRef:R.ReactCurrentDispatcher,
    findHostInstanceByFiber:function(t){
      return(t=cu(t))===null?null:t.stateNode
    },
    findFiberByHostInstance:Zr.findFiberByHostInstance||function(){
      return null
    },
    findHostInstancesForRefresh:null,
    scheduleRefresh:null,
    scheduleRoot:null,
    setRefreshHandler:null,
    getCurrentFiber:null,
    reconcilerVersion:"18.3.1-next-f1338f8080-20240426"
  };
  if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){
    var ba=__REACT_DEVTOOLS_GLOBAL_HOOK__;
    if(!ba.isDisabled&&ba.supportsFiber)try{
      yi=ba.inject(pp),
      be=ba
    }
    catch{
      
    }
  }
  return Qt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fp,
  Qt.createPortal=function(t,e){
    var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;
    if(!Os(e))throw Error(o(200));
    return(function(a,s,u){
      var p=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{
        $$typeof:B,key:p==null?null:""+p,children:a,containerInfo:s,implementation:u
      }
    })(t,e,null,r)
  },
  Qt.createRoot=function(t,e){
    if(!Os(t))throw Error(o(299));
    var r=!1,
    a="",
    s=Od;
    return e!=null&&(e.unstable_strictMode===!0&&(r=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),
    e=Ns(t,1,!1,null,0,r,0,a,s),
    t[ze]=e.current,
    Dr(t.nodeType===8?t.parentNode:t),
    new _s(e)
  },
  Qt.findDOMNode=function(t){
    if(t==null)return null;
    if(t.nodeType===1)return t;
    var e=t._reactInternals;
    if(e===void 0)throw typeof t.render=="function"?Error(o(188)):(t=Object.keys(t).join(","),Error(o(268,t)));
    return t=(t=cu(e))===null?null:t.stateNode
  },
  Qt.flushSync=function(t){
    return wn(t)
  },
  Qt.hydrate=function(t,e,r){
    if(!va(e))throw Error(o(200));
    return ya(null,t,e,!0,r)
  },
  Qt.hydrateRoot=function(t,e,r){
    if(!Os(t))throw Error(o(405));
    var a=r!=null&&r.hydratedSources||null,
    s=!1,
    u="",
    p=Od;
    if(r!=null&&(r.unstable_strictMode===!0&&(s=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(p=r.onRecoverableError)),e=Fd(e,null,t,1,r??null,s,0,u,p),t[ze]=e.current,Dr(t),a)for(t=0;t<a.length;t++)s=(s=(r=a[t])._getVersion)(r._source),
    e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[r,s]:e.mutableSourceEagerHydrationData.push(r,s);
    return new ga(e)
  },
  Qt.render=function(t,e,r){
    if(!va(e))throw Error(o(200));
    return ya(null,t,e,!1,r)
  },
  Qt.unmountComponentAtNode=function(t){
    if(!va(t))throw Error(o(40));
    return!!t._reactRootContainer&&(wn(function(){
      ya(null,null,t,!1,function(){
        t._reactRootContainer=null,t[ze]=null
      })
    }),!0)
  },
  Qt.unstable_batchedUpdates=Ms,
  Qt.unstable_renderSubtreeIntoContainer=function(t,e,r,a){
    if(!va(r))throw Error(o(200));
    if(t==null||t._reactInternals===void 0)throw Error(o(38));
    return ya(t,e,r,!1,a)
  },
  Qt.version="18.3.1-next-f1338f8080-20240426",
  Qt
}
function wp(){
  return Xd||(Xd=1,(function n(){
    if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE=="function")try{
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
    }
    catch{
      
    }
  })(),Bs.exports=bp()),
  Bs.exports
}
const sg=vp((function(){
  if(Zd)return wa;Zd=1;var n=wp();return wa.createRoot=n.createRoot,wa.hydrateRoot=n.hydrateRoot,wa
})());
var Sf={
  color:void 0,
  size:void 0,
  className:void 0,
  style:void 0,
  attr:void 0
},
Jd=Tn.createContext&&Tn.createContext(Sf),
xp=["attr","size","title"];
function kp(n,i){
  if(n==null)return{
    
  };
  var o,
  l,
  c=(function(h,f){
    if(h==null)return{
      
    };var m={
      
    };for(var g in h)if(Object.prototype.hasOwnProperty.call(h,g)){
      if(f.indexOf(g)>=0)continue;m[g]=h[g]
    }
    return m
  })(n,i);
  if(Object.getOwnPropertySymbols){
    var d=Object.getOwnPropertySymbols(n);
    for(l=0;l<d.length;l++)o=d[l],
    i.indexOf(o)>=0||Object.prototype.propertyIsEnumerable.call(n,o)&&(c[o]=n[o])
  }
  return c
}
function La(){
  return La=Object.assign?Object.assign.bind():function(n){
    for(var i=1;i<arguments.length;i++){
      var o=arguments[i];
      for(var l in o)Object.prototype.hasOwnProperty.call(o,l)&&(n[l]=o[l])
    }
    return n
  },
  La.apply(this,arguments)
}
function th(n,i){
  var o=Object.keys(n);
  if(Object.getOwnPropertySymbols){
    var l=Object.getOwnPropertySymbols(n);
    i&&(l=l.filter(function(c){
      return Object.getOwnPropertyDescriptor(n,c).enumerable
    })),
    o.push.apply(o,l)
  }
  return o
}
function Ma(n){
  for(var i=1;i<arguments.length;i++){
    var o=arguments[i]!=null?arguments[i]:{
      
    };
    i%2?th(Object(o),!0).forEach(function(l){
      Sp(n,l,o[l])
    }):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(o)):th(Object(o)).forEach(function(l){
      Object.defineProperty(n,l,Object.getOwnPropertyDescriptor(o,l))
    })
  }
  return n
}
function Sp(n,i,o){
  var l;
  return(i=typeof(l=(function(c,d){
    if(typeof c!="object"||!c)return c;var h=c[Symbol.toPrimitive];if(h!==void 0){
      var f=h.call(c,d);if(typeof f!="object")return f;throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return(d==="string"?String:Number)(c)
  })(i,"string"))=="symbol"?l:l+"")in n?Object.defineProperty(n,i,{
    value:o,enumerable:!0,configurable:!0,writable:!0
  }):n[i]=o,
  n
}
function Cf(n){
  return n&&n.map((i,o)=>Tn.createElement(i.tag,Ma({
    key:o
  },i.attr),Cf(i.child)))
}
function Y(n){
  return i=>Tn.createElement(Cp,La({
    attr:Ma({
      
    },n.attr)
  },i),Cf(n.child))
}
function Cp(n){
  var i=o=>{
    var l,
    {
      attr:c,
      size:d,
      title:h
    }
    =n,
    f=kp(n,xp),
    m=d||o.size||"1em";
    return o.className&&(l=o.className),
    n.className&&(l=(l?l+" ":"")+n.className),
    Tn.createElement("svg",La({
      stroke:"currentColor",fill:"currentColor",strokeWidth:"0"
    },o.attr,c,f,{
      className:l,style:Ma(Ma({
        color:n.color||o.color
      },o.style),n.style),height:m,width:m,xmlns:"http://www.w3.org/2000/svg"
    }),h&&Tn.createElement("title",null,h),n.children)
  };
  return Jd!==void 0?Tn.createElement(Jd.Consumer,null,o=>i(o)):i(Sf)
}
function lg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M6 3a1 1 0 0 1 .993 .883l.007 .117v3.171a3.001 3.001 0 0 1 0 5.658v7.171a1 1 0 0 1 -1.993 .117l-.007 -.117v-7.17a3.002 3.002 0 0 1 -1.995 -2.654l-.005 -.176l.005 -.176a3.002 3.002 0 0 1 1.995 -2.654v-3.17a1 1 0 0 1 1 -1z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 3a1 1 0 0 1 .993 .883l.007 .117v9.171a3.001 3.001 0 0 1 0 5.658v1.171a1 1 0 0 1 -1.993 .117l-.007 -.117v-1.17a3.002 3.002 0 0 1 -1.995 -2.654l-.005 -.176l.005 -.176a3.002 3.002 0 0 1 1.995 -2.654v-9.17a1 1 0 0 1 1 -1z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M18 3a1 1 0 0 1 .993 .883l.007 .117v.171a3.001 3.001 0 0 1 0 5.658v10.171a1 1 0 0 1 -1.993 .117l-.007 -.117v-10.17a3.002 3.002 0 0 1 -1.995 -2.654l-.005 -.176l.005 -.176a3.002 3.002 0 0 1 1.995 -2.654v-.17a1 1 0 0 1 1 -1z"
      },child:[]
    }]
  })(n)
}
function ug(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M17.451 2.344a1 1 0 0 1 1.41 -.099a12.05 12.05 0 0 1 3.048 4.064a1 1 0 1 1 -1.818 .836a10.05 10.05 0 0 0 -2.54 -3.39a1 1 0 0 1 -.1 -1.41z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M5.136 2.245a1 1 0 0 1 1.312 1.51a10.05 10.05 0 0 0 -2.54 3.39a1 1 0 1 1 -1.817 -.835a12.05 12.05 0 0 1 3.045 -4.065z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M14.235 19c.865 0 1.322 1.024 .745 1.668a3.992 3.992 0 0 1 -2.98 1.332a3.992 3.992 0 0 1 -2.98 -1.332c-.552 -.616 -.158 -1.579 .634 -1.661l.11 -.006h4.471z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 2c1.358 0 2.506 .903 2.875 2.141l.046 .171l.008 .043a8.013 8.013 0 0 1 4.024 6.069l.028 .287l.019 .289v2.931l.021 .136a3 3 0 0 0 1.143 1.847l.167 .117l.162 .099c.86 .487 .56 1.766 -.377 1.864l-.116 .006h-16c-1.028 0 -1.387 -1.364 -.493 -1.87a3 3 0 0 0 1.472 -2.063l.021 -.143l.001 -2.97a8 8 0 0 1 3.821 -6.454l.248 -.146l.01 -.043a3.003 3.003 0 0 1 2.562 -2.29l.182 -.017l.176 -.004z"
      },child:[]
    }]
  })(n)
}
function cg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M22 10v6a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-6h20zm-14.99 4h-.01a1 1 0 1 0 .01 2a1 1 0 0 0 0 -2zm5.99 0h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0 -2zm5 -10a4 4 0 0 1 4 4h-20a4 4 0 0 1 4 -4h12z"
      },child:[]
    }]
  })(n)
}
function dg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M9 3a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2zm0 12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-2a2 2 0 0 1 2 -2zm10 -4a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2zm0 -8a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-2a2 2 0 0 1 2 -2z"
      },child:[]
    }]
  })(n)
}
function hg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M18 3a3 3 0 0 1 2.995 2.824l.005 .176v12a3 3 0 0 1 -2.824 2.995l-.176 .005h-12a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-12a3 3 0 0 1 2.824 -2.995l.176 -.005h12zm-3 2h-9a1 1 0 0 0 -.993 .883l-.007 .117v12a1 1 0 0 0 .883 .993l.117 .007h9v-14zm-3.293 4.293a1 1 0 0 1 .083 1.32l-.083 .094l-1.292 1.293l1.292 1.293a1 1 0 0 1 .083 1.32l-.083 .094a1 1 0 0 1 -1.32 .083l-.094 -.083l-2 -2a1 1 0 0 1 -.083 -1.32l.083 -.094l2 -2a1 1 0 0 1 1.414 0z"
      },child:[]
    }]
  })(n)
}
function fg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z"
      },child:[]
    }]
  })(n)
}
function pg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M4 10a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M6 4v4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M6 12v8"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M10 16a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 4v10"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 18v2"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M16 7a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M18 4v1"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M18 9v11"
      },child:[]
    }]
  })(n)
}
function mg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M3 5m0 3a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M3 10l18 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M7 15l.01 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M11 15l2 0"
      },child:[]
    }]
  })(n)
}
function gg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M16.7 8a3 3 0 0 0 -2.7 -2h-4a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-4a3 3 0 0 1 -2.7 -2"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 3v3m0 12v3"
      },child:[]
    }]
  })(n)
}
function vg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M12.802 2.165l5.575 2.389c.48 .206 .863 .589 1.07 1.07l2.388 5.574c.22 .512 .22 1.092 0 1.604l-2.389 5.575c-.206 .48 -.589 .863 -1.07 1.07l-5.574 2.388c-.512 .22 -1.092 .22 -1.604 0l-5.575 -2.389a2.036 2.036 0 0 1 -1.07 -1.07l-2.388 -5.574a2.036 2.036 0 0 1 0 -1.604l2.389 -5.575c.206 -.48 .589 -.863 1.07 -1.07l5.574 -2.388a2.036 2.036 0 0 1 1.604 0z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 16v.01"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 13a2 2 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483"
      },child:[]
    }]
  })(n)
}
function yg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1"
      },child:[]
    }]
  })(n)
}
function bg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M8 9h8"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M8 13h5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M11.008 19.195l-3.008 1.805v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v4.5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M18 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M20.2 20.2l1.8 1.8"
      },child:[]
    }]
  })(n)
}
function wg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M8 9h8"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M8 13h4.5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M10.325 19.605l-2.325 1.395v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v4.5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M17.8 20.817l-2.172 1.138a.392 .392 0 0 1 -.568 -.41l.415 -2.411l-1.757 -1.707a.389 .389 0 0 1 .217 -.665l2.428 -.352l1.086 -2.193a.392 .392 0 0 1 .702 0l1.086 2.193l2.428 .352a.39 .39 0 0 1 .217 .665l-1.757 1.707l.414 2.41a.39 .39 0 0 1 -.567 .411l-2.172 -1.138z"
      },child:[]
    }]
  })(n)
}
function xg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M13.5 6.5l4 4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M16 19h6"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M19 16v6"
      },child:[]
    }]
  })(n)
}
function kg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M5 7l5 5l-5 5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M13 17l6 0"
      },child:[]
    }]
  })(n)
}
function Sg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M12 17l-2 2l2 2"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M10 19h9a2 2 0 0 0 1.75 -2.75l-.55 -1"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M8.536 11l-.732 -2.732l-2.732 .732"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M7.804 8.268l-4.5 7.794a2 2 0 0 0 1.506 2.89l1.141 .024"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M15.464 11l2.732 .732l.732 -2.732"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M18.196 11.732l-4.5 -7.794a2 2 0 0 0 -3.256 -.14l-.591 .976"
      },child:[]
    }]
  })(n)
}
function Cg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"
      },child:[]
    }]
  })(n)
}
function Pg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M14 11h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M12 17v1m0 -8v1"
      },child:[]
    }]
  })(n)
}
function Eg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M12 21a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3c.539 1.832 .627 3.747 .283 5.588"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M18 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M20.2 20.2l1.8 1.8"
      },child:[]
    }]
  })(n)
}
function Tg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M8 16v-4a4 4 0 0 1 8 0v4"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M6 16m0 1a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1z"
      },child:[]
    }]
  })(n)
}
function Lg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M6 21v-2a4 4 0 0 1 4 -4h3.5"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M18.42 15.61a2.1 2.1 0 0 1 2.97 2.97l-3.39 3.42h-3v-3l3.42 -3.39z"
      },child:[]
    }]
  })(n)
}
function Mg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
    },child:[{
      tag:"path",attr:{
        d:"M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"
      },child:[]
    },{
      tag:"path",attr:{
        d:"M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"
      },child:[]
    }]
  })(n)
}
const zg=({
  className:n
})=>Ut.jsxs("svg",{
  className:`bloopi-icon ${n||""
  }`,viewBox:"0 0 36 36",xmlnsXlink:"http://www.w3.org/1999/xlink",xmlns:"http://www.w3.org/2000/svg",children:[Ut.jsxs("defs",{
    children:[Ut.jsxs("linearGradient",{
      id:"bloopi_icon_grad",children:[Ut.jsx("stop",{
        style:{
          stopColor:"#dffbcd",stopOpacity:1
        },offset:0
      }),Ut.jsx("stop",{
        style:{
          stopColor:"#0543ec",stopOpacity:1
        },offset:".25"
      }),Ut.jsx("stop",{
        style:{
          stopColor:"#914dea",stopOpacity:1
        },offset:".5"
      }),Ut.jsx("stop",{
        style:{
          stopColor:"#e7252d",stopOpacity:1
        },offset:".75"
      }),Ut.jsx("stop",{
        style:{
          stopColor:"#f7c42d",stopOpacity:1
        },offset:1
      })]
    }),Ut.jsx("linearGradient",{
      xlinkHref:"#bloopi_icon_grad",id:"bloopi_icon_grad_shape",x1:0,y1:"16.461",x2:"35.928",y2:"16.461",gradientUnits:"userSpaceOnUse",gradientTransform:"scale(1.002 1.09348)"
    })]
  }),Ut.jsx("path",{
    d:"M32.33 18.026c2.258 1.797 3.67 4.673 3.67 7.96C36 31.532 31.906 36 26.824 36H0V15.971h10.965v8.012h15.859c.988.051 1.74.924 1.74 2.003 0 1.078-.752 1.951-1.74 2.003H7.34v-8.012h-3.67v12.017h23.2c3.011 0 5.458-2.67 5.458-6.008 0-3.133-2.305-5.803-5.176-5.957H14.635v-4.006h12.377c2.964-.154 5.317-2.722 5.317-6.009 0-3.338-2.447-6.008-5.458-6.008H3.67V8.01h23.153c.988.052 1.74.925 1.74 2.003 0 1.079-.752 1.952-1.74 2.003H0V0h26.824C31.906 0 36 4.468 36 10.014c0 3.287-1.412 6.163-3.67 8.012z",style:{
      fill:"url(#bloopi_icon_grad_shape)"
    }
  })]
});
function Ag(n){
  return Y({
    attr:{
      viewBox:"0 0 448 512"
    },child:[{
      tag:"path",attr:{
        d:"M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
      },child:[]
    }]
  })(n)
}
function Vg(n){
  return Y({
    attr:{
      viewBox:"0 0 320 512"
    },child:[{
      tag:"path",attr:{
        d:"M278.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L210.7 256 73.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"
      },child:[]
    }]
  })(n)
}
function Dg(n){
  return Y({
    attr:{
      viewBox:"0 0 576 512"
    },child:[{
      tag:"path",attr:{
        d:"M183.6 469.6C177.5 476.2 169 480 160 480s-17.5-3.8-23.6-10.4l-88-96c-11.9-13-11.1-33.3 2-45.2s33.3-11.1 45.2 2L128 365.7 128 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 301.7 32.4-35.4c11.9-13 32.2-13.9 45.2-2s13.9 32.2 2 45.2l-88 96zM320 64c0-17.7 14.3-32 32-32l128 0c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9L429.3 160l50.7 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9L402.7 96 352 96c-17.7 0-32-14.3-32-32zm96 192c12.1 0 23.2 6.8 28.6 17.7l64 128 16 32c7.9 15.8 1.5 35-14.3 42.9s-35 1.5-42.9-14.3L460.2 448l-88.4 0-7.2 14.3c-7.9 15.8-27.1 22.2-42.9 14.3s-22.2-27.1-14.3-42.9l16-32 64-128c5.4-10.8 16.5-17.7 28.6-17.7zM395.8 400l40.4 0L416 359.6 395.8 400z"
      },child:[]
    }]
  })(n)
}
function Rg(n){
  return Y({
    attr:{
      viewBox:"0 0 576 512"
    },child:[{
      tag:"path",attr:{
        d:"M183.6 42.4C177.5 35.8 169 32 160 32s-17.5 3.8-23.6 10.4l-88 96c-11.9 13-11.1 33.3 2 45.2s33.3 11.1 45.2-2L128 146.3 128 448c0 17.7 14.3 32 32 32s32-14.3 32-32l0-301.7 32.4 35.4c11.9 13 32.2 13.9 45.2 2s13.9-32.2 2-45.2l-88-96zM320 320c0 17.7 14.3 32 32 32l50.7 0-73.4 73.4c-9.2 9.2-11.9 22.9-6.9 34.9s16.6 19.8 29.6 19.8l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-50.7 0 73.4-73.4c9.2-9.2 11.9-22.9 6.9-34.9s-16.6-19.8-29.6-19.8l-128 0c-17.7 0-32 14.3-32 32zM416 32c-12.1 0-23.2 6.8-28.6 17.7l-64 128-16 32c-7.9 15.8-1.5 35 14.3 42.9s35 1.5 42.9-14.3l7.2-14.3 88.4 0 7.2 14.3c7.9 15.8 27.1 22.2 42.9 14.3s22.2-27.1 14.3-42.9l-16-32-64-128C439.2 38.8 428.1 32 416 32zM395.8 176L416 135.6 436.2 176l-40.4 0z"
      },child:[]
    }]
  })(n)
}
function Ng(n){
  return Y({
    attr:{
      viewBox:"0 0 448 512"
    },child:[{
      tag:"path",attr:{
        d:"M160 80c0-26.5 21.5-48 48-48l32 0c26.5 0 48 21.5 48 48l0 352c0 26.5-21.5 48-48 48l-32 0c-26.5 0-48-21.5-48-48l0-352zM0 272c0-26.5 21.5-48 48-48l32 0c26.5 0 48 21.5 48 48l0 160c0 26.5-21.5 48-48 48l-32 0c-26.5 0-48-21.5-48-48L0 272zM368 96l32 0c26.5 0 48 21.5 48 48l0 288c0 26.5-21.5 48-48 48l-32 0c-26.5 0-48-21.5-48-48l0-288c0-26.5 21.5-48 48-48z"
      },child:[]
    }]
  })(n)
}
function Fg(n){
  return Y({
    attr:{
      viewBox:"0 0 448 512"
    },child:[{
      tag:"path",attr:{
        d:"M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"
      },child:[]
    }]
  })(n)
}
function _g(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"
      },child:[]
    }]
  })(n)
}
function Og(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM169.8 165.3c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"
      },child:[]
    }]
  })(n)
}
function Bg(n){
  return Y({
    attr:{
      viewBox:"0 0 128 512"
    },child:[{
      tag:"path",attr:{
        d:"M96 64c0-17.7-14.3-32-32-32S32 46.3 32 64l0 256c0 17.7 14.3 32 32 32s32-14.3 32-32L96 64zM64 480a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"
      },child:[]
    }]
  })(n)
}
function jg(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z"
      },child:[]
    }]
  })(n)
}
function Ig(n){
  return Y({
    attr:{
      viewBox:"0 0 320 512"
    },child:[{
      tag:"path",attr:{
        d:"M48 64C21.5 64 0 85.5 0 112L0 400c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48L48 64zm192 0c-26.5 0-48 21.5-48 48l0 288c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48l-32 0z"
      },child:[]
    }]
  })(n)
}
function Ug(n){
  return Y({
    attr:{
      viewBox:"0 0 384 512"
    },child:[{
      tag:"path",attr:{
        d:"M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"
      },child:[]
    }]
  })(n)
}
function Hg(n){
  return Y({
    attr:{
      viewBox:"0 0 448 512"
    },child:[{
      tag:"path",attr:{
        d:"M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"
      },child:[]
    }]
  })(n)
}
function Wg(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"M320 96L192 96 144.6 24.9C137.5 14.2 145.1 0 157.9 0L354.1 0c12.8 0 20.4 14.2 13.3 24.9L320 96zM192 128l128 0c3.8 2.5 8.1 5.3 13 8.4C389.7 172.7 512 250.9 512 416c0 53-43 96-96 96L96 512c-53 0-96-43-96-96C0 250.9 122.3 172.7 179 136.4c0 0 0 0 0 0s0 0 0 0c4.8-3.1 9.2-5.9 13-8.4zm84 88c0-11-9-20-20-20s-20 9-20 20l0 14c-7.6 1.7-15.2 4.4-22.2 8.5c-13.9 8.3-25.9 22.8-25.8 43.9c.1 20.3 12 33.1 24.7 40.7c11 6.6 24.7 10.8 35.6 14l1.7 .5c12.6 3.8 21.8 6.8 28 10.7c5.1 3.2 5.8 5.4 5.9 8.2c.1 5-1.8 8-5.9 10.5c-5 3.1-12.9 5-21.4 4.7c-11.1-.4-21.5-3.9-35.1-8.5c-2.3-.8-4.7-1.6-7.2-2.4c-10.5-3.5-21.8 2.2-25.3 12.6s2.2 21.8 12.6 25.3c1.9 .6 4 1.3 6.1 2.1c0 0 0 0 0 0s0 0 0 0c8.3 2.9 17.9 6.2 28.2 8.4l0 14.6c0 11 9 20 20 20s20-9 20-20l0-13.8c8-1.7 16-4.5 23.2-9c14.3-8.9 25.1-24.1 24.8-45c-.3-20.3-11.7-33.4-24.6-41.6c-11.5-7.2-25.9-11.6-37.1-15c0 0 0 0 0 0l-.7-.2c-12.8-3.9-21.9-6.7-28.3-10.5c-5.2-3.1-5.3-4.9-5.3-6.7c0-3.7 1.4-6.5 6.2-9.3c5.4-3.2 13.6-5.1 21.5-5c9.6 .1 20.2 2.2 31.2 5.2c10.7 2.8 21.6-3.5 24.5-14.2s-3.5-21.6-14.2-24.5c-6.5-1.7-13.7-3.4-21.1-4.7l0-13.9z"
      },child:[]
    }]
  })(n)
}
function $g(n){
  return Y({
    attr:{
      viewBox:"0 0 640 512"
    },child:[{
      tag:"path",attr:{
        d:"M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L525.6 386.7c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8L38.8 5.1zm151 118.3C226 97.7 269.5 80 320 80c65.2 0 118.8 29.6 159.9 67.7C518.4 183.5 545 226 558.6 256c-12.6 28-36.6 66.8-70.9 100.9l-53.8-42.2c9.1-17.6 14.2-37.5 14.2-58.7c0-70.7-57.3-128-128-128c-32.2 0-61.7 11.9-84.2 31.5l-46.1-36.1zM394.9 284.2l-81.5-63.9c4.2-8.5 6.6-18.2 6.6-28.3c0-5.5-.7-10.9-2-16c.7 0 1.3 0 2 0c44.2 0 80 35.8 80 80c0 9.9-1.8 19.4-5.1 28.2zm9.4 130.3C378.8 425.4 350.7 432 320 432c-65.2 0-118.8-29.6-159.9-67.7C121.6 328.5 95 286 81.4 256c8.3-18.4 21.5-41.5 39.4-64.8L83.1 161.5C60.3 191.2 44 220.8 34.5 243.7c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1C174.5 443.2 239.2 480 320 480c47.8 0 89.9-12.9 126.2-32.5l-41.9-33zM192 256c0 70.7 57.3 128 128 128c13.3 0 26.1-2 38.2-5.8L302 334c-23.5-5.4-43.1-21.2-53.7-42.3l-56.1-44.2c-.2 2.8-.3 5.6-.3 8.5z"
      },child:[]
    }]
  })(n)
}
function Kg(n){
  return Y({
    attr:{
      viewBox:"0 0 576 512"
    },child:[{
      tag:"path",attr:{
        d:"M288 80c-65.2 0-118.8 29.6-159.9 67.7C89.6 183.5 63 226 49.4 256c13.6 30 40.2 72.5 78.6 108.3C169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256c-13.6-30-40.2-72.5-78.6-108.3C406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1c3.3 7.9 3.3 16.7 0 24.6c-14.9 35.7-46.2 87.7-93 131.1C433.5 443.2 368.8 480 288 480s-145.5-36.8-192.6-80.6C48.6 356 17.3 304 2.5 268.3c-3.3-7.9-3.3-16.7 0-24.6C17.3 208 48.6 156 95.4 112.6zM288 336c44.2 0 80-35.8 80-80s-35.8-80-80-80c-.7 0-1.3 0-2 0c1.3 5.1 2 10.5 2 16c0 35.3-28.7 64-64 64c-5.5 0-10.9-.7-16-2c0 .7 0 1.3 0 2c0 44.2 35.8 80 80 80zm0-208a128 128 0 1 1 0 256 128 128 0 1 1 0-256z"
      },child:[]
    }]
  })(n)
}
const Pf=nt.createContext({
  
});
function Pp(n){
  const i=nt.useRef(null);
  return i.current===null&&(i.current=n()),
  i.current
}
const gl=nt.createContext(null),
Ef=nt.createContext({
  transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"
});
function Ep(n=!0){
  const i=nt.useContext(gl);
  if(i===null)return[!0,null];
  const{
    isPresent:o,
    onExitComplete:l,
    register:c
  }
  =i,
  d=nt.useId();
  nt.useEffect(()=>{
    n&&c(d)
  },[n]);
  const h=nt.useCallback(()=>n&&l&&l(d),[d,l,n]);
  return!o&&l?[!1,h]:[!0]
}
const vl=typeof window<"u",
Tp=vl?nt.useLayoutEffect:nt.useEffect,
te=n=>n;
let Tf=te;
function yl(n){
  let i;
  return()=>(i===void 0&&(i=n()),i)
}
const cr=(n,i,o)=>{
  const l=i-n;
  return l===0?1:(o-n)/l
},
_e=n=>1e3*n,
Oe=n=>n/1e3,
Lp=!1,
xa=["read","resolveKeyframes","update","preRender","render","postRender"];
function Lf(n,i){
  let o=!1,
  l=!0;
  const c={
    delta:0,
    timestamp:0,
    isProcessing:!1
  },
  d=()=>o=!0,
  h=xa.reduce((P,M)=>(P[M]=(function(F){
    let R=new Set,j=new Set,B=!1,K=!1;const I=new WeakSet;let H={
      delta:0,timestamp:0,isProcessing:!1
    };function Q(X){
      I.has(X)&&(q.schedule(X),F()),X(H)
    }
    const q={
      schedule:(X,at=!1,wt=!1)=>{
        const xt=wt&&B?R:j;return at&&I.add(X),xt.has(X)||xt.add(X),X
      },cancel:X=>{
        j.delete(X),I.delete(X)
      },process:X=>{
        H=X,B?K=!0:(B=!0,[R,j]=[j,R],R.forEach(Q),R.clear(),B=!1,K&&(K=!1,q.process(X)))
      }
    };return q
  })(d),P),{
    
  }),
  {
    read:f,
    resolveKeyframes:m,
    update:g,
    preRender:v,
    render:w,
    postRender:x
  }
  =h,
  E=()=>{
    const P=performance.now();
    o=!1,
    c.delta=l?1e3/60:Math.max(Math.min(P-c.timestamp,40),1),
    c.timestamp=P,
    c.isProcessing=!0,
    f.process(c),
    m.process(c),
    g.process(c),
    v.process(c),
    w.process(c),
    x.process(c),
    c.isProcessing=!1,
    o&&i&&(l=!1,n(E))
  };
  return{
    schedule:xa.reduce((P,M)=>{
      const F=h[M];return P[M]=(R,j=!1,B=!1)=>(o||(o=!0,l=!0,c.isProcessing||n(E)),F.schedule(R,j,B)),P
    },{
      
    }),
    cancel:P=>{
      for(let M=0;M<xa.length;M++)h[xa[M]].cancel(P)
    },
    state:c,
    steps:h
  }
}
const{
  schedule:ht,
  cancel:sn,
  state:At,
  steps:js
}
=Lf(typeof requestAnimationFrame<"u"?requestAnimationFrame:te,!0),
Mf=nt.createContext({
  strict:!1
}),
eh={
  animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],
  exit:["exit"],
  drag:["drag","dragControls"],
  focus:["whileFocus"],
  hover:["whileHover","onHoverStart","onHoverEnd"],
  tap:["whileTap","onTap","onTapStart","onTapCancel"],
  pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],
  inView:["whileInView","onViewportEnter","onViewportLeave"],
  layout:["layout","layoutId"]
},
ur={
  
};
for(const n in eh)ur[n]={
  isEnabled:i=>eh[n].some(o=>!!i[o])
};
const Mp=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);
function za(n){
  return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||Mp.has(n)
}
let zf=n=>!za(n);
try{
  (nh=require("@emotion/is-prop-valid").default)&&(zf=n=>n.startsWith("on")?!za(n):nh(n))
}
catch{
  
}
var nh;
function zp(n){
  if(typeof Proxy>"u")return n;
  const i=new Map;
  return new Proxy((...o)=>n(...o),{
    get:(o,l)=>l==="create"?n:(i.has(l)||i.set(l,n(l)),i.get(l))
  })
}
const Fa=nt.createContext({
  
});
function si(n){
  return typeof n=="string"||Array.isArray(n)
}
function _a(n){
  return n!==null&&typeof n=="object"&&typeof n.start=="function"
}
const bl=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],
wl=["initial",...bl];
function Oa(n){
  return _a(n.animate)||wl.some(i=>si(n[i]))
}
function Af(n){
  return!!(Oa(n)||n.variants)
}
function Ap(n){
  const{
    initial:i,
    animate:o
  }
  =(function(l,c){
    if(Oa(l)){
      const{
        initial:d,animate:h
      }
      =l;return{
        initial:d===!1||si(d)?d:void 0,animate:si(h)?h:void 0
      }
    }
    return l.inherit!==!1?c:{
      
    }
  })(n,nt.useContext(Fa));
  return nt.useMemo(()=>({
    initial:i,animate:o
  }),[rh(i),rh(o)])
}
function rh(n){
  return Array.isArray(n)?n.join(" "):n
}
const Vp=Symbol.for("motionComponentSymbol");
function ar(n){
  return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")
}
function Dp(n,i,o){
  return nt.useCallback(l=>{
    l&&n.onMount&&n.onMount(l),i&&(l?i.mount(l):i.unmount()),o&&(typeof o=="function"?o(l):ar(o)&&(o.current=l))
  },[i])
}
const xl=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),
Vf="data-"+xl("framerAppearId"),
{
  schedule:kl
}
=Lf(queueMicrotask,!1),
Df=nt.createContext({
  
});
function Rp(n,i,o,l,c){
  var d,
  h;
  const{
    visualElement:f
  }
  =nt.useContext(Fa),
  m=nt.useContext(Mf),
  g=nt.useContext(gl),
  v=nt.useContext(Ef).reducedMotion,
  w=nt.useRef(null);
  l=l||m.renderer,
  !w.current&&l&&(w.current=l(n,{
    visualState:i,parent:f,props:o,presenceContext:g,blockInitialAnimation:!!g&&g.initial===!1,reducedMotionConfig:v
  }));
  const x=w.current,
  E=nt.useContext(Df);
  !x||x.projection||!c||x.type!=="html"&&x.type!=="svg"||(function(R,j,B,K){
    const{
      layoutId:I,layout:H,drag:Q,dragConstraints:q,layoutScroll:X,layoutRoot:at
    }
    =j;R.projection=new B(R.latestValues,j["data-framer-portal-id"]?void 0:Rf(R.parent)),R.projection.setOptions({
      layoutId:I,layout:H,alwaysMeasureLayout:!!Q||q&&ar(q),visualElement:R,animationType:typeof H=="string"?H:"both",initialPromotionConfig:K,layoutScroll:X,layoutRoot:at
    })
  })(w.current,o,c,E);
  const P=nt.useRef(!1);
  nt.useInsertionEffect(()=>{
    x&&P.current&&x.update(o,g)
  });
  const M=o[Vf],
  F=nt.useRef(!!M&&!(!((d=window.MotionHandoffIsComplete)===null||d===void 0)&&d.call(window,M))&&((h=window.MotionHasOptimisedAnimation)===null||h===void 0?void 0:h.call(window,M)));
  return Tp(()=>{
    x&&(P.current=!0,window.MotionIsMounted=!0,x.updateFeatures(),kl.render(x.render),F.current&&x.animationState&&x.animationState.animateChanges())
  }),
  nt.useEffect(()=>{
    x&&(!F.current&&x.animationState&&x.animationState.animateChanges(),F.current&&(queueMicrotask(()=>{
      var R;(R=window.MotionHandoffMarkAsComplete)===null||R===void 0||R.call(window,M)
    }),F.current=!1))
  }),
  x
}
function Rf(n){
  if(n)return n.options.allowProjection!==!1?n.projection:Rf(n.parent)
}
function Np({
  preloadedFeatures:n,createVisualElement:i,useRender:o,useVisualState:l,Component:c
}){
  var d,
  h;
  function f(g,v){
    let w;
    const x={
      ...nt.useContext(Ef),
      ...g,
      layoutId:Fp(g)
    },
    {
      isStatic:E
    }
    =x,
    P=Ap(g),
    M=l(g,E);
    if(!E&&vl){
      nt.useContext(Mf).strict;
      const F=(function(R){
        const{
          drag:j,layout:B
        }
        =ur;if(!j&&!B)return{
          
        };const K={
          ...j,...B
        };return{
          MeasureLayout:j?.isEnabled(R)||B?.isEnabled(R)?K.MeasureLayout:void 0,ProjectionNode:K.ProjectionNode
        }
      })(x);
      w=F.MeasureLayout,
      P.visualElement=Rp(c,M,x,i,F.ProjectionNode)
    }
    return Ut.jsxs(Fa.Provider,{
      value:P,children:[w&&P.visualElement?Ut.jsx(w,{
        visualElement:P.visualElement,...x
      }):null,o(c,g,Dp(M,P.visualElement,v),M,E,P.visualElement)]
    })
  }
  n&&(function(g){
    for(const v in g)ur[v]={
      ...ur[v],...g[v]
    }
  })(n),
  f.displayName=`motion.${typeof c=="string"?c:`create(${(h=(d=c.displayName)!==null&&d!==void 0?d:c.name)!==null&&h!==void 0?h:""
    })`
  }`;
  const m=nt.forwardRef(f);
  return m[Vp]=c,
  m
}
function Fp({
  layoutId:n
}){
  const i=nt.useContext(Pf).id;
  return i&&n!==void 0?i+"-"+n:n
}
const _p=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];
function Sl(n){
  return typeof n=="string"&&!n.includes("-")&&!!(_p.indexOf(n)>-1||/[A-Z]/u.test(n))
}
function ih(n){
  const i=[{
    
  },{
    
  }];
  return n?.values.forEach((o,l)=>{
    i[0][l]=o.get(),i[1][l]=o.getVelocity()
  }),
  i
}
function Cl(n,i,o,l){
  if(typeof i=="function"){
    const[c,d]=ih(l);
    i=i(o!==void 0?o:n.custom,c,d)
  }
  if(typeof i=="string"&&(i=n.variants&&n.variants[i]),typeof i=="function"){
    const[c,d]=ih(l);
    i=i(o!==void 0?o:n.custom,c,d)
  }
  return i
}
const el=n=>Array.isArray(n),
Op=n=>el(n)?n[n.length-1]||0:n,
_t=n=>!!(n&&n.getVelocity);
function Ca(n){
  const i=_t(n)?n.get():n;
  return o=i,
  o&&typeof o=="object"&&o.mix&&o.toValue?i.toValue():i;
  var o
}
const Nf=n=>(i,o)=>{
  const l=nt.useContext(Fa),
  c=nt.useContext(gl),
  d=()=>(function({
    scrapeMotionValuesFromProps:h,createRenderState:f,onUpdate:m
  },g,v,w){
    const x={
      latestValues:Bp(g,v,w,h),renderState:f()
    };return m&&(x.onMount=E=>m({
      props:g,current:E,...x
    }),x.onUpdate=E=>m(E)),x
  })(n,i,l,c);
  return o?d():Pp(d)
};
function Bp(n,i,o,l){
  const c={
    
  },
  d=l(n,{
    
  });
  for(const x in d)c[x]=Ca(d[x]);
  let{
    initial:h,
    animate:f
  }
  =n;
  const m=Oa(n),
  g=Af(n);
  i&&g&&!m&&n.inherit!==!1&&(h===void 0&&(h=i.initial),f===void 0&&(f=i.animate));
  let v=!!o&&o.initial===!1;
  v=v||h===!1;
  const w=v?f:h;
  if(w&&typeof w!="boolean"&&!_a(w)){
    const x=Array.isArray(w)?w:[w];
    for(let E=0;E<x.length;E++){
      const P=Cl(n,x[E]);
      if(P){
        const{
          transitionEnd:M,
          transition:F,
          ...R
        }
        =P;
        for(const j in R){
          let B=R[j];
          Array.isArray(B)&&(B=B[v?B.length-1:0]),
          B!==null&&(c[j]=B)
        }
        for(const j in M)c[j]=M[j]
      }
    }
  }
  return c
}
const dr=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],
Mn=new Set(dr),
Ff=n=>i=>typeof i=="string"&&i.startsWith(n),
_f=Ff("--"),
jp=Ff("var(--"),
Pl=n=>!!jp(n)&&Ip.test(n.split("/*")[0].trim()),
Ip=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
ah=(n,i)=>i&&typeof n=="number"?i.transform(n):n,
Be=(n,i,o)=>o>i?i:o<n?n:o,
hr={
  test:n=>typeof n=="number",
  parse:parseFloat,
  transform:n=>n
},
li={
  ...hr,
  transform:n=>Be(0,1,n)
},
ka={
  ...hr,
  default:1
},
di=n=>({
  test:i=>typeof i=="string"&&i.endsWith(n)&&i.split(" ").length===1,parse:parseFloat,transform:i=>`${i
  }${n
  }`
}),
on=di("deg"),
Ee=di("%"),
Z=di("px"),
Up=di("vh"),
Hp=di("vw"),
oh={
  ...Ee,
  parse:n=>Ee.parse(n)/100,
  transform:n=>Ee.transform(100*n)
},
Wp={
  borderWidth:Z,
  borderTopWidth:Z,
  borderRightWidth:Z,
  borderBottomWidth:Z,
  borderLeftWidth:Z,
  borderRadius:Z,
  radius:Z,
  borderTopLeftRadius:Z,
  borderTopRightRadius:Z,
  borderBottomRightRadius:Z,
  borderBottomLeftRadius:Z,
  width:Z,
  maxWidth:Z,
  height:Z,
  maxHeight:Z,
  top:Z,
  right:Z,
  bottom:Z,
  left:Z,
  padding:Z,
  paddingTop:Z,
  paddingRight:Z,
  paddingBottom:Z,
  paddingLeft:Z,
  margin:Z,
  marginTop:Z,
  marginRight:Z,
  marginBottom:Z,
  marginLeft:Z,
  backgroundPositionX:Z,
  backgroundPositionY:Z
},
$p={
  rotate:on,
  rotateX:on,
  rotateY:on,
  rotateZ:on,
  scale:ka,
  scaleX:ka,
  scaleY:ka,
  scaleZ:ka,
  skew:on,
  skewX:on,
  skewY:on,
  distance:Z,
  translateX:Z,
  translateY:Z,
  translateZ:Z,
  x:Z,
  y:Z,
  z:Z,
  perspective:Z,
  transformPerspective:Z,
  opacity:li,
  originX:oh,
  originY:oh,
  originZ:Z
},
sh={
  ...hr,
  transform:Math.round
},
nl={
  ...Wp,
  ...$p,
  zIndex:sh,
  size:Z,
  fillOpacity:li,
  strokeOpacity:li,
  numOctaves:sh
},
Kp={
  x:"translateX",
  y:"translateY",
  z:"translateZ",
  transformPerspective:"perspective"
},
Qp=dr.length;
function El(n,i,o){
  const{
    style:l,
    vars:c,
    transformOrigin:d
  }
  =n;
  let h=!1,
  f=!1;
  for(const m in i){
    const g=i[m];
    if(Mn.has(m))h=!0;
    else if(_f(m))c[m]=g;
    else{
      const v=ah(g,nl[m]);
      m.startsWith("origin")?(f=!0,d[m]=v):l[m]=v
    }
  }
  if(i.transform||(h||o?l.transform=(function(m,g,v){
    let w="",x=!0;for(let E=0;E<Qp;E++){
      const P=dr[E],M=m[P];if(M===void 0)continue;let F=!0;if(F=typeof M=="number"?M===(P.startsWith("scale")?1:0):parseFloat(M)===0,!F||v){
        const R=ah(M,nl[P]);F||(x=!1,w+=`${Kp[P]||P
        }(${R
        }) `),v&&(g[P]=R)
      }
    }
    return w=w.trim(),v?w=v(g,x?"":w):x&&(w="none"),w
  })(i,n.transform,o):l.transform&&(l.transform="none")),f){
    const{
      originX:m="50%",
      originY:g="50%",
      originZ:v=0
    }
    =d;
    l.transformOrigin=`${m
    } ${g
    } ${v
    }`
  }
}
const Yp={
  offset:"stroke-dashoffset",
  array:"stroke-dasharray"
},
Xp={
  offset:"strokeDashoffset",
  array:"strokeDasharray"
};
function lh(n,i,o){
  return typeof n=="string"?n:Z.transform(i+o*n)
}
function Tl(n,{
  attrX:i,attrY:o,attrScale:l,originX:c,originY:d,pathLength:h,pathSpacing:f=1,pathOffset:m=0,...g
},v,w){
  if(El(n,g,w),v)return void(n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox));
  n.attrs=n.style,
  n.style={
    
  };
  const{
    attrs:x,
    style:E,
    dimensions:P
  }
  =n;
  x.transform&&(P&&(E.transform=x.transform),delete x.transform),
  P&&(c!==void 0||d!==void 0||E.transform)&&(E.transformOrigin=(function(M,F,R){
    return`${lh(F,M.x,M.width)
    } ${lh(R,M.y,M.height)
    }`
  })(P,c!==void 0?c:.5,d!==void 0?d:.5)),
  i!==void 0&&(x.x=i),
  o!==void 0&&(x.y=o),
  l!==void 0&&(x.scale=l),
  h!==void 0&&(function(M,F,R=1,j=0,B=!0){
    M.pathLength=1;const K=B?Yp:Xp;M[K.offset]=Z.transform(-j);const I=Z.transform(F),H=Z.transform(R);M[K.array]=`${I
    } ${H
    }`
  })(x,h,f,m,!1)
}
const Zp=()=>({
  style:{
    
  },transform:{
    
  },transformOrigin:{
    
  },vars:{
    
  }
}),
qp=()=>({
  style:{
    
  },transform:{
    
  },transformOrigin:{
    
  },vars:{
    
  },attrs:{
    
  }
}),
Ll=n=>typeof n=="string"&&n.toLowerCase()==="svg";
function Of(n,{
  style:i,vars:o
},l,c){
  Object.assign(n.style,i,c&&c.getProjectionStyles(l));
  for(const d in o)n.style.setProperty(d,o[d])
}
const Bf=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);
function jf(n,i,o,l){
  Of(n,i,void 0,l);
  for(const c in i.attrs)n.setAttribute(Bf.has(c)?c:xl(c),i.attrs[c])
}
const Aa={
  
};
function If(n,{
  layout:i,layoutId:o
}){
  return Mn.has(n)||n.startsWith("origin")||(i||o!==void 0)&&(!!Aa[n]||n==="opacity")
}
function Ml(n,i,o){
  var l;
  const{
    style:c
  }
  =n,
  d={
    
  };
  for(const h in c)(_t(c[h])||i.style&&_t(i.style[h])||If(h,n)||((l=o?.getValue(h))===null||l===void 0?void 0:l.liveStyle)!==void 0)&&(d[h]=c[h]);
  return d
}
function Uf(n,i,o){
  const l=Ml(n,i,o);
  for(const c in n)(_t(n[c])||_t(i[c]))&&(l[dr.indexOf(c)!==-1?"attr"+c.charAt(0).toUpperCase()+c.substring(1):c]=n[c]);
  return l
}
const uh=["x","y","width","height","cx","cy","r"],
Gp={
  useVisualState:Nf({
    scrapeMotionValuesFromProps:Uf,createRenderState:qp,onUpdate:({
      props:n,prevProps:i,current:o,renderState:l,latestValues:c
    })=>{
      if(!o)return;let d=!!n.drag;if(!d){
        for(const f in c)if(Mn.has(f)){
          d=!0;break
        }
      }
      if(!d)return;let h=!i;if(i)for(let f=0;f<uh.length;f++){
        const m=uh[f];n[m]!==i[m]&&(h=!0)
      }
      h&&ht.read(()=>{
        (function(f,m){
          try{
            m.dimensions=typeof f.getBBox=="function"?f.getBBox():f.getBoundingClientRect()
          }
          catch{
            m.dimensions={
              x:0,y:0,width:0,height:0
            }
          }
        })(o,l),ht.render(()=>{
          Tl(l,c,Ll(o.tagName),n.transformTemplate),jf(o,l)
        })
      })
    }
  })
},
Jp={
  useVisualState:Nf({
    scrapeMotionValuesFromProps:Ml,createRenderState:Zp
  })
};
function Hf(n,i,o){
  for(const l in i)_t(i[l])||If(l,o)||(n[l]=i[l])
}
function tm(n,i){
  const o={
    
  };
  return Hf(o,n.style||{
    
  },n),
  Object.assign(o,(function({
    transformTemplate:l
  },c){
    return nt.useMemo(()=>{
      const d={
        style:{
          
        },transform:{
          
        },transformOrigin:{
          
        },vars:{
          
        }
      };return El(d,c,l),Object.assign({
        
      },d.vars,d.style)
    },[c])
  })(n,i)),
  o
}
function em(n,i){
  const o={
    
  },
  l=tm(n,i);
  return n.drag&&n.dragListener!==!1&&(o.draggable=!1,l.userSelect=l.WebkitUserSelect=l.WebkitTouchCallout="none",l.touchAction=n.drag===!0?"none":"pan-"+(n.drag==="x"?"y":"x")),
  n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(o.tabIndex=0),
  o.style=l,
  o
}
function nm(n,i,o,l){
  const c=nt.useMemo(()=>{
    const d={
      style:{
        
      },transform:{
        
      },transformOrigin:{
        
      },vars:{
        
      },attrs:{
        
      }
    };return Tl(d,i,Ll(l),n.transformTemplate),{
      ...d.attrs,style:{
        ...d.style
      }
    }
  },[i]);
  if(n.style){
    const d={
      
    };
    Hf(d,n.style,n),
    c.style={
      ...d,
      ...c.style
    }
  }
  return c
}
function rm(n=!1){
  return(i,o,l,{
    latestValues:c
  },d)=>{
    const h=(Sl(i)?nm:em)(o,c,d,i),
    f=(function(w,x,E){
      const P={
        
      };for(const M in w)M==="values"&&typeof w.values=="object"||(zf(M)||E===!0&&za(M)||!x&&!za(M)||w.draggable&&M.startsWith("onDrag"))&&(P[M]=w[M]);return P
    })(o,typeof i=="string",n),
    m=i!==nt.Fragment?{
      ...f,
      ...h,
      ref:l
    }
    :{
      
    },
    {
      children:g
    }
    =o,
    v=nt.useMemo(()=>_t(g)?g.get():g,[g]);
    return nt.createElement(i,{
      ...m,children:v
    })
  }
}
function im(n,i){
  return function(o,{
    forwardMotionProps:l
  }
  ={
    forwardMotionProps:!1
  }){
    return Np({
      ...Sl(o)?Gp:Jp,preloadedFeatures:n,useRender:rm(l),createVisualElement:i,Component:o
    })
  }
}
function Wf(n,i){
  if(!Array.isArray(i))return!1;
  const o=i.length;
  if(o!==n.length)return!1;
  for(let l=0;l<o;l++)if(i[l]!==n[l])return!1;
  return!0
}
function Ba(n,i,o){
  const l=n.getProps();
  return Cl(l,i,o!==void 0?o:l.custom,n)
}
const am=yl(()=>window.ScrollTimeline!==void 0);
class om{
  constructor(i){
    this.stop=()=>this.runAll("stop"),
    this.animations=i.filter(Boolean)
  }
  get finished(){
    return Promise.all(this.animations.map(i=>"finished"in i?i.finished:i))
  }
  getAll(i){
    return this.animations[0][i]
  }
  setAll(i,o){
    for(let l=0;l<this.animations.length;l++)this.animations[l][i]=o
  }
  attachTimeline(i,o){
    const l=this.animations.map(c=>am()&&c.attachTimeline?c.attachTimeline(i):typeof o=="function"?o(c):void 0);
    return()=>{
      l.forEach((c,d)=>{
        c&&c(),this.animations[d].stop()
      })
    }
  }
  get time(){
    return this.getAll("time")
  }
  set time(i){
    this.setAll("time",i)
  }
  get speed(){
    return this.getAll("speed")
  }
  set speed(i){
    this.setAll("speed",i)
  }
  get startTime(){
    return this.getAll("startTime")
  }
  get duration(){
    let i=0;
    for(let o=0;o<this.animations.length;o++)i=Math.max(i,this.animations[o].duration);
    return i
  }
  runAll(i){
    this.animations.forEach(o=>o[i]())
  }
  flatten(){
    this.runAll("flatten")
  }
  play(){
    this.runAll("play")
  }
  pause(){
    this.runAll("pause")
  }
  cancel(){
    this.runAll("cancel")
  }
  complete(){
    this.runAll("complete")
  }
}
class sm extends om{
  then(i,o){
    return Promise.all(this.animations).then(i).catch(o)
  }
}
function zl(n,i){
  return n?n[i]||n.default||n:void 0
}
const rl=2e4;
function $f(n){
  let i=0,
  o=n.next(i);
  for(;!o.done&&i<rl;)i+=50,
  o=n.next(i);
  return i>=rl?1/0:i
}
function Al(n){
  return typeof n=="function"
}
function ch(n,i){
  n.timeline=i,
  n.onfinish=null
}
const Vl=n=>Array.isArray(n)&&typeof n[0]=="number",
lm={
  linearEasing:void 0
};
function um(n,i){
  const o=yl(n);
  return()=>{
    var l;
    return(l=lm[i])!==null&&l!==void 0?l:o()
  }
}
const Va=um(()=>{
  try{
    document.createElement("div").animate({
      opacity:0
    },{
      easing:"linear(0, 1)"
    })
  }
  catch{
    return!1
  }
  return!0
},"linearEasing"),
Kf=(n,i,o=10)=>{
  let l="";
  const c=Math.max(Math.round(i/o),2);
  for(let d=0;d<c;d++)l+=n(cr(0,c-1,d))+", ";
  return`linear(${l.substring(0,l.length-2)
  })`
};
function Qf(n){
  return!!(typeof n=="function"&&Va()||!n||typeof n=="string"&&(n in il||Va())||Vl(n)||Array.isArray(n)&&n.every(Qf))
}
const ti=([n,i,o,l])=>`cubic-bezier(${n
}, ${i
}, ${o
}, ${l
})`,
il={
  linear:"linear",
  ease:"ease",
  easeIn:"ease-in",
  easeOut:"ease-out",
  easeInOut:"ease-in-out",
  circIn:ti([0,.65,.55,1]),
  circOut:ti([.55,0,1,.45]),
  backIn:ti([.31,.01,.66,-.59]),
  backOut:ti([.33,1.53,.69,.99])
};
function Yf(n,i){
  return n?typeof n=="function"&&Va()?Kf(n,i):Vl(n)?ti(n):Array.isArray(n)?n.map(o=>Yf(o,i)||il.easeOut):il[n]:void 0
}
const ve={
  x:!1,
  y:!1
};
function Xf(){
  return ve.x||ve.y
}
function Zf(n,i){
  const o=(function(c){
    if(c instanceof Element)return[c];if(typeof c=="string"){
      const d=document.querySelectorAll(c);return d?Array.from(d):[]
    }
    return Array.from(c)
  })(n),
  l=new AbortController;
  return[o,{
    passive:!0,...i,signal:l.signal
  },()=>l.abort()]
}
function dh(n){
  return i=>{
    i.pointerType==="touch"||Xf()||n(i)
  }
}
const qf=(n,i)=>!!i&&(n===i||qf(n,i.parentElement)),
Dl=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,
cm=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]),
Gr=new WeakSet;
function hh(n){
  return i=>{
    i.key==="Enter"&&n(i)
  }
}
function Is(n,i){
  n.dispatchEvent(new PointerEvent("pointer"+i,{
    isPrimary:!0,bubbles:!0
  }))
}
function fh(n){
  return Dl(n)&&!Xf()
}
function dm(n,i,o={
  
}){
  const[l,c,d]=Zf(n,o),
  h=f=>{
    const m=f.currentTarget;
    if(!fh(f)||Gr.has(m))return;
    Gr.add(m);
    const g=i(f),
    v=(E,P)=>{
      window.removeEventListener("pointerup",w),
      window.removeEventListener("pointercancel",x),
      fh(E)&&Gr.has(m)&&(Gr.delete(m),typeof g=="function"&&g(E,{
        success:P
      }))
    },
    w=E=>{
      v(E,o.useGlobalTarget||qf(m,E.target))
    },
    x=E=>{
      v(E,!1)
    };
    window.addEventListener("pointerup",w,c),
    window.addEventListener("pointercancel",x,c)
  };
  return l.forEach(f=>{
    (function(m){
      return cm.has(m.tagName)||m.tabIndex!==-1
    })(f)||f.getAttribute("tabindex")!==null||(f.tabIndex=0),(o.useGlobalTarget?window:f).addEventListener("pointerdown",h,c),f.addEventListener("focus",m=>((g,v)=>{
      const w=g.currentTarget;if(!w)return;const x=hh(()=>{
        if(Gr.has(w))return;Is(w,"down");const E=hh(()=>{
          Is(w,"up")
        });w.addEventListener("keyup",E,v),w.addEventListener("blur",()=>Is(w,"cancel"),v)
      });w.addEventListener("keydown",x,v),w.addEventListener("blur",()=>w.removeEventListener("keydown",x),v)
    })(m,c),c)
  }),
  d
}
const Gf=new Set(["width","height","top","left","right","bottom",...dr]);
let Pa;
function hm(){
  Pa=void 0
}
const Te={
  now:()=>(Pa===void 0&&Te.set(At.isProcessing||Lp?At.timestamp:performance.now()),Pa),
  set:n=>{
    Pa=n,
    queueMicrotask(hm)
  }
};
function Rl(n,i){
  n.indexOf(i)===-1&&n.push(i)
}
function Nl(n,i){
  const o=n.indexOf(i);
  o>-1&&n.splice(o,1)
}
class Fl{
  constructor(){
    this.subscriptions=[]
  }
  add(i){
    return Rl(this.subscriptions,i),
    ()=>Nl(this.subscriptions,i)
  }
  notify(i,o,l){
    const c=this.subscriptions.length;
    if(c)if(c===1)this.subscriptions[0](i,o,l);
    else for(let d=0;d<c;d++){
      const h=this.subscriptions[d];
      h&&h(i,o,l)
    }
  }
  getSize(){
    return this.subscriptions.length
  }
  clear(){
    this.subscriptions.length=0
  }
}
function Jf(n,i){
  return i?n*(1e3/i):0
}
class fm{
  constructor(i,o={
    
  }){
    this.version="11.18.2",
    this.canTrackVelocity=null,
    this.events={
      
    },
    this.updateAndNotify=(l,c=!0)=>{
      const d=Te.now();
      this.updatedAt!==d&&this.setPrevFrameValue(),
      this.prev=this.current,
      this.setCurrent(l),
      this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),
      c&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)
    },
    this.hasAnimated=!1,
    this.setCurrent(i),
    this.owner=o.owner
  }
  setCurrent(i){
    var o;
    this.current=i,
    this.updatedAt=Te.now(),
    this.canTrackVelocity===null&&i!==void 0&&(this.canTrackVelocity=(o=this.current,!isNaN(parseFloat(o))))
  }
  setPrevFrameValue(i=this.current){
    this.prevFrameValue=i,
    this.prevUpdatedAt=this.updatedAt
  }
  onChange(i){
    return this.on("change",i)
  }
  on(i,o){
    this.events[i]||(this.events[i]=new Fl);
    const l=this.events[i].add(o);
    return i==="change"?()=>{
      l(),
      ht.read(()=>{
        this.events.change.getSize()||this.stop()
      })
    }
    :l
  }
  clearListeners(){
    for(const i in this.events)this.events[i].clear()
  }
  attach(i,o){
    this.passiveEffect=i,
    this.stopPassiveEffect=o
  }
  set(i,o=!0){
    o&&this.passiveEffect?this.passiveEffect(i,this.updateAndNotify):this.updateAndNotify(i,o)
  }
  setWithVelocity(i,o,l){
    this.set(o),
    this.prev=void 0,
    this.prevFrameValue=i,
    this.prevUpdatedAt=this.updatedAt-l
  }
  jump(i,o=!0){
    this.updateAndNotify(i),
    this.prev=i,
    this.prevUpdatedAt=this.prevFrameValue=void 0,
    o&&this.stop(),
    this.stopPassiveEffect&&this.stopPassiveEffect()
  }
  get(){
    return this.current
  }
  getPrevious(){
    return this.prev
  }
  getVelocity(){
    const i=Te.now();
    if(!this.canTrackVelocity||this.prevFrameValue===void 0||i-this.updatedAt>30)return 0;
    const o=Math.min(this.updatedAt-this.prevUpdatedAt,30);
    return Jf(parseFloat(this.current)-parseFloat(this.prevFrameValue),o)
  }
  start(i){
    return this.stop(),
    new Promise(o=>{
      this.hasAnimated=!0,this.animation=i(o),this.events.animationStart&&this.events.animationStart.notify()
    }).then(()=>{
      this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()
    })
  }
  stop(){
    this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),
    this.clearAnimation()
  }
  isAnimating(){
    return!!this.animation
  }
  clearAnimation(){
    delete this.animation
  }
  destroy(){
    this.clearListeners(),
    this.stop(),
    this.stopPassiveEffect&&this.stopPassiveEffect()
  }
}
function ni(n,i){
  return new fm(n,i)
}
function pm(n,i,o){
  n.hasValue(i)?n.getValue(i).set(o):n.addValue(i,ni(o))
}
function mm(n,i){
  const o=Ba(n,i);
  let{
    transitionEnd:l={
      
    },
    transition:c={
      
    },
    ...d
  }
  =o||{
    
  };
  d={
    ...d,
    ...l
  };
  for(const h in d)pm(n,h,Op(d[h]))
}
function al(n,i){
  const o=n.getValue("willChange");
  if(l=o,!!(_t(l)&&l.add))return o.add(i);
  var l
}
function t1(n){
  return n.props[Vf]
}
const ph=(n,i,o)=>(((1-3*o+3*i)*n+(3*o-6*i))*n+3*i)*n;
function hi(n,i,o,l){
  if(n===i&&o===l)return te;
  const c=d=>(function(h,f,m,g,v){
    let w,x,E=0;do x=f+(m-f)/2,w=ph(x,g,v)-h,w>0?m=x:f=x;while(Math.abs(w)>1e-7&&++E<12);return x
  })(d,0,1,n,o);
  return d=>d===0||d===1?d:ph(c(d),i,l)
}
const e1=n=>i=>i<=.5?n(2*i)/2:(2-n(2*(1-i)))/2,
n1=n=>i=>1-n(1-i),
r1=hi(.33,1.53,.69,.99),
_l=n1(r1),
i1=e1(_l),
a1=n=>(n*=2)<1?.5*_l(n):.5*(2-Math.pow(2,-10*(n-1))),
Ol=n=>1-Math.sin(Math.acos(n)),
o1=n1(Ol),
s1=e1(Ol),
l1=n=>/^0[^.\s]+$/u.test(n);
function gm(n){
  return typeof n=="number"?n===0:n===null||n==="none"||n==="0"||l1(n)
}
const ri=n=>Math.round(1e5*n)/1e5,
Bl=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
vm=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
jl=(n,i)=>o=>!!(typeof o=="string"&&vm.test(o)&&o.startsWith(n)||i&&!(function(l){
  return l==null
})(o)&&Object.prototype.hasOwnProperty.call(o,i)),
u1=(n,i,o)=>l=>{
  if(typeof l!="string")return l;
  const[c,d,h,f]=l.match(Bl);
  return{
    [n]:parseFloat(c),
    [i]:parseFloat(d),
    [o]:parseFloat(h),
    alpha:f!==void 0?parseFloat(f):1
  }
},
Us={
  ...hr,
  transform:n=>Math.round((i=>Be(0,255,i))(n))
},
En={
  test:jl("rgb","red"),
  parse:u1("red","green","blue"),
  transform:({
    red:n,green:i,blue:o,alpha:l=1
  })=>"rgba("+Us.transform(n)+", "+Us.transform(i)+", "+Us.transform(o)+", "+ri(li.transform(l))+")"
},
ol={
  test:jl("#"),
  parse:function(n){
    let i="",
    o="",
    l="",
    c="";
    return n.length>5?(i=n.substring(1,3),o=n.substring(3,5),l=n.substring(5,7),c=n.substring(7,9)):(i=n.substring(1,2),o=n.substring(2,3),l=n.substring(3,4),c=n.substring(4,5),i+=i,o+=o,l+=l,c+=c),
    {
      red:parseInt(i,16),
      green:parseInt(o,16),
      blue:parseInt(l,16),
      alpha:c?parseInt(c,16)/255:1
    }
  },
  transform:En.transform
},
or={
  test:jl("hsl","hue"),
  parse:u1("hue","saturation","lightness"),
  transform:({
    hue:n,saturation:i,lightness:o,alpha:l=1
  })=>"hsla("+Math.round(n)+", "+Ee.transform(ri(i))+", "+Ee.transform(ri(o))+", "+ri(li.transform(l))+")"
},
Ft={
  test:n=>En.test(n)||ol.test(n)||or.test(n),
  parse:n=>En.test(n)?En.parse(n):or.test(n)?or.parse(n):ol.parse(n),
  transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?En.transform(n):or.transform(n)
},
ym=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
c1="number",
d1="color",
bm=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ui(n){
  const i=n.toString(),
  o=[],
  l={
    color:[],
    number:[],
    var:[]
  },
  c=[];
  let d=0;
  const h=i.replace(bm,f=>(Ft.test(f)?(l.color.push(d),c.push(d1),o.push(Ft.parse(f))):f.startsWith("var(")?(l.var.push(d),c.push("var"),o.push(f)):(l.number.push(d),c.push(c1),o.push(parseFloat(f))),++d,"${}")).split("${}");
  return{
    values:o,
    split:h,
    indexes:l,
    types:c
  }
}
function mh(n){
  return ui(n).values
}
function gh(n){
  const{
    split:i,
    types:o
  }
  =ui(n),
  l=i.length;
  return c=>{
    let d="";
    for(let h=0;h<l;h++)if(d+=i[h],c[h]!==void 0){
      const f=o[h];
      d+=f===c1?ri(c[h]):f===d1?Ft.transform(c[h]):c[h]
    }
    return d
  }
}
const wm=n=>typeof n=="number"?0:n,
un={
  test:function(n){
    var i,
    o;
    return isNaN(n)&&typeof n=="string"&&(((i=n.match(Bl))===null||i===void 0?void 0:i.length)||0)+(((o=n.match(ym))===null||o===void 0?void 0:o.length)||0)>0
  },
  parse:mh,
  createTransformer:gh,
  getAnimatableNone:function(n){
    const i=mh(n);
    return gh(n)(i.map(wm))
  }
},
xm=new Set(["brightness","contrast","saturate","opacity"]);
function km(n){
  const[i,o]=n.slice(0,-1).split("(");
  if(i==="drop-shadow")return n;
  const[l]=o.match(Bl)||[];
  if(!l)return n;
  const c=o.replace(l,"");
  let d=xm.has(i)?1:0;
  return l!==o&&(d*=100),
  i+"("+d+c+")"
}
const Sm=/\b([a-z-]*)\(.*?\)/gu,
sl={
  ...un,
  getAnimatableNone:n=>{
    const i=n.match(Sm);
    return i?i.map(km).join(" "):n
  }
},
Cm={
  ...nl,
  color:Ft,
  backgroundColor:Ft,
  outlineColor:Ft,
  fill:Ft,
  stroke:Ft,
  borderColor:Ft,
  borderTopColor:Ft,
  borderRightColor:Ft,
  borderBottomColor:Ft,
  borderLeftColor:Ft,
  filter:sl,
  WebkitFilter:sl
},
Il=n=>Cm[n];
function h1(n,i){
  let o=Il(n);
  return o!==sl&&(o=un),
  o.getAnimatableNone?o.getAnimatableNone(i):void 0
}
const Pm=new Set(["auto","none","0"]),
vh=n=>n===hr||n===Z,
yh=(n,i)=>parseFloat(n.split(", ")[i]),
bh=(n,i)=>(o,{
  transform:l
})=>{
  if(l==="none"||!l)return 0;
  const c=l.match(/^matrix3d\((.+)\)$/u);
  if(c)return yh(c[1],i);
  {
    const d=l.match(/^matrix\((.+)\)$/u);
    return d?yh(d[1],n):0
  }
},
Em=new Set(["x","y","z"]),
Tm=dr.filter(n=>!Em.has(n)),
sr={
  width:({
    x:n
  },{
    paddingLeft:i="0",paddingRight:o="0"
  })=>n.max-n.min-parseFloat(i)-parseFloat(o),
  height:({
    y:n
  },{
    paddingTop:i="0",paddingBottom:o="0"
  })=>n.max-n.min-parseFloat(i)-parseFloat(o),
  top:(n,{
    top:i
  })=>parseFloat(i),
  left:(n,{
    left:i
  })=>parseFloat(i),
  bottom:({
    y:n
  },{
    top:i
  })=>parseFloat(i)+(n.max-n.min),
  right:({
    x:n
  },{
    left:i
  })=>parseFloat(i)+(n.max-n.min),
  x:bh(4,13),
  y:bh(5,14)
};
sr.translateX=sr.x,
sr.translateY=sr.y;
const Ln=new Set;
let ll=!1,
ul=!1;
function f1(){
  if(ul){
    const n=Array.from(Ln).filter(l=>l.needsMeasurement),
    i=new Set(n.map(l=>l.element)),
    o=new Map;
    i.forEach(l=>{
      const c=(function(d){
        const h=[];return Tm.forEach(f=>{
          const m=d.getValue(f);m!==void 0&&(h.push([f,m.get()]),m.set(f.startsWith("scale")?1:0))
        }),h
      })(l);c.length&&(o.set(l,c),l.render())
    }),
    n.forEach(l=>l.measureInitialState()),
    i.forEach(l=>{
      l.render();const c=o.get(l);c&&c.forEach(([d,h])=>{
        var f;(f=l.getValue(d))===null||f===void 0||f.set(h)
      })
    }),
    n.forEach(l=>l.measureEndState()),
    n.forEach(l=>{
      l.suspendedScrollY!==void 0&&window.scrollTo(0,l.suspendedScrollY)
    })
  }
  ul=!1,
  ll=!1,
  Ln.forEach(n=>n.complete()),
  Ln.clear()
}
function p1(){
  Ln.forEach(n=>{
    n.readKeyframes(),n.needsMeasurement&&(ul=!0)
  })
}
class Ul{
  constructor(i,o,l,c,d,h=!1){
    this.isComplete=!1,
    this.isAsync=!1,
    this.needsMeasurement=!1,
    this.isScheduled=!1,
    this.unresolvedKeyframes=[...i],
    this.onComplete=o,
    this.name=l,
    this.motionValue=c,
    this.element=d,
    this.isAsync=h
  }
  scheduleResolve(){
    this.isScheduled=!0,
    this.isAsync?(Ln.add(this),ll||(ll=!0,ht.read(p1),ht.resolveKeyframes(f1))):(this.readKeyframes(),this.complete())
  }
  readKeyframes(){
    const{
      unresolvedKeyframes:i,
      name:o,
      element:l,
      motionValue:c
    }
    =this;
    for(let d=0;d<i.length;d++)if(i[d]===null)if(d===0){
      const h=c?.get(),
      f=i[i.length-1];
      if(h!==void 0)i[0]=h;
      else if(l&&o){
        const m=l.readValue(o,f);
        m!=null&&(i[0]=m)
      }
      i[0]===void 0&&(i[0]=f),
      c&&h===void 0&&c.set(i[0])
    }
    else i[d]=i[d-1]
  }
  setFinalKeyframe(){
    
  }
  measureInitialState(){
    
  }
  renderEndStyles(){
    
  }
  measureEndState(){
    
  }
  complete(){
    this.isComplete=!0,
    this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),
    Ln.delete(this)
  }
  cancel(){
    this.isComplete||(this.isScheduled=!1,Ln.delete(this))
  }
  resume(){
    this.isComplete||this.scheduleResolve()
  }
}
const m1=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),
Lm=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function g1(n,i,o=1){
  const[l,c]=(function(h){
    const f=Lm.exec(h);if(!f)return[,];const[,m,g,v]=f;return[`--${m??g
    }`,v]
  })(n);
  if(!l)return;
  const d=window.getComputedStyle(i).getPropertyValue(l);
  if(d){
    const h=d.trim();
    return m1(h)?parseFloat(h):h
  }
  return Pl(c)?g1(c,i,o+1):c
}
const v1=n=>i=>i.test(n),
y1=[hr,Z,Ee,on,Hp,Up,{
  test:n=>n==="auto",parse:n=>n
}],
wh=n=>y1.find(v1(n));
class b1 extends Ul{
  constructor(i,o,l,c,d){
    super(i,o,l,c,d,!0)
  }
  readKeyframes(){
    const{
      unresolvedKeyframes:i,
      element:o,
      name:l
    }
    =this;
    if(!o||!o.current)return;
    super.readKeyframes();
    for(let m=0;m<i.length;m++){
      let g=i[m];
      if(typeof g=="string"&&(g=g.trim(),Pl(g))){
        const v=g1(g,o.current);
        v!==void 0&&(i[m]=v),
        m===i.length-1&&(this.finalKeyframe=g)
      }
    }
    if(this.resolveNoneKeyframes(),!Gf.has(l)||i.length!==2)return;
    const[c,d]=i,
    h=wh(c),
    f=wh(d);
    if(h!==f)if(vh(h)&&vh(f))for(let m=0;m<i.length;m++){
      const g=i[m];
      typeof g=="string"&&(i[m]=parseFloat(g))
    }
    else this.needsMeasurement=!0
  }
  resolveNoneKeyframes(){
    const{
      unresolvedKeyframes:i,
      name:o
    }
    =this,
    l=[];
    for(let c=0;c<i.length;c++)gm(i[c])&&l.push(c);
    l.length&&(function(c,d,h){
      let f,m=0;for(;m<c.length&&!f;){
        const g=c[m];typeof g=="string"&&!Pm.has(g)&&ui(g).values.length&&(f=c[m]),m++
      }
      if(f&&h)for(const g of d)c[g]=h1(h,f)
    })(i,l,o)
  }
  measureInitialState(){
    const{
      element:i,
      unresolvedKeyframes:o,
      name:l
    }
    =this;
    if(!i||!i.current)return;
    l==="height"&&(this.suspendedScrollY=window.pageYOffset),
    this.measuredOrigin=sr[l](i.measureViewportBox(),window.getComputedStyle(i.current)),
    o[0]=this.measuredOrigin;
    const c=o[o.length-1];
    c!==void 0&&i.getValue(l,c).jump(c,!1)
  }
  measureEndState(){
    var i;
    const{
      element:o,
      name:l,
      unresolvedKeyframes:c
    }
    =this;
    if(!o||!o.current)return;
    const d=o.getValue(l);
    d&&d.jump(this.measuredOrigin,!1);
    const h=c.length-1,
    f=c[h];
    c[h]=sr[l](o.measureViewportBox(),window.getComputedStyle(o.current)),
    f!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=f),
    !((i=this.removedTransforms)===null||i===void 0)&&i.length&&this.removedTransforms.forEach(([m,g])=>{
      o.getValue(m).set(g)
    }),
    this.resolveNoneKeyframes()
  }
}
const xh=(n,i)=>i!=="zIndex"&&(!(typeof n!="number"&&!Array.isArray(n))||!(typeof n!="string"||!un.test(n)&&n!=="0"||n.startsWith("url(")));
function Mm(n,i,o,l){
  const c=n[0];
  if(c===null)return!1;
  if(i==="display"||i==="visibility")return!0;
  const d=n[n.length-1],
  h=xh(c,i),
  f=xh(d,i);
  return!(!h||!f)&&((function(m){
    const g=m[0];if(m.length===1)return!0;for(let v=0;v<m.length;v++)if(m[v]!==g)return!0
  })(n)||(o==="spring"||Al(o))&&l)
}
const zm=n=>n!==null;
function ja(n,{
  repeat:i,repeatType:o="loop"
},l){
  const c=n.filter(zm),
  d=i&&o!=="loop"&&i%2==1?0:c.length-1;
  return d&&l!==void 0?l:c[d]
}
class w1{
  constructor({
    autoplay:i=!0,delay:o=0,type:l="keyframes",repeat:c=0,repeatDelay:d=0,repeatType:h="loop",...f
  }){
    this.isStopped=!1,
    this.hasAttemptedResolve=!1,
    this.createdAt=Te.now(),
    this.options={
      autoplay:i,
      delay:o,
      type:l,
      repeat:c,
      repeatDelay:d,
      repeatType:h,
      ...f
    },
    this.updateFinishedPromise()
  }
  calcStartTime(){
    return this.resolvedAt&&this.resolvedAt-this.createdAt>40?this.resolvedAt:this.createdAt
  }
  get resolved(){
    return this._resolved||this.hasAttemptedResolve||(p1(),f1()),
    this._resolved
  }
  onKeyframesResolved(i,o){
    this.resolvedAt=Te.now(),
    this.hasAttemptedResolve=!0;
    const{
      name:l,
      type:c,
      velocity:d,
      delay:h,
      onComplete:f,
      onUpdate:m,
      isGenerator:g
    }
    =this.options;
    if(!g&&!Mm(i,l,c,d)){
      if(!h)return m&&m(ja(i,this.options,o)),
      f&&f(),
      void this.resolveFinishedPromise();
      this.options.duration=0
    }
    const v=this.initPlayback(i,o);
    v!==!1&&(this._resolved={
      keyframes:i,finalKeyframe:o,...v
    },this.onPostResolved())
  }
  onPostResolved(){
    
  }
  then(i,o){
    return this.currentFinishedPromise.then(i,o)
  }
  flatten(){
    this.options.type="keyframes",
    this.options.ease="linear"
  }
  updateFinishedPromise(){
    this.currentFinishedPromise=new Promise(i=>{
      this.resolveFinishedPromise=i
    })
  }
}
const vt=(n,i,o)=>n+(i-n)*o;
function Hs(n,i,o){
  return o<0&&(o+=1),
  o>1&&(o-=1),
  o<1/6?n+6*(i-n)*o:o<.5?i:o<2/3?n+(i-n)*(2/3-o)*6:n
}
function Da(n,i){
  return o=>o>0?i:n
}
const Ws=(n,i,o)=>{
  const l=n*n,
  c=o*(i*i-l)+l;
  return c<0?0:Math.sqrt(c)
},
Am=[ol,En,or];
function kh(n){
  const i=(o=n,Am.find(c=>c.test(o)));
  var o;
  if(!i)return!1;
  let l=i.parse(n);
  return i===or&&(l=(function({
    hue:c,saturation:d,lightness:h,alpha:f
  }){
    c/=360,h/=100;let m=0,g=0,v=0;if(d/=100){
      const w=h<.5?h*(1+d):h+d-h*d,x=2*h-w;m=Hs(x,w,c+1/3),g=Hs(x,w,c),v=Hs(x,w,c-1/3)
    }
    else m=g=v=h;return{
      red:Math.round(255*m),green:Math.round(255*g),blue:Math.round(255*v),alpha:f
    }
  })(l)),
  l
}
const Sh=(n,i)=>{
  const o=kh(n),
  l=kh(i);
  if(!o||!l)return Da(n,i);
  const c={
    ...o
  };
  return d=>(c.red=Ws(o.red,l.red,d),c.green=Ws(o.green,l.green,d),c.blue=Ws(o.blue,l.blue,d),c.alpha=vt(o.alpha,l.alpha,d),En.transform(c))
},
Vm=(n,i)=>o=>i(n(o)),
fi=(...n)=>n.reduce(Vm),
$s=new Set(["none","hidden"]);
function Dm(n,i){
  return o=>vt(n,i,o)
}
function Hl(n){
  return typeof n=="number"?Dm:typeof n=="string"?Pl(n)?Da:Ft.test(n)?Sh:Nm:Array.isArray(n)?x1:typeof n=="object"?Ft.test(n)?Sh:Rm:Da
}
function x1(n,i){
  const o=[...n],
  l=o.length,
  c=n.map((d,h)=>Hl(d)(d,i[h]));
  return d=>{
    for(let h=0;h<l;h++)o[h]=c[h](d);
    return o
  }
}
function Rm(n,i){
  const o={
    ...n,
    ...i
  },
  l={
    
  };
  for(const c in o)n[c]!==void 0&&i[c]!==void 0&&(l[c]=Hl(n[c])(n[c],i[c]));
  return c=>{
    for(const d in l)o[d]=l[d](c);
    return o
  }
}
const Nm=(n,i)=>{
  const o=un.createTransformer(i),
  l=ui(n),
  c=ui(i);
  return l.indexes.var.length===c.indexes.var.length&&l.indexes.color.length===c.indexes.color.length&&l.indexes.number.length>=c.indexes.number.length?$s.has(n)&&!c.values.length||$s.has(i)&&!l.values.length?(function(d,h){
    return $s.has(d)?f=>f<=0?d:h:f=>f>=1?h:d
  })(n,i):fi(x1((function(d,h){
    var f;const m=[],g={
      color:0,var:0,number:0
    };for(let v=0;v<h.values.length;v++){
      const w=h.types[v],x=d.indexes[w][g[w]],E=(f=d.values[x])!==null&&f!==void 0?f:0;m[v]=E,g[w]++
    }
    return m
  })(l,c),c.values),o):Da(n,i)
};
function k1(n,i,o){
  return typeof n=="number"&&typeof i=="number"&&typeof o=="number"?vt(n,i,o):Hl(n)(n,i)
}
function S1(n,i,o){
  const l=Math.max(i-5,0);
  return Jf(o-n(l),i-l)
}
const C1=100,
P1=10,
Ea=1,
E1=0,
Fm=800,
T1=.3,
_m=.3,
Ch={
  granular:.01,
  default:2
},
Ph={
  granular:.005,
  default:.5
},
Om=.01,
Bm=10,
jm=.05,
Im=1,
Eh=.001;
function Um({
  duration:n=Fm,bounce:i=T1,velocity:o=E1,mass:l=Ea
}){
  let c,
  d,
  h=1-i;
  h=Be(jm,Im,h),
  n=Be(Om,Bm,Oe(n)),
  h<1?(c=m=>{
    const g=m*h,v=g*n,w=g-o,x=cl(m,h),E=Math.exp(-v);return Eh-w/x*E
  },d=m=>{
    const g=m*h*n,v=g*o+o,w=Math.pow(h,2)*Math.pow(m,2)*n,x=Math.exp(-g),E=cl(Math.pow(m,2),h);return(-c(m)+Eh>0?-1:1)*((v-w)*x)/E
  }):(c=m=>Math.exp(-m*n)*((m-o)*n+1)-.001,d=m=>Math.exp(-m*n)*(n*n*(o-m)));
  const f=(function(m,g,v){
    let w=v;for(let x=1;x<Hm;x++)w-=m(w)/g(w);return w
  })(c,d,5/n);
  if(n=_e(n),isNaN(f))return{
    stiffness:C1,
    damping:P1,
    duration:n
  };
  {
    const m=Math.pow(f,2)*l;
    return{
      stiffness:m,
      damping:2*h*Math.sqrt(l*m),
      duration:n
    }
  }
}
const Hm=12;
function cl(n,i){
  return n*Math.sqrt(1-i*i)
}
const Wm=["duration","bounce"],
$m=["stiffness","damping","mass"];
function Th(n,i){
  return i.some(o=>n[o]!==void 0)
}
function L1(n=_m,i=T1){
  const o=typeof n!="object"?{
    visualDuration:n,
    keyframes:[0,1],
    bounce:i
  }
  :n;
  let{
    restSpeed:l,
    restDelta:c
  }
  =o;
  const d=o.keyframes[0],
  h=o.keyframes[o.keyframes.length-1],
  f={
    done:!1,
    value:d
  },
  {
    stiffness:m,
    damping:g,
    mass:v,
    duration:w,
    velocity:x,
    isResolvedFromDuration:E
  }
  =(function(I){
    let H={
      velocity:E1,stiffness:C1,damping:P1,mass:Ea,isResolvedFromDuration:!1,...I
    };if(!Th(I,$m)&&Th(I,Wm))if(I.visualDuration){
      const Q=I.visualDuration,q=2*Math.PI/(1.2*Q),X=q*q,at=2*Be(.05,1,1-(I.bounce||0))*Math.sqrt(X);H={
        ...H,mass:Ea,stiffness:X,damping:at
      }
    }
    else{
      const Q=Um(I);H={
        ...H,...Q,mass:Ea
      },H.isResolvedFromDuration=!0
    }
    return H
  })({
    ...o,velocity:-Oe(o.velocity||0)
  }),
  P=x||0,
  M=g/(2*Math.sqrt(m*v)),
  F=h-d,
  R=Oe(Math.sqrt(m/v)),
  j=Math.abs(F)<5;
  let B;
  if(l||(l=j?Ch.granular:Ch.default),c||(c=j?Ph.granular:Ph.default),M<1){
    const I=cl(R,M);
    B=H=>{
      const Q=Math.exp(-M*R*H);
      return h-Q*((P+M*R*F)/I*Math.sin(I*H)+F*Math.cos(I*H))
    }
  }
  else if(M===1)B=I=>h-Math.exp(-R*I)*(F+(P+R*F)*I);
  else{
    const I=R*Math.sqrt(M*M-1);
    B=H=>{
      const Q=Math.exp(-M*R*H),
      q=Math.min(I*H,300);
      return h-Q*((P+M*R*F)*Math.sinh(q)+I*F*Math.cosh(q))/I
    }
  }
  const K={
    calculatedDuration:E&&w||null,
    next:I=>{
      const H=B(I);
      if(E)f.done=I>=w;
      else{
        let Q=0;
        M<1&&(Q=I===0?_e(P):S1(B,I,H));
        const q=Math.abs(Q)<=l,
        X=Math.abs(h-H)<=c;
        f.done=q&&X
      }
      return f.value=f.done?h:H,
      f
    },
    toString:()=>{
      const I=Math.min($f(K),rl),
      H=Kf(Q=>K.next(I*Q).value,I,30);
      return I+"ms "+H
    }
  };
  return K
}
function Lh({
  keyframes:n,velocity:i=0,power:o=.8,timeConstant:l=325,bounceDamping:c=10,bounceStiffness:d=500,modifyTarget:h,min:f,max:m,restDelta:g=.5,restSpeed:v
}){
  const w=n[0],
  x={
    done:!1,
    value:w
  },
  E=Q=>f===void 0?m:m===void 0||Math.abs(f-Q)<Math.abs(m-Q)?f:m;
  let P=o*i;
  const M=w+P,
  F=h===void 0?M:h(M);
  F!==M&&(P=F-w);
  const R=Q=>-P*Math.exp(-Q/l),
  j=Q=>F+R(Q),
  B=Q=>{
    const q=R(Q),
    X=j(Q);
    x.done=Math.abs(q)<=g,
    x.value=x.done?F:X
  };
  let K,
  I;
  const H=Q=>{
    var q;
    q=x.value,
    (f!==void 0&&q<f||m!==void 0&&q>m)&&(K=Q,I=L1({
      keyframes:[x.value,E(x.value)],velocity:S1(j,Q,x.value),damping:c,stiffness:d,restDelta:g,restSpeed:v
    }))
  };
  return H(0),
  {
    calculatedDuration:null,
    next:Q=>{
      let q=!1;
      return I||K!==void 0||(q=!0,B(Q),H(Q)),
      K!==void 0&&Q>=K?I.next(Q-K):(!q&&B(Q),x)
    }
  }
}
const Km=hi(.42,0,1,1),
Qm=hi(0,0,.58,1),
M1=hi(.42,0,.58,1),
Ym={
  linear:te,
  easeIn:Km,
  easeInOut:M1,
  easeOut:Qm,
  circIn:Ol,
  circInOut:s1,
  circOut:o1,
  backIn:_l,
  backInOut:i1,
  backOut:r1,
  anticipate:a1
},
Mh=n=>{
  if(Vl(n)){
    Tf(n.length===4);
    const[i,o,l,c]=n;
    return hi(i,o,l,c)
  }
  return typeof n=="string"?Ym[n]:n
};
function Xm(n,i,{
  clamp:o=!0,ease:l,mixer:c
}
={
  
}){
  const d=n.length;
  if(Tf(d===i.length),d===1)return()=>i[0];
  if(d===2&&i[0]===i[1])return()=>i[1];
  const h=n[0]===n[1];
  n[0]>n[d-1]&&(n=[...n].reverse(),i=[...i].reverse());
  const f=(function(v,w,x){
    const E=[],P=x||k1,M=v.length-1;for(let F=0;F<M;F++){
      let R=P(v[F],v[F+1]);if(w){
        const j=Array.isArray(w)?w[F]||te:w;R=fi(j,R)
      }
      E.push(R)
    }
    return E
  })(i,l,c),
  m=f.length,
  g=v=>{
    if(h&&v<n[0])return i[0];
    let w=0;
    if(m>1)for(;w<n.length-2&&!(v<n[w+1]);w++);
    const x=cr(n[w],n[w+1],v);
    return f[w](x)
  };
  return o?v=>g(Be(n[0],n[d-1],v)):g
}
function Zm(n){
  const i=[0];
  return(function(o,l){
    const c=o[o.length-1];for(let d=1;d<=l;d++){
      const h=cr(0,l,d);o.push(vt(c,1,h))
    }
  })(i,n.length-1),
  i
}
function Ra({
  duration:n=300,keyframes:i,times:o,ease:l="easeInOut"
}){
  const c=(v=>Array.isArray(v)&&typeof v[0]!="number")(l)?l.map(Mh):Mh(l),
  d={
    done:!1,
    value:i[0]
  },
  h=(function(v,w){
    return v.map(x=>x*w)
  })(o&&o.length===i.length?o:Zm(i),n),
  f=Xm(h,i,{
    ease:Array.isArray(c)?c:(m=i,g=c,m.map(()=>g||M1).splice(0,m.length-1))
  });
  var m,
  g;
  return{
    calculatedDuration:n,
    next:v=>(d.value=f(v),d.done=v>=n,d)
  }
}
const qm=n=>{
  const i=({
    timestamp:o
  })=>n(o);
  return{
    start:()=>ht.update(i,!0),
    stop:()=>sn(i),
    now:()=>At.isProcessing?At.timestamp:Te.now()
  }
},
Gm={
  decay:Lh,
  inertia:Lh,
  tween:Ra,
  keyframes:Ra,
  spring:L1
},
Jm=n=>n/100;
class dl extends w1{
  constructor(i){
    super(i),
    this.holdTime=null,
    this.cancelTime=null,
    this.currentTime=0,
    this.playbackSpeed=1,
    this.pendingPlayState="running",
    this.startTime=null,
    this.state="idle",
    this.stop=()=>{
      if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;
      this.teardown();
      const{
        onStop:f
      }
      =this.options;
      f&&f()
    };
    const{
      name:o,
      motionValue:l,
      element:c,
      keyframes:d
    }
    =this.options,
    h=c?.KeyframeResolver||Ul;
    this.resolver=new h(d,(f,m)=>this.onKeyframesResolved(f,m),o,l,c),
    this.resolver.scheduleResolve()
  }
  flatten(){
    super.flatten(),
    this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))
  }
  initPlayback(i){
    const{
      type:o="keyframes",
      repeat:l=0,
      repeatDelay:c=0,
      repeatType:d,
      velocity:h=0
    }
    =this.options,
    f=Al(o)?o:Gm[o]||Ra;
    let m,
    g;
    f!==Ra&&typeof i[0]!="number"&&(m=fi(Jm,k1(i[0],i[1])),i=[0,100]);
    const v=f({
      ...this.options,keyframes:i
    });
    d==="mirror"&&(g=f({
      ...this.options,keyframes:[...i].reverse(),velocity:-h
    })),
    v.calculatedDuration===null&&(v.calculatedDuration=$f(v));
    const{
      calculatedDuration:w
    }
    =v,
    x=w+c;
    return{
      generator:v,
      mirroredGenerator:g,
      mapPercentToKeyframes:m,
      calculatedDuration:w,
      resolvedDuration:x,
      totalDuration:x*(l+1)-c
    }
  }
  onPostResolved(){
    const{
      autoplay:i=!0
    }
    =this.options;
    this.play(),
    this.pendingPlayState!=="paused"&&i?this.state=this.pendingPlayState:this.pause()
  }
  tick(i,o=!1){
    const{
      resolved:l
    }
    =this;
    if(!l){
      const{
        keyframes:q
      }
      =this.options;
      return{
        done:!0,
        value:q[q.length-1]
      }
    }
    const{
      finalKeyframe:c,
      generator:d,
      mirroredGenerator:h,
      mapPercentToKeyframes:f,
      keyframes:m,
      calculatedDuration:g,
      totalDuration:v,
      resolvedDuration:w
    }
    =l;
    if(this.startTime===null)return d.next(0);
    const{
      delay:x,
      repeat:E,
      repeatType:P,
      repeatDelay:M,
      onUpdate:F
    }
    =this.options;
    this.speed>0?this.startTime=Math.min(this.startTime,i):this.speed<0&&(this.startTime=Math.min(i-v/this.speed,this.startTime)),
    o?this.currentTime=i:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(i-this.startTime)*this.speed;
    const R=this.currentTime-x*(this.speed>=0?1:-1),
    j=this.speed>=0?R<0:R>v;
    this.currentTime=Math.max(R,0),
    this.state==="finished"&&this.holdTime===null&&(this.currentTime=v);
    let B=this.currentTime,
    K=d;
    if(E){
      const q=Math.min(this.currentTime,v)/w;
      let X=Math.floor(q),
      at=q%1;
      !at&&q>=1&&(at=1),
      at===1&&X--,
      X=Math.min(X,E+1),
      X%2&&(P==="reverse"?(at=1-at,M&&(at-=M/w)):P==="mirror"&&(K=h)),
      B=Be(0,1,at)*w
    }
    const I=j?{
      done:!1,
      value:m[0]
    }
    :K.next(B);
    f&&(I.value=f(I.value));
    let{
      done:H
    }
    =I;
    j||g===null||(H=this.speed>=0?this.currentTime>=v:this.currentTime<=0);
    const Q=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&H);
    return Q&&c!==void 0&&(I.value=ja(m,this.options,c)),
    F&&F(I.value),
    Q&&this.finish(),
    I
  }
  get duration(){
    const{
      resolved:i
    }
    =this;
    return i?Oe(i.calculatedDuration):0
  }
  get time(){
    return Oe(this.currentTime)
  }
  set time(i){
    i=_e(i),
    this.currentTime=i,
    this.holdTime!==null||this.speed===0?this.holdTime=i:this.driver&&(this.startTime=this.driver.now()-i/this.speed)
  }
  get speed(){
    return this.playbackSpeed
  }
  set speed(i){
    const o=this.playbackSpeed!==i;
    this.playbackSpeed=i,
    o&&(this.time=Oe(this.currentTime))
  }
  play(){
    if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved)return void(this.pendingPlayState="running");
    if(this.isStopped)return;
    const{
      driver:i=qm,
      onPlay:o,
      startTime:l
    }
    =this.options;
    this.driver||(this.driver=i(d=>this.tick(d))),
    o&&o();
    const c=this.driver.now();
    this.holdTime!==null?this.startTime=c-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=c):this.startTime=l??this.calcStartTime(),
    this.state==="finished"&&this.updateFinishedPromise(),
    this.cancelTime=this.startTime,
    this.holdTime=null,
    this.state="running",
    this.driver.start()
  }
  pause(){
    var i;
    this._resolved?(this.state="paused",this.holdTime=(i=this.currentTime)!==null&&i!==void 0?i:0):this.pendingPlayState="paused"
  }
  complete(){
    this.state!=="running"&&this.play(),
    this.pendingPlayState=this.state="finished",
    this.holdTime=null
  }
  finish(){
    this.teardown(),
    this.state="finished";
    const{
      onComplete:i
    }
    =this.options;
    i&&i()
  }
  cancel(){
    this.cancelTime!==null&&this.tick(this.cancelTime),
    this.teardown(),
    this.updateFinishedPromise()
  }
  teardown(){
    this.state="idle",
    this.stopDriver(),
    this.resolveFinishedPromise(),
    this.updateFinishedPromise(),
    this.startTime=this.cancelTime=null,
    this.resolver.cancel()
  }
  stopDriver(){
    this.driver&&(this.driver.stop(),this.driver=void 0)
  }
  sample(i){
    return this.startTime=0,
    this.tick(i,!0)
  }
}
const t2=new Set(["opacity","clipPath","filter","transform"]);
function e2(n,i,o,{
  delay:l=0,duration:c=300,repeat:d=0,repeatType:h="loop",ease:f="easeInOut",times:m
}
={
  
}){
  const g={
    [i]:o
  };
  m&&(g.offset=m);
  const v=Yf(f,c);
  return Array.isArray(v)&&(g.easing=v),
  n.animate(g,{
    delay:l,duration:c,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:d+1,direction:h==="reverse"?"alternate":"normal"
  })
}
const n2=yl(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),
zh={
  anticipate:a1,
  backInOut:i1,
  circInOut:s1
};
class Ah extends w1{
  constructor(i){
    super(i);
    const{
      name:o,
      motionValue:l,
      element:c,
      keyframes:d
    }
    =this.options;
    this.resolver=new b1(d,(h,f)=>this.onKeyframesResolved(h,f),o,l,c),
    this.resolver.scheduleResolve()
  }
  initPlayback(i,o){
    let{
      duration:l=300,
      times:c,
      ease:d,
      type:h,
      motionValue:f,
      name:m,
      startTime:g
    }
    =this.options;
    if(!f.owner||!f.owner.current)return!1;
    var v;
    if(typeof d=="string"&&Va()&&d in zh&&(d=zh[d]),Al((v=this.options).type)||v.type==="spring"||!Qf(v.ease)){
      const{
        onComplete:x,
        onUpdate:E,
        motionValue:P,
        element:M,
        ...F
      }
      =this.options,
      R=(function(j,B){
        const K=new dl({
          ...B,keyframes:j,repeat:0,delay:0,isGenerator:!0
        });let I={
          done:!1,value:j[0]
        };const H=[];let Q=0;for(;!I.done&&Q<2e4;)I=K.sample(Q),H.push(I.value),Q+=10;return{
          times:void 0,keyframes:H,duration:Q-10,ease:"linear"
        }
      })(i,F);
      (i=R.keyframes).length===1&&(i[1]=i[0]),
      l=R.duration,
      c=R.times,
      d=R.ease,
      h="keyframes"
    }
    const w=e2(f.owner.current,m,i,{
      ...this.options,duration:l,times:c,ease:d
    });
    return w.startTime=g??this.calcStartTime(),
    this.pendingTimeline?(ch(w,this.pendingTimeline),this.pendingTimeline=void 0):w.onfinish=()=>{
      const{
        onComplete:x
      }
      =this.options;
      f.set(ja(i,this.options,o)),
      x&&x(),
      this.cancel(),
      this.resolveFinishedPromise()
    },
    {
      animation:w,
      duration:l,
      times:c,
      type:h,
      ease:d,
      keyframes:i
    }
  }
  get duration(){
    const{
      resolved:i
    }
    =this;
    if(!i)return 0;
    const{
      duration:o
    }
    =i;
    return Oe(o)
  }
  get time(){
    const{
      resolved:i
    }
    =this;
    if(!i)return 0;
    const{
      animation:o
    }
    =i;
    return Oe(o.currentTime||0)
  }
  set time(i){
    const{
      resolved:o
    }
    =this;
    if(!o)return;
    const{
      animation:l
    }
    =o;
    l.currentTime=_e(i)
  }
  get speed(){
    const{
      resolved:i
    }
    =this;
    if(!i)return 1;
    const{
      animation:o
    }
    =i;
    return o.playbackRate
  }
  set speed(i){
    const{
      resolved:o
    }
    =this;
    if(!o)return;
    const{
      animation:l
    }
    =o;
    l.playbackRate=i
  }
  get state(){
    const{
      resolved:i
    }
    =this;
    if(!i)return"idle";
    const{
      animation:o
    }
    =i;
    return o.playState
  }
  get startTime(){
    const{
      resolved:i
    }
    =this;
    if(!i)return null;
    const{
      animation:o
    }
    =i;
    return o.startTime
  }
  attachTimeline(i){
    if(this._resolved){
      const{
        resolved:o
      }
      =this;
      if(!o)return te;
      const{
        animation:l
      }
      =o;
      ch(l,i)
    }
    else this.pendingTimeline=i;
    return te
  }
  play(){
    if(this.isStopped)return;
    const{
      resolved:i
    }
    =this;
    if(!i)return;
    const{
      animation:o
    }
    =i;
    o.playState==="finished"&&this.updateFinishedPromise(),
    o.play()
  }
  pause(){
    const{
      resolved:i
    }
    =this;
    if(!i)return;
    const{
      animation:o
    }
    =i;
    o.pause()
  }
  stop(){
    if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;
    this.resolveFinishedPromise(),
    this.updateFinishedPromise();
    const{
      resolved:i
    }
    =this;
    if(!i)return;
    const{
      animation:o,
      keyframes:l,
      duration:c,
      type:d,
      ease:h,
      times:f
    }
    =i;
    if(o.playState==="idle"||o.playState==="finished")return;
    if(this.time){
      const{
        motionValue:g,
        onUpdate:v,
        onComplete:w,
        element:x,
        ...E
      }
      =this.options,
      P=new dl({
        ...E,keyframes:l,duration:c,type:d,ease:h,times:f,isGenerator:!0
      }),
      M=_e(this.time);
      g.setWithVelocity(P.sample(M-10).value,P.sample(M).value,10)
    }
    const{
      onStop:m
    }
    =this.options;
    m&&m(),
    this.cancel()
  }
  complete(){
    const{
      resolved:i
    }
    =this;
    i&&i.animation.finish()
  }
  cancel(){
    const{
      resolved:i
    }
    =this;
    i&&i.animation.cancel()
  }
  static supports(i){
    const{
      motionValue:o,
      name:l,
      repeatDelay:c,
      repeatType:d,
      damping:h,
      type:f
    }
    =i;
    if(!(o&&o.owner&&o.owner.current instanceof HTMLElement))return!1;
    const{
      onUpdate:m,
      transformTemplate:g
    }
    =o.owner.getProps();
    return n2()&&l&&t2.has(l)&&!m&&!g&&!c&&d!=="mirror"&&h!==0&&f!=="inertia"
  }
}
const r2={
  type:"spring",
  stiffness:500,
  damping:25,
  restSpeed:10
},
i2={
  type:"keyframes",
  duration:.8
},
a2={
  type:"keyframes",
  ease:[.25,.1,.35,1],
  duration:.3
},
o2=(n,{
  keyframes:i
})=>i.length>2?i2:Mn.has(n)?n.startsWith("scale")?{
  type:"spring",
  stiffness:550,
  damping:i[1]===0?2*Math.sqrt(550):30,
  restSpeed:10
}
:r2:a2,
Wl=(n,i,o,l={
  
},c,d)=>h=>{
  const f=zl(l,n)||{
    
  },
  m=f.delay||l.delay||0;
  let{
    elapsed:g=0
  }
  =l;
  g-=_e(m);
  let v={
    keyframes:Array.isArray(o)?o:[null,o],
    ease:"easeOut",
    velocity:i.getVelocity(),
    ...f,
    delay:-g,
    onUpdate:x=>{
      i.set(x),
      f.onUpdate&&f.onUpdate(x)
    },
    onComplete:()=>{
      h(),
      f.onComplete&&f.onComplete()
    },
    name:n,
    motionValue:i,
    element:d?void 0:c
  };
  (function({
    when:x,delay:E,delayChildren:P,staggerChildren:M,staggerDirection:F,repeat:R,repeatType:j,repeatDelay:B,from:K,elapsed:I,...H
  }){
    return!!Object.keys(H).length
  })(f)||(v={
    ...v,...o2(n,v)
  }),
  v.duration&&(v.duration=_e(v.duration)),
  v.repeatDelay&&(v.repeatDelay=_e(v.repeatDelay)),
  v.from!==void 0&&(v.keyframes[0]=v.from);
  let w=!1;
  if((v.type===!1||v.duration===0&&!v.repeatDelay)&&(v.duration=0,v.delay===0&&(w=!0)),w&&!d&&i.get()!==void 0){
    const x=ja(v.keyframes,f);
    if(x!==void 0)return ht.update(()=>{
      v.onUpdate(x),v.onComplete()
    }),
    new sm([])
  }
  return!d&&Ah.supports(v)?new Ah(v):new dl(v)
};
function s2({
  protectedKeys:n,needsAnimating:i
},o){
  const l=n.hasOwnProperty(o)&&i[o]!==!0;
  return i[o]=!1,
  l
}
function z1(n,i,{
  delay:o=0,transitionOverride:l,type:c
}
={
  
}){
  var d;
  let{
    transition:h=n.getDefaultTransition(),
    transitionEnd:f,
    ...m
  }
  =i;
  l&&(h=l);
  const g=[],
  v=c&&n.animationState&&n.animationState.getState()[c];
  for(const w in m){
    const x=n.getValue(w,(d=n.latestValues[w])!==null&&d!==void 0?d:null),
    E=m[w];
    if(E===void 0||v&&s2(v,w))continue;
    const P={
      delay:o,
      ...zl(h||{
        
      },w)
    };
    let M=!1;
    if(window.MotionHandoffAnimation){
      const R=t1(n);
      if(R){
        const j=window.MotionHandoffAnimation(R,w,ht);
        j!==null&&(P.startTime=j,M=!0)
      }
    }
    al(n,w),
    x.start(Wl(w,x,E,n.shouldReduceMotion&&Gf.has(w)?{
      type:!1
    }
    :P,n,M));
    const F=x.animation;
    F&&g.push(F)
  }
  return f&&Promise.all(g).then(()=>{
    ht.update(()=>{
      f&&mm(n,f)
    })
  }),
  g
}
function hl(n,i,o={
  
}){
  var l;
  const c=Ba(n,i,o.type==="exit"?(l=n.presenceContext)===null||l===void 0?void 0:l.custom:void 0);
  let{
    transition:d=n.getDefaultTransition()||{
      
    }
  }
  =c||{
    
  };
  o.transitionOverride&&(d=o.transitionOverride);
  const h=c?()=>Promise.all(z1(n,c,o)):()=>Promise.resolve(),
  f=n.variantChildren&&n.variantChildren.size?(g=0)=>{
    const{
      delayChildren:v=0,
      staggerChildren:w,
      staggerDirection:x
    }
    =d;
    return(function(E,P,M=0,F=0,R=1,j){
      const B=[],K=(E.variantChildren.size-1)*F,I=R===1?(H=0)=>H*F:(H=0)=>K-H*F;return Array.from(E.variantChildren).sort(l2).forEach((H,Q)=>{
        H.notify("AnimationStart",P),B.push(hl(H,P,{
          ...j,delay:M+I(Q)
        }).then(()=>H.notify("AnimationComplete",P)))
      }),Promise.all(B)
    })(n,i,v+g,w,x,o)
  }
  :()=>Promise.resolve(),
  {
    when:m
  }
  =d;
  if(m){
    const[g,v]=m==="beforeChildren"?[h,f]:[f,h];
    return g().then(()=>v())
  }
  return Promise.all([h(),f(o.delay)])
}
function l2(n,i){
  return n.sortNodePosition(i)
}
function u2(n,i,o={
  
}){
  let l;
  if(n.notify("AnimationStart",i),Array.isArray(i)){
    const c=i.map(d=>hl(n,d,o));
    l=Promise.all(c)
  }
  else if(typeof i=="string")l=hl(n,i,o);
  else{
    const c=typeof i=="function"?Ba(n,i,o.custom):i;
    l=Promise.all(z1(n,c,o))
  }
  return l.then(()=>{
    n.notify("AnimationComplete",i)
  })
}
const c2=wl.length;
function A1(n){
  if(!n)return;
  if(!n.isControllingVariants){
    const o=n.parent&&A1(n.parent)||{
      
    };
    return n.props.initial!==void 0&&(o.initial=n.props.initial),
    o
  }
  const i={
    
  };
  for(let o=0;o<c2;o++){
    const l=wl[o],
    c=n.props[l];
    (si(c)||c===!1)&&(i[l]=c)
  }
  return i
}
const d2=[...bl].reverse(),
h2=bl.length;
function f2(n){
  let i=(function(h){
    return f=>Promise.all(f.map(({
      animation:m,options:g
    })=>u2(h,m,g)))
  })(n),
  o=Vh(),
  l=!0;
  const c=h=>(f,m)=>{
    var g;
    const v=Ba(n,m,h==="exit"?(g=n.presenceContext)===null||g===void 0?void 0:g.custom:void 0);
    if(v){
      const{
        transition:w,
        transitionEnd:x,
        ...E
      }
      =v;
      f={
        ...f,
        ...E,
        ...x
      }
    }
    return f
  };
  function d(h){
    const{
      props:f
    }
    =n,
    m=A1(n.parent)||{
      
    },
    g=[],
    v=new Set;
    let w={
      
    },
    x=1/0;
    for(let P=0;P<h2;P++){
      const M=d2[P],
      F=o[M],
      R=f[M]!==void 0?f[M]:m[M],
      j=si(R),
      B=M===h?F.isActive:null;
      B===!1&&(x=P);
      let K=R===m[M]&&R!==f[M]&&j;
      if(K&&l&&n.manuallyAnimateOnMount&&(K=!1),F.protectedKeys={
        ...w
      },!F.isActive&&B===null||!R&&!F.prevProp||_a(R)||typeof R=="boolean")continue;
      const I=p2(F.prevProp,R);
      let H=I||M===h&&F.isActive&&!K&&j||P>x&&j,
      Q=!1;
      const q=Array.isArray(R)?R:[R];
      let X=q.reduce(c(M),{
        
      });
      B===!1&&(X={
        
      });
      const{
        prevResolvedValues:at={
          
        }
      }
      =F,
      wt={
        ...at,
        ...X
      },
      xt=lt=>{
        H=!0,
        v.has(lt)&&(Q=!0,v.delete(lt)),
        F.needsAnimating[lt]=!0;
        const Vt=n.getValue(lt);
        Vt&&(Vt.liveStyle=!1)
      };
      for(const lt in wt){
        const Vt=X[lt],
        ne=at[lt];
        if(w.hasOwnProperty(lt))continue;
        let Et=!1;
        Et=el(Vt)&&el(ne)?!Wf(Vt,ne):Vt!==ne,
        Et?Vt!=null?xt(lt):v.add(lt):Vt!==void 0&&v.has(lt)?xt(lt):F.protectedKeys[lt]=!0
      }
      F.prevProp=R,
      F.prevResolvedValues=X,
      F.isActive&&(w={
        ...w,...X
      }),
      l&&n.blockInitialAnimation&&(H=!1),
      H&&(!(K&&I)||Q)&&g.push(...q.map(lt=>({
        animation:lt,options:{
          type:M
        }
      })))
    }
    if(v.size){
      const P={
        
      };
      v.forEach(M=>{
        const F=n.getBaseTarget(M),R=n.getValue(M);R&&(R.liveStyle=!0),P[M]=F??null
      }),
      g.push({
        animation:P
      })
    }
    let E=!!g.length;
    return!l||f.initial!==!1&&f.initial!==f.animate||n.manuallyAnimateOnMount||(E=!1),
    l=!1,
    E?i(g):Promise.resolve()
  }
  return{
    animateChanges:d,
    setActive:function(h,f){
      var m;
      if(o[h].isActive===f)return Promise.resolve();
      (m=n.variantChildren)===null||m===void 0||m.forEach(v=>{
        var w;return(w=v.animationState)===null||w===void 0?void 0:w.setActive(h,f)
      }),
      o[h].isActive=f;
      const g=d(h);
      for(const v in o)o[v].protectedKeys={
        
      };
      return g
    },
    setAnimateFunction:function(h){
      i=h(n)
    },
    getState:()=>o,
    reset:()=>{
      o=Vh(),
      l=!0
    }
  }
}
function p2(n,i){
  return typeof i=="string"?i!==n:!!Array.isArray(i)&&!Wf(i,n)
}
function Sn(n=!1){
  return{
    isActive:n,
    protectedKeys:{
      
    },
    needsAnimating:{
      
    },
    prevResolvedValues:{
      
    }
  }
}
function Vh(){
  return{
    animate:Sn(!0),
    whileInView:Sn(),
    whileHover:Sn(),
    whileTap:Sn(),
    whileDrag:Sn(),
    whileFocus:Sn(),
    exit:Sn()
  }
}
class ln{
  constructor(i){
    this.isMounted=!1,
    this.node=i
  }
  update(){
    
  }
}
let m2=0;
const g2={
  animation:{
    Feature:class extends ln{
      constructor(n){
        super(n),
        n.animationState||(n.animationState=f2(n))
      }
      updateAnimationControlsSubscription(){
        const{
          animate:n
        }
        =this.node.getProps();
        _a(n)&&(this.unmountControls=n.subscribe(this.node))
      }
      mount(){
        this.updateAnimationControlsSubscription()
      }
      update(){
        const{
          animate:n
        }
        =this.node.getProps(),
        {
          animate:i
        }
        =this.node.prevProps||{
          
        };
        n!==i&&this.updateAnimationControlsSubscription()
      }
      unmount(){
        var n;
        this.node.animationState.reset(),
        (n=this.unmountControls)===null||n===void 0||n.call(this)
      }
    }
  },
  exit:{
    Feature:class extends ln{
      constructor(){
        super(...arguments),
        this.id=m2++
      }
      update(){
        if(!this.node.presenceContext)return;
        const{
          isPresent:n,
          onExitComplete:i
        }
        =this.node.presenceContext,
        {
          isPresent:o
        }
        =this.node.prevPresenceContext||{
          
        };
        if(!this.node.animationState||n===o)return;
        const l=this.node.animationState.setActive("exit",!n);
        i&&!n&&l.then(()=>i(this.id))
      }
      mount(){
        const{
          register:n
        }
        =this.node.presenceContext||{
          
        };
        n&&(this.unmount=n(this.id))
      }
      unmount(){
        
      }
    }
  }
};
function ci(n,i,o,l={
  passive:!0
}){
  return n.addEventListener(i,o,l),
  ()=>n.removeEventListener(i,o)
}
function pi(n){
  return{
    point:{
      x:n.pageX,
      y:n.pageY
    }
  }
}
function ii(n,i,o,l){
  return ci(n,i,(c=>d=>Dl(d)&&c(d,pi(d)))(o),l)
}
const Dh=(n,i)=>Math.abs(n-i);
class V1{
  constructor(i,o,{
    transformPagePoint:l,contextWindow:c,dragSnapToOrigin:d=!1
  }
  ={
    
  }){
    if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={
      
    },this.contextWindow=window,this.updatePoint=()=>{
      if(!this.lastMoveEvent||!this.lastMoveEventInfo)return;const v=Qs(this.lastMoveEventInfo,this.history),w=this.startEvent!==null,x=(function(R,j){
        const B=Dh(R.x,j.x),K=Dh(R.y,j.y);return Math.sqrt(B**2+K**2)
      })(v.offset,{
        x:0,y:0
      })>=3;if(!w&&!x)return;const{
        point:E
      }
      =v,{
        timestamp:P
      }
      =At;this.history.push({
        ...E,timestamp:P
      });const{
        onStart:M,onMove:F
      }
      =this.handlers;w||(M&&M(this.lastMoveEvent,v),this.startEvent=this.lastMoveEvent),F&&F(this.lastMoveEvent,v)
    },this.handlePointerMove=(v,w)=>{
      this.lastMoveEvent=v,this.lastMoveEventInfo=Ks(w,this.transformPagePoint),ht.update(this.updatePoint,!0)
    },this.handlePointerUp=(v,w)=>{
      this.end();const{
        onEnd:x,onSessionEnd:E,resumeAnimation:P
      }
      =this.handlers;if(this.dragSnapToOrigin&&P&&P(),!this.lastMoveEvent||!this.lastMoveEventInfo)return;const M=Qs(v.type==="pointercancel"?this.lastMoveEventInfo:Ks(w,this.transformPagePoint),this.history);this.startEvent&&x&&x(v,M),E&&E(v,M)
    },!Dl(i))return;
    this.dragSnapToOrigin=d,
    this.handlers=o,
    this.transformPagePoint=l,
    this.contextWindow=c||window;
    const h=Ks(pi(i),this.transformPagePoint),
    {
      point:f
    }
    =h,
    {
      timestamp:m
    }
    =At;
    this.history=[{
      ...f,timestamp:m
    }];
    const{
      onSessionStart:g
    }
    =o;
    g&&g(i,Qs(h,this.history)),
    this.removeListeners=fi(ii(this.contextWindow,"pointermove",this.handlePointerMove),ii(this.contextWindow,"pointerup",this.handlePointerUp),ii(this.contextWindow,"pointercancel",this.handlePointerUp))
  }
  updateHandlers(i){
    this.handlers=i
  }
  end(){
    this.removeListeners&&this.removeListeners(),
    sn(this.updatePoint)
  }
}
function Ks(n,i){
  return i?{
    point:i(n.point)
  }
  :n
}
function Rh(n,i){
  return{
    x:n.x-i.x,
    y:n.y-i.y
  }
}
function Qs({
  point:n
},i){
  return{
    point:n,
    delta:Rh(n,D1(i)),
    offset:Rh(n,v2(i)),
    velocity:y2(i,.1)
  }
}
function v2(n){
  return n[0]
}
function D1(n){
  return n[n.length-1]
}
function y2(n,i){
  if(n.length<2)return{
    x:0,
    y:0
  };
  let o=n.length-1,
  l=null;
  const c=D1(n);
  for(;o>=0&&(l=n[o],!(c.timestamp-l.timestamp>_e(i)));)o--;
  if(!l)return{
    x:0,
    y:0
  };
  const d=Oe(c.timestamp-l.timestamp);
  if(d===0)return{
    x:0,
    y:0
  };
  const h={
    x:(c.x-l.x)/d,
    y:(c.y-l.y)/d
  };
  return h.x===1/0&&(h.x=0),
  h.y===1/0&&(h.y=0),
  h
}
function ee(n){
  return n.max-n.min
}
function Nh(n,i,o,l=.5){
  n.origin=l,
  n.originPoint=vt(i.min,i.max,n.origin),
  n.scale=ee(o)/ee(i),
  n.translate=vt(o.min,o.max,n.origin)-n.originPoint,
  (n.scale>=.9999&&n.scale<=1.0001||isNaN(n.scale))&&(n.scale=1),
  (n.translate>=-.01&&n.translate<=.01||isNaN(n.translate))&&(n.translate=0)
}
function ai(n,i,o,l){
  Nh(n.x,i.x,o.x,l?l.originX:void 0),
  Nh(n.y,i.y,o.y,l?l.originY:void 0)
}
function Fh(n,i,o){
  n.min=o.min+i.min,
  n.max=n.min+ee(i)
}
function _h(n,i,o){
  n.min=i.min-o.min,
  n.max=n.min+ee(i)
}
function oi(n,i,o){
  _h(n.x,i.x,o.x),
  _h(n.y,i.y,o.y)
}
function Oh(n,i,o){
  return{
    min:i!==void 0?n.min+i:void 0,
    max:o!==void 0?n.max+o-(n.max-n.min):void 0
  }
}
function Bh(n,i){
  let o=i.min-n.min,
  l=i.max-n.max;
  return i.max-i.min<n.max-n.min&&([o,l]=[l,o]),
  {
    min:o,
    max:l
  }
}
const Ys=.35;
function jh(n,i,o){
  return{
    min:Ih(n,i),
    max:Ih(n,o)
  }
}
function Ih(n,i){
  return typeof n=="number"?n:n[i]||0
}
const R1=()=>({
  x:{
    min:0,max:0
  },y:{
    min:0,max:0
  }
});
function de(n){
  return[n("x"),n("y")]
}
function N1({
  top:n,left:i,right:o,bottom:l
}){
  return{
    x:{
      min:i,
      max:o
    },
    y:{
      min:n,
      max:l
    }
  }
}
function Xs(n){
  return n===void 0||n===1
}
function fl({
  scale:n,scaleX:i,scaleY:o
}){
  return!Xs(n)||!Xs(i)||!Xs(o)
}
function Cn(n){
  return fl(n)||F1(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY
}
function F1(n){
  return Uh(n.x)||Uh(n.y)
}
function Uh(n){
  return n&&n!=="0%"
}
function Na(n,i,o){
  return o+i*(n-o)
}
function Hh(n,i,o,l,c){
  return c!==void 0&&(n=Na(n,c,l)),
  Na(n,o,l)+i
}
function pl(n,i=0,o=1,l,c){
  n.min=Hh(n.min,i,o,l,c),
  n.max=Hh(n.max,i,o,l,c)
}
function Wh(n,{
  x:i,y:o
}){
  pl(n.x,i.translate,i.scale,i.originPoint),
  pl(n.y,o.translate,o.scale,o.originPoint)
}
const $h=.999999999999,
Kh=1.0000000000001;
function lr(n,i){
  n.min=n.min+i,
  n.max=n.max+i
}
function Qh(n,i,o,l,c=.5){
  pl(n,i,o,vt(n.min,n.max,c),l)
}
function ir(n,i){
  Qh(n.x,i.x,i.scaleX,i.scale,i.originX),
  Qh(n.y,i.y,i.scaleY,i.scale,i.originY)
}
function _1(n,i){
  return N1((function(o,l){
    if(!l)return o;const c=l({
      x:o.left,y:o.top
    }),d=l({
      x:o.right,y:o.bottom
    });return{
      top:c.y,left:c.x,bottom:d.y,right:d.x
    }
  })(n.getBoundingClientRect(),i))
}
const O1=({
  current:n
})=>n?n.ownerDocument.defaultView:null,
b2=new WeakMap;
class w2{
  constructor(i){
    this.openDragLock=null,
    this.isDragging=!1,
    this.currentDirection=null,
    this.originPoint={
      x:0,
      y:0
    },
    this.constraints=!1,
    this.hasMutatedConstraints=!1,
    this.elastic={
      x:{
        min:0,
        max:0
      },
      y:{
        min:0,
        max:0
      }
    },
    this.visualElement=i
  }
  start(i,{
    snapToCursor:o=!1
  }
  ={
    
  }){
    const{
      presenceContext:l
    }
    =this.visualElement;
    if(l&&l.isPresent===!1)return;
    const{
      dragSnapToOrigin:c
    }
    =this.getProps();
    this.panSession=new V1(i,{
      onSessionStart:d=>{
        const{
          dragSnapToOrigin:h
        }
        =this.getProps();h?this.pauseAnimation():this.stopAnimation(),o&&this.snapToCursor(pi(d).point)
      },onStart:(d,h)=>{
        const{
          drag:f,dragPropagation:m,onDragStart:g
        }
        =this.getProps();if(f&&!m&&(this.openDragLock&&this.openDragLock(),this.openDragLock=(v=f)==="x"||v==="y"?ve[v]?null:(ve[v]=!0,()=>{
          ve[v]=!1
        }):ve.x||ve.y?null:(ve.x=ve.y=!0,()=>{
          ve.x=ve.y=!1
        }),!this.openDragLock))return;var v;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),de(x=>{
          let E=this.getAxisMotionValue(x).get()||0;if(Ee.test(E)){
            const{
              projection:P
            }
            =this.visualElement;if(P&&P.layout){
              const M=P.layout.layoutBox[x];M&&(E=ee(M)*(parseFloat(E)/100))
            }
          }
          this.originPoint[x]=E
        }),g&&ht.postRender(()=>g(d,h)),al(this.visualElement,"transform");const{
          animationState:w
        }
        =this.visualElement;w&&w.setActive("whileDrag",!0)
      },onMove:(d,h)=>{
        const{
          dragPropagation:f,dragDirectionLock:m,onDirectionLock:g,onDrag:v
        }
        =this.getProps();if(!f&&!this.openDragLock)return;const{
          offset:w
        }
        =h;if(m&&this.currentDirection===null)return this.currentDirection=(function(x,E=10){
          let P=null;return Math.abs(x.y)>E?P="y":Math.abs(x.x)>E&&(P="x"),P
        })(w),void(this.currentDirection!==null&&g&&g(this.currentDirection));this.updateAxis("x",h.point,w),this.updateAxis("y",h.point,w),this.visualElement.render(),v&&v(d,h)
      },onSessionEnd:(d,h)=>this.stop(d,h),resumeAnimation:()=>de(d=>{
        var h;return this.getAnimationState(d)==="paused"&&((h=this.getAxisMotionValue(d).animation)===null||h===void 0?void 0:h.play())
      })
    },{
      transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:c,contextWindow:O1(this.visualElement)
    })
  }
  stop(i,o){
    const l=this.isDragging;
    if(this.cancel(),!l)return;
    const{
      velocity:c
    }
    =o;
    this.startAnimation(c);
    const{
      onDragEnd:d
    }
    =this.getProps();
    d&&ht.postRender(()=>d(i,o))
  }
  cancel(){
    this.isDragging=!1;
    const{
      projection:i,
      animationState:o
    }
    =this.visualElement;
    i&&(i.isAnimationBlocked=!1),
    this.panSession&&this.panSession.end(),
    this.panSession=void 0;
    const{
      dragPropagation:l
    }
    =this.getProps();
    !l&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),
    o&&o.setActive("whileDrag",!1)
  }
  updateAxis(i,o,l){
    const{
      drag:c
    }
    =this.getProps();
    if(!l||!Sa(i,c,this.currentDirection))return;
    const d=this.getAxisMotionValue(i);
    let h=this.originPoint[i]+l[i];
    this.constraints&&this.constraints[i]&&(h=(function(f,{
      min:m,max:g
    },v){
      return m!==void 0&&f<m?f=v?vt(m,f,v.min):Math.max(f,m):g!==void 0&&f>g&&(f=v?vt(g,f,v.max):Math.min(f,g)),f
    })(h,this.constraints[i],this.elastic[i])),
    d.set(h)
  }
  resolveConstraints(){
    var i;
    const{
      dragConstraints:o,
      dragElastic:l
    }
    =this.getProps(),
    c=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(i=this.visualElement.projection)===null||i===void 0?void 0:i.layout,
    d=this.constraints;
    o&&ar(o)?this.constraints||(this.constraints=this.resolveRefConstraints()):this.constraints=!(!o||!c)&&(function(h,{
      top:f,left:m,bottom:g,right:v
    }){
      return{
        x:Oh(h.x,m,v),y:Oh(h.y,f,g)
      }
    })(c.layoutBox,o),
    this.elastic=(function(h=Ys){
      return h===!1?h=0:h===!0&&(h=Ys),{
        x:jh(h,"left","right"),y:jh(h,"top","bottom")
      }
    })(l),
    d!==this.constraints&&c&&this.constraints&&!this.hasMutatedConstraints&&de(h=>{
      this.constraints!==!1&&this.getAxisMotionValue(h)&&(this.constraints[h]=(function(f,m){
        const g={
          
        };return m.min!==void 0&&(g.min=m.min-f.min),m.max!==void 0&&(g.max=m.max-f.min),g
      })(c.layoutBox[h],this.constraints[h]))
    })
  }
  resolveRefConstraints(){
    const{
      dragConstraints:i,
      onMeasureDragConstraints:o
    }
    =this.getProps();
    if(!i||!ar(i))return!1;
    const l=i.current,
    {
      projection:c
    }
    =this.visualElement;
    if(!c||!c.layout)return!1;
    const d=(function(f,m,g){
      const v=_1(f,g),{
        scroll:w
      }
      =m;return w&&(lr(v.x,w.offset.x),lr(v.y,w.offset.y)),v
    })(l,c.root,this.visualElement.getTransformPagePoint());
    let h=(function(f,m){
      return{
        x:Bh(f.x,m.x),y:Bh(f.y,m.y)
      }
    })(c.layout.layoutBox,d);
    if(o){
      const f=o((function({
        x:m,y:g
      }){
        return{
          top:g.min,right:m.max,bottom:g.max,left:m.min
        }
      })(h));
      this.hasMutatedConstraints=!!f,
      f&&(h=N1(f))
    }
    return h
  }
  startAnimation(i){
    const{
      drag:o,
      dragMomentum:l,
      dragElastic:c,
      dragTransition:d,
      dragSnapToOrigin:h,
      onDragTransitionEnd:f
    }
    =this.getProps(),
    m=this.constraints||{
      
    },
    g=de(v=>{
      if(!Sa(v,o,this.currentDirection))return;let w=m&&m[v]||{
        
      };h&&(w={
        min:0,max:0
      });const x=c?200:1e6,E=c?40:1e7,P={
        type:"inertia",velocity:l?i[v]:0,bounceStiffness:x,bounceDamping:E,timeConstant:750,restDelta:1,restSpeed:10,...d,...w
      };return this.startAxisValueAnimation(v,P)
    });
    return Promise.all(g).then(f)
  }
  startAxisValueAnimation(i,o){
    const l=this.getAxisMotionValue(i);
    return al(this.visualElement,i),
    l.start(Wl(i,l,0,o,this.visualElement,!1))
  }
  stopAnimation(){
    de(i=>this.getAxisMotionValue(i).stop())
  }
  pauseAnimation(){
    de(i=>{
      var o;return(o=this.getAxisMotionValue(i).animation)===null||o===void 0?void 0:o.pause()
    })
  }
  getAnimationState(i){
    var o;
    return(o=this.getAxisMotionValue(i).animation)===null||o===void 0?void 0:o.state
  }
  getAxisMotionValue(i){
    const o=`_drag${i.toUpperCase()
    }`,
    l=this.visualElement.getProps();
    return l[o]||this.visualElement.getValue(i,(l.initial?l.initial[i]:void 0)||0)
  }
  snapToCursor(i){
    de(o=>{
      const{
        drag:l
      }
      =this.getProps();if(!Sa(o,l,this.currentDirection))return;const{
        projection:c
      }
      =this.visualElement,d=this.getAxisMotionValue(o);if(c&&c.layout){
        const{
          min:h,max:f
        }
        =c.layout.layoutBox[o];d.set(i[o]-vt(h,f,.5))
      }
    })
  }
  scalePositionWithinConstraints(){
    if(!this.visualElement.current)return;
    const{
      drag:i,
      dragConstraints:o
    }
    =this.getProps(),
    {
      projection:l
    }
    =this.visualElement;
    if(!ar(o)||!l||!this.constraints)return;
    this.stopAnimation();
    const c={
      x:0,
      y:0
    };
    de(h=>{
      const f=this.getAxisMotionValue(h);if(f&&this.constraints!==!1){
        const m=f.get();c[h]=(function(g,v){
          let w=.5;const x=ee(g),E=ee(v);return E>x?w=cr(v.min,v.max-x,g.min):x>E&&(w=cr(g.min,g.max-E,v.min)),Be(0,1,w)
        })({
          min:m,max:m
        },this.constraints[h])
      }
    });
    const{
      transformTemplate:d
    }
    =this.visualElement.getProps();
    this.visualElement.current.style.transform=d?d({
      
    },""):"none",
    l.root&&l.root.updateScroll(),
    l.updateLayout(),
    this.resolveConstraints(),
    de(h=>{
      if(!Sa(h,i,null))return;const f=this.getAxisMotionValue(h),{
        min:m,max:g
      }
      =this.constraints[h];f.set(vt(m,g,c[h]))
    })
  }
  addListeners(){
    if(!this.visualElement.current)return;
    b2.set(this.visualElement,this);
    const i=ii(this.visualElement.current,"pointerdown",f=>{
      const{
        drag:m,dragListener:g=!0
      }
      =this.getProps();m&&g&&this.start(f)
    }),
    o=()=>{
      const{
        dragConstraints:f
      }
      =this.getProps();
      ar(f)&&f.current&&(this.constraints=this.resolveRefConstraints())
    },
    {
      projection:l
    }
    =this.visualElement,
    c=l.addEventListener("measure",o);
    l&&!l.layout&&(l.root&&l.root.updateScroll(),l.updateLayout()),
    ht.read(o);
    const d=ci(window,"resize",()=>this.scalePositionWithinConstraints()),
    h=l.addEventListener("didUpdate",({
      delta:f,hasLayoutChanged:m
    })=>{
      this.isDragging&&m&&(de(g=>{
        const v=this.getAxisMotionValue(g);v&&(this.originPoint[g]+=f[g].translate,v.set(v.get()+f[g].translate))
      }),this.visualElement.render())
    });
    return()=>{
      d(),
      i(),
      c(),
      h&&h()
    }
  }
  getProps(){
    const i=this.visualElement.getProps(),
    {
      drag:o=!1,
      dragDirectionLock:l=!1,
      dragPropagation:c=!1,
      dragConstraints:d=!1,
      dragElastic:h=Ys,
      dragMomentum:f=!0
    }
    =i;
    return{
      ...i,
      drag:o,
      dragDirectionLock:l,
      dragPropagation:c,
      dragConstraints:d,
      dragElastic:h,
      dragMomentum:f
    }
  }
}
function Sa(n,i,o){
  return!(i!==!0&&i!==n||o!==null&&o!==n)
}
const Yh=n=>(i,o)=>{
  n&&ht.postRender(()=>n(i,o))
},
Ta={
  hasAnimatedSinceResize:!0,
  hasEverUpdated:!1
};
function Xh(n,i){
  return i.max===i.min?0:n/(i.max-i.min)*100
}
const Jr={
  correct:(n,i)=>{
    if(!i.target)return n;
    if(typeof n=="string"){
      if(!Z.test(n))return n;
      n=parseFloat(n)
    }
    return`${Xh(n,i.target.x)
    }% ${Xh(n,i.target.y)
    }%`
  }
},
x2={
  correct:(n,{
    treeScale:i,projectionDelta:o
  })=>{
    const l=n,
    c=un.parse(n);
    if(c.length>5)return l;
    const d=un.createTransformer(n),
    h=typeof c[0]!="number"?1:0,
    f=o.x.scale*i.x,
    m=o.y.scale*i.y;
    c[0+h]/=f,
    c[1+h]/=m;
    const g=vt(f,m,.5);
    return typeof c[2+h]=="number"&&(c[2+h]/=g),
    typeof c[3+h]=="number"&&(c[3+h]/=g),
    d(c)
  }
};
class k2 extends nt.Component{
  componentDidMount(){
    const{
      visualElement:i,
      layoutGroup:o,
      switchLayoutGroup:l,
      layoutId:c
    }
    =this.props,
    {
      projection:d
    }
    =i;
    var h;
    h=S2,
    Object.assign(Aa,h),
    d&&(o.group&&o.group.add(d),l&&l.register&&c&&l.register(d),d.root.didUpdate(),d.addEventListener("animationComplete",()=>{
      this.safeToRemove()
    }),d.setOptions({
      ...d.options,onExitComplete:()=>this.safeToRemove()
    })),
    Ta.hasEverUpdated=!0
  }
  getSnapshotBeforeUpdate(i){
    const{
      layoutDependency:o,
      visualElement:l,
      drag:c,
      isPresent:d
    }
    =this.props,
    h=l.projection;
    return h&&(h.isPresent=d,c||i.layoutDependency!==o||o===void 0?h.willUpdate():this.safeToRemove(),i.isPresent!==d&&(d?h.promote():h.relegate()||ht.postRender(()=>{
      const f=h.getStack();f&&f.members.length||this.safeToRemove()
    }))),
    null
  }
  componentDidUpdate(){
    const{
      projection:i
    }
    =this.props.visualElement;
    i&&(i.root.didUpdate(),kl.postRender(()=>{
      !i.currentAnimation&&i.isLead()&&this.safeToRemove()
    }))
  }
  componentWillUnmount(){
    const{
      visualElement:i,
      layoutGroup:o,
      switchLayoutGroup:l
    }
    =this.props,
    {
      projection:c
    }
    =i;
    c&&(c.scheduleCheckAfterUnmount(),o&&o.group&&o.group.remove(c),l&&l.deregister&&l.deregister(c))
  }
  safeToRemove(){
    const{
      safeToRemove:i
    }
    =this.props;
    i&&i()
  }
  render(){
    return null
  }
}
function B1(n){
  const[i,o]=Ep(),
  l=nt.useContext(Pf);
  return Ut.jsx(k2,{
    ...n,layoutGroup:l,switchLayoutGroup:nt.useContext(Df),isPresent:i,safeToRemove:o
  })
}
const S2={
  borderRadius:{
    ...Jr,
    applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]
  },
  borderTopLeftRadius:Jr,
  borderTopRightRadius:Jr,
  borderBottomLeftRadius:Jr,
  borderBottomRightRadius:Jr,
  boxShadow:x2
},
C2=(n,i)=>n.depth-i.depth;
class P2{
  constructor(){
    this.children=[],
    this.isDirty=!1
  }
  add(i){
    Rl(this.children,i),
    this.isDirty=!0
  }
  remove(i){
    Nl(this.children,i),
    this.isDirty=!0
  }
  forEach(i){
    this.isDirty&&this.children.sort(C2),
    this.isDirty=!1,
    this.children.forEach(i)
  }
}
const j1=["TopLeft","TopRight","BottomLeft","BottomRight"],
E2=j1.length,
Zh=n=>typeof n=="string"?parseFloat(n):n,
qh=n=>typeof n=="number"||Z.test(n);
function Gh(n,i){
  return n[i]!==void 0?n[i]:n.borderRadius
}
const T2=I1(0,.5,o1),
L2=I1(.5,.95,te);
function I1(n,i,o){
  return l=>l<n?0:l>i?1:o(cr(n,i,l))
}
function Jh(n,i){
  n.min=i.min,
  n.max=i.max
}
function ce(n,i){
  Jh(n.x,i.x),
  Jh(n.y,i.y)
}
function tf(n,i){
  n.translate=i.translate,
  n.scale=i.scale,
  n.originPoint=i.originPoint,
  n.origin=i.origin
}
function ef(n,i,o,l,c){
  return n=Na(n-=i,1/o,l),
  c!==void 0&&(n=Na(n,1/c,l)),
  n
}
function nf(n,i,[o,l,c],d,h){
  (function(f,m=0,g=1,v=.5,w,x=f,E=f){
    if(Ee.test(m)&&(m=parseFloat(m),m=vt(E.min,E.max,m/100)-E.min),typeof m!="number")return;let P=vt(x.min,x.max,v);f===x&&(P-=m),f.min=ef(f.min,m,g,P,w),f.max=ef(f.max,m,g,P,w)
  })(n,i[o],i[l],i[c],i.scale,d,h)
}
const M2=["x","scaleX","originX"],
z2=["y","scaleY","originY"];
function rf(n,i,o,l){
  nf(n.x,i,M2,o?o.x:void 0,l?l.x:void 0),
  nf(n.y,i,z2,o?o.y:void 0,l?l.y:void 0)
}
function af(n){
  return n.translate===0&&n.scale===1
}
function U1(n){
  return af(n.x)&&af(n.y)
}
function of(n,i){
  return n.min===i.min&&n.max===i.max
}
function sf(n,i){
  return Math.round(n.min)===Math.round(i.min)&&Math.round(n.max)===Math.round(i.max)
}
function H1(n,i){
  return sf(n.x,i.x)&&sf(n.y,i.y)
}
function lf(n){
  return ee(n.x)/ee(n.y)
}
function uf(n,i){
  return n.translate===i.translate&&n.scale===i.scale&&n.originPoint===i.originPoint
}
class A2{
  constructor(){
    this.members=[]
  }
  add(i){
    Rl(this.members,i),
    i.scheduleRender()
  }
  remove(i){
    if(Nl(this.members,i),i===this.prevLead&&(this.prevLead=void 0),i===this.lead){
      const o=this.members[this.members.length-1];
      o&&this.promote(o)
    }
  }
  relegate(i){
    const o=this.members.findIndex(c=>i===c);
    if(o===0)return!1;
    let l;
    for(let c=o;c>=0;c--){
      const d=this.members[c];
      if(d.isPresent!==!1){
        l=d;
        break
      }
    }
    return!!l&&(this.promote(l),!0)
  }
  promote(i,o){
    const l=this.lead;
    if(i!==l&&(this.prevLead=l,this.lead=i,i.show(),l)){
      l.instance&&l.scheduleRender(),
      i.scheduleRender(),
      i.resumeFrom=l,
      o&&(i.resumeFrom.preserveOpacity=!0),
      l.snapshot&&(i.snapshot=l.snapshot,i.snapshot.latestValues=l.animationValues||l.latestValues),
      i.root&&i.root.isUpdating&&(i.isLayoutDirty=!0);
      const{
        crossfade:c
      }
      =i.options;
      c===!1&&l.hide()
    }
  }
  exitAnimationComplete(){
    this.members.forEach(i=>{
      const{
        options:o,resumingFrom:l
      }
      =i;o.onExitComplete&&o.onExitComplete(),l&&l.options.onExitComplete&&l.options.onExitComplete()
    })
  }
  scheduleRender(){
    this.members.forEach(i=>{
      i.instance&&i.scheduleRender(!1)
    })
  }
  removeLeadSnapshot(){
    this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)
  }
}
const Pn={
  type:"projectionFrame",
  totalNodes:0,
  resolvedTargetDeltas:0,
  recalculatedProjection:0
},
ei=typeof window<"u"&&window.MotionDebug!==void 0,
Zs=["","X","Y","Z"],
V2={
  visibility:"hidden"
};
let D2=0;
function qs(n,i,o,l){
  const{
    latestValues:c
  }
  =i;
  c[n]&&(o[n]=c[n],i.setStaticValue(n,0),l&&(l[n]=0))
}
function W1(n){
  if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;
  const{
    visualElement:i
  }
  =n.options;
  if(!i)return;
  const o=t1(i);
  if(window.MotionHasOptimisedAnimation(o,"transform")){
    const{
      layout:c,
      layoutId:d
    }
    =n.options;
    window.MotionCancelOptimisedAnimation(o,"transform",ht,!(c||d))
  }
  const{
    parent:l
  }
  =n;
  l&&!l.hasCheckedOptimisedAppear&&W1(l)
}
function $1({
  attachResizeListener:n,defaultParent:i,measureScroll:o,checkIsScrollRoot:l,resetTransform:c
}){
  return class{
    constructor(d={
      
    },h=i?.()){
      this.id=D2++,
      this.animationId=0,
      this.children=new Set,
      this.options={
        
      },
      this.isTreeAnimating=!1,
      this.isAnimationBlocked=!1,
      this.isLayoutDirty=!1,
      this.isProjectionDirty=!1,
      this.isSharedProjectionDirty=!1,
      this.isTransformDirty=!1,
      this.updateManuallyBlocked=!1,
      this.updateBlockedByResize=!1,
      this.isUpdating=!1,
      this.isSVG=!1,
      this.needsReset=!1,
      this.shouldResetTransform=!1,
      this.hasCheckedOptimisedAppear=!1,
      this.treeScale={
        x:1,
        y:1
      },
      this.eventHandlers=new Map,
      this.hasTreeAnimated=!1,
      this.updateScheduled=!1,
      this.scheduleUpdate=()=>this.update(),
      this.projectionUpdateScheduled=!1,
      this.checkUpdateFailed=()=>{
        this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())
      },
      this.updateProjection=()=>{
        this.projectionUpdateScheduled=!1,
        ei&&(Pn.totalNodes=Pn.resolvedTargetDeltas=Pn.recalculatedProjection=0),
        this.nodes.forEach(F2),
        this.nodes.forEach(I2),
        this.nodes.forEach(U2),
        this.nodes.forEach(_2),
        ei&&window.MotionDebug.record(Pn)
      },
      this.resolvedRelativeTargetAt=0,
      this.hasProjected=!1,
      this.isVisible=!0,
      this.animationProgress=0,
      this.sharedNodes=new Map,
      this.latestValues=d,
      this.root=h?h.root||h:this,
      this.path=h?[...h.path,h]:[],
      this.parent=h,
      this.depth=h?h.depth+1:0;
      for(let f=0;f<this.path.length;f++)this.path[f].shouldResetTransform=!0;
      this.root===this&&(this.nodes=new P2)
    }
    addEventListener(d,h){
      return this.eventHandlers.has(d)||this.eventHandlers.set(d,new Fl),
      this.eventHandlers.get(d).add(h)
    }
    notifyListeners(d,...h){
      const f=this.eventHandlers.get(d);
      f&&f.notify(...h)
    }
    hasListeners(d){
      return this.eventHandlers.has(d)
    }
    mount(d,h=this.root.hasTreeAnimated){
      if(this.instance)return;
      var f;
      this.isSVG=(f=d)instanceof SVGElement&&f.tagName!=="svg",
      this.instance=d;
      const{
        layoutId:m,
        layout:g,
        visualElement:v
      }
      =this.options;
      if(v&&!v.current&&v.mount(d),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),h&&(g||m)&&(this.isLayoutDirty=!0),n){
        let w;
        const x=()=>this.root.updateBlockedByResize=!1;
        n(d,()=>{
          this.root.updateBlockedByResize=!0,w&&w(),w=(function(E,P){
            const M=Te.now(),F=({
              timestamp:R
            })=>{
              const j=R-M;j>=P&&(sn(F),E(j-P))
            };return ht.read(F,!0),()=>sn(F)
          })(x,250),Ta.hasAnimatedSinceResize&&(Ta.hasAnimatedSinceResize=!1,this.nodes.forEach(df))
        })
      }
      m&&this.root.registerSharedNode(m,this),
      this.options.animate!==!1&&v&&(m||g)&&this.addEventListener("didUpdate",({
        delta:w,hasLayoutChanged:x,hasRelativeTargetChanged:E,layout:P
      })=>{
        if(this.isTreeAnimationBlocked())return this.target=void 0,void(this.relativeTarget=void 0);const M=this.options.transition||v.getDefaultTransition()||K2,{
          onLayoutAnimationStart:F,onLayoutAnimationComplete:R
        }
        =v.getProps(),j=!this.targetLayout||!H1(this.targetLayout,P)||E,B=!x&&E;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||B||x&&(j||!this.currentAnimation)){
          this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(w,B);const K={
            ...zl(M,"layout"),onPlay:F,onComplete:R
          };(v.shouldReduceMotion||this.options.layoutRoot)&&(K.delay=0,K.type=!1),this.startAnimation(K)
        }
        else x||df(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=P
      })
    }
    unmount(){
      this.options.layoutId&&this.willUpdate(),
      this.root.nodes.remove(this);
      const d=this.getStack();
      d&&d.remove(this),
      this.parent&&this.parent.children.delete(this),
      this.instance=void 0,
      sn(this.updateProjection)
    }
    blockUpdate(){
      this.updateManuallyBlocked=!0
    }
    unblockUpdate(){
      this.updateManuallyBlocked=!1
    }
    isUpdateBlocked(){
      return this.updateManuallyBlocked||this.updateBlockedByResize
    }
    isTreeAnimationBlocked(){
      return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1
    }
    startUpdate(){
      this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(H2),this.animationId++)
    }
    getTransformTemplate(){
      const{
        visualElement:d
      }
      =this.options;
      return d&&d.getProps().transformTemplate
    }
    willUpdate(d=!0){
      if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked())return void(this.options.onExitComplete&&this.options.onExitComplete());
      if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&W1(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;
      this.isLayoutDirty=!0;
      for(let g=0;g<this.path.length;g++){
        const v=this.path[g];
        v.shouldResetTransform=!0,
        v.updateScroll("snapshot"),
        v.options.layoutRoot&&v.willUpdate(!1)
      }
      const{
        layoutId:h,
        layout:f
      }
      =this.options;
      if(h===void 0&&!f)return;
      const m=this.getTransformTemplate();
      this.prevTransformTemplateValue=m?m(this.latestValues,""):void 0,
      this.updateSnapshot(),
      d&&this.notifyListeners("willUpdate")
    }
    update(){
      if(this.updateScheduled=!1,this.isUpdateBlocked())return this.unblockUpdate(),
      this.clearAllSnapshots(),
      void this.nodes.forEach(cf);
      this.isUpdating||this.nodes.forEach(B2),
      this.isUpdating=!1,
      this.nodes.forEach(j2),
      this.nodes.forEach(R2),
      this.nodes.forEach(N2),
      this.clearAllSnapshots();
      const d=Te.now();
      At.delta=Be(0,1e3/60,d-At.timestamp),
      At.timestamp=d,
      At.isProcessing=!0,
      js.update.process(At),
      js.preRender.process(At),
      js.render.process(At),
      At.isProcessing=!1
    }
    didUpdate(){
      this.updateScheduled||(this.updateScheduled=!0,kl.read(this.scheduleUpdate))
    }
    clearAllSnapshots(){
      this.nodes.forEach(O2),
      this.sharedNodes.forEach(W2)
    }
    scheduleUpdateProjection(){
      this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,ht.preRender(this.updateProjection,!1,!0))
    }
    scheduleCheckAfterUnmount(){
      ht.postRender(()=>{
        this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()
      })
    }
    updateSnapshot(){
      !this.snapshot&&this.instance&&(this.snapshot=this.measure())
    }
    updateLayout(){
      if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead()||this.isLayoutDirty)))return;
      if(this.resumeFrom&&!this.resumeFrom.instance)for(let f=0;f<this.path.length;f++)this.path[f].updateScroll();
      const d=this.layout;
      this.layout=this.measure(!1),
      this.layoutCorrected={
        x:{
          min:0,
          max:0
        },
        y:{
          min:0,
          max:0
        }
      },
      this.isLayoutDirty=!1,
      this.projectionDelta=void 0,
      this.notifyListeners("measure",this.layout.layoutBox);
      const{
        visualElement:h
      }
      =this.options;
      h&&h.notify("LayoutMeasure",this.layout.layoutBox,d?d.layoutBox:void 0)
    }
    updateScroll(d="measure"){
      let h=!!(this.options.layoutScroll&&this.instance);
      if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===d&&(h=!1),h){
        const f=l(this.instance);
        this.scroll={
          animationId:this.root.animationId,
          phase:d,
          isRoot:f,
          offset:o(this.instance),
          wasRoot:this.scroll?this.scroll.isRoot:f
        }
      }
    }
    resetTransform(){
      if(!c)return;
      const d=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,
      h=this.projectionDelta&&!U1(this.projectionDelta),
      f=this.getTransformTemplate(),
      m=f?f(this.latestValues,""):void 0,
      g=m!==this.prevTransformTemplateValue;
      d&&(h||Cn(this.latestValues)||g)&&(c(this.instance,m),this.shouldResetTransform=!1,this.scheduleRender())
    }
    measure(d=!0){
      const h=this.measurePageBox();
      let f=this.removeElementScroll(h);
      var m;
      return d&&(f=this.removeTransform(f)),
      gf((m=f).x),
      gf(m.y),
      {
        animationId:this.root.animationId,
        measuredBox:h,
        layoutBox:f,
        latestValues:{
          
        },
        source:this.id
      }
    }
    measurePageBox(){
      var d;
      const{
        visualElement:h
      }
      =this.options;
      if(!h)return{
        x:{
          min:0,
          max:0
        },
        y:{
          min:0,
          max:0
        }
      };
      const f=h.measureViewportBox();
      if(!(!((d=this.scroll)===null||d===void 0)&&d.wasRoot||this.path.some(Q2))){
        const{
          scroll:m
        }
        =this.root;
        m&&(lr(f.x,m.offset.x),lr(f.y,m.offset.y))
      }
      return f
    }
    removeElementScroll(d){
      var h;
      const f={
        x:{
          min:0,
          max:0
        },
        y:{
          min:0,
          max:0
        }
      };
      if(ce(f,d),(h=this.scroll)===null||h===void 0?void 0:h.wasRoot)return f;
      for(let m=0;m<this.path.length;m++){
        const g=this.path[m],
        {
          scroll:v,
          options:w
        }
        =g;
        g!==this.root&&v&&w.layoutScroll&&(v.wasRoot&&ce(f,d),lr(f.x,v.offset.x),lr(f.y,v.offset.y))
      }
      return f
    }
    applyTransform(d,h=!1){
      const f={
        x:{
          min:0,
          max:0
        },
        y:{
          min:0,
          max:0
        }
      };
      ce(f,d);
      for(let m=0;m<this.path.length;m++){
        const g=this.path[m];
        !h&&g.options.layoutScroll&&g.scroll&&g!==g.root&&ir(f,{
          x:-g.scroll.offset.x,y:-g.scroll.offset.y
        }),
        Cn(g.latestValues)&&ir(f,g.latestValues)
      }
      return Cn(this.latestValues)&&ir(f,this.latestValues),
      f
    }
    removeTransform(d){
      const h={
        x:{
          min:0,
          max:0
        },
        y:{
          min:0,
          max:0
        }
      };
      ce(h,d);
      for(let f=0;f<this.path.length;f++){
        const m=this.path[f];
        if(!m.instance||!Cn(m.latestValues))continue;
        fl(m.latestValues)&&m.updateSnapshot();
        const g=R1();
        ce(g,m.measurePageBox()),
        rf(h,m.latestValues,m.snapshot?m.snapshot.layoutBox:void 0,g)
      }
      return Cn(this.latestValues)&&rf(h,this.latestValues),
      h
    }
    setTargetDelta(d){
      this.targetDelta=d,
      this.root.scheduleUpdateProjection(),
      this.isProjectionDirty=!0
    }
    setOptions(d){
      this.options={
        ...this.options,
        ...d,
        crossfade:d.crossfade===void 0||d.crossfade
      }
    }
    clearMeasurements(){
      this.scroll=void 0,
      this.layout=void 0,
      this.snapshot=void 0,
      this.prevTransformTemplateValue=void 0,
      this.targetDelta=void 0,
      this.target=void 0,
      this.isLayoutDirty=!1
    }
    forceRelativeParentToResolveTarget(){
      this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==At.timestamp&&this.relativeParent.resolveTargetDelta(!0)
    }
    resolveTargetDelta(d=!1){
      var h;
      const f=this.getLead();
      this.isProjectionDirty||(this.isProjectionDirty=f.isProjectionDirty),
      this.isTransformDirty||(this.isTransformDirty=f.isTransformDirty),
      this.isSharedProjectionDirty||(this.isSharedProjectionDirty=f.isSharedProjectionDirty);
      const m=!!this.resumingFrom||this!==f;
      if(!(d||m&&this.isSharedProjectionDirty||this.isProjectionDirty||!((h=this.parent)===null||h===void 0)&&h.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;
      const{
        layout:g,
        layoutId:v
      }
      =this.options;
      if(this.layout&&(g||v)){
        if(this.resolvedRelativeTargetAt=At.timestamp,!this.targetDelta&&!this.relativeTarget){
          const P=this.getClosestProjectingParent();
          P&&P.layout&&this.animationProgress!==1?(this.relativeParent=P,this.forceRelativeParentToResolveTarget(),this.relativeTarget={
            x:{
              min:0,max:0
            },y:{
              min:0,max:0
            }
          },this.relativeTargetOrigin={
            x:{
              min:0,max:0
            },y:{
              min:0,max:0
            }
          },oi(this.relativeTargetOrigin,this.layout.layoutBox,P.layout.layoutBox),ce(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0
        }
        if(this.relativeTarget||this.targetDelta){
          var w,
          x,
          E;
          if(this.target||(this.target={
            x:{
              min:0,max:0
            },y:{
              min:0,max:0
            }
          },this.targetWithTransforms={
            x:{
              min:0,max:0
            },y:{
              min:0,max:0
            }
          }),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),w=this.target,x=this.relativeTarget,E=this.relativeParent.target,Fh(w.x,x.x,E.x),Fh(w.y,x.y,E.y)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):ce(this.target,this.layout.layoutBox),Wh(this.target,this.targetDelta)):ce(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){
            this.attemptToResolveRelativeTarget=!1;
            const P=this.getClosestProjectingParent();
            P&&!!P.resumingFrom==!!this.resumingFrom&&!P.options.layoutScroll&&P.target&&this.animationProgress!==1?(this.relativeParent=P,this.forceRelativeParentToResolveTarget(),this.relativeTarget={
              x:{
                min:0,max:0
              },y:{
                min:0,max:0
              }
            },this.relativeTargetOrigin={
              x:{
                min:0,max:0
              },y:{
                min:0,max:0
              }
            },oi(this.relativeTargetOrigin,this.target,P.target),ce(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0
          }
          ei&&Pn.resolvedTargetDeltas++
        }
      }
    }
    getClosestProjectingParent(){
      if(this.parent&&!fl(this.parent.latestValues)&&!F1(this.parent.latestValues))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()
    }
    isProjecting(){
      return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)
    }
    calcProjection(){
      var d;
      const h=this.getLead(),
      f=!!this.resumingFrom||this!==h;
      let m=!0;
      if((this.isProjectionDirty||!((d=this.parent)===null||d===void 0)&&d.isProjectionDirty)&&(m=!1),f&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(m=!1),this.resolvedRelativeTargetAt===At.timestamp&&(m=!1),m)return;
      const{
        layout:g,
        layoutId:v
      }
      =this.options;
      if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!g&&!v)return;
      ce(this.layoutCorrected,this.layout.layoutBox);
      const w=this.treeScale.x,
      x=this.treeScale.y;
      (function(P,M,F,R=!1){
        const j=F.length;if(!j)return;let B,K;M.x=M.y=1;for(let I=0;I<j;I++){
          B=F[I],K=B.projectionDelta;const{
            visualElement:H
          }
          =B.options;H&&H.props.style&&H.props.style.display==="contents"||(R&&B.options.layoutScroll&&B.scroll&&B!==B.root&&ir(P,{
            x:-B.scroll.offset.x,y:-B.scroll.offset.y
          }),K&&(M.x*=K.x.scale,M.y*=K.y.scale,Wh(P,K)),R&&Cn(B.latestValues)&&ir(P,B.latestValues))
        }
        M.x<Kh&&M.x>$h&&(M.x=1),M.y<Kh&&M.y>$h&&(M.y=1)
      })(this.layoutCorrected,this.treeScale,this.path,f),
      !h.layout||h.target||this.treeScale.x===1&&this.treeScale.y===1||(h.target=h.layout.layoutBox,h.targetWithTransforms={
        x:{
          min:0,max:0
        },y:{
          min:0,max:0
        }
      });
      const{
        target:E
      }
      =h;
      E?(this.projectionDelta&&this.prevProjectionDelta?(tf(this.prevProjectionDelta.x,this.projectionDelta.x),tf(this.prevProjectionDelta.y,this.projectionDelta.y)):this.createProjectionDeltas(),ai(this.projectionDelta,this.layoutCorrected,E,this.latestValues),this.treeScale.x===w&&this.treeScale.y===x&&uf(this.projectionDelta.x,this.prevProjectionDelta.x)&&uf(this.projectionDelta.y,this.prevProjectionDelta.y)||(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",E)),ei&&Pn.recalculatedProjection++):this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender())
    }
    hide(){
      this.isVisible=!1
    }
    show(){
      this.isVisible=!0
    }
    scheduleRender(d=!0){
      var h;
      if((h=this.options.visualElement)===null||h===void 0||h.scheduleRender(),d){
        const f=this.getStack();
        f&&f.scheduleRender()
      }
      this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)
    }
    createProjectionDeltas(){
      this.prevProjectionDelta={
        x:{
          translate:0,
          scale:1,
          origin:0,
          originPoint:0
        },
        y:{
          translate:0,
          scale:1,
          origin:0,
          originPoint:0
        }
      },
      this.projectionDelta={
        x:{
          translate:0,
          scale:1,
          origin:0,
          originPoint:0
        },
        y:{
          translate:0,
          scale:1,
          origin:0,
          originPoint:0
        }
      },
      this.projectionDeltaWithTransform={
        x:{
          translate:0,
          scale:1,
          origin:0,
          originPoint:0
        },
        y:{
          translate:0,
          scale:1,
          origin:0,
          originPoint:0
        }
      }
    }
    setAnimationOrigin(d,h=!1){
      const f=this.snapshot,
      m=f?f.latestValues:{
        
      },
      g={
        ...this.latestValues
      },
      v={
        x:{
          translate:0,
          scale:1,
          origin:0,
          originPoint:0
        },
        y:{
          translate:0,
          scale:1,
          origin:0,
          originPoint:0
        }
      };
      this.relativeParent&&this.relativeParent.options.layoutRoot||(this.relativeTarget=this.relativeTargetOrigin=void 0),
      this.attemptToResolveRelativeTarget=!h;
      const w={
        x:{
          min:0,
          max:0
        },
        y:{
          min:0,
          max:0
        }
      },
      x=(f?f.source:void 0)!==(this.layout?this.layout.source:void 0),
      E=this.getStack(),
      P=!E||E.members.length<=1,
      M=!!(x&&!P&&this.options.crossfade===!0&&!this.path.some($2));
      let F;
      this.animationProgress=0,
      this.mixTargetDelta=R=>{
        const j=R/1e3;
        var B,
        K,
        I,
        H,
        Q,
        q;
        hf(v.x,d.x,j),
        hf(v.y,d.y,j),
        this.setTargetDelta(v),
        this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(oi(w,this.layout.layoutBox,this.relativeParent.layout.layoutBox),I=this.relativeTarget,H=this.relativeTargetOrigin,Q=w,q=j,ff(I.x,H.x,Q.x,q),ff(I.y,H.y,Q.y,q),F&&(B=this.relativeTarget,K=F,of(B.x,K.x)&&of(B.y,K.y))&&(this.isProjectionDirty=!1),F||(F={
          x:{
            min:0,max:0
          },y:{
            min:0,max:0
          }
        }),ce(F,this.relativeTarget)),
        x&&(this.animationValues=g,(function(X,at,wt,xt,lt,Vt){
          lt?(X.opacity=vt(0,wt.opacity!==void 0?wt.opacity:1,T2(xt)),X.opacityExit=vt(at.opacity!==void 0?at.opacity:1,0,L2(xt))):Vt&&(X.opacity=vt(at.opacity!==void 0?at.opacity:1,wt.opacity!==void 0?wt.opacity:1,xt));for(let ne=0;ne<E2;ne++){
            const Et=`border${j1[ne]
            }Radius`;let Ot=Gh(at,Et),_=Gh(wt,Et);Ot===void 0&&_===void 0||(Ot||(Ot=0),_||(_=0),Ot===0||_===0||qh(Ot)===qh(_)?(X[Et]=Math.max(vt(Zh(Ot),Zh(_),xt),0),(Ee.test(_)||Ee.test(Ot))&&(X[Et]+="%")):X[Et]=_)
          }
          (at.rotate||wt.rotate)&&(X.rotate=vt(at.rotate||0,wt.rotate||0,xt))
        })(g,m,this.latestValues,j,M,P)),
        this.root.scheduleUpdateProjection(),
        this.scheduleRender(),
        this.animationProgress=j
      },
      this.mixTargetDelta(this.options.layoutRoot?1e3:0)
    }
    startAnimation(d){
      this.notifyListeners("animationStart"),
      this.currentAnimation&&this.currentAnimation.stop(),
      this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),
      this.pendingAnimation&&(sn(this.pendingAnimation),this.pendingAnimation=void 0),
      this.pendingAnimation=ht.update(()=>{
        Ta.hasAnimatedSinceResize=!0,this.currentAnimation=(function(h,f,m){
          const g=_t(h)?h:ni(h);return g.start(Wl("",g,f,m)),g.animation
        })(0,1e3,{
          ...d,onUpdate:h=>{
            this.mixTargetDelta(h),d.onUpdate&&d.onUpdate(h)
          },onComplete:()=>{
            d.onComplete&&d.onComplete(),this.completeAnimation()
          }
        }),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0
      })
    }
    completeAnimation(){
      this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);
      const d=this.getStack();
      d&&d.exitAnimationComplete(),
      this.resumingFrom=this.currentAnimation=this.animationValues=void 0,
      this.notifyListeners("animationComplete")
    }
    finishAnimation(){
      this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(1e3),this.currentAnimation.stop()),
      this.completeAnimation()
    }
    applyTransformsToTarget(){
      const d=this.getLead();
      let{
        targetWithTransforms:h,
        target:f,
        layout:m,
        latestValues:g
      }
      =d;
      if(h&&f&&m){
        if(this!==d&&this.layout&&m&&K1(this.options.animationType,this.layout.layoutBox,m.layoutBox)){
          f=this.target||{
            x:{
              min:0,
              max:0
            },
            y:{
              min:0,
              max:0
            }
          };
          const v=ee(this.layout.layoutBox.x);
          f.x.min=d.target.x.min,
          f.x.max=f.x.min+v;
          const w=ee(this.layout.layoutBox.y);
          f.y.min=d.target.y.min,
          f.y.max=f.y.min+w
        }
        ce(h,f),
        ir(h,g),
        ai(this.projectionDeltaWithTransform,this.layoutCorrected,h,g)
      }
    }
    registerSharedNode(d,h){
      this.sharedNodes.has(d)||this.sharedNodes.set(d,new A2),
      this.sharedNodes.get(d).add(h);
      const f=h.options.initialPromotionConfig;
      h.promote({
        transition:f?f.transition:void 0,preserveFollowOpacity:f&&f.shouldPreserveFollowOpacity?f.shouldPreserveFollowOpacity(h):void 0
      })
    }
    isLead(){
      const d=this.getStack();
      return!d||d.lead===this
    }
    getLead(){
      var d;
      const{
        layoutId:h
      }
      =this.options;
      return h&&((d=this.getStack())===null||d===void 0?void 0:d.lead)||this
    }
    getPrevLead(){
      var d;
      const{
        layoutId:h
      }
      =this.options;
      return h?(d=this.getStack())===null||d===void 0?void 0:d.prevLead:void 0
    }
    getStack(){
      const{
        layoutId:d
      }
      =this.options;
      if(d)return this.root.sharedNodes.get(d)
    }
    promote({
      needsReset:d,transition:h,preserveFollowOpacity:f
    }
    ={
      
    }){
      const m=this.getStack();
      m&&m.promote(this,f),
      d&&(this.projectionDelta=void 0,this.needsReset=!0),
      h&&this.setOptions({
        transition:h
      })
    }
    relegate(){
      const d=this.getStack();
      return!!d&&d.relegate(this)
    }
    resetSkewAndRotation(){
      const{
        visualElement:d
      }
      =this.options;
      if(!d)return;
      let h=!1;
      const{
        latestValues:f
      }
      =d;
      if((f.z||f.rotate||f.rotateX||f.rotateY||f.rotateZ||f.skewX||f.skewY)&&(h=!0),!h)return;
      const m={
        
      };
      f.z&&qs("z",d,m,this.animationValues);
      for(let g=0;g<Zs.length;g++)qs(`rotate${Zs[g]
      }`,d,m,this.animationValues),
      qs(`skew${Zs[g]
      }`,d,m,this.animationValues);
      d.render();
      for(const g in m)d.setStaticValue(g,m[g]),
      this.animationValues&&(this.animationValues[g]=m[g]);
      d.scheduleRender()
    }
    getProjectionStyles(d){
      var h,
      f;
      if(!this.instance||this.isSVG)return;
      if(!this.isVisible)return V2;
      const m={
        visibility:""
      },
      g=this.getTransformTemplate();
      if(this.needsReset)return this.needsReset=!1,
      m.opacity="",
      m.pointerEvents=Ca(d?.pointerEvents)||"",
      m.transform=g?g(this.latestValues,""):"none",
      m;
      const v=this.getLead();
      if(!this.projectionDelta||!this.layout||!v.target){
        const P={
          
        };
        return this.options.layoutId&&(P.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,P.pointerEvents=Ca(d?.pointerEvents)||""),
        this.hasProjected&&!Cn(this.latestValues)&&(P.transform=g?g({
          
        },""):"none",this.hasProjected=!1),
        P
      }
      const w=v.animationValues||v.latestValues;
      this.applyTransformsToTarget(),
      m.transform=(function(P,M,F){
        let R="";const j=P.x.translate/M.x,B=P.y.translate/M.y,K=F?.z||0;if((j||B||K)&&(R=`translate3d(${j
        }px, ${B
        }px, ${K
        }px) `),M.x===1&&M.y===1||(R+=`scale(${1/M.x
        }, ${1/M.y
        }) `),F){
          const{
            transformPerspective:Q,rotate:q,rotateX:X,rotateY:at,skewX:wt,skewY:xt
          }
          =F;Q&&(R=`perspective(${Q
          }px) ${R
          }`),q&&(R+=`rotate(${q
          }deg) `),X&&(R+=`rotateX(${X
          }deg) `),at&&(R+=`rotateY(${at
          }deg) `),wt&&(R+=`skewX(${wt
          }deg) `),xt&&(R+=`skewY(${xt
          }deg) `)
        }
        const I=P.x.scale*M.x,H=P.y.scale*M.y;return I===1&&H===1||(R+=`scale(${I
        }, ${H
        })`),R||"none"
      })(this.projectionDeltaWithTransform,this.treeScale,w),
      g&&(m.transform=g(w,m.transform));
      const{
        x,
        y:E
      }
      =this.projectionDelta;
      m.transformOrigin=`${100*x.origin
      }% ${100*E.origin
      }% 0`,
      v.animationValues?m.opacity=v===this?(f=(h=w.opacity)!==null&&h!==void 0?h:this.latestValues.opacity)!==null&&f!==void 0?f:1:this.preserveOpacity?this.latestValues.opacity:w.opacityExit:m.opacity=v===this?w.opacity!==void 0?w.opacity:"":w.opacityExit!==void 0?w.opacityExit:0;
      for(const P in Aa){
        if(w[P]===void 0)continue;
        const{
          correct:M,
          applyTo:F
        }
        =Aa[P],
        R=m.transform==="none"?w[P]:M(w[P],v);
        if(F){
          const j=F.length;
          for(let B=0;B<j;B++)m[F[B]]=R
        }
        else m[P]=R
      }
      return this.options.layoutId&&(m.pointerEvents=v===this?Ca(d?.pointerEvents)||"":"none"),
      m
    }
    clearSnapshot(){
      this.resumeFrom=this.snapshot=void 0
    }
    resetTree(){
      this.root.nodes.forEach(d=>{
        var h;return(h=d.currentAnimation)===null||h===void 0?void 0:h.stop()
      }),
      this.root.nodes.forEach(cf),
      this.root.sharedNodes.clear()
    }
  }
}
function R2(n){
  n.updateLayout()
}
function N2(n){
  var i;
  const o=((i=n.resumeFrom)===null||i===void 0?void 0:i.snapshot)||n.snapshot;
  if(n.isLead()&&n.layout&&o&&n.hasListeners("didUpdate")){
    const{
      layoutBox:l,
      measuredBox:c
    }
    =n.layout,
    {
      animationType:d
    }
    =n.options,
    h=o.source!==n.layout.source;
    d==="size"?de(w=>{
      const x=h?o.measuredBox[w]:o.layoutBox[w],E=ee(x);x.min=l[w].min,x.max=x.min+E
    }):K1(d,o.layoutBox,l)&&de(w=>{
      const x=h?o.measuredBox[w]:o.layoutBox[w],E=ee(l[w]);x.max=x.min+E,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[w].max=n.relativeTarget[w].min+E)
    });
    const f={
      x:{
        translate:0,
        scale:1,
        origin:0,
        originPoint:0
      },
      y:{
        translate:0,
        scale:1,
        origin:0,
        originPoint:0
      }
    };
    ai(f,l,o.layoutBox);
    const m={
      x:{
        translate:0,
        scale:1,
        origin:0,
        originPoint:0
      },
      y:{
        translate:0,
        scale:1,
        origin:0,
        originPoint:0
      }
    };
    h?ai(m,n.applyTransform(c,!0),o.measuredBox):ai(m,l,o.layoutBox);
    const g=!U1(f);
    let v=!1;
    if(!n.resumeFrom){
      const w=n.getClosestProjectingParent();
      if(w&&!w.resumeFrom){
        const{
          snapshot:x,
          layout:E
        }
        =w;
        if(x&&E){
          const P={
            x:{
              min:0,
              max:0
            },
            y:{
              min:0,
              max:0
            }
          };
          oi(P,o.layoutBox,x.layoutBox);
          const M={
            x:{
              min:0,
              max:0
            },
            y:{
              min:0,
              max:0
            }
          };
          oi(M,l,E.layoutBox),
          H1(P,M)||(v=!0),
          w.options.layoutRoot&&(n.relativeTarget=M,n.relativeTargetOrigin=P,n.relativeParent=w)
        }
      }
    }
    n.notifyListeners("didUpdate",{
      layout:l,snapshot:o,delta:m,layoutDelta:f,hasLayoutChanged:g,hasRelativeTargetChanged:v
    })
  }
  else if(n.isLead()){
    const{
      onExitComplete:l
    }
    =n.options;
    l&&l()
  }
  n.options.transition=void 0
}
function F2(n){
  ei&&Pn.totalNodes++,
  n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))
}
function _2(n){
  n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1
}
function O2(n){
  n.clearSnapshot()
}
function cf(n){
  n.clearMeasurements()
}
function B2(n){
  n.isLayoutDirty=!1
}
function j2(n){
  const{
    visualElement:i
  }
  =n.options;
  i&&i.getProps().onBeforeLayoutMeasure&&i.notify("BeforeLayoutMeasure"),
  n.resetTransform()
}
function df(n){
  n.finishAnimation(),
  n.targetDelta=n.relativeTarget=n.target=void 0,
  n.isProjectionDirty=!0
}
function I2(n){
  n.resolveTargetDelta()
}
function U2(n){
  n.calcProjection()
}
function H2(n){
  n.resetSkewAndRotation()
}
function W2(n){
  n.removeLeadSnapshot()
}
function hf(n,i,o){
  n.translate=vt(i.translate,0,o),
  n.scale=vt(i.scale,1,o),
  n.origin=i.origin,
  n.originPoint=i.originPoint
}
function ff(n,i,o,l){
  n.min=vt(i.min,o.min,l),
  n.max=vt(i.max,o.max,l)
}
function $2(n){
  return n.animationValues&&n.animationValues.opacityExit!==void 0
}
const K2={
  duration:.45,
  ease:[.4,0,.1,1]
},
pf=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),
mf=pf("applewebkit/")&&!pf("chrome/")?Math.round:te;
function gf(n){
  n.min=mf(n.min),
  n.max=mf(n.max)
}
function K1(n,i,o){
  return n==="position"||n==="preserve-aspect"&&(l=lf(i),c=lf(o),d=.2,!(Math.abs(l-c)<=d));
  var l,
  c,
  d
}
function Q2(n){
  var i;
  return n!==n.root&&((i=n.scroll)===null||i===void 0?void 0:i.wasRoot)
}
const Y2=$1({
  attachResizeListener:(n,i)=>ci(n,"resize",i),measureScroll:()=>({
    x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop
  }),checkIsScrollRoot:()=>!0
}),
Gs={
  current:void 0
},
Q1=$1({
  measureScroll:n=>({
    x:n.scrollLeft,y:n.scrollTop
  }),defaultParent:()=>{
    if(!Gs.current){
      const n=new Y2({
        
      });n.mount(window),n.setOptions({
        layoutScroll:!0
      }),Gs.current=n
    }
    return Gs.current
  },resetTransform:(n,i)=>{
    n.style.transform=i!==void 0?i:"none"
  },checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"
}),
X2={
  pan:{
    Feature:class extends ln{
      constructor(){
        super(...arguments),
        this.removePointerDownListener=te
      }
      onPointerDown(n){
        this.session=new V1(n,this.createPanHandlers(),{
          transformPagePoint:this.node.getTransformPagePoint(),contextWindow:O1(this.node)
        })
      }
      createPanHandlers(){
        const{
          onPanSessionStart:n,
          onPanStart:i,
          onPan:o,
          onPanEnd:l
        }
        =this.node.getProps();
        return{
          onSessionStart:Yh(n),
          onStart:Yh(i),
          onMove:o,
          onEnd:(c,d)=>{
            delete this.session,
            l&&ht.postRender(()=>l(c,d))
          }
        }
      }
      mount(){
        this.removePointerDownListener=ii(this.node.current,"pointerdown",n=>this.onPointerDown(n))
      }
      update(){
        this.session&&this.session.updateHandlers(this.createPanHandlers())
      }
      unmount(){
        this.removePointerDownListener(),
        this.session&&this.session.end()
      }
    }
  },
  drag:{
    Feature:class extends ln{
      constructor(n){
        super(n),
        this.removeGroupControls=te,
        this.removeListeners=te,
        this.controls=new w2(n)
      }
      mount(){
        const{
          dragControls:n
        }
        =this.node.getProps();
        n&&(this.removeGroupControls=n.subscribe(this.controls)),
        this.removeListeners=this.controls.addListeners()||te
      }
      unmount(){
        this.removeGroupControls(),
        this.removeListeners()
      }
    },
    ProjectionNode:Q1,
    MeasureLayout:B1
  }
};
function vf(n,i,o){
  const{
    props:l
  }
  =n;
  n.animationState&&l.whileHover&&n.animationState.setActive("whileHover",o==="Start");
  const c=l["onHover"+o];
  c&&ht.postRender(()=>c(i,pi(i)))
}
function yf(n,i,o){
  const{
    props:l
  }
  =n;
  n.animationState&&l.whileTap&&n.animationState.setActive("whileTap",o==="Start");
  const c=l["onTap"+(o==="End"?"":o)];
  c&&ht.postRender(()=>c(i,pi(i)))
}
const ml=new WeakMap,
Js=new WeakMap,
Z2=n=>{
  const i=ml.get(n.target);
  i&&i(n)
},
q2=n=>{
  n.forEach(Z2)
};
function G2(n,i,o){
  const l=(function({
    root:c,...d
  }){
    const h=c||document;Js.has(h)||Js.set(h,{
      
    });const f=Js.get(h),m=JSON.stringify(d);return f[m]||(f[m]=new IntersectionObserver(q2,{
      root:c,...d
    })),f[m]
  })(i);
  return ml.set(n,o),
  l.observe(n),
  ()=>{
    ml.delete(n),
    l.unobserve(n)
  }
}
const J2={
  some:0,
  all:1
},
tg={
  inView:{
    Feature:class extends ln{
      constructor(){
        super(...arguments),
        this.hasEnteredView=!1,
        this.isInView=!1
      }
      startObserver(){
        this.unmount();
        const{
          viewport:n={
            
          }
        }
        =this.node.getProps(),
        {
          root:i,
          margin:o,
          amount:l="some",
          once:c
        }
        =n,
        d={
          root:i?i.current:void 0,
          rootMargin:o,
          threshold:typeof l=="number"?l:J2[l]
        };
        return G2(this.node.current,d,h=>{
          const{
            isIntersecting:f
          }
          =h;if(this.isInView===f||(this.isInView=f,c&&!f&&this.hasEnteredView))return;f&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",f);const{
            onViewportEnter:m,onViewportLeave:g
          }
          =this.node.getProps(),v=f?m:g;v&&v(h)
        })
      }
      mount(){
        this.startObserver()
      }
      update(){
        if(typeof IntersectionObserver>"u")return;
        const{
          props:n,
          prevProps:i
        }
        =this.node;
        ["amount","margin","root"].some((function({
          viewport:o={
            
          }
        },{
          viewport:l={
            
          }
        }
        ={
          
        }){
          return c=>o[c]!==l[c]
        })(n,i))&&this.startObserver()
      }
      unmount(){
        
      }
    }
  },
  tap:{
    Feature:class extends ln{
      mount(){
        const{
          current:n
        }
        =this.node;
        n&&(this.unmount=dm(n,i=>(yf(this.node,i,"Start"),(o,{
          success:l
        })=>yf(this.node,o,l?"End":"Cancel")),{
          useGlobalTarget:this.node.props.globalTapTarget
        }))
      }
      unmount(){
        
      }
    }
  },
  focus:{
    Feature:class extends ln{
      constructor(){
        super(...arguments),
        this.isActive=!1
      }
      onFocus(){
        let n=!1;
        try{
          n=this.node.current.matches(":focus-visible")
        }
        catch{
          n=!0
        }
        n&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)
      }
      onBlur(){
        this.isActive&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)
      }
      mount(){
        this.unmount=fi(ci(this.node.current,"focus",()=>this.onFocus()),ci(this.node.current,"blur",()=>this.onBlur()))
      }
      unmount(){
        
      }
    }
  },
  hover:{
    Feature:class extends ln{
      mount(){
        const{
          current:n
        }
        =this.node;
        n&&(this.unmount=(function(i,o,l={
          
        }){
          const[c,d,h]=Zf(i,l),f=dh(m=>{
            const{
              target:g
            }
            =m,v=o(m);if(typeof v!="function"||!g)return;const w=dh(x=>{
              v(x),g.removeEventListener("pointerleave",w)
            });g.addEventListener("pointerleave",w,d)
          });return c.forEach(m=>{
            m.addEventListener("pointerenter",f,d)
          }),h
        })(n,i=>(vf(this.node,i,"Start"),o=>vf(this.node,o,"End"))))
      }
      unmount(){
        
      }
    }
  }
},
eg={
  layout:{
    ProjectionNode:Q1,
    MeasureLayout:B1
  }
},
tl={
  current:null
},
bf={
  current:!1
},
ng=[...y1,Ft,un],
wf=new WeakMap,
xf=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];
class rg{
  scrapeMotionValuesFromProps(i,o,l){
    return{
      
    }
  }
  constructor({
    parent:i,props:o,presenceContext:l,reducedMotionConfig:c,blockInitialAnimation:d,visualState:h
  },f={
    
  }){
    this.current=null,
    this.children=new Set,
    this.isVariantNode=!1,
    this.isControllingVariants=!1,
    this.shouldReduceMotion=null,
    this.values=new Map,
    this.KeyframeResolver=Ul,
    this.features={
      
    },
    this.valueSubscriptions=new Map,
    this.prevMotionValues={
      
    },
    this.events={
      
    },
    this.propEventSubscriptions={
      
    },
    this.notifyUpdate=()=>this.notify("Update",this.latestValues),
    this.render=()=>{
      this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))
    },
    this.renderScheduledAt=0,
    this.scheduleRender=()=>{
      const E=Te.now();
      this.renderScheduledAt<E&&(this.renderScheduledAt=E,ht.render(this.render,!1,!0))
    };
    const{
      latestValues:m,
      renderState:g,
      onUpdate:v
    }
    =h;
    this.onUpdate=v,
    this.latestValues=m,
    this.baseTarget={
      ...m
    },
    this.initialValues=o.initial?{
      ...m
    }
    :{
      
    },
    this.renderState=g,
    this.parent=i,
    this.props=o,
    this.presenceContext=l,
    this.depth=i?i.depth+1:0,
    this.reducedMotionConfig=c,
    this.options=f,
    this.blockInitialAnimation=!!d,
    this.isControllingVariants=Oa(o),
    this.isVariantNode=Af(o),
    this.isVariantNode&&(this.variantChildren=new Set),
    this.manuallyAnimateOnMount=!!(i&&i.current);
    const{
      willChange:w,
      ...x
    }
    =this.scrapeMotionValuesFromProps(o,{
      
    },this);
    for(const E in x){
      const P=x[E];
      m[E]!==void 0&&_t(P)&&P.set(m[E],!1)
    }
  }
  mount(i){
    this.current=i,
    wf.set(i,this),
    this.projection&&!this.projection.instance&&this.projection.mount(i),
    this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),
    this.values.forEach((o,l)=>this.bindToMotionValue(l,o)),
    bf.current||(function(){
      if(bf.current=!0,vl)if(window.matchMedia){
        const o=window.matchMedia("(prefers-reduced-motion)"),l=()=>tl.current=o.matches;o.addListener(l),l()
      }
      else tl.current=!1
    })(),
    this.shouldReduceMotion=this.reducedMotionConfig!=="never"&&(this.reducedMotionConfig==="always"||tl.current),
    this.parent&&this.parent.children.add(this),
    this.update(this.props,this.presenceContext)
  }
  unmount(){
    wf.delete(this.current),
    this.projection&&this.projection.unmount(),
    sn(this.notifyUpdate),
    sn(this.render),
    this.valueSubscriptions.forEach(i=>i()),
    this.valueSubscriptions.clear(),
    this.removeFromVariantTree&&this.removeFromVariantTree(),
    this.parent&&this.parent.children.delete(this);
    for(const i in this.events)this.events[i].clear();
    for(const i in this.features){
      const o=this.features[i];
      o&&(o.unmount(),o.isMounted=!1)
    }
    this.current=null
  }
  bindToMotionValue(i,o){
    this.valueSubscriptions.has(i)&&this.valueSubscriptions.get(i)();
    const l=Mn.has(i),
    c=o.on("change",f=>{
      this.latestValues[i]=f,this.props.onUpdate&&ht.preRender(this.notifyUpdate),l&&this.projection&&(this.projection.isTransformDirty=!0)
    }),
    d=o.on("renderRequest",this.scheduleRender);
    let h;
    window.MotionCheckAppearSync&&(h=window.MotionCheckAppearSync(this,i,o)),
    this.valueSubscriptions.set(i,()=>{
      c(),d(),h&&h(),o.owner&&o.stop()
    })
  }
  sortNodePosition(i){
    return this.current&&this.sortInstanceNodePosition&&this.type===i.type?this.sortInstanceNodePosition(this.current,i.current):0
  }
  updateFeatures(){
    let i="animation";
    for(i in ur){
      const o=ur[i];
      if(!o)continue;
      const{
        isEnabled:l,
        Feature:c
      }
      =o;
      if(!this.features[i]&&c&&l(this.props)&&(this.features[i]=new c(this)),this.features[i]){
        const d=this.features[i];
        d.isMounted?d.update():(d.mount(),d.isMounted=!0)
      }
    }
  }
  triggerBuild(){
    this.build(this.renderState,this.latestValues,this.props)
  }
  measureViewportBox(){
    return this.current?this.measureInstanceViewportBox(this.current,this.props):{
      x:{
        min:0,
        max:0
      },
      y:{
        min:0,
        max:0
      }
    }
  }
  getStaticValue(i){
    return this.latestValues[i]
  }
  setStaticValue(i,o){
    this.latestValues[i]=o
  }
  update(i,o){
    (i.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),
    this.prevProps=this.props,
    this.props=i,
    this.prevPresenceContext=this.presenceContext,
    this.presenceContext=o;
    for(let l=0;l<xf.length;l++){
      const c=xf[l];
      this.propEventSubscriptions[c]&&(this.propEventSubscriptions[c](),delete this.propEventSubscriptions[c]);
      const d=i["on"+c];
      d&&(this.propEventSubscriptions[c]=this.on(c,d))
    }
    this.prevMotionValues=(function(l,c,d){
      for(const h in c){
        const f=c[h],m=d[h];if(_t(f))l.addValue(h,f);else if(_t(m))l.addValue(h,ni(f,{
          owner:l
        }));else if(m!==f)if(l.hasValue(h)){
          const g=l.getValue(h);g.liveStyle===!0?g.jump(f):g.hasAnimated||g.set(f)
        }
        else{
          const g=l.getStaticValue(h);l.addValue(h,ni(g!==void 0?g:f,{
            owner:l
          }))
        }
      }
      for(const h in d)c[h]===void 0&&l.removeValue(h);return c
    })(this,this.scrapeMotionValuesFromProps(i,this.prevProps,this),this.prevMotionValues),
    this.handleChildMotionValue&&this.handleChildMotionValue(),
    this.onUpdate&&this.onUpdate(this)
  }
  getProps(){
    return this.props
  }
  getVariant(i){
    return this.props.variants?this.props.variants[i]:void 0
  }
  getDefaultTransition(){
    return this.props.transition
  }
  getTransformPagePoint(){
    return this.props.transformPagePoint
  }
  getClosestVariantNode(){
    return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0
  }
  addVariantChild(i){
    const o=this.getClosestVariantNode();
    if(o)return o.variantChildren&&o.variantChildren.add(i),
    ()=>o.variantChildren.delete(i)
  }
  addValue(i,o){
    const l=this.values.get(i);
    o!==l&&(l&&this.removeValue(i),this.bindToMotionValue(i,o),this.values.set(i,o),this.latestValues[i]=o.get())
  }
  removeValue(i){
    this.values.delete(i);
    const o=this.valueSubscriptions.get(i);
    o&&(o(),this.valueSubscriptions.delete(i)),
    delete this.latestValues[i],
    this.removeValueFromRenderState(i,this.renderState)
  }
  hasValue(i){
    return this.values.has(i)
  }
  getValue(i,o){
    if(this.props.values&&this.props.values[i])return this.props.values[i];
    let l=this.values.get(i);
    return l===void 0&&o!==void 0&&(l=ni(o===null?void 0:o,{
      owner:this
    }),this.addValue(i,l)),
    l
  }
  readValue(i,o){
    var l;
    let c=this.latestValues[i]===void 0&&this.current?(l=this.getBaseTargetFromProps(this.props,i))!==null&&l!==void 0?l:this.readValueFromInstance(this.current,i,this.options):this.latestValues[i];
    var d;
    return c!=null&&(typeof c=="string"&&(m1(c)||l1(c))?c=parseFloat(c):(d=c,!ng.find(v1(d))&&un.test(o)&&(c=h1(i,o))),this.setBaseTarget(i,_t(c)?c.get():c)),
    _t(c)?c.get():c
  }
  setBaseTarget(i,o){
    this.baseTarget[i]=o
  }
  getBaseTarget(i){
    var o;
    const{
      initial:l
    }
    =this.props;
    let c;
    if(typeof l=="string"||typeof l=="object"){
      const h=Cl(this.props,l,(o=this.presenceContext)===null||o===void 0?void 0:o.custom);
      h&&(c=h[i])
    }
    if(l&&c!==void 0)return c;
    const d=this.getBaseTargetFromProps(this.props,i);
    return d===void 0||_t(d)?this.initialValues[i]!==void 0&&c===void 0?void 0:this.baseTarget[i]:d
  }
  on(i,o){
    return this.events[i]||(this.events[i]=new Fl),
    this.events[i].add(o)
  }
  notify(i,...o){
    this.events[i]&&this.events[i].notify(...o)
  }
}
class Y1 extends rg{
  constructor(){
    super(...arguments),
    this.KeyframeResolver=b1
  }
  sortInstanceNodePosition(i,o){
    return 2&i.compareDocumentPosition(o)?1:-1
  }
  getBaseTargetFromProps(i,o){
    return i.style?i.style[o]:void 0
  }
  removeValueFromRenderState(i,{
    vars:o,style:l
  }){
    delete o[i],
    delete l[i]
  }
  handleChildMotionValue(){
    this.childSubscription&&(this.childSubscription(),delete this.childSubscription);
    const{
      children:i
    }
    =this.props;
    _t(i)&&(this.childSubscription=i.on("change",o=>{
      this.current&&(this.current.textContent=`${o
      }`)
    }))
  }
}
class ig extends Y1{
  constructor(){
    super(...arguments),
    this.type="html",
    this.renderInstance=Of
  }
  readValueFromInstance(i,o){
    if(Mn.has(o)){
      const c=Il(o);
      return c&&c.default||0
    }
    {
      const c=(l=i,window.getComputedStyle(l)),
      d=(_f(o)?c.getPropertyValue(o):c[o])||0;
      return typeof d=="string"?d.trim():d
    }
    var l
  }
  measureInstanceViewportBox(i,{
    transformPagePoint:o
  }){
    return _1(i,o)
  }
  build(i,o,l){
    El(i,o,l.transformTemplate)
  }
  scrapeMotionValuesFromProps(i,o,l){
    return Ml(i,o,l)
  }
}
class ag extends Y1{
  constructor(){
    super(...arguments),
    this.type="svg",
    this.isSVGTag=!1,
    this.measureInstanceViewportBox=R1
  }
  getBaseTargetFromProps(i,o){
    return i[o]
  }
  readValueFromInstance(i,o){
    if(Mn.has(o)){
      const l=Il(o);
      return l&&l.default||0
    }
    return o=Bf.has(o)?o:xl(o),
    i.getAttribute(o)
  }
  scrapeMotionValuesFromProps(i,o,l){
    return Uf(i,o,l)
  }
  build(i,o,l){
    Tl(i,o,this.isSVGTag,l.transformTemplate)
  }
  renderInstance(i,o,l,c){
    jf(i,o,0,c)
  }
  mount(i){
    this.isSVGTag=Ll(i.tagName),
    super.mount(i)
  }
}
const Qg=zp(im({
  ...g2,...tg,...X2,...eg
},(n,i)=>Sl(n)?new ag(i):new ig(i,{
  allowProjection:n!==nt.Fragment
}))),
Yg=()=>{
  const[n,i]=nt.useState([]);
  var o,
  l;
  return o=n.length,
  l=()=>{
    i([])
  },
  nt.useEffect(()=>{
    let c=null;return o>0&&(c!==null&&clearTimeout(c),c=setTimeout(()=>{
      l(),c!==null&&clearTimeout(c)
    },4e3)),()=>{
      c!==null&&clearTimeout(c)
    }
  },[o,l]),
  Ut.jsx("div",{
    className:"ripple",onMouseDown:c=>{
      const d=c.currentTarget.getBoundingClientRect(),h=d.width>d.height?d.width:d.height,f={
        x:c.pageX-d.x-h/2,y:c.pageY-d.y-h/2,size:h
      };i([...n,f])
    },children:n.length>0&&n.map((c,d)=>Ut.jsx("span",{
      style:{
        top:c.y,left:c.x,width:c.size,height:c.size
      }
    },"span"+d))
  })
};
function Xg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M8.3685 12L13.1162 3.03212L14.8838 3.9679L10.6315 12L14.8838 20.0321L13.1162 20.9679L8.3685 12Z"
      },child:[]
    }]
  })(n)
}
function Zg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M15.6315 12L10.8838 3.03212L9.11622 3.9679L13.3685 12L9.11622 20.0321L10.8838 20.9679L15.6315 12Z"
      },child:[]
    }]
  })(n)
}
function qg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M12.5812 2.68627C12.2335 2.43791 11.7664 2.43791 11.4187 2.68627L1.9187 9.47198L3.08118 11.0994L11.9999 4.7289L20.9187 11.0994L22.0812 9.47198L12.5812 2.68627ZM19.5812 12.6863L12.5812 7.68627C12.2335 7.43791 11.7664 7.43791 11.4187 7.68627L4.4187 12.6863C4.15591 12.874 3.99994 13.177 3.99994 13.5V20C3.99994 20.5523 4.44765 21 4.99994 21H18.9999C19.5522 21 19.9999 20.5523 19.9999 20V13.5C19.9999 13.177 19.844 12.874 19.5812 12.6863ZM5.99994 19V14.0146L11.9999 9.7289L17.9999 14.0146V19H5.99994Z"
      },child:[]
    }]
  })(n)
}
function Gg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M10.9999 2.04938L11 4.06188C7.05371 4.55396 4 7.92036 4 12C4 16.4183 7.58172 20 12 20C13.8487 20 15.5509 19.3729 16.9055 18.3199L18.3289 19.7428C16.605 21.1536 14.4014 22 12 22C6.47715 22 2 17.5228 2 12C2 6.81468 5.94662 2.55115 10.9999 2.04938ZM21.9506 13.0001C21.7509 15.0111 20.9555 16.8468 19.7433 18.3283L18.3199 16.9055C19.1801 15.799 19.756 14.4606 19.9381 12.9999L21.9506 13.0001ZM13.0011 2.04948C17.725 2.51902 21.4815 6.27589 21.9506 10.9999L19.9381 11C19.4869 7.38162 16.6192 4.51364 13.001 4.062L13.0011 2.04948Z"
      },child:[]
    }]
  })(n)
}
function Jg(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M14.0049 20.0028V22.0028H2.00488V20.0028H14.0049ZM14.5907 0.689087L22.3688 8.46726L20.9546 9.88147L19.894 9.52792L17.4191 12.0028L23.076 17.6597L21.6617 19.0739L16.0049 13.417L13.6007 15.8212L13.8836 16.9525L12.4693 18.3668L4.69117 10.5886L6.10539 9.17437L7.23676 9.45721L13.53 3.16396L13.1765 2.1033L14.5907 0.689087ZM15.2978 4.22462L8.22671 11.2957L11.7622 14.8312L18.8333 7.76015L15.2978 4.22462Z"
      },child:[]
    }]
  })(n)
}
function tv(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M22 17H20V10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10V17H2V19H22V17ZM18 10V17H6V10C6 6.68629 8.68629 4 12 4C15.3137 4 18 6.68629 18 10ZM15 23V21H9V23H15ZM9 9H12.5858L9 12.5858V15H15V13H11.4142L15 9.41421V7H9V9Z"
      },child:[]
    }]
  })(n)
}
function ev(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M2 18H12V20H2V18ZM2 11H22V13H2V11ZM2 4H22V6H2V4ZM18 18V15H20V18H23V20H20V23H18V20H15V18H18Z"
      },child:[]
    }]
  })(n)
}
function nv(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M17 14H12.6586C11.8349 16.3304 9.61244 18 7 18C3.68629 18 1 15.3137 1 12C1 8.68629 3.68629 6 7 6C9.61244 6 11.8349 7.66962 12.6586 10H23V14H21V18H17V14ZM7 14C8.10457 14 9 13.1046 9 12C9 10.8954 8.10457 10 7 10C5.89543 10 5 10.8954 5 12C5 13.1046 5.89543 14 7 14Z"
      },child:[]
    }]
  })(n)
}
function rv(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"
      },child:[]
    }]
  })(n)
}
function iv(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12H4C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C9.53614 4 7.33243 5.11383 5.86492 6.86543L8 9H2V3L4.44656 5.44648C6.28002 3.33509 8.9841 2 12 2ZM13 7L12.9998 11.585L16.2426 14.8284L14.8284 16.2426L10.9998 12.413L11 7H13Z"
      },child:[]
    }]
  })(n)
}
function av(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"
      },child:[]
    }]
  })(n)
}
function ov(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M3.78307 2.82598L12 1L20.2169 2.82598C20.6745 2.92766 21 3.33347 21 3.80217V13.7889C21 15.795 19.9974 17.6684 18.3282 18.7812L12 23L5.6718 18.7812C4.00261 17.6684 3 15.795 3 13.7889V3.80217C3 3.33347 3.32553 2.92766 3.78307 2.82598ZM12 11C13.3807 11 14.5 9.88071 14.5 8.5C14.5 7.11929 13.3807 6 12 6C10.6193 6 9.5 7.11929 9.5 8.5C9.5 9.88071 10.6193 11 12 11ZM7.52746 16H16.4725C16.2238 13.75 14.3163 12 12 12C9.68372 12 7.77619 13.75 7.52746 16Z"
      },child:[]
    }]
  })(n)
}
function sv(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M3.78307 2.82598L12 1L20.2169 2.82598C20.6745 2.92766 21 3.33347 21 3.80217V13.7889C21 15.795 19.9974 17.6684 18.3282 18.7812L12 23L5.6718 18.7812C4.00261 17.6684 3 15.795 3 13.7889V3.80217C3 3.33347 3.32553 2.92766 3.78307 2.82598ZM5 4.60434V13.7889C5 15.1263 5.6684 16.3752 6.7812 17.1171L12 20.5963L17.2188 17.1171C18.3316 16.3752 19 15.1263 19 13.7889V4.60434L12 3.04879L5 4.60434ZM12 11C10.6193 11 9.5 9.88071 9.5 8.5C9.5 7.11929 10.6193 6 12 6C13.3807 6 14.5 7.11929 14.5 8.5C14.5 9.88071 13.3807 11 12 11ZM7.52746 16C7.77619 13.75 9.68372 12 12 12C14.3163 12 16.2238 13.75 16.4725 16H7.52746Z"
      },child:[]
    }]
  })(n)
}
function lv(n){
  return Y({
    attr:{
      viewBox:"0 0 24 24",fill:"currentColor"
    },child:[{
      tag:"path",attr:{
        d:"M11.9996 0.5L16.2256 6.68342L23.4123 8.7918L18.8374 14.7217L19.053 22.2082L11.9996 19.6897L4.94617 22.2082L5.16179 14.7217L0.586914 8.7918L7.7736 6.68342L11.9996 0.5ZM9.99959 12H7.99959C7.99959 14.2091 9.79045 16 11.9996 16C14.1418 16 15.8907 14.316 15.9947 12.1996L15.9996 12H13.9996C13.9996 13.1046 13.1042 14 11.9996 14C10.9452 14 10.0814 13.1841 10.0051 12.1493L9.99959 12Z"
      },child:[]
    }]
  })(n)
}
function uv(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"M144 464a16 16 0 0 1-16-16v-64h-24a72.08 72.08 0 0 1-72-72V120a72.08 72.08 0 0 1 72-72h304a72.08 72.08 0 0 1 72 72v192a72.08 72.08 0 0 1-72 72H245.74l-91.49 76.29A16.05 16.05 0 0 1 144 464z"
      },child:[]
    }]
  })(n)
}
function cv(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"M464 128 240 384l-96-96m0 96-96-96m320-160L232 284"
      },child:[]
    }]
  })(n)
}
function dv(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"m289.94 256 95-95A24 24 0 0 0 351 127l-95 95-95-95a24 24 0 0 0-34 34l95 95-95 95a24 24 0 1 0 34 34l95-95 95 95a24 24 0 0 0 34-34z"
      },child:[]
    }]
  })(n)
}
function hv(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        d:"m478.33 433.6-90-218a22 22 0 0 0-40.67 0l-90 218a22 22 0 1 0 40.67 16.79L316.66 406h102.67l18.33 44.39A22 22 0 0 0 458 464a22 22 0 0 0 20.32-30.4zM334.83 362 368 281.65 401.17 362zm-66.99-19.08a22 22 0 0 0-4.89-30.7c-.2-.15-15-11.13-36.49-34.73 39.65-53.68 62.11-114.75 71.27-143.49H330a22 22 0 0 0 0-44H214V70a22 22 0 0 0-44 0v20H54a22 22 0 0 0 0 44h197.25c-9.52 26.95-27.05 69.5-53.79 108.36-31.41-41.68-43.08-68.65-43.17-68.87a22 22 0 0 0-40.58 17c.58 1.38 14.55 34.23 52.86 83.93.92 1.19 1.83 2.35 2.74 3.51-39.24 44.35-77.74 71.86-93.85 80.74a22 22 0 1 0 21.07 38.63c2.16-1.18 48.6-26.89 101.63-85.59 22.52 24.08 38 35.44 38.93 36.1a22 22 0 0 0 30.75-4.9z"
      },child:[]
    }]
  })(n)
}
function fv(n){
  return Y({
    attr:{
      viewBox:"0 0 512 512"
    },child:[{
      tag:"path",attr:{
        fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"M112.91 128A191.85 191.85 0 0 0 64 254c-1.18 106.35 85.65 193.8 192 194 106.2.2 192-85.83 192-192 0-104.54-83.55-189.61-187.5-192a4.36 4.36 0 0 0-4.5 4.37V152"
      },child:[]
    },{
      tag:"path",attr:{
        d:"m233.38 278.63-79-113a8.13 8.13 0 0 1 11.32-11.32l113 79a32.5 32.5 0 0 1-37.25 53.26 33.21 33.21 0 0 1-8.07-7.94z"
      },child:[]
    }]
  })(n)
}
export{
  gg as $,
  cv as A,
  zg as B,
  Zg as C,
  Xg as D,
  Pg as E,
  Vg as F,
  wp as G,
  dg as H,
  uv as I,
  yg as J,
  fg as K,
  Mg as L,
  lg as M,
  pg as N,
  cg as O,
  mg as P,
  vg as Q,
  Yg as R,
  bg as S,
  Lg as T,
  Eg as U,
  ov as V,
  sv as W,
  xg as X,
  Cg as Y,
  nv as Z,
  Y as _,
  _g as a,
  av as a0,
  hv as a1,
  Jg as a2,
  Sg as a3,
  wg as a4,
  fv as a5,
  ev as a6,
  Hg as a7,
  lv as a8,
  Ag as a9,
  Ef as aa,
  gl as ab,
  Ep as ac,
  Pf as ad,
  qg as ae,
  tv as af,
  Dg as ag,
  Rg as ah,
  Og as b,
  Bg as c,
  Kg as d,
  $g as e,
  Fg as f,
  Gg as g,
  iv as h,
  sg as i,
  Ut as j,
  u2 as k,
  Tp as l,
  Qg as m,
  dv as n,
  kg as o,
  Ig as p,
  Ug as q,
  rv as r,
  mm as s,
  Tg as t,
  Pp as u,
  Ng as v,
  jg as w,
  Wg as x,
  ug as y,
  hg as z
};
