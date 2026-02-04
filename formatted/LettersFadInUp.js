import{
  j as P,
  m as F
}
from"./index.js";
import{
  r as u,
  R as q
}
from"./GeneralFunctions.js";
(function(){
  const r=document.createElement("link").relList;if(!(r&&r.supports&&r.supports("modulepreload"))){
    for(const t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{
      for(const o of t)if(o.type==="childList")for(const e of o.addedNodes)e.tagName==="LINK"&&e.rel==="modulepreload"&&n(e)
    }).observe(document,{
      childList:!0,subtree:!0
    })
  }
  function n(t){
    if(t.ep)return;t.ep=!0;const o=(function(e){
      const s={
        
      };return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s
    })(t);fetch(t.href,o)
  }
})();
var x=function(){
  return x=Object.assign||function(r){
    for(var n,t=1,o=arguments.length;t<o;t++)for(var e in n=arguments[t])Object.prototype.hasOwnProperty.call(n,e)&&(r[e]=n[e]);
    return r
  },
  x.apply(this,arguments)
};
var D=function(r,n){
  n===void 0&&(n=1),
  r[0]==="#"&&(r=r.slice(1));
  var t=parseInt(r,16),
  o=t>>8&255,
  e=255&t;
  return"rgba(".concat(t>>16&255,", ").concat(o,", ").concat(e,", ").concat(n,")")
},
G=u.memo(function(r){
  var n=r.amplitude,t=n===void 0?20:n,o=r.colors,e=o===void 0?["#436EDB"]:o,s=(function(i,c){
    var d={
      
    };for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&c.indexOf(a)<0&&(d[a]=i[a]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function"){
      var l=0;for(a=Object.getOwnPropertySymbols(i);l<a.length;l++)c.indexOf(a[l])<0&&Object.prototype.propertyIsEnumerable.call(i,a[l])&&(d[a[l]]=i[a[l]])
    }
    return d
  })(r,["amplitude","colors"]),f=u.useRef(t),g=u.useRef(null),v=u.useRef(t);u.useEffect(function(){
    v.current=t
  },[t]);var w=u.useCallback(function(i,c,d,a,l){
    l===void 0&&(l=0),i.strokeStyle=a,i.beginPath();for(var p=0;p<i.canvas.width;p++){
      var b=Math.sin(Math.PI*(p/i.canvas.width)),y=Math.pow(b,6),O=c*Math.sin(d*p+l)*y;i.lineTo(p,i.canvas.height/2+O)
    }
    i.stroke()
  },[]);return u.useEffect(function(){
    var i,c=g.current,d=c.getContext("2d"),a=c.parentElement;a&&(c.width=a.clientWidth);var l=function(){
      var p,b=.0015*Date.now();f.current=(p=f.current)+.1*(v.current-p);var y=f.current*(1+.05*Math.sin(b));d.clearRect(0,0,c.width,c.height);for(var O=function(h){
        var k=d.createLinearGradient(0,0,c.width,c.height),M=e.length>1?1/(e.length-1):0;e.forEach(function(m,j){
          k.addColorStop(M*j,D(m,h.alpha))
        }),w(d,h.amplitude,h.frequency,k,Date.now()*h.speed);for(var N=function(m){
          var j=h.amplitude-.1*m,R=h.frequency+25e-5*m,T=.6*h.alpha-.01*m,C=d.createLinearGradient(0,0,c.width,c.height),I=e.length>1?1/(e.length-1):0;e.forEach(function(A,B){
            C.addColorStop(I*B,D(A,T))
          }),w(d,j,R,C,Date.now()*h.speed+.015*m)
        },S=0;S<30;S++)N(S)
      },E=0,L=[{
        amplitude:y,frequency:.02,alpha:.6,speed:.001
      },{
        amplitude:.6*y,frequency:.03,alpha:.4,speed:.004
      },{
        amplitude:.3*y,frequency:.04,alpha:.2,speed:.007
      }];E<L.length;E++)O(L[E]);i=requestAnimationFrame(l)
    };return l(),function(){
      cancelAnimationFrame(i)
    }
  },[e,w]),q.createElement("canvas",x({
    ref:g,width:"100%",height:"auto"
  },s))
});
const W=({
  startDelay:r=1e3,direction:n="left"
})=>{
  const[t,o]=u.useState(0),
  [e,s]=u.useState("0%");
  return u.useEffect(()=>{
    const f="100%",g=setTimeout(()=>{
      s(f)
    },0),v=setTimeout(()=>{
      o(40)
    },r+0);return()=>{
      clearTimeout(g),clearTimeout(v)
    }
  },[r,n]),
  P.jsx(G,{
    amplitude:t,colors:["#3e7dff","#0543ec","#914dea","#e7252d","#f7c42d"],style:{
      width:e,transition:"width 1000ms ease",left:n==="left"?"0":"auto",right:n==="right"?"0":"auto"
    }
  })
},
z=({
  children:r,delay:n=.05,startDelay:t=0
})=>{
  const o=e=>typeof e=="string"||typeof e=="number"?e.toString().split("").map((s,f)=>P.jsx(F.span,{
    initial:{
      opacity:0,y:10
    },animate:{
      opacity:1,y:0
    },transition:{
      delay:t+f*n
    },className:"inline-block",children:s
  },f)):u.isValidElement(e)?u.cloneElement(e,{
    children:q.Children.map(e.props.children,o)
  }):null;
  return P.jsxs("div",{
    className:"letters-wrapper",children:[q.Children.map(r,o)," "]
  })
};
export{
  W as B,
  z as L
};
