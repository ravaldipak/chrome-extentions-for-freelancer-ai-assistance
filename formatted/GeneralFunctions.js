function bp(t,e){
  for(var n=0;n<e.length;n++){
    const r=e[n];
    if(typeof r!="string"&&!Array.isArray(r)){
      for(const s in r)if(s!=="default"&&!(s in t)){
        const a=Object.getOwnPropertyDescriptor(r,s);
        a&&Object.defineProperty(t,s,a.get?a:{
          enumerable:!0,get:()=>r[s]
        })
      }
    }
  }
  return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{
    value:"Module"
  }))
}
var li=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{
  
};
function ro(t){
  return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t
}
function wp(t){
  if(Object.prototype.hasOwnProperty.call(t,"__esModule"))return t;
  var e=t.default;
  if(typeof e=="function"){
    var n=function r(){
      return this instanceof r?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)
    };
    n.prototype=e.prototype
  }
  else n={
    
  };
  return Object.defineProperty(n,"__esModule",{
    value:!0
  }),
  Object.keys(t).forEach(function(r){
    var s=Object.getOwnPropertyDescriptor(t,r);Object.defineProperty(n,r,s.get?s:{
      enumerable:!0,get:function(){
        return t[r]
      }
    })
  }),
  n
}
var ui,
di,
pi={
  exports:{
    
  }
},
ce={
  
};
function vp(){
  if(ui)return ce;
  ui=1;
  var t=Symbol.for("react.element"),
  e=Symbol.for("react.portal"),
  n=Symbol.for("react.fragment"),
  r=Symbol.for("react.strict_mode"),
  s=Symbol.for("react.profiler"),
  a=Symbol.for("react.provider"),
  o=Symbol.for("react.context"),
  i=Symbol.for("react.forward_ref"),
  c=Symbol.for("react.suspense"),
  l=Symbol.for("react.memo"),
  d=Symbol.for("react.lazy"),
  p=Symbol.iterator,
  u={
    isMounted:function(){
      return!1
    },
    enqueueForceUpdate:function(){
      
    },
    enqueueReplaceState:function(){
      
    },
    enqueueSetState:function(){
      
    }
  },
  f=Object.assign,
  y={
    
  };
  function m(b,T,se){
    this.props=b,
    this.context=T,
    this.refs=y,
    this.updater=se||u
  }
  function _(){
    
  }
  function g(b,T,se){
    this.props=b,
    this.context=T,
    this.refs=y,
    this.updater=se||u
  }
  m.prototype.isReactComponent={
    
  },
  m.prototype.setState=function(b,T){
    if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this,b,T,"setState")
  },
  m.prototype.forceUpdate=function(b){
    this.updater.enqueueForceUpdate(this,b,"forceUpdate")
  },
  _.prototype=m.prototype;
  var w=g.prototype=new _;
  w.constructor=g,
  f(w,m.prototype),
  w.isPureReactComponent=!0;
  var A=Array.isArray,
  $=Object.prototype.hasOwnProperty,
  k={
    current:null
  },
  C={
    key:!0,
    ref:!0,
    __self:!0,
    __source:!0
  };
  function R(b,T,se){
    var Y,
    M={
      
    },
    ee=null,
    K=null;
    if(T!=null)for(Y in T.ref!==void 0&&(K=T.ref),T.key!==void 0&&(ee=""+T.key),T)$.call(T,Y)&&!C.hasOwnProperty(Y)&&(M[Y]=T[Y]);
    var me=arguments.length-2;
    if(me===1)M.children=se;
    else if(1<me){
      for(var W=Array(me),le=0;le<me;le++)W[le]=arguments[le+2];
      M.children=W
    }
    if(b&&b.defaultProps)for(Y in me=b.defaultProps)M[Y]===void 0&&(M[Y]=me[Y]);
    return{
      $$typeof:t,
      type:b,
      key:ee,
      ref:K,
      props:M,
      _owner:k.current
    }
  }
  function B(b){
    return typeof b=="object"&&b!==null&&b.$$typeof===t
  }
  var z=/\/+/g;
  function L(b,T){
    return typeof b=="object"&&b!==null&&b.key!=null?(function(se){
      var Y={
        "=":"=0",":":"=2"
      };return"$"+se.replace(/[=:]/g,function(M){
        return Y[M]
      })
    })(""+b.key):T.toString(36)
  }
  function S(b,T,se,Y,M){
    var ee=typeof b;
    ee!=="undefined"&&ee!=="boolean"||(b=null);
    var K=!1;
    if(b===null)K=!0;
    else switch(ee){
      case"string":case"number":K=!0;
      break;
      case"object":switch(b.$$typeof){
        case t:case e:K=!0
      }
    }
    if(K)return M=M(K=b),
    b=Y===""?"."+L(K,0):Y,
    A(M)?(se="",b!=null&&(se=b.replace(z,"$&/")+"/"),S(M,T,se,"",function(le){
      return le
    })):M!=null&&(B(M)&&(M=(function(le,ae){
      return{
        $$typeof:t,type:le.type,key:ae,ref:le.ref,props:le.props,_owner:le._owner
      }
    })(M,se+(!M.key||K&&K.key===M.key?"":(""+M.key).replace(z,"$&/")+"/")+b)),T.push(M)),
    1;
    if(K=0,Y=Y===""?".":Y+":",A(b))for(var me=0;me<b.length;me++){
      var W=Y+L(ee=b[me],me);
      K+=S(ee,T,se,W,M)
    }
    else if(W=(function(le){
      return le===null||typeof le!="object"?null:typeof(le=p&&le[p]||le["@@iterator"])=="function"?le:null
    })(b),typeof W=="function")for(b=W.call(b),me=0;!(ee=b.next()).done;)K+=S(ee=ee.value,T,se,W=Y+L(ee,me++),M);
    else if(ee==="object")throw T=String(b),
    Error("Objects are not valid as a React child (found: "+(T==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":T)+"). If you meant to render a collection of children, use an array instead.");
    return K
  }
  function D(b,T,se){
    if(b==null)return b;
    var Y=[],
    M=0;
    return S(b,Y,"","",function(ee){
      return T.call(se,ee,M++)
    }),
    Y
  }
  function re(b){
    if(b._status===-1){
      var T=b._result;
      (T=T()).then(function(se){
        b._status!==0&&b._status!==-1||(b._status=1,b._result=se)
      },function(se){
        b._status!==0&&b._status!==-1||(b._status=2,b._result=se)
      }),
      b._status===-1&&(b._status=0,b._result=T)
    }
    if(b._status===1)return b._result.default;
    throw b._result
  }
  var H={
    current:null
  },
  Ee={
    transition:null
  },
  ge={
    ReactCurrentDispatcher:H,
    ReactCurrentBatchConfig:Ee,
    ReactCurrentOwner:k
  };
  function Q(){
    throw Error("act(...) is not supported in production builds of React.")
  }
  return ce.Children={
    map:D,
    forEach:function(b,T,se){
      D(b,function(){
        T.apply(this,arguments)
      },se)
    },
    count:function(b){
      var T=0;
      return D(b,function(){
        T++
      }),
      T
    },
    toArray:function(b){
      return D(b,function(T){
        return T
      })||[]
    },
    only:function(b){
      if(!B(b))throw Error("React.Children.only expected to receive a single React element child.");
      return b
    }
  },
  ce.Component=m,
  ce.Fragment=n,
  ce.Profiler=s,
  ce.PureComponent=g,
  ce.StrictMode=r,
  ce.Suspense=c,
  ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ge,
  ce.act=Q,
  ce.cloneElement=function(b,T,se){
    if(b==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+b+".");
    var Y=f({
      
    },b.props),
    M=b.key,
    ee=b.ref,
    K=b._owner;
    if(T!=null){
      if(T.ref!==void 0&&(ee=T.ref,K=k.current),T.key!==void 0&&(M=""+T.key),b.type&&b.type.defaultProps)var me=b.type.defaultProps;
      for(W in T)$.call(T,W)&&!C.hasOwnProperty(W)&&(Y[W]=T[W]===void 0&&me!==void 0?me[W]:T[W])
    }
    var W=arguments.length-2;
    if(W===1)Y.children=se;
    else if(1<W){
      me=Array(W);
      for(var le=0;le<W;le++)me[le]=arguments[le+2];
      Y.children=me
    }
    return{
      $$typeof:t,
      type:b.type,
      key:M,
      ref:ee,
      props:Y,
      _owner:K
    }
  },
  ce.createContext=function(b){
    return(b={
      $$typeof:o,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null
    }).Provider={
      $$typeof:a,
      _context:b
    },
    b.Consumer=b
  },
  ce.createElement=R,
  ce.createFactory=function(b){
    var T=R.bind(null,b);
    return T.type=b,
    T
  },
  ce.createRef=function(){
    return{
      current:null
    }
  },
  ce.forwardRef=function(b){
    return{
      $$typeof:i,
      render:b
    }
  },
  ce.isValidElement=B,
  ce.lazy=function(b){
    return{
      $$typeof:d,
      _payload:{
        _status:-1,
        _result:b
      },
      _init:re
    }
  },
  ce.memo=function(b,T){
    return{
      $$typeof:l,
      type:b,
      compare:T===void 0?null:T
    }
  },
  ce.startTransition=function(b){
    var T=Ee.transition;
    Ee.transition={
      
    };
    try{
      b()
    }
    finally{
      Ee.transition=T
    }
  },
  ce.unstable_act=Q,
  ce.useCallback=function(b,T){
    return H.current.useCallback(b,T)
  },
  ce.useContext=function(b){
    return H.current.useContext(b)
  },
  ce.useDebugValue=function(){
    
  },
  ce.useDeferredValue=function(b){
    return H.current.useDeferredValue(b)
  },
  ce.useEffect=function(b,T){
    return H.current.useEffect(b,T)
  },
  ce.useId=function(){
    return H.current.useId()
  },
  ce.useImperativeHandle=function(b,T,se){
    return H.current.useImperativeHandle(b,T,se)
  },
  ce.useInsertionEffect=function(b,T){
    return H.current.useInsertionEffect(b,T)
  },
  ce.useLayoutEffect=function(b,T){
    return H.current.useLayoutEffect(b,T)
  },
  ce.useMemo=function(b,T){
    return H.current.useMemo(b,T)
  },
  ce.useReducer=function(b,T,se){
    return H.current.useReducer(b,T,se)
  },
  ce.useRef=function(b){
    return H.current.useRef(b)
  },
  ce.useState=function(b){
    return H.current.useState(b)
  },
  ce.useSyncExternalStore=function(b,T,se){
    return H.current.useSyncExternalStore(b,T,se)
  },
  ce.useTransition=function(){
    return H.current.useTransition()
  },
  ce.version="18.3.1",
  ce
}
function so(){
  return di||(di=1,pi.exports=vp()),
  pi.exports
}
var Pu=so();
const Iu=ro(Pu),
gy=bp({
  __proto__:null,default:Iu
},[Pu]);
var ye,
fi;
(function(t){
  t.assertEqual=e=>{
    
  },t.assertIs=function(e){
    
  },t.assertNever=function(e){
    throw new Error
  },t.arrayToEnum=e=>{
    const n={
      
    };for(const r of e)n[r]=r;return n
  },t.getValidEnumValues=e=>{
    const n=t.objectKeys(e).filter(s=>typeof e[e[s]]!="number"),r={
      
    };for(const s of n)r[s]=e[s];return t.objectValues(r)
  },t.objectValues=e=>t.objectKeys(e).map(function(n){
    return e[n]
  }),t.objectKeys=typeof Object.keys=="function"?e=>Object.keys(e):e=>{
    const n=[];for(const r in e)Object.prototype.hasOwnProperty.call(e,r)&&n.push(r);return n
  },t.find=(e,n)=>{
    for(const r of e)if(n(r))return r
  },t.isInteger=typeof Number.isInteger=="function"?e=>Number.isInteger(e):e=>typeof e=="number"&&Number.isFinite(e)&&Math.floor(e)===e,t.joinValues=function(e,n=" | "){
    return e.map(r=>typeof r=="string"?`'${r
    }'`:r).join(n)
  },t.jsonStringifyReplacer=(e,n)=>typeof n=="bigint"?n.toString():n
})(ye||(ye={
  
})),
(function(t){
  t.mergeShapes=(e,n)=>({
    ...e,...n
  })
})(fi||(fi={
  
}));
const j=ye.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),
nn=t=>{
  switch(typeof t){
    case"undefined":return j.undefined;
    case"string":return j.string;
    case"number":return Number.isNaN(t)?j.nan:j.number;
    case"boolean":return j.boolean;
    case"function":return j.function;
    case"bigint":return j.bigint;
    case"symbol":return j.symbol;
    case"object":return Array.isArray(t)?j.array:t===null?j.null:t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?j.promise:typeof Map<"u"&&t instanceof Map?j.map:typeof Set<"u"&&t instanceof Set?j.set:typeof Date<"u"&&t instanceof Date?j.date:j.object;
    default:return j.unknown
  }
},
O=ye.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]),
_y=t=>JSON.stringify(t,null,2).replace(/"([^"]+)":/g,"$1:");
class yt extends Error{
  get errors(){
    return this.issues
  }
  constructor(e){
    super(),
    this.issues=[],
    this.addIssue=r=>{
      this.issues=[...this.issues,r]
    },
    this.addIssues=(r=[])=>{
      this.issues=[...this.issues,...r]
    };
    const n=new.target.prototype;
    Object.setPrototypeOf?Object.setPrototypeOf(this,n):this.__proto__=n,
    this.name="ZodError",
    this.issues=e
  }
  format(e){
    const n=e||function(a){
      return a.message
    },
    r={
      _errors:[]
    },
    s=a=>{
      for(const o of a.issues)if(o.code==="invalid_union")o.unionErrors.map(s);
      else if(o.code==="invalid_return_type")s(o.returnTypeError);
      else if(o.code==="invalid_arguments")s(o.argumentsError);
      else if(o.path.length===0)r._errors.push(n(o));
      else{
        let i=r,
        c=0;
        for(;c<o.path.length;){
          const l=o.path[c];
          c===o.path.length-1?(i[l]=i[l]||{
            _errors:[]
          },i[l]._errors.push(n(o))):i[l]=i[l]||{
            _errors:[]
          },
          i=i[l],
          c++
        }
      }
    };
    return s(this),
    r
  }
  static assert(e){
    if(!(e instanceof yt))throw new Error(`Not a ZodError: ${e
    }`)
  }
  toString(){
    return this.message
  }
  get message(){
    return JSON.stringify(this.issues,ye.jsonStringifyReplacer,2)
  }
  get isEmpty(){
    return this.issues.length===0
  }
  flatten(e=n=>n.message){
    const n={
      
    },
    r=[];
    for(const s of this.issues)if(s.path.length>0){
      const a=s.path[0];
      n[a]=n[a]||[],
      n[a].push(e(s))
    }
    else r.push(e(s));
    return{
      formErrors:r,
      fieldErrors:n
    }
  }
  get formErrors(){
    return this.flatten()
  }
}
yt.create=t=>new yt(t);
const Cr=(t,e)=>{
  let n;
  switch(t.code){
    case O.invalid_type:n=t.received===j.undefined?"Required":`Expected ${t.expected
    }, received ${t.received
    }`;
    break;
    case O.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(t.expected,ye.jsonStringifyReplacer)
    }`;
    break;
    case O.unrecognized_keys:n=`Unrecognized key(s) in object: ${ye.joinValues(t.keys,", ")
    }`;
    break;
    case O.invalid_union:n="Invalid input";
    break;
    case O.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${ye.joinValues(t.options)
    }`;
    break;
    case O.invalid_enum_value:n=`Invalid enum value. Expected ${ye.joinValues(t.options)
    }, received '${t.received
    }'`;
    break;
    case O.invalid_arguments:n="Invalid function arguments";
    break;
    case O.invalid_return_type:n="Invalid function return type";
    break;
    case O.invalid_date:n="Invalid date";
    break;
    case O.invalid_string:typeof t.validation=="object"?"includes"in t.validation?(n=`Invalid input: must include "${t.validation.includes
    }"`,typeof t.validation.position=="number"&&(n=`${n
    } at one or more positions greater than or equal to ${t.validation.position
    }`)):"startsWith"in t.validation?n=`Invalid input: must start with "${t.validation.startsWith
    }"`:"endsWith"in t.validation?n=`Invalid input: must end with "${t.validation.endsWith
    }"`:ye.assertNever(t.validation):n=t.validation!=="regex"?`Invalid ${t.validation
    }`:"Invalid";
    break;
    case O.too_small:n=t.type==="array"?`Array must contain ${t.exact?"exactly":t.inclusive?"at least":"more than"
    } ${t.minimum
    } element(s)`:t.type==="string"?`String must contain ${t.exact?"exactly":t.inclusive?"at least":"over"
    } ${t.minimum
    } character(s)`:t.type==="number"||t.type==="bigint"?`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "
    }${t.minimum
    }`:t.type==="date"?`Date must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "
    }${new Date(Number(t.minimum))
    }`:"Invalid input";
    break;
    case O.too_big:n=t.type==="array"?`Array must contain ${t.exact?"exactly":t.inclusive?"at most":"less than"
    } ${t.maximum
    } element(s)`:t.type==="string"?`String must contain ${t.exact?"exactly":t.inclusive?"at most":"under"
    } ${t.maximum
    } character(s)`:t.type==="number"?`Number must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"
    } ${t.maximum
    }`:t.type==="bigint"?`BigInt must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"
    } ${t.maximum
    }`:t.type==="date"?`Date must be ${t.exact?"exactly":t.inclusive?"smaller than or equal to":"smaller than"
    } ${new Date(Number(t.maximum))
    }`:"Invalid input";
    break;
    case O.custom:n="Invalid input";
    break;
    case O.invalid_intersection_types:n="Intersection results could not be merged";
    break;
    case O.not_multiple_of:n=`Number must be a multiple of ${t.multipleOf
    }`;
    break;
    case O.not_finite:n="Number must be finite";
    break;
    default:n=e.defaultError,
    ye.assertNever(t)
  }
  return{
    message:n
  }
};
let Nu=Cr;
function by(t){
  Nu=t
}
function Pa(){
  return Nu
}
const Ia=t=>{
  const{
    data:e,
    path:n,
    errorMaps:r,
    issueData:s
  }
  =t,
  a=[...n,...s.path||[]],
  o={
    ...s,
    path:a
  };
  if(s.message!==void 0)return{
    ...s,
    path:a,
    message:s.message
  };
  let i="";
  const c=r.filter(l=>!!l).slice().reverse();
  for(const l of c)i=l(o,{
    data:e,defaultError:i
  }).message;
  return{
    ...s,
    path:a,
    message:i
  }
},
wy=[];
function I(t,e){
  const n=Pa(),
  r=Ia({
    issueData:e,data:t.data,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,n,n===Cr?void 0:Cr].filter(s=>!!s)
  });
  t.common.issues.push(r)
}
class Je{
  constructor(){
    this.value="valid"
  }
  dirty(){
    this.value==="valid"&&(this.value="dirty")
  }
  abort(){
    this.value!=="aborted"&&(this.value="aborted")
  }
  static mergeArray(e,n){
    const r=[];
    for(const s of n){
      if(s.status==="aborted")return Z;
      s.status==="dirty"&&e.dirty(),
      r.push(s.value)
    }
    return{
      status:e.value,
      value:r
    }
  }
  static async mergeObjectAsync(e,n){
    const r=[];
    for(const s of n){
      const a=await s.key,
      o=await s.value;
      r.push({
        key:a,value:o
      })
    }
    return Je.mergeObjectSync(e,r)
  }
  static mergeObjectSync(e,n){
    const r={
      
    };
    for(const s of n){
      const{
        key:a,
        value:o
      }
      =s;
      if(a.status==="aborted"||o.status==="aborted")return Z;
      a.status==="dirty"&&e.dirty(),
      o.status==="dirty"&&e.dirty(),
      a.value==="__proto__"||o.value===void 0&&!s.alwaysSet||(r[a.value]=o.value)
    }
    return{
      status:e.value,
      value:r
    }
  }
}
const Z=Object.freeze({
  status:"aborted"
}),
Na=t=>({
  status:"dirty",value:t
}),
st=t=>({
  status:"valid",value:t
}),
hi=t=>t.status==="aborted",
mi=t=>t.status==="dirty",
Zn=t=>t.status==="valid",
us=t=>typeof Promise<"u"&&t instanceof Promise;
var U;
(function(t){
  t.errToObj=e=>typeof e=="string"?{
    message:e
  }
  :e||{
    
  },t.toString=e=>typeof e=="string"?e:e?.message
})(U||(U={
  
}));
class $t{
  constructor(e,n,r,s){
    this._cachedPath=[],
    this.parent=e,
    this.data=n,
    this._path=r,
    this._key=s
  }
  get path(){
    return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),
    this._cachedPath
  }
}
const yi=(t,e)=>{
  if(Zn(e))return{
    success:!0,
    data:e.value
  };
  if(!t.common.issues.length)throw new Error("Validation failed but no issues detected.");
  return{
    success:!1,
    get error(){
      if(this._error)return this._error;
      const n=new yt(t.common.issues);
      return this._error=n,
      this._error
    }
  }
};
function ne(t){
  if(!t)return{
    
  };
  const{
    errorMap:e,
    invalid_type_error:n,
    required_error:r,
    description:s
  }
  =t;
  if(e&&(n||r))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e?{
    errorMap:e,
    description:s
  }
  :{
    errorMap:(a,o)=>{
      const{
        message:i
      }
      =t;
      return a.code==="invalid_enum_value"?{
        message:i??o.defaultError
      }
      :o.data===void 0?{
        message:i??r??o.defaultError
      }
      :a.code!=="invalid_type"?{
        message:o.defaultError
      }
      :{
        message:i??n??o.defaultError
      }
    },
    description:s
  }
}
class de{
  get description(){
    return this._def.description
  }
  _getType(e){
    return nn(e.data)
  }
  _getOrReturnCtx(e,n){
    return n||{
      common:e.parent.common,
      data:e.data,
      parsedType:nn(e.data),
      schemaErrorMap:this._def.errorMap,
      path:e.path,
      parent:e.parent
    }
  }
  _processInputParams(e){
    return{
      status:new Je,
      ctx:{
        common:e.parent.common,
        data:e.data,
        parsedType:nn(e.data),
        schemaErrorMap:this._def.errorMap,
        path:e.path,
        parent:e.parent
      }
    }
  }
  _parseSync(e){
    const n=this._parse(e);
    if(us(n))throw new Error("Synchronous parse encountered promise.");
    return n
  }
  _parseAsync(e){
    const n=this._parse(e);
    return Promise.resolve(n)
  }
  parse(e,n){
    const r=this.safeParse(e,n);
    if(r.success)return r.data;
    throw r.error
  }
  safeParse(e,n){
    const r={
      common:{
        issues:[],
        async:n?.async??!1,
        contextualErrorMap:n?.errorMap
      },
      path:n?.path||[],
      schemaErrorMap:this._def.errorMap,
      parent:null,
      data:e,
      parsedType:nn(e)
    },
    s=this._parseSync({
      data:e,path:r.path,parent:r
    });
    return yi(r,s)
  }
  "~validate"(e){
    const n={
      common:{
        issues:[],
        async:!!this["~standard"].async
      },
      path:[],
      schemaErrorMap:this._def.errorMap,
      parent:null,
      data:e,
      parsedType:nn(e)
    };
    if(!this["~standard"].async)try{
      const r=this._parseSync({
        data:e,path:[],parent:n
      });
      return Zn(r)?{
        value:r.value
      }
      :{
        issues:n.common.issues
      }
    }
    catch(r){
      r?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),
      n.common={
        issues:[],
        async:!0
      }
    }
    return this._parseAsync({
      data:e,path:[],parent:n
    }).then(r=>Zn(r)?{
      value:r.value
    }
    :{
      issues:n.common.issues
    })
  }
  async parseAsync(e,n){
    const r=await this.safeParseAsync(e,n);
    if(r.success)return r.data;
    throw r.error
  }
  async safeParseAsync(e,n){
    const r={
      common:{
        issues:[],
        contextualErrorMap:n?.errorMap,
        async:!0
      },
      path:n?.path||[],
      schemaErrorMap:this._def.errorMap,
      parent:null,
      data:e,
      parsedType:nn(e)
    },
    s=this._parse({
      data:e,path:r.path,parent:r
    }),
    a=await(us(s)?s:Promise.resolve(s));
    return yi(r,a)
  }
  refine(e,n){
    const r=s=>typeof n=="string"||n===void 0?{
      message:n
    }
    :typeof n=="function"?n(s):n;
    return this._refinement((s,a)=>{
      const o=e(s),i=()=>a.addIssue({
        code:O.custom,...r(s)
      });return typeof Promise<"u"&&o instanceof Promise?o.then(c=>!!c||(i(),!1)):!!o||(i(),!1)
    })
  }
  refinement(e,n){
    return this._refinement((r,s)=>!!e(r)||(s.addIssue(typeof n=="function"?n(r,s):n),!1))
  }
  _refinement(e){
    return new Ht({
      schema:this,typeName:V.ZodEffects,effect:{
        type:"refinement",refinement:e
      }
    })
  }
  superRefine(e){
    return this._refinement(e)
  }
  constructor(e){
    this.spa=this.safeParseAsync,
    this._def=e,
    this.parse=this.parse.bind(this),
    this.safeParse=this.safeParse.bind(this),
    this.parseAsync=this.parseAsync.bind(this),
    this.safeParseAsync=this.safeParseAsync.bind(this),
    this.spa=this.spa.bind(this),
    this.refine=this.refine.bind(this),
    this.refinement=this.refinement.bind(this),
    this.superRefine=this.superRefine.bind(this),
    this.optional=this.optional.bind(this),
    this.nullable=this.nullable.bind(this),
    this.nullish=this.nullish.bind(this),
    this.array=this.array.bind(this),
    this.promise=this.promise.bind(this),
    this.or=this.or.bind(this),
    this.and=this.and.bind(this),
    this.transform=this.transform.bind(this),
    this.brand=this.brand.bind(this),
    this.default=this.default.bind(this),
    this.catch=this.catch.bind(this),
    this.describe=this.describe.bind(this),
    this.pipe=this.pipe.bind(this),
    this.readonly=this.readonly.bind(this),
    this.isNullable=this.isNullable.bind(this),
    this.isOptional=this.isOptional.bind(this),
    this["~standard"]={
      version:1,
      vendor:"zod",
      validate:n=>this["~validate"](n)
    }
  }
  optional(){
    return zt.create(this,this._def)
  }
  nullable(){
    return On.create(this,this._def)
  }
  nullish(){
    return this.nullable().optional()
  }
  array(){
    return Lt.create(this)
  }
  promise(){
    return Pr.create(this,this._def)
  }
  or(e){
    return hs.create([this,e],this._def)
  }
  and(e){
    return ms.create(this,e,this._def)
  }
  transform(e){
    return new Ht({
      ...ne(this._def),schema:this,typeName:V.ZodEffects,effect:{
        type:"transform",transform:e
      }
    })
  }
  default(e){
    const n=typeof e=="function"?e:()=>e;
    return new bs({
      ...ne(this._def),innerType:this,defaultValue:n,typeName:V.ZodDefault
    })
  }
  brand(){
    return new Lu({
      typeName:V.ZodBranded,type:this,...ne(this._def)
    })
  }
  catch(e){
    const n=typeof e=="function"?e:()=>e;
    return new ws({
      ...ne(this._def),innerType:this,catchValue:n,typeName:V.ZodCatch
    })
  }
  describe(e){
    return new this.constructor({
      ...this._def,description:e
    })
  }
  pipe(e){
    return Fs.create(this,e)
  }
  readonly(){
    return vs.create(this)
  }
  isOptional(){
    return this.safeParse(void 0).success
  }
  isNullable(){
    return this.safeParse(null).success
  }
}
const xp=/^c[^\s-]{8,}$/i,
Sp=/^[0-9a-z]+$/,
Ap=/^[0-9A-HJKMNP-TV-Z]{26}$/i,
Ep=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
Op=/^[a-z0-9_-]{21}$/i,
kp=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
Tp=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
Cp=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
let Ys;
const Rp=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
Pp=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
Ip=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
Np=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
jp=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
Dp=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
ju="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
Mp=new RegExp(`^${ju
}$`);
function Du(t){
  let e="[0-5]\\d";
  return t.precision?e=`${e
  }\\.\\d{${t.precision
  }}`:t.precision==null&&(e=`${e
  }(\\.\\d+)?`),
  `([01]\\d|2[0-3]):[0-5]\\d(:${e
  })${t.precision?"+":"?"
  }`
}
function Lp(t){
  return new RegExp(`^${Du(t)
  }$`)
}
function $p(t){
  let e=`${ju
  }T${Du(t)
  }`;
  const n=[];
  return n.push(t.local?"Z?":"Z"),
  t.offset&&n.push("([+-]\\d{2}:?\\d{2})"),
  e=`${e
  }(${n.join("|")
  })`,
  new RegExp(`^${e
  }$`)
}
function Fp(t,e){
  return!(e!=="v4"&&e||!Rp.test(t))||!(e!=="v6"&&e||!Ip.test(t))
}
function Up(t,e){
  if(!kp.test(t))return!1;
  try{
    const[n]=t.split(".");
    if(!n)return!1;
    const r=n.replace(/-/g,"+").replace(/_/g,"/").padEnd(n.length+(4-n.length%4)%4,"="),
    s=JSON.parse(atob(r));
    return typeof s=="object"&&s!==null&&(!("typ"in s)||s?.typ==="JWT")&&!!s.alg&&(!e||s.alg===e)
  }
  catch{
    return!1
  }
}
function Bp(t,e){
  return!(e!=="v4"&&e||!Pp.test(t))||!(e!=="v6"&&e||!Np.test(t))
}
class Dt extends de{
  _parse(e){
    if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==j.string){
      const s=this._getOrReturnCtx(e);
      return I(s,{
        code:O.invalid_type,expected:j.string,received:s.parsedType
      }),
      Z
    }
    const n=new Je;
    let r;
    for(const s of this._def.checks)if(s.kind==="min")e.data.length<s.value&&(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.too_small,minimum:s.value,type:"string",inclusive:!0,exact:!1,message:s.message
    }),n.dirty());
    else if(s.kind==="max")e.data.length>s.value&&(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.too_big,maximum:s.value,type:"string",inclusive:!0,exact:!1,message:s.message
    }),n.dirty());
    else if(s.kind==="length"){
      const a=e.data.length>s.value,
      o=e.data.length<s.value;
      (a||o)&&(r=this._getOrReturnCtx(e,r),a?I(r,{
        code:O.too_big,maximum:s.value,type:"string",inclusive:!0,exact:!0,message:s.message
      }):o&&I(r,{
        code:O.too_small,minimum:s.value,type:"string",inclusive:!0,exact:!0,message:s.message
      }),n.dirty())
    }
    else if(s.kind==="email")Cp.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"email",code:O.invalid_string,message:s.message
    }),n.dirty());
    else if(s.kind==="emoji")Ys||(Ys=new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$","u")),
    Ys.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"emoji",code:O.invalid_string,message:s.message
    }),n.dirty());
    else if(s.kind==="uuid")Ep.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"uuid",code:O.invalid_string,message:s.message
    }),n.dirty());
    else if(s.kind==="nanoid")Op.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"nanoid",code:O.invalid_string,message:s.message
    }),n.dirty());
    else if(s.kind==="cuid")xp.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"cuid",code:O.invalid_string,message:s.message
    }),n.dirty());
    else if(s.kind==="cuid2")Sp.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"cuid2",code:O.invalid_string,message:s.message
    }),n.dirty());
    else if(s.kind==="ulid")Ap.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"ulid",code:O.invalid_string,message:s.message
    }),n.dirty());
    else if(s.kind==="url")try{
      new URL(e.data)
    }
    catch{
      r=this._getOrReturnCtx(e,r),
      I(r,{
        validation:"url",code:O.invalid_string,message:s.message
      }),
      n.dirty()
    }
    else s.kind==="regex"?(s.regex.lastIndex=0,s.regex.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"regex",code:O.invalid_string,message:s.message
    }),n.dirty())):s.kind==="trim"?e.data=e.data.trim():s.kind==="includes"?e.data.includes(s.value,s.position)||(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.invalid_string,validation:{
        includes:s.value,position:s.position
      },message:s.message
    }),n.dirty()):s.kind==="toLowerCase"?e.data=e.data.toLowerCase():s.kind==="toUpperCase"?e.data=e.data.toUpperCase():s.kind==="startsWith"?e.data.startsWith(s.value)||(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.invalid_string,validation:{
        startsWith:s.value
      },message:s.message
    }),n.dirty()):s.kind==="endsWith"?e.data.endsWith(s.value)||(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.invalid_string,validation:{
        endsWith:s.value
      },message:s.message
    }),n.dirty()):s.kind==="datetime"?$p(s).test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.invalid_string,validation:"datetime",message:s.message
    }),n.dirty()):s.kind==="date"?Mp.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.invalid_string,validation:"date",message:s.message
    }),n.dirty()):s.kind==="time"?Lp(s).test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.invalid_string,validation:"time",message:s.message
    }),n.dirty()):s.kind==="duration"?Tp.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"duration",code:O.invalid_string,message:s.message
    }),n.dirty()):s.kind==="ip"?Fp(e.data,s.version)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"ip",code:O.invalid_string,message:s.message
    }),n.dirty()):s.kind==="jwt"?Up(e.data,s.alg)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"jwt",code:O.invalid_string,message:s.message
    }),n.dirty()):s.kind==="cidr"?Bp(e.data,s.version)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"cidr",code:O.invalid_string,message:s.message
    }),n.dirty()):s.kind==="base64"?jp.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"base64",code:O.invalid_string,message:s.message
    }),n.dirty()):s.kind==="base64url"?Dp.test(e.data)||(r=this._getOrReturnCtx(e,r),I(r,{
      validation:"base64url",code:O.invalid_string,message:s.message
    }),n.dirty()):ye.assertNever(s);
    return{
      status:n.value,
      value:e.data
    }
  }
  _regex(e,n,r){
    return this.refinement(s=>e.test(s),{
      validation:n,code:O.invalid_string,...U.errToObj(r)
    })
  }
  _addCheck(e){
    return new Dt({
      ...this._def,checks:[...this._def.checks,e]
    })
  }
  email(e){
    return this._addCheck({
      kind:"email",...U.errToObj(e)
    })
  }
  url(e){
    return this._addCheck({
      kind:"url",...U.errToObj(e)
    })
  }
  emoji(e){
    return this._addCheck({
      kind:"emoji",...U.errToObj(e)
    })
  }
  uuid(e){
    return this._addCheck({
      kind:"uuid",...U.errToObj(e)
    })
  }
  nanoid(e){
    return this._addCheck({
      kind:"nanoid",...U.errToObj(e)
    })
  }
  cuid(e){
    return this._addCheck({
      kind:"cuid",...U.errToObj(e)
    })
  }
  cuid2(e){
    return this._addCheck({
      kind:"cuid2",...U.errToObj(e)
    })
  }
  ulid(e){
    return this._addCheck({
      kind:"ulid",...U.errToObj(e)
    })
  }
  base64(e){
    return this._addCheck({
      kind:"base64",...U.errToObj(e)
    })
  }
  base64url(e){
    return this._addCheck({
      kind:"base64url",...U.errToObj(e)
    })
  }
  jwt(e){
    return this._addCheck({
      kind:"jwt",...U.errToObj(e)
    })
  }
  ip(e){
    return this._addCheck({
      kind:"ip",...U.errToObj(e)
    })
  }
  cidr(e){
    return this._addCheck({
      kind:"cidr",...U.errToObj(e)
    })
  }
  datetime(e){
    return typeof e=="string"?this._addCheck({
      kind:"datetime",precision:null,offset:!1,local:!1,message:e
    }):this._addCheck({
      kind:"datetime",precision:e?.precision===void 0?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...U.errToObj(e?.message)
    })
  }
  date(e){
    return this._addCheck({
      kind:"date",message:e
    })
  }
  time(e){
    return typeof e=="string"?this._addCheck({
      kind:"time",precision:null,message:e
    }):this._addCheck({
      kind:"time",precision:e?.precision===void 0?null:e?.precision,...U.errToObj(e?.message)
    })
  }
  duration(e){
    return this._addCheck({
      kind:"duration",...U.errToObj(e)
    })
  }
  regex(e,n){
    return this._addCheck({
      kind:"regex",regex:e,...U.errToObj(n)
    })
  }
  includes(e,n){
    return this._addCheck({
      kind:"includes",value:e,position:n?.position,...U.errToObj(n?.message)
    })
  }
  startsWith(e,n){
    return this._addCheck({
      kind:"startsWith",value:e,...U.errToObj(n)
    })
  }
  endsWith(e,n){
    return this._addCheck({
      kind:"endsWith",value:e,...U.errToObj(n)
    })
  }
  min(e,n){
    return this._addCheck({
      kind:"min",value:e,...U.errToObj(n)
    })
  }
  max(e,n){
    return this._addCheck({
      kind:"max",value:e,...U.errToObj(n)
    })
  }
  length(e,n){
    return this._addCheck({
      kind:"length",value:e,...U.errToObj(n)
    })
  }
  nonempty(e){
    return this.min(1,U.errToObj(e))
  }
  trim(){
    return new Dt({
      ...this._def,checks:[...this._def.checks,{
        kind:"trim"
      }]
    })
  }
  toLowerCase(){
    return new Dt({
      ...this._def,checks:[...this._def.checks,{
        kind:"toLowerCase"
      }]
    })
  }
  toUpperCase(){
    return new Dt({
      ...this._def,checks:[...this._def.checks,{
        kind:"toUpperCase"
      }]
    })
  }
  get isDatetime(){
    return!!this._def.checks.find(e=>e.kind==="datetime")
  }
  get isDate(){
    return!!this._def.checks.find(e=>e.kind==="date")
  }
  get isTime(){
    return!!this._def.checks.find(e=>e.kind==="time")
  }
  get isDuration(){
    return!!this._def.checks.find(e=>e.kind==="duration")
  }
  get isEmail(){
    return!!this._def.checks.find(e=>e.kind==="email")
  }
  get isURL(){
    return!!this._def.checks.find(e=>e.kind==="url")
  }
  get isEmoji(){
    return!!this._def.checks.find(e=>e.kind==="emoji")
  }
  get isUUID(){
    return!!this._def.checks.find(e=>e.kind==="uuid")
  }
  get isNANOID(){
    return!!this._def.checks.find(e=>e.kind==="nanoid")
  }
  get isCUID(){
    return!!this._def.checks.find(e=>e.kind==="cuid")
  }
  get isCUID2(){
    return!!this._def.checks.find(e=>e.kind==="cuid2")
  }
  get isULID(){
    return!!this._def.checks.find(e=>e.kind==="ulid")
  }
  get isIP(){
    return!!this._def.checks.find(e=>e.kind==="ip")
  }
  get isCIDR(){
    return!!this._def.checks.find(e=>e.kind==="cidr")
  }
  get isBase64(){
    return!!this._def.checks.find(e=>e.kind==="base64")
  }
  get isBase64url(){
    return!!this._def.checks.find(e=>e.kind==="base64url")
  }
  get minLength(){
    let e=null;
    for(const n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);
    return e
  }
  get maxLength(){
    let e=null;
    for(const n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);
    return e
  }
}
function qp(t,e){
  const n=(t.toString().split(".")[1]||"").length,
  r=(e.toString().split(".")[1]||"").length,
  s=n>r?n:r;
  return Number.parseInt(t.toFixed(s).replace(".",""))%Number.parseInt(e.toFixed(s).replace(".",""))/10**s
}
Dt.create=t=>new Dt({
  checks:[],typeName:V.ZodString,coerce:t?.coerce??!1,...ne(t)
});
class Sn extends de{
  constructor(){
    super(...arguments),
    this.min=this.gte,
    this.max=this.lte,
    this.step=this.multipleOf
  }
  _parse(e){
    if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==j.number){
      const s=this._getOrReturnCtx(e);
      return I(s,{
        code:O.invalid_type,expected:j.number,received:s.parsedType
      }),
      Z
    }
    let n;
    const r=new Je;
    for(const s of this._def.checks)s.kind==="int"?ye.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),I(n,{
      code:O.invalid_type,expected:"integer",received:"float",message:s.message
    }),r.dirty()):s.kind==="min"?(s.inclusive?e.data<s.value:e.data<=s.value)&&(n=this._getOrReturnCtx(e,n),I(n,{
      code:O.too_small,minimum:s.value,type:"number",inclusive:s.inclusive,exact:!1,message:s.message
    }),r.dirty()):s.kind==="max"?(s.inclusive?e.data>s.value:e.data>=s.value)&&(n=this._getOrReturnCtx(e,n),I(n,{
      code:O.too_big,maximum:s.value,type:"number",inclusive:s.inclusive,exact:!1,message:s.message
    }),r.dirty()):s.kind==="multipleOf"?qp(e.data,s.value)!==0&&(n=this._getOrReturnCtx(e,n),I(n,{
      code:O.not_multiple_of,multipleOf:s.value,message:s.message
    }),r.dirty()):s.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),I(n,{
      code:O.not_finite,message:s.message
    }),r.dirty()):ye.assertNever(s);
    return{
      status:r.value,
      value:e.data
    }
  }
  gte(e,n){
    return this.setLimit("min",e,!0,U.toString(n))
  }
  gt(e,n){
    return this.setLimit("min",e,!1,U.toString(n))
  }
  lte(e,n){
    return this.setLimit("max",e,!0,U.toString(n))
  }
  lt(e,n){
    return this.setLimit("max",e,!1,U.toString(n))
  }
  setLimit(e,n,r,s){
    return new Sn({
      ...this._def,checks:[...this._def.checks,{
        kind:e,value:n,inclusive:r,message:U.toString(s)
      }]
    })
  }
  _addCheck(e){
    return new Sn({
      ...this._def,checks:[...this._def.checks,e]
    })
  }
  int(e){
    return this._addCheck({
      kind:"int",message:U.toString(e)
    })
  }
  positive(e){
    return this._addCheck({
      kind:"min",value:0,inclusive:!1,message:U.toString(e)
    })
  }
  negative(e){
    return this._addCheck({
      kind:"max",value:0,inclusive:!1,message:U.toString(e)
    })
  }
  nonpositive(e){
    return this._addCheck({
      kind:"max",value:0,inclusive:!0,message:U.toString(e)
    })
  }
  nonnegative(e){
    return this._addCheck({
      kind:"min",value:0,inclusive:!0,message:U.toString(e)
    })
  }
  multipleOf(e,n){
    return this._addCheck({
      kind:"multipleOf",value:e,message:U.toString(n)
    })
  }
  finite(e){
    return this._addCheck({
      kind:"finite",message:U.toString(e)
    })
  }
  safe(e){
    return this._addCheck({
      kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:U.toString(e)
    })._addCheck({
      kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:U.toString(e)
    })
  }
  get minValue(){
    let e=null;
    for(const n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);
    return e
  }
  get maxValue(){
    let e=null;
    for(const n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);
    return e
  }
  get isInt(){
    return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&ye.isInteger(e.value))
  }
  get isFinite(){
    let e=null,
    n=null;
    for(const r of this._def.checks){
      if(r.kind==="finite"||r.kind==="int"||r.kind==="multipleOf")return!0;
      r.kind==="min"?(n===null||r.value>n)&&(n=r.value):r.kind==="max"&&(e===null||r.value<e)&&(e=r.value)
    }
    return Number.isFinite(n)&&Number.isFinite(e)
  }
}
Sn.create=t=>new Sn({
  checks:[],typeName:V.ZodNumber,coerce:t?.coerce||!1,...ne(t)
});
class An extends de{
  constructor(){
    super(...arguments),
    this.min=this.gte,
    this.max=this.lte
  }
  _parse(e){
    if(this._def.coerce)try{
      e.data=BigInt(e.data)
    }
    catch{
      return this._getInvalidInput(e)
    }
    if(this._getType(e)!==j.bigint)return this._getInvalidInput(e);
    let n;
    const r=new Je;
    for(const s of this._def.checks)s.kind==="min"?(s.inclusive?e.data<s.value:e.data<=s.value)&&(n=this._getOrReturnCtx(e,n),I(n,{
      code:O.too_small,type:"bigint",minimum:s.value,inclusive:s.inclusive,message:s.message
    }),r.dirty()):s.kind==="max"?(s.inclusive?e.data>s.value:e.data>=s.value)&&(n=this._getOrReturnCtx(e,n),I(n,{
      code:O.too_big,type:"bigint",maximum:s.value,inclusive:s.inclusive,message:s.message
    }),r.dirty()):s.kind==="multipleOf"?e.data%s.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),I(n,{
      code:O.not_multiple_of,multipleOf:s.value,message:s.message
    }),r.dirty()):ye.assertNever(s);
    return{
      status:r.value,
      value:e.data
    }
  }
  _getInvalidInput(e){
    const n=this._getOrReturnCtx(e);
    return I(n,{
      code:O.invalid_type,expected:j.bigint,received:n.parsedType
    }),
    Z
  }
  gte(e,n){
    return this.setLimit("min",e,!0,U.toString(n))
  }
  gt(e,n){
    return this.setLimit("min",e,!1,U.toString(n))
  }
  lte(e,n){
    return this.setLimit("max",e,!0,U.toString(n))
  }
  lt(e,n){
    return this.setLimit("max",e,!1,U.toString(n))
  }
  setLimit(e,n,r,s){
    return new An({
      ...this._def,checks:[...this._def.checks,{
        kind:e,value:n,inclusive:r,message:U.toString(s)
      }]
    })
  }
  _addCheck(e){
    return new An({
      ...this._def,checks:[...this._def.checks,e]
    })
  }
  positive(e){
    return this._addCheck({
      kind:"min",value:BigInt(0),inclusive:!1,message:U.toString(e)
    })
  }
  negative(e){
    return this._addCheck({
      kind:"max",value:BigInt(0),inclusive:!1,message:U.toString(e)
    })
  }
  nonpositive(e){
    return this._addCheck({
      kind:"max",value:BigInt(0),inclusive:!0,message:U.toString(e)
    })
  }
  nonnegative(e){
    return this._addCheck({
      kind:"min",value:BigInt(0),inclusive:!0,message:U.toString(e)
    })
  }
  multipleOf(e,n){
    return this._addCheck({
      kind:"multipleOf",value:e,message:U.toString(n)
    })
  }
  get minValue(){
    let e=null;
    for(const n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);
    return e
  }
  get maxValue(){
    let e=null;
    for(const n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);
    return e
  }
}
An.create=t=>new An({
  checks:[],typeName:V.ZodBigInt,coerce:t?.coerce??!1,...ne(t)
});
class ds extends de{
  _parse(e){
    if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==j.boolean){
      const n=this._getOrReturnCtx(e);
      return I(n,{
        code:O.invalid_type,expected:j.boolean,received:n.parsedType
      }),
      Z
    }
    return st(e.data)
  }
}
ds.create=t=>new ds({
  typeName:V.ZodBoolean,coerce:t?.coerce||!1,...ne(t)
});
class Vn extends de{
  _parse(e){
    if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==j.date){
      const s=this._getOrReturnCtx(e);
      return I(s,{
        code:O.invalid_type,expected:j.date,received:s.parsedType
      }),
      Z
    }
    if(Number.isNaN(e.data.getTime()))return I(this._getOrReturnCtx(e),{
      code:O.invalid_date
    }),
    Z;
    const n=new Je;
    let r;
    for(const s of this._def.checks)s.kind==="min"?e.data.getTime()<s.value&&(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.too_small,message:s.message,inclusive:!0,exact:!1,minimum:s.value,type:"date"
    }),n.dirty()):s.kind==="max"?e.data.getTime()>s.value&&(r=this._getOrReturnCtx(e,r),I(r,{
      code:O.too_big,message:s.message,inclusive:!0,exact:!1,maximum:s.value,type:"date"
    }),n.dirty()):ye.assertNever(s);
    return{
      status:n.value,
      value:new Date(e.data.getTime())
    }
  }
  _addCheck(e){
    return new Vn({
      ...this._def,checks:[...this._def.checks,e]
    })
  }
  min(e,n){
    return this._addCheck({
      kind:"min",value:e.getTime(),message:U.toString(n)
    })
  }
  max(e,n){
    return this._addCheck({
      kind:"max",value:e.getTime(),message:U.toString(n)
    })
  }
  get minDate(){
    let e=null;
    for(const n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);
    return e!=null?new Date(e):null
  }
  get maxDate(){
    let e=null;
    for(const n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);
    return e!=null?new Date(e):null
  }
}
Vn.create=t=>new Vn({
  checks:[],coerce:t?.coerce||!1,typeName:V.ZodDate,...ne(t)
});
class ja extends de{
  _parse(e){
    if(this._getType(e)!==j.symbol){
      const n=this._getOrReturnCtx(e);
      return I(n,{
        code:O.invalid_type,expected:j.symbol,received:n.parsedType
      }),
      Z
    }
    return st(e.data)
  }
}
ja.create=t=>new ja({
  typeName:V.ZodSymbol,...ne(t)
});
class ps extends de{
  _parse(e){
    if(this._getType(e)!==j.undefined){
      const n=this._getOrReturnCtx(e);
      return I(n,{
        code:O.invalid_type,expected:j.undefined,received:n.parsedType
      }),
      Z
    }
    return st(e.data)
  }
}
ps.create=t=>new ps({
  typeName:V.ZodUndefined,...ne(t)
});
class fs extends de{
  _parse(e){
    if(this._getType(e)!==j.null){
      const n=this._getOrReturnCtx(e);
      return I(n,{
        code:O.invalid_type,expected:j.null,received:n.parsedType
      }),
      Z
    }
    return st(e.data)
  }
}
fs.create=t=>new fs({
  typeName:V.ZodNull,...ne(t)
});
class Rr extends de{
  constructor(){
    super(...arguments),
    this._any=!0
  }
  _parse(e){
    return st(e.data)
  }
}
Rr.create=t=>new Rr({
  typeName:V.ZodAny,...ne(t)
});
class zn extends de{
  constructor(){
    super(...arguments),
    this._unknown=!0
  }
  _parse(e){
    return st(e.data)
  }
}
zn.create=t=>new zn({
  typeName:V.ZodUnknown,...ne(t)
});
class on extends de{
  _parse(e){
    const n=this._getOrReturnCtx(e);
    return I(n,{
      code:O.invalid_type,expected:j.never,received:n.parsedType
    }),
    Z
  }
}
on.create=t=>new on({
  typeName:V.ZodNever,...ne(t)
});
class Da extends de{
  _parse(e){
    if(this._getType(e)!==j.undefined){
      const n=this._getOrReturnCtx(e);
      return I(n,{
        code:O.invalid_type,expected:j.void,received:n.parsedType
      }),
      Z
    }
    return st(e.data)
  }
}
Da.create=t=>new Da({
  typeName:V.ZodVoid,...ne(t)
});
class Lt extends de{
  _parse(e){
    const{
      ctx:n,
      status:r
    }
    =this._processInputParams(e),
    s=this._def;
    if(n.parsedType!==j.array)return I(n,{
      code:O.invalid_type,expected:j.array,received:n.parsedType
    }),
    Z;
    if(s.exactLength!==null){
      const o=n.data.length>s.exactLength.value,
      i=n.data.length<s.exactLength.value;
      (o||i)&&(I(n,{
        code:o?O.too_big:O.too_small,minimum:i?s.exactLength.value:void 0,maximum:o?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message
      }),r.dirty())
    }
    if(s.minLength!==null&&n.data.length<s.minLength.value&&(I(n,{
      code:O.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message
    }),r.dirty()),s.maxLength!==null&&n.data.length>s.maxLength.value&&(I(n,{
      code:O.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message
    }),r.dirty()),n.common.async)return Promise.all([...n.data].map((o,i)=>s.type._parseAsync(new $t(n,o,n.path,i)))).then(o=>Je.mergeArray(r,o));
    const a=[...n.data].map((o,i)=>s.type._parseSync(new $t(n,o,n.path,i)));
    return Je.mergeArray(r,a)
  }
  get element(){
    return this._def.type
  }
  min(e,n){
    return new Lt({
      ...this._def,minLength:{
        value:e,message:U.toString(n)
      }
    })
  }
  max(e,n){
    return new Lt({
      ...this._def,maxLength:{
        value:e,message:U.toString(n)
      }
    })
  }
  length(e,n){
    return new Lt({
      ...this._def,exactLength:{
        value:e,message:U.toString(n)
      }
    })
  }
  nonempty(e){
    return this.min(1,e)
  }
}
function Dn(t){
  if(t instanceof Ie){
    const e={
      
    };
    for(const n in t.shape){
      const r=t.shape[n];
      e[n]=zt.create(Dn(r))
    }
    return new Ie({
      ...t._def,shape:()=>e
    })
  }
  return t instanceof Lt?new Lt({
    ...t._def,type:Dn(t.element)
  }):t instanceof zt?zt.create(Dn(t.unwrap())):t instanceof On?On.create(Dn(t.unwrap())):t instanceof Wt?Wt.create(t.items.map(e=>Dn(e))):t
}
Lt.create=(t,e)=>new Lt({
  type:t,minLength:null,maxLength:null,exactLength:null,typeName:V.ZodArray,...ne(e)
});
class Ie extends de{
  constructor(){
    super(...arguments),
    this._cached=null,
    this.nonstrict=this.passthrough,
    this.augment=this.extend
  }
  _getCached(){
    if(this._cached!==null)return this._cached;
    const e=this._def.shape(),
    n=ye.objectKeys(e);
    return this._cached={
      shape:e,
      keys:n
    },
    this._cached
  }
  _parse(e){
    if(this._getType(e)!==j.object){
      const c=this._getOrReturnCtx(e);
      return I(c,{
        code:O.invalid_type,expected:j.object,received:c.parsedType
      }),
      Z
    }
    const{
      status:n,
      ctx:r
    }
    =this._processInputParams(e),
    {
      shape:s,
      keys:a
    }
    =this._getCached(),
    o=[];
    if(!(this._def.catchall instanceof on&&this._def.unknownKeys==="strip"))for(const c in r.data)a.includes(c)||o.push(c);
    const i=[];
    for(const c of a){
      const l=s[c],
      d=r.data[c];
      i.push({
        key:{
          status:"valid",value:c
        },value:l._parse(new $t(r,d,r.path,c)),alwaysSet:c in r.data
      })
    }
    if(this._def.catchall instanceof on){
      const c=this._def.unknownKeys;
      if(c==="passthrough")for(const l of o)i.push({
        key:{
          status:"valid",value:l
        },value:{
          status:"valid",value:r.data[l]
        }
      });
      else if(c==="strict")o.length>0&&(I(r,{
        code:O.unrecognized_keys,keys:o
      }),n.dirty());
      else if(c!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")
    }
    else{
      const c=this._def.catchall;
      for(const l of o){
        const d=r.data[l];
        i.push({
          key:{
            status:"valid",value:l
          },value:c._parse(new $t(r,d,r.path,l)),alwaysSet:l in r.data
        })
      }
    }
    return r.common.async?Promise.resolve().then(async()=>{
      const c=[];for(const l of i){
        const d=await l.key,p=await l.value;c.push({
          key:d,value:p,alwaysSet:l.alwaysSet
        })
      }
      return c
    }).then(c=>Je.mergeObjectSync(n,c)):Je.mergeObjectSync(n,i)
  }
  get shape(){
    return this._def.shape()
  }
  strict(e){
    return U.errToObj,
    new Ie({
      ...this._def,unknownKeys:"strict",...e!==void 0?{
        errorMap:(n,r)=>{
          const s=this._def.errorMap?.(n,r).message??r.defaultError;return n.code==="unrecognized_keys"?{
            message:U.errToObj(e).message??s
          }
          :{
            message:s
          }
        }
      }
      :{
        
      }
    })
  }
  strip(){
    return new Ie({
      ...this._def,unknownKeys:"strip"
    })
  }
  passthrough(){
    return new Ie({
      ...this._def,unknownKeys:"passthrough"
    })
  }
  extend(e){
    return new Ie({
      ...this._def,shape:()=>({
        ...this._def.shape(),...e
      })
    })
  }
  merge(e){
    return new Ie({
      unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({
        ...this._def.shape(),...e._def.shape()
      }),typeName:V.ZodObject
    })
  }
  setKey(e,n){
    return this.augment({
      [e]:n
    })
  }
  catchall(e){
    return new Ie({
      ...this._def,catchall:e
    })
  }
  pick(e){
    const n={
      
    };
    for(const r of ye.objectKeys(e))e[r]&&this.shape[r]&&(n[r]=this.shape[r]);
    return new Ie({
      ...this._def,shape:()=>n
    })
  }
  omit(e){
    const n={
      
    };
    for(const r of ye.objectKeys(this.shape))e[r]||(n[r]=this.shape[r]);
    return new Ie({
      ...this._def,shape:()=>n
    })
  }
  deepPartial(){
    return Dn(this)
  }
  partial(e){
    const n={
      
    };
    for(const r of ye.objectKeys(this.shape)){
      const s=this.shape[r];
      e&&!e[r]?n[r]=s:n[r]=s.optional()
    }
    return new Ie({
      ...this._def,shape:()=>n
    })
  }
  required(e){
    const n={
      
    };
    for(const r of ye.objectKeys(this.shape))if(e&&!e[r])n[r]=this.shape[r];
    else{
      let s=this.shape[r];
      for(;s instanceof zt;)s=s._def.innerType;
      n[r]=s
    }
    return new Ie({
      ...this._def,shape:()=>n
    })
  }
  keyof(){
    return Mu(ye.objectKeys(this.shape))
  }
}
Ie.create=(t,e)=>new Ie({
  shape:()=>t,unknownKeys:"strip",catchall:on.create(),typeName:V.ZodObject,...ne(e)
}),
Ie.strictCreate=(t,e)=>new Ie({
  shape:()=>t,unknownKeys:"strict",catchall:on.create(),typeName:V.ZodObject,...ne(e)
}),
Ie.lazycreate=(t,e)=>new Ie({
  shape:t,unknownKeys:"strip",catchall:on.create(),typeName:V.ZodObject,...ne(e)
});
class hs extends de{
  _parse(e){
    const{
      ctx:n
    }
    =this._processInputParams(e),
    r=this._def.options;
    if(n.common.async)return Promise.all(r.map(async s=>{
      const a={
        ...n,common:{
          ...n.common,issues:[]
        },parent:null
      };return{
        result:await s._parseAsync({
          data:n.data,path:n.path,parent:a
        }),ctx:a
      }
    })).then(function(s){
      for(const o of s)if(o.result.status==="valid")return o.result;for(const o of s)if(o.result.status==="dirty")return n.common.issues.push(...o.ctx.common.issues),o.result;const a=s.map(o=>new yt(o.ctx.common.issues));return I(n,{
        code:O.invalid_union,unionErrors:a
      }),Z
    });
    {
      let s;
      const a=[];
      for(const i of r){
        const c={
          ...n,
          common:{
            ...n.common,
            issues:[]
          },
          parent:null
        },
        l=i._parseSync({
          data:n.data,path:n.path,parent:c
        });
        if(l.status==="valid")return l;
        l.status!=="dirty"||s||(s={
          result:l,ctx:c
        }),
        c.common.issues.length&&a.push(c.common.issues)
      }
      if(s)return n.common.issues.push(...s.ctx.common.issues),
      s.result;
      const o=a.map(i=>new yt(i));
      return I(n,{
        code:O.invalid_union,unionErrors:o
      }),
      Z
    }
  }
  get options(){
    return this._def.options
  }
}
hs.create=(t,e)=>new hs({
  options:t,typeName:V.ZodUnion,...ne(e)
});
const tn=t=>t instanceof ys?tn(t.schema):t instanceof Ht?tn(t.innerType()):t instanceof gs?[t.value]:t instanceof En?t.options:t instanceof _s?ye.objectValues(t.enum):t instanceof bs?tn(t._def.innerType):t instanceof ps?[void 0]:t instanceof fs?[null]:t instanceof zt?[void 0,...tn(t.unwrap())]:t instanceof On?[null,...tn(t.unwrap())]:t instanceof Lu||t instanceof vs?tn(t.unwrap()):t instanceof ws?tn(t._def.innerType):[];
class ao extends de{
  _parse(e){
    const{
      ctx:n
    }
    =this._processInputParams(e);
    if(n.parsedType!==j.object)return I(n,{
      code:O.invalid_type,expected:j.object,received:n.parsedType
    }),
    Z;
    const r=this.discriminator,
    s=n.data[r],
    a=this.optionsMap.get(s);
    return a?n.common.async?a._parseAsync({
      data:n.data,path:n.path,parent:n
    }):a._parseSync({
      data:n.data,path:n.path,parent:n
    }):(I(n,{
      code:O.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[r]
    }),Z)
  }
  get discriminator(){
    return this._def.discriminator
  }
  get options(){
    return this._def.options
  }
  get optionsMap(){
    return this._def.optionsMap
  }
  static create(e,n,r){
    const s=new Map;
    for(const a of n){
      const o=tn(a.shape[e]);
      if(!o.length)throw new Error(`A discriminator value for key \`${e
      }\` could not be extracted from all schema options`);
      for(const i of o){
        if(s.has(i))throw new Error(`Discriminator property ${String(e)
        } has duplicate value ${String(i)
        }`);
        s.set(i,a)
      }
    }
    return new ao({
      typeName:V.ZodDiscriminatedUnion,discriminator:e,options:n,optionsMap:s,...ne(r)
    })
  }
}
function Ma(t,e){
  const n=nn(t),
  r=nn(e);
  if(t===e)return{
    valid:!0,
    data:t
  };
  if(n===j.object&&r===j.object){
    const s=ye.objectKeys(e),
    a=ye.objectKeys(t).filter(i=>s.indexOf(i)!==-1),
    o={
      ...t,
      ...e
    };
    for(const i of a){
      const c=Ma(t[i],e[i]);
      if(!c.valid)return{
        valid:!1
      };
      o[i]=c.data
    }
    return{
      valid:!0,
      data:o
    }
  }
  if(n===j.array&&r===j.array){
    if(t.length!==e.length)return{
      valid:!1
    };
    const s=[];
    for(let a=0;a<t.length;a++){
      const o=Ma(t[a],e[a]);
      if(!o.valid)return{
        valid:!1
      };
      s.push(o.data)
    }
    return{
      valid:!0,
      data:s
    }
  }
  return n===j.date&&r===j.date&&+t==+e?{
    valid:!0,
    data:t
  }
  :{
    valid:!1
  }
}
class ms extends de{
  _parse(e){
    const{
      status:n,
      ctx:r
    }
    =this._processInputParams(e),
    s=(a,o)=>{
      if(hi(a)||hi(o))return Z;
      const i=Ma(a.value,o.value);
      return i.valid?((mi(a)||mi(o))&&n.dirty(),{
        status:n.value,value:i.data
      }):(I(r,{
        code:O.invalid_intersection_types
      }),Z)
    };
    return r.common.async?Promise.all([this._def.left._parseAsync({
      data:r.data,path:r.path,parent:r
    }),this._def.right._parseAsync({
      data:r.data,path:r.path,parent:r
    })]).then(([a,o])=>s(a,o)):s(this._def.left._parseSync({
      data:r.data,path:r.path,parent:r
    }),this._def.right._parseSync({
      data:r.data,path:r.path,parent:r
    }))
  }
}
ms.create=(t,e,n)=>new ms({
  left:t,right:e,typeName:V.ZodIntersection,...ne(n)
});
class Wt extends de{
  _parse(e){
    const{
      status:n,
      ctx:r
    }
    =this._processInputParams(e);
    if(r.parsedType!==j.array)return I(r,{
      code:O.invalid_type,expected:j.array,received:r.parsedType
    }),
    Z;
    if(r.data.length<this._def.items.length)return I(r,{
      code:O.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"
    }),
    Z;
    !this._def.rest&&r.data.length>this._def.items.length&&(I(r,{
      code:O.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"
    }),n.dirty());
    const s=[...r.data].map((a,o)=>{
      const i=this._def.items[o]||this._def.rest;return i?i._parse(new $t(r,a,r.path,o)):null
    }).filter(a=>!!a);
    return r.common.async?Promise.all(s).then(a=>Je.mergeArray(n,a)):Je.mergeArray(n,s)
  }
  get items(){
    return this._def.items
  }
  rest(e){
    return new Wt({
      ...this._def,rest:e
    })
  }
}
Wt.create=(t,e)=>{
  if(!Array.isArray(t))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new Wt({
    items:t,typeName:V.ZodTuple,rest:null,...ne(e)
  })
};
class oo extends de{
  get keySchema(){
    return this._def.keyType
  }
  get valueSchema(){
    return this._def.valueType
  }
  _parse(e){
    const{
      status:n,
      ctx:r
    }
    =this._processInputParams(e);
    if(r.parsedType!==j.object)return I(r,{
      code:O.invalid_type,expected:j.object,received:r.parsedType
    }),
    Z;
    const s=[],
    a=this._def.keyType,
    o=this._def.valueType;
    for(const i in r.data)s.push({
      key:a._parse(new $t(r,i,r.path,i)),value:o._parse(new $t(r,r.data[i],r.path,i)),alwaysSet:i in r.data
    });
    return r.common.async?Je.mergeObjectAsync(n,s):Je.mergeObjectSync(n,s)
  }
  get element(){
    return this._def.valueType
  }
  static create(e,n,r){
    return new oo(n instanceof de?{
      keyType:e,valueType:n,typeName:V.ZodRecord,...ne(r)
    }
    :{
      keyType:Dt.create(),valueType:e,typeName:V.ZodRecord,...ne(n)
    })
  }
}
class La extends de{
  get keySchema(){
    return this._def.keyType
  }
  get valueSchema(){
    return this._def.valueType
  }
  _parse(e){
    const{
      status:n,
      ctx:r
    }
    =this._processInputParams(e);
    if(r.parsedType!==j.map)return I(r,{
      code:O.invalid_type,expected:j.map,received:r.parsedType
    }),
    Z;
    const s=this._def.keyType,
    a=this._def.valueType,
    o=[...r.data.entries()].map(([i,c],l)=>({
      key:s._parse(new $t(r,i,r.path,[l,"key"])),value:a._parse(new $t(r,c,r.path,[l,"value"]))
    }));
    if(r.common.async){
      const i=new Map;
      return Promise.resolve().then(async()=>{
        for(const c of o){
          const l=await c.key,d=await c.value;if(l.status==="aborted"||d.status==="aborted")return Z;l.status!=="dirty"&&d.status!=="dirty"||n.dirty(),i.set(l.value,d.value)
        }
        return{
          status:n.value,value:i
        }
      })
    }
    {
      const i=new Map;
      for(const c of o){
        const l=c.key,
        d=c.value;
        if(l.status==="aborted"||d.status==="aborted")return Z;
        l.status!=="dirty"&&d.status!=="dirty"||n.dirty(),
        i.set(l.value,d.value)
      }
      return{
        status:n.value,
        value:i
      }
    }
  }
}
La.create=(t,e,n)=>new La({
  valueType:e,keyType:t,typeName:V.ZodMap,...ne(n)
});
class Jn extends de{
  _parse(e){
    const{
      status:n,
      ctx:r
    }
    =this._processInputParams(e);
    if(r.parsedType!==j.set)return I(r,{
      code:O.invalid_type,expected:j.set,received:r.parsedType
    }),
    Z;
    const s=this._def;
    s.minSize!==null&&r.data.size<s.minSize.value&&(I(r,{
      code:O.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message
    }),n.dirty()),
    s.maxSize!==null&&r.data.size>s.maxSize.value&&(I(r,{
      code:O.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message
    }),n.dirty());
    const a=this._def.valueType;
    function o(c){
      const l=new Set;
      for(const d of c){
        if(d.status==="aborted")return Z;
        d.status==="dirty"&&n.dirty(),
        l.add(d.value)
      }
      return{
        status:n.value,
        value:l
      }
    }
    const i=[...r.data.values()].map((c,l)=>a._parse(new $t(r,c,r.path,l)));
    return r.common.async?Promise.all(i).then(c=>o(c)):o(i)
  }
  min(e,n){
    return new Jn({
      ...this._def,minSize:{
        value:e,message:U.toString(n)
      }
    })
  }
  max(e,n){
    return new Jn({
      ...this._def,maxSize:{
        value:e,message:U.toString(n)
      }
    })
  }
  size(e,n){
    return this.min(e,n).max(e,n)
  }
  nonempty(e){
    return this.min(1,e)
  }
}
Jn.create=(t,e)=>new Jn({
  valueType:t,minSize:null,maxSize:null,typeName:V.ZodSet,...ne(e)
});
class br extends de{
  constructor(){
    super(...arguments),
    this.validate=this.implement
  }
  _parse(e){
    const{
      ctx:n
    }
    =this._processInputParams(e);
    if(n.parsedType!==j.function)return I(n,{
      code:O.invalid_type,expected:j.function,received:n.parsedType
    }),
    Z;
    function r(i,c){
      return Ia({
        data:i,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,Pa(),Cr].filter(l=>!!l),issueData:{
          code:O.invalid_arguments,argumentsError:c
        }
      })
    }
    function s(i,c){
      return Ia({
        data:i,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,Pa(),Cr].filter(l=>!!l),issueData:{
          code:O.invalid_return_type,returnTypeError:c
        }
      })
    }
    const a={
      errorMap:n.common.contextualErrorMap
    },
    o=n.data;
    if(this._def.returns instanceof Pr){
      const i=this;
      return st(async function(...c){
        const l=new yt([]),d=await i._def.args.parseAsync(c,a).catch(u=>{
          throw l.addIssue(r(c,u)),l
        }),p=await Reflect.apply(o,this,d);return await i._def.returns._def.type.parseAsync(p,a).catch(u=>{
          throw l.addIssue(s(p,u)),l
        })
      })
    }
    {
      const i=this;
      return st(function(...c){
        const l=i._def.args.safeParse(c,a);if(!l.success)throw new yt([r(c,l.error)]);const d=Reflect.apply(o,this,l.data),p=i._def.returns.safeParse(d,a);if(!p.success)throw new yt([s(d,p.error)]);return p.data
      })
    }
  }
  parameters(){
    return this._def.args
  }
  returnType(){
    return this._def.returns
  }
  args(...e){
    return new br({
      ...this._def,args:Wt.create(e).rest(zn.create())
    })
  }
  returns(e){
    return new br({
      ...this._def,returns:e
    })
  }
  implement(e){
    return this.parse(e)
  }
  strictImplement(e){
    return this.parse(e)
  }
  static create(e,n,r){
    return new br({
      args:e||Wt.create([]).rest(zn.create()),returns:n||zn.create(),typeName:V.ZodFunction,...ne(r)
    })
  }
}
class ys extends de{
  get schema(){
    return this._def.getter()
  }
  _parse(e){
    const{
      ctx:n
    }
    =this._processInputParams(e);
    return this._def.getter()._parse({
      data:n.data,path:n.path,parent:n
    })
  }
}
ys.create=(t,e)=>new ys({
  getter:t,typeName:V.ZodLazy,...ne(e)
});
class gs extends de{
  _parse(e){
    if(e.data!==this._def.value){
      const n=this._getOrReturnCtx(e);
      return I(n,{
        received:n.data,code:O.invalid_literal,expected:this._def.value
      }),
      Z
    }
    return{
      status:"valid",
      value:e.data
    }
  }
  get value(){
    return this._def.value
  }
}
function Mu(t,e){
  return new En({
    values:t,typeName:V.ZodEnum,...ne(e)
  })
}
gs.create=(t,e)=>new gs({
  value:t,typeName:V.ZodLiteral,...ne(e)
});
class En extends de{
  _parse(e){
    if(typeof e.data!="string"){
      const n=this._getOrReturnCtx(e),
      r=this._def.values;
      return I(n,{
        expected:ye.joinValues(r),received:n.parsedType,code:O.invalid_type
      }),
      Z
    }
    if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){
      const n=this._getOrReturnCtx(e),
      r=this._def.values;
      return I(n,{
        received:n.data,code:O.invalid_enum_value,options:r
      }),
      Z
    }
    return st(e.data)
  }
  get options(){
    return this._def.values
  }
  get enum(){
    const e={
      
    };
    for(const n of this._def.values)e[n]=n;
    return e
  }
  get Values(){
    const e={
      
    };
    for(const n of this._def.values)e[n]=n;
    return e
  }
  get Enum(){
    const e={
      
    };
    for(const n of this._def.values)e[n]=n;
    return e
  }
  extract(e,n=this._def){
    return En.create(e,{
      ...this._def,...n
    })
  }
  exclude(e,n=this._def){
    return En.create(this.options.filter(r=>!e.includes(r)),{
      ...this._def,...n
    })
  }
}
En.create=Mu;
class _s extends de{
  _parse(e){
    const n=ye.getValidEnumValues(this._def.values),
    r=this._getOrReturnCtx(e);
    if(r.parsedType!==j.string&&r.parsedType!==j.number){
      const s=ye.objectValues(n);
      return I(r,{
        expected:ye.joinValues(s),received:r.parsedType,code:O.invalid_type
      }),
      Z
    }
    if(this._cache||(this._cache=new Set(ye.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){
      const s=ye.objectValues(n);
      return I(r,{
        received:r.data,code:O.invalid_enum_value,options:s
      }),
      Z
    }
    return st(e.data)
  }
  get enum(){
    return this._def.values
  }
}
_s.create=(t,e)=>new _s({
  values:t,typeName:V.ZodNativeEnum,...ne(e)
});
class Pr extends de{
  unwrap(){
    return this._def.type
  }
  _parse(e){
    const{
      ctx:n
    }
    =this._processInputParams(e);
    if(n.parsedType!==j.promise&&n.common.async===!1)return I(n,{
      code:O.invalid_type,expected:j.promise,received:n.parsedType
    }),
    Z;
    const r=n.parsedType===j.promise?n.data:Promise.resolve(n.data);
    return st(r.then(s=>this._def.type.parseAsync(s,{
      path:n.path,errorMap:n.common.contextualErrorMap
    })))
  }
}
Pr.create=(t,e)=>new Pr({
  type:t,typeName:V.ZodPromise,...ne(e)
});
class Ht extends de{
  innerType(){
    return this._def.schema
  }
  sourceType(){
    return this._def.schema._def.typeName===V.ZodEffects?this._def.schema.sourceType():this._def.schema
  }
  _parse(e){
    const{
      status:n,
      ctx:r
    }
    =this._processInputParams(e),
    s=this._def.effect||null,
    a={
      addIssue:o=>{
        I(r,o),
        o.fatal?n.abort():n.dirty()
      },
      get path(){
        return r.path
      }
    };
    if(a.addIssue=a.addIssue.bind(a),s.type==="preprocess"){
      const o=s.transform(r.data,a);
      if(r.common.async)return Promise.resolve(o).then(async i=>{
        if(n.value==="aborted")return Z;const c=await this._def.schema._parseAsync({
          data:i,path:r.path,parent:r
        });return c.status==="aborted"?Z:c.status==="dirty"||n.value==="dirty"?Na(c.value):c
      });
      {
        if(n.value==="aborted")return Z;
        const i=this._def.schema._parseSync({
          data:o,path:r.path,parent:r
        });
        return i.status==="aborted"?Z:i.status==="dirty"||n.value==="dirty"?Na(i.value):i
      }
    }
    if(s.type==="refinement"){
      const o=i=>{
        const c=s.refinement(i,a);
        if(r.common.async)return Promise.resolve(c);
        if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return i
      };
      if(r.common.async===!1){
        const i=this._def.schema._parseSync({
          data:r.data,path:r.path,parent:r
        });
        return i.status==="aborted"?Z:(i.status==="dirty"&&n.dirty(),o(i.value),{
          status:n.value,value:i.value
        })
      }
      return this._def.schema._parseAsync({
        data:r.data,path:r.path,parent:r
      }).then(i=>i.status==="aborted"?Z:(i.status==="dirty"&&n.dirty(),o(i.value).then(()=>({
        status:n.value,value:i.value
      }))))
    }
    if(s.type==="transform"){
      if(r.common.async===!1){
        const o=this._def.schema._parseSync({
          data:r.data,path:r.path,parent:r
        });
        if(!Zn(o))return Z;
        const i=s.transform(o.value,a);
        if(i instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return{
          status:n.value,
          value:i
        }
      }
      return this._def.schema._parseAsync({
        data:r.data,path:r.path,parent:r
      }).then(o=>Zn(o)?Promise.resolve(s.transform(o.value,a)).then(i=>({
        status:n.value,value:i
      })):Z)
    }
    ye.assertNever(s)
  }
}
Ht.create=(t,e,n)=>new Ht({
  schema:t,typeName:V.ZodEffects,effect:e,...ne(n)
}),
Ht.createWithPreprocess=(t,e,n)=>new Ht({
  schema:e,effect:{
    type:"preprocess",transform:t
  },typeName:V.ZodEffects,...ne(n)
});
class zt extends de{
  _parse(e){
    return this._getType(e)===j.undefined?st(void 0):this._def.innerType._parse(e)
  }
  unwrap(){
    return this._def.innerType
  }
}
zt.create=(t,e)=>new zt({
  innerType:t,typeName:V.ZodOptional,...ne(e)
});
class On extends de{
  _parse(e){
    return this._getType(e)===j.null?st(null):this._def.innerType._parse(e)
  }
  unwrap(){
    return this._def.innerType
  }
}
On.create=(t,e)=>new On({
  innerType:t,typeName:V.ZodNullable,...ne(e)
});
class bs extends de{
  _parse(e){
    const{
      ctx:n
    }
    =this._processInputParams(e);
    let r=n.data;
    return n.parsedType===j.undefined&&(r=this._def.defaultValue()),
    this._def.innerType._parse({
      data:r,path:n.path,parent:n
    })
  }
  removeDefault(){
    return this._def.innerType
  }
}
bs.create=(t,e)=>new bs({
  innerType:t,typeName:V.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...ne(e)
});
class ws extends de{
  _parse(e){
    const{
      ctx:n
    }
    =this._processInputParams(e),
    r={
      ...n,
      common:{
        ...n.common,
        issues:[]
      }
    },
    s=this._def.innerType._parse({
      data:r.data,path:r.path,parent:{
        ...r
      }
    });
    return us(s)?s.then(a=>({
      status:"valid",value:a.status==="valid"?a.value:this._def.catchValue({
        get error(){
          return new yt(r.common.issues)
        },input:r.data
      })
    })):{
      status:"valid",
      value:s.status==="valid"?s.value:this._def.catchValue({
        get error(){
          return new yt(r.common.issues)
        },input:r.data
      })
    }
  }
  removeCatch(){
    return this._def.innerType
  }
}
ws.create=(t,e)=>new ws({
  innerType:t,typeName:V.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...ne(e)
});
class $a extends de{
  _parse(e){
    if(this._getType(e)!==j.nan){
      const n=this._getOrReturnCtx(e);
      return I(n,{
        code:O.invalid_type,expected:j.nan,received:n.parsedType
      }),
      Z
    }
    return{
      status:"valid",
      value:e.data
    }
  }
}
$a.create=t=>new $a({
  typeName:V.ZodNaN,...ne(t)
});
const vy=Symbol("zod_brand");
class Lu extends de{
  _parse(e){
    const{
      ctx:n
    }
    =this._processInputParams(e),
    r=n.data;
    return this._def.type._parse({
      data:r,path:n.path,parent:n
    })
  }
  unwrap(){
    return this._def.type
  }
}
class Fs extends de{
  _parse(e){
    const{
      status:n,
      ctx:r
    }
    =this._processInputParams(e);
    if(r.common.async)return(async()=>{
      const s=await this._def.in._parseAsync({
        data:r.data,path:r.path,parent:r
      });return s.status==="aborted"?Z:s.status==="dirty"?(n.dirty(),Na(s.value)):this._def.out._parseAsync({
        data:s.value,path:r.path,parent:r
      })
    })();
    {
      const s=this._def.in._parseSync({
        data:r.data,path:r.path,parent:r
      });
      return s.status==="aborted"?Z:s.status==="dirty"?(n.dirty(),{
        status:"dirty",value:s.value
      }):this._def.out._parseSync({
        data:s.value,path:r.path,parent:r
      })
    }
  }
  static create(e,n){
    return new Fs({
      in:e,out:n,typeName:V.ZodPipeline
    })
  }
}
class vs extends de{
  _parse(e){
    const n=this._def.innerType._parse(e),
    r=s=>(Zn(s)&&(s.value=Object.freeze(s.value)),s);
    return us(n)?n.then(s=>r(s)):r(n)
  }
  unwrap(){
    return this._def.innerType
  }
}
function gi(t,e){
  const n=typeof t=="function"?t(e):typeof t=="string"?{
    message:t
  }
  :t;
  return typeof n=="string"?{
    message:n
  }
  :n
}
function Hp(t,e={
  
},n){
  return t?Rr.create().superRefine((r,s)=>{
    const a=t(r);if(a instanceof Promise)return a.then(o=>{
      if(!o){
        const i=gi(e,r),c=i.fatal??n??!0;s.addIssue({
          code:"custom",...i,fatal:c
        })
      }
    });if(!a){
      const o=gi(e,r),i=o.fatal??n??!0;s.addIssue({
        code:"custom",...o,fatal:i
      })
    }
  }):Rr.create()
}
vs.create=(t,e)=>new vs({
  innerType:t,typeName:V.ZodReadonly,...ne(e)
});
const xy={
  object:Ie.lazycreate
};
var V;
(function(t){
  t.ZodString="ZodString",t.ZodNumber="ZodNumber",t.ZodNaN="ZodNaN",t.ZodBigInt="ZodBigInt",t.ZodBoolean="ZodBoolean",t.ZodDate="ZodDate",t.ZodSymbol="ZodSymbol",t.ZodUndefined="ZodUndefined",t.ZodNull="ZodNull",t.ZodAny="ZodAny",t.ZodUnknown="ZodUnknown",t.ZodNever="ZodNever",t.ZodVoid="ZodVoid",t.ZodArray="ZodArray",t.ZodObject="ZodObject",t.ZodUnion="ZodUnion",t.ZodDiscriminatedUnion="ZodDiscriminatedUnion",t.ZodIntersection="ZodIntersection",t.ZodTuple="ZodTuple",t.ZodRecord="ZodRecord",t.ZodMap="ZodMap",t.ZodSet="ZodSet",t.ZodFunction="ZodFunction",t.ZodLazy="ZodLazy",t.ZodLiteral="ZodLiteral",t.ZodEnum="ZodEnum",t.ZodEffects="ZodEffects",t.ZodNativeEnum="ZodNativeEnum",t.ZodOptional="ZodOptional",t.ZodNullable="ZodNullable",t.ZodDefault="ZodDefault",t.ZodCatch="ZodCatch",t.ZodPromise="ZodPromise",t.ZodBranded="ZodBranded",t.ZodPipeline="ZodPipeline",t.ZodReadonly="ZodReadonly"
})(V||(V={
  
}));
const Sy=(t,e={
  message:`Input not instance of ${t.name
  }`
})=>Hp(n=>n instanceof t,e),
Ne=Dt.create,
xe=Sn.create,
Ay=$a.create,
Ey=An.create,
ke=ds.create,
Oy=Vn.create,
ky=ja.create,
Ty=ps.create,
Cy=fs.create,
Ry=Rr.create,
Py=zn.create,
Iy=on.create,
Ny=Da.create,
zp=Lt.create,
Kt=Ie.create,
jy=Ie.strictCreate,
Dy=hs.create,
My=ao.create,
Ly=ms.create,
$y=Wt.create,
Fy=oo.create,
Uy=La.create,
By=Jn.create,
qy=br.create,
Hy=ys.create,
zy=gs.create,
kn=En.create,
Wy=_s.create,
Ky=Pr.create,
Gy=Ht.create,
Zy=zt.create,
Vy=On.create,
Jy=Ht.createWithPreprocess,
Yy=Fs.create,
Xy=()=>Ne().optional(),
Qy=()=>xe().optional(),
eg=()=>ke().optional(),
tg={
  string:t=>Dt.create({
    ...t,coerce:!0
  }),
  number:t=>Sn.create({
    ...t,coerce:!0
  }),
  boolean:t=>ds.create({
    ...t,coerce:!0
  }),
  bigint:t=>An.create({
    ...t,coerce:!0
  }),
  date:t=>Vn.create({
    ...t,coerce:!0
  })
},
ng=Z,
_i=t=>{
  let e;
  const n=new Set,
  r=(i,c)=>{
    const l=typeof i=="function"?i(e):i;
    if(!Object.is(l,e)){
      const d=e;
      e=c??(typeof l!="object"||l===null)?l:Object.assign({
        
      },e,l),
      n.forEach(p=>p(e,d))
    }
  },
  s=()=>e,
  a={
    setState:r,
    getState:s,
    getInitialState:()=>o,
    subscribe:i=>(n.add(i),()=>n.delete(i)),
    destroy:()=>{
      n.clear()
    }
  },
  o=e=t(r,s,a);
  return a
};
var bi,
wi,
vi,
xi,
Si={
  exports:{
    
  }
},
Xs={
  
},
Ai={
  exports:{
    
  }
},
Qs={
  
};
function Wp(){
  return wi||(wi=1,Ai.exports=(function(){
    if(bi)return Qs;bi=1;var t=so(),e=typeof Object.is=="function"?Object.is:function(c,l){
      return c===l&&(c!==0||1/c==1/l)||c!=c&&l!=l
    },n=t.useState,r=t.useEffect,s=t.useLayoutEffect,a=t.useDebugValue;function o(c){
      var l=c.getSnapshot;c=c.value;try{
        var d=l();return!e(c,d)
      }
      catch{
        return!0
      }
    }
    var i=typeof window>"u"||window.document===void 0||window.document.createElement===void 0?function(c,l){
      return l()
    }
    :function(c,l){
      var d=l(),p=n({
        inst:{
          value:d,getSnapshot:l
        }
      }),u=p[0].inst,f=p[1];return s(function(){
        u.value=d,u.getSnapshot=l,o(u)&&f({
          inst:u
        })
      },[c,d,l]),r(function(){
        return o(u)&&f({
          inst:u
        }),c(function(){
          o(u)&&f({
            inst:u
          })
        })
      },[c]),a(d),d
    };return Qs.useSyncExternalStore=t.useSyncExternalStore!==void 0?t.useSyncExternalStore:i,Qs
  })()),
  Ai.exports
}
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kp=(xi||(xi=1,Si.exports=(function(){
  if(vi)return Xs;vi=1;var t=so(),e=Wp(),n=typeof Object.is=="function"?Object.is:function(c,l){
    return c===l&&(c!==0||1/c==1/l)||c!=c&&l!=l
  },r=e.useSyncExternalStore,s=t.useRef,a=t.useEffect,o=t.useMemo,i=t.useDebugValue;return Xs.useSyncExternalStoreWithSelector=function(c,l,d,p,u){
    var f=s(null);if(f.current===null){
      var y={
        hasValue:!1,value:null
      };f.current=y
    }
    else y=f.current;f=o(function(){
      function _(k){
        if(!A){
          if(A=!0,g=k,k=p(k),u!==void 0&&y.hasValue){
            var C=y.value;if(u(C,k))return w=C
          }
          return w=k
        }
        if(C=w,n(g,k))return C;var R=p(k);return u!==void 0&&u(C,R)?(g=k,C):(g=k,w=R)
      }
      var g,w,A=!1,$=d===void 0?null:d;return[function(){
        return _(l())
      },$===null?void 0:function(){
        return _($())
      }]
    },[l,d,p,u]);var m=r(c,f[0],f[1]);return a(function(){
      y.hasValue=!0,y.value=m
    },[m]),i(m),m
  },Xs
})()),Si.exports);
const Gp=ro(Kp),
Zp={
  
},
{
  useDebugValue:Vp
}
=Iu,
{
  useSyncExternalStoreWithSelector:Jp
}
=Gp;
let Ei=!1;
const Yp=t=>t,
Oi=t=>{
  const e=typeof t=="function"?(r=>r?_i(r):_i)(t):t,
  n=(r,s)=>(function(a,o=Yp,i){
    (Zp?"production":void 0)!=="production"&&i&&!Ei&&(Ei=!0);const c=Jp(a.subscribe,a.getState,a.getServerState||a.getInitialState,o,i);return Vp(c),c
  })(e,r,s);
  return Object.assign(n,e),
  n
},
Gt=t=>t?Oi(t):Oi,
rg=Gt(t=>({
  theme:"theme-light",setTheme:e=>t({
    theme:e
  })
})),
sg={
  page:"Home"
},
ag=Gt(t=>({
  productList:null,setProductList:e=>t({
    productList:e
  })
})),
Xp={
  key:"",
  status:404,
  errMsg:"Freelancer API Key is not set."
},
og=Gt(t=>({
  freelancerAPI:Xp,setFreelancerAPI:e=>t({
    freelancerAPI:e
  })
})),
ig=[{
  id:0,sort_id:0,provider:"Gemini",model:"gemini-2.5-flash",key:"",status:404,errMsg:"API Key not set.",providerLogo:"gemini",modelLogo:"gemini-flash",isHidden:!1
},{
  id:1,sort_id:1,provider:"Gemini",model:"gemini-2.5-pro",key:"",status:404,errMsg:"API Key not set.",providerLogo:"gemini",modelLogo:"gemini-pro",isHidden:!1
},{
  id:2,sort_id:2,provider:"ChatGPT",model:"gpt-4o-mini",key:"",status:404,errMsg:"API Key not set.",providerLogo:"chatgpt",modelLogo:"gpt-4o-mini",isHidden:!1
},{
  id:3,sort_id:3,provider:"ChatGPT",model:"gpt-4o",key:"",status:404,errMsg:"API Key not set.",providerLogo:"chatgpt",modelLogo:"gpt-4o",isHidden:!1
},{
  id:4,sort_id:4,provider:"ChatGPT",model:"gpt-4.1-mini",key:"",status:404,errMsg:"API Key not set.",providerLogo:"chatgpt",modelLogo:"gpt-4.1-mini",isHidden:!1
},{
  id:5,sort_id:5,provider:"ChatGPT",model:"gpt-4.1",key:"",status:404,errMsg:"API Key not set.",providerLogo:"chatgpt",modelLogo:"gpt-4.1",isHidden:!1
},{
  id:6,sort_id:7,provider:"groq",model:"llama-3.1-8b-instant",key:"",status:404,errMsg:"API Key not set.",providerLogo:"groq",modelLogo:"llama-3.1",isHidden:!1
},{
  id:7,sort_id:6,provider:"ChatGPT",model:"gpt-5",key:"",status:404,errMsg:"API Key not set.",providerLogo:"chatgpt",modelLogo:"gpt-5",isHidden:!1
}],
cg=(t,e)=>e.find(r=>r.id===t),
Qp={
  id:-1,
  sort_id:0,
  key:"",
  provider:"",
  model:"",
  status:404,
  errMsg:"AI Model and key are not set.",
  providerLogo:"",
  modelLogo:"",
  isHidden:!1
},
lg=Gt(t=>({
  AIModel:Qp,setAIModel:e=>t({
    AIModel:e
  })
})),
ug=Kt({
  isFrontEnabled:ke().nullable(),responseDelaySeconds:xe().min(0),shouldReplyOnlyOnce:ke().nullable(),shouldReplyOnlyNewThreads:ke().nullable(),shouldReplyEmptyMessages:ke().nullable(),answerAsReply:ke().nullable(),enableNotification:ke().nullable(),isAlertEnabled:ke().nullable(),alertId:xe().nullable().optional(),whiteListIds:xe().array().nullable().optional(),blackListIds:xe().array().nullable().optional(),FreelancerName:Ne().min(3,{
    message:"Public name must contain at least 3 characters"
  }),profHeadLine:Ne().min(10,{
    message:"Professional headline must contain at least 3 characters"
  }),profDescription:Ne().min(100,{
    message:"Professional description must contain at least 100 characters"
  }),userPrompt:Ne().min(50,{
    message:"AI agent prompt must contain at least 50 characters"
  }),chatPreferredTone:kn(["auto","professional","polite","formal","casual","inspirational","interested"]),userServices:Ne().array().nullable().optional(),userProducts:Ne().array().nullable().optional(),isStaticResponseEnabled:ke().nullable(),staticResponseText:Ne().nullable().optional()
}).superRefine((t,e)=>{
  t.isStaticResponseEnabled&&(!t.staticResponseText||t.staticResponseText.trim().length<10)&&e.addIssue({
    code:"custom",path:["staticResponseText"],message:"Static response text must contain at least 10 characters when enabled"
  })
}),
dg={
  isFrontEnabled:null,
  responseDelaySeconds:0,
  shouldReplyOnlyOnce:null,
  shouldReplyOnlyNewThreads:null,
  shouldReplyEmptyMessages:null,
  answerAsReply:null,
  enableNotification:!0,
  isAlertEnabled:!0,
  alertId:0,
  whiteListIds:null,
  blackListIds:null,
  FreelancerName:null,
  profHeadLine:null,
  profDescription:"",
  prePrompt:"You are now chatting with a freelancer's client on Freelancer.com.",
  userPrompt:"You are a professional freelance [specialty] assistant, you should inform client that he is chatting with freelancer assistant since freelancer is not currently available to reply however he will get back to client as soon as possible. Also you can answer client if he needs to know about freelancer services or products or expertize based on the freelancer profile and headline and services and products.",
  endPrompt:"Use cleaned-up version of the name for freelancer and client. Respond only with the message text—no extras.",
  chatPreferredTone:"auto",
  userServices:null,
  userProducts:null,
  isStaticResponseEnabled:null,
  staticResponseText:""
},
ef={
  username_api:"",
  username_current:"",
  username_account:"",
  account_id:"",
  account_name:"",
  account_family:"",
  freelancer_details:null,
  email:"",
  clientKeyID:"",
  secretKeyID:"",
  token:"",
  subscriptionStatus:"",
  subscriptionStartDate:"",
  subscriptionExpireDate:"",
  subscriptionPlan:[],
  subscriptionPrice:[],
  lastFDR:""
},
pg=Gt(t=>({
  user:ef,setUser:e=>t({
    user:e
  })
})),
fg=[{
  code:"af",name:"Afrikaans"
},{
  code:"sq",name:"Albanian"
},{
  code:"ar",name:"Arabic"
},{
  code:"hy",name:"Armenian"
},{
  code:"az",name:"Azerbaijani"
},{
  code:"eu",name:"Basque"
},{
  code:"bn",name:"Bengali"
},{
  code:"bs",name:"Bosnian"
},{
  code:"bg",name:"Bulgarian"
},{
  code:"ca",name:"Catalan"
},{
  code:"hr",name:"Croatian"
},{
  code:"cs",name:"Czech"
},{
  code:"da",name:"Danish"
},{
  code:"nl",name:"Dutch"
},{
  code:"en",name:"English"
},{
  code:"eo",name:"Esperanto"
},{
  code:"et",name:"Estonian"
},{
  code:"tl",name:"Filipino"
},{
  code:"fi",name:"Finnish"
},{
  code:"fr",name:"French"
},{
  code:"de",name:"German"
},{
  code:"el",name:"Greek"
},{
  code:"gu",name:"Gujarati"
},{
  code:"ht",name:"Haitian Creole"
},{
  code:"ha",name:"Hausa"
},{
  code:"he",name:"Hebrew"
},{
  code:"hi",name:"Hindi"
},{
  code:"hu",name:"Hungarian"
},{
  code:"is",name:"Icelandic"
},{
  code:"id",name:"Indonesian"
},{
  code:"ga",name:"Irish"
},{
  code:"it",name:"Italian"
},{
  code:"ja",name:"Japanese"
},{
  code:"jw",name:"Javanese"
},{
  code:"kn",name:"Kannada"
},{
  code:"kk",name:"Kazakh"
},{
  code:"km",name:"Khmer"
},{
  code:"ko",name:"Korean"
},{
  code:"ku",name:"Kurdish"
},{
  code:"ky",name:"Kyrgyz"
},{
  code:"lo",name:"Lao"
},{
  code:"la",name:"Latin"
},{
  code:"lv",name:"Latvian"
},{
  code:"lt",name:"Lithuanian"
},{
  code:"lu",name:"Luxembourgish"
},{
  code:"mk",name:"Macedonian"
},{
  code:"ml",name:"Malayalam"
},{
  code:"mn",name:"Mongolian"
},{
  code:"mr",name:"Marathi"
},{
  code:"my",name:"Myanmar"
},{
  code:"ne",name:"Nepali"
},{
  code:"no",name:"Norwegian"
},{
  code:"ny",name:"Nyanja"
},{
  code:"or",name:"Odia"
},{
  code:"ps",name:"Pashto"
},{
  code:"fa",name:"Persian"
},{
  code:"pl",name:"Polish"
},{
  code:"pt",name:"Portuguese"
},{
  code:"pa",name:"Punjabi"
},{
  code:"ro",name:"Romanian"
},{
  code:"ru",name:"Russian"
},{
  code:"sr",name:"Serbian"
},{
  code:"si",name:"Sinhala"
},{
  code:"sk",name:"Slovak"
},{
  code:"sl",name:"Slovenian"
},{
  code:"es",name:"Spanish"
},{
  code:"su",name:"Sundanese"
},{
  code:"sw",name:"Swahili"
},{
  code:"sv",name:"Swedish"
},{
  code:"tg",name:"Tajik"
},{
  code:"ta",name:"Tamil"
},{
  code:"te",name:"Telugu"
},{
  code:"th",name:"Thai"
},{
  code:"tr",name:"Turkish"
},{
  code:"uk",name:"Ukrainian"
},{
  code:"ur",name:"Urdu"
},{
  code:"vi",name:"Vietnamese"
},{
  code:"cy",name:"Welsh"
},{
  code:"xh",name:"Xhosa"
},{
  code:"yi",name:"Yiddish"
},{
  code:"yo",name:"Yoruba"
},{
  code:"zu",name:"Zulu"
}],
tf=[{
  id:0,name:"Alert 1",link:"./static/media/alert(1).mp3"
},{
  id:1,name:"Alert 2",link:"./static/media/alert(2).mp3"
},{
  id:2,name:"Alert 3",link:"./static/media/alert(3).mp3"
},{
  id:3,name:"Alert 4",link:"./static/media/alert(4).mp3"
},{
  id:4,name:"Alert 5",link:"./static/media/alert(5).mp3"
},{
  id:5,name:"Alert 6",link:"./static/media/alert(6).mp3"
},{
  id:6,name:"Alert 7",link:"./static/media/alert(7).mp3"
},{
  id:7,name:"Alert 8",link:"./static/media/alert(8).mp3"
},{
  id:8,name:"Alert 9",link:"./static/media/alert(9).mp3"
},{
  id:9,name:"Alert 10",link:"./static/media/alert(10).mp3"
},{
  id:10,name:"Alert 11",link:"./static/media/alert(11).mp3"
},{
  id:11,name:"Alert 12",link:"./static/media/alert(12).mp3"
},{
  id:12,name:"Alert 13",link:"./static/media/alert(13).mp3"
},{
  id:13,name:"Alert 14",link:"./static/media/alert(14).mp3"
},{
  id:14,name:"Alert 15",link:"./static/media/alert(15).mp3"
},{
  id:15,name:"Alert 16",link:"./static/media/alert(16).mp3"
},{
  id:16,name:"Alert 17",link:"./static/media/alert(17).mp3"
},{
  id:17,name:"Alert 18",link:"./static/media/alert(18).mp3"
},{
  id:18,name:"Alert 19",link:"./static/media/alert(19).mp3"
},{
  id:19,name:"Alert 20",link:"./static/media/alert(20).mp3"
},{
  id:20,name:"Alert 21",link:"./static/media/alert(21).mp3"
},{
  id:21,name:"Alert 22",link:"./static/media/alert(22).mp3"
},{
  id:22,name:"Alert 23",link:"./static/media/alert(23).mp3"
},{
  id:23,name:"Alert 24",link:"./static/media/alert(24).mp3"
},{
  id:24,name:"Alert 25",link:"./static/media/alert(25).mp3"
},{
  id:25,name:"Alert 26",link:"./static/media/alert(26).mp3"
},{
  id:26,name:"Alert 27",link:"./static/media/alert(27).mp3"
},{
  id:27,name:"Alert 28",link:"./static/media/alert(28).mp3"
},{
  id:28,name:"Alert 29",link:"./static/media/alert(29).mp3"
},{
  id:29,name:"Alert 30",link:"./static/media/alert(30).mp3"
},{
  id:30,name:"Alert 31",link:"./static/media/alert(31).mp3"
},{
  id:31,name:"Alert 32",link:"./static/media/alert(32).mp3"
},{
  id:32,name:"Alert 33",link:"./static/media/alert(33).mp3"
},{
  id:33,name:"Alert 34",link:"./static/media/alert(34).mp3"
},{
  id:34,name:"Alert 35",link:"./static/media/alert(35).mp3"
},{
  id:35,name:"Alert 36",link:"./static/media/alert(36).mp3"
},{
  id:36,name:"Alert 37",link:"./static/media/alert(37).mp3"
}],
hg=["fixed","hourly"],
ea=["featured","sealed","nonpublic","fulltime","urgent","qualified","NDA","assisted","pf_only","ip_contract","recruiter","project_management","premium","enterprise"],
mg=Kt({
  query:Ne().nullable(),project_types:kn(["fixed","hourly"]).array().optional(),project_upgrades:kn(["featured","sealed","nonpublic","fulltime","urgent","qualified","NDA","assisted","pf_only","ip_contract"]).array().optional(),min_price:xe().min(0).nullable().optional(),max_price:xe().min(0).nullable().optional(),min_hourly_rate:xe().min(0).nullable().optional(),max_hourly_rate:xe().min(0).nullable().optional(),jobs:xe().array().optional(),project_countries:Ne().array().optional(),languages:Ne().array().optional(),currencies:xe().array().optional(),maxBids:xe().min(0).nullable().optional(),bidOnHireMe:ke().nullable().optional(),bidOnOldProjectsMins:xe().min(0).nullable().optional(),include_query:Ne().array().nullable().optional(),exclude_query:Ne().array().nullable().optional(),include_or_search_query:Ne().array().nullable().optional(),exclude_or_search_query:Ne().array().nullable().optional(),owner_status:Kt({
    exclude_owner_countries:Ne().array().optional(),min_rating:xe().min(0).max(5).nullable().optional(),min_completedProjects:xe().min(0).nullable().optional(),payment_verified:ke().nullable().optional(),identity_verified:ke().nullable().optional(),deposit_made:ke().nullable().optional(),email_verified:ke().nullable().optional(),phone_verified:ke().nullable().optional(),profile_complete:ke().nullable().optional(),hireProbability:xe().min(0).nullable().optional()
  }).optional(),bidOnLocalJobs:ke().nullable().optional()
}),
yg=Kt({
  showToasts:ke(),bid:kn(["autoBidOnly","autoBid&OpenTab","openTabAutoFill","OpenTabOnly"]),bidSound:ke(),alert_id:Ne().optional(),focusOnActiveTab:ke()
}),
nf=Kt({
  project_type:kn(["fixed","hourly"]),minPrice:xe().min(0),maxPrice:xe().min(0),currency_id:xe().positive(),periodDays:xe().min(1),customAmount:kn(["min","max","mean","custom"]),customAmountValue:xe().min(0)
}).refine(t=>t.customAmount!=="custom"||t.customAmountValue!==void 0),
gg=Kt({
  generalPeriodDays:xe().int({
    message:"Only integer numbers are allowed"
  }).min(0).positive(),generalAmount:kn(["min","max","mean"])
}),
_g=Kt({
  milestone_percentage:xe().min(0).max(100),priceConditions:zp(nf),autoBid_delay_seconds:xe().min(0),autobid_interbids_delay:xe().int({
    message:"Only integer numbers are allowed"
  }).min(0),autobid_upgrade_sealed:ke().nullable().optional(),autobid_upgrade_highlight:ke().nullable().optional(),autobid_upgrade_sponsor:ke().nullable().optional(),bid_prompt:Ne().min(50,{
    message:"Bid Prompt must contain at least 50 character(s)"
  }),useAIFallback:ke().nullable().optional(),aiFallbackText:Ne().nullable().optional(),autoBid_selectedProfile_ID:xe().optional()
}),
bg=Kt({
  prompt_owner_greeting:ke().nullable().optional()
}),
wg=Kt({
  daily_limit:xe().int({
    message:"Only integer numbers are allowed"
  }).min(0).positive().nullable().optional(),today_limit_date:Ne().nullable().optional(),dailyAutoBidCount:xe().int({
    message:"Only integer numbers are allowed"
  }).min(0).nullable().optional(),lastAutoBidTimestamp:xe().nullable().optional()
}),
vg={
  query:null,
  or_search_query:!1,
  project_types:[],
  project_upgrades:[],
  min_price:null,
  max_price:null,
  min_hourly_rate:null,
  max_hourly_rate:null,
  jobs:[],
  project_countries:[],
  languages:[],
  currencies:[],
  maxBids:null,
  bidOnHireMe:!1,
  bidOnOldProjectsMins:null,
  include_query:[],
  exclude_query:[],
  include_or_search_query:[],
  exclude_or_search_query:[],
  owner_status:{
    exclude_owner_countries:[],
    min_rating:null,
    min_completedProjects:null,
    payment_verified:null,
    identity_verified:null,
    deposit_made:null,
    email_verified:null,
    phone_verified:null,
    profile_complete:null,
    hireProbability:null
  },
  bidOnLocalJobs:!1
},
xg={
  queryPeriod:1,
  showToasts:!0,
  bid:"openTabAutoFill",
  alert_id:0,
  bidSound:!0,
  focusOnActiveTab:!1
},
Sg={
  milestone_percentage:100,
  priceConditions:[],
  autoBid_delay_seconds:40,
  autobid_interbids_delay:0,
  autobid_upgrade_sealed:!1,
  autobid_upgrade_highlight:!1,
  autobid_upgrade_sponsor:!1,
  bid_initial_instruction:"Please bid on the project with following project title and description. ",
  bid_middle_instruction:" Analyze the provided project title and description to generate a bid, focusing solely on the bid context without additional instructions or unrelated text. Please generate a professional and polite bid statement based on title and description with least 100 characters and the response must be complete, natural text with no TODOs, placeholders, or bracketed hints such as [Your Name], <company>, {insert something}, or any text wrapped in brackets/curly braces. Here is the project title and description: ",
  bid_prompt:"Based on project details, create a concise bid proposal of up to 50 words that encourages the employer to engage and initiate a conversation with me and inspire project owner with a tip that demonstrates my skills to provide solution that project owner is looking for, in a professional English language that maintains a human tone. ",
  useAIFallback:!1,
  aiFallbackText:""
},
Ag={
  autoBid_selectedProfile_ID:-2,
  profiles:[]
},
rf=["porn","xxx","adult video","erotic","nsfw","sex","nude","escort","escorts","camgirl","onlyfans","fetish","bdsm","hentai","stripper","webcam model","adult content","adult website","adult websites","adult entertainment","explicit","sensual","lingerie","masturbat","orgasm","penis","vagina","boob","ass","threesome","milf","dilf"],
Eg=[{
  key:"projectTitle",label:"Project Title"
}],
Og={
  generalPeriodDays:7,
  generalAmount:"mean"
},
kg={
  prompt_owner_greeting:null
},
Tg={
  daily_limit:null,
  today_limit_date:null,
  dailyAutoBidCount:null,
  lastAutoBidTimestamp:0
},
sf={
  autoBids:[],
  totalAutoBids:0,
  totalSuccessAutoBids:0,
  totalFailedAutoBids:0
},
Cg=Gt(t=>({
  autoBidHistory:sf,setAutoBidHistory:e=>t({
    autoBidHistory:e
  })
})),
Rg=Gt(t=>({
  isCustomerLoaded:!1,setCustomerLoaded:e=>t({
    isCustomerLoaded:e
  }),isFreelancerLoaded:!1,setFreelancerLoaded:e=>t({
    isFreelancerLoaded:e
  })
})),
Pg=Gt(t=>({
  browserEncryptKey:{
    key:null,tab_id:0
  },setBrowserEncryptKey:e=>t({
    browserEncryptKey:e
  })
})),
Ig=Gt(t=>({
  startBid:!1,setStartBid:e=>t({
    startBid:e
  })
}));
var ki,
Ti,
Ci;
(function(t){
  t.STRING="STRING",t.NUMBER="NUMBER",t.INTEGER="INTEGER",t.BOOLEAN="BOOLEAN",t.ARRAY="ARRAY",t.OBJECT="OBJECT"
})(ki||(ki={
  
})),
(function(t){
  t.LANGUAGE_UNSPECIFIED="language_unspecified",t.PYTHON="python"
})(Ti||(Ti={
  
})),
(function(t){
  t.OUTCOME_UNSPECIFIED="outcome_unspecified",t.OUTCOME_OK="outcome_ok",t.OUTCOME_FAILED="outcome_failed",t.OUTCOME_DEADLINE_EXCEEDED="outcome_deadline_exceeded"
})(Ci||(Ci={
  
}));
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ri=["user","model","function","system"];
var Pi,
Ii,
Ni,
ji,
wr,
Di,
Mi;
(function(t){
  t.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",t.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",t.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",t.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",t.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT"
})(Pi||(Pi={
  
})),
(function(t){
  t.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",t.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",t.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",t.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",t.BLOCK_NONE="BLOCK_NONE"
})(Ii||(Ii={
  
})),
(function(t){
  t.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",t.NEGLIGIBLE="NEGLIGIBLE",t.LOW="LOW",t.MEDIUM="MEDIUM",t.HIGH="HIGH"
})(Ni||(Ni={
  
})),
(function(t){
  t.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",t.SAFETY="SAFETY",t.OTHER="OTHER"
})(ji||(ji={
  
})),
(function(t){
  t.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",t.STOP="STOP",t.MAX_TOKENS="MAX_TOKENS",t.SAFETY="SAFETY",t.RECITATION="RECITATION",t.LANGUAGE="LANGUAGE",t.OTHER="OTHER"
})(wr||(wr={
  
})),
(function(t){
  t.TASK_TYPE_UNSPECIFIED="TASK_TYPE_UNSPECIFIED",t.RETRIEVAL_QUERY="RETRIEVAL_QUERY",t.RETRIEVAL_DOCUMENT="RETRIEVAL_DOCUMENT",t.SEMANTIC_SIMILARITY="SEMANTIC_SIMILARITY",t.CLASSIFICATION="CLASSIFICATION",t.CLUSTERING="CLUSTERING"
})(Di||(Di={
  
})),
(function(t){
  t.MODE_UNSPECIFIED="MODE_UNSPECIFIED",t.AUTO="AUTO",t.ANY="ANY",t.NONE="NONE"
})(Mi||(Mi={
  
}));
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt extends Error{
  constructor(e){
    super(`[GoogleGenerativeAI Error]: ${e
    }`)
  }
}
class Rn extends nt{
  constructor(e,n){
    super(e),
    this.response=n
  }
}
class Li extends nt{
  constructor(e,n,r,s){
    super(e),
    this.status=n,
    this.statusText=r,
    this.errorDetails=s
  }
}
class wn extends nt{
  
}
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vn;
(function(t){
  t.GENERATE_CONTENT="generateContent",t.STREAM_GENERATE_CONTENT="streamGenerateContent",t.COUNT_TOKENS="countTokens",t.EMBED_CONTENT="embedContent",t.BATCH_EMBED_CONTENTS="batchEmbedContents"
})(vn||(vn={
  
}));
class af{
  constructor(e,n,r,s,a){
    this.model=e,
    this.task=n,
    this.apiKey=r,
    this.stream=s,
    this.requestOptions=a
  }
  toString(){
    var e,
    n;
    const r=((e=this.requestOptions)===null||e===void 0?void 0:e.apiVersion)||"v1beta";
    let s=`${((n=this.requestOptions)===null||n===void 0?void 0:n.baseUrl)||"https://generativelanguage.googleapis.com"
    }/${r
    }/${this.model
    }:${this.task
    }`;
    return this.stream&&(s+="?alt=sse"),
    s
  }
}
async function of(t){
  var e;
  const n=new Headers;
  n.append("Content-Type","application/json"),
  n.append("x-goog-api-client",(function(s){
    const a=[];return s?.apiClient&&a.push(s.apiClient),a.push("genai-js/0.16.1"),a.join(" ")
  })(t.requestOptions)),
  n.append("x-goog-api-key",t.apiKey);
  let r=(e=t.requestOptions)===null||e===void 0?void 0:e.customHeaders;
  if(r){
    if(!(r instanceof Headers))try{
      r=new Headers(r)
    }
    catch(s){
      throw new wn(`unable to convert customHeaders value ${JSON.stringify(r)
      } to Headers: ${s.message
      }`)
    }
    for(const[s,a]of r.entries()){
      if(s==="x-goog-api-key")throw new wn(`Cannot set reserved header name ${s
      }`);
      if(s==="x-goog-api-client")throw new wn(`Header name ${s
      } can only be set using the apiClient field`);
      n.append(s,a)
    }
  }
  return n
}
async function vr(t,e,n,r,s,a={
  
},o=fetch){
  const{
    url:i,
    fetchOptions:c
  }
  =await(async function(l,d,p,u,f,y){
    const m=new af(l,d,p,u,y);return{
      url:m.toString(),fetchOptions:Object.assign(Object.assign({
        
      },cf(y)),{
        method:"POST",headers:await of(m),body:f
      })
    }
  })(t,e,n,r,s,a);
  return(async function(l,d,p=fetch){
    let u;try{
      u=await p(l,d)
    }
    catch(f){
      (function(y,m){
        let _=y;throw y instanceof Li||y instanceof wn||(_=new nt(`Error fetching from ${m.toString()
        }: ${y.message
        }`),_.stack=y.stack),_
      })(f,l)
    }
    return u.ok||await(async function(f,y){
      let m,_="";try{
        const g=await f.json();_=g.error.message,g.error.details&&(_+=` ${JSON.stringify(g.error.details)
        }`,m=g.error.details)
      }
      catch{
        
      }
      throw new Li(`Error fetching from ${y.toString()
      }: [${f.status
      } ${f.statusText
      }] ${_
      }`,f.status,f.statusText,m)
    })(u,l),u
  })(i,c,o)
}
function cf(t){
  const e={
    
  };
  if(t?.signal!==void 0||t?.timeout>=0){
    const n=new AbortController;
    t?.timeout>=0&&setTimeout(()=>n.abort(),t.timeout),
    t?.signal&&t.signal.addEventListener("abort",()=>{
      n.abort()
    }),
    e.signal=n.signal
  }
  return e
}
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function io(t){
  return t.text=()=>{
    if(t.candidates&&t.candidates.length>0){
      if(t.candidates.length,Qr(t.candidates[0]))throw new Rn(`${rn(t)
      }`,t);
      return(function(e){
        var n,r,s,a;const o=[];if(!((r=(n=e.candidates)===null||n===void 0?void 0:n[0].content)===null||r===void 0)&&r.parts)for(const i of(a=(s=e.candidates)===null||s===void 0?void 0:s[0].content)===null||a===void 0?void 0:a.parts)i.text&&o.push(i.text),i.executableCode&&o.push("\n```python\n"+i.executableCode.code+"\n```\n"),i.codeExecutionResult&&o.push("\n```\n"+i.codeExecutionResult.output+"\n```\n");return o.length>0?o.join(""):""
      })(t)
    }
    if(t.promptFeedback)throw new Rn(`Text not available. ${rn(t)
    }`,t);
    return""
  },
  t.functionCall=()=>{
    if(t.candidates&&t.candidates.length>0){
      if(t.candidates.length,Qr(t.candidates[0]))throw new Rn(`${rn(t)
      }`,t);
      return $i(t)[0]
    }
    if(t.promptFeedback)throw new Rn(`Function call not available. ${rn(t)
    }`,t)
  },
  t.functionCalls=()=>{
    if(t.candidates&&t.candidates.length>0){
      if(t.candidates.length,Qr(t.candidates[0]))throw new Rn(`${rn(t)
      }`,t);
      return $i(t)
    }
    if(t.promptFeedback)throw new Rn(`Function call not available. ${rn(t)
    }`,t)
  },
  t
}
function $i(t){
  var e,
  n,
  r,
  s;
  const a=[];
  if(!((n=(e=t.candidates)===null||e===void 0?void 0:e[0].content)===null||n===void 0)&&n.parts)for(const o of(s=(r=t.candidates)===null||r===void 0?void 0:r[0].content)===null||s===void 0?void 0:s.parts)o.functionCall&&a.push(o.functionCall);
  return a.length>0?a:void 0
}
const lf=[wr.RECITATION,wr.SAFETY,wr.LANGUAGE];
function Qr(t){
  return!!t.finishReason&&lf.includes(t.finishReason)
}
function rn(t){
  var e,
  n,
  r;
  let s="";
  if(t.candidates&&t.candidates.length!==0||!t.promptFeedback){
    if(!((r=t.candidates)===null||r===void 0)&&r[0]){
      const a=t.candidates[0];
      Qr(a)&&(s+=`Candidate was blocked due to ${a.finishReason
      }`,a.finishMessage&&(s+=`: ${a.finishMessage
      }`))
    }
  }
  else s+="Response was blocked",
  !((e=t.promptFeedback)===null||e===void 0)&&e.blockReason&&(s+=` due to ${t.promptFeedback.blockReason
  }`),
  !((n=t.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(s+=`: ${t.promptFeedback.blockReasonMessage
  }`);
  return s
}
function Ir(t){
  return this instanceof Ir?(this.v=t,this):new Ir(t)
}
function uf(t,e,n){
  if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");
  var r,
  s=n.apply(t,e||[]),
  a=[];
  return r={
    
  },
  o("next"),
  o("throw"),
  o("return"),
  r[Symbol.asyncIterator]=function(){
    return this
  },
  r;
  function o(p){
    s[p]&&(r[p]=function(u){
      return new Promise(function(f,y){
        a.push([p,u,f,y])>1||i(p,u)
      })
    })
  }
  function i(p,u){
    try{
      (f=s[p](u)).value instanceof Ir?Promise.resolve(f.value.v).then(c,l):d(a[0][2],f)
    }
    catch(y){
      d(a[0][3],y)
    }
    var f
  }
  function c(p){
    i("next",p)
  }
  function l(p){
    i("throw",p)
  }
  function d(p,u){
    p(u),
    a.shift(),
    a.length&&i(a[0][0],a[0][1])
  }
}
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fi=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;
function df(t){
  const e=(function(s){
    const a=s.getReader();return new ReadableStream({
      start(o){
        let i="";return c();function c(){
          return a.read().then(({
            value:l,done:d
          })=>{
            if(d)return i.trim()?void o.error(new nt("Failed to parse stream")):void o.close();i+=l;let p,u=i.match(Fi);for(;u;){
              try{
                p=JSON.parse(u[1])
              }
              catch{
                return void o.error(new nt(`Error parsing JSON response: "${u[1]
                }"`))
              }
              o.enqueue(p),i=i.substring(u[0].length),u=i.match(Fi)
            }
            return c()
          })
        }
      }
    })
  })(t.body.pipeThrough(new TextDecoderStream("utf8",{
    fatal:!0
  }))),
  [n,r]=e.tee();
  return{
    stream:ff(n),
    response:pf(r)
  }
}
async function pf(t){
  const e=[],
  n=t.getReader();
  for(;;){
    const{
      done:r,
      value:s
    }
    =await n.read();
    if(r)return io(hf(e));
    e.push(s)
  }
}
function ff(t){
  return uf(this,arguments,function*(){
    const e=t.getReader();for(;;){
      const{
        value:n,done:r
      }
      =yield Ir(e.read());if(r)break;yield yield Ir(io(n))
    }
  })
}
function hf(t){
  const e=t[t.length-1],
  n={
    promptFeedback:e?.promptFeedback
  };
  for(const r of t){
    if(r.candidates)for(const s of r.candidates){
      const a=s.index;
      if(n.candidates||(n.candidates=[]),n.candidates[a]||(n.candidates[a]={
        index:s.index
      }),n.candidates[a].citationMetadata=s.citationMetadata,n.candidates[a].finishReason=s.finishReason,n.candidates[a].finishMessage=s.finishMessage,n.candidates[a].safetyRatings=s.safetyRatings,s.content&&s.content.parts){
        n.candidates[a].content||(n.candidates[a].content={
          role:s.content.role||"user",parts:[]
        });
        const o={
          
        };
        for(const i of s.content.parts)i.text&&(o.text=i.text),
        i.functionCall&&(o.functionCall=i.functionCall),
        i.executableCode&&(o.executableCode=i.executableCode),
        i.codeExecutionResult&&(o.codeExecutionResult=i.codeExecutionResult),
        Object.keys(o).length===0&&(o.text=""),
        n.candidates[a].content.parts.push(o)
      }
    }
    r.usageMetadata&&(n.usageMetadata=r.usageMetadata)
  }
  return n
}
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $u(t,e,n,r){
  return df(await vr(e,vn.STREAM_GENERATE_CONTENT,t,!0,JSON.stringify(n),r))
}
async function Fu(t,e,n,r){
  const s=await vr(e,vn.GENERATE_CONTENT,t,!1,JSON.stringify(n),r);
  return{
    response:io(await s.json())
  }
}
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uu(t){
  if(t!=null)return typeof t=="string"?{
    role:"system",
    parts:[{
      text:t
    }]
  }
  :t.text?{
    role:"system",
    parts:[t]
  }
  :t.parts?t.role?t:{
    role:"system",
    parts:t.parts
  }
  :void 0
}
function Nr(t){
  let e=[];
  if(typeof t=="string")e=[{
    text:t
  }];
  else for(const n of t)typeof n=="string"?e.push({
    text:n
  }):e.push(n);
  return(function(n){
    const r={
      role:"user",parts:[]
    },s={
      role:"function",parts:[]
    };let a=!1,o=!1;for(const i of n)"functionResponse"in i?(s.parts.push(i),o=!0):(r.parts.push(i),a=!0);if(a&&o)throw new nt("Within a single message, FunctionResponse cannot be mixed with other type of part in the request for sending chat message.");if(!a&&!o)throw new nt("No content is provided for sending chat message.");return a?r:s
  })(e)
}
function Ui(t){
  let e;
  return t.contents?e=t:e={
    contents:[Nr(t)]
  },
  t.systemInstruction&&(e.systemInstruction=Uu(t.systemInstruction)),
  e
}
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bi=["text","inlineData","functionCall","functionResponse","executableCode","codeExecutionResult"],
mf={
  user:["text","inlineData"],
  function:["functionResponse"],
  model:["text","functionCall","executableCode","codeExecutionResult"],
  system:["text"]
};
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yf="SILENT_ERROR";
class gf{
  constructor(e,n,r,s={
    
  }){
    this.model=n,
    this.params=r,
    this._requestOptions=s,
    this._history=[],
    this._sendPromise=Promise.resolve(),
    this._apiKey=e,
    r?.history&&((function(a){
      let o=!1;for(const i of a){
        const{
          role:c,parts:l
        }
        =i;if(!o&&c!=="user")throw new nt(`First content should be with role 'user', got ${c
        }`);if(!Ri.includes(c))throw new nt(`Each item should include role field. Got ${c
        } but valid roles are: ${JSON.stringify(Ri)
        }`);if(!Array.isArray(l))throw new nt("Content should have 'parts' property with an array of Parts");if(l.length===0)throw new nt("Each Content should have at least one part");const d={
          text:0,inlineData:0,functionCall:0,functionResponse:0,fileData:0,executableCode:0,codeExecutionResult:0
        };for(const u of l)for(const f of Bi)f in u&&(d[f]+=1);const p=mf[c];for(const u of Bi)if(!p.includes(u)&&d[u]>0)throw new nt(`Content with role '${c
        }' can't contain '${u
        }' part`);o=!0
      }
    })(r.history),this._history=r.history)
  }
  async getHistory(){
    return await this._sendPromise,
    this._history
  }
  async sendMessage(e,n={
    
  }){
    var r,
    s,
    a,
    o,
    i,
    c;
    await this._sendPromise;
    const l=Nr(e),
    d={
      safetySettings:(r=this.params)===null||r===void 0?void 0:r.safetySettings,
      generationConfig:(s=this.params)===null||s===void 0?void 0:s.generationConfig,
      tools:(a=this.params)===null||a===void 0?void 0:a.tools,
      toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,
      systemInstruction:(i=this.params)===null||i===void 0?void 0:i.systemInstruction,
      cachedContent:(c=this.params)===null||c===void 0?void 0:c.cachedContent,
      contents:[...this._history,l]
    },
    p=Object.assign(Object.assign({
      
    },this._requestOptions),n);
    let u;
    return this._sendPromise=this._sendPromise.then(()=>Fu(this._apiKey,this.model,d,p)).then(f=>{
      var y;if(f.response.candidates&&f.response.candidates.length>0){
        this._history.push(l);const m=Object.assign({
          parts:[],role:"model"
        },(y=f.response.candidates)===null||y===void 0?void 0:y[0].content);this._history.push(m)
      }
      else rn(f.response);u=f
    }),
    await this._sendPromise,
    u
  }
  async sendMessageStream(e,n={
    
  }){
    var r,
    s,
    a,
    o,
    i,
    c;
    await this._sendPromise;
    const l=Nr(e),
    d={
      safetySettings:(r=this.params)===null||r===void 0?void 0:r.safetySettings,
      generationConfig:(s=this.params)===null||s===void 0?void 0:s.generationConfig,
      tools:(a=this.params)===null||a===void 0?void 0:a.tools,
      toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,
      systemInstruction:(i=this.params)===null||i===void 0?void 0:i.systemInstruction,
      cachedContent:(c=this.params)===null||c===void 0?void 0:c.cachedContent,
      contents:[...this._history,l]
    },
    p=Object.assign(Object.assign({
      
    },this._requestOptions),n),
    u=$u(this._apiKey,this.model,d,p);
    return this._sendPromise=this._sendPromise.then(()=>u).catch(f=>{
      throw new Error(yf)
    }).then(f=>f.response).then(f=>{
      if(f.candidates&&f.candidates.length>0){
        this._history.push(l);const y=Object.assign({
          
        },f.candidates[0].content);y.role||(y.role="model"),this._history.push(y)
      }
      else rn(f)
    }).catch(f=>{
      f.message
    }),
    u
  }
}
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qi{
  constructor(e,n,r={
    
  }){
    this.apiKey=e,
    this._requestOptions=r,
    n.model.includes("/")?this.model=n.model:this.model=`models/${n.model
    }`,
    this.generationConfig=n.generationConfig||{
      
    },
    this.safetySettings=n.safetySettings||[],
    this.tools=n.tools,
    this.toolConfig=n.toolConfig,
    this.systemInstruction=Uu(n.systemInstruction),
    this.cachedContent=n.cachedContent
  }
  async generateContent(e,n={
    
  }){
    var r;
    const s=Ui(e),
    a=Object.assign(Object.assign({
      
    },this._requestOptions),n);
    return Fu(this.apiKey,this.model,Object.assign({
      generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(r=this.cachedContent)===null||r===void 0?void 0:r.name
    },s),a)
  }
  async generateContentStream(e,n={
    
  }){
    var r;
    const s=Ui(e),
    a=Object.assign(Object.assign({
      
    },this._requestOptions),n);
    return $u(this.apiKey,this.model,Object.assign({
      generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(r=this.cachedContent)===null||r===void 0?void 0:r.name
    },s),a)
  }
  startChat(e){
    var n;
    return new gf(this.apiKey,this.model,Object.assign({
      generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:(n=this.cachedContent)===null||n===void 0?void 0:n.name
    },e),this._requestOptions)
  }
  async countTokens(e,n={
    
  }){
    const r=(function(a,o){
      var i;let c={
        model:o?.model,generationConfig:o?.generationConfig,safetySettings:o?.safetySettings,tools:o?.tools,toolConfig:o?.toolConfig,systemInstruction:o?.systemInstruction,cachedContent:(i=o?.cachedContent)===null||i===void 0?void 0:i.name,contents:[]
      };const l=a.generateContentRequest!=null;if(a.contents){
        if(l)throw new wn("CountTokensRequest must have one of contents or generateContentRequest, not both.");c.contents=a.contents
      }
      else if(l)c=Object.assign(Object.assign({
        
      },c),a.generateContentRequest);else{
        const d=Nr(a);c.contents=[d]
      }
      return{
        generateContentRequest:c
      }
    })(e,{
      model:this.model,generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,cachedContent:this.cachedContent
    }),
    s=Object.assign(Object.assign({
      
    },this._requestOptions),n);
    return(async function(a,o,i,c){
      return(await vr(o,vn.COUNT_TOKENS,a,!1,JSON.stringify(i),c)).json()
    })(this.apiKey,this.model,r,s)
  }
  async embedContent(e,n={
    
  }){
    const r=(function(a){
      return typeof a=="string"||Array.isArray(a)?{
        content:Nr(a)
      }
      :a
    })(e),
    s=Object.assign(Object.assign({
      
    },this._requestOptions),n);
    return(async function(a,o,i,c){
      return(await vr(o,vn.EMBED_CONTENT,a,!1,JSON.stringify(i),c)).json()
    })(this.apiKey,this.model,r,s)
  }
  async batchEmbedContents(e,n={
    
  }){
    const r=Object.assign(Object.assign({
      
    },this._requestOptions),n);
    return(async function(s,a,o,i){
      const c=o.requests.map(l=>Object.assign(Object.assign({
        
      },l),{
        model:a
      }));return(await vr(a,vn.BATCH_EMBED_CONTENTS,s,!1,JSON.stringify({
        requests:c
      }),i)).json()
    })(this.apiKey,this.model,e,r)
  }
}
/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _f{
  constructor(e){
    this.apiKey=e
  }
  getGenerativeModel(e,n){
    if(!e.model)throw new nt("Must provide a model name. Example: genai.getGenerativeModel({ model: 'my-model-name' })");
    return new qi(this.apiKey,e,n)
  }
  getGenerativeModelFromCachedContent(e,n){
    if(!e.name)throw new wn("Cached content must contain a `name` field.");
    if(!e.model)throw new wn("Cached content must contain a `model` field.");
    const r={
      model:e.model,
      tools:e.tools,
      toolConfig:e.toolConfig,
      systemInstruction:e.systemInstruction,
      cachedContent:e
    };
    return new qi(this.apiKey,r,n)
  }
}
function Bu(t,e){
  return function(){
    return t.apply(e,arguments)
  }
}
const{
  toString:bf
}
=Object.prototype,
{
  getPrototypeOf:co
}
=Object,
{
  iterator:es,
  toStringTag:qu
}
=Symbol,
xs=(ta=Object.create(null),t=>{
  const e=bf.call(t);return ta[e]||(ta[e]=e.slice(8,-1).toLowerCase())
});
var ta;
const Et=t=>(t=t.toLowerCase(),e=>xs(e)===t),
Us=t=>e=>typeof e===t,
{
  isArray:Mn
}
=Array,
Wn=Us("undefined");
function xr(t){
  return t!==null&&!Wn(t)&&t.constructor!==null&&!Wn(t.constructor)&&tt(t.constructor.isBuffer)&&t.constructor.isBuffer(t)
}
const Hi=Et("ArrayBuffer"),
wf=Us("string"),
tt=Us("function"),
zi=Us("number"),
sr=t=>t!==null&&typeof t=="object",
Fr=t=>{
  if(xs(t)!=="object")return!1;
  const e=co(t);
  return!(e!==null&&e!==Object.prototype&&Object.getPrototypeOf(e)!==null||qu in t||es in t)
},
vf=Et("Date"),
xf=Et("File"),
Sf=Et("Blob"),
Af=Et("FileList"),
Ef=Et("URLSearchParams"),
[Of,kf,Tf,Cf]=["ReadableStream","Request","Response","Headers"].map(Et);
function ur(t,e,{
  allOwnKeys:n=!1
}
={
  
}){
  if(t==null)return;
  let r,
  s;
  if(typeof t!="object"&&(t=[t]),Mn(t))for(r=0,s=t.length;r<s;r++)e.call(null,t[r],r,t);
  else{
    if(xr(t))return;
    const a=n?Object.getOwnPropertyNames(t):Object.keys(t),
    o=a.length;
    let i;
    for(r=0;r<o;r++)i=a[r],
    e.call(null,t[i],i,t)
  }
}
function Wi(t,e){
  if(xr(t))return null;
  e=e.toLowerCase();
  const n=Object.keys(t);
  let r,
  s=n.length;
  for(;s-- >0;)if(r=n[s],e===r.toLowerCase())return r;
  return null
}
const _n=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,
Ki=t=>!Wn(t)&&t!==_n,
Rf=(na=typeof Uint8Array<"u"&&co(Uint8Array),t=>na&&t instanceof na);
var na;
const Pf=Et("HTMLFormElement"),
Gi=(({
  hasOwnProperty:t
})=>(e,n)=>t.call(e,n))(Object.prototype),
If=Et("RegExp"),
Zi=(t,e)=>{
  const n=Object.getOwnPropertyDescriptors(t),
  r={
    
  };
  ur(n,(s,a)=>{
    let o;(o=e(s,a,t))!==!1&&(r[a]=o||s)
  }),
  Object.defineProperties(t,r)
},
Nf=Et("AsyncFunction"),
Hu=(Vi=typeof setImmediate=="function",Ji=tt(_n.postMessage),Vi?setImmediate:Ji?(ra=`axios@${Math.random()
}`,Ur=[],_n.addEventListener("message",({
  source:t,data:e
})=>{
  t===_n&&e===ra&&Ur.length&&Ur.shift()()
},!1),t=>{
  Ur.push(t),_n.postMessage(ra,"*")
}):t=>setTimeout(t));
var Vi,
Ji,
ra,
Ur;
const jf=typeof queueMicrotask<"u"?queueMicrotask.bind(_n):typeof process<"u"&&process.nextTick||Hu,
v={
  isArray:Mn,
  isArrayBuffer:Hi,
  isBuffer:xr,
  isFormData:t=>{
    let e;
    return t&&(typeof FormData=="function"&&t instanceof FormData||tt(t.append)&&((e=xs(t))==="formdata"||e==="object"&&tt(t.toString)&&t.toString()==="[object FormData]"))
  },
  isArrayBufferView:function(t){
    let e;
    return e=typeof ArrayBuffer<"u"&&ArrayBuffer.isView?ArrayBuffer.isView(t):t&&t.buffer&&Hi(t.buffer),
    e
  },
  isString:wf,
  isNumber:zi,
  isBoolean:t=>t===!0||t===!1,
  isObject:sr,
  isPlainObject:Fr,
  isEmptyObject:t=>{
    if(!sr(t)||xr(t))return!1;
    try{
      return Object.keys(t).length===0&&Object.getPrototypeOf(t)===Object.prototype
    }
    catch{
      return!1
    }
  },
  isReadableStream:Of,
  isRequest:kf,
  isResponse:Tf,
  isHeaders:Cf,
  isUndefined:Wn,
  isDate:vf,
  isFile:xf,
  isBlob:Sf,
  isRegExp:If,
  isFunction:tt,
  isStream:t=>sr(t)&&tt(t.pipe),
  isURLSearchParams:Ef,
  isTypedArray:Rf,
  isFileList:Af,
  forEach:ur,
  merge:function t(){
    const{
      caseless:e,
      skipUndefined:n
    }
    =Ki(this)&&this||{
      
    },
    r={
      
    },
    s=(a,o)=>{
      const i=e&&Wi(r,o)||o;
      Fr(r[i])&&Fr(a)?r[i]=t(r[i],a):Fr(a)?r[i]=t({
        
      },a):Mn(a)?r[i]=a.slice():n&&Wn(a)||(r[i]=a)
    };
    for(let a=0,o=arguments.length;a<o;a++)arguments[a]&&ur(arguments[a],s);
    return r
  },
  extend:(t,e,n,{
    allOwnKeys:r
  }
  ={
    
  })=>(ur(e,(s,a)=>{
    n&&tt(s)?t[a]=Bu(s,n):t[a]=s
  },{
    allOwnKeys:r
  }),t),
  trim:t=>t.trim?t.trim():t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,""),
  stripBOM:t=>(t.charCodeAt(0)===65279&&(t=t.slice(1)),t),
  inherits:(t,e,n,r)=>{
    t.prototype=Object.create(e.prototype,r),
    t.prototype.constructor=t,
    Object.defineProperty(t,"super",{
      value:e.prototype
    }),
    n&&Object.assign(t.prototype,n)
  },
  toFlatObject:(t,e,n,r)=>{
    let s,
    a,
    o;
    const i={
      
    };
    if(e=e||{
      
    },t==null)return e;
    do{
      for(s=Object.getOwnPropertyNames(t),a=s.length;a-- >0;)o=s[a],
      r&&!r(o,t,e)||i[o]||(e[o]=t[o],i[o]=!0);
      t=n!==!1&&co(t)
    }
    while(t&&(!n||n(t,e))&&t!==Object.prototype);
    return e
  },
  kindOf:xs,
  kindOfTest:Et,
  endsWith:(t,e,n)=>{
    t=String(t),
    (n===void 0||n>t.length)&&(n=t.length),
    n-=e.length;
    const r=t.indexOf(e,n);
    return r!==-1&&r===n
  },
  toArray:t=>{
    if(!t)return null;
    if(Mn(t))return t;
    let e=t.length;
    if(!zi(e))return null;
    const n=new Array(e);
    for(;e-- >0;)n[e]=t[e];
    return n
  },
  forEachEntry:(t,e)=>{
    const n=(t&&t[es]).call(t);
    let r;
    for(;(r=n.next())&&!r.done;){
      const s=r.value;
      e.call(t,s[0],s[1])
    }
  },
  matchAll:(t,e)=>{
    let n;
    const r=[];
    for(;(n=t.exec(e))!==null;)r.push(n);
    return r
  },
  isHTMLForm:Pf,
  hasOwnProperty:Gi,
  hasOwnProp:Gi,
  reduceDescriptors:Zi,
  freezeMethods:t=>{
    Zi(t,(e,n)=>{
      if(tt(t)&&["arguments","caller","callee"].indexOf(n)!==-1)return!1;const r=t[n];tt(r)&&(e.enumerable=!1,"writable"in e?e.writable=!1:e.set||(e.set=()=>{
        throw Error("Can not rewrite read-only method '"+n+"'")
      }))
    })
  },
  toObjectSet:(t,e)=>{
    const n={
      
    },
    r=s=>{
      s.forEach(a=>{
        n[a]=!0
      })
    };
    return Mn(t)?r(t):r(String(t).split(e)),
    n
  },
  toCamelCase:t=>t.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(e,n,r){
    return n.toUpperCase()+r
  }),
  noop:()=>{
    
  },
  toFiniteNumber:(t,e)=>t!=null&&Number.isFinite(t=+t)?t:e,
  findKey:Wi,
  global:_n,
  isContextDefined:Ki,
  isSpecCompliantForm:function(t){
    return!!(t&&tt(t.append)&&t[qu]==="FormData"&&t[es])
  },
  toJSONObject:t=>{
    const e=new Array(10),
    n=(r,s)=>{
      if(sr(r)){
        if(e.indexOf(r)>=0)return;
        if(xr(r))return r;
        if(!("toJSON"in r)){
          e[s]=r;
          const a=Mn(r)?[]:{
            
          };
          return ur(r,(o,i)=>{
            const c=n(o,s+1);!Wn(c)&&(a[i]=c)
          }),
          e[s]=void 0,
          a
        }
      }
      return r
    };
    return n(t,0)
  },
  isAsyncFn:Nf,
  isThenable:t=>t&&(sr(t)||tt(t))&&tt(t.then)&&tt(t.catch),
  setImmediate:Hu,
  asap:jf,
  isIterable:t=>t!=null&&tt(t[es])
};
function te(t,e,n,r,s){
  Error.call(this),
  Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,
  this.message=t,
  this.name="AxiosError",
  e&&(this.code=e),
  n&&(this.config=n),
  r&&(this.request=r),
  s&&(this.response=s,this.status=s.status?s.status:null)
}
v.inherits(te,Error,{
  toJSON:function(){
    return{
      message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:v.toJSONObject(this.config),code:this.code,status:this.status
    }
  }
});
const Yi=te.prototype,
Xi={
  
};
["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(t=>{
  Xi[t]={
    value:t
  }
}),
Object.defineProperties(te,Xi),
Object.defineProperty(Yi,"isAxiosError",{
  value:!0
}),
te.from=(t,e,n,r,s,a)=>{
  const o=Object.create(Yi);
  v.toFlatObject(t,o,function(l){
    return l!==Error.prototype
  },l=>l!=="isAxiosError");
  const i=t&&t.message?t.message:"Error",
  c=e==null&&t?t.code:e;
  return te.call(o,i,c,n,r,s),
  t&&o.cause==null&&Object.defineProperty(o,"cause",{
    value:t,configurable:!0
  }),
  o.name=t&&t.name||"Error",
  a&&Object.assign(o,a),
  o
};
function sa(t){
  return v.isPlainObject(t)||v.isArray(t)
}
function zu(t){
  return v.endsWith(t,"[]")?t.slice(0,-2):t
}
function Qi(t,e,n){
  return t?t.concat(e).map(function(r,s){
    return r=zu(r),!n&&s?"["+r+"]":r
  }).join(n?".":""):e
}
const Df=v.toFlatObject(v,{
  
},null,function(t){
  return/^is[A-Z]/.test(t)
});
function Ss(t,e,n){
  if(!v.isObject(t))throw new TypeError("target must be an object");
  e=e||new FormData;
  const r=(n=v.toFlatObject(n,{
    metaTokens:!0,dots:!1,indexes:!1
  },!1,function(u,f){
    return!v.isUndefined(f[u])
  })).metaTokens,
  s=n.visitor||l,
  a=n.dots,
  o=n.indexes,
  i=(n.Blob||typeof Blob<"u"&&Blob)&&v.isSpecCompliantForm(e);
  if(!v.isFunction(s))throw new TypeError("visitor must be a function");
  function c(u){
    if(u===null)return"";
    if(v.isDate(u))return u.toISOString();
    if(v.isBoolean(u))return u.toString();
    if(!i&&v.isBlob(u))throw new te("Blob is not supported. Use a Buffer instead.");
    return v.isArrayBuffer(u)||v.isTypedArray(u)?i&&typeof Blob=="function"?new Blob([u]):Buffer.from(u):u
  }
  function l(u,f,y){
    let m=u;
    if(u&&!y&&typeof u=="object"){
      if(v.endsWith(f,"{}"))f=r?f:f.slice(0,-2),
      u=JSON.stringify(u);
      else if(v.isArray(u)&&(function(_){
        return v.isArray(_)&&!_.some(sa)
      })(u)||(v.isFileList(u)||v.endsWith(f,"[]"))&&(m=v.toArray(u)))return f=zu(f),
      m.forEach(function(_,g){
        !v.isUndefined(_)&&_!==null&&e.append(o===!0?Qi([f],g,a):o===null?f:f+"[]",c(_))
      }),
      !1
    }
    return!!sa(u)||(e.append(Qi(y,f,a),c(u)),!1)
  }
  const d=[],
  p=Object.assign(Df,{
    defaultVisitor:l,convertValue:c,isVisitable:sa
  });
  if(!v.isObject(t))throw new TypeError("data must be an object");
  return(function u(f,y){
    if(!v.isUndefined(f)){
      if(d.indexOf(f)!==-1)throw Error("Circular reference detected in "+y.join("."));d.push(f),v.forEach(f,function(m,_){
        (!(v.isUndefined(m)||m===null)&&s.call(e,m,v.isString(_)?_.trim():_,y,p))===!0&&u(m,y?y.concat(_):[_])
      }),d.pop()
    }
  })(t),
  e
}
function ec(t){
  const e={
    "!":"%21",
    "'":"%27",
    "(":"%28",
    ")":"%29",
    "~":"%7E",
    "%20":"+",
    "%00":"\0"
  };
  return encodeURIComponent(t).replace(/[!'()~]|%20|%00/g,function(n){
    return e[n]
  })
}
function lo(t,e){
  this._pairs=[],
  t&&Ss(t,this,e)
}
const tc=lo.prototype;
function Mf(t){
  return encodeURIComponent(t).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")
}
function Wu(t,e,n){
  if(!e)return t;
  const r=n&&n.encode||Mf;
  v.isFunction(n)&&(n={
    serialize:n
  });
  const s=n&&n.serialize;
  let a;
  if(a=s?s(e,n):v.isURLSearchParams(e)?e.toString():new lo(e,n).toString(r),a){
    const o=t.indexOf("#");
    o!==-1&&(t=t.slice(0,o)),
    t+=(t.indexOf("?")===-1?"?":"&")+a
  }
  return t
}
tc.append=function(t,e){
  this._pairs.push([t,e])
},
tc.toString=function(t){
  const e=t?function(n){
    return t.call(this,n,ec)
  }
  :ec;
  return this._pairs.map(function(n){
    return e(n[0])+"="+e(n[1])
  },"").join("&")
};
class nc{
  constructor(){
    this.handlers=[]
  }
  use(e,n,r){
    return this.handlers.push({
      fulfilled:e,rejected:n,synchronous:!!r&&r.synchronous,runWhen:r?r.runWhen:null
    }),
    this.handlers.length-1
  }
  eject(e){
    this.handlers[e]&&(this.handlers[e]=null)
  }
  clear(){
    this.handlers&&(this.handlers=[])
  }
  forEach(e){
    v.forEach(this.handlers,function(n){
      n!==null&&e(n)
    })
  }
}
const Ku={
  silentJSONParsing:!0,
  forcedJSONParsing:!0,
  clarifyTimeoutError:!1
},
Lf={
  isBrowser:!0,
  classes:{
    URLSearchParams:typeof URLSearchParams<"u"?URLSearchParams:lo,
    FormData:typeof FormData<"u"?FormData:null,
    Blob:typeof Blob<"u"?Blob:null
  },
  protocols:["http","https","file","blob","url","data"]
},
uo=typeof window<"u"&&typeof document<"u",
Fa=typeof navigator=="object"&&navigator||void 0,
$f=uo&&(!Fa||["ReactNative","NativeScript","NS"].indexOf(Fa.product)<0),
Ff=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",
Uf=uo&&window.location.href||"http://localhost",
Ze={
  ...Object.freeze(Object.defineProperty({
    __proto__:null,hasBrowserEnv:uo,hasStandardBrowserEnv:$f,hasStandardBrowserWebWorkerEnv:Ff,navigator:Fa,origin:Uf
  },Symbol.toStringTag,{
    value:"Module"
  })),
  ...Lf
};
function Gu(t){
  function e(n,r,s,a){
    let o=n[a++];
    if(o==="__proto__")return!0;
    const i=Number.isFinite(+o),
    c=a>=n.length;
    return o=!o&&v.isArray(s)?s.length:o,
    c?(v.hasOwnProp(s,o)?s[o]=[s[o],r]:s[o]=r,!i):(s[o]&&v.isObject(s[o])||(s[o]=[]),e(n,r,s[o],a)&&v.isArray(s[o])&&(s[o]=(function(l){
      const d={
        
      },p=Object.keys(l);let u;const f=p.length;let y;for(u=0;u<f;u++)y=p[u],d[y]=l[y];return d
    })(s[o])),!i)
  }
  if(v.isFormData(t)&&v.isFunction(t.entries)){
    const n={
      
    };
    return v.forEachEntry(t,(r,s)=>{
      e((function(a){
        return v.matchAll(/\w+|\[(\w*)]/g,a).map(o=>o[0]==="[]"?"":o[1]||o[0])
      })(r),s,n,0)
    }),
    n
  }
  return null
}
const Mr={
  transitional:Ku,
  adapter:["xhr","http","fetch"],
  transformRequest:[function(t,e){
    const n=e.getContentType()||"",r=n.indexOf("application/json")>-1,s=v.isObject(t);if(s&&v.isHTMLForm(t)&&(t=new FormData(t)),v.isFormData(t))return r?JSON.stringify(Gu(t)):t;if(v.isArrayBuffer(t)||v.isBuffer(t)||v.isStream(t)||v.isFile(t)||v.isBlob(t)||v.isReadableStream(t))return t;if(v.isArrayBufferView(t))return t.buffer;if(v.isURLSearchParams(t))return e.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),t.toString();let a;if(s){
      if(n.indexOf("application/x-www-form-urlencoded")>-1)return(function(o,i){
        return Ss(o,new Ze.classes.URLSearchParams,{
          visitor:function(c,l,d,p){
            return Ze.isNode&&v.isBuffer(c)?(this.append(l,c.toString("base64")),!1):p.defaultVisitor.apply(this,arguments)
          },...i
        })
      })(t,this.formSerializer).toString();if((a=v.isFileList(t))||n.indexOf("multipart/form-data")>-1){
        const o=this.env&&this.env.FormData;return Ss(a?{
          "files[]":t
        }
        :t,o&&new o,this.formSerializer)
      }
    }
    return s||r?(e.setContentType("application/json",!1),(function(o,i,c){
      if(v.isString(o))try{
        return(i||JSON.parse)(o),v.trim(o)
      }
      catch(l){
        if(l.name!=="SyntaxError")throw l
      }
      return(c||JSON.stringify)(o)
    })(t)):t
  }],
  transformResponse:[function(t){
    const e=this.transitional||Mr.transitional,n=e&&e.forcedJSONParsing,r=this.responseType==="json";if(v.isResponse(t)||v.isReadableStream(t))return t;if(t&&v.isString(t)&&(n&&!this.responseType||r)){
      const s=!(e&&e.silentJSONParsing)&&r;try{
        return JSON.parse(t,this.parseReviver)
      }
      catch(a){
        if(s)throw a.name==="SyntaxError"?te.from(a,te.ERR_BAD_RESPONSE,this,null,this.response):a
      }
    }
    return t
  }],
  timeout:0,
  xsrfCookieName:"XSRF-TOKEN",
  xsrfHeaderName:"X-XSRF-TOKEN",
  maxContentLength:-1,
  maxBodyLength:-1,
  env:{
    FormData:Ze.classes.FormData,
    Blob:Ze.classes.Blob
  },
  validateStatus:function(t){
    return t>=200&&t<300
  },
  headers:{
    common:{
      Accept:"application/json, text/plain, */*",
      "Content-Type":void 0
    }
  }
};
v.forEach(["delete","get","head","post","put","patch"],t=>{
  Mr.headers[t]={
    
  }
});
const Bf=v.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),
rc=Symbol("internals");
function ar(t){
  return t&&String(t).trim().toLowerCase()
}
function ts(t){
  return t===!1||t==null?t:v.isArray(t)?t.map(ts):String(t)
}
function aa(t,e,n,r,s){
  return v.isFunction(r)?r.call(this,e,n):(s&&(e=n),v.isString(e)?v.isString(r)?e.indexOf(r)!==-1:v.isRegExp(r)?r.test(e):void 0:void 0)
}
let rt=class{
  constructor(t){
    t&&this.set(t)
  }
  set(t,e,n){
    const r=this;
    function s(o,i,c){
      const l=ar(i);
      if(!l)throw new Error("header name must be a non-empty string");
      const d=v.findKey(r,l);
      (!d||r[d]===void 0||c===!0||c===void 0&&r[d]!==!1)&&(r[d||i]=ts(o))
    }
    const a=(o,i)=>v.forEach(o,(c,l)=>s(c,l,i));
    if(v.isPlainObject(t)||t instanceof this.constructor)a(t,e);
    else if(v.isString(t)&&(t=t.trim())&&!(o=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(o.trim()))(t))a((o=>{
      const i={
        
      };let c,l,d;return o&&o.split(`
`).forEach(function(p){
        d=p.indexOf(":"),c=p.substring(0,d).trim().toLowerCase(),l=p.substring(d+1).trim(),!c||i[c]&&Bf[c]||(c==="set-cookie"?i[c]?i[c].push(l):i[c]=[l]:i[c]=i[c]?i[c]+", "+l:l)
      }),i
    })(t),e);
    else if(v.isObject(t)&&v.isIterable(t)){
      let o,
      i,
      c={
        
      };
      for(const l of t){
        if(!v.isArray(l))throw TypeError("Object iterator must return a key-value pair");
        c[i=l[0]]=(o=c[i])?v.isArray(o)?[...o,l[1]]:[o,l[1]]:l[1]
      }
      a(c,e)
    }
    else t!=null&&s(e,t,n);
    return this
  }
  get(t,e){
    if(t=ar(t)){
      const n=v.findKey(this,t);
      if(n){
        const r=this[n];
        if(!e)return r;
        if(e===!0)return(function(s){
          const a=Object.create(null),o=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let i;for(;i=o.exec(s);)a[i[1]]=i[2];return a
        })(r);
        if(v.isFunction(e))return e.call(this,r,n);
        if(v.isRegExp(e))return e.exec(r);
        throw new TypeError("parser must be boolean|regexp|function")
      }
    }
  }
  has(t,e){
    if(t=ar(t)){
      const n=v.findKey(this,t);
      return!(!n||this[n]===void 0||e&&!aa(0,this[n],n,e))
    }
    return!1
  }
  delete(t,e){
    const n=this;
    let r=!1;
    function s(a){
      if(a=ar(a)){
        const o=v.findKey(n,a);
        !o||e&&!aa(0,n[o],o,e)||(delete n[o],r=!0)
      }
    }
    return v.isArray(t)?t.forEach(s):s(t),
    r
  }
  clear(t){
    const e=Object.keys(this);
    let n=e.length,
    r=!1;
    for(;n--;){
      const s=e[n];
      t&&!aa(0,this[s],s,t,!0)||(delete this[s],r=!0)
    }
    return r
  }
  normalize(t){
    const e=this,
    n={
      
    };
    return v.forEach(this,(r,s)=>{
      const a=v.findKey(n,s);if(a)return e[a]=ts(r),void delete e[s];const o=t?(function(i){
        return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(c,l,d)=>l.toUpperCase()+d)
      })(s):String(s).trim();o!==s&&delete e[s],e[o]=ts(r),n[o]=!0
    }),
    this
  }
  concat(...t){
    return this.constructor.concat(this,...t)
  }
  toJSON(t){
    const e=Object.create(null);
    return v.forEach(this,(n,r)=>{
      n!=null&&n!==!1&&(e[r]=t&&v.isArray(n)?n.join(", "):n)
    }),
    e
  }
  [Symbol.iterator](){
    return Object.entries(this.toJSON())[Symbol.iterator]()
  }
  toString(){
    return Object.entries(this.toJSON()).map(([t,e])=>t+": "+e).join(`
`)
  }
  getSetCookie(){
    return this.get("set-cookie")||[]
  }
  get[Symbol.toStringTag](){
    return"AxiosHeaders"
  }
  static from(t){
    return t instanceof this?t:new this(t)
  }
  static concat(t,...e){
    const n=new this(t);
    return e.forEach(r=>n.set(r)),
    n
  }
  static accessor(t){
    const e=(this[rc]=this[rc]={
      accessors:{
        
      }
    }).accessors,
    n=this.prototype;
    function r(s){
      const a=ar(s);
      e[a]||((function(o,i){
        const c=v.toCamelCase(" "+i);["get","set","has"].forEach(l=>{
          Object.defineProperty(o,l+c,{
            value:function(d,p,u){
              return this[l].call(this,i,d,p,u)
            },configurable:!0
          })
        })
      })(n,s),e[a]=!0)
    }
    return v.isArray(t)?t.forEach(r):r(t),
    this
  }
};
function oa(t,e){
  const n=this||Mr,
  r=e||n,
  s=rt.from(r.headers);
  let a=r.data;
  return v.forEach(t,function(o){
    a=o.call(n,a,s.normalize(),e?e.status:void 0)
  }),
  s.normalize(),
  a
}
function Zu(t){
  return!(!t||!t.__CANCEL__)
}
function Yn(t,e,n){
  te.call(this,t??"canceled",te.ERR_CANCELED,e,n),
  this.name="CanceledError"
}
function Vu(t,e,n){
  const r=n.config.validateStatus;
  n.status&&r&&!r(n.status)?e(new te("Request failed with status code "+n.status,[te.ERR_BAD_REQUEST,te.ERR_BAD_RESPONSE][Math.floor(n.status/100)-4],n.config,n.request,n)):t(n)
}
rt.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]),
v.reduceDescriptors(rt.prototype,({
  value:t
},e)=>{
  let n=e[0].toUpperCase()+e.slice(1);return{
    get:()=>t,set(r){
      this[n]=r
    }
  }
}),
v.freezeMethods(rt),
v.inherits(Yn,te,{
  __CANCEL__:!0
});
const As=(t,e,n=3)=>{
  let r=0;
  const s=(function(a,o){
    a=a||10;const i=new Array(a),c=new Array(a);let l,d=0,p=0;return o=o!==void 0?o:1e3,function(u){
      const f=Date.now(),y=c[p];l||(l=f),i[d]=u,c[d]=f;let m=p,_=0;for(;m!==d;)_+=i[m++],m%=a;if(d=(d+1)%a,d===p&&(p=(p+1)%a),f-l<o)return;const g=y&&f-y;return g?Math.round(1e3*_/g):void 0
    }
  })(50,250);
  return(function(a,o){
    let i,c,l=0,d=1e3/o;const p=(u,f=Date.now())=>{
      l=f,i=null,c&&(clearTimeout(c),c=null),a(...u)
    };return[(...u)=>{
      const f=Date.now(),y=f-l;y>=d?p(u,f):(i=u,c||(c=setTimeout(()=>{
        c=null,p(i)
      },d-y)))
    },()=>i&&p(i)]
  })(a=>{
    const o=a.loaded,i=a.lengthComputable?a.total:void 0,c=o-r,l=s(c);r=o,t({
      loaded:o,total:i,progress:i?o/i:void 0,bytes:c,rate:l||void 0,estimated:l&&i&&o<=i?(i-o)/l:void 0,event:a,lengthComputable:i!=null,[e?"download":"upload"]:!0
    })
  },n)
},
sc=(t,e)=>{
  const n=t!=null;
  return[r=>e[0]({
    lengthComputable:n,total:t,loaded:r
  }),e[1]]
},
ac=t=>(...e)=>v.asap(()=>t(...e)),
qf=Ze.hasStandardBrowserEnv?((t,e)=>n=>(n=new URL(n,Ze.origin),t.protocol===n.protocol&&t.host===n.host&&(e||t.port===n.port)))(new URL(Ze.origin),Ze.navigator&&/(msie|trident)/i.test(Ze.navigator.userAgent)):()=>!0,
Hf=Ze.hasStandardBrowserEnv?{
  write(t,e,n,r,s,a){
    const o=[t+"="+encodeURIComponent(e)];
    v.isNumber(n)&&o.push("expires="+new Date(n).toGMTString()),
    v.isString(r)&&o.push("path="+r),
    v.isString(s)&&o.push("domain="+s),
    a===!0&&o.push("secure"),
    document.cookie=o.join("; ")
  },
  read(t){
    const e=document.cookie.match(new RegExp("(^|;\\s*)("+t+")=([^;]*)"));
    return e?decodeURIComponent(e[3]):null
  },
  remove(t){
    this.write(t,"",Date.now()-864e5)
  }
}
:{
  write(){
    
  },
  read:()=>null,
  remove(){
    
  }
};
function Ju(t,e,n){
  let r=!/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
  return t&&(r||n==0)?(function(s,a){
    return a?s.replace(/\/?\/$/,"")+"/"+a.replace(/^\/+/,""):s
  })(t,e):e
}
const oc=t=>t instanceof rt?{
  ...t
}
:t;
function Tn(t,e){
  e=e||{
    
  };
  const n={
    
  };
  function r(l,d,p,u){
    return v.isPlainObject(l)&&v.isPlainObject(d)?v.merge.call({
      caseless:u
    },l,d):v.isPlainObject(d)?v.merge({
      
    },d):v.isArray(d)?d.slice():d
  }
  function s(l,d,p,u){
    return v.isUndefined(d)?v.isUndefined(l)?void 0:r(void 0,l,0,u):r(l,d,0,u)
  }
  function a(l,d){
    if(!v.isUndefined(d))return r(void 0,d)
  }
  function o(l,d){
    return v.isUndefined(d)?v.isUndefined(l)?void 0:r(void 0,l):r(void 0,d)
  }
  function i(l,d,p){
    return p in e?r(l,d):p in t?r(void 0,l):void 0
  }
  const c={
    url:a,
    method:a,
    data:a,
    baseURL:o,
    transformRequest:o,
    transformResponse:o,
    paramsSerializer:o,
    timeout:o,
    timeoutMessage:o,
    withCredentials:o,
    withXSRFToken:o,
    adapter:o,
    responseType:o,
    xsrfCookieName:o,
    xsrfHeaderName:o,
    onUploadProgress:o,
    onDownloadProgress:o,
    decompress:o,
    maxContentLength:o,
    maxBodyLength:o,
    beforeRedirect:o,
    transport:o,
    httpAgent:o,
    httpsAgent:o,
    cancelToken:o,
    socketPath:o,
    responseEncoding:o,
    validateStatus:i,
    headers:(l,d,p)=>s(oc(l),oc(d),0,!0)
  };
  return v.forEach(Object.keys({
    ...t,...e
  }),function(l){
    const d=c[l]||s,p=d(t[l],e[l],l);v.isUndefined(p)&&d!==i||(n[l]=p)
  }),
  n
}
const Yu=t=>{
  const e=Tn({
    
  },t);
  let{
    data:n,
    withXSRFToken:r,
    xsrfHeaderName:s,
    xsrfCookieName:a,
    headers:o,
    auth:i
  }
  =e;
  if(e.headers=o=rt.from(o),e.url=Wu(Ju(e.baseURL,e.url,e.allowAbsoluteUrls),t.params,t.paramsSerializer),i&&o.set("Authorization","Basic "+btoa((i.username||"")+":"+(i.password?unescape(encodeURIComponent(i.password)):""))),v.isFormData(n)){
    if(Ze.hasStandardBrowserEnv||Ze.hasStandardBrowserWebWorkerEnv)o.setContentType(void 0);
    else if(v.isFunction(n.getHeaders)){
      const c=n.getHeaders(),
      l=["content-type","content-length"];
      Object.entries(c).forEach(([d,p])=>{
        l.includes(d.toLowerCase())&&o.set(d,p)
      })
    }
  }
  if(Ze.hasStandardBrowserEnv&&(r&&v.isFunction(r)&&(r=r(e)),r||r!==!1&&qf(e.url))){
    const c=s&&a&&Hf.read(a);
    c&&o.set(s,c)
  }
  return e
},
zf=typeof XMLHttpRequest<"u"&&function(t){
  return new Promise(function(e,n){
    const r=Yu(t);let s=r.data;const a=rt.from(r.headers).normalize();let o,i,c,l,d,{
      responseType:p,onUploadProgress:u,onDownloadProgress:f
    }
    =r;function y(){
      l&&l(),d&&d(),r.cancelToken&&r.cancelToken.unsubscribe(o),r.signal&&r.signal.removeEventListener("abort",o)
    }
    let m=new XMLHttpRequest;function _(){
      if(!m)return;const w=rt.from("getAllResponseHeaders"in m&&m.getAllResponseHeaders());Vu(function(A){
        e(A),y()
      },function(A){
        n(A),y()
      },{
        data:p&&p!=="text"&&p!=="json"?m.response:m.responseText,status:m.status,statusText:m.statusText,headers:w,config:t,request:m
      }),m=null
    }
    m.open(r.method.toUpperCase(),r.url,!0),m.timeout=r.timeout,"onloadend"in m?m.onloadend=_:m.onreadystatechange=function(){
      m&&m.readyState===4&&(m.status!==0||m.responseURL&&m.responseURL.indexOf("file:")===0)&&setTimeout(_)
    },m.onabort=function(){
      m&&(n(new te("Request aborted",te.ECONNABORTED,t,m)),m=null)
    },m.onerror=function(w){
      const A=new te(w&&w.message?w.message:"Network Error",te.ERR_NETWORK,t,m);A.event=w||null,n(A),m=null
    },m.ontimeout=function(){
      let w=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const A=r.transitional||Ku;r.timeoutErrorMessage&&(w=r.timeoutErrorMessage),n(new te(w,A.clarifyTimeoutError?te.ETIMEDOUT:te.ECONNABORTED,t,m)),m=null
    },s===void 0&&a.setContentType(null),"setRequestHeader"in m&&v.forEach(a.toJSON(),function(w,A){
      m.setRequestHeader(A,w)
    }),v.isUndefined(r.withCredentials)||(m.withCredentials=!!r.withCredentials),p&&p!=="json"&&(m.responseType=r.responseType),f&&([c,d]=As(f,!0),m.addEventListener("progress",c)),u&&m.upload&&([i,l]=As(u),m.upload.addEventListener("progress",i),m.upload.addEventListener("loadend",l)),(r.cancelToken||r.signal)&&(o=w=>{
      m&&(n(!w||w.type?new Yn(null,t,m):w),m.abort(),m=null)
    },r.cancelToken&&r.cancelToken.subscribe(o),r.signal&&(r.signal.aborted?o():r.signal.addEventListener("abort",o)));const g=(function(w){
      const A=/^([-+\w]{1,25})(:?\/\/|:)/.exec(w);return A&&A[1]||""
    })(r.url);g&&Ze.protocols.indexOf(g)===-1?n(new te("Unsupported protocol "+g+":",te.ERR_BAD_REQUEST,t)):m.send(s||null)
  })
},
Wf=(t,e)=>{
  const{
    length:n
  }
  =t=t?t.filter(Boolean):[];
  if(e||n){
    let r,
    s=new AbortController;
    const a=function(l){
      if(!r){
        r=!0,
        i();
        const d=l instanceof Error?l:this.reason;
        s.abort(d instanceof te?d:new Yn(d instanceof Error?d.message:d))
      }
    };
    let o=e&&setTimeout(()=>{
      o=null,a(new te(`timeout ${e
      } of ms exceeded`,te.ETIMEDOUT))
    },e);
    const i=()=>{
      t&&(o&&clearTimeout(o),o=null,t.forEach(l=>{
        l.unsubscribe?l.unsubscribe(a):l.removeEventListener("abort",a)
      }),t=null)
    };
    t.forEach(l=>l.addEventListener("abort",a));
    const{
      signal:c
    }
    =s;
    return c.unsubscribe=()=>v.asap(i),
    c
  }
},
Kf=function*(t,e){
  let n=t.byteLength;
  if(n<e)return void(yield t);
  let r,
  s=0;
  for(;s<n;)r=s+e,
  yield t.slice(s,r),
  s=r
},
Gf=async function*(t){
  if(t[Symbol.asyncIterator])return void(yield*t);
  const e=t.getReader();
  try{
    for(;;){
      const{
        done:n,
        value:r
      }
      =await e.read();
      if(n)break;
      yield r
    }
  }
  finally{
    await e.cancel()
  }
},
ic=(t,e,n,r)=>{
  const s=(async function*(c,l){
    for await(const d of Gf(c))yield*Kf(d,l)
  })(t,e);
  let a,
  o=0,
  i=c=>{
    a||(a=!0,r&&r(c))
  };
  return new ReadableStream({
    async pull(c){
      try{
        const{
          done:l,value:d
        }
        =await s.next();if(l)return i(),void c.close();let p=d.byteLength;if(n){
          let u=o+=p;n(u)
        }
        c.enqueue(new Uint8Array(d))
      }
      catch(l){
        throw i(l),l
      }
    },cancel:c=>(i(c),s.return())
  },{
    highWaterMark:2
  })
},
{
  isFunction:Br
}
=v,
Zf=(({
  Request:t,Response:e
})=>({
  Request:t,Response:e
}))(v.global),
{
  ReadableStream:cc,
  TextEncoder:lc
}
=v.global,
uc=(t,...e)=>{
  try{
    return!!t(...e)
  }
  catch{
    return!1
  }
},
Vf=t=>{
  t=v.merge.call({
    skipUndefined:!0
  },Zf,t);
  const{
    fetch:e,
    Request:n,
    Response:r
  }
  =t,
  s=e?Br(e):typeof fetch=="function",
  a=Br(n),
  o=Br(r);
  if(!s)return!1;
  const i=s&&Br(cc),
  c=s&&(typeof lc=="function"?(l=new lc,y=>l.encode(y)):async y=>new Uint8Array(await new n(y).arrayBuffer()));
  var l;
  const d=a&&i&&uc(()=>{
    let y=!1;const m=new n(Ze.origin,{
      body:new cc,method:"POST",get duplex(){
        return y=!0,"half"
      }
    }).headers.has("Content-Type");return y&&!m
  }),
  p=o&&i&&uc(()=>v.isReadableStream(new r("").body)),
  u={
    stream:p&&(y=>y.body)
  };
  s&&["text","arrayBuffer","blob","formData","stream"].forEach(y=>{
    !u[y]&&(u[y]=(m,_)=>{
      let g=m&&m[y];if(g)return g.call(m);throw new te(`Response type '${y
      }' is not supported`,te.ERR_NOT_SUPPORT,_)
    })
  });
  const f=async(y,m)=>{
    const _=v.toFiniteNumber(y.getContentLength());
    return _??(async g=>g==null?0:v.isBlob(g)?g.size:v.isSpecCompliantForm(g)?(await new n(Ze.origin,{
      method:"POST",body:g
    }).arrayBuffer()).byteLength:v.isArrayBufferView(g)||v.isArrayBuffer(g)?g.byteLength:(v.isURLSearchParams(g)&&(g+=""),v.isString(g)?(await c(g)).byteLength:void 0))(m)
  };
  return async y=>{
    let{
      url:m,
      method:_,
      data:g,
      signal:w,
      cancelToken:A,
      timeout:$,
      onDownloadProgress:k,
      onUploadProgress:C,
      responseType:R,
      headers:B,
      withCredentials:z="same-origin",
      fetchOptions:L
    }
    =Yu(y),
    S=e||fetch;
    R=R?(R+"").toLowerCase():"text";
    let D=Wf([w,A&&A.toAbortSignal()],$),
    re=null;
    const H=D&&D.unsubscribe&&(()=>{
      D.unsubscribe()
    });
    let Ee;
    try{
      if(C&&d&&_!=="get"&&_!=="head"&&(Ee=await f(B,g))!==0){
        let Y,
        M=new n(m,{
          method:"POST",body:g,duplex:"half"
        });
        if(v.isFormData(g)&&(Y=M.headers.get("content-type"))&&B.setContentType(Y),M.body){
          const[ee,K]=sc(Ee,As(ac(C)));
          g=ic(M.body,65536,ee,K)
        }
      }
      v.isString(z)||(z=z?"include":"omit");
      const ge=a&&"credentials"in n.prototype,
      Q={
        ...L,
        signal:D,
        method:_.toUpperCase(),
        headers:B.normalize().toJSON(),
        body:g,
        duplex:"half",
        credentials:ge?z:void 0
      };
      re=a&&new n(m,Q);
      let b=await(a?S(re,L):S(m,Q));
      const T=p&&(R==="stream"||R==="response");
      if(p&&(k||T&&H)){
        const Y={
          
        };
        ["status","statusText","headers"].forEach(me=>{
          Y[me]=b[me]
        });
        const M=v.toFiniteNumber(b.headers.get("content-length")),
        [ee,K]=k&&sc(M,As(ac(k),!0))||[];
        b=new r(ic(b.body,65536,ee,()=>{
          K&&K(),H&&H()
        }),Y)
      }
      R=R||"text";
      let se=await u[v.findKey(u,R)||"text"](b,y);
      return!T&&H&&H(),
      await new Promise((Y,M)=>{
        Vu(Y,M,{
          data:se,headers:rt.from(b.headers),status:b.status,statusText:b.statusText,config:y,request:re
        })
      })
    }
    catch(ge){
      throw H&&H(),
      ge&&ge.name==="TypeError"&&/Load failed|fetch/i.test(ge.message)?Object.assign(new te("Network Error",te.ERR_NETWORK,y,re),{
        cause:ge.cause||ge
      }):te.from(ge,ge&&ge.code,y,re)
    }
  }
},
Jf=new Map,
Xu=t=>{
  let e=t?t.env:{
    
  };
  const{
    fetch:n,
    Request:r,
    Response:s
  }
  =e,
  a=[r,s,n];
  let o,
  i,
  c=a.length,
  l=Jf;
  for(;c--;)o=a[c],
  i=l.get(o),
  i===void 0&&l.set(o,i=c?new Map:Vf(e)),
  l=i;
  return i
};
Xu();
const Qu={
  http:null,
  xhr:zf,
  fetch:{
    get:Xu
  }
};
v.forEach(Qu,(t,e)=>{
  if(t){
    try{
      Object.defineProperty(t,"name",{
        value:e
      })
    }
    catch{
      
    }
    Object.defineProperty(t,"adapterName",{
      value:e
    })
  }
});
const dc=t=>`- ${t
}`,
Yf=t=>v.isFunction(t)||t===null||t===!1,
ed=(t,e)=>{
  t=v.isArray(t)?t:[t];
  const{
    length:n
  }
  =t;
  let r,
  s;
  const a={
    
  };
  for(let o=0;o<n;o++){
    let i;
    if(r=t[o],s=r,!Yf(r)&&(s=Qu[(i=String(r)).toLowerCase()],s===void 0))throw new te(`Unknown adapter '${i
    }'`);
    if(s&&(v.isFunction(s)||(s=s.get(e))))break;
    a[i||"#"+o]=s
  }
  if(!s){
    const o=Object.entries(a).map(([i,c])=>`adapter ${i
    } `+(c===!1?"is not supported by the environment":"is not available in the build"));
    throw new te("There is no suitable adapter to dispatch the request "+(n?o.length>1?`since :
`+o.map(dc).join(`
`):" "+dc(o[0]):"as no adapter specified"),"ERR_NOT_SUPPORT")
  }
  return s
};
function ia(t){
  if(t.cancelToken&&t.cancelToken.throwIfRequested(),t.signal&&t.signal.aborted)throw new Yn(null,t)
}
function pc(t){
  return ia(t),
  t.headers=rt.from(t.headers),
  t.data=oa.call(t,t.transformRequest),
  ["post","put","patch"].indexOf(t.method)!==-1&&t.headers.setContentType("application/x-www-form-urlencoded",!1),
  ed(t.adapter||Mr.adapter,t)(t).then(function(e){
    return ia(t),e.data=oa.call(t,t.transformResponse,e),e.headers=rt.from(e.headers),e
  },function(e){
    return Zu(e)||(ia(t),e&&e.response&&(e.response.data=oa.call(t,t.transformResponse,e.response),e.response.headers=rt.from(e.response.headers))),Promise.reject(e)
  })
}
const td="1.12.2",
Es={
  
};
["object","boolean","number","function","string","symbol"].forEach((t,e)=>{
  Es[t]=function(n){
    return typeof n===t||"a"+(e<1?"n ":" ")+t
  }
});
const fc={
  
};
Es.transitional=function(t,e,n){
  return(r,s,a)=>{
    if(t===!1)throw new te((function(o,i){
      return"[Axios v"+td+"] Transitional option '"+o+"'"+i+(n?". "+n:"")
    })(s," has been removed"+(e?" in "+e:"")),te.ERR_DEPRECATED);
    return e&&!fc[s]&&(fc[s]=!0),
    !t||t(r,s,a)
  }
},
Es.spelling=function(t){
  return(e,n)=>!0
};
const ns={
  assertOptions:function(t,e,n){
    if(typeof t!="object")throw new te("options must be an object",te.ERR_BAD_OPTION_VALUE);
    const r=Object.keys(t);
    let s=r.length;
    for(;s-- >0;){
      const a=r[s],
      o=e[a];
      if(o){
        const i=t[a],
        c=i===void 0||o(i,a,t);
        if(c!==!0)throw new te("option "+a+" must be "+c,te.ERR_BAD_OPTION_VALUE);
        continue
      }
      if(n!==!0)throw new te("Unknown option "+a,te.ERR_BAD_OPTION)
    }
  },
  validators:Es
},
Pt=ns.validators;
let xn=class{
  constructor(t){
    this.defaults=t||{
      
    },
    this.interceptors={
      request:new nc,
      response:new nc
    }
  }
  async request(t,e){
    try{
      return await this._request(t,e)
    }
    catch(n){
      if(n instanceof Error){
        let r={
          
        };
        Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;
        const s=r.stack?r.stack.replace(/^.+\n/,""):"";
        try{
          n.stack?s&&!String(n.stack).endsWith(s.replace(/^.+\n.+\n/,""))&&(n.stack+=`
`+s):n.stack=s
        }
        catch{
          
        }
      }
      throw n
    }
  }
  _request(t,e){
    typeof t=="string"?(e=e||{
      
    }).url=t:e=t||{
      
    },
    e=Tn(this.defaults,e);
    const{
      transitional:n,
      paramsSerializer:r,
      headers:s
    }
    =e;
    n!==void 0&&ns.assertOptions(n,{
      silentJSONParsing:Pt.transitional(Pt.boolean),forcedJSONParsing:Pt.transitional(Pt.boolean),clarifyTimeoutError:Pt.transitional(Pt.boolean)
    },!1),
    r!=null&&(v.isFunction(r)?e.paramsSerializer={
      serialize:r
    }
    :ns.assertOptions(r,{
      encode:Pt.function,serialize:Pt.function
    },!0)),
    e.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?e.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:e.allowAbsoluteUrls=!0),
    ns.assertOptions(e,{
      baseUrl:Pt.spelling("baseURL"),withXsrfToken:Pt.spelling("withXSRFToken")
    },!0),
    e.method=(e.method||this.defaults.method||"get").toLowerCase();
    let a=s&&v.merge(s.common,s[e.method]);
    s&&v.forEach(["delete","get","head","post","put","patch","common"],f=>{
      delete s[f]
    }),
    e.headers=rt.concat(a,s);
    const o=[];
    let i=!0;
    this.interceptors.request.forEach(function(f){
      typeof f.runWhen=="function"&&f.runWhen(e)===!1||(i=i&&f.synchronous,o.unshift(f.fulfilled,f.rejected))
    });
    const c=[];
    let l;
    this.interceptors.response.forEach(function(f){
      c.push(f.fulfilled,f.rejected)
    });
    let d,
    p=0;
    if(!i){
      const f=[pc.bind(this),void 0];
      for(f.unshift(...o),f.push(...c),d=f.length,l=Promise.resolve(e);p<d;)l=l.then(f[p++],f[p++]);
      return l
    }
    d=o.length;
    let u=e;
    for(;p<d;){
      const f=o[p++],
      y=o[p++];
      try{
        u=f(u)
      }
      catch(m){
        y.call(this,m);
        break
      }
    }
    try{
      l=pc.call(this,u)
    }
    catch(f){
      return Promise.reject(f)
    }
    for(p=0,d=c.length;p<d;)l=l.then(c[p++],c[p++]);
    return l
  }
  getUri(t){
    return Wu(Ju((t=Tn(this.defaults,t)).baseURL,t.url,t.allowAbsoluteUrls),t.params,t.paramsSerializer)
  }
};
v.forEach(["delete","get","head","options"],function(t){
  xn.prototype[t]=function(e,n){
    return this.request(Tn(n||{
      
    },{
      method:t,url:e,data:(n||{
        
      }).data
    }))
  }
}),
v.forEach(["post","put","patch"],function(t){
  function e(n){
    return function(r,s,a){
      return this.request(Tn(a||{
        
      },{
        method:t,headers:n?{
          "Content-Type":"multipart/form-data"
        }
        :{
          
        },url:r,data:s
      }))
    }
  }
  xn.prototype[t]=e(),xn.prototype[t+"Form"]=e(!0)
});
const Ua={
  Continue:100,
  SwitchingProtocols:101,
  Processing:102,
  EarlyHints:103,
  Ok:200,
  Created:201,
  Accepted:202,
  NonAuthoritativeInformation:203,
  NoContent:204,
  ResetContent:205,
  PartialContent:206,
  MultiStatus:207,
  AlreadyReported:208,
  ImUsed:226,
  MultipleChoices:300,
  MovedPermanently:301,
  Found:302,
  SeeOther:303,
  NotModified:304,
  UseProxy:305,
  Unused:306,
  TemporaryRedirect:307,
  PermanentRedirect:308,
  BadRequest:400,
  Unauthorized:401,
  PaymentRequired:402,
  Forbidden:403,
  NotFound:404,
  MethodNotAllowed:405,
  NotAcceptable:406,
  ProxyAuthenticationRequired:407,
  RequestTimeout:408,
  Conflict:409,
  Gone:410,
  LengthRequired:411,
  PreconditionFailed:412,
  PayloadTooLarge:413,
  UriTooLong:414,
  UnsupportedMediaType:415,
  RangeNotSatisfiable:416,
  ExpectationFailed:417,
  ImATeapot:418,
  MisdirectedRequest:421,
  UnprocessableEntity:422,
  Locked:423,
  FailedDependency:424,
  TooEarly:425,
  UpgradeRequired:426,
  PreconditionRequired:428,
  TooManyRequests:429,
  RequestHeaderFieldsTooLarge:431,
  UnavailableForLegalReasons:451,
  InternalServerError:500,
  NotImplemented:501,
  BadGateway:502,
  ServiceUnavailable:503,
  GatewayTimeout:504,
  HttpVersionNotSupported:505,
  VariantAlsoNegotiates:506,
  InsufficientStorage:507,
  LoopDetected:508,
  NotExtended:510,
  NetworkAuthenticationRequired:511
};
Object.entries(Ua).forEach(([t,e])=>{
  Ua[e]=t
});
const be=(function t(e){
  const n=new xn(e),r=Bu(xn.prototype.request,n);return v.extend(r,xn.prototype,n,{
    allOwnKeys:!0
  }),v.extend(r,n,null,{
    allOwnKeys:!0
  }),r.create=function(s){
    return t(Tn(e,s))
  },r
})(Mr);
be.Axios=xn,
be.CanceledError=Yn,
be.CancelToken=class nd{
  constructor(e){
    if(typeof e!="function")throw new TypeError("executor must be a function.");
    let n;
    this.promise=new Promise(function(s){
      n=s
    });
    const r=this;
    this.promise.then(s=>{
      if(!r._listeners)return;let a=r._listeners.length;for(;a-- >0;)r._listeners[a](s);r._listeners=null
    }),
    this.promise.then=s=>{
      let a;
      const o=new Promise(i=>{
        r.subscribe(i),a=i
      }).then(s);
      return o.cancel=function(){
        r.unsubscribe(a)
      },
      o
    },
    e(function(s,a,o){
      r.reason||(r.reason=new Yn(s,a,o),n(r.reason))
    })
  }
  throwIfRequested(){
    if(this.reason)throw this.reason
  }
  subscribe(e){
    this.reason?e(this.reason):this._listeners?this._listeners.push(e):this._listeners=[e]
  }
  unsubscribe(e){
    if(!this._listeners)return;
    const n=this._listeners.indexOf(e);
    n!==-1&&this._listeners.splice(n,1)
  }
  toAbortSignal(){
    const e=new AbortController,
    n=r=>{
      e.abort(r)
    };
    return this.subscribe(n),
    e.signal.unsubscribe=()=>this.unsubscribe(n),
    e.signal
  }
  static source(){
    let e;
    return{
      token:new nd(function(n){
        e=n
      }),
      cancel:e
    }
  }
},
be.isCancel=Zu,
be.VERSION=td,
be.toFormData=Ss,
be.AxiosError=te,
be.Cancel=be.CanceledError,
be.all=function(t){
  return Promise.all(t)
},
be.spread=function(t){
  return function(e){
    return t.apply(null,e)
  }
},
be.isAxiosError=function(t){
  return v.isObject(t)&&t.isAxiosError===!0
},
be.mergeConfig=Tn,
be.AxiosHeaders=rt,
be.formToJSON=t=>Gu(v.isHTMLForm(t)?new FormData(t):t),
be.getAdapter=ed,
be.HttpStatusCode=Ua,
be.default=be;
const{
  Axios:Ng,
  AxiosError:Ot,
  CanceledError:jg,
  isCancel:Dg,
  CancelToken:Mg,
  VERSION:Lg,
  all:$g,
  Cancel:Fg,
  isAxiosError:Ug,
  spread:Bg,
  toFormData:qg,
  AxiosHeaders:Hg,
  HttpStatusCode:zg,
  formToJSON:Wg,
  getAdapter:Kg,
  mergeConfig:Gg
}
=be,
Ba="RFC3986",
qa={
  RFC1738:t=>String(t).replace(/%20/g,"+"),
  RFC3986:t=>String(t)
},
Xf=Array.isArray,
It=(()=>{
  const t=[];for(let e=0;e<256;++e)t.push("%"+((e<16?"0":"")+e.toString(16)).toUpperCase());return t
})(),
ca=1024;
function hc(t,e){
  if(Xf(t)){
    const n=[];
    for(let r=0;r<t.length;r+=1)n.push(e(t[r]));
    return n
  }
  return e(t)
}
const Qf=Object.prototype.hasOwnProperty,
mc={
  brackets:t=>String(t)+"[]",
  comma:"comma",
  indices:(t,e)=>String(t)+"["+e+"]",
  repeat:t=>String(t)
},
Nt=Array.isArray,
eh=Array.prototype.push,
rd=function(t,e){
  eh.apply(t,Nt(e)?e:[e])
},
th=Date.prototype.toISOString,
Be={
  addQueryPrefix:!1,
  allowDots:!1,
  allowEmptyArrays:!1,
  arrayFormat:"indices",
  charset:"utf-8",
  charsetSentinel:!1,
  delimiter:"&",
  encode:!0,
  encodeDotInKeys:!1,
  encoder:(t,e,n,r,s)=>{
    if(t.length===0)return t;
    let a=t;
    if(typeof t=="symbol"?a=Symbol.prototype.toString.call(t):typeof t!="string"&&(a=String(t)),n==="iso-8859-1")return escape(a).replace(/%u[0-9a-f]{4}/gi,function(i){
      return"%26%23"+parseInt(i.slice(2),16)+"%3B"
    });
    let o="";
    for(let i=0;i<a.length;i+=ca){
      const c=a.length>=ca?a.slice(i,i+ca):a,
      l=[];
      for(let d=0;d<c.length;++d){
        let p=c.charCodeAt(d);
        p===45||p===46||p===95||p===126||p>=48&&p<=57||p>=65&&p<=90||p>=97&&p<=122||s==="RFC1738"&&(p===40||p===41)?l[l.length]=c.charAt(d):p<128?l[l.length]=It[p]:p<2048?l[l.length]=It[192|p>>6]+It[128|63&p]:p<55296||p>=57344?l[l.length]=It[224|p>>12]+It[128|p>>6&63]+It[128|63&p]:(d+=1,p=65536+((1023&p)<<10|1023&c.charCodeAt(d)),l[l.length]=It[240|p>>18]+It[128|p>>12&63]+It[128|p>>6&63]+It[128|63&p])
      }
      o+=l.join("")
    }
    return o
  },
  encodeValuesOnly:!1,
  format:Ba,
  formatter:qa[Ba],
  indices:!1,
  serializeDate:t=>th.call(t),
  skipNulls:!1,
  strictNullHandling:!1
},
la={
  
};
function sd(t,e,n,r,s,a,o,i,c,l,d,p,u,f,y,m,_,g){
  let w=t,
  A=g,
  $=0,
  k=!1;
  for(;(A=A.get(la))!==void 0&&!k;){
    const S=A.get(t);
    if($+=1,S!==void 0){
      if(S===$)throw new RangeError("Cyclic object value");
      k=!0
    }
    A.get(la)===void 0&&($=0)
  }
  if(typeof l=="function"?w=l(e,w):w instanceof Date?w=u?.(w):n==="comma"&&Nt(w)&&(w=hc(w,function(S){
    return S instanceof Date?u?.(S):S
  })),w===null){
    if(a)return c&&!m?c(e,Be.encoder,_,"key",f):e;
    w=""
  }
  if(typeof(C=w)=="string"||typeof C=="number"||typeof C=="boolean"||typeof C=="symbol"||typeof C=="bigint"||(function(S){
    return!(!S||typeof S!="object"||!(S.constructor&&S.constructor.isBuffer&&S.constructor.isBuffer(S)))
  })(w)){
    if(c){
      const S=m?e:c(e,Be.encoder,_,"key",f);
      return[y?.(S)+"="+y?.(c(w,Be.encoder,_,"value",f))]
    }
    return[y?.(e)+"="+y?.(String(w))]
  }
  var C;
  const R=[];
  if(w===void 0)return R;
  let B;
  if(n==="comma"&&Nt(w))m&&c&&(w=hc(w,c)),
  B=[{
    value:w.length>0?w.join(",")||null:void 0
  }];
  else if(Nt(l))B=l;
  else{
    const S=Object.keys(w);
    B=d?S.sort(d):S
  }
  const z=i?String(e).replace(/\./g,"%2E"):String(e),
  L=r&&Nt(w)&&w.length===1?z+"[]":z;
  if(s&&Nt(w)&&w.length===0)return L+"[]";
  for(let S=0;S<B.length;++S){
    const D=B[S],
    re=typeof D=="object"&&D.value!==void 0?D.value:w[D];
    if(o&&re===null)continue;
    const H=p&&i?D.replace(/\./g,"%2E"):D,
    Ee=Nt(w)?typeof n=="function"?n(L,H):L:L+(p?"."+H:"["+H+"]");
    g.set(t,$);
    const ge=new WeakMap;
    ge.set(la,g),
    rd(R,sd(re,Ee,n,r,s,a,o,i,n==="comma"&&m&&Nt(w)?null:c,l,d,p,u,f,y,m,_,ge))
  }
  return R
}
function nh(t,e={
  
}){
  let n=t;
  const r=(function(u=Be){
    if(u.allowEmptyArrays!==void 0&&typeof u.allowEmptyArrays!="boolean")throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");if(u.encodeDotInKeys!==void 0&&typeof u.encodeDotInKeys!="boolean")throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");if(u.encoder!==null&&u.encoder!==void 0&&typeof u.encoder!="function")throw new TypeError("Encoder has to be a function.");const f=u.charset||Be.charset;if(u.charset!==void 0&&u.charset!=="utf-8"&&u.charset!=="iso-8859-1")throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");let y=Ba;if(u.format!==void 0){
      if(!Qf.call(qa,u.format))throw new TypeError("Unknown format option provided.");y=u.format
    }
    const m=qa[y];let _,g=Be.filter;if((typeof u.filter=="function"||Nt(u.filter))&&(g=u.filter),_=u.arrayFormat&&u.arrayFormat in mc?u.arrayFormat:"indices"in u?u.indices?"indices":"repeat":Be.arrayFormat,"commaRoundTrip"in u&&typeof u.commaRoundTrip!="boolean")throw new TypeError("`commaRoundTrip` must be a boolean, or absent");const w=u.allowDots===void 0?!!u.encodeDotInKeys==1||Be.allowDots:!!u.allowDots;return{
      addQueryPrefix:typeof u.addQueryPrefix=="boolean"?u.addQueryPrefix:Be.addQueryPrefix,allowDots:w,allowEmptyArrays:typeof u.allowEmptyArrays=="boolean"?!!u.allowEmptyArrays:Be.allowEmptyArrays,arrayFormat:_,charset:f,charsetSentinel:typeof u.charsetSentinel=="boolean"?u.charsetSentinel:Be.charsetSentinel,commaRoundTrip:!!u.commaRoundTrip,delimiter:u.delimiter===void 0?Be.delimiter:u.delimiter,encode:typeof u.encode=="boolean"?u.encode:Be.encode,encodeDotInKeys:typeof u.encodeDotInKeys=="boolean"?u.encodeDotInKeys:Be.encodeDotInKeys,encoder:typeof u.encoder=="function"?u.encoder:Be.encoder,encodeValuesOnly:typeof u.encodeValuesOnly=="boolean"?u.encodeValuesOnly:Be.encodeValuesOnly,filter:g,format:y,formatter:m,serializeDate:typeof u.serializeDate=="function"?u.serializeDate:Be.serializeDate,skipNulls:typeof u.skipNulls=="boolean"?u.skipNulls:Be.skipNulls,sort:typeof u.sort=="function"?u.sort:null,strictNullHandling:typeof u.strictNullHandling=="boolean"?u.strictNullHandling:Be.strictNullHandling
    }
  })(e);
  let s,
  a;
  typeof r.filter=="function"?(a=r.filter,n=a("",n)):Nt(r.filter)&&(a=r.filter,s=a);
  const o=[];
  if(typeof n!="object"||n===null)return"";
  const i=mc[r.arrayFormat],
  c=i==="comma"&&r.commaRoundTrip;
  s||(s=Object.keys(n)),
  r.sort&&s.sort(r.sort);
  const l=new WeakMap;
  for(let u=0;u<s.length;++u){
    const f=s[u];
    r.skipNulls&&n[f]===null||rd(o,sd(n[f],f,i,c,r.allowEmptyArrays,r.strictNullHandling,r.skipNulls,r.encodeDotInKeys,r.encode?r.encoder:null,r.filter,r.sort,r.allowDots,r.serializeDate,r.format,r.formatter,r.encodeValuesOnly,r.charset,l))
  }
  const d=o.join(r.delimiter);
  let p=r.addQueryPrefix===!0?"?":"";
  return r.charsetSentinel&&(r.charset==="iso-8859-1"?p+="utf8=%26%2310003%3B&":p+="utf8=%E2%9C%93&"),
  d.length>0?p+d:""
}
const Ln="4.104.0";
let dr,
ad,
od,
Ha,
id,
cd,
ld,
ud,
dd,
yc=!1;
class rh{
  constructor(e){
    this.body=e
  }
  get[Symbol.toStringTag](){
    return"MultipartBody"
  }
}
const pd=()=>{
  dr||(function(t,e={
    auto:!1
  }){
    if(yc)throw new Error(`you must \`import 'openai/shims/${t.kind
    }'\` before importing anything else from openai`);if(dr)throw new Error(`can't \`import 'openai/shims/${t.kind
    }'\` after \`import 'openai/shims/${dr
    }'\``);yc=e.auto,dr=t.kind,ad=t.fetch,od=t.FormData,Ha=t.File,id=t.ReadableStream,cd=t.getMultipartRequestOptions,ld=t.getDefaultAgent,ud=t.fileFromPath,dd=t.isFsReadStream
  })((function({
    manuallyImported:t
  }
  ={
    
  }){
    const e=t?"You may need to use polyfills":"Add one of these imports before your first `import … from 'openai'`:\n- `import 'openai/shims/node'` (if you're running on Node)\n- `import 'openai/shims/web'` (otherwise)\n";let n,r,s,a;try{
      n=fetch,r=Request,s=Response,a=Headers
    }
    catch(o){
      throw new Error(`this environment is missing the following Web Fetch API type: ${o.message
      }. ${e
      }`)
    }
    return{
      kind:"web",fetch:n,Request:r,Response:s,Headers:a,FormData:typeof FormData<"u"?FormData:class{
        constructor(){
          throw new Error(`file uploads aren't supported in this environment yet as 'FormData' is undefined. ${e
          }`)
        }
      },Blob:typeof Blob<"u"?Blob:class{
        constructor(){
          throw new Error(`file uploads aren't supported in this environment yet as 'Blob' is undefined. ${e
          }`)
        }
      },File:typeof File<"u"?File:class{
        constructor(){
          throw new Error(`file uploads aren't supported in this environment yet as 'File' is undefined. ${e
          }`)
        }
      },ReadableStream:typeof ReadableStream<"u"?ReadableStream:class{
        constructor(){
          throw new Error(`streaming isn't supported in this environment yet as 'ReadableStream' is undefined. ${e
          }`)
        }
      },getMultipartRequestOptions:async(o,i)=>({
        ...i,body:new rh(o)
      }),getDefaultAgent:o=>{
        
      },fileFromPath:()=>{
        throw new Error("The `fileFromPath` function is only supported in Node. See the README for more details: https://www.github.com/openai/openai-node#file-uploads")
      },isFsReadStream:o=>!1
    }
  })(),{
    auto:!0
  })
};
pd();
class G extends Error{
  
}
let at=class za extends G{
  constructor(e,n,r,s){
    super(`${za.makeMessage(e,n,r)
    }`),
    this.status=e,
    this.headers=s,
    this.request_id=s?.["x-request-id"],
    this.error=n;
    const a=n;
    this.code=a?.code,
    this.param=a?.param,
    this.type=a?.type
  }
  static makeMessage(e,n,r){
    const s=n?.message?typeof n.message=="string"?n.message:JSON.stringify(n.message):n?JSON.stringify(n):r;
    return e&&s?`${e
    } ${s
    }`:e?`${e
    } status code (no body)`:s||"(no status code or body)"
  }
  static generate(e,n,r,s){
    if(!e||!s)return new Bs({
      message:r,cause:Ka(n)
    });
    const a=n?.error;
    return e===400?new fd(e,a,r,s):e===401?new hd(e,a,r,s):e===403?new md(e,a,r,s):e===404?new yd(e,a,r,s):e===409?new gd(e,a,r,s):e===422?new _d(e,a,r,s):e===429?new bd(e,a,r,s):e>=500?new wd(e,a,r,s):new za(e,a,r,s)
  }
};
class mt extends at{
  constructor({
    message:e
  }
  ={
    
  }){
    super(void 0,void 0,e||"Request was aborted.",void 0)
  }
}
class Bs extends at{
  constructor({
    message:e,cause:n
  }){
    super(void 0,void 0,e||"Connection error.",void 0),
    n&&(this.cause=n)
  }
}
class po extends Bs{
  constructor({
    message:e
  }
  ={
    
  }){
    super({
      message:e??"Request timed out."
    })
  }
}
class fd extends at{
  
}
class hd extends at{
  
}
class md extends at{
  
}
class yd extends at{
  
}
class gd extends at{
  
}
class _d extends at{
  
}
class bd extends at{
  
}
class wd extends at{
  
}
class vd extends G{
  constructor(){
    super("Could not parse response content as the length limit was reached")
  }
}
class xd extends G{
  constructor(){
    super("Could not parse response content as the request was rejected by the content filter")
  }
}
var ut,
qr=function(t,e,n,r,s){
  if(r==="m")throw new TypeError("Private method is not writable");
  if(r==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");
  if(typeof e=="function"?t!==e||!s:!e.has(t))throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return r==="a"?s.call(t,n):s?s.value=n:e.set(t,n),
  n
},
yn=function(t,e,n,r){
  if(n==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");
  if(typeof e=="function"?t!==e||!r:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n==="m"?r:n==="a"?r.call(t):r?r.value:e.get(t)
};
class Os{
  constructor(){
    ut.set(this,void 0),
    this.buffer=new Uint8Array,
    qr(this,ut,null,"f")
  }
  decode(e){
    if(e==null)return[];
    const n=e instanceof ArrayBuffer?new Uint8Array(e):typeof e=="string"?new TextEncoder().encode(e):e;
    let r=new Uint8Array(this.buffer.length+n.length);
    r.set(this.buffer),
    r.set(n,this.buffer.length),
    this.buffer=r;
    const s=[];
    let a;
    for(;(a=sh(this.buffer,yn(this,ut,"f")))!=null;){
      if(a.carriage&&yn(this,ut,"f")==null){
        qr(this,ut,a.index,"f");
        continue
      }
      if(yn(this,ut,"f")!=null&&(a.index!==yn(this,ut,"f")+1||a.carriage)){
        s.push(this.decodeText(this.buffer.slice(0,yn(this,ut,"f")-1))),
        this.buffer=this.buffer.slice(yn(this,ut,"f")),
        qr(this,ut,null,"f");
        continue
      }
      const o=yn(this,ut,"f")!==null?a.preceding-1:a.preceding,
      i=this.decodeText(this.buffer.slice(0,o));
      s.push(i),
      this.buffer=this.buffer.slice(a.index),
      qr(this,ut,null,"f")
    }
    return s
  }
  decodeText(e){
    if(e==null)return"";
    if(typeof e=="string")return e;
    if(typeof Buffer<"u"){
      if(e instanceof Buffer)return e.toString();
      if(e instanceof Uint8Array)return Buffer.from(e).toString();
      throw new G(`Unexpected: received non-Uint8Array (${e.constructor.name
      }) stream chunk in an environment with a global "Buffer" defined, which this library assumes to be Node. Please report this error.`)
    }
    if(typeof TextDecoder<"u"){
      if(e instanceof Uint8Array||e instanceof ArrayBuffer)return this.textDecoder??(this.textDecoder=new TextDecoder("utf8")),
      this.textDecoder.decode(e);
      throw new G(`Unexpected: received non-Uint8Array/ArrayBuffer (${e.constructor.name
      }) in a web platform. Please report this error.`)
    }
    throw new G("Unexpected: neither Buffer nor TextDecoder are available as globals. Please report this error.")
  }
  flush(){
    return this.buffer.length?this.decode(`
`):[]
  }
}
function sh(t,e){
  for(let n=e??0;n<t.length;n++){
    if(t[n]===10)return{
      preceding:n,
      index:n+1,
      carriage:!1
    };
    if(t[n]===13)return{
      preceding:n,
      index:n+1,
      carriage:!0
    }
  }
  return null
}
function ah(t){
  for(let e=0;e<t.length-1;e++){
    if(t[e]===10&&t[e+1]===10||t[e]===13&&t[e+1]===13)return e+2;
    if(t[e]===13&&t[e+1]===10&&e+3<t.length&&t[e+2]===13&&t[e+3]===10)return e+4
  }
  return-1
}
function gc(t){
  if(t[Symbol.asyncIterator])return t;
  const e=t.getReader();
  return{
    async next(){
      try{
        const n=await e.read();
        return n?.done&&e.releaseLock(),
        n
      }
      catch(n){
        throw e.releaseLock(),
        n
      }
    },
    async return(){
      const n=e.cancel();
      return e.releaseLock(),
      await n,
      {
        done:!0,
        value:void 0
      }
    },
    [Symbol.asyncIterator](){
      return this
    }
  }
}
ut=new WeakMap,
Os.NEWLINE_CHARS=new Set([`
`,"\r"]),
Os.NEWLINE_REGEXP=/\r\n|[\n\r]/g;
class Mt{
  constructor(e,n){
    this.iterator=e,
    this.controller=n
  }
  static fromSSEResponse(e,n){
    let r=!1;
    return new Mt(async function*(){
      if(r)throw new Error("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");r=!0;let s=!1;try{
        for await(const a of(async function*(o,i){
          if(!o.body)throw i.abort(),new G("Attempted to iterate over a response with no body");const c=new oh,l=new Os,d=gc(o.body);for await(const p of(async function*(u){
            let f=new Uint8Array;for await(const y of u){
              if(y==null)continue;const m=y instanceof ArrayBuffer?new Uint8Array(y):typeof y=="string"?new TextEncoder().encode(y):y;let _,g=new Uint8Array(f.length+m.length);for(g.set(f),g.set(m,f.length),f=g;(_=ah(f))!==-1;)yield f.slice(0,_),f=f.slice(_)
            }
            f.length>0&&(yield f)
          })(d))for(const u of l.decode(p)){
            const f=c.decode(u);f&&(yield f)
          }
          for(const p of l.flush()){
            const u=c.decode(p);u&&(yield u)
          }
        })(e,n))if(!s)if(a.data.startsWith("[DONE]"))s=!0;else if(a.event===null||a.event.startsWith("response.")||a.event.startsWith("transcript.")){
          let o;try{
            o=JSON.parse(a.data)
          }
          catch(i){
            throw i
          }
          if(o&&o.error)throw new at(void 0,o.error,void 0,Rd(e.headers));yield o
        }
        else{
          let o;try{
            o=JSON.parse(a.data)
          }
          catch(i){
            throw i
          }
          if(a.event=="error")throw new at(void 0,o.error,o.message,void 0);yield{
            event:a.event,data:o
          }
        }
        s=!0
      }
      catch(a){
        if(a instanceof Error&&a.name==="AbortError")return;throw a
      }
      finally{
        s||n.abort()
      }
    },n)
  }
  static fromReadableStream(e,n){
    let r=!1;
    return new Mt(async function*(){
      if(r)throw new Error("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");r=!0;let s=!1;try{
        for await(const a of(async function*(){
          const o=new Os,i=gc(e);for await(const c of i)for(const l of o.decode(c))yield l;for(const c of o.flush())yield c
        })())s||a&&(yield JSON.parse(a));s=!0
      }
      catch(a){
        if(a instanceof Error&&a.name==="AbortError")return;throw a
      }
      finally{
        s||n.abort()
      }
    },n)
  }
  [Symbol.asyncIterator](){
    return this.iterator()
  }
  tee(){
    const e=[],
    n=[],
    r=this.iterator(),
    s=a=>({
      next:()=>{
        if(a.length===0){
          const o=r.next();e.push(o),n.push(o)
        }
        return a.shift()
      }
    });
    return[new Mt(()=>s(e),this.controller),new Mt(()=>s(n),this.controller)]
  }
  toReadableStream(){
    const e=this;
    let n;
    const r=new TextEncoder;
    return new id({
      async start(){
        n=e[Symbol.asyncIterator]()
      },async pull(s){
        try{
          const{
            value:a,done:o
          }
          =await n.next();if(o)return s.close();const i=r.encode(JSON.stringify(a)+`
`);s.enqueue(i)
        }
        catch(a){
          s.error(a)
        }
      },async cancel(){
        await n.return?.()
      }
    })
  }
}
class oh{
  constructor(){
    this.event=null,
    this.data=[],
    this.chunks=[]
  }
  decode(e){
    if(e.endsWith("\r")&&(e=e.substring(0,e.length-1)),!e){
      if(!this.event&&!this.data.length)return null;
      const a={
        event:this.event,
        data:this.data.join(`
`),
        raw:this.chunks
      };
      return this.event=null,
      this.data=[],
      this.chunks=[],
      a
    }
    if(this.chunks.push(e),e.startsWith(":"))return null;
    let[n,r,s]=(function(a,o){
      const i=a.indexOf(o);return i!==-1?[a.substring(0,i),o,a.substring(i+o.length)]:[a,"",""]
    })(e,":");
    return s.startsWith(" ")&&(s=s.substring(1)),
    n==="event"?this.event=s:n==="data"&&this.data.push(s),
    null
  }
}
const Sd=t=>t!=null&&typeof t=="object"&&typeof t.url=="string"&&typeof t.blob=="function",
Ad=t=>t!=null&&typeof t=="object"&&typeof t.name=="string"&&typeof t.lastModified=="number"&&ks(t),
ks=t=>t!=null&&typeof t=="object"&&typeof t.size=="number"&&typeof t.type=="string"&&typeof t.text=="function"&&typeof t.slice=="function"&&typeof t.arrayBuffer=="function";
async function Ed(t,e,n){
  if(t=await t,Ad(t))return t;
  if(Sd(t)){
    const s=await t.blob();
    e||(e=new URL(t.url).pathname.split(/[\\/]/).pop()??"unknown_file");
    const a=ks(s)?[await s.arrayBuffer()]:[s];
    return new Ha(a,e,n)
  }
  const r=await(async function(s){
    let a=[];if(typeof s=="string"||ArrayBuffer.isView(s)||s instanceof ArrayBuffer)a.push(s);else if(ks(s))a.push(await s.arrayBuffer());else{
      if(!ih(s))throw new Error(`Unexpected data type: ${typeof s
      }; constructor: ${s?.constructor?.name
      }; props: ${(function(o){
          return`[${Object.getOwnPropertyNames(o).map(c=>`"${c
            }"`).join(", ")
          }]`
        })(s)
      }`);for await(const o of s)a.push(o)
    }
    return a
  })(t);
  if(e||(e=(function(s){
    return ua(s.name)||ua(s.filename)||ua(s.path)?.split(/[\\/]/).pop()
  })(t)??"unknown_file"),!n?.type){
    const s=r[0]?.type;
    typeof s=="string"&&(n={
      ...n,type:s
    })
  }
  return new Ha(r,e,n)
}
const ua=t=>typeof t=="string"?t:typeof Buffer<"u"&&t instanceof Buffer?String(t):void 0,
ih=t=>t!=null&&typeof t=="object"&&typeof t[Symbol.asyncIterator]=="function",
_c=t=>t&&typeof t=="object"&&t.body&&t[Symbol.toStringTag]==="MultipartBody",
Cn=async t=>{
  const e=await ch(t.body);
  return cd(e,t)
},
ch=async t=>{
  const e=new od;
  return await Promise.all(Object.entries(t||{
    
  }).map(([n,r])=>Wa(e,n,r))),
  e
},
Wa=async(t,e,n)=>{
  if(n!==void 0){
    if(n==null)throw new TypeError(`Received null for "${e
    }"; to pass null in FormData, you must use the string 'null'`);
    if(typeof n=="string"||typeof n=="number"||typeof n=="boolean")t.append(e,String(n));
    else if((r=>Ad(r)||Sd(r)||dd(r))(n)){
      const r=await Ed(n);
      t.append(e,r)
    }
    else if(Array.isArray(n))await Promise.all(n.map(r=>Wa(t,e+"[]",r)));
    else{
      if(typeof n!="object")throw new TypeError(`Invalid value given to form, expected a string, number, boolean, object, Array, File or Blob but got ${n
      } instead`);
      await Promise.all(Object.entries(n).map(([r,s])=>Wa(t,`${e
      }[${r
      }]`,s)))
    }
  }
};
var Hr,
Od={
  
};
async function kd(t){
  const{
    response:e
  }
  =t;
  if(t.options.stream)return cn("response",e.status,e.url,e.headers,e.body),
  t.options.__streamClass?t.options.__streamClass.fromSSEResponse(e,t.controller):Mt.fromSSEResponse(e,t.controller);
  if(e.status===204)return null;
  if(t.options.__binaryResponse)return e;
  const n=e.headers.get("content-type"),
  r=n?.split(";")[0]?.trim();
  if(r?.includes("application/json")||r?.endsWith("+json")){
    const a=await e.json();
    return cn("response",e.status,e.url,e.headers,a),
    Td(a,e)
  }
  const s=await e.text();
  return cn("response",e.status,e.url,e.headers,s),
  s
}
function Td(t,e){
  return!t||typeof t!="object"||Array.isArray(t)?t:Object.defineProperty(t,"_request_id",{
    value:e.headers.get("x-request-id"),enumerable:!1
  })
}
pd();
class qs extends Promise{
  constructor(e,n=kd){
    super(r=>{
      r(null)
    }),
    this.responsePromise=e,
    this.parseResponse=n
  }
  _thenUnwrap(e){
    return new qs(this.responsePromise,async n=>Td(e(await this.parseResponse(n),n),n.response))
  }
  asResponse(){
    return this.responsePromise.then(e=>e.response)
  }
  async withResponse(){
    const[e,n]=await Promise.all([this.parse(),this.asResponse()]);
    return{
      data:e,
      response:n,
      request_id:n.headers.get("x-request-id")
    }
  }
  parse(){
    return this.parsedPromise||(this.parsedPromise=this.responsePromise.then(this.parseResponse)),
    this.parsedPromise
  }
  then(e,n){
    return this.parse().then(e,n)
  }
  catch(e){
    return this.parse().catch(e)
  }
  finally(e){
    return this.parse().finally(e)
  }
}
class lh{
  constructor({
    baseURL:e,maxRetries:n=2,timeout:r=6e5,httpAgent:s,fetch:a
  }){
    this.baseURL=e,
    this.maxRetries=da("maxRetries",n),
    this.timeout=da("timeout",r),
    this.httpAgent=s,
    this.fetch=a??ad
  }
  authHeaders(e){
    return{
      
    }
  }
  defaultHeaders(e){
    return{
      Accept:"application/json",
      "Content-Type":"application/json",
      "User-Agent":this.getUserAgent(),
      ...fh(),
      ...this.authHeaders(e)
    }
  }
  validateHeaders(e,n){
    
  }
  defaultIdempotencyKey(){
    return`stainless-node-retry-${gh()
    }`
  }
  get(e,n){
    return this.methodRequest("get",e,n)
  }
  post(e,n){
    return this.methodRequest("post",e,n)
  }
  patch(e,n){
    return this.methodRequest("patch",e,n)
  }
  put(e,n){
    return this.methodRequest("put",e,n)
  }
  delete(e,n){
    return this.methodRequest("delete",e,n)
  }
  methodRequest(e,n,r){
    return this.request(Promise.resolve(r).then(async s=>{
      const a=s&&ks(s?.body)?new DataView(await s.body.arrayBuffer()):s?.body instanceof DataView?s.body:s?.body instanceof ArrayBuffer?new DataView(s.body):s&&ArrayBuffer.isView(s?.body)?new DataView(s.body.buffer):s?.body;return{
        method:e,path:n,...s,body:a
      }
    }))
  }
  getAPIList(e,n,r){
    return this.requestAPIList(n,{
      method:"get",path:e,...r
    })
  }
  calculateContentLength(e){
    if(typeof e=="string"){
      if(typeof Buffer<"u")return Buffer.byteLength(e,"utf8").toString();
      if(typeof TextEncoder<"u")return new TextEncoder().encode(e).length.toString()
    }
    else if(ArrayBuffer.isView(e))return e.byteLength.toString();
    return null
  }
  buildRequest(e,{
    retryCount:n=0
  }
  ={
    
  }){
    const r={
      ...e
    },
    {
      method:s,
      path:a,
      query:o,
      headers:i={
        
      }
    }
    =r,
    c=ArrayBuffer.isView(r.body)||r.__binaryRequest&&typeof r.body=="string"?r.body:_c(r.body)?r.body.body:r.body?JSON.stringify(r.body,null,2):null,
    l=this.calculateContentLength(c),
    d=this.buildURL(a,o);
    "timeout"in r&&da("timeout",r.timeout),
    r.timeout=r.timeout??this.timeout;
    const p=r.httpAgent??this.httpAgent??ld(d),
    u=r.timeout+1e3;
    return typeof p?.options?.timeout=="number"&&u>(p.options.timeout??0)&&(p.options.timeout=u),
    this.idempotencyHeader&&s!=="get"&&(e.idempotencyKey||(e.idempotencyKey=this.defaultIdempotencyKey()),i[this.idempotencyHeader]=e.idempotencyKey),
    {
      req:{
        method:s,
        ...c&&{
          body:c
        },
        headers:this.buildHeaders({
          options:r,headers:i,contentLength:l,retryCount:n
        }),
        ...p&&{
          agent:p
        },
        signal:r.signal??null
      },
      url:d,
      timeout:r.timeout
    }
  }
  buildHeaders({
    options:e,headers:n,contentLength:r,retryCount:s
  }){
    const a={
      
    };
    r&&(a["content-length"]=r);
    const o=this.defaultHeaders(e);
    return xc(a,o),
    xc(a,n),
    _c(e.body)&&dr!=="node"&&delete a["content-type"],
    Wr(o,"x-stainless-retry-count")===void 0&&Wr(n,"x-stainless-retry-count")===void 0&&(a["x-stainless-retry-count"]=String(s)),
    Wr(o,"x-stainless-timeout")===void 0&&Wr(n,"x-stainless-timeout")===void 0&&e.timeout&&(a["x-stainless-timeout"]=String(Math.trunc(e.timeout/1e3))),
    this.validateHeaders(a,n),
    a
  }
  async prepareOptions(e){
    
  }
  async prepareRequest(e,{
    url:n,options:r
  }){
    
  }
  parseHeaders(e){
    return e?Symbol.iterator in e?Object.fromEntries(Array.from(e).map(n=>[...n])):{
      ...e
    }
    :{
      
    }
  }
  makeStatusError(e,n,r,s){
    return at.generate(e,n,r,s)
  }
  request(e,n=null){
    return new qs(this.makeRequest(e,n))
  }
  async makeRequest(e,n){
    const r=await e,
    s=r.maxRetries??this.maxRetries;
    n==null&&(n=s),
    await this.prepareOptions(r);
    const{
      req:a,
      url:o,
      timeout:i
    }
    =this.buildRequest(r,{
      retryCount:s-n
    });
    if(await this.prepareRequest(a,{
      url:o,options:r
    }),cn("request",o,r,a.headers),r.signal?.aborted)throw new mt;
    const c=new AbortController,
    l=await this.fetchWithTimeout(o,a,i,c).catch(Ka);
    if(l instanceof Error){
      if(r.signal?.aborted)throw new mt;
      if(n)return this.retryRequest(r,n);
      throw l.name==="AbortError"?new po:new Bs({
        cause:l
      })
    }
    const d=Rd(l.headers);
    if(!l.ok){
      if(n&&this.shouldRetry(l))return cn(`response (error; ${`retrying, ${n
        } attempts remaining`
      })`,l.status,o,d),
      this.retryRequest(r,n,d);
      const p=await l.text().catch(y=>Ka(y).message),
      u=hh(p),
      f=u?void 0:p;
      throw cn(`response (error; ${n?"(error; no more retries left)":"(error; not retryable)"
      })`,l.status,o,d,f),
      this.makeStatusError(l.status,u,f,d)
    }
    return{
      response:l,
      options:r,
      controller:c
    }
  }
  requestAPIList(e,n){
    const r=this.makeRequest(n,null);
    return new uh(this,r,e)
  }
  buildURL(e,n){
    const r=yh(e)?new URL(e):new URL(this.baseURL+(this.baseURL.endsWith("/")&&e.startsWith("/")?e.slice(1):e)),
    s=this.defaultQuery();
    return Pd(s)||(n={
      ...s,...n
    }),
    typeof n=="object"&&n&&!Array.isArray(n)&&(r.search=this.stringifyQuery(n)),
    r.toString()
  }
  stringifyQuery(e){
    return Object.entries(e).filter(([n,r])=>r!==void 0).map(([n,r])=>{
      if(typeof r=="string"||typeof r=="number"||typeof r=="boolean")return`${encodeURIComponent(n)
      }=${encodeURIComponent(r)
      }`;if(r===null)return`${encodeURIComponent(n)
      }=`;throw new G(`Cannot stringify type ${typeof r
      }; Expected string, number, boolean, or null. If you need to pass nested query parameters, you can manually encode them, e.g. { query: { 'foo[key1]': value1, 'foo[key2]': value2 } }, and please open a GitHub issue requesting better support for your use case.`)
    }).join("&")
  }
  async fetchWithTimeout(e,n,r,s){
    const{
      signal:a,
      ...o
    }
    =n||{
      
    };
    a&&a.addEventListener("abort",()=>s.abort());
    const i=setTimeout(()=>s.abort(),r),
    c={
      signal:s.signal,
      ...o
    };
    return c.method&&(c.method=c.method.toUpperCase()),
    this.fetch.call(void 0,e,c).finally(()=>{
      clearTimeout(i)
    })
  }
  shouldRetry(e){
    const n=e.headers.get("x-should-retry");
    return n==="true"||n!=="false"&&(e.status===408||e.status===409||e.status===429||e.status>=500)
  }
  async retryRequest(e,n,r){
    let s;
    const a=r?.["retry-after-ms"];
    if(a){
      const i=parseFloat(a);
      Number.isNaN(i)||(s=i)
    }
    const o=r?.["retry-after"];
    if(o&&!s){
      const i=parseFloat(o);
      s=Number.isNaN(i)?Date.parse(o)-Date.now():1e3*i
    }
    if(!(s&&0<=s&&s<6e4)){
      const i=e.maxRetries??this.maxRetries;
      s=this.calculateDefaultRetryTimeoutMillis(n,i)
    }
    return await Lr(s),
    this.makeRequest(e,n-1)
  }
  calculateDefaultRetryTimeoutMillis(e,n){
    const r=n-e;
    return Math.min(.5*Math.pow(2,r),8)*(1-.25*Math.random())*1e3
  }
  getUserAgent(){
    return`${this.constructor.name
    }/JS ${Ln
    }`
  }
}
class Cd{
  constructor(e,n,r,s){
    Hr.set(this,void 0),
    (function(a,o,i){
      if(typeof o=="function"||!o.has(a))throw new TypeError("Cannot write private member to an object whose class did not declare it");o.set(a,i)
    })(this,Hr,e),
    this.options=s,
    this.response=n,
    this.body=r
  }
  hasNextPage(){
    return!!this.getPaginatedItems().length&&this.nextPageInfo()!=null
  }
  async getNextPage(){
    const e=this.nextPageInfo();
    if(!e)throw new G("No next page expected; please check `.hasNextPage()` before calling `.getNextPage()`.");
    const n={
      ...this.options
    };
    if("params"in e&&typeof n.query=="object")n.query={
      ...n.query,
      ...e.params
    };
    else if("url"in e){
      const r=[...Object.entries(n.query||{
        
      }),...e.url.searchParams.entries()];
      for(const[s,a]of r)e.url.searchParams.set(s,a);
      n.query=void 0,
      n.path=e.url.toString()
    }
    return await(function(r,s,a,o){
      if(typeof s=="function"?r!==s||!o:!s.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return a==="m"?o:a==="a"?o.call(r):o?o.value:s.get(r)
    })(this,Hr,"f").requestAPIList(this.constructor,n)
  }
  async*iterPages(){
    let e=this;
    for(yield e;e.hasNextPage();)e=await e.getNextPage(),
    yield e
  }
  async*[(Hr=new WeakMap,Symbol.asyncIterator)](){
    for await(const e of this.iterPages())for(const n of e.getPaginatedItems())yield n
  }
}
class uh extends qs{
  constructor(e,n,r){
    super(n,async s=>new r(e,s.response,await kd(s),s.options))
  }
  async*[Symbol.asyncIterator](){
    const e=await this;
    for await(const n of e)yield n
  }
}
const Rd=t=>new Proxy(Object.fromEntries(t.entries()),{
  get(e,n){
    const r=n.toString();return e[r.toLowerCase()]||e[r]
  }
}),
dh={
  method:!0,
  path:!0,
  query:!0,
  body:!0,
  headers:!0,
  maxRetries:!0,
  stream:!0,
  timeout:!0,
  httpAgent:!0,
  signal:!0,
  idempotencyKey:!0,
  __metadata:!0,
  __binaryRequest:!0,
  __binaryResponse:!0,
  __streamClass:!0
},
Re=t=>typeof t=="object"&&t!==null&&!Pd(t)&&Object.keys(t).every(e=>Id(dh,e)),
ph=()=>{
  if(typeof Deno<"u"&&Deno.build!=null)return{
    "X-Stainless-Lang":"js",
    "X-Stainless-Package-Version":Ln,
    "X-Stainless-OS":wc(Deno.build.os),
    "X-Stainless-Arch":bc(Deno.build.arch),
    "X-Stainless-Runtime":"deno",
    "X-Stainless-Runtime-Version":typeof Deno.version=="string"?Deno.version:Deno.version?.deno??"unknown"
  };
  if(typeof EdgeRuntime<"u")return{
    "X-Stainless-Lang":"js",
    "X-Stainless-Package-Version":Ln,
    "X-Stainless-OS":"Unknown",
    "X-Stainless-Arch":`other:${EdgeRuntime
    }`,
    "X-Stainless-Runtime":"edge",
    "X-Stainless-Runtime-Version":process.version
  };
  if(Object.prototype.toString.call(typeof process<"u"?process:0)==="[object process]")return{
    "X-Stainless-Lang":"js",
    "X-Stainless-Package-Version":Ln,
    "X-Stainless-OS":wc(process.platform),
    "X-Stainless-Arch":bc(process.arch),
    "X-Stainless-Runtime":"node",
    "X-Stainless-Runtime-Version":process.version
  };
  const t=(function(){
    if(typeof navigator>"u"||!navigator)return null;const e=[{
      key:"edge",pattern:/Edge(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
    },{
      key:"ie",pattern:/MSIE(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
    },{
      key:"ie",pattern:/Trident(?:.*rv\:(\d+)\.(\d+)(?:\.(\d+))?)?/
    },{
      key:"chrome",pattern:/Chrome(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
    },{
      key:"firefox",pattern:/Firefox(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
    },{
      key:"safari",pattern:/(?:Version\W+(\d+)\.(\d+)(?:\.(\d+))?)?(?:\W+Mobile\S*)?\W+Safari/
    }];for(const{
      key:n,pattern:r
    }
    of e){
      const s=r.exec(navigator.userAgent);if(s)return{
        browser:n,version:`${s[1]||0
        }.${s[2]||0
        }.${s[3]||0
        }`
      }
    }
    return null
  })();
  return t?{
    "X-Stainless-Lang":"js",
    "X-Stainless-Package-Version":Ln,
    "X-Stainless-OS":"Unknown",
    "X-Stainless-Arch":"unknown",
    "X-Stainless-Runtime":`browser:${t.browser
    }`,
    "X-Stainless-Runtime-Version":t.version
  }
  :{
    "X-Stainless-Lang":"js",
    "X-Stainless-Package-Version":Ln,
    "X-Stainless-OS":"Unknown",
    "X-Stainless-Arch":"unknown",
    "X-Stainless-Runtime":"unknown",
    "X-Stainless-Runtime-Version":"unknown"
  }
},
bc=t=>t==="x32"?"x32":t==="x86_64"||t==="x64"?"x64":t==="arm"?"arm":t==="aarch64"||t==="arm64"?"arm64":t?`other:${t
}`:"unknown",
wc=t=>(t=t.toLowerCase()).includes("ios")?"iOS":t==="android"?"Android":t==="darwin"?"MacOS":t==="win32"?"Windows":t==="freebsd"?"FreeBSD":t==="openbsd"?"OpenBSD":t==="linux"?"Linux":t?`Other:${t
}`:"Unknown";
let vc;
const fh=()=>vc??(vc=ph()),
hh=t=>{
  try{
    return JSON.parse(t)
  }
  catch{
    return
  }
},
mh=/^[a-z][a-z0-9+.-]*:/i,
yh=t=>mh.test(t),
Lr=t=>new Promise(e=>setTimeout(e,t)),
da=(t,e)=>{
  if(typeof e!="number"||!Number.isInteger(e))throw new G(`${t
  } must be an integer`);
  if(e<0)throw new G(`${t
  } must be a positive integer`);
  return e
},
Ka=t=>{
  if(t instanceof Error)return t;
  if(typeof t=="object"&&t!==null)try{
    return new Error(JSON.stringify(t))
  }
  catch{
    
  }
  return new Error(t)
},
zr=t=>typeof process<"u"?Od?.[t]?.trim()??void 0:typeof Deno<"u"?Deno.env?.get?.(t)?.trim():void 0;
function Pd(t){
  if(!t)return!0;
  for(const e in t)return!1;
  return!0
}
function Id(t,e){
  return Object.prototype.hasOwnProperty.call(t,e)
}
function xc(t,e){
  for(const n in e){
    if(!Id(e,n))continue;
    const r=n.toLowerCase();
    if(!r)continue;
    const s=e[n];
    s===null?delete t[r]:s!==void 0&&(t[r]=s)
  }
}
const Sc=new Set(["authorization","api-key"]);
function cn(t,...e){
  typeof process<"u"&&Od?.DEBUG==="true"&&e.map(n=>{
    if(!n)return n;if(n.headers){
      const s={
        ...n,headers:{
          ...n.headers
        }
      };for(const a in n.headers)Sc.has(a.toLowerCase())&&(s.headers[a]="REDACTED");return s
    }
    let r=null;for(const s in n)Sc.has(s.toLowerCase())&&(r??(r={
      ...n
    }),r[s]="REDACTED");return r??n
  })
}
const gh=()=>"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,t=>{
  const e=16*Math.random()|0;return(t==="x"?e:3&e|8).toString(16)
}),
Wr=(t,e)=>{
  const n=e.toLowerCase();
  if((r=>typeof r?.get=="function")(t)){
    const r=e[0]?.toUpperCase()+e.substring(1).replace(/([^\w])(\w)/g,(s,a,o)=>a+o.toUpperCase());
    for(const s of[e,n,e.toUpperCase(),r]){
      const a=t.get(s);
      if(a)return a
    }
  }
  for(const[r,s]of Object.entries(t))if(r.toLowerCase()===n)return Array.isArray(s)?(s.length,s[0]):s
};
function pa(t){
  return t!=null&&typeof t=="object"&&!Array.isArray(t)
}
class Hs extends Cd{
  constructor(e,n,r,s){
    super(e,n,r,s),
    this.data=r.data||[],
    this.object=r.object
  }
  getPaginatedItems(){
    return this.data??[]
  }
  nextPageParams(){
    return null
  }
  nextPageInfo(){
    return null
  }
}
class qe extends Cd{
  constructor(e,n,r,s){
    super(e,n,r,s),
    this.data=r.data||[],
    this.has_more=r.has_more||!1
  }
  getPaginatedItems(){
    return this.data??[]
  }
  hasNextPage(){
    return this.has_more!==!1&&super.hasNextPage()
  }
  nextPageParams(){
    const e=this.nextPageInfo();
    if(!e)return null;
    if("params"in e)return e.params;
    const n=Object.fromEntries(e.url.searchParams);
    return Object.keys(n).length?n:null
  }
  nextPageInfo(){
    const e=this.getPaginatedItems();
    if(!e.length)return null;
    const n=e[e.length-1]?.id;
    return n?{
      params:{
        after:n
      }
    }
    :null
  }
}
class J{
  constructor(e){
    this._client=e
  }
}
let Nd=class extends J{
  list(t,e={
    
  },n){
    return Re(e)?this.list(t,{
      
    },e):this._client.getAPIList(`/chat/completions/${t
    }/messages`,_h,{
      query:e,...n
    })
  }
},
Ts=class extends J{
  constructor(){
    super(...arguments),
    this.messages=new Nd(this._client)
  }
  create(t,e){
    return this._client.post("/chat/completions",{
      body:t,...e,stream:t.stream??!1
    })
  }
  retrieve(t,e){
    return this._client.get(`/chat/completions/${t
    }`,e)
  }
  update(t,e,n){
    return this._client.post(`/chat/completions/${t
    }`,{
      body:e,...n
    })
  }
  list(t={
    
  },e){
    return Re(t)?this.list({
      
    },t):this._client.getAPIList("/chat/completions",zs,{
      query:t,...e
    })
  }
  del(t,e){
    return this._client.delete(`/chat/completions/${t
    }`,e)
  }
};
class zs extends qe{
  
}
class _h extends qe{
  
}
Ts.ChatCompletionsPage=zs,
Ts.Messages=Nd;
let Cs=class extends J{
  constructor(){
    super(...arguments),
    this.completions=new Ts(this._client)
  }
};
Cs.Completions=Ts,
Cs.ChatCompletionsPage=zs;
class jd extends J{
  create(e,n){
    return this._client.post("/audio/speech",{
      body:e,...n,headers:{
        Accept:"application/octet-stream",...n?.headers
      },__binaryResponse:!0
    })
  }
}
class Dd extends J{
  create(e,n){
    return this._client.post("/audio/transcriptions",Cn({
      body:e,...n,stream:e.stream??!1,__metadata:{
        model:e.model
      }
    }))
  }
}
class Md extends J{
  create(e,n){
    return this._client.post("/audio/translations",Cn({
      body:e,...n,__metadata:{
        model:e.model
      }
    }))
  }
}
class Sr extends J{
  constructor(){
    super(...arguments),
    this.transcriptions=new Dd(this._client),
    this.translations=new Md(this._client),
    this.speech=new jd(this._client)
  }
}
Sr.Transcriptions=Dd,
Sr.Translations=Md,
Sr.Speech=jd;
class fo extends J{
  create(e,n){
    return this._client.post("/batches",{
      body:e,...n
    })
  }
  retrieve(e,n){
    return this._client.get(`/batches/${e
    }`,n)
  }
  list(e={
    
  },n){
    return Re(e)?this.list({
      
    },e):this._client.getAPIList("/batches",ho,{
      query:e,...n
    })
  }
  cancel(e,n){
    return this._client.post(`/batches/${e
    }/cancel`,n)
  }
}
class ho extends qe{
  
}
fo.BatchesPage=ho;
var Ga,
rs,
ss,
pr,
fr,
as,
hr,
Bt,
mr,
Rs,
Ps,
$n,
Ld,
vt=function(t,e,n,r,s){
  if(r==="m")throw new TypeError("Private method is not writable");
  if(r==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");
  if(typeof e=="function"?t!==e||!s:!e.has(t))throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return r==="a"?s.call(t,n):s?s.value=n:e.set(t,n),
  n
},
Ce=function(t,e,n,r){
  if(n==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");
  if(typeof e=="function"?t!==e||!r:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n==="m"?r:n==="a"?r.call(t):r?r.value:e.get(t)
};
class mo{
  constructor(){
    Ga.add(this),
    this.controller=new AbortController,
    rs.set(this,void 0),
    ss.set(this,()=>{
      
    }),
    pr.set(this,()=>{
      
    }),
    fr.set(this,void 0),
    as.set(this,()=>{
      
    }),
    hr.set(this,()=>{
      
    }),
    Bt.set(this,{
      
    }),
    mr.set(this,!1),
    Rs.set(this,!1),
    Ps.set(this,!1),
    $n.set(this,!1),
    vt(this,rs,new Promise((e,n)=>{
      vt(this,ss,e,"f"),vt(this,pr,n,"f")
    }),"f"),
    vt(this,fr,new Promise((e,n)=>{
      vt(this,as,e,"f"),vt(this,hr,n,"f")
    }),"f"),
    Ce(this,rs,"f").catch(()=>{
      
    }),
    Ce(this,fr,"f").catch(()=>{
      
    })
  }
  _run(e){
    setTimeout(()=>{
      e().then(()=>{
        this._emitFinal(),this._emit("end")
      },Ce(this,Ga,"m",Ld).bind(this))
    },0)
  }
  _connected(){
    this.ended||(Ce(this,ss,"f").call(this),this._emit("connect"))
  }
  get ended(){
    return Ce(this,mr,"f")
  }
  get errored(){
    return Ce(this,Rs,"f")
  }
  get aborted(){
    return Ce(this,Ps,"f")
  }
  abort(){
    this.controller.abort()
  }
  on(e,n){
    return(Ce(this,Bt,"f")[e]||(Ce(this,Bt,"f")[e]=[])).push({
      listener:n
    }),
    this
  }
  off(e,n){
    const r=Ce(this,Bt,"f")[e];
    if(!r)return this;
    const s=r.findIndex(a=>a.listener===n);
    return s>=0&&r.splice(s,1),
    this
  }
  once(e,n){
    return(Ce(this,Bt,"f")[e]||(Ce(this,Bt,"f")[e]=[])).push({
      listener:n,once:!0
    }),
    this
  }
  emitted(e){
    return new Promise((n,r)=>{
      vt(this,$n,!0,"f"),e!=="error"&&this.once("error",r),this.once(e,n)
    })
  }
  async done(){
    vt(this,$n,!0,"f"),
    await Ce(this,fr,"f")
  }
  _emit(e,...n){
    if(Ce(this,mr,"f"))return;
    e==="end"&&(vt(this,mr,!0,"f"),Ce(this,as,"f").call(this));
    const r=Ce(this,Bt,"f")[e];
    if(r&&(Ce(this,Bt,"f")[e]=r.filter(s=>!s.once),r.forEach(({
      listener:s
    })=>s(...n))),e==="abort"){
      const s=n[0];
      return Ce(this,$n,"f")||r?.length||Promise.reject(s),
      Ce(this,pr,"f").call(this,s),
      Ce(this,hr,"f").call(this,s),
      void this._emit("end")
    }
    if(e==="error"){
      const s=n[0];
      Ce(this,$n,"f")||r?.length||Promise.reject(s),
      Ce(this,pr,"f").call(this,s),
      Ce(this,hr,"f").call(this,s),
      this._emit("end")
    }
  }
  _emitFinal(){
    
  }
}
rs=new WeakMap,
ss=new WeakMap,
pr=new WeakMap,
fr=new WeakMap,
as=new WeakMap,
hr=new WeakMap,
Bt=new WeakMap,
mr=new WeakMap,
Rs=new WeakMap,
Ps=new WeakMap,
$n=new WeakMap,
Ga=new WeakSet,
Ld=function(t){
  if(vt(this,Rs,!0,"f"),t instanceof Error&&t.name==="AbortError"&&(t=new mt),t instanceof mt)return vt(this,Ps,!0,"f"),
  this._emit("abort",t);
  if(t instanceof G)return this._emit("error",t);
  if(t instanceof Error){
    const e=new G(t.message);
    return e.cause=t,
    this._emit("error",e)
  }
  return this._emit("error",new G(String(t)))
};
var Ke,
Za,
jt,
os,
St,
bn,
Fn,
gn,
Is,
dt,
is,
cs,
Ar,
yr,
gr,
Ac,
Ec,
Oc,
kc,
Tc,
Cc,
Rc,
q=function(t,e,n,r){
  if(n==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");
  if(typeof e=="function"?t!==e||!r:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n==="m"?r:n==="a"?r.call(t):r?r.value:e.get(t)
},
lt=function(t,e,n,r,s){
  if(r==="m")throw new TypeError("Private method is not writable");
  if(r==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");
  if(typeof e=="function"?t!==e||!s:!e.has(t))throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return r==="a"?s.call(t,n):s?s.value=n:e.set(t,n),
  n
};
class At extends mo{
  constructor(){
    super(...arguments),
    Ke.add(this),
    Za.set(this,[]),
    jt.set(this,{
      
    }),
    os.set(this,{
      
    }),
    St.set(this,void 0),
    bn.set(this,void 0),
    Fn.set(this,void 0),
    gn.set(this,void 0),
    Is.set(this,void 0),
    dt.set(this,void 0),
    is.set(this,void 0),
    cs.set(this,void 0),
    Ar.set(this,void 0)
  }
  [(Za=new WeakMap,jt=new WeakMap,os=new WeakMap,St=new WeakMap,bn=new WeakMap,Fn=new WeakMap,gn=new WeakMap,Is=new WeakMap,dt=new WeakMap,is=new WeakMap,cs=new WeakMap,Ar=new WeakMap,Ke=new WeakSet,Symbol.asyncIterator)](){
    const e=[],
    n=[];
    let r=!1;
    return this.on("event",s=>{
      const a=n.shift();a?a.resolve(s):e.push(s)
    }),
    this.on("end",()=>{
      r=!0;for(const s of n)s.resolve(void 0);n.length=0
    }),
    this.on("abort",s=>{
      r=!0;for(const a of n)a.reject(s);n.length=0
    }),
    this.on("error",s=>{
      r=!0;for(const a of n)a.reject(s);n.length=0
    }),
    {
      next:async()=>e.length?{
        value:e.shift(),
        done:!1
      }
      :r?{
        value:void 0,
        done:!0
      }
      :new Promise((s,a)=>n.push({
        resolve:s,reject:a
      })).then(s=>s?{
        value:s,done:!1
      }
      :{
        value:void 0,done:!0
      }),
      return:async()=>(this.abort(),{
        value:void 0,done:!0
      })
    }
  }
  static fromReadableStream(e){
    const n=new At;
    return n._run(()=>n._fromReadableStream(e)),
    n
  }
  async _fromReadableStream(e,n){
    const r=n?.signal;
    r&&(r.aborted&&this.controller.abort(),r.addEventListener("abort",()=>this.controller.abort())),
    this._connected();
    const s=Mt.fromReadableStream(e,this.controller);
    for await(const a of s)q(this,Ke,"m",yr).call(this,a);
    if(s.controller.signal?.aborted)throw new mt;
    return this._addRun(q(this,Ke,"m",gr).call(this))
  }
  toReadableStream(){
    return new Mt(this[Symbol.asyncIterator].bind(this),this.controller).toReadableStream()
  }
  static createToolAssistantStream(e,n,r,s,a){
    const o=new At;
    return o._run(()=>o._runToolAssistantStream(e,n,r,s,{
      ...a,headers:{
        ...a?.headers,"X-Stainless-Helper-Method":"stream"
      }
    })),
    o
  }
  async _createToolAssistantStream(e,n,r,s,a){
    const o=a?.signal;
    o&&(o.aborted&&this.controller.abort(),o.addEventListener("abort",()=>this.controller.abort()));
    const i={
      ...s,
      stream:!0
    },
    c=await e.submitToolOutputs(n,r,i,{
      ...a,signal:this.controller.signal
    });
    this._connected();
    for await(const l of c)q(this,Ke,"m",yr).call(this,l);
    if(c.controller.signal?.aborted)throw new mt;
    return this._addRun(q(this,Ke,"m",gr).call(this))
  }
  static createThreadAssistantStream(e,n,r){
    const s=new At;
    return s._run(()=>s._threadAssistantStream(e,n,{
      ...r,headers:{
        ...r?.headers,"X-Stainless-Helper-Method":"stream"
      }
    })),
    s
  }
  static createAssistantStream(e,n,r,s){
    const a=new At;
    return a._run(()=>a._runAssistantStream(e,n,r,{
      ...s,headers:{
        ...s?.headers,"X-Stainless-Helper-Method":"stream"
      }
    })),
    a
  }
  currentEvent(){
    return q(this,is,"f")
  }
  currentRun(){
    return q(this,cs,"f")
  }
  currentMessageSnapshot(){
    return q(this,St,"f")
  }
  currentRunStepSnapshot(){
    return q(this,Ar,"f")
  }
  async finalRunSteps(){
    return await this.done(),
    Object.values(q(this,jt,"f"))
  }
  async finalMessages(){
    return await this.done(),
    Object.values(q(this,os,"f"))
  }
  async finalRun(){
    if(await this.done(),!q(this,bn,"f"))throw Error("Final run was not received.");
    return q(this,bn,"f")
  }
  async _createThreadAssistantStream(e,n,r){
    const s=r?.signal;
    s&&(s.aborted&&this.controller.abort(),s.addEventListener("abort",()=>this.controller.abort()));
    const a={
      ...n,
      stream:!0
    },
    o=await e.createAndRun(a,{
      ...r,signal:this.controller.signal
    });
    this._connected();
    for await(const i of o)q(this,Ke,"m",yr).call(this,i);
    if(o.controller.signal?.aborted)throw new mt;
    return this._addRun(q(this,Ke,"m",gr).call(this))
  }
  async _createAssistantStream(e,n,r,s){
    const a=s?.signal;
    a&&(a.aborted&&this.controller.abort(),a.addEventListener("abort",()=>this.controller.abort()));
    const o={
      ...r,
      stream:!0
    },
    i=await e.create(n,o,{
      ...s,signal:this.controller.signal
    });
    this._connected();
    for await(const c of i)q(this,Ke,"m",yr).call(this,c);
    if(i.controller.signal?.aborted)throw new mt;
    return this._addRun(q(this,Ke,"m",gr).call(this))
  }
  static accumulateDelta(e,n){
    for(const[r,s]of Object.entries(n)){
      if(!e.hasOwnProperty(r)){
        e[r]=s;
        continue
      }
      let a=e[r];
      if(a!=null)if(r!=="index"&&r!=="type"){
        if(typeof a=="string"&&typeof s=="string")a+=s;
        else if(typeof a=="number"&&typeof s=="number")a+=s;
        else{
          if(!pa(a)||!pa(s)){
            if(Array.isArray(a)&&Array.isArray(s)){
              if(a.every(o=>typeof o=="string"||typeof o=="number")){
                a.push(...s);
                continue
              }
              for(const o of s){
                if(!pa(o))throw new Error(`Expected array delta entry to be an object but got: ${o
                }`);
                const i=o.index;
                if(i==null)throw new Error("Expected array delta entry to have an `index` property");
                if(typeof i!="number")throw new Error(`Expected array delta entry \`index\` property to be a number but got ${i
                }`);
                const c=a[i];
                c==null?a.push(o):a[i]=this.accumulateDelta(c,o)
              }
              continue
            }
            throw Error(`Unhandled record type: ${r
            }, deltaValue: ${s
            }, accValue: ${a
            }`)
          }
          a=this.accumulateDelta(a,s)
        }
        e[r]=a
      }
      else e[r]=s;
      else e[r]=s
    }
    return e
  }
  _addRun(e){
    return e
  }
  async _threadAssistantStream(e,n,r){
    return await this._createThreadAssistantStream(n,e,r)
  }
  async _runAssistantStream(e,n,r,s){
    return await this._createAssistantStream(n,e,r,s)
  }
  async _runToolAssistantStream(e,n,r,s,a){
    return await this._createToolAssistantStream(r,e,n,s,a)
  }
}
yr=function(t){
  if(!this.ended)switch(lt(this,is,t,"f"),q(this,Ke,"m",Oc).call(this,t),t.event){
    case"thread.created":break;
    case"thread.run.created":case"thread.run.queued":case"thread.run.in_progress":case"thread.run.requires_action":case"thread.run.completed":case"thread.run.incomplete":case"thread.run.failed":case"thread.run.cancelling":case"thread.run.cancelled":case"thread.run.expired":q(this,Ke,"m",Rc).call(this,t);
    break;
    case"thread.run.step.created":case"thread.run.step.in_progress":case"thread.run.step.delta":case"thread.run.step.completed":case"thread.run.step.failed":case"thread.run.step.cancelled":case"thread.run.step.expired":q(this,Ke,"m",Ec).call(this,t);
    break;
    case"thread.message.created":case"thread.message.in_progress":case"thread.message.delta":case"thread.message.completed":case"thread.message.incomplete":q(this,Ke,"m",Ac).call(this,t);
    break;
    case"error":throw new Error("Encountered an error event in event processing - errors should be processed earlier")
  }
},
gr=function(){
  if(this.ended)throw new G("stream has ended, this shouldn't happen");
  if(!q(this,bn,"f"))throw Error("Final run has not been received");
  return q(this,bn,"f")
},
Ac=function(t){
  const[e,n]=q(this,Ke,"m",Tc).call(this,t,q(this,St,"f"));
  lt(this,St,e,"f"),
  q(this,os,"f")[e.id]=e;
  for(const r of n){
    const s=e.content[r.index];
    s?.type=="text"&&this._emit("textCreated",s.text)
  }
  switch(t.event){
    case"thread.message.created":this._emit("messageCreated",t.data);
    break;
    case"thread.message.in_progress":break;
    case"thread.message.delta":if(this._emit("messageDelta",t.data.delta,e),t.data.delta.content)for(const r of t.data.delta.content){
      if(r.type=="text"&&r.text){
        let s=r.text,
        a=e.content[r.index];
        if(!a||a.type!="text")throw Error("The snapshot associated with this text delta is not text or missing");
        this._emit("textDelta",s,a.text)
      }
      if(r.index!=q(this,Fn,"f")){
        if(q(this,gn,"f"))switch(q(this,gn,"f").type){
          case"text":this._emit("textDone",q(this,gn,"f").text,q(this,St,"f"));
          break;
          case"image_file":this._emit("imageFileDone",q(this,gn,"f").image_file,q(this,St,"f"))
        }
        lt(this,Fn,r.index,"f")
      }
      lt(this,gn,e.content[r.index],"f")
    }
    break;
    case"thread.message.completed":case"thread.message.incomplete":if(q(this,Fn,"f")!==void 0){
      const r=t.data.content[q(this,Fn,"f")];
      if(r)switch(r.type){
        case"image_file":this._emit("imageFileDone",r.image_file,q(this,St,"f"));
        break;
        case"text":this._emit("textDone",r.text,q(this,St,"f"))
      }
    }
    q(this,St,"f")&&this._emit("messageDone",t.data),
    lt(this,St,void 0,"f")
  }
},
Ec=function(t){
  const e=q(this,Ke,"m",kc).call(this,t);
  switch(lt(this,Ar,e,"f"),t.event){
    case"thread.run.step.created":this._emit("runStepCreated",t.data);
    break;
    case"thread.run.step.delta":const n=t.data.delta;
    if(n.step_details&&n.step_details.type=="tool_calls"&&n.step_details.tool_calls&&e.step_details.type=="tool_calls")for(const r of n.step_details.tool_calls)r.index==q(this,Is,"f")?this._emit("toolCallDelta",r,e.step_details.tool_calls[r.index]):(q(this,dt,"f")&&this._emit("toolCallDone",q(this,dt,"f")),lt(this,Is,r.index,"f"),lt(this,dt,e.step_details.tool_calls[r.index],"f"),q(this,dt,"f")&&this._emit("toolCallCreated",q(this,dt,"f")));
    this._emit("runStepDelta",t.data.delta,e);
    break;
    case"thread.run.step.completed":case"thread.run.step.failed":case"thread.run.step.cancelled":case"thread.run.step.expired":lt(this,Ar,void 0,"f"),
    t.data.step_details.type=="tool_calls"&&q(this,dt,"f")&&(this._emit("toolCallDone",q(this,dt,"f")),lt(this,dt,void 0,"f")),
    this._emit("runStepDone",t.data,e)
  }
},
Oc=function(t){
  q(this,Za,"f").push(t),
  this._emit("event",t)
},
kc=function(t){
  switch(t.event){
    case"thread.run.step.created":return q(this,jt,"f")[t.data.id]=t.data,
    t.data;
    case"thread.run.step.delta":let e=q(this,jt,"f")[t.data.id];
    if(!e)throw Error("Received a RunStepDelta before creation of a snapshot");
    let n=t.data;
    if(n.delta){
      const r=At.accumulateDelta(e,n.delta);
      q(this,jt,"f")[t.data.id]=r
    }
    return q(this,jt,"f")[t.data.id];
    case"thread.run.step.completed":case"thread.run.step.failed":case"thread.run.step.cancelled":case"thread.run.step.expired":case"thread.run.step.in_progress":q(this,jt,"f")[t.data.id]=t.data
  }
  if(q(this,jt,"f")[t.data.id])return q(this,jt,"f")[t.data.id];
  throw new Error("No snapshot available")
},
Tc=function(t,e){
  let n=[];
  switch(t.event){
    case"thread.message.created":return[t.data,n];
    case"thread.message.delta":if(!e)throw Error("Received a delta with no existing snapshot (there should be one from message creation)");
    let r=t.data;
    if(r.delta.content)for(const s of r.delta.content)if(s.index in e.content){
      let a=e.content[s.index];
      e.content[s.index]=q(this,Ke,"m",Cc).call(this,s,a)
    }
    else e.content[s.index]=s,
    n.push(s);
    return[e,n];
    case"thread.message.in_progress":case"thread.message.completed":case"thread.message.incomplete":if(e)return[e,n];
    throw Error("Received thread message event with no existing snapshot")
  }
  throw Error("Tried to accumulate a non-message event")
},
Cc=function(t,e){
  return At.accumulateDelta(e,t)
},
Rc=function(t){
  switch(lt(this,cs,t.data,"f"),t.event){
    case"thread.run.created":case"thread.run.queued":case"thread.run.in_progress":break;
    case"thread.run.requires_action":case"thread.run.cancelled":case"thread.run.failed":case"thread.run.completed":case"thread.run.expired":lt(this,bn,t.data,"f"),
    q(this,dt,"f")&&(this._emit("toolCallDone",q(this,dt,"f")),lt(this,dt,void 0,"f"))
  }
};
class yo extends J{
  create(e,n){
    return this._client.post("/assistants",{
      body:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  retrieve(e,n){
    return this._client.get(`/assistants/${e
    }`,{
      ...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  update(e,n,r){
    return this._client.post(`/assistants/${e
    }`,{
      body:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  list(e={
    
  },n){
    return Re(e)?this.list({
      
    },e):this._client.getAPIList("/assistants",go,{
      query:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  del(e,n){
    return this._client.delete(`/assistants/${e
    }`,{
      ...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
}
class go extends qe{
  
}
function Pc(t){
  return typeof t.parse=="function"
}
yo.AssistantsPage=go;
const Kn=t=>t?.role==="assistant",
$d=t=>t?.role==="function",
Fd=t=>t?.role==="tool";
function _o(t){
  return t?.$brand==="auto-parseable-response-format"
}
function $r(t){
  return t?.$brand==="auto-parseable-tool"
}
function bo(t,e){
  const n=t.choices.map(r=>{
    if(r.finish_reason==="length")throw new vd;if(r.finish_reason==="content_filter")throw new xd;return{
      ...r,message:{
        ...r.message,...r.message.tool_calls?{
          tool_calls:r.message.tool_calls?.map(s=>(function(a,o){
            const i=a.tools?.find(c=>c.function?.name===o.function.name);return{
              ...o,function:{
                ...o.function,parsed_arguments:$r(i)?i.$parseRaw(o.function.arguments):i?.function.strict?JSON.parse(o.function.arguments):null
              }
            }
          })(e,s))??void 0
        }
        :void 0,parsed:r.message.content&&!r.message.refusal?bh(e,r.message.content):null
      }
    }
  });
  return{
    ...t,
    choices:n
  }
}
function bh(t,e){
  return t.response_format?.type!=="json_schema"?null:t.response_format?.type==="json_schema"?"$parseRaw"in t.response_format?t.response_format.$parseRaw(e):JSON.parse(e):null
}
function wh(t,e){
  if(!t)return!1;
  const n=t.tools?.find(r=>r.function?.name===e.function.name);
  return $r(n)||n?.function.strict||!1
}
function Ic(t){
  return!!_o(t.response_format)||(t.tools?.some(e=>$r(e)||e.type==="function"&&e.function.strict===!0)??!1)
}
var Ge,
Va,
Ns,
Ja,
Ya,
Xa,
Ud,
Qa,
et=function(t,e,n,r){
  if(n==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");
  if(typeof e=="function"?t!==e||!r:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n==="m"?r:n==="a"?r.call(t):r?r.value:e.get(t)
};
const Nc=10;
class Bd extends mo{
  constructor(){
    super(...arguments),
    Ge.add(this),
    this._chatCompletions=[],
    this.messages=[]
  }
  _addChatCompletion(e){
    this._chatCompletions.push(e),
    this._emit("chatCompletion",e);
    const n=e.choices[0]?.message;
    return n&&this._addMessage(n),
    e
  }
  _addMessage(e,n=!0){
    if("content"in e||(e.content=null),this.messages.push(e),n){
      if(this._emit("message",e),($d(e)||Fd(e))&&e.content)this._emit("functionCallResult",e.content);
      else if(Kn(e)&&e.function_call)this._emit("functionCall",e.function_call);
      else if(Kn(e)&&e.tool_calls)for(const r of e.tool_calls)r.type==="function"&&this._emit("functionCall",r.function)
    }
  }
  async finalChatCompletion(){
    await this.done();
    const e=this._chatCompletions[this._chatCompletions.length-1];
    if(!e)throw new G("stream ended without producing a ChatCompletion");
    return e
  }
  async finalContent(){
    return await this.done(),
    et(this,Ge,"m",Va).call(this)
  }
  async finalMessage(){
    return await this.done(),
    et(this,Ge,"m",Ns).call(this)
  }
  async finalFunctionCall(){
    return await this.done(),
    et(this,Ge,"m",Ja).call(this)
  }
  async finalFunctionCallResult(){
    return await this.done(),
    et(this,Ge,"m",Ya).call(this)
  }
  async totalUsage(){
    return await this.done(),
    et(this,Ge,"m",Xa).call(this)
  }
  allChatCompletions(){
    return[...this._chatCompletions]
  }
  _emitFinal(){
    const e=this._chatCompletions[this._chatCompletions.length-1];
    e&&this._emit("finalChatCompletion",e);
    const n=et(this,Ge,"m",Ns).call(this);
    n&&this._emit("finalMessage",n);
    const r=et(this,Ge,"m",Va).call(this);
    r&&this._emit("finalContent",r);
    const s=et(this,Ge,"m",Ja).call(this);
    s&&this._emit("finalFunctionCall",s);
    const a=et(this,Ge,"m",Ya).call(this);
    a!=null&&this._emit("finalFunctionCallResult",a),
    this._chatCompletions.some(o=>o.usage)&&this._emit("totalUsage",et(this,Ge,"m",Xa).call(this))
  }
  async _createChatCompletion(e,n,r){
    const s=r?.signal;
    s&&(s.aborted&&this.controller.abort(),s.addEventListener("abort",()=>this.controller.abort())),
    et(this,Ge,"m",Ud).call(this,n);
    const a=await e.chat.completions.create({
      ...n,stream:!1
    },{
      ...r,signal:this.controller.signal
    });
    return this._connected(),
    this._addChatCompletion(bo(a,n))
  }
  async _runChatCompletion(e,n,r){
    for(const s of n.messages)this._addMessage(s,!1);
    return await this._createChatCompletion(e,n,r)
  }
  async _runFunctions(e,n,r){
    const s="function",
    {
      function_call:a="auto",
      stream:o,
      ...i
    }
    =n,
    c=typeof a!="string"&&a?.name,
    {
      maxChatCompletions:l=Nc
    }
    =r||{
      
    },
    d={
      
    };
    for(const u of n.functions)d[u.name||u.function.name]=u;
    const p=n.functions.map(u=>({
      name:u.name||u.function.name,parameters:u.parameters,description:u.description
    }));
    for(const u of n.messages)this._addMessage(u,!1);
    for(let u=0;u<l;++u){
      const f=await this._createChatCompletion(e,{
        ...i,function_call:a,functions:p,messages:[...this.messages]
      },r),
      y=f.choices[0]?.message;
      if(!y)throw new G("missing message in ChatCompletion response");
      if(!y.function_call)return;
      const{
        name:m,
        arguments:_
      }
      =y.function_call,
      g=d[m];
      if(!g){
        const k=`Invalid function_call: ${JSON.stringify(m)
        }. Available options are: ${p.map(C=>JSON.stringify(C.name)).join(", ")
        }. Please try again`;
        this._addMessage({
          role:s,name:m,content:k
        });
        continue
      }
      if(c&&c!==m){
        const k=`Invalid function_call: ${JSON.stringify(m)
        }. ${JSON.stringify(c)
        } requested. Please try again`;
        this._addMessage({
          role:s,name:m,content:k
        });
        continue
      }
      let w;
      try{
        w=Pc(g)?await g.parse(_):_
      }
      catch(k){
        this._addMessage({
          role:s,name:m,content:k instanceof Error?k.message:String(k)
        });
        continue
      }
      const A=await g.function(w,this),
      $=et(this,Ge,"m",Qa).call(this,A);
      if(this._addMessage({
        role:s,name:m,content:$
      }),c)return
    }
  }
  async _runTools(e,n,r){
    const s="tool",
    {
      tool_choice:a="auto",
      stream:o,
      ...i
    }
    =n,
    c=typeof a!="string"&&a?.function?.name,
    {
      maxChatCompletions:l=Nc
    }
    =r||{
      
    },
    d=n.tools.map(f=>{
      if($r(f)){
        if(!f.$callback)throw new G("Tool given to `.runTools()` that does not have an associated function");return{
          type:"function",function:{
            function:f.$callback,name:f.function.name,description:f.function.description||"",parameters:f.function.parameters,parse:f.$parseRaw,strict:!0
          }
        }
      }
      return f
    }),
    p={
      
    };
    for(const f of d)f.type==="function"&&(p[f.function.name||f.function.function.name]=f.function);
    const u="tools"in n?d.map(f=>f.type==="function"?{
      type:"function",function:{
        name:f.function.name||f.function.function.name,parameters:f.function.parameters,description:f.function.description,strict:f.function.strict
      }
    }
    :f):void 0;
    for(const f of n.messages)this._addMessage(f,!1);
    for(let f=0;f<l;++f){
      const y=await this._createChatCompletion(e,{
        ...i,tool_choice:a,tools:u,messages:[...this.messages]
      },r),
      m=y.choices[0]?.message;
      if(!m)throw new G("missing message in ChatCompletion response");
      if(!m.tool_calls?.length)return;
      for(const _ of m.tool_calls){
        if(_.type!=="function")continue;
        const g=_.id,
        {
          name:w,
          arguments:A
        }
        =_.function,
        $=p[w];
        if(!$){
          const B=`Invalid tool_call: ${JSON.stringify(w)
          }. Available options are: ${Object.keys(p).map(z=>JSON.stringify(z)).join(", ")
          }. Please try again`;
          this._addMessage({
            role:s,tool_call_id:g,content:B
          });
          continue
        }
        if(c&&c!==w){
          const B=`Invalid tool_call: ${JSON.stringify(w)
          }. ${JSON.stringify(c)
          } requested. Please try again`;
          this._addMessage({
            role:s,tool_call_id:g,content:B
          });
          continue
        }
        let k;
        try{
          k=Pc($)?await $.parse(A):A
        }
        catch(B){
          const z=B instanceof Error?B.message:String(B);
          this._addMessage({
            role:s,tool_call_id:g,content:z
          });
          continue
        }
        const C=await $.function(k,this),
        R=et(this,Ge,"m",Qa).call(this,C);
        if(this._addMessage({
          role:s,tool_call_id:g,content:R
        }),c)return
      }
    }
  }
}
Ge=new WeakSet,
Va=function(){
  return et(this,Ge,"m",Ns).call(this).content??null
},
Ns=function(){
  let t=this.messages.length;
  for(;t-- >0;){
    const e=this.messages[t];
    if(Kn(e)){
      const{
        function_call:n,
        ...r
      }
      =e,
      s={
        ...r,
        content:e.content??null,
        refusal:e.refusal??null
      };
      return n&&(s.function_call=n),
      s
    }
  }
  throw new G("stream ended without producing a ChatCompletionMessage with role=assistant")
},
Ja=function(){
  for(let t=this.messages.length-1;t>=0;t--){
    const e=this.messages[t];
    if(Kn(e)&&e?.function_call)return e.function_call;
    if(Kn(e)&&e?.tool_calls?.length)return e.tool_calls.at(-1)?.function
  }
},
Ya=function(){
  for(let t=this.messages.length-1;t>=0;t--){
    const e=this.messages[t];
    if($d(e)&&e.content!=null||Fd(e)&&e.content!=null&&typeof e.content=="string"&&this.messages.some(n=>n.role==="assistant"&&n.tool_calls?.some(r=>r.type==="function"&&r.id===e.tool_call_id)))return e.content
  }
},
Xa=function(){
  const t={
    completion_tokens:0,
    prompt_tokens:0,
    total_tokens:0
  };
  for(const{
    usage:e
  }
  of this._chatCompletions)e&&(t.completion_tokens+=e.completion_tokens,t.prompt_tokens+=e.prompt_tokens,t.total_tokens+=e.total_tokens);
  return t
},
Ud=function(t){
  if(t.n!=null&&t.n>1)throw new G("ChatCompletion convenience helpers only support n=1 at this time. To use n>1, please use chat.completions.create() directly.")
},
Qa=function(t){
  return typeof t=="string"?t:t===void 0?"undefined":JSON.stringify(t)
};
class jr extends Bd{
  static runFunctions(e,n,r){
    const s=new jr,
    a={
      ...r,
      headers:{
        ...r?.headers,
        "X-Stainless-Helper-Method":"runFunctions"
      }
    };
    return s._run(()=>s._runFunctions(e,n,a)),
    s
  }
  static runTools(e,n,r){
    const s=new jr,
    a={
      ...r,
      headers:{
        ...r?.headers,
        "X-Stainless-Helper-Method":"runTools"
      }
    };
    return s._run(()=>s._runTools(e,n,a)),
    s
  }
  _addMessage(e,n=!0){
    super._addMessage(e,n),
    Kn(e)&&e.content&&this._emit("content",e.content)
  }
}
const vh=1,
_r=2,
xh=4,
fa=8,
Sh=16,
jc=32,
Ah=64,
Eh=128,
Oh=256,
Dc=511;
class kh extends Error{
  
}
class Th extends Error{
  
}
const Ch=(t,e)=>{
  const n=t.length;
  let r=0;
  const s=u=>{
    throw new kh(`${u
    } at position ${r
    }`)
  },
  a=u=>{
    throw new Th(`${u
    } at position ${r
    }`)
  },
  o=()=>(p(),r>=n&&s("Unexpected end of input"),t[r]==='"'?i():t[r]==="{"?c():t[r]==="["?l():t.substring(r,r+4)==="null"||Sh&e&&n-r<4&&"null".startsWith(t.substring(r))?(r+=4,null):t.substring(r,r+4)==="true"||jc&e&&n-r<4&&"true".startsWith(t.substring(r))?(r+=4,!0):t.substring(r,r+5)==="false"||jc&e&&n-r<5&&"false".startsWith(t.substring(r))?(r+=5,!1):t.substring(r,r+8)==="Infinity"||Eh&e&&n-r<8&&"Infinity".startsWith(t.substring(r))?(r+=8,1/0):t.substring(r,r+9)==="-Infinity"||Oh&e&&1<n-r&&n-r<9&&"-Infinity".startsWith(t.substring(r))?(r+=9,-1/0):t.substring(r,r+3)==="NaN"||Ah&e&&n-r<3&&"NaN".startsWith(t.substring(r))?(r+=3,NaN):d()),
  i=()=>{
    const u=r;
    let f=!1;
    for(r++;r<n&&(t[r]!=='"'||f&&t[r-1]==="\\");)f=t[r]==="\\"&&!f,
    r++;
    if(t.charAt(r)=='"')try{
      return JSON.parse(t.substring(u,++r-Number(f)))
    }
    catch(y){
      a(String(y))
    }
    else if(vh&e)try{
      return JSON.parse(t.substring(u,r-Number(f))+'"')
    }
    catch{
      return JSON.parse(t.substring(u,t.lastIndexOf("\\"))+'"')
    }
    s("Unterminated string literal")
  },
  c=()=>{
    r++,
    p();
    const u={
      
    };
    try{
      for(;t[r]!=="}";){
        if(p(),r>=n&&fa&e)return u;
        const f=i();
        p(),
        r++;
        try{
          const y=o();
          Object.defineProperty(u,f,{
            value:y,writable:!0,enumerable:!0,configurable:!0
          })
        }
        catch(y){
          if(fa&e)return u;
          throw y
        }
        p(),
        t[r]===","&&r++
      }
    }
    catch{
      if(fa&e)return u;
      s("Expected '}' at end of object")
    }
    return r++,
    u
  },
  l=()=>{
    r++;
    const u=[];
    try{
      for(;t[r]!=="]";)u.push(o()),
      p(),
      t[r]===","&&r++
    }
    catch{
      if(xh&e)return u;
      s("Expected ']' at end of array")
    }
    return r++,
    u
  },
  d=()=>{
    if(r===0){
      t==="-"&&_r&e&&s("Not sure what '-' is");
      try{
        return JSON.parse(t)
      }
      catch(f){
        if(_r&e)try{
          return t[t.length-1]==="."?JSON.parse(t.substring(0,t.lastIndexOf("."))):JSON.parse(t.substring(0,t.lastIndexOf("e")))
        }
        catch{
          
        }
        a(String(f))
      }
    }
    const u=r;
    for(t[r]==="-"&&r++;t[r]&&!",]}".includes(t[r]);)r++;
    r!=n||_r&e||s("Unterminated number literal");
    try{
      return JSON.parse(t.substring(u,r))
    }
    catch{
      t.substring(u,r)==="-"&&_r&e&&s("Not sure what '-' is");
      try{
        return JSON.parse(t.substring(u,t.lastIndexOf("e")))
      }
      catch(y){
        a(String(y))
      }
    }
  },
  p=()=>{
    for(;r<n&&` 
\r	`.includes(t[r]);)r++
  };
  return o()
},
Mc=t=>(function(e,n=Dc){
  if(typeof e!="string")throw new TypeError("expecting str, got "+typeof e);if(!e.trim())throw new Error(`${e
  } is empty`);return Ch(e.trim(),n)
})(t,Dc^_r);
var Ue,
Ut,
Pn,
Xt,
ha,
Kr,
ma,
ya,
ga,
Gr,
_a,
Lc,
In=function(t,e,n,r,s){
  if(r==="m")throw new TypeError("Private method is not writable");
  if(r==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");
  if(typeof e=="function"?t!==e||!s:!e.has(t))throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return r==="a"?s.call(t,n):s?s.value=n:e.set(t,n),
  n
},
Ae=function(t,e,n,r){
  if(n==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");
  if(typeof e=="function"?t!==e||!r:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n==="m"?r:n==="a"?r.call(t):r?r.value:e.get(t)
};
class Dr extends Bd{
  constructor(e){
    super(),
    Ue.add(this),
    Ut.set(this,void 0),
    Pn.set(this,void 0),
    Xt.set(this,void 0),
    In(this,Ut,e,"f"),
    In(this,Pn,[],"f")
  }
  get currentChatCompletionSnapshot(){
    return Ae(this,Xt,"f")
  }
  static fromReadableStream(e){
    const n=new Dr(null);
    return n._run(()=>n._fromReadableStream(e)),
    n
  }
  static createChatCompletion(e,n,r){
    const s=new Dr(n);
    return s._run(()=>s._runChatCompletion(e,{
      ...n,stream:!0
    },{
      ...r,headers:{
        ...r?.headers,"X-Stainless-Helper-Method":"stream"
      }
    })),
    s
  }
  async _createChatCompletion(e,n,r){
    super._createChatCompletion;
    const s=r?.signal;
    s&&(s.aborted&&this.controller.abort(),s.addEventListener("abort",()=>this.controller.abort())),
    Ae(this,Ue,"m",ha).call(this);
    const a=await e.chat.completions.create({
      ...n,stream:!0
    },{
      ...r,signal:this.controller.signal
    });
    this._connected();
    for await(const o of a)Ae(this,Ue,"m",ma).call(this,o);
    if(a.controller.signal?.aborted)throw new mt;
    return this._addChatCompletion(Ae(this,Ue,"m",Gr).call(this))
  }
  async _fromReadableStream(e,n){
    const r=n?.signal;
    r&&(r.aborted&&this.controller.abort(),r.addEventListener("abort",()=>this.controller.abort())),
    Ae(this,Ue,"m",ha).call(this),
    this._connected();
    const s=Mt.fromReadableStream(e,this.controller);
    let a;
    for await(const o of s)a&&a!==o.id&&this._addChatCompletion(Ae(this,Ue,"m",Gr).call(this)),
    Ae(this,Ue,"m",ma).call(this,o),
    a=o.id;
    if(s.controller.signal?.aborted)throw new mt;
    return this._addChatCompletion(Ae(this,Ue,"m",Gr).call(this))
  }
  [(Ut=new WeakMap,Pn=new WeakMap,Xt=new WeakMap,Ue=new WeakSet,ha=function(){
    this.ended||In(this,Xt,void 0,"f")
  },Kr=function(e){
    let n=Ae(this,Pn,"f")[e.index];return n||(n={
      content_done:!1,refusal_done:!1,logprobs_content_done:!1,logprobs_refusal_done:!1,done_tool_calls:new Set,current_tool_call_index:null
    },Ae(this,Pn,"f")[e.index]=n,n)
  },ma=function(e){
    if(this.ended)return;const n=Ae(this,Ue,"m",Lc).call(this,e);this._emit("chunk",e,n);for(const r of e.choices){
      const s=n.choices[r.index];r.delta.content!=null&&s.message?.role==="assistant"&&s.message?.content&&(this._emit("content",r.delta.content,s.message.content),this._emit("content.delta",{
        delta:r.delta.content,snapshot:s.message.content,parsed:s.message.parsed
      })),r.delta.refusal!=null&&s.message?.role==="assistant"&&s.message?.refusal&&this._emit("refusal.delta",{
        delta:r.delta.refusal,snapshot:s.message.refusal
      }),r.logprobs?.content!=null&&s.message?.role==="assistant"&&this._emit("logprobs.content.delta",{
        content:r.logprobs?.content,snapshot:s.logprobs?.content??[]
      }),r.logprobs?.refusal!=null&&s.message?.role==="assistant"&&this._emit("logprobs.refusal.delta",{
        refusal:r.logprobs?.refusal,snapshot:s.logprobs?.refusal??[]
      });const a=Ae(this,Ue,"m",Kr).call(this,s);s.finish_reason&&(Ae(this,Ue,"m",ga).call(this,s),a.current_tool_call_index!=null&&Ae(this,Ue,"m",ya).call(this,s,a.current_tool_call_index));for(const o of r.delta.tool_calls??[])a.current_tool_call_index!==o.index&&(Ae(this,Ue,"m",ga).call(this,s),a.current_tool_call_index!=null&&Ae(this,Ue,"m",ya).call(this,s,a.current_tool_call_index)),a.current_tool_call_index=o.index;for(const o of r.delta.tool_calls??[]){
        const i=s.message.tool_calls?.[o.index];i?.type&&(i?.type==="function"?this._emit("tool_calls.function.arguments.delta",{
          name:i.function?.name,index:o.index,arguments:i.function.arguments,parsed_arguments:i.function.parsed_arguments,arguments_delta:o.function?.arguments??""
        }):(i?.type,void 0))
      }
    }
  },ya=function(e,n){
    if(Ae(this,Ue,"m",Kr).call(this,e).done_tool_calls.has(n))return;const r=e.message.tool_calls?.[n];if(!r)throw new Error("no tool call snapshot");if(!r.type)throw new Error("tool call snapshot missing `type`");if(r.type==="function"){
      const s=Ae(this,Ut,"f")?.tools?.find(a=>a.type==="function"&&a.function.name===r.function.name);this._emit("tool_calls.function.arguments.done",{
        name:r.function.name,index:n,arguments:r.function.arguments,parsed_arguments:$r(s)?s.$parseRaw(r.function.arguments):s?.function.strict?JSON.parse(r.function.arguments):null
      })
    }
    else r.type
  },ga=function(e){
    const n=Ae(this,Ue,"m",Kr).call(this,e);if(e.message.content&&!n.content_done){
      n.content_done=!0;const r=Ae(this,Ue,"m",_a).call(this);this._emit("content.done",{
        content:e.message.content,parsed:r?r.$parseRaw(e.message.content):null
      })
    }
    e.message.refusal&&!n.refusal_done&&(n.refusal_done=!0,this._emit("refusal.done",{
      refusal:e.message.refusal
    })),e.logprobs?.content&&!n.logprobs_content_done&&(n.logprobs_content_done=!0,this._emit("logprobs.content.done",{
      content:e.logprobs.content
    })),e.logprobs?.refusal&&!n.logprobs_refusal_done&&(n.logprobs_refusal_done=!0,this._emit("logprobs.refusal.done",{
      refusal:e.logprobs.refusal
    }))
  },Gr=function(){
    if(this.ended)throw new G("stream has ended, this shouldn't happen");const e=Ae(this,Xt,"f");if(!e)throw new G("request ended without sending any chunks");return In(this,Xt,void 0,"f"),In(this,Pn,[],"f"),(function(n,r){
      const{
        id:s,choices:a,created:o,model:i,system_fingerprint:c,...l
      }
      =n,d={
        ...l,id:s,choices:a.map(({
          message:p,finish_reason:u,index:f,logprobs:y,...m
        })=>{
          if(!u)throw new G(`missing finish_reason for choice ${f
          }`);const{
            content:_=null,function_call:g,tool_calls:w,...A
          }
          =p,$=p.role;if(!$)throw new G(`missing role for choice ${f
          }`);if(g){
            const{
              arguments:k,name:C
            }
            =g;if(k==null)throw new G(`missing function_call.arguments for choice ${f
            }`);if(!C)throw new G(`missing function_call.name for choice ${f
            }`);return{
              ...m,message:{
                content:_,function_call:{
                  arguments:k,name:C
                },role:$,refusal:p.refusal??null
              },finish_reason:u,index:f,logprobs:y
            }
          }
          return w?{
            ...m,index:f,finish_reason:u,logprobs:y,message:{
              ...A,role:$,content:_,refusal:p.refusal??null,tool_calls:w.map((k,C)=>{
                const{
                  function:R,type:B,id:z,...L
                }
                =k,{
                  arguments:S,name:D,...re
                }
                =R||{
                  
                };if(z==null)throw new G(`missing choices[${f
                }].tool_calls[${C
                }].id
${Zr(n)
                }`);if(B==null)throw new G(`missing choices[${f
                }].tool_calls[${C
                }].type
${Zr(n)
                }`);if(D==null)throw new G(`missing choices[${f
                }].tool_calls[${C
                }].function.name
${Zr(n)
                }`);if(S==null)throw new G(`missing choices[${f
                }].tool_calls[${C
                }].function.arguments
${Zr(n)
                }`);return{
                  ...L,id:z,type:B,function:{
                    ...re,name:D,arguments:S
                  }
                }
              })
            }
          }
          :{
            ...m,message:{
              ...A,content:_,role:$,refusal:p.refusal??null
            },finish_reason:u,index:f,logprobs:y
          }
        }),created:o,model:i,object:"chat.completion",...c?{
          system_fingerprint:c
        }
        :{
          
        }
      };return(function(p,u){
        return u&&Ic(u)?bo(p,u):{
          ...p,choices:p.choices.map(f=>({
            ...f,message:{
              ...f.message,parsed:null,...f.message.tool_calls?{
                tool_calls:f.message.tool_calls
              }
              :void 0
            }
          }))
        }
      })(d,r)
    })(e,Ae(this,Ut,"f"))
  },_a=function(){
    const e=Ae(this,Ut,"f")?.response_format;return _o(e)?e:null
  },Lc=function(e){
    var n,r,s,a;let o=Ae(this,Xt,"f");const{
      choices:i,...c
    }
    =e;o?Object.assign(o,c):o=In(this,Xt,{
      ...c,choices:[]
    },"f");for(const{
      delta:l,finish_reason:d,index:p,logprobs:u=null,...f
    }
    of e.choices){
      let y=o.choices[p];if(y||(y=o.choices[p]={
        finish_reason:d,index:p,message:{
          
        },logprobs:u,...f
      }),u)if(y.logprobs){
        const{
          content:k,refusal:C,...R
        }
        =u;Object.assign(y.logprobs,R),k&&((n=y.logprobs).content??(n.content=[]),y.logprobs.content.push(...k)),C&&((r=y.logprobs).refusal??(r.refusal=[]),y.logprobs.refusal.push(...C))
      }
      else y.logprobs=Object.assign({
        
      },u);if(d&&(y.finish_reason=d,Ae(this,Ut,"f")&&Ic(Ae(this,Ut,"f")))){
        if(d==="length")throw new vd;if(d==="content_filter")throw new xd
      }
      if(Object.assign(y,f),!l)continue;const{
        content:m,refusal:_,function_call:g,role:w,tool_calls:A,...$
      }
      =l;if(Object.assign(y.message,$),_&&(y.message.refusal=(y.message.refusal||"")+_),w&&(y.message.role=w),g&&(y.message.function_call?(g.name&&(y.message.function_call.name=g.name),g.arguments&&((s=y.message.function_call).arguments??(s.arguments=""),y.message.function_call.arguments+=g.arguments)):y.message.function_call=g),m&&(y.message.content=(y.message.content||"")+m,!y.message.refusal&&Ae(this,Ue,"m",_a).call(this)&&(y.message.parsed=Mc(y.message.content))),A){
        y.message.tool_calls||(y.message.tool_calls=[]);for(const{
          index:k,id:C,type:R,function:B,...z
        }
        of A){
          const L=(a=y.message.tool_calls)[k]??(a[k]={
            
          });Object.assign(L,z),C&&(L.id=C),R&&(L.type=R),B&&(L.function??(L.function={
            name:B.name??"",arguments:""
          })),B?.name&&(L.function.name=B.name),B?.arguments&&(L.function.arguments+=B.arguments,wh(Ae(this,Ut,"f"),L)&&(L.function.parsed_arguments=Mc(L.function.arguments)))
        }
      }
    }
    return o
  },Symbol.asyncIterator)](){
    const e=[],
    n=[];
    let r=!1;
    return this.on("chunk",s=>{
      const a=n.shift();a?a.resolve(s):e.push(s)
    }),
    this.on("end",()=>{
      r=!0;for(const s of n)s.resolve(void 0);n.length=0
    }),
    this.on("abort",s=>{
      r=!0;for(const a of n)a.reject(s);n.length=0
    }),
    this.on("error",s=>{
      r=!0;for(const a of n)a.reject(s);n.length=0
    }),
    {
      next:async()=>e.length?{
        value:e.shift(),
        done:!1
      }
      :r?{
        value:void 0,
        done:!0
      }
      :new Promise((s,a)=>n.push({
        resolve:s,reject:a
      })).then(s=>s?{
        value:s,done:!1
      }
      :{
        value:void 0,done:!0
      }),
      return:async()=>(this.abort(),{
        value:void 0,done:!0
      })
    }
  }
  toReadableStream(){
    return new Mt(this[Symbol.asyncIterator].bind(this),this.controller).toReadableStream()
  }
}
function Zr(t){
  return JSON.stringify(t)
}
class Gn extends Dr{
  static fromReadableStream(e){
    const n=new Gn(null);
    return n._run(()=>n._fromReadableStream(e)),
    n
  }
  static runFunctions(e,n,r){
    const s=new Gn(null),
    a={
      ...r,
      headers:{
        ...r?.headers,
        "X-Stainless-Helper-Method":"runFunctions"
      }
    };
    return s._run(()=>s._runFunctions(e,n,a)),
    s
  }
  static runTools(e,n,r){
    const s=new Gn(n),
    a={
      ...r,
      headers:{
        ...r?.headers,
        "X-Stainless-Helper-Method":"runTools"
      }
    };
    return s._run(()=>s._runTools(e,n,a)),
    s
  }
}
let qd=class extends J{
  parse(t,e){
    return(function(n){
      for(const r of n??[]){
        if(r.type!=="function")throw new G(`Currently only \`function\` tool types support auto-parsing; Received \`${r.type
        }\``);if(r.function.strict!==!0)throw new G(`The \`${r.function.name
        }\` tool is not marked with \`strict: true\`. Only strict function tools can be auto-parsed`)
      }
    })(t.tools),
    this._client.chat.completions.create(t,{
      ...e,headers:{
        ...e?.headers,"X-Stainless-Helper-Method":"beta.chat.completions.parse"
      }
    })._thenUnwrap(n=>bo(n,t))
  }
  runFunctions(t,e){
    return t.stream?Gn.runFunctions(this._client,t,e):jr.runFunctions(this._client,t,e)
  }
  runTools(t,e){
    return t.stream?Gn.runTools(this._client,t,e):jr.runTools(this._client,t,e)
  }
  stream(t,e){
    return Dr.createChatCompletion(this._client,t,e)
  }
};
class eo extends J{
  constructor(){
    super(...arguments),
    this.completions=new qd(this._client)
  }
}
(function(t){
  t.Completions=qd
})(eo||(eo={
  
}));
class Hd extends J{
  create(e,n){
    return this._client.post("/realtime/sessions",{
      body:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
}
class zd extends J{
  create(e,n){
    return this._client.post("/realtime/transcription_sessions",{
      body:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
}
class js extends J{
  constructor(){
    super(...arguments),
    this.sessions=new Hd(this._client),
    this.transcriptionSessions=new zd(this._client)
  }
}
js.Sessions=Hd,
js.TranscriptionSessions=zd;
class wo extends J{
  create(e,n,r){
    return this._client.post(`/threads/${e
    }/messages`,{
      body:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  retrieve(e,n,r){
    return this._client.get(`/threads/${e
    }/messages/${n
    }`,{
      ...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  update(e,n,r,s){
    return this._client.post(`/threads/${e
    }/messages/${n
    }`,{
      body:r,...s,headers:{
        "OpenAI-Beta":"assistants=v2",...s?.headers
      }
    })
  }
  list(e,n={
    
  },r){
    return Re(n)?this.list(e,{
      
    },n):this._client.getAPIList(`/threads/${e
    }/messages`,vo,{
      query:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  del(e,n,r){
    return this._client.delete(`/threads/${e
    }/messages/${n
    }`,{
      ...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
}
class vo extends qe{
  
}
wo.MessagesPage=vo;
class xo extends J{
  retrieve(e,n,r,s={
    
  },a){
    return Re(s)?this.retrieve(e,n,r,{
      
    },s):this._client.get(`/threads/${e
    }/runs/${n
    }/steps/${r
    }`,{
      query:s,...a,headers:{
        "OpenAI-Beta":"assistants=v2",...a?.headers
      }
    })
  }
  list(e,n,r={
    
  },s){
    return Re(r)?this.list(e,n,{
      
    },r):this._client.getAPIList(`/threads/${e
    }/runs/${n
    }/steps`,So,{
      query:r,...s,headers:{
        "OpenAI-Beta":"assistants=v2",...s?.headers
      }
    })
  }
}
class So extends qe{
  
}
xo.RunStepsPage=So;
let Er=class extends J{
  constructor(){
    super(...arguments),
    this.steps=new xo(this._client)
  }
  create(t,e,n){
    const{
      include:r,
      ...s
    }
    =e;
    return this._client.post(`/threads/${t
    }/runs`,{
      query:{
        include:r
      },body:s,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      },stream:e.stream??!1
    })
  }
  retrieve(t,e,n){
    return this._client.get(`/threads/${t
    }/runs/${e
    }`,{
      ...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  update(t,e,n,r){
    return this._client.post(`/threads/${t
    }/runs/${e
    }`,{
      body:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  list(t,e={
    
  },n){
    return Re(e)?this.list(t,{
      
    },e):this._client.getAPIList(`/threads/${t
    }/runs`,Ao,{
      query:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  cancel(t,e,n){
    return this._client.post(`/threads/${t
    }/runs/${e
    }/cancel`,{
      ...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  async createAndPoll(t,e,n){
    const r=await this.create(t,e,n);
    return await this.poll(t,r.id,n)
  }
  createAndStream(t,e,n){
    return At.createAssistantStream(t,this._client.beta.threads.runs,e,n)
  }
  async poll(t,e,n){
    const r={
      ...n?.headers,
      "X-Stainless-Poll-Helper":"true"
    };
    for(n?.pollIntervalMs&&(r["X-Stainless-Custom-Poll-Interval"]=n.pollIntervalMs.toString());;){
      const{
        data:s,
        response:a
      }
      =await this.retrieve(t,e,{
        ...n,headers:{
          ...n?.headers,...r
        }
      }).withResponse();
      switch(s.status){
        case"queued":case"in_progress":case"cancelling":let o=5e3;
        if(n?.pollIntervalMs)o=n.pollIntervalMs;
        else{
          const i=a.headers.get("openai-poll-after-ms");
          if(i){
            const c=parseInt(i);
            isNaN(c)||(o=c)
          }
        }
        await Lr(o);
        break;
        case"requires_action":case"incomplete":case"cancelled":case"completed":case"failed":case"expired":return s
      }
    }
  }
  stream(t,e,n){
    return At.createAssistantStream(t,this._client.beta.threads.runs,e,n)
  }
  submitToolOutputs(t,e,n,r){
    return this._client.post(`/threads/${t
    }/runs/${e
    }/submit_tool_outputs`,{
      body:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      },stream:n.stream??!1
    })
  }
  async submitToolOutputsAndPoll(t,e,n,r){
    const s=await this.submitToolOutputs(t,e,n,r);
    return await this.poll(t,s.id,r)
  }
  submitToolOutputsStream(t,e,n,r){
    return At.createToolAssistantStream(t,e,this._client.beta.threads.runs,n,r)
  }
};
class Ao extends qe{
  
}
Er.RunsPage=Ao,
Er.Steps=xo,
Er.RunStepsPage=So;
class Un extends J{
  constructor(){
    super(...arguments),
    this.runs=new Er(this._client),
    this.messages=new wo(this._client)
  }
  create(e={
    
  },n){
    return Re(e)?this.create({
      
    },e):this._client.post("/threads",{
      body:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  retrieve(e,n){
    return this._client.get(`/threads/${e
    }`,{
      ...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  update(e,n,r){
    return this._client.post(`/threads/${e
    }`,{
      body:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  del(e,n){
    return this._client.delete(`/threads/${e
    }`,{
      ...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  createAndRun(e,n){
    return this._client.post("/threads/runs",{
      body:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      },stream:e.stream??!1
    })
  }
  async createAndRunPoll(e,n){
    const r=await this.createAndRun(e,n);
    return await this.runs.poll(r.thread_id,r.id,n)
  }
  createAndRunStream(e,n){
    return At.createThreadAssistantStream(e,this._client.beta.threads,n)
  }
}
Un.Runs=Er,
Un.RunsPage=Ao,
Un.Messages=wo,
Un.MessagesPage=vo;
class Bn extends J{
  constructor(){
    super(...arguments),
    this.realtime=new js(this._client),
    this.chat=new eo(this._client),
    this.assistants=new yo(this._client),
    this.threads=new Un(this._client)
  }
}
Bn.Realtime=js,
Bn.Assistants=yo,
Bn.AssistantsPage=go,
Bn.Threads=Un;
class Wd extends J{
  create(e,n){
    return this._client.post("/completions",{
      body:e,...n,stream:e.stream??!1
    })
  }
}
class Kd extends J{
  retrieve(e,n,r){
    return this._client.get(`/containers/${e
    }/files/${n
    }/content`,{
      ...r,headers:{
        Accept:"application/binary",...r?.headers
      },__binaryResponse:!0
    })
  }
}
let Ds=class extends J{
  constructor(){
    super(...arguments),
    this.content=new Kd(this._client)
  }
  create(t,e,n){
    return this._client.post(`/containers/${t
    }/files`,Cn({
      body:e,...n
    }))
  }
  retrieve(t,e,n){
    return this._client.get(`/containers/${t
    }/files/${e
    }`,n)
  }
  list(t,e={
    
  },n){
    return Re(e)?this.list(t,{
      
    },e):this._client.getAPIList(`/containers/${t
    }/files`,Eo,{
      query:e,...n
    })
  }
  del(t,e,n){
    return this._client.delete(`/containers/${t
    }/files/${e
    }`,{
      ...n,headers:{
        Accept:"*/*",...n?.headers
      }
    })
  }
};
class Eo extends qe{
  
}
Ds.FileListResponsesPage=Eo,
Ds.Content=Kd;
class Or extends J{
  constructor(){
    super(...arguments),
    this.files=new Ds(this._client)
  }
  create(e,n){
    return this._client.post("/containers",{
      body:e,...n
    })
  }
  retrieve(e,n){
    return this._client.get(`/containers/${e
    }`,n)
  }
  list(e={
    
  },n){
    return Re(e)?this.list({
      
    },e):this._client.getAPIList("/containers",Oo,{
      query:e,...n
    })
  }
  del(e,n){
    return this._client.delete(`/containers/${e
    }`,{
      ...n,headers:{
        Accept:"*/*",...n?.headers
      }
    })
  }
}
class Oo extends qe{
  
}
Or.ContainerListResponsesPage=Oo,
Or.Files=Ds,
Or.FileListResponsesPage=Eo;
class Gd extends J{
  create(e,n){
    const r=!!e.encoding_format;
    let s=r?e.encoding_format:"base64";
    r&&cn(0,"User defined encoding_format:",e.encoding_format);
    const a=this._client.post("/embeddings",{
      body:{
        ...e,encoding_format:s
      },...n
    });
    return r?a:(cn(0,"Decoding base64 embeddings to float32 array"),a._thenUnwrap(o=>(o&&o.data&&o.data.forEach(i=>{
      const c=i.embedding;i.embedding=(l=>{
        if(typeof Buffer<"u"){
          const d=Buffer.from(l,"base64");return Array.from(new Float32Array(d.buffer,d.byteOffset,d.length/Float32Array.BYTES_PER_ELEMENT))
        }
        {
          const d=atob(l),p=d.length,u=new Uint8Array(p);for(let f=0;f<p;f++)u[f]=d.charCodeAt(f);return Array.from(new Float32Array(u.buffer))
        }
      })(c)
    }),o)))
  }
}
class ko extends J{
  retrieve(e,n,r,s){
    return this._client.get(`/evals/${e
    }/runs/${n
    }/output_items/${r
    }`,s)
  }
  list(e,n,r={
    
  },s){
    return Re(r)?this.list(e,n,{
      
    },r):this._client.getAPIList(`/evals/${e
    }/runs/${n
    }/output_items`,To,{
      query:r,...s
    })
  }
}
class To extends qe{
  
}
ko.OutputItemListResponsesPage=To;
class kr extends J{
  constructor(){
    super(...arguments),
    this.outputItems=new ko(this._client)
  }
  create(e,n,r){
    return this._client.post(`/evals/${e
    }/runs`,{
      body:n,...r
    })
  }
  retrieve(e,n,r){
    return this._client.get(`/evals/${e
    }/runs/${n
    }`,r)
  }
  list(e,n={
    
  },r){
    return Re(n)?this.list(e,{
      
    },n):this._client.getAPIList(`/evals/${e
    }/runs`,Co,{
      query:n,...r
    })
  }
  del(e,n,r){
    return this._client.delete(`/evals/${e
    }/runs/${n
    }`,r)
  }
  cancel(e,n,r){
    return this._client.post(`/evals/${e
    }/runs/${n
    }`,r)
  }
}
class Co extends qe{
  
}
kr.RunListResponsesPage=Co,
kr.OutputItems=ko,
kr.OutputItemListResponsesPage=To;
class Tr extends J{
  constructor(){
    super(...arguments),
    this.runs=new kr(this._client)
  }
  create(e,n){
    return this._client.post("/evals",{
      body:e,...n
    })
  }
  retrieve(e,n){
    return this._client.get(`/evals/${e
    }`,n)
  }
  update(e,n,r){
    return this._client.post(`/evals/${e
    }`,{
      body:n,...r
    })
  }
  list(e={
    
  },n){
    return Re(e)?this.list({
      
    },e):this._client.getAPIList("/evals",Ro,{
      query:e,...n
    })
  }
  del(e,n){
    return this._client.delete(`/evals/${e
    }`,n)
  }
}
class Ro extends qe{
  
}
Tr.EvalListResponsesPage=Ro,
Tr.Runs=kr,
Tr.RunListResponsesPage=Co;
let Po=class extends J{
  create(t,e){
    return this._client.post("/files",Cn({
      body:t,...e
    }))
  }
  retrieve(t,e){
    return this._client.get(`/files/${t
    }`,e)
  }
  list(t={
    
  },e){
    return Re(t)?this.list({
      
    },t):this._client.getAPIList("/files",Io,{
      query:t,...e
    })
  }
  del(t,e){
    return this._client.delete(`/files/${t
    }`,e)
  }
  content(t,e){
    return this._client.get(`/files/${t
    }/content`,{
      ...e,headers:{
        Accept:"application/binary",...e?.headers
      },__binaryResponse:!0
    })
  }
  retrieveContent(t,e){
    return this._client.get(`/files/${t
    }/content`,e)
  }
  async waitForProcessing(t,{
    pollInterval:e=5e3,maxWait:n=18e5
  }
  ={
    
  }){
    const r=new Set(["processed","error","deleted"]),
    s=Date.now();
    let a=await this.retrieve(t);
    for(;!a.status||!r.has(a.status);)if(await Lr(e),a=await this.retrieve(t),Date.now()-s>n)throw new po({
      message:`Giving up on waiting for file ${t
      } to finish processing after ${n
      } milliseconds.`
    });
    return a
  }
};
class Io extends qe{
  
}
Po.FileObjectsPage=Io;
class Zd extends J{
  
}
let Vd=class extends J{
  run(t,e){
    return this._client.post("/fine_tuning/alpha/graders/run",{
      body:t,...e
    })
  }
  validate(t,e){
    return this._client.post("/fine_tuning/alpha/graders/validate",{
      body:t,...e
    })
  }
};
class No extends J{
  constructor(){
    super(...arguments),
    this.graders=new Vd(this._client)
  }
}
No.Graders=Vd;
class jo extends J{
  create(e,n,r){
    return this._client.getAPIList(`/fine_tuning/checkpoints/${e
    }/permissions`,Do,{
      body:n,method:"post",...r
    })
  }
  retrieve(e,n={
    
  },r){
    return Re(n)?this.retrieve(e,{
      
    },n):this._client.get(`/fine_tuning/checkpoints/${e
    }/permissions`,{
      query:n,...r
    })
  }
  del(e,n,r){
    return this._client.delete(`/fine_tuning/checkpoints/${e
    }/permissions/${n
    }`,r)
  }
}
class Do extends Hs{
  
}
jo.PermissionCreateResponsesPage=Do;
let Ms=class extends J{
  constructor(){
    super(...arguments),
    this.permissions=new jo(this._client)
  }
};
Ms.Permissions=jo,
Ms.PermissionCreateResponsesPage=Do;
class Mo extends J{
  list(e,n={
    
  },r){
    return Re(n)?this.list(e,{
      
    },n):this._client.getAPIList(`/fine_tuning/jobs/${e
    }/checkpoints`,Lo,{
      query:n,...r
    })
  }
}
class Lo extends qe{
  
}
Mo.FineTuningJobCheckpointsPage=Lo;
class qn extends J{
  constructor(){
    super(...arguments),
    this.checkpoints=new Mo(this._client)
  }
  create(e,n){
    return this._client.post("/fine_tuning/jobs",{
      body:e,...n
    })
  }
  retrieve(e,n){
    return this._client.get(`/fine_tuning/jobs/${e
    }`,n)
  }
  list(e={
    
  },n){
    return Re(e)?this.list({
      
    },e):this._client.getAPIList("/fine_tuning/jobs",$o,{
      query:e,...n
    })
  }
  cancel(e,n){
    return this._client.post(`/fine_tuning/jobs/${e
    }/cancel`,n)
  }
  listEvents(e,n={
    
  },r){
    return Re(n)?this.listEvents(e,{
      
    },n):this._client.getAPIList(`/fine_tuning/jobs/${e
    }/events`,Fo,{
      query:n,...r
    })
  }
  pause(e,n){
    return this._client.post(`/fine_tuning/jobs/${e
    }/pause`,n)
  }
  resume(e,n){
    return this._client.post(`/fine_tuning/jobs/${e
    }/resume`,n)
  }
}
class $o extends qe{
  
}
class Fo extends qe{
  
}
qn.FineTuningJobsPage=$o,
qn.FineTuningJobEventsPage=Fo,
qn.Checkpoints=Mo,
qn.FineTuningJobCheckpointsPage=Lo;
class sn extends J{
  constructor(){
    super(...arguments),
    this.methods=new Zd(this._client),
    this.jobs=new qn(this._client),
    this.checkpoints=new Ms(this._client),
    this.alpha=new No(this._client)
  }
}
sn.Methods=Zd,
sn.Jobs=qn,
sn.FineTuningJobsPage=$o,
sn.FineTuningJobEventsPage=Fo,
sn.Checkpoints=Ms,
sn.Alpha=No;
class Jd extends J{
  
}
class Uo extends J{
  constructor(){
    super(...arguments),
    this.graderModels=new Jd(this._client)
  }
}
Uo.GraderModels=Jd;
class Yd extends J{
  createVariation(e,n){
    return this._client.post("/images/variations",Cn({
      body:e,...n
    }))
  }
  edit(e,n){
    return this._client.post("/images/edits",Cn({
      body:e,...n
    }))
  }
  generate(e,n){
    return this._client.post("/images/generations",{
      body:e,...n
    })
  }
}
class Bo extends J{
  retrieve(e,n){
    return this._client.get(`/models/${e
    }`,n)
  }
  list(e){
    return this._client.getAPIList("/models",qo,e)
  }
  del(e,n){
    return this._client.delete(`/models/${e
    }`,n)
  }
}
class qo extends Hs{
  
}
Bo.ModelsPage=qo;
class Xd extends J{
  create(e,n){
    return this._client.post("/moderations",{
      body:e,...n
    })
  }
}
function Rh(t,e){
  return e&&(function(n){
    return!!_o(n.text?.format)
  })(e)?Qd(t,e):{
    ...t,
    output_parsed:null,
    output:t.output.map(n=>n.type==="function_call"?{
      ...n,parsed_arguments:null
    }
    :n.type==="message"?{
      ...n,content:n.content.map(r=>({
        ...r,parsed:null
      }))
    }
    :n)
  }
}
function Qd(t,e){
  const n=t.output.map(s=>{
    if(s.type==="function_call")return{
      ...s,parsed_arguments:Ih(e,s)
    };if(s.type==="message"){
      const a=s.content.map(o=>o.type==="output_text"?{
        ...o,parsed:Ph(e,o.text)
      }
      :o);return{
        ...s,content:a
      }
    }
    return s
  }),
  r=Object.assign({
    
  },t,{
    output:n
  });
  return Object.getOwnPropertyDescriptor(t,"output_text")||ep(r),
  Object.defineProperty(r,"output_parsed",{
    enumerable:!0,get(){
      for(const s of r.output)if(s.type==="message"){
        for(const a of s.content)if(a.type==="output_text"&&a.parsed!==null)return a.parsed
      }
      return null
    }
  }),
  r
}
function Ph(t,e){
  return t.text?.format?.type!=="json_schema"?null:"$parseRaw"in t.text?.format?(t.text?.format).$parseRaw(e):JSON.parse(e)
}
function Ih(t,e){
  const n=(r=t.tools??[],s=e.name,r.find(o=>o.type==="function"&&o.name===s));
  var r,
  s,
  a;
  return{
    ...e,
    ...e,
    parsed_arguments:(a=n,a?.$brand==="auto-parseable-tool"?n.$parseRaw(e.arguments):n?.strict?JSON.parse(e.arguments):null)
  }
}
function ep(t){
  const e=[];
  for(const n of t.output)if(n.type==="message")for(const r of n.content)r.type==="output_text"&&e.push(r.text);
  t.output_text=e.join("")
}
class tp extends J{
  list(e,n={
    
  },r){
    return Re(n)?this.list(e,{
      
    },n):this._client.getAPIList(`/responses/${e
    }/input_items`,Nh,{
      query:n,...r
    })
  }
}
var Nn,
Vr,
Qt,
Jr,
$c,
Fc,
Uc,
Bc,
jn=function(t,e,n,r,s){
  if(r==="m")throw new TypeError("Private method is not writable");
  if(r==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");
  if(typeof e=="function"?t!==e||!s:!e.has(t))throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return r==="a"?s.call(t,n):s?s.value=n:e.set(t,n),
  n
},
en=function(t,e,n,r){
  if(n==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");
  if(typeof e=="function"?t!==e||!r:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return n==="m"?r:n==="a"?r.call(t):r?r.value:e.get(t)
};
class Ho extends mo{
  constructor(e){
    super(),
    Nn.add(this),
    Vr.set(this,void 0),
    Qt.set(this,void 0),
    Jr.set(this,void 0),
    jn(this,Vr,e,"f")
  }
  static createResponse(e,n,r){
    const s=new Ho(n);
    return s._run(()=>s._createOrRetrieveResponse(e,n,{
      ...r,headers:{
        ...r?.headers,"X-Stainless-Helper-Method":"stream"
      }
    })),
    s
  }
  async _createOrRetrieveResponse(e,n,r){
    const s=r?.signal;
    let a;
    s&&(s.aborted&&this.controller.abort(),s.addEventListener("abort",()=>this.controller.abort())),
    en(this,Nn,"m",$c).call(this);
    let o=null;
    "response_id"in n?(a=await e.responses.retrieve(n.response_id,{
      stream:!0
    },{
      ...r,signal:this.controller.signal,stream:!0
    }),o=n.starting_after??null):a=await e.responses.create({
      ...n,stream:!0
    },{
      ...r,signal:this.controller.signal
    }),
    this._connected();
    for await(const i of a)en(this,Nn,"m",Fc).call(this,i,o);
    if(a.controller.signal?.aborted)throw new mt;
    return en(this,Nn,"m",Uc).call(this)
  }
  [(Vr=new WeakMap,Qt=new WeakMap,Jr=new WeakMap,Nn=new WeakSet,$c=function(){
    this.ended||jn(this,Qt,void 0,"f")
  },Fc=function(e,n){
    if(this.ended)return;const r=(a,o)=>{
      (n==null||o.sequence_number>n)&&this._emit(a,o)
    },s=en(this,Nn,"m",Bc).call(this,e);switch(r("event",e),e.type){
      case"response.output_text.delta":{
        const a=s.output[e.output_index];if(!a)throw new G(`missing output at index ${e.output_index
        }`);if(a.type==="message"){
          const o=a.content[e.content_index];if(!o)throw new G(`missing content at index ${e.content_index
          }`);if(o.type!=="output_text")throw new G(`expected content to be 'output_text', got ${o.type
          }`);r("response.output_text.delta",{
            ...e,snapshot:o.text
          })
        }
        break
      }
      case"response.function_call_arguments.delta":{
        const a=s.output[e.output_index];if(!a)throw new G(`missing output at index ${e.output_index
        }`);a.type==="function_call"&&r("response.function_call_arguments.delta",{
          ...e,snapshot:a.arguments
        });break
      }
      default:r(e.type,e)
    }
  },Uc=function(){
    if(this.ended)throw new G("stream has ended, this shouldn't happen");const e=en(this,Qt,"f");if(!e)throw new G("request ended without sending any events");jn(this,Qt,void 0,"f");const n=(function(r,s){
      return Rh(r,s)
    })(e,en(this,Vr,"f"));return jn(this,Jr,n,"f"),n
  },Bc=function(e){
    let n=en(this,Qt,"f");if(!n){
      if(e.type!=="response.created")throw new G(`When snapshot hasn't been set yet, expected 'response.created' event, got ${e.type
      }`);return n=jn(this,Qt,e.response,"f"),n
    }
    switch(e.type){
      case"response.output_item.added":n.output.push(e.item);break;case"response.content_part.added":{
        const r=n.output[e.output_index];if(!r)throw new G(`missing output at index ${e.output_index
        }`);r.type==="message"&&r.content.push(e.part);break
      }
      case"response.output_text.delta":{
        const r=n.output[e.output_index];if(!r)throw new G(`missing output at index ${e.output_index
        }`);if(r.type==="message"){
          const s=r.content[e.content_index];if(!s)throw new G(`missing content at index ${e.content_index
          }`);if(s.type!=="output_text")throw new G(`expected content to be 'output_text', got ${s.type
          }`);s.text+=e.delta
        }
        break
      }
      case"response.function_call_arguments.delta":{
        const r=n.output[e.output_index];if(!r)throw new G(`missing output at index ${e.output_index
        }`);r.type==="function_call"&&(r.arguments+=e.delta);break
      }
      case"response.completed":jn(this,Qt,e.response,"f")
    }
    return n
  },Symbol.asyncIterator)](){
    const e=[],
    n=[];
    let r=!1;
    return this.on("event",s=>{
      const a=n.shift();a?a.resolve(s):e.push(s)
    }),
    this.on("end",()=>{
      r=!0;for(const s of n)s.resolve(void 0);n.length=0
    }),
    this.on("abort",s=>{
      r=!0;for(const a of n)a.reject(s);n.length=0
    }),
    this.on("error",s=>{
      r=!0;for(const a of n)a.reject(s);n.length=0
    }),
    {
      next:async()=>e.length?{
        value:e.shift(),
        done:!1
      }
      :r?{
        value:void 0,
        done:!0
      }
      :new Promise((s,a)=>n.push({
        resolve:s,reject:a
      })).then(s=>s?{
        value:s,done:!1
      }
      :{
        value:void 0,done:!0
      }),
      return:async()=>(this.abort(),{
        value:void 0,done:!0
      })
    }
  }
  async finalResponse(){
    await this.done();
    const e=en(this,Jr,"f");
    if(!e)throw new G("stream ended without producing a ChatCompletion");
    return e
  }
}
class zo extends J{
  constructor(){
    super(...arguments),
    this.inputItems=new tp(this._client)
  }
  create(e,n){
    return this._client.post("/responses",{
      body:e,...n,stream:e.stream??!1
    })._thenUnwrap(r=>("object"in r&&r.object==="response"&&ep(r),r))
  }
  retrieve(e,n={
    
  },r){
    return this._client.get(`/responses/${e
    }`,{
      query:n,...r,stream:n?.stream??!1
    })
  }
  del(e,n){
    return this._client.delete(`/responses/${e
    }`,{
      ...n,headers:{
        Accept:"*/*",...n?.headers
      }
    })
  }
  parse(e,n){
    return this._client.responses.create(e,n)._thenUnwrap(r=>Qd(r,e))
  }
  stream(e,n){
    return Ho.createResponse(this._client,e,n)
  }
  cancel(e,n){
    return this._client.post(`/responses/${e
    }/cancel`,{
      ...n,headers:{
        Accept:"*/*",...n?.headers
      }
    })
  }
}
class Nh extends qe{
  
}
zo.InputItems=tp;
class np extends J{
  create(e,n,r){
    return this._client.post(`/uploads/${e
    }/parts`,Cn({
      body:n,...r
    }))
  }
}
class Wo extends J{
  constructor(){
    super(...arguments),
    this.parts=new np(this._client)
  }
  create(e,n){
    return this._client.post("/uploads",{
      body:e,...n
    })
  }
  cancel(e,n){
    return this._client.post(`/uploads/${e
    }/cancel`,n)
  }
  complete(e,n,r){
    return this._client.post(`/uploads/${e
    }/complete`,{
      body:n,...r
    })
  }
}
Wo.Parts=np;
class Ls extends J{
  create(e,n,r){
    return this._client.post(`/vector_stores/${e
    }/files`,{
      body:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  retrieve(e,n,r){
    return this._client.get(`/vector_stores/${e
    }/files/${n
    }`,{
      ...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  update(e,n,r,s){
    return this._client.post(`/vector_stores/${e
    }/files/${n
    }`,{
      body:r,...s,headers:{
        "OpenAI-Beta":"assistants=v2",...s?.headers
      }
    })
  }
  list(e,n={
    
  },r){
    return Re(n)?this.list(e,{
      
    },n):this._client.getAPIList(`/vector_stores/${e
    }/files`,Ws,{
      query:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  del(e,n,r){
    return this._client.delete(`/vector_stores/${e
    }/files/${n
    }`,{
      ...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  async createAndPoll(e,n,r){
    const s=await this.create(e,n,r);
    return await this.poll(e,s.id,r)
  }
  async poll(e,n,r){
    const s={
      ...r?.headers,
      "X-Stainless-Poll-Helper":"true"
    };
    for(r?.pollIntervalMs&&(s["X-Stainless-Custom-Poll-Interval"]=r.pollIntervalMs.toString());;){
      const a=await this.retrieve(e,n,{
        ...r,headers:s
      }).withResponse(),
      o=a.data;
      switch(o.status){
        case"in_progress":let i=5e3;
        if(r?.pollIntervalMs)i=r.pollIntervalMs;
        else{
          const c=a.response.headers.get("openai-poll-after-ms");
          if(c){
            const l=parseInt(c);
            isNaN(l)||(i=l)
          }
        }
        await Lr(i);
        break;
        case"failed":case"completed":return o
      }
    }
  }
  async upload(e,n,r){
    const s=await this._client.files.create({
      file:n,purpose:"assistants"
    },r);
    return this.create(e,{
      file_id:s.id
    },r)
  }
  async uploadAndPoll(e,n,r){
    const s=await this.upload(e,n,r);
    return await this.poll(e,s.id,r)
  }
  content(e,n,r){
    return this._client.getAPIList(`/vector_stores/${e
    }/files/${n
    }/content`,Ko,{
      ...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
}
class Ws extends qe{
  
}
class Ko extends Hs{
  
}
Ls.VectorStoreFilesPage=Ws,
Ls.FileContentResponsesPage=Ko;
class rp extends J{
  create(e,n,r){
    return this._client.post(`/vector_stores/${e
    }/file_batches`,{
      body:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  retrieve(e,n,r){
    return this._client.get(`/vector_stores/${e
    }/file_batches/${n
    }`,{
      ...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  cancel(e,n,r){
    return this._client.post(`/vector_stores/${e
    }/file_batches/${n
    }/cancel`,{
      ...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  async createAndPoll(e,n,r){
    const s=await this.create(e,n);
    return await this.poll(e,s.id,r)
  }
  listFiles(e,n,r={
    
  },s){
    return Re(r)?this.listFiles(e,n,{
      
    },r):this._client.getAPIList(`/vector_stores/${e
    }/file_batches/${n
    }/files`,Ws,{
      query:r,...s,headers:{
        "OpenAI-Beta":"assistants=v2",...s?.headers
      }
    })
  }
  async poll(e,n,r){
    const s={
      ...r?.headers,
      "X-Stainless-Poll-Helper":"true"
    };
    for(r?.pollIntervalMs&&(s["X-Stainless-Custom-Poll-Interval"]=r.pollIntervalMs.toString());;){
      const{
        data:a,
        response:o
      }
      =await this.retrieve(e,n,{
        ...r,headers:s
      }).withResponse();
      switch(a.status){
        case"in_progress":let i=5e3;
        if(r?.pollIntervalMs)i=r.pollIntervalMs;
        else{
          const c=o.headers.get("openai-poll-after-ms");
          if(c){
            const l=parseInt(c);
            isNaN(l)||(i=l)
          }
        }
        await Lr(i);
        break;
        case"failed":case"cancelled":case"completed":return a
      }
    }
  }
  async uploadAndPoll(e,{
    files:n,fileIds:r=[]
  },s){
    if(n==null||n.length==0)throw new Error("No `files` provided to process. If you've already uploaded files you should use `.createAndPoll()` instead");
    const a=s?.maxConcurrency??5,
    o=Math.min(a,n.length),
    i=this._client,
    c=n.values(),
    l=[...r],
    d=Array(o).fill(c).map(async function(p){
      for(let u of p){
        const f=await i.files.create({
          file:u,purpose:"assistants"
        },s);l.push(f.id)
      }
    });
    return await(async p=>{
      const u=await Promise.allSettled(p),f=u.filter(m=>m.status==="rejected");if(f.length){
        for(const m of f);throw new Error(`${f.length
        } promise(s) failed - see the above errors`)
      }
      const y=[];for(const m of u)m.status==="fulfilled"&&y.push(m.value);return y
    })(d),
    await this.createAndPoll(e,{
      file_ids:l
    })
  }
}
class an extends J{
  constructor(){
    super(...arguments),
    this.files=new Ls(this._client),
    this.fileBatches=new rp(this._client)
  }
  create(e,n){
    return this._client.post("/vector_stores",{
      body:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  retrieve(e,n){
    return this._client.get(`/vector_stores/${e
    }`,{
      ...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  update(e,n,r){
    return this._client.post(`/vector_stores/${e
    }`,{
      body:n,...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
  list(e={
    
  },n){
    return Re(e)?this.list({
      
    },e):this._client.getAPIList("/vector_stores",Go,{
      query:e,...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  del(e,n){
    return this._client.delete(`/vector_stores/${e
    }`,{
      ...n,headers:{
        "OpenAI-Beta":"assistants=v2",...n?.headers
      }
    })
  }
  search(e,n,r){
    return this._client.getAPIList(`/vector_stores/${e
    }/search`,Zo,{
      body:n,method:"post",...r,headers:{
        "OpenAI-Beta":"assistants=v2",...r?.headers
      }
    })
  }
}
class Go extends qe{
  
}
class Zo extends Hs{
  
}
var qc,
Hc,
zc;
an.VectorStoresPage=Go,
an.VectorStoreSearchResponsesPage=Zo,
an.Files=Ls,
an.VectorStoreFilesPage=Ws,
an.FileContentResponsesPage=Ko,
an.FileBatches=rp;
class X extends lh{
  constructor({
    baseURL:e=zr("OPENAI_BASE_URL"),apiKey:n=zr("OPENAI_API_KEY"),organization:r=zr("OPENAI_ORG_ID")??null,project:s=zr("OPENAI_PROJECT_ID")??null,...a
  }
  ={
    
  }){
    if(n===void 0)throw new G("The OPENAI_API_KEY environment variable is missing or empty; either provide it, or instantiate the OpenAI client with an apiKey option, like new OpenAI({ apiKey: 'My API Key' }).");
    const o={
      apiKey:n,
      organization:r,
      project:s,
      ...a,
      baseURL:e||"https://api.openai.com/v1"
    };
    if(!o.dangerouslyAllowBrowser&&typeof window<"u"&&window.document!==void 0&&typeof navigator<"u")throw new G(`It looks like you're running in a browser-like environment.

This is disabled by default, as it risks exposing your secret API credentials to attackers.
If you understand the risks and have appropriate mitigations in place,
you can set the \`dangerouslyAllowBrowser\` option to \`true\`, e.g.,

new OpenAI({ apiKey, dangerouslyAllowBrowser: true });

https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety
`);
    super({
      baseURL:o.baseURL,timeout:o.timeout??6e5,httpAgent:o.httpAgent,maxRetries:o.maxRetries,fetch:o.fetch
    }),
    this.completions=new Wd(this),
    this.chat=new Cs(this),
    this.embeddings=new Gd(this),
    this.files=new Po(this),
    this.images=new Yd(this),
    this.audio=new Sr(this),
    this.moderations=new Xd(this),
    this.models=new Bo(this),
    this.fineTuning=new sn(this),
    this.graders=new Uo(this),
    this.vectorStores=new an(this),
    this.beta=new Bn(this),
    this.batches=new fo(this),
    this.uploads=new Wo(this),
    this.responses=new zo(this),
    this.evals=new Tr(this),
    this.containers=new Or(this),
    this._options=o,
    this.apiKey=n,
    this.organization=r,
    this.project=s
  }
  defaultQuery(){
    return this._options.defaultQuery
  }
  defaultHeaders(e){
    return{
      ...super.defaultHeaders(e),
      "OpenAI-Organization":this.organization,
      "OpenAI-Project":this.project,
      ...this._options.defaultHeaders
    }
  }
  authHeaders(e){
    return{
      Authorization:`Bearer ${this.apiKey
      }`
    }
  }
  stringifyQuery(e){
    return nh(e,{
      arrayFormat:"brackets"
    })
  }
}
function Xn(){
  return zc?Hc:(zc=1,Hc=TypeError)
}
qc=X,
X.OpenAI=qc,
X.DEFAULT_TIMEOUT=6e5,
X.OpenAIError=G,
X.APIError=at,
X.APIConnectionError=Bs,
X.APIConnectionTimeoutError=po,
X.APIUserAbortError=mt,
X.NotFoundError=yd,
X.ConflictError=gd,
X.RateLimitError=bd,
X.BadRequestError=fd,
X.AuthenticationError=hd,
X.InternalServerError=wd,
X.PermissionDeniedError=md,
X.UnprocessableEntityError=_d,
X.toFile=Ed,
X.fileFromPath=ud,
X.Completions=Wd,
X.Chat=Cs,
X.ChatCompletionsPage=zs,
X.Embeddings=Gd,
X.Files=Po,
X.FileObjectsPage=Io,
X.Images=Yd,
X.Audio=Sr,
X.Moderations=Xd,
X.Models=Bo,
X.ModelsPage=qo,
X.FineTuning=sn,
X.Graders=Uo,
X.VectorStores=an,
X.VectorStoresPage=Go,
X.VectorStoreSearchResponsesPage=Zo,
X.Beta=Bn,
X.Batches=fo,
X.BatchesPage=ho,
X.Uploads=Wo,
X.Responses=zo,
X.Evals=Tr,
X.EvalListResponsesPage=Ro,
X.Containers=Or,
X.ContainerListResponsesPage=Oo;
const jh=wp(Object.freeze(Object.defineProperty({
  __proto__:null,default:{
    
  }
},Symbol.toStringTag,{
  value:"Module"
})));
var ba,
Wc,
Kc,
Gc,
Zc,
Vc,
Jc,
Yc,
Xc,
Qc,
el,
tl,
nl,
rl,
sl,
al,
ol,
il,
cl,
ll,
ul,
dl,
pl,
fl,
hl,
ml,
yl,
gl,
_l,
bl,
wl,
vl,
xl,
Sl,
Al,
El,
Ol,
kl,
Tl,
Cl,
Rl,
Pl,
Il,
Nl,
jl,
Dl,
Ml,
Ll,
wa,
$l,
Fl,
Ul,
Bl,
ql,
Hl,
zl,
Wl,
Kl,
Gl,
Zl,
Vl,
Jl,
Yl,
Xl,
Ql,
eu,
tu,
nu,
va,
ru,
su,
au,
ou,
iu,
cu,
lu,
uu,
du,
pu,
fu,
xa,
hu,
Sa,
mu,
Aa,
yu,
gu,
_u;
function $s(){
  if(Wc)return ba;
  Wc=1;
  var t=typeof Map=="function"&&Map.prototype,
  e=Object.getOwnPropertyDescriptor&&t?Object.getOwnPropertyDescriptor(Map.prototype,"size"):null,
  n=t&&e&&typeof e.get=="function"?e.get:null,
  r=t&&Map.prototype.forEach,
  s=typeof Set=="function"&&Set.prototype,
  a=Object.getOwnPropertyDescriptor&&s?Object.getOwnPropertyDescriptor(Set.prototype,"size"):null,
  o=s&&a&&typeof a.get=="function"?a.get:null,
  i=s&&Set.prototype.forEach,
  c=typeof WeakMap=="function"&&WeakMap.prototype?WeakMap.prototype.has:null,
  l=typeof WeakSet=="function"&&WeakSet.prototype?WeakSet.prototype.has:null,
  d=typeof WeakRef=="function"&&WeakRef.prototype?WeakRef.prototype.deref:null,
  p=Boolean.prototype.valueOf,
  u=Object.prototype.toString,
  f=Function.prototype.toString,
  y=String.prototype.match,
  m=String.prototype.slice,
  _=String.prototype.replace,
  g=String.prototype.toUpperCase,
  w=String.prototype.toLowerCase,
  A=RegExp.prototype.test,
  $=Array.prototype.concat,
  k=Array.prototype.join,
  C=Array.prototype.slice,
  R=Math.floor,
  B=typeof BigInt=="function"?BigInt.prototype.valueOf:null,
  z=Object.getOwnPropertySymbols,
  L=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?Symbol.prototype.toString:null,
  S=typeof Symbol=="function"&&typeof Symbol.iterator=="object",
  D=typeof Symbol=="function"&&Symbol.toStringTag&&(typeof Symbol.toStringTag===S||!0)?Symbol.toStringTag:null,
  re=Object.prototype.propertyIsEnumerable,
  H=(typeof Reflect=="function"?Reflect.getPrototypeOf:Object.getPrototypeOf)||([].__proto__===Array.prototype?function(E){
    return E.__proto__
  }
  :null);
  function Ee(E,x){
    if(E===1/0||E===-1/0||E!=E||E&&E>-1e3&&E<1e3||A.call(/e/,x))return x;
    var pe=/[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
    if(typeof E=="number"){
      var he=E<0?-R(-E):R(E);
      if(he!==E){
        var we=String(he),
        oe=m.call(x,we.length+1);
        return _.call(we,pe,"$&_")+"."+_.call(_.call(oe,/([0-9]{3})/g,"$&_"),/_$/,"")
      }
    }
    return _.call(x,pe,"$&_")
  }
  var ge=jh,
  Q=ge.custom,
  b=W(Q)?Q:null,
  T={
    __proto__:null,
    double:'"',
    single:"'"
  },
  se={
    __proto__:null,
    double:/(["\\])/g,
    single:/(['\\])/g
  };
  function Y(E,x,pe){
    var he=pe.quoteStyle||x,
    we=T[he];
    return we+E+we
  }
  function M(E){
    return _.call(String(E),/"/g,"&quot;")
  }
  function ee(E){
    return!D||!(typeof E=="object"&&(D in E||E[D]!==void 0))
  }
  function K(E){
    return ve(E)==="[object Array]"&&ee(E)
  }
  function me(E){
    return ve(E)==="[object RegExp]"&&ee(E)
  }
  function W(E){
    if(S)return E&&typeof E=="object"&&E instanceof Symbol;
    if(typeof E=="symbol")return!0;
    if(!E||typeof E!="object"||!L)return!1;
    try{
      return L.call(E),
      !0
    }
    catch{
      
    }
    return!1
  }
  ba=function E(x,pe,he,we){
    var oe=pe||{
      
    };
    if(ae(oe,"quoteStyle")&&!ae(T,oe.quoteStyle))throw new TypeError('option "quoteStyle" must be "single" or "double"');
    if(ae(oe,"maxStringLength")&&(typeof oe.maxStringLength=="number"?oe.maxStringLength<0&&oe.maxStringLength!==1/0:oe.maxStringLength!==null))throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
    var je=!ae(oe,"customInspect")||oe.customInspect;
    if(typeof je!="boolean"&&je!=="symbol")throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
    if(ae(oe,"indent")&&oe.indent!==null&&oe.indent!=="	"&&!(parseInt(oe.indent,10)===oe.indent&&oe.indent>0))throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
    if(ae(oe,"numericSeparator")&&typeof oe.numericSeparator!="boolean")throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
    var He=oe.numericSeparator;
    if(x===void 0)return"undefined";
    if(x===null)return"null";
    if(typeof x=="boolean")return x?"true":"false";
    if(typeof x=="string")return Pe(x,oe);
    if(typeof x=="number"){
      if(x===0)return 1/0/x>0?"0":"-0";
      var Te=String(x);
      return He?Ee(x,Te):Te
    }
    if(typeof x=="bigint"){
      var ct=String(x)+"n";
      return He?Ee(x,ct):ct
    }
    var Zt=oe.depth===void 0?5:oe.depth;
    if(he===void 0&&(he=0),he>=Zt&&Zt>0&&typeof x=="object")return K(x)?"[Array]":"[Object]";
    var bt=(function(N,Oe){
      var Ct;if(N.indent==="	")Ct="	";else{
        if(!(typeof N.indent=="number"&&N.indent>0))return null;Ct=k.call(Array(N.indent+1)," ")
      }
      return{
        base:Ct,prev:k.call(Array(Oe+1),Ct)
      }
    })(oe,he);
    if(we===void 0)we=[];
    else if(Se(we,x)>=0)return"[Circular]";
    function ze(N,Oe,Ct){
      if(Oe&&(we=C.call(we)).push(Oe),Ct){
        var rr={
          depth:oe.depth
        };
        return ae(oe,"quoteStyle")&&(rr.quoteStyle=oe.quoteStyle),
        E(N,rr,he+1,we)
      }
      return E(N,oe,he+1,we)
    }
    if(typeof x=="function"&&!me(x)){
      var Qn=(function(N){
        if(N.name)return N.name;var Oe=y.call(f.call(N),/^function\s*([\w$]+)/);return Oe?Oe[1]:null
      })(x),
      un=it(x,ze);
      return"[Function"+(Qn?": "+Qn:" (anonymous)")+"]"+(un.length>0?" { "+k.call(un,", ")+" }":"")
    }
    if(W(x)){
      var dn=S?_.call(String(x),/^(Symbol\(.*\))_[^)]*$/,"$1"):L.call(x);
      return typeof x!="object"||S?dn:Me(dn)
    }
    if((function(N){
      return!N||typeof N!="object"?!1:typeof HTMLElement<"u"&&N instanceof HTMLElement?!0:typeof N.nodeName=="string"&&typeof N.getAttribute=="function"
    })(x)){
      for(var Qe="<"+w.call(String(x.nodeName)),kt=x.attributes||[],Vt=0;Vt<kt.length;Vt++)Qe+=" "+kt[Vt].name+"="+Y(M(kt[Vt].value),"double",oe);
      return Qe+=">",
      x.childNodes&&x.childNodes.length&&(Qe+="..."),
      Qe+="</"+w.call(String(x.nodeName))+">"
    }
    if(K(x)){
      if(x.length===0)return"[]";
      var pn=it(x,ze);
      return bt&&!(function(N){
        for(var Oe=0;Oe<N.length;Oe++)if(Se(N[Oe],`
`)>=0)return!1;return!0
      })(pn)?"["+_t(pn,bt)+"]":"[ "+k.call(pn,", ")+" ]"
    }
    if((function(N){
      return ve(N)==="[object Error]"&&ee(N)
    })(x)){
      var er=it(x,ze);
      return"cause"in Error.prototype||!("cause"in x)||re.call(x,"cause")?er.length===0?"["+String(x)+"]":"{ ["+String(x)+"] "+k.call(er,", ")+" }":"{ ["+String(x)+"] "+k.call($.call("[cause]: "+ze(x.cause),er),", ")+" }"
    }
    if(typeof x=="object"&&je){
      if(b&&typeof x[b]=="function"&&ge)return ge(x,{
        depth:Zt-he
      });
      if(je!=="symbol"&&typeof x.inspect=="function")return x.inspect()
    }
    if((function(N){
      if(!n||!N||typeof N!="object")return!1;try{
        n.call(N);try{
          o.call(N)
        }
        catch{
          return!0
        }
        return N instanceof Map
      }
      catch{
        
      }
      return!1
    })(x)){
      var fn=[];
      return r&&r.call(x,function(N,Oe){
        fn.push(ze(Oe,x,!0)+" => "+ze(N,x))
      }),
      ot("Map",n.call(x),fn,bt)
    }
    if((function(N){
      if(!o||!N||typeof N!="object")return!1;try{
        o.call(N);try{
          n.call(N)
        }
        catch{
          return!0
        }
        return N instanceof Set
      }
      catch{
        
      }
      return!1
    })(x)){
      var hn=[];
      return i&&i.call(x,function(N){
        hn.push(ze(N,x))
      }),
      ot("Set",o.call(x),hn,bt)
    }
    if((function(N){
      if(!c||!N||typeof N!="object")return!1;try{
        c.call(N,c);try{
          l.call(N,l)
        }
        catch{
          return!0
        }
        return N instanceof WeakMap
      }
      catch{
        
      }
      return!1
    })(x))return Le("WeakMap");
    if((function(N){
      if(!l||!N||typeof N!="object")return!1;try{
        l.call(N,l);try{
          c.call(N,c)
        }
        catch{
          return!0
        }
        return N instanceof WeakSet
      }
      catch{
        
      }
      return!1
    })(x))return Le("WeakSet");
    if((function(N){
      if(!d||!N||typeof N!="object")return!1;try{
        return d.call(N),!0
      }
      catch{
        
      }
      return!1
    })(x))return Le("WeakRef");
    if((function(N){
      return ve(N)==="[object Number]"&&ee(N)
    })(x))return Me(ze(Number(x)));
    if((function(N){
      if(!N||typeof N!="object"||!B)return!1;try{
        return B.call(N),!0
      }
      catch{
        
      }
      return!1
    })(x))return Me(ze(B.call(x)));
    if((function(N){
      return ve(N)==="[object Boolean]"&&ee(N)
    })(x))return Me(p.call(x));
    if((function(N){
      return ve(N)==="[object String]"&&ee(N)
    })(x))return Me(ze(String(x)));
    if(typeof window<"u"&&x===window)return"{ [object Window] }";
    if(typeof globalThis<"u"&&x===globalThis||li!==void 0&&x===li)return"{ [object globalThis] }";
    if(!(function(N){
      return ve(N)==="[object Date]"&&ee(N)
    })(x)&&!me(x)){
      var tr=it(x,ze),
      Jt=H?H(x)===Object.prototype:x instanceof Object||x.constructor===Object,
      nr=x instanceof Object?"":"null prototype",
      De=!Jt&&D&&Object(x)===x&&D in x?m.call(ve(x),8,-1):nr?"Object":"",
      Tt=(Jt||typeof x.constructor!="function"?"":x.constructor.name?x.constructor.name+" ":"")+(De||nr?"["+k.call($.call([],De||[],nr||[]),": ")+"] ":"");
      return tr.length===0?Tt+"{}":bt?Tt+"{"+_t(tr,bt)+"}":Tt+"{ "+k.call(tr,", ")+" }"
    }
    return String(x)
  };
  var le=Object.prototype.hasOwnProperty||function(E){
    return E in this
  };
  function ae(E,x){
    return le.call(E,x)
  }
  function ve(E){
    return u.call(E)
  }
  function Se(E,x){
    if(E.indexOf)return E.indexOf(x);
    for(var pe=0,he=E.length;pe<he;pe++)if(E[pe]===x)return pe;
    return-1
  }
  function Pe(E,x){
    if(E.length>x.maxStringLength){
      var pe=E.length-x.maxStringLength,
      he="... "+pe+" more character"+(pe>1?"s":"");
      return Pe(m.call(E,0,x.maxStringLength),x)+he
    }
    var we=se[x.quoteStyle||"single"];
    return we.lastIndex=0,
    Y(_.call(_.call(E,we,"\\$1"),/[\x00-\x1f]/g,$e),"single",x)
  }
  function $e(E){
    var x=E.charCodeAt(0),
    pe={
      8:"b",
      9:"t",
      10:"n",
      12:"f",
      13:"r"
    }
    [x];
    return pe?"\\"+pe:"\\x"+(x<16?"0":"")+g.call(x.toString(16))
  }
  function Me(E){
    return"Object("+E+")"
  }
  function Le(E){
    return E+" { ? }"
  }
  function ot(E,x,pe,he){
    return E+" ("+x+") {"+(he?_t(pe,he):k.call(pe,", "))+"}"
  }
  function _t(E,x){
    if(E.length===0)return"";
    var pe=`
`+x.prev+x.base;
    return pe+k.call(E,","+pe)+`
`+x.prev
  }
  function it(E,x){
    var pe=K(E),
    he=[];
    if(pe){
      he.length=E.length;
      for(var we=0;we<E.length;we++)he[we]=ae(E,we)?x(E[we],E):""
    }
    var oe,
    je=typeof z=="function"?z(E):[];
    if(S){
      oe={
        
      };
      for(var He=0;He<je.length;He++)oe["$"+je[He]]=je[He]
    }
    for(var Te in E)ae(E,Te)&&(pe&&String(Number(Te))===Te&&Te<E.length||S&&oe["$"+Te]instanceof Symbol||(A.call(/[^\w$]/,Te)?he.push(x(Te,E)+": "+x(E[Te],E)):he.push(Te+": "+x(E[Te],E))));
    if(typeof z=="function")for(var ct=0;ct<je.length;ct++)re.call(E,je[ct])&&he.push("["+x(je[ct])+"]: "+x(E[je[ct]],E));
    return he
  }
  return ba
}
function Dh(){
  if(Gc)return Kc;
  Gc=1;
  var t=$s(),
  e=Xn(),
  n=function(r,s,a){
    for(var o,i=r;(o=i.next)!=null;i=o)if(o.key===s)return i.next=o.next,
    a||(o.next=r.next,r.next=o),
    o
  };
  return Kc=function(){
    var r,
    s={
      assert:function(a){
        if(!s.has(a))throw new e("Side channel does not contain "+t(a))
      },
      delete:function(a){
        var o=r&&r.next,
        i=(function(c,l){
          if(c)return n(c,l,!0)
        })(r,a);
        return i&&o&&o===i&&(r=void 0),
        !!i
      },
      get:function(a){
        return(function(o,i){
          if(o){
            var c=n(o,i);return c&&c.value
          }
        })(r,a)
      },
      has:function(a){
        return(function(o,i){
          return!!o&&!!n(o,i)
        })(r,a)
      },
      set:function(a,o){
        r||(r={
          next:void 0
        }),
        (function(i,c,l){
          var d=n(i,c);d?d.value=l:i.next={
            key:c,next:i.next,value:l
          }
        })(r,a,o)
      }
    };
    return s
  }
}
function sp(){
  return Vc?Zc:(Vc=1,Zc=Object)
}
function Mh(){
  return Yc?Jc:(Yc=1,Jc=Error)
}
function Lh(){
  return Qc?Xc:(Qc=1,Xc=EvalError)
}
function $h(){
  return tl?el:(tl=1,el=RangeError)
}
function Fh(){
  return rl?nl:(rl=1,nl=ReferenceError)
}
function Uh(){
  return al?sl:(al=1,sl=SyntaxError)
}
function Bh(){
  return il?ol:(il=1,ol=URIError)
}
function qh(){
  return ll?cl:(ll=1,cl=Math.abs)
}
function Hh(){
  return dl?ul:(dl=1,ul=Math.floor)
}
function zh(){
  return fl?pl:(fl=1,pl=Math.max)
}
function Wh(){
  return ml?hl:(ml=1,hl=Math.min)
}
function Kh(){
  return gl?yl:(gl=1,yl=Math.pow)
}
function Gh(){
  return bl?_l:(bl=1,_l=Math.round)
}
function Zh(){
  return vl?wl:(vl=1,wl=Number.isNaN||function(t){
    return t!=t
  })
}
function Vh(){
  if(Sl)return xl;
  Sl=1;
  var t=Zh();
  return xl=function(e){
    return t(e)||e===0?e:e<0?-1:1
  }
}
function Jh(){
  return El?Al:(El=1,Al=Object.getOwnPropertyDescriptor)
}
function ap(){
  if(kl)return Ol;
  kl=1;
  var t=Jh();
  if(t)try{
    t([],"length")
  }
  catch{
    t=null
  }
  return Ol=t
}
function Yh(){
  if(Cl)return Tl;
  Cl=1;
  var t=Object.defineProperty||!1;
  if(t)try{
    t({
      
    },"a",{
      value:1
    })
  }
  catch{
    t=!1
  }
  return Tl=t
}
function Xh(){
  if(Nl)return Il;
  Nl=1;
  var t=typeof Symbol<"u"&&Symbol,
  e=Pl?Rl:(Pl=1,Rl=function(){
    if(typeof Symbol!="function"||typeof Object.getOwnPropertySymbols!="function")return!1;if(typeof Symbol.iterator=="symbol")return!0;var n={
      
    },r=Symbol("test"),s=Object(r);if(typeof r=="string"||Object.prototype.toString.call(r)!=="[object Symbol]"||Object.prototype.toString.call(s)!=="[object Symbol]")return!1;for(var a in n[r]=42,n)return!1;if(typeof Object.keys=="function"&&Object.keys(n).length!==0||typeof Object.getOwnPropertyNames=="function"&&Object.getOwnPropertyNames(n).length!==0)return!1;var o=Object.getOwnPropertySymbols(n);if(o.length!==1||o[0]!==r||!Object.prototype.propertyIsEnumerable.call(n,r))return!1;if(typeof Object.getOwnPropertyDescriptor=="function"){
      var i=Object.getOwnPropertyDescriptor(n,r);if(i.value!==42||i.enumerable!==!0)return!1
    }
    return!0
  });
  return Il=function(){
    return typeof t=="function"&&typeof Symbol=="function"&&typeof t("foo")=="symbol"&&typeof Symbol("bar")=="symbol"&&e()
  }
}
function op(){
  return Dl?jl:(Dl=1,jl=typeof Reflect<"u"&&Reflect.getPrototypeOf||null)
}
function ip(){
  return Ll?Ml:(Ll=1,Ml=sp().getPrototypeOf||null)
}
function Qh(){
  if($l)return wa;
  $l=1;
  var t=Object.prototype.toString,
  e=Math.max,
  n=function(r,s){
    for(var a=[],o=0;o<r.length;o+=1)a[o]=r[o];
    for(var i=0;i<s.length;i+=1)a[i+r.length]=s[i];
    return a
  };
  return wa=function(r){
    var s=this;
    if(typeof s!="function"||t.apply(s)!=="[object Function]")throw new TypeError("Function.prototype.bind called on incompatible "+s);
    for(var a,o=(function(p,u){
      for(var f=[],y=u,m=0;y<p.length;y+=1,m+=1)f[m]=p[y];return f
    })(arguments,1),i=e(0,s.length-o.length),c=[],l=0;l<i;l++)c[l]="$"+l;
    if(a=Function("binder","return function ("+(function(p,u){
      for(var f="",y=0;y<p.length;y+=1)f+=p[y],y+1<p.length&&(f+=u);return f
    })(c,",")+"){ return binder.apply(this,arguments); }")(function(){
      if(this instanceof a){
        var p=s.apply(this,n(o,arguments));return Object(p)===p?p:this
      }
      return s.apply(r,n(o,arguments))
    }),s.prototype){
      var d=function(){
        
      };
      d.prototype=s.prototype,
      a.prototype=new d,
      d.prototype=null
    }
    return a
  },
  wa
}
function Ks(){
  if(Ul)return Fl;
  Ul=1;
  var t=Qh();
  return Fl=Function.prototype.bind||t
}
function Vo(){
  return ql?Bl:(ql=1,Bl=Function.prototype.call)
}
function cp(){
  return zl?Hl:(zl=1,Hl=Function.prototype.apply)
}
function em(){
  if(Zl)return Gl;
  Zl=1;
  var t=Ks(),
  e=cp(),
  n=Vo(),
  r=Kl?Wl:(Kl=1,Wl=typeof Reflect<"u"&&Reflect&&Reflect.apply);
  return Gl=r||t.call(n,e)
}
function lp(){
  if(Jl)return Vl;
  Jl=1;
  var t=Ks(),
  e=Xn(),
  n=Vo(),
  r=em();
  return Vl=function(s){
    if(s.length<1||typeof s[0]!="function")throw new e("a function is required");
    return r(t,n,s)
  }
}
function tm(){
  if(Xl)return Yl;
  Xl=1;
  var t,
  e=lp(),
  n=ap();
  try{
    t=[].__proto__===Array.prototype
  }
  catch(o){
    if(!o||typeof o!="object"||!("code"in o)||o.code!=="ERR_PROTO_ACCESS")throw o
  }
  var r=!!t&&n&&n(Object.prototype,"__proto__"),
  s=Object,
  a=s.getPrototypeOf;
  return Yl=r&&typeof r.get=="function"?e([r.get]):typeof a=="function"&&function(o){
    return a(o==null?o:s(o))
  }
}
function nm(){
  if(eu)return Ql;
  eu=1;
  var t=op(),
  e=ip(),
  n=tm();
  return Ql=t?function(r){
    return t(r)
  }
  :e?function(r){
    if(!r||typeof r!="object"&&typeof r!="function")throw new TypeError("getProto: not an object");
    return e(r)
  }
  :n?function(r){
    return n(r)
  }
  :null
}
function rm(){
  if(nu)return tu;
  nu=1;
  var t=Function.prototype.call,
  e=Object.prototype.hasOwnProperty,
  n=Ks();
  return tu=n.call(t,e)
}
function Jo(){
  if(ru)return va;
  var t;
  ru=1;
  var e=sp(),
  n=Mh(),
  r=Lh(),
  s=$h(),
  a=Fh(),
  o=Uh(),
  i=Xn(),
  c=Bh(),
  l=qh(),
  d=Hh(),
  p=zh(),
  u=Wh(),
  f=Kh(),
  y=Gh(),
  m=Vh(),
  _=Function,
  g=function(ae){
    try{
      return _('"use strict"; return ('+ae+").constructor;")()
    }
    catch{
      
    }
  },
  w=ap(),
  A=Yh(),
  $=function(){
    throw new i
  },
  k=w?(function(){
    try{
      return $
    }
    catch{
      try{
        return w(arguments,"callee").get
      }
      catch{
        return $
      }
    }
  })():$,
  C=Xh()(),
  R=nm(),
  B=ip(),
  z=op(),
  L=cp(),
  S=Vo(),
  D={
    
  },
  re=typeof Uint8Array<"u"&&R?R(Uint8Array):t,
  H={
    __proto__:null,
    "%AggregateError%":typeof AggregateError>"u"?t:AggregateError,
    "%Array%":Array,
    "%ArrayBuffer%":typeof ArrayBuffer>"u"?t:ArrayBuffer,
    "%ArrayIteratorPrototype%":C&&R?R([][Symbol.iterator]()):t,
    "%AsyncFromSyncIteratorPrototype%":t,
    "%AsyncFunction%":D,
    "%AsyncGenerator%":D,
    "%AsyncGeneratorFunction%":D,
    "%AsyncIteratorPrototype%":D,
    "%Atomics%":typeof Atomics>"u"?t:Atomics,
    "%BigInt%":typeof BigInt>"u"?t:BigInt,
    "%BigInt64Array%":typeof BigInt64Array>"u"?t:BigInt64Array,
    "%BigUint64Array%":typeof BigUint64Array>"u"?t:BigUint64Array,
    "%Boolean%":Boolean,
    "%DataView%":typeof DataView>"u"?t:DataView,
    "%Date%":Date,
    "%decodeURI%":decodeURI,
    "%decodeURIComponent%":decodeURIComponent,
    "%encodeURI%":encodeURI,
    "%encodeURIComponent%":encodeURIComponent,
    "%Error%":n,
    "%eval%":eval,
    "%EvalError%":r,
    "%Float16Array%":typeof Float16Array>"u"?t:Float16Array,
    "%Float32Array%":typeof Float32Array>"u"?t:Float32Array,
    "%Float64Array%":typeof Float64Array>"u"?t:Float64Array,
    "%FinalizationRegistry%":typeof FinalizationRegistry>"u"?t:FinalizationRegistry,
    "%Function%":_,
    "%GeneratorFunction%":D,
    "%Int8Array%":typeof Int8Array>"u"?t:Int8Array,
    "%Int16Array%":typeof Int16Array>"u"?t:Int16Array,
    "%Int32Array%":typeof Int32Array>"u"?t:Int32Array,
    "%isFinite%":isFinite,
    "%isNaN%":isNaN,
    "%IteratorPrototype%":C&&R?R(R([][Symbol.iterator]())):t,
    "%JSON%":typeof JSON=="object"?JSON:t,
    "%Map%":typeof Map>"u"?t:Map,
    "%MapIteratorPrototype%":typeof Map<"u"&&C&&R?R(new Map()[Symbol.iterator]()):t,
    "%Math%":Math,
    "%Number%":Number,
    "%Object%":e,
    "%Object.getOwnPropertyDescriptor%":w,
    "%parseFloat%":parseFloat,
    "%parseInt%":parseInt,
    "%Promise%":typeof Promise>"u"?t:Promise,
    "%Proxy%":typeof Proxy>"u"?t:Proxy,
    "%RangeError%":s,
    "%ReferenceError%":a,
    "%Reflect%":typeof Reflect>"u"?t:Reflect,
    "%RegExp%":RegExp,
    "%Set%":typeof Set>"u"?t:Set,
    "%SetIteratorPrototype%":typeof Set<"u"&&C&&R?R(new Set()[Symbol.iterator]()):t,
    "%SharedArrayBuffer%":typeof SharedArrayBuffer>"u"?t:SharedArrayBuffer,
    "%String%":String,
    "%StringIteratorPrototype%":C&&R?R(""[Symbol.iterator]()):t,
    "%Symbol%":C?Symbol:t,
    "%SyntaxError%":o,
    "%ThrowTypeError%":k,
    "%TypedArray%":re,
    "%TypeError%":i,
    "%Uint8Array%":typeof Uint8Array>"u"?t:Uint8Array,
    "%Uint8ClampedArray%":typeof Uint8ClampedArray>"u"?t:Uint8ClampedArray,
    "%Uint16Array%":typeof Uint16Array>"u"?t:Uint16Array,
    "%Uint32Array%":typeof Uint32Array>"u"?t:Uint32Array,
    "%URIError%":c,
    "%WeakMap%":typeof WeakMap>"u"?t:WeakMap,
    "%WeakRef%":typeof WeakRef>"u"?t:WeakRef,
    "%WeakSet%":typeof WeakSet>"u"?t:WeakSet,
    "%Function.prototype.call%":S,
    "%Function.prototype.apply%":L,
    "%Object.defineProperty%":A,
    "%Object.getPrototypeOf%":B,
    "%Math.abs%":l,
    "%Math.floor%":d,
    "%Math.max%":p,
    "%Math.min%":u,
    "%Math.pow%":f,
    "%Math.round%":y,
    "%Math.sign%":m,
    "%Reflect.getPrototypeOf%":z
  };
  if(R)try{
    null.error
  }
  catch(ae){
    var Ee=R(R(ae));
    H["%Error.prototype%"]=Ee
  }
  var ge=function ae(ve){
    var Se;
    if(ve==="%AsyncFunction%")Se=g("async function () {}");
    else if(ve==="%GeneratorFunction%")Se=g("function* () {}");
    else if(ve==="%AsyncGeneratorFunction%")Se=g("async function* () {}");
    else if(ve==="%AsyncGenerator%"){
      var Pe=ae("%AsyncGeneratorFunction%");
      Pe&&(Se=Pe.prototype)
    }
    else if(ve==="%AsyncIteratorPrototype%"){
      var $e=ae("%AsyncGenerator%");
      $e&&R&&(Se=R($e.prototype))
    }
    return H[ve]=Se,
    Se
  },
  Q={
    __proto__:null,
    "%ArrayBufferPrototype%":["ArrayBuffer","prototype"],
    "%ArrayPrototype%":["Array","prototype"],
    "%ArrayProto_entries%":["Array","prototype","entries"],
    "%ArrayProto_forEach%":["Array","prototype","forEach"],
    "%ArrayProto_keys%":["Array","prototype","keys"],
    "%ArrayProto_values%":["Array","prototype","values"],
    "%AsyncFunctionPrototype%":["AsyncFunction","prototype"],
    "%AsyncGenerator%":["AsyncGeneratorFunction","prototype"],
    "%AsyncGeneratorPrototype%":["AsyncGeneratorFunction","prototype","prototype"],
    "%BooleanPrototype%":["Boolean","prototype"],
    "%DataViewPrototype%":["DataView","prototype"],
    "%DatePrototype%":["Date","prototype"],
    "%ErrorPrototype%":["Error","prototype"],
    "%EvalErrorPrototype%":["EvalError","prototype"],
    "%Float32ArrayPrototype%":["Float32Array","prototype"],
    "%Float64ArrayPrototype%":["Float64Array","prototype"],
    "%FunctionPrototype%":["Function","prototype"],
    "%Generator%":["GeneratorFunction","prototype"],
    "%GeneratorPrototype%":["GeneratorFunction","prototype","prototype"],
    "%Int8ArrayPrototype%":["Int8Array","prototype"],
    "%Int16ArrayPrototype%":["Int16Array","prototype"],
    "%Int32ArrayPrototype%":["Int32Array","prototype"],
    "%JSONParse%":["JSON","parse"],
    "%JSONStringify%":["JSON","stringify"],
    "%MapPrototype%":["Map","prototype"],
    "%NumberPrototype%":["Number","prototype"],
    "%ObjectPrototype%":["Object","prototype"],
    "%ObjProto_toString%":["Object","prototype","toString"],
    "%ObjProto_valueOf%":["Object","prototype","valueOf"],
    "%PromisePrototype%":["Promise","prototype"],
    "%PromiseProto_then%":["Promise","prototype","then"],
    "%Promise_all%":["Promise","all"],
    "%Promise_reject%":["Promise","reject"],
    "%Promise_resolve%":["Promise","resolve"],
    "%RangeErrorPrototype%":["RangeError","prototype"],
    "%ReferenceErrorPrototype%":["ReferenceError","prototype"],
    "%RegExpPrototype%":["RegExp","prototype"],
    "%SetPrototype%":["Set","prototype"],
    "%SharedArrayBufferPrototype%":["SharedArrayBuffer","prototype"],
    "%StringPrototype%":["String","prototype"],
    "%SymbolPrototype%":["Symbol","prototype"],
    "%SyntaxErrorPrototype%":["SyntaxError","prototype"],
    "%TypedArrayPrototype%":["TypedArray","prototype"],
    "%TypeErrorPrototype%":["TypeError","prototype"],
    "%Uint8ArrayPrototype%":["Uint8Array","prototype"],
    "%Uint8ClampedArrayPrototype%":["Uint8ClampedArray","prototype"],
    "%Uint16ArrayPrototype%":["Uint16Array","prototype"],
    "%Uint32ArrayPrototype%":["Uint32Array","prototype"],
    "%URIErrorPrototype%":["URIError","prototype"],
    "%WeakMapPrototype%":["WeakMap","prototype"],
    "%WeakSetPrototype%":["WeakSet","prototype"]
  },
  b=Ks(),
  T=rm(),
  se=b.call(S,Array.prototype.concat),
  Y=b.call(L,Array.prototype.splice),
  M=b.call(S,String.prototype.replace),
  ee=b.call(S,String.prototype.slice),
  K=b.call(S,RegExp.prototype.exec),
  me=/[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
  W=/\\(\\)?/g,
  le=function(ae,ve){
    var Se,
    Pe=ae;
    if(T(Q,Pe)&&(Pe="%"+(Se=Q[Pe])[0]+"%"),T(H,Pe)){
      var $e=H[Pe];
      if($e===D&&($e=ge(Pe)),$e===void 0&&!ve)throw new i("intrinsic "+ae+" exists, but is not available. Please file an issue!");
      return{
        alias:Se,
        name:Pe,
        value:$e
      }
    }
    throw new o("intrinsic "+ae+" does not exist!")
  };
  return va=function(ae,ve){
    if(typeof ae!="string"||ae.length===0)throw new i("intrinsic name must be a non-empty string");
    if(arguments.length>1&&typeof ve!="boolean")throw new i('"allowMissing" argument must be a boolean');
    if(K(/^%?[^%]*%?$/,ae)===null)throw new o("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var Se=(function(oe){
      var je=ee(oe,0,1),He=ee(oe,-1);if(je==="%"&&He!=="%")throw new o("invalid intrinsic syntax, expected closing `%`");if(He==="%"&&je!=="%")throw new o("invalid intrinsic syntax, expected opening `%`");var Te=[];return M(oe,me,function(ct,Zt,bt,ze){
        Te[Te.length]=bt?M(ze,W,"$1"):Zt||ct
      }),Te
    })(ae),
    Pe=Se.length>0?Se[0]:"",
    $e=le("%"+Pe+"%",ve),
    Me=$e.name,
    Le=$e.value,
    ot=!1,
    _t=$e.alias;
    _t&&(Pe=_t[0],Y(Se,se([0,1],_t)));
    for(var it=1,E=!0;it<Se.length;it+=1){
      var x=Se[it],
      pe=ee(x,0,1),
      he=ee(x,-1);
      if((pe==='"'||pe==="'"||pe==="`"||he==='"'||he==="'"||he==="`")&&pe!==he)throw new o("property names with quotes must have matching quotes");
      if(x!=="constructor"&&E||(ot=!0),T(H,Me="%"+(Pe+="."+x)+"%"))Le=H[Me];
      else if(Le!=null){
        if(!(x in Le)){
          if(!ve)throw new i("base intrinsic for "+ae+" exists, but the property is not available.");
          return
        }
        if(w&&it+1>=Se.length){
          var we=w(Le,x);
          Le=(E=!!we)&&"get"in we&&!("originalValue"in we.get)?we.get:Le[x]
        }
        else E=T(Le,x),
        Le=Le[x];
        E&&!ot&&(H[Me]=Le)
      }
    }
    return Le
  },
  va
}
function up(){
  if(au)return su;
  au=1;
  var t=Jo(),
  e=lp(),
  n=e([t("%String.prototype.indexOf%")]);
  return su=function(r,s){
    var a=t(r,!!s);
    return typeof a=="function"&&n(r,".prototype.")>-1?e([a]):a
  }
}
function bu(){
  if(iu)return ou;
  iu=1;
  var t=Jo(),
  e=up(),
  n=$s(),
  r=Xn(),
  s=t("%Map%",!0),
  a=e("Map.prototype.get",!0),
  o=e("Map.prototype.set",!0),
  i=e("Map.prototype.has",!0),
  c=e("Map.prototype.delete",!0),
  l=e("Map.prototype.size",!0);
  return ou=!!s&&function(){
    var d,
    p={
      assert:function(u){
        if(!p.has(u))throw new r("Side channel does not contain "+n(u))
      },
      delete:function(u){
        if(d){
          var f=c(d,u);
          return l(d)===0&&(d=void 0),
          f
        }
        return!1
      },
      get:function(u){
        if(d)return a(d,u)
      },
      has:function(u){
        return!!d&&i(d,u)
      },
      set:function(u,f){
        d||(d=new s),
        o(d,u,f)
      }
    };
    return p
  }
}
function sm(){
  if(du)return uu;
  du=1;
  var t=Xn(),
  e=$s(),
  n=Dh(),
  r=bu(),
  s=(function(){
    if(lu)return cu;lu=1;var o=Jo(),i=up(),c=$s(),l=bu(),d=Xn(),p=o("%WeakMap%",!0),u=i("WeakMap.prototype.get",!0),f=i("WeakMap.prototype.set",!0),y=i("WeakMap.prototype.has",!0),m=i("WeakMap.prototype.delete",!0);return cu=p?function(){
      var _,g,w={
        assert:function(A){
          if(!w.has(A))throw new d("Side channel does not contain "+c(A))
        },delete:function(A){
          if(p&&A&&(typeof A=="object"||typeof A=="function")){
            if(_)return m(_,A)
          }
          else if(l&&g)return g.delete(A);return!1
        },get:function(A){
          return p&&A&&(typeof A=="object"||typeof A=="function")&&_?u(_,A):g&&g.get(A)
        },has:function(A){
          return p&&A&&(typeof A=="object"||typeof A=="function")&&_?y(_,A):!!g&&g.has(A)
        },set:function(A,$){
          p&&A&&(typeof A=="object"||typeof A=="function")?(_||(_=new p),f(_,A,$)):l&&(g||(g=l()),g.set(A,$))
        }
      };return w
    }
    :l
  })(),
  a=s||r||n;
  return uu=function(){
    var o,
    i={
      assert:function(c){
        if(!i.has(c))throw new t("Side channel does not contain "+e(c))
      },
      delete:function(c){
        return!!o&&o.delete(c)
      },
      get:function(c){
        return o&&o.get(c)
      },
      has:function(c){
        return!!o&&o.has(c)
      },
      set:function(c,l){
        o||(o=a()),
        o.set(c,l)
      }
    };
    return i
  }
}
function Yo(){
  if(fu)return pu;
  fu=1;
  var t=String.prototype.replace,
  e=/%20/g,
  n="RFC3986";
  return pu={
    default:n,
    formatters:{
      RFC1738:function(r){
        return t.call(r,e,"+")
      },
      RFC3986:function(r){
        return String(r)
      }
    },
    RFC1738:"RFC1738",
    RFC3986:n
  }
}
function dp(){
  if(hu)return xa;
  hu=1;
  var t=Yo(),
  e=Object.prototype.hasOwnProperty,
  n=Array.isArray,
  r=(function(){
    for(var o=[],i=0;i<256;++i)o.push("%"+((i<16?"0":"")+i.toString(16)).toUpperCase());return o
  })(),
  s=function(o,i){
    for(var c=i&&i.plainObjects?{
      __proto__:null
    }
    :{
      
    },l=0;l<o.length;++l)o[l]!==void 0&&(c[l]=o[l]);
    return c
  },
  a=1024;
  return xa={
    arrayToObject:s,
    assign:function(o,i){
      return Object.keys(i).reduce(function(c,l){
        return c[l]=i[l],c
      },o)
    },
    combine:function(o,i){
      return[].concat(o,i)
    },
    compact:function(o){
      for(var i=[{
        obj:{
          o
        },prop:"o"
      }],c=[],l=0;l<i.length;++l)for(var d=i[l],p=d.obj[d.prop],u=Object.keys(p),f=0;f<u.length;++f){
        var y=u[f],
        m=p[y];
        typeof m=="object"&&m!==null&&c.indexOf(m)===-1&&(i.push({
          obj:p,prop:y
        }),c.push(m))
      }
      return(function(_){
        for(;_.length>1;){
          var g=_.pop(),w=g.obj[g.prop];if(n(w)){
            for(var A=[],$=0;$<w.length;++$)w[$]!==void 0&&A.push(w[$]);g.obj[g.prop]=A
          }
        }
      })(i),
      o
    },
    decode:function(o,i,c){
      var l=o.replace(/\+/g," ");
      if(c==="iso-8859-1")return l.replace(/%[0-9a-f]{2}/gi,unescape);
      try{
        return decodeURIComponent(l)
      }
      catch{
        return l
      }
    },
    encode:function(o,i,c,l,d){
      if(o.length===0)return o;
      var p=o;
      if(typeof o=="symbol"?p=Symbol.prototype.toString.call(o):typeof o!="string"&&(p=String(o)),c==="iso-8859-1")return escape(p).replace(/%u[0-9a-f]{4}/gi,function(w){
        return"%26%23"+parseInt(w.slice(2),16)+"%3B"
      });
      for(var u="",f=0;f<p.length;f+=a){
        for(var y=p.length>=a?p.slice(f,f+a):p,m=[],_=0;_<y.length;++_){
          var g=y.charCodeAt(_);
          g===45||g===46||g===95||g===126||g>=48&&g<=57||g>=65&&g<=90||g>=97&&g<=122||d===t.RFC1738&&(g===40||g===41)?m[m.length]=y.charAt(_):g<128?m[m.length]=r[g]:g<2048?m[m.length]=r[192|g>>6]+r[128|63&g]:g<55296||g>=57344?m[m.length]=r[224|g>>12]+r[128|g>>6&63]+r[128|63&g]:(_+=1,g=65536+((1023&g)<<10|1023&y.charCodeAt(_)),m[m.length]=r[240|g>>18]+r[128|g>>12&63]+r[128|g>>6&63]+r[128|63&g])
        }
        u+=m.join("")
      }
      return u
    },
    isBuffer:function(o){
      return!(!o||typeof o!="object")&&!!(o.constructor&&o.constructor.isBuffer&&o.constructor.isBuffer(o))
    },
    isRegExp:function(o){
      return Object.prototype.toString.call(o)==="[object RegExp]"
    },
    maybeMap:function(o,i){
      if(n(o)){
        for(var c=[],l=0;l<o.length;l+=1)c.push(i(o[l]));
        return c
      }
      return i(o)
    },
    merge:function o(i,c,l){
      if(!c)return i;
      if(typeof c!="object"&&typeof c!="function"){
        if(n(i))i.push(c);
        else{
          if(!i||typeof i!="object")return[i,c];
          (l&&(l.plainObjects||l.allowPrototypes)||!e.call(Object.prototype,c))&&(i[c]=!0)
        }
        return i
      }
      if(!i||typeof i!="object")return[i].concat(c);
      var d=i;
      return n(i)&&!n(c)&&(d=s(i,l)),
      n(i)&&n(c)?(c.forEach(function(p,u){
        if(e.call(i,u)){
          var f=i[u];f&&typeof f=="object"&&p&&typeof p=="object"?i[u]=o(f,p,l):i.push(p)
        }
        else i[u]=p
      }),i):Object.keys(c).reduce(function(p,u){
        var f=c[u];return e.call(p,u)?p[u]=o(p[u],f,l):p[u]=f,p
      },d)
    }
  },
  xa
}
function am(){
  if(mu)return Sa;
  mu=1;
  var t=sm(),
  e=dp(),
  n=Yo(),
  r=Object.prototype.hasOwnProperty,
  s={
    brackets:function(f){
      return f+"[]"
    },
    comma:"comma",
    indices:function(f,y){
      return f+"["+y+"]"
    },
    repeat:function(f){
      return f
    }
  },
  a=Array.isArray,
  o=Array.prototype.push,
  i=function(f,y){
    o.apply(f,a(y)?y:[y])
  },
  c=Date.prototype.toISOString,
  l=n.default,
  d={
    addQueryPrefix:!1,
    allowDots:!1,
    allowEmptyArrays:!1,
    arrayFormat:"indices",
    charset:"utf-8",
    charsetSentinel:!1,
    commaRoundTrip:!1,
    delimiter:"&",
    encode:!0,
    encodeDotInKeys:!1,
    encoder:e.encode,
    encodeValuesOnly:!1,
    filter:void 0,
    format:l,
    formatter:n.formatters[l],
    indices:!1,
    serializeDate:function(f){
      return c.call(f)
    },
    skipNulls:!1,
    strictNullHandling:!1
  },
  p={
    
  },
  u=function f(y,m,_,g,w,A,$,k,C,R,B,z,L,S,D,re,H,Ee){
    for(var ge,Q=y,b=Ee,T=0,se=!1;(b=b.get(p))!==void 0&&!se;){
      var Y=b.get(y);
      if(T+=1,Y!==void 0){
        if(Y===T)throw new RangeError("Cyclic object value");
        se=!0
      }
      b.get(p)===void 0&&(T=0)
    }
    if(typeof R=="function"?Q=R(m,Q):Q instanceof Date?Q=L(Q):_==="comma"&&a(Q)&&(Q=e.maybeMap(Q,function(Me){
      return Me instanceof Date?L(Me):Me
    })),Q===null){
      if(A)return C&&!re?C(m,d.encoder,H,"key",S):m;
      Q=""
    }
    if(typeof(ge=Q)=="string"||typeof ge=="number"||typeof ge=="boolean"||typeof ge=="symbol"||typeof ge=="bigint"||e.isBuffer(Q))return C?[D(re?m:C(m,d.encoder,H,"key",S))+"="+D(C(Q,d.encoder,H,"value",S))]:[D(m)+"="+D(String(Q))];
    var M,
    ee=[];
    if(Q===void 0)return ee;
    if(_==="comma"&&a(Q))re&&C&&(Q=e.maybeMap(Q,C)),
    M=[{
      value:Q.length>0?Q.join(",")||null:void 0
    }];
    else if(a(R))M=R;
    else{
      var K=Object.keys(Q);
      M=B?K.sort(B):K
    }
    var me=k?String(m).replace(/\./g,"%2E"):String(m),
    W=g&&a(Q)&&Q.length===1?me+"[]":me;
    if(w&&a(Q)&&Q.length===0)return W+"[]";
    for(var le=0;le<M.length;++le){
      var ae=M[le],
      ve=typeof ae=="object"&&ae&&ae.value!==void 0?ae.value:Q[ae];
      if(!$||ve!==null){
        var Se=z&&k?String(ae).replace(/\./g,"%2E"):String(ae),
        Pe=a(Q)?typeof _=="function"?_(W,Se):W:W+(z?"."+Se:"["+Se+"]");
        Ee.set(y,T);
        var $e=t();
        $e.set(p,Ee),
        i(ee,f(ve,Pe,_,g,w,A,$,k,_==="comma"&&re&&a(Q)?null:C,R,B,z,L,S,D,re,H,$e))
      }
    }
    return ee
  };
  return Sa=function(f,y){
    var m,
    _=f,
    g=(function(S){
      if(!S)return d;if(S.allowEmptyArrays!==void 0&&typeof S.allowEmptyArrays!="boolean")throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");if(S.encodeDotInKeys!==void 0&&typeof S.encodeDotInKeys!="boolean")throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");if(S.encoder!==null&&S.encoder!==void 0&&typeof S.encoder!="function")throw new TypeError("Encoder has to be a function.");var D=S.charset||d.charset;if(S.charset!==void 0&&S.charset!=="utf-8"&&S.charset!=="iso-8859-1")throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");var re=n.default;if(S.format!==void 0){
        if(!r.call(n.formatters,S.format))throw new TypeError("Unknown format option provided.");re=S.format
      }
      var H,Ee=n.formatters[re],ge=d.filter;if((typeof S.filter=="function"||a(S.filter))&&(ge=S.filter),H=S.arrayFormat in s?S.arrayFormat:"indices"in S?S.indices?"indices":"repeat":d.arrayFormat,"commaRoundTrip"in S&&typeof S.commaRoundTrip!="boolean")throw new TypeError("`commaRoundTrip` must be a boolean, or absent");var Q=S.allowDots===void 0?S.encodeDotInKeys===!0||d.allowDots:!!S.allowDots;return{
        addQueryPrefix:typeof S.addQueryPrefix=="boolean"?S.addQueryPrefix:d.addQueryPrefix,allowDots:Q,allowEmptyArrays:typeof S.allowEmptyArrays=="boolean"?!!S.allowEmptyArrays:d.allowEmptyArrays,arrayFormat:H,charset:D,charsetSentinel:typeof S.charsetSentinel=="boolean"?S.charsetSentinel:d.charsetSentinel,commaRoundTrip:!!S.commaRoundTrip,delimiter:S.delimiter===void 0?d.delimiter:S.delimiter,encode:typeof S.encode=="boolean"?S.encode:d.encode,encodeDotInKeys:typeof S.encodeDotInKeys=="boolean"?S.encodeDotInKeys:d.encodeDotInKeys,encoder:typeof S.encoder=="function"?S.encoder:d.encoder,encodeValuesOnly:typeof S.encodeValuesOnly=="boolean"?S.encodeValuesOnly:d.encodeValuesOnly,filter:ge,format:re,formatter:Ee,serializeDate:typeof S.serializeDate=="function"?S.serializeDate:d.serializeDate,skipNulls:typeof S.skipNulls=="boolean"?S.skipNulls:d.skipNulls,sort:typeof S.sort=="function"?S.sort:null,strictNullHandling:typeof S.strictNullHandling=="boolean"?S.strictNullHandling:d.strictNullHandling
      }
    })(y);
    typeof g.filter=="function"?_=(0,g.filter)("",_):a(g.filter)&&(m=g.filter);
    var w=[];
    if(typeof _!="object"||_===null)return"";
    var A=s[g.arrayFormat],
    $=A==="comma"&&g.commaRoundTrip;
    m||(m=Object.keys(_)),
    g.sort&&m.sort(g.sort);
    for(var k=t(),C=0;C<m.length;++C){
      var R=m[C],
      B=_[R];
      g.skipNulls&&B===null||i(w,u(B,R,A,$,g.allowEmptyArrays,g.strictNullHandling,g.skipNulls,g.encodeDotInKeys,g.encode?g.encoder:null,g.filter,g.sort,g.allowDots,g.serializeDate,g.format,g.formatter,g.encodeValuesOnly,g.charset,k))
    }
    var z=w.join(g.delimiter),
    L=g.addQueryPrefix===!0?"?":"";
    return g.charsetSentinel&&(g.charset==="iso-8859-1"?L+="utf8=%26%2310003%3B&":L+="utf8=%E2%9C%93&"),
    z.length>0?L+z:""
  },
  Sa
}
function om(){
  if(yu)return Aa;
  yu=1;
  var t=dp(),
  e=Object.prototype.hasOwnProperty,
  n=Array.isArray,
  r={
    allowDots:!1,
    allowEmptyArrays:!1,
    allowPrototypes:!1,
    allowSparse:!1,
    arrayLimit:20,
    charset:"utf-8",
    charsetSentinel:!1,
    comma:!1,
    decodeDotInKeys:!1,
    decoder:t.decode,
    delimiter:"&",
    depth:5,
    duplicates:"combine",
    ignoreQueryPrefix:!1,
    interpretNumericEntities:!1,
    parameterLimit:1e3,
    parseArrays:!0,
    plainObjects:!1,
    strictDepth:!1,
    strictNullHandling:!1,
    throwOnLimitExceeded:!1
  },
  s=function(i){
    return i.replace(/&#(\d+);/g,function(c,l){
      return String.fromCharCode(parseInt(l,10))
    })
  },
  a=function(i,c,l){
    if(i&&typeof i=="string"&&c.comma&&i.indexOf(",")>-1)return i.split(",");
    if(c.throwOnLimitExceeded&&l>=c.arrayLimit)throw new RangeError("Array limit exceeded. Only "+c.arrayLimit+" element"+(c.arrayLimit===1?"":"s")+" allowed in an array.");
    return i
  },
  o=function(i,c,l,d){
    if(i){
      var p=l.allowDots?i.replace(/\.([^.[]+)/g,"[$1]"):i,
      u=/(\[[^[\]]*])/g,
      f=l.depth>0&&/(\[[^[\]]*])/.exec(p),
      y=f?p.slice(0,f.index):p,
      m=[];
      if(y){
        if(!l.plainObjects&&e.call(Object.prototype,y)&&!l.allowPrototypes)return;
        m.push(y)
      }
      for(var _=0;l.depth>0&&(f=u.exec(p))!==null&&_<l.depth;){
        if(_+=1,!l.plainObjects&&e.call(Object.prototype,f[1].slice(1,-1))&&!l.allowPrototypes)return;
        m.push(f[1])
      }
      if(f){
        if(l.strictDepth===!0)throw new RangeError("Input depth exceeded depth option of "+l.depth+" and strictDepth is true");
        m.push("["+p.slice(f.index)+"]")
      }
      return(function(g,w,A,$){
        var k=0;if(g.length>0&&g[g.length-1]==="[]"){
          var C=g.slice(0,-1).join("");k=Array.isArray(w)&&w[C]?w[C].length:0
        }
        for(var R=$?w:a(w,A,k),B=g.length-1;B>=0;--B){
          var z,L=g[B];if(L==="[]"&&A.parseArrays)z=A.allowEmptyArrays&&(R===""||A.strictNullHandling&&R===null)?[]:t.combine([],R);else{
            z=A.plainObjects?{
              __proto__:null
            }
            :{
              
            };var S=L.charAt(0)==="["&&L.charAt(L.length-1)==="]"?L.slice(1,-1):L,D=A.decodeDotInKeys?S.replace(/%2E/g,"."):S,re=parseInt(D,10);A.parseArrays||D!==""?!isNaN(re)&&L!==D&&String(re)===D&&re>=0&&A.parseArrays&&re<=A.arrayLimit?(z=[])[re]=R:D!=="__proto__"&&(z[D]=R):z={
              0:R
            }
          }
          R=z
        }
        return R
      })(m,c,l,d)
    }
  };
  return Aa=function(i,c){
    var l=(function(_){
      if(!_)return r;if(_.allowEmptyArrays!==void 0&&typeof _.allowEmptyArrays!="boolean")throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");if(_.decodeDotInKeys!==void 0&&typeof _.decodeDotInKeys!="boolean")throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");if(_.decoder!==null&&_.decoder!==void 0&&typeof _.decoder!="function")throw new TypeError("Decoder has to be a function.");if(_.charset!==void 0&&_.charset!=="utf-8"&&_.charset!=="iso-8859-1")throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");if(_.throwOnLimitExceeded!==void 0&&typeof _.throwOnLimitExceeded!="boolean")throw new TypeError("`throwOnLimitExceeded` option must be a boolean");var g=_.charset===void 0?r.charset:_.charset,w=_.duplicates===void 0?r.duplicates:_.duplicates;if(w!=="combine"&&w!=="first"&&w!=="last")throw new TypeError("The duplicates option must be either combine, first, or last");return{
        allowDots:_.allowDots===void 0?_.decodeDotInKeys===!0||r.allowDots:!!_.allowDots,allowEmptyArrays:typeof _.allowEmptyArrays=="boolean"?!!_.allowEmptyArrays:r.allowEmptyArrays,allowPrototypes:typeof _.allowPrototypes=="boolean"?_.allowPrototypes:r.allowPrototypes,allowSparse:typeof _.allowSparse=="boolean"?_.allowSparse:r.allowSparse,arrayLimit:typeof _.arrayLimit=="number"?_.arrayLimit:r.arrayLimit,charset:g,charsetSentinel:typeof _.charsetSentinel=="boolean"?_.charsetSentinel:r.charsetSentinel,comma:typeof _.comma=="boolean"?_.comma:r.comma,decodeDotInKeys:typeof _.decodeDotInKeys=="boolean"?_.decodeDotInKeys:r.decodeDotInKeys,decoder:typeof _.decoder=="function"?_.decoder:r.decoder,delimiter:typeof _.delimiter=="string"||t.isRegExp(_.delimiter)?_.delimiter:r.delimiter,depth:typeof _.depth=="number"||_.depth===!1?+_.depth:r.depth,duplicates:w,ignoreQueryPrefix:_.ignoreQueryPrefix===!0,interpretNumericEntities:typeof _.interpretNumericEntities=="boolean"?_.interpretNumericEntities:r.interpretNumericEntities,parameterLimit:typeof _.parameterLimit=="number"?_.parameterLimit:r.parameterLimit,parseArrays:_.parseArrays!==!1,plainObjects:typeof _.plainObjects=="boolean"?_.plainObjects:r.plainObjects,strictDepth:typeof _.strictDepth=="boolean"?!!_.strictDepth:r.strictDepth,strictNullHandling:typeof _.strictNullHandling=="boolean"?_.strictNullHandling:r.strictNullHandling,throwOnLimitExceeded:typeof _.throwOnLimitExceeded=="boolean"&&_.throwOnLimitExceeded
      }
    })(c);
    if(i===""||i==null)return l.plainObjects?{
      __proto__:null
    }
    :{
      
    };
    for(var d=typeof i=="string"?(function(_,g){
      var w={
        __proto__:null
      },A=g.ignoreQueryPrefix?_.replace(/^\?/,""):_;A=A.replace(/%5B/gi,"[").replace(/%5D/gi,"]");var $=g.parameterLimit===1/0?void 0:g.parameterLimit,k=A.split(g.delimiter,g.throwOnLimitExceeded?$+1:$);if(g.throwOnLimitExceeded&&k.length>$)throw new RangeError("Parameter limit exceeded. Only "+$+" parameter"+($===1?"":"s")+" allowed.");var C,R=-1,B=g.charset;if(g.charsetSentinel)for(C=0;C<k.length;++C)k[C].indexOf("utf8=")===0&&(k[C]==="utf8=%E2%9C%93"?B="utf-8":k[C]==="utf8=%26%2310003%3B"&&(B="iso-8859-1"),R=C,C=k.length);for(C=0;C<k.length;++C)if(C!==R){
        var z,L,S=k[C],D=S.indexOf("]="),re=D===-1?S.indexOf("="):D+1;re===-1?(z=g.decoder(S,r.decoder,B,"key"),L=g.strictNullHandling?null:""):(z=g.decoder(S.slice(0,re),r.decoder,B,"key"),L=t.maybeMap(a(S.slice(re+1),g,n(w[z])?w[z].length:0),function(Ee){
          return g.decoder(Ee,r.decoder,B,"value")
        })),L&&g.interpretNumericEntities&&B==="iso-8859-1"&&(L=s(String(L))),S.indexOf("[]=")>-1&&(L=n(L)?[L]:L);var H=e.call(w,z);H&&g.duplicates==="combine"?w[z]=t.combine(w[z],L):H&&g.duplicates!=="last"||(w[z]=L)
      }
      return w
    })(i,l):i,p=l.plainObjects?{
      __proto__:null
    }
    :{
      
    },u=Object.keys(d),f=0;f<u.length;++f){
      var y=u[f],
      m=o(y,d[y],l,typeof i=="string");
      p=t.merge(p,m,l)
    }
    return l.allowSparse===!0?p:t.compact(p)
  },
  Aa
}
function im(){
  if(_u)return gu;
  _u=1;
  var t=am(),
  e=om();
  return gu={
    formats:Yo(),
    parse:e,
    stringify:t
  }
}
const cm=ro(im()),
{
  entries:pp,
  setPrototypeOf:wu,
  isFrozen:lm,
  getPrototypeOf:um,
  getOwnPropertyDescriptor:dm
}
=Object;
/*! @license DOMPurify 3.2.7 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.2.7/LICENSE */let{
  freeze:Ye,
  seal:gt,
  create:fp
}
=Object,
{
  apply:to,
  construct:no
}
=typeof Reflect<"u"&&Reflect;
Ye||(Ye=function(t){
  return t
}),
gt||(gt=function(t){
  return t
}),
to||(to=function(t,e){
  for(var n=arguments.length,r=new Array(n>2?n-2:0),s=2;s<n;s++)r[s-2]=arguments[s];return t.apply(e,r)
}),
no||(no=function(t){
  for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];return new t(...n)
});
const Yr=Xe(Array.prototype.forEach),
pm=Xe(Array.prototype.lastIndexOf),
vu=Xe(Array.prototype.pop),
or=Xe(Array.prototype.push),
fm=Xe(Array.prototype.splice),
ls=Xe(String.prototype.toLowerCase),
Ea=Xe(String.prototype.toString),
Oa=Xe(String.prototype.match),
ir=Xe(String.prototype.replace),
hm=Xe(String.prototype.indexOf),
mm=Xe(String.prototype.trim),
xt=Xe(Object.prototype.hasOwnProperty),
Ve=Xe(RegExp.prototype.test),
cr=(xu=TypeError,function(){
  for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return no(xu,e)
});
var xu;
function Xe(t){
  return function(e){
    e instanceof RegExp&&(e.lastIndex=0);
    for(var n=arguments.length,r=new Array(n>1?n-1:0),s=1;s<n;s++)r[s-1]=arguments[s];
    return to(t,e,r)
  }
}
function ue(t,e){
  let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ls;
  wu&&wu(t,null);
  let r=e.length;
  for(;r--;){
    let s=e[r];
    if(typeof s=="string"){
      const a=n(s);
      a!==s&&(lm(e)||(e[r]=a),s=a)
    }
    t[s]=!0
  }
  return t
}
function ym(t){
  for(let e=0;e<t.length;e++)xt(t,e)||(t[e]=null);
  return t
}
function qt(t){
  const e=fp(null);
  for(const[n,r]of pp(t))xt(t,n)&&(Array.isArray(r)?e[n]=ym(r):r&&typeof r=="object"&&r.constructor===Object?e[n]=qt(r):e[n]=r);
  return e
}
function lr(t,e){
  for(;t!==null;){
    const n=dm(t,e);
    if(n){
      if(n.get)return Xe(n.get);
      if(typeof n.value=="function")return Xe(n.value)
    }
    t=um(t)
  }
  return function(){
    return null
  }
}
const Su=Ye(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),
ka=Ye(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","slot","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),
Ta=Ye(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),
gm=Ye(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),
Ca=Ye(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),
_m=Ye(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),
Au=Ye(["#text"]),
Eu=Ye(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns","slot"]),
Ra=Ye(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-rendering","textlength","type","u1","u2","unicode","values","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),
Ou=Ye(["accent","accentunder","align","bevelled","close","columnsalign","columnlines","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lspace","lquote","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),
Xr=Ye(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),
bm=gt(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
wm=gt(/<%[\w\W]*|[\w\W]*%>/gm),
vm=gt(/\$\{[\w\W]*/gm),
xm=gt(/^data-[\-\w.\u00B7-\uFFFF]+$/),
Sm=gt(/^aria-[\-\w]+$/),
hp=gt(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
Am=gt(/^(?:\w+script|data):/i),
Em=gt(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
mp=gt(/^html$/i),
Om=gt(/^[a-z][.\w]*(-[.\w]+)+$/i);
var ku=Object.freeze({
  __proto__:null,ARIA_ATTR:Sm,ATTR_WHITESPACE:Em,CUSTOM_ELEMENT:Om,DATA_ATTR:xm,DOCTYPE_NAME:mp,ERB_EXPR:wm,IS_ALLOWED_URI:hp,IS_SCRIPT_OR_DATA:Am,MUSTACHE_EXPR:bm,TMPLIT_EXPR:vm
});
const km=1,
Tm=3,
Cm=7,
Rm=8,
Pm=9,
Im=function(){
  return typeof window>"u"?null:window
};
var Zg=(function t(){
  let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Im();const n=h=>t(h);if(n.version="3.2.7",n.removed=[],!e||!e.document||e.document.nodeType!==Pm||!e.Element)return n.isSupported=!1,n;let{
    document:r
  }
  =e;const s=r,a=s.currentScript,{
    DocumentFragment:o,HTMLTemplateElement:i,Node:c,Element:l,NodeFilter:d,NamedNodeMap:p=e.NamedNodeMap||e.MozNamedAttrMap,HTMLFormElement:u,DOMParser:f,trustedTypes:y
  }
  =e,m=l.prototype,_=lr(m,"cloneNode"),g=lr(m,"remove"),w=lr(m,"nextSibling"),A=lr(m,"childNodes"),$=lr(m,"parentNode");if(typeof i=="function"){
    const h=r.createElement("template");h.content&&h.content.ownerDocument&&(r=h.content.ownerDocument)
  }
  let k,C="";const{
    implementation:R,createNodeIterator:B,createDocumentFragment:z,getElementsByTagName:L
  }
  =r,{
    importNode:S
  }
  =s;let D={
    afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]
  };n.isSupported=typeof pp=="function"&&typeof $=="function"&&R&&R.createHTMLDocument!==void 0;const{
    MUSTACHE_EXPR:re,ERB_EXPR:H,TMPLIT_EXPR:Ee,DATA_ATTR:ge,ARIA_ATTR:Q,IS_SCRIPT_OR_DATA:b,ATTR_WHITESPACE:T,CUSTOM_ELEMENT:se
  }
  =ku;let{
    IS_ALLOWED_URI:Y
  }
  =ku,M=null;const ee=ue({
    
  },[...Su,...ka,...Ta,...Ca,...Au]);let K=null;const me=ue({
    
  },[...Eu,...Ra,...Ou,...Xr]);let W=Object.seal(fp(null,{
    tagNameCheck:{
      writable:!0,configurable:!1,enumerable:!0,value:null
    },attributeNameCheck:{
      writable:!0,configurable:!1,enumerable:!0,value:null
    },allowCustomizedBuiltInElements:{
      writable:!0,configurable:!1,enumerable:!0,value:!1
    }
  })),le=null,ae=null,ve=!0,Se=!0,Pe=!1,$e=!0,Me=!1,Le=!0,ot=!1,_t=!1,it=!1,E=!1,x=!1,pe=!1,he=!0,we=!1,oe=!0,je=!1,He={
    
  },Te=null;const ct=ue({
    
  },["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","style","svg","template","thead","title","video","xmp"]);let Zt=null;const bt=ue({
    
  },["audio","video","img","source","image","track"]);let ze=null;const Qn=ue({
    
  },["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),un="http://www.w3.org/1998/Math/MathML",dn="http://www.w3.org/2000/svg",Qe="http://www.w3.org/1999/xhtml";let kt=Qe,Vt=!1,pn=null;const er=ue({
    
  },[un,dn,Qe],Ea);let fn=ue({
    
  },["mi","mo","mn","ms","mtext"]),hn=ue({
    
  },["annotation-xml"]);const tr=ue({
    
  },["title","style","font","a","script"]);let Jt=null;const nr=["application/xhtml+xml","text/html"];let De=null,Tt=null;const N=r.createElement("form"),Oe=function(h){
    return h instanceof RegExp||h instanceof Function
  },Ct=function(){
    let h=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{
      
    };if(!Tt||Tt!==h){
      if(h&&typeof h=="object"||(h={
        
      }),h=qt(h),Jt=nr.indexOf(h.PARSER_MEDIA_TYPE)===-1?"text/html":h.PARSER_MEDIA_TYPE,De=Jt==="application/xhtml+xml"?Ea:ls,M=xt(h,"ALLOWED_TAGS")?ue({
        
      },h.ALLOWED_TAGS,De):ee,K=xt(h,"ALLOWED_ATTR")?ue({
        
      },h.ALLOWED_ATTR,De):me,pn=xt(h,"ALLOWED_NAMESPACES")?ue({
        
      },h.ALLOWED_NAMESPACES,Ea):er,ze=xt(h,"ADD_URI_SAFE_ATTR")?ue(qt(Qn),h.ADD_URI_SAFE_ATTR,De):Qn,Zt=xt(h,"ADD_DATA_URI_TAGS")?ue(qt(bt),h.ADD_DATA_URI_TAGS,De):bt,Te=xt(h,"FORBID_CONTENTS")?ue({
        
      },h.FORBID_CONTENTS,De):ct,le=xt(h,"FORBID_TAGS")?ue({
        
      },h.FORBID_TAGS,De):qt({
        
      }),ae=xt(h,"FORBID_ATTR")?ue({
        
      },h.FORBID_ATTR,De):qt({
        
      }),He=!!xt(h,"USE_PROFILES")&&h.USE_PROFILES,ve=h.ALLOW_ARIA_ATTR!==!1,Se=h.ALLOW_DATA_ATTR!==!1,Pe=h.ALLOW_UNKNOWN_PROTOCOLS||!1,$e=h.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Me=h.SAFE_FOR_TEMPLATES||!1,Le=h.SAFE_FOR_XML!==!1,ot=h.WHOLE_DOCUMENT||!1,E=h.RETURN_DOM||!1,x=h.RETURN_DOM_FRAGMENT||!1,pe=h.RETURN_TRUSTED_TYPE||!1,it=h.FORCE_BODY||!1,he=h.SANITIZE_DOM!==!1,we=h.SANITIZE_NAMED_PROPS||!1,oe=h.KEEP_CONTENT!==!1,je=h.IN_PLACE||!1,Y=h.ALLOWED_URI_REGEXP||hp,kt=h.NAMESPACE||Qe,fn=h.MATHML_TEXT_INTEGRATION_POINTS||fn,hn=h.HTML_INTEGRATION_POINTS||hn,W=h.CUSTOM_ELEMENT_HANDLING||{
        
      },h.CUSTOM_ELEMENT_HANDLING&&Oe(h.CUSTOM_ELEMENT_HANDLING.tagNameCheck)&&(W.tagNameCheck=h.CUSTOM_ELEMENT_HANDLING.tagNameCheck),h.CUSTOM_ELEMENT_HANDLING&&Oe(h.CUSTOM_ELEMENT_HANDLING.attributeNameCheck)&&(W.attributeNameCheck=h.CUSTOM_ELEMENT_HANDLING.attributeNameCheck),h.CUSTOM_ELEMENT_HANDLING&&typeof h.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements=="boolean"&&(W.allowCustomizedBuiltInElements=h.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements),Me&&(Se=!1),x&&(E=!0),He&&(M=ue({
        
      },Au),K=[],He.html===!0&&(ue(M,Su),ue(K,Eu)),He.svg===!0&&(ue(M,ka),ue(K,Ra),ue(K,Xr)),He.svgFilters===!0&&(ue(M,Ta),ue(K,Ra),ue(K,Xr)),He.mathMl===!0&&(ue(M,Ca),ue(K,Ou),ue(K,Xr))),h.ADD_TAGS&&(M===ee&&(M=qt(M)),ue(M,h.ADD_TAGS,De)),h.ADD_ATTR&&(K===me&&(K=qt(K)),ue(K,h.ADD_ATTR,De)),h.ADD_URI_SAFE_ATTR&&ue(ze,h.ADD_URI_SAFE_ATTR,De),h.FORBID_CONTENTS&&(Te===ct&&(Te=qt(Te)),ue(Te,h.FORBID_CONTENTS,De)),oe&&(M["#text"]=!0),ot&&ue(M,["html","head","body"]),M.table&&(ue(M,["tbody"]),delete le.tbody),h.TRUSTED_TYPES_POLICY){
        if(typeof h.TRUSTED_TYPES_POLICY.createHTML!="function")throw cr('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof h.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw cr('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');k=h.TRUSTED_TYPES_POLICY,C=k.createHTML("")
      }
      else k===void 0&&(k=(function(F,P){
        if(typeof F!="object"||typeof F.createPolicy!="function")return null;let fe=null;const _e="data-tt-policy-suffix";P&&P.hasAttribute(_e)&&(fe=P.getAttribute(_e));const ie="dompurify"+(fe?"#"+fe:"");try{
          return F.createPolicy(ie,{
            createHTML:Fe=>Fe,createScriptURL:Fe=>Fe
          })
        }
        catch{
          return null
        }
      })(y,a)),k!==null&&typeof C=="string"&&(C=k.createHTML(""));Ye&&Ye(h),Tt=h
    }
  },rr=ue({
    
  },[...ka,...Ta,...gm]),Qo=ue({
    
  },[...Ca,..._m]),Rt=function(h){
    or(n.removed,{
      element:h
    });try{
      $(h).removeChild(h)
    }
    catch{
      g(h)
    }
  },mn=function(h,F){
    try{
      or(n.removed,{
        attribute:F.getAttributeNode(h),from:F
      })
    }
    catch{
      or(n.removed,{
        attribute:null,from:F
      })
    }
    if(F.removeAttribute(h),h==="is")if(E||x)try{
      Rt(F)
    }
    catch{
      
    }
    else try{
      F.setAttribute(h,"")
    }
    catch{
      
    }
  },ei=function(h){
    let F=null,P=null;if(it)h="<remove></remove>"+h;else{
      const ie=Oa(h,/^[\r\n\t ]+/);P=ie&&ie[0]
    }
    Jt==="application/xhtml+xml"&&kt===Qe&&(h='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+h+"</body></html>");const fe=k?k.createHTML(h):h;if(kt===Qe)try{
      F=new f().parseFromString(fe,Jt)
    }
    catch{
      
    }
    if(!F||!F.documentElement){
      F=R.createDocument(kt,"template",null);try{
        F.documentElement.innerHTML=Vt?C:fe
      }
      catch{
        
      }
    }
    const _e=F.body||F.documentElement;return h&&P&&_e.insertBefore(r.createTextNode(P),_e.childNodes[0]||null),kt===Qe?L.call(F,ot?"html":"body")[0]:ot?F.documentElement:_e
  },ti=function(h){
    return B.call(h.ownerDocument||h,h,d.SHOW_ELEMENT|d.SHOW_COMMENT|d.SHOW_TEXT|d.SHOW_PROCESSING_INSTRUCTION|d.SHOW_CDATA_SECTION,null)
  },Vs=function(h){
    return h instanceof u&&(typeof h.nodeName!="string"||typeof h.textContent!="string"||typeof h.removeChild!="function"||!(h.attributes instanceof p)||typeof h.removeAttribute!="function"||typeof h.setAttribute!="function"||typeof h.namespaceURI!="string"||typeof h.insertBefore!="function"||typeof h.hasChildNodes!="function")
  },ni=function(h){
    return typeof c=="function"&&h instanceof c
  };function Ft(h,F,P){
    Yr(h,fe=>{
      fe.call(n,F,P,Tt)
    })
  }
  const ri=function(h){
    let F=null;if(Ft(D.beforeSanitizeElements,h,null),Vs(h))return Rt(h),!0;const P=De(h.nodeName);if(Ft(D.uponSanitizeElement,h,{
      tagName:P,allowedTags:M
    }),Le&&h.hasChildNodes()&&!ni(h.firstElementChild)&&Ve(/<[/\w!]/g,h.innerHTML)&&Ve(/<[/\w!]/g,h.textContent)||h.nodeType===Cm||Le&&h.nodeType===Rm&&Ve(/<[/\w]/g,h.data))return Rt(h),!0;if(!M[P]||le[P]){
      if(!le[P]&&ai(P)&&(W.tagNameCheck instanceof RegExp&&Ve(W.tagNameCheck,P)||W.tagNameCheck instanceof Function&&W.tagNameCheck(P)))return!1;if(oe&&!Te[P]){
        const fe=$(h)||h.parentNode,_e=A(h)||h.childNodes;if(_e&&fe)for(let ie=_e.length-1;ie>=0;--ie){
          const Fe=_(_e[ie],!0);Fe.__removalCount=(h.__removalCount||0)+1,fe.insertBefore(Fe,w(h))
        }
      }
      return Rt(h),!0
    }
    return h instanceof l&&!(function(fe){
      let _e=$(fe);_e&&_e.tagName||(_e={
        namespaceURI:kt,tagName:"template"
      });const ie=ls(fe.tagName),Fe=ls(_e.tagName);return!!pn[fe.namespaceURI]&&(fe.namespaceURI===dn?_e.namespaceURI===Qe?ie==="svg":_e.namespaceURI===un?ie==="svg"&&(Fe==="annotation-xml"||fn[Fe]):!!rr[ie]:fe.namespaceURI===un?_e.namespaceURI===Qe?ie==="math":_e.namespaceURI===dn?ie==="math"&&hn[Fe]:!!Qo[ie]:fe.namespaceURI===Qe?!(_e.namespaceURI===dn&&!hn[Fe])&&!(_e.namespaceURI===un&&!fn[Fe])&&!Qo[ie]&&(tr[ie]||!rr[ie]):!(Jt!=="application/xhtml+xml"||!pn[fe.namespaceURI]))
    })(h)?(Rt(h),!0):P!=="noscript"&&P!=="noembed"&&P!=="noframes"||!Ve(/<\/no(script|embed|frames)/i,h.innerHTML)?(Me&&h.nodeType===Tm&&(F=h.textContent,Yr([re,H,Ee],fe=>{
      F=ir(F,fe," ")
    }),h.textContent!==F&&(or(n.removed,{
      element:h.cloneNode()
    }),h.textContent=F)),Ft(D.afterSanitizeElements,h,null),!1):(Rt(h),!0)
  },si=function(h,F,P){
    if(he&&(F==="id"||F==="name")&&(P in r||P in N))return!1;if(!(Se&&!ae[F]&&Ve(ge,F))){
      if(!(ve&&Ve(Q,F))){
        if(!K[F]||ae[F]){
          if(!(ai(h)&&(W.tagNameCheck instanceof RegExp&&Ve(W.tagNameCheck,h)||W.tagNameCheck instanceof Function&&W.tagNameCheck(h))&&(W.attributeNameCheck instanceof RegExp&&Ve(W.attributeNameCheck,F)||W.attributeNameCheck instanceof Function&&W.attributeNameCheck(F,h))||F==="is"&&W.allowCustomizedBuiltInElements&&(W.tagNameCheck instanceof RegExp&&Ve(W.tagNameCheck,P)||W.tagNameCheck instanceof Function&&W.tagNameCheck(P))))return!1
        }
        else if(!ze[F]){
          if(!Ve(Y,ir(P,T,""))){
            if((F!=="src"&&F!=="xlink:href"&&F!=="href"||h==="script"||hm(P,"data:")!==0||!Zt[h])&&!(Pe&&!Ve(b,ir(P,T,"")))){
              if(P)return!1
            }
          }
        }
      }
    }
    return!0
  },ai=function(h){
    return h!=="annotation-xml"&&Oa(h,se)
  },oi=function(h){
    Ft(D.beforeSanitizeAttributes,h,null);const{
      attributes:F
    }
    =h;if(!F||Vs(h))return;const P={
      attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:K,forceKeepAttr:void 0
    };let fe=F.length;for(;fe--;){
      const _e=F[fe],{
        name:ie,namespaceURI:Fe,value:Yt
      }
      =_e,wt=De(ie),Js=Yt;let We=ie==="value"?Js:mm(Js);if(P.attrName=wt,P.attrValue=We,P.keepAttr=!0,P.forceKeepAttr=void 0,Ft(D.uponSanitizeAttribute,h,P),We=P.attrValue,!we||wt!=="id"&&wt!=="name"||(mn(ie,h),We="user-content-"+We),Le&&Ve(/((--!?|])>)|<\/(style|title|textarea)/i,We)){
        mn(ie,h);continue
      }
      if(wt==="attributename"&&Oa(We,"href")){
        mn(ie,h);continue
      }
      if(P.forceKeepAttr)continue;if(!P.keepAttr){
        mn(ie,h);continue
      }
      if(!$e&&Ve(/\/>/i,We)){
        mn(ie,h);continue
      }
      Me&&Yr([re,H,Ee],ci=>{
        We=ir(We,ci," ")
      });const ii=De(h.nodeName);if(si(ii,wt,We)){
        if(k&&typeof y=="object"&&typeof y.getAttributeType=="function"&&!Fe)switch(y.getAttributeType(ii,wt)){
          case"TrustedHTML":We=k.createHTML(We);break;case"TrustedScriptURL":We=k.createScriptURL(We)
        }
        if(We!==Js)try{
          Fe?h.setAttributeNS(Fe,ie,We):h.setAttribute(ie,We),Vs(h)?Rt(h):vu(n.removed)
        }
        catch{
          mn(ie,h)
        }
      }
      else mn(ie,h)
    }
    Ft(D.afterSanitizeAttributes,h,null)
  },_p=function h(F){
    let P=null;const fe=ti(F);for(Ft(D.beforeSanitizeShadowDOM,F,null);P=fe.nextNode();)Ft(D.uponSanitizeShadowNode,P,null),ri(P),oi(P),P.content instanceof o&&h(P.content);Ft(D.afterSanitizeShadowDOM,F,null)
  };return n.sanitize=function(h){
    let F=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{
      
    },P=null,fe=null,_e=null,ie=null;if(Vt=!h,Vt&&(h="<!-->"),typeof h!="string"&&!ni(h)){
      if(typeof h.toString!="function")throw cr("toString is not a function");if(typeof(h=h.toString())!="string")throw cr("dirty is not a string, aborting")
    }
    if(!n.isSupported)return h;if(_t||Ct(F),n.removed=[],typeof h=="string"&&(je=!1),je){
      if(h.nodeName){
        const wt=De(h.nodeName);if(!M[wt]||le[wt])throw cr("root node is forbidden and cannot be sanitized in-place")
      }
    }
    else if(h instanceof c)P=ei("<!---->"),fe=P.ownerDocument.importNode(h,!0),fe.nodeType===km&&fe.nodeName==="BODY"||fe.nodeName==="HTML"?P=fe:P.appendChild(fe);else{
      if(!E&&!Me&&!ot&&h.indexOf("<")===-1)return k&&pe?k.createHTML(h):h;if(P=ei(h),!P)return E?null:pe?C:""
    }
    P&&it&&Rt(P.firstChild);const Fe=ti(je?h:P);for(;_e=Fe.nextNode();)ri(_e),oi(_e),_e.content instanceof o&&_p(_e.content);if(je)return h;if(E){
      if(x)for(ie=z.call(P.ownerDocument);P.firstChild;)ie.appendChild(P.firstChild);else ie=P;return(K.shadowroot||K.shadowrootmode)&&(ie=S.call(s,ie,!0)),ie
    }
    let Yt=ot?P.outerHTML:P.innerHTML;return ot&&M["!doctype"]&&P.ownerDocument&&P.ownerDocument.doctype&&P.ownerDocument.doctype.name&&Ve(mp,P.ownerDocument.doctype.name)&&(Yt="<!DOCTYPE "+P.ownerDocument.doctype.name+`>
`+Yt),Me&&Yr([re,H,Ee],wt=>{
      Yt=ir(Yt,wt," ")
    }),k&&pe?k.createHTML(Yt):Yt
  },n.setConfig=function(){
    Ct(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{
      
    }),_t=!0
  },n.clearConfig=function(){
    Tt=null,_t=!1
  },n.isValidAttribute=function(h,F,P){
    Tt||Ct({
      
    });const fe=De(h),_e=De(F);return si(fe,_e,P)
  },n.addHook=function(h,F){
    typeof F=="function"&&or(D[h],F)
  },n.removeHook=function(h,F){
    if(F!==void 0){
      const P=pm(D[h],F);return P===-1?void 0:fm(D[h],P,1)[0]
    }
    return vu(D[h])
  },n.removeHooks=function(h){
    D[h]=[]
  },n.removeAllHooks=function(){
    D={
      afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]
    }
  },n
})();
const Vg="bloopi.blerpify@gmail.com",
Gs="https://www.freelancer.com",
Xo="000B0L0O0O0P0I000000000",
ft=Gs+"/api",
Nm=ft+"/users/0.1/self/?avatar=true&cover_image=true&jobs=true&compact=true&location_details=true&display_info=true&badge_details=true&status=true&reputation_extra=true&employer_reputation_extra=true&job_ranks=true&preferred_details=true&rising_star=true&financial_details=true&membership_details=true&search_language_details=true&profile_description=true",
Jg=ft+"/users/0.1/profiles?webapp=1&compact=true&new_errors=true&new_pools=true&user_id=",
Zs=ft+"/projects/0.1/projects/",
Yg=ft+"/users/0.1/users/",
jm=ft+"/projects/0.1/bids/",
Xg=ft+"/projects/0.1/self/",
Qg=ft+"/projects/0.1/bids/?compact=true",
e_=ft+"/projects/0.1/bids/",
t_=ft+"/projects/0.1/bids/fees/?tax_included=true&currencies%5B%5D=",
n_=ft+"/common/0.1/countries/?compact=true",
r_=ft+"/projects/0.1/currencies/?compact=true",
yp=ft+"/messages/0.1/threads/",
Dm=ft+"/messages/0.1/messages/",
s_=30,
a_="https://blerpify.com",
ht="https://bloopi.blerpify.com",
o_=ht+"/wp-json/wc/v3/customers?username=",
i_=ht+"/wp-json/blerpify/v1/create-customer",
c_=ht+"/wp-json/blerpify/v1/confirm-customer",
l_=ht+"/wp-json/blerpify/v1/login-customer",
u_=ht+"/wp-json/blerpify/v1/temppass-active-customer",
d_=ht+"/wp-json/wc/v3/products-with-currency",
Mm=ht+"/wp-json/wc/store/cart",
p_=ht+"/wp-json/wc/store/cart/add-item",
f_=ht+"/wp-json/wc/v3/customers/me",
h_=ht+"/checkout-endpoint",
m_=ht+"/wp-json/wc/v3/change-excustomer-email",
y_=ht+"/wp-json/wc/v3/change-excustomer-pass",
g_=ht+"/wp-json/wc/v3/change-excustomer-details",
__=t=>{
  t.preventDefault();
  const e=t.target;
  e.parentNode&&e.parentNode.classList.add("hide")
},
b_=t=>{
  const e=new Date(t);
  if(isNaN(e.getTime()))throw new Error("Invalid date string");
  return new Date().getTime()-e.getTime()>864e5
},
w_=(t,e="")=>{
  t.preventDefault(),
  e===""&&chrome.runtime.openOptionsPage?chrome.runtime.openOptionsPage():window.open(chrome.runtime.getURL("options.html"+(e?"#/"+e:"")))
},
Tu=t=>t!==null&&typeof t=="object",
Cu=(t,e,n=new WeakSet)=>{
  if(t===e)return!0;
  if(t===null||e===null||!Tu(t)||!Tu(e)||n.has(t)||n.has(e))return!1;
  if(n.add(t),n.add(e),Array.isArray(t)&&Array.isArray(e))return t.length===e.length&&t.every((a,o)=>Cu(a,e[o],n));
  const r=Object.keys(t),
  s=Object.keys(e);
  if(r.length!==s.length||!r.every(a=>s.includes(a)))return!1;
  for(const a of r)if(!Cu(t[a],e[a],n))return!1;
  return!0
},
v_=Ne({
  required_error:"This Password required",invalid_type_error:"This password is not valid"
}).regex(/^[A-Za-z0-9!@#$%^&*()_+=-]{12}$/,{
  message:"This Password is not valid"
}),
x_=Ne({
  required_error:"This Password required",invalid_type_error:"This password not valid"
}).min(8,"Password is too short").regex(/^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+=-])[A-Za-z0-9!@#$%^&*()_+=-]{8,}$|^[A-Za-z0-9!@#$%^&*()_+=-]{12,}$/,"Please enter the correct password pattern"),
S_=(t,e)=>{
  const n={
    length:!1,
    uppercase:!1,
    number:!1,
    specialCharacter:!1,
    matches:!1
  };
  return t&&t.trim()!==""&&(n.length=t.length>=8,n.uppercase=/[A-Z]/.test(t),n.number=/[0-9]/.test(t),n.specialCharacter=/[!@#$%^&*()_+=-]/.test(t),n.matches=t===e),
  n
};
function Ru(t){
  return new TextEncoder().encode(t)
}
async function Lm(t,e){
  const n=crypto.subtle,
  r=await n.importKey("raw",Ru(e),{
    name:"HMAC",hash:"SHA-256"
  },!1,["sign"]),
  s=await n.sign("HMAC",r,Ru(t));
  return btoa(String.fromCharCode(...new Uint8Array(s)))
}
async function A_(t){
  const e=t.subscriptionExpireDate.toString(),
  n=t.userSig,
  r=t.clientKeyID+t.secretKeyID;
  return await Lm(e,r)===n
}
const $m="BIDDER_OUT_OF_RANGE",
Fm="BIDDER_OWNS_PROJECT",
Um="BID_AMOUNT_INVALID",
Bm="BID_DESCRIPTION_CONTAINS_EMAIL",
qm="BID_DESCRIPTION_INVALID_LENGTH",
Hm="BID_FIELDS_MISSING",
zm="BID_LIMIT_EXCEEDED",
Wm="BID_MILESTONE_INVALID",
Km="BID_PERIOD_INVALID",
Gm="EMAIL_VERIFICATION_REQUIRED",
Zm="INVALID_PROJECT",
Vm="MUST_RESPOND_TO_EXISTING_PROJECT_AWARD",
Jm="PROJECT_DELETED",
Ym="PROJECT_NOT_ACTIVE",
Xm="RESTRICTED_FROM_BIDDING_PREMIUM",
Qm="RESTRICTED_FROM_BIDDING_PREMIUM_VERIFIED",
ey="RESTRICTED_FROM_BIDDING",
ty="SKILL_REQUIREMENTS_NOT_MET",
ny="BAD_JSON",
ry="PERMISSION_DENIED",
sy="BIDDER_NOT_INVITED",
ay="BIDDER_NOT_QUALIFIED",
oy="NDA_NOT_SIGNED",
iy="NEGATIVE_BALANCE",
cy="UNLISTED_NOT_PREFERRED",
ly="DUPLICATE_BID",
uy="PROJECT_MAX_HIGHLIGHTS",
dy="BID_ALREADY_HIGHLIGHTED",
py="USER_NOT_IN_PFP",
gp=t=>({
  [$m]:"To be able to bid for local jobs, you will need to be within 150km of the job location.",[Fm]:"You cannot place a bid on your own project.",[Um]:"You must bid more than the minimum project bid amount and the minimum bid amount.",[Bm]:"You are not allowed to post contacts. All email addresses were stripped from bid details.",[qm]:"The length of your bid description is invalid.",[Hm]:"Unable to create your bid. Required fields: project_id, bidder_id, amount, period, milestone_percentage.",[zm]:"You have used all of your bids.",[Wm]:"Please fill in the milestone percentage (20 - 100) required to start the project.",[Km]:"Invalid format of period.",[Gm]:"Verify your email.",[Zm]:"Specified project not found.",[Vm]:"Please reply to your awarded projects.",[Jm]:"The specified project has been deleted.",[Ym]:"The specified project is frozen or closed, you cannot place bids.",[Xm]:"You must have more reviews, be Verified by Freelancer or be on a Plus, Professional or Premier membership to bid on this project.",[Qm]:"You must be Verified by Freelancer to bid on this project.",[ey]:"You are currently restricted from making any more bids. To remove this restriction, either take an exam or verify your payment method.",[ty]:"Please edit your skills to bid on this project.",[ny]:"Unable to decode required JSON for this method.",[ry]:"You must be the bid owner to place a bid.",[sy]:"You must have been invited by the project owner to be able to place bids on this project.",[ay]:"You must pass the specified exam to bid on this project.",[oy]:"You must sign the NDA before you can bid on this project.",[iy]:"Insufficient funds to highlight your bid.",[cy]:"You must be a Preferred Freelancer to be able to place bids on this project.",[ly]:"You have already bid on that project.",[uy]:"Maximum number of highlighted bids has already been reached for this project.",[dy]:"This bid has already been highlighted.",[py]:"You are not in the Preferred Freelancer Program."
})[t]||t;
class Hn extends Error{
  errorCode;
  errorDescription;
  constructor({
    errorCode:e,errorDescription:n
  }){
    super(n),
    this.name="APIError",
    this.errorCode=e,
    this.errorDescription=n,
    Object.setPrototypeOf(this,Hn.prototype)
  }
}
async function E_(t,e,n,r){
  const s=e.key===Xo;
  try{
    const a=await be.get(n,{
      headers:{
        "freelancer-oauth-v1":e.key,"Content-Type":"application/json, text/plain, */*"
      },withCredentials:s
    });
    if(n===Nm){
      if(!r?.username_account&&r?.freelancer_details?.id&&Number(r?.freelancer_details?.id)!==Number(a.data.result.id))throw new Hn({
        errorCode:409,errorDescription:"The current freelancer profile does not match the new profile. To switch freelancer profile, please sign out and log in with the new Freelancer profile."
      });
      if(!(r?.username_account&&r?.username_api?.trim()!==""||a.data.result.registration_completed&&a.data.result.status.profile_complete&&(a.data.result.membership_package.id!==1||a.data.result.status.payment_verified||a.data.result.reputation.entire_history.all!==0)))throw new Hn({
        errorCode:409,errorDescription:"Your freelancer profile is incomplete or currently lacks sufficient reputation. To address this, please either collaborate in at least one project or upgrade your freelancer membership or verify your payment method."
      });
      const o={
        ...r,
        username_api:a.data.result.username,
        freelancer_details:a.data.result
      };
      await chrome.storage.local.set({
        user:JSON.stringify(o)
      })
    }
    if(e.status!==200||e.errMsg!==""||e.key!==t?.key){
      const o={
        ...e,
        status:200,
        errMsg:""
      };
      await chrome.storage.local.set({
        freelancerAPI:JSON.stringify(o)
      })
    }
    return a.data
  }
  catch(a){
    let o,
    i;
    a instanceof Ot?(o=a.response?.status||500,i=a.response?.data?.message?.trim()||a.response?.statusText||a.message?.trim()||"Unknown Error."):a instanceof Hn?(o=a.errorCode,i=a.errorDescription):(o=500,i="Network connection issue.");
    let c=i;
    if(c=o===429?s?"The Freelancer API key has reached its maximum rate limit. Please wait a few hours.":"The Freelancer API key has reached its maximum rate limit. Please wait a few hours or generate a new key.":o===401?s?"Access to the Freelancer platform is not allowed. Please login into your freelancer account before your try again or refer to the guide to generate your personal key.":"Freelancer API key is not valid. Please revalidate API key again.":o===403?s?"Freelancer access without API key is limited. Please make sure you are logged in to your freelancer account before trying again or refer to the guide to generate your personal key.":"Freelancer API key is limited. please generate new key":o>499?"Network connection issue.":c===""?"API Key is not valid.":c,e.key===t?.key&&o>299&&o<500){
      const l={
        ...t,
        status:o,
        errMsg:c
      };
      await chrome.storage.local.set({
        freelancerAPI:JSON.stringify(l)
      })
    }
    throw new Hn({
      errorCode:o,errorDescription:c
    })
  }
}
async function O_(t,e,n,r,s){
  const a=t.key===Xo;
  try{
    return(await be.post(e,n,{
      headers:{
        "freelancer-oauth-v1":t.key,"Content-Type":r||"application/json",...s||{
          
        }
      },withCredentials:a
    })).data
  }
  catch(o){
    let i,
    c;
    o instanceof Ot?(i=o.response?.status||500,c=o.response?.data?.message?.trim()||o.response?.statusText||o.message?.trim()||"Unknown Error."):(i=500,c="Network Connection Error.");
    let l=c;
    throw i===429?l=a?"The Freelancer API key has reached its maximum rate limit. Please wait a few hours.":"The Freelancer API key has reached its maximum rate limit. Please wait a few hours or generate a new key.":i===401?l=a?'You are unable to access this feature because your Freelancer Personal Token has not been created. To enable this functionality, please refer to the "Freelancer API Guide" for instructions.':"Freelancer API key is not valid. Please revalidate API key again.":(l=gp(l),l=l===""?"API Key is not valid.":l),
    {
      errorCode:i,
      errorDescription:l
    }
  }
}
const k_=(t,e,n,r)=>{
  const s=`${yp
  }${t
  }/messages_new/?compact=true&new_errors=true&new_pools=true`,
  a=new URLSearchParams;
  return a.append("message",e),
  a.append("source","chat_box"),
  n!=null&&a.append("client_message_id",n.toString()),
  r!=null&&a.append("quoted_message_id",r.toString()),
  a.append("source","chat_box"),
  {
    url:s,
    body:a.toString()
  }
},
T_=(t,e)=>{
  const n=new URLSearchParams;
  return n.append("compact","true"),
  n.append("user_details","true"),
  n.append("context_details","true"),
  t.length>0&&t.forEach(r=>{
    n.append("members[]",r.toString())
  }),
  `${yp
  }?${n.toString()
  }`
},
C_=(t,e)=>{
  const n=new URLSearchParams;
  return n.append("thread_details","true"),
  n.append("user_details","true"),
  n.append("context_details","true"),
  n.append("message_context_details","true"),
  t.forEach(r=>{
    n.append("threads[]",r.toString())
  }),
  `${Dm
  }?${n.toString()
  }&compact=true&new_errors=true&new_pools=true`
};
async function R_(t,e,n){
  const r=t.key===Xo;
  try{
    const s=cm.stringify(n);
    return(await be.put(e,s,{
      headers:{
        "freelancer-oauth-v1":t.key,"Content-Type":"application/x-www-form-urlencoded"
      },withCredentials:r
    })).data
  }
  catch(s){
    let a,
    o;
    s instanceof Ot?(a=s.response?.status||500,o=s.response?.data?.message?.trim()||s.response?.statusText||s.message?.trim()||"Unknown Error."):(a=500,o="Network Connection Error.");
    let i=o;
    throw a===429?i=r?"The Freelancer API key has reached its maximum rate limit. Please wait a few hours.":"The Freelancer API key has reached its maximum rate limit. Please wait a few hours or generate a new key.":a===401?i=r?'You are unable to access this feature because your Freelancer Personal Token has not been created. To enable this functionality, please refer to the "Freelancer API Guide" for instructions.':"Freelancer API key is not valid. Please revalidate API key again.":(i=gp(i),i=i===""?"API Key is not valid.":i),
    {
      errorCode:a,
      errorDescription:i
    }
  }
}
const P_=async(t,e,n,r,s,a=!0)=>{
  t?.model!=="gemini-1.5-flash"&&t?.model!=="gemini-1.5-pro"&&t?.model!=="gemini-2.0-flash"&&t?.model!=="gemini-2.0-pro"||chrome.storage.local.get("aiModellocalStorage",function(o){
    if(o.aiModellocalStorage){
      const i=JSON.parse(o.aiModellocalStorage);i.model=t?.model==="gemini-1.5-flash"||t?.model==="gemini-2.0-flash"?"gemini-2.5-flash":"gemini-2.5-pro",chrome.storage.local.set({
        aiModellocalStorage:JSON.stringify(i)
      }),e?.model==="gemini-1.5-flash"||e?.model==="gemini-2.0-flash"?e.model="gemini-2.5-flash":e?.model!=="gemini-1.5-pro"&&e?.model!=="gemini-2.0-pro"||(e.model="gemini-2.5-pro")
    }
  }),
  e.provider==="Gemini"?(async function(o,i){
    try{
      return(await(await o.generateContent(i)).response).text()
    }
    catch(c){
      let l;if(c.status)l=c.status;else if(typeof c=="string"){
        const p=c.match(/\[(\d+)\]/);l=p?parseInt(p[1],10):505
      }
      else l=500;const d=(function(p){
        switch(p){
          case 400:return{
            cause:"Gemini API key not valid or free tier is not available in your country. Please check your API key and if needed, enable billing on your project in Google AI Studio.",solution:"If API Key is valid and still have this error, to use the Gemini API, you will need to setup a paid plan using Google AI Studio."
          };case 403:return{
            cause:"Your Gemini API key doesn’t have the required permissions. You might be using the wrong API key or trying to use a tuned model without proper authentication.",solution:"Check that your API key is set and has the right access. Make sure to go through proper authentication to use tuned models."
          };case 404:return{
            cause:"The requested Gemini API resource wasn’t found. An image, audio, or video file referenced in your request was not found.",solution:"Check if all parameters in your request are valid for your API version."
          };case 429:return{
            cause:"Your Gemini API exceeded the rate limit. You are sending too many requests per minute with the free tier.",solution:"Ensure you're within the model's rate limit. Request a quota increase if needed."
          };case 500:return{
            cause:"Gemini API network disconnected or an unexpected error occurred.",solution:"Try your request again."
          };case 503:return{
            cause:"Gemini model is overloaded or may be temporarily down.",solution:"You may temporarily switch to another model (e.g., from Gemini Pro to Gemini Flash) and see if it works. Or wait a bit and retry your request. If the issue persists after retrying, please report it using the Send feedback button in Google AI Studio."
          };case 504:return{
            cause:"Gemini model is unable to finish processing within the deadline. Your prompt (or context) is too large to be processed in time.",solution:"Set a larger 'timeout' in your client request to avoid this error."
          };default:return{
            cause:"Gemini API unexpected error occurred.",solution:"Check the request details and try again. Consider contacting support if the issue persists."
          }
        }
      })(l);throw{
        errorCode:l,errorDescription:d.cause+" "+d.solution
      }
    }
  })(new _f(e.key).getGenerativeModel({
    model:e.model,systemInstruction:"You are a freelancer. Respond only the requested information. Do not include any extra text, explanations, or commentary outside the required response."
  }),r).then(async o=>{
    if(a&&(e?.status!==200||e.errMsg!==""||e.key!==t?.key||e.provider!==t?.provider||e.model!==t?.model)){
      const i={
        ...e,status:200,errMsg:""
      },c=n?.map(l=>l.id===e?.id?i:l);await chrome.storage.local.set({
        aiModellocalStorage:JSON.stringify(i)
      }),await chrome.storage.local.set({
        AIModelListStorage:JSON.stringify(c)
      })
    }
    return{
      valid:!0,data:o
    }
  }).catch(async o=>{
    if(a&&t&&t.provider===e.provider&&t.model===e.model&&t.key===e.key){
      const i=o?.error?.errorCode||o?.errorCode;if(i>299&&i<500){
        let c=o?.error?.errorDescription||o?.errorDescription;c===""&&i==403?c="Not Allowed to use the API.":c===""&&(c="API Key is not valid.");const l={
          ...t,status:i,errMsg:c
        },d=n?.map(p=>p.id===t?.id?l:p);await chrome.storage.local.set({
          aiModellocalStorage:JSON.stringify(l)
        }),await chrome.storage.local.set({
          AIModelListStorage:JSON.stringify(d)
        })
      }
    }
    return{
      valid:!1,error:o
    }
  }).then(o=>{
    s(o)
  }):e.provider==="ChatGPT"?(async function(o,i,c){
    const l=new X({
      apiKey:i
    });try{
      return(await l.chat.completions.create({
        model:o,messages:[{
          role:"system",content:"You are a freelancer. Respond only the requested information. Do not include any extra text, explanations, or commentary outside the required response."
        },{
          role:"user",content:c
        }]
      })).choices[0]?.message?.content||""
    }
    catch(d){
      let p;if(d.status)p=d.status;else if(typeof d=="string"){
        const f=d.match(/(\d{3})\s+(.*)/);p=f?parseInt(f[1],10):505
      }
      else p=500;const u=(function(f){
        switch(f){
          case 400:return{
            cause:"The request was malformed or contained invalid parameters.",solution:"Check your request and ensure that all parameters are correctly formatted and valid."
          };case 401:return{
            cause:"Your ChatGPT API key is invalid.",solution:"Ensure that you are using a valid API key and that it is included in your request headers."
          };case 403:return{
            cause:"You do not have access to this model.",solution:"Check your API key permissions and ensure it is authorized to access the requested resource."
          };case 404:return{
            cause:"The requested model does not exist in your ChatGPT profile or you do not have access to it.",solution:"Double-check the API key you are trying to access to ensure it is correct."
          };case 409:return{
            cause:"Your request conflicts with another request or existing resource.",solution:"Review the request parameters for conflicts and ensure that you are not attempting to perform an action that results in a conflict."
          };case 429:return{
            cause:"Your ChatGPT API exceeded rate limit.",solution:"Reduce the frequency of your requests. Check your usage and consider upgrading your plan if necessary."
          };case 500:return{
            cause:"ChatGPT API network error or internal server error.",solution:"Try your request again."
          };case 502:case 503:case 504:return{
            cause:"The ChatGPT API server is currently unable to handle the request.",solution:"Try your request again later. If the issue continues, it may be a temporary outage at OpenAI."
          };default:return{
            cause:"ChatGPT API unexpected error occurred.",solution:"Check the request details and try again. Consider contacting OpenAI support for assistance."
          }
        }
      })(p);throw{
        errorCode:p,errorDescription:u.cause+" "+u.solution
      }
    }
  })(e.model,e.key,r).then(async o=>{
    if(a&&(e?.status!==200||e.errMsg!==""||e.key!==t?.key||e.provider!==t?.provider||e.model!==t?.model)){
      const i={
        ...e,status:200,errMsg:""
      },c=n?.map(l=>l.id===e?.id?i:l);await chrome.storage.local.set({
        aiModellocalStorage:JSON.stringify(i)
      }),await chrome.storage.local.set({
        AIModelListStorage:JSON.stringify(c)
      })
    }
    return{
      valid:!0,data:o
    }
  }).catch(async o=>{
    if(a&&t&&t.provider===e.provider&&t.model===e.model&&t.key===e.key){
      const i=o?.error?.errorCode||o?.errorCode;if(i>299&&i<500){
        let c=o?.error?.errorDescription||o?.errorDescription;c===""&&i==403?c="Not Allowed to use the API.":c===""&&(c="API Key is not valid.");const l={
          ...t,status:i,errMsg:c
        },d=n?.map(p=>p.id===t?.id?l:p);await chrome.storage.local.set({
          aiModellocalStorage:JSON.stringify(l)
        }),await chrome.storage.local.set({
          AIModelListStorage:JSON.stringify(d)
        })
      }
    }
    return{
      valid:!1,error:o
    }
  }).then(o=>s(o)):e.provider==="groq"&&(async function(o,i,c){
    const l=new X({
      apiKey:i,baseURL:"https://api.groq.com/openai/v1",dangerouslyAllowBrowser:!0
    });try{
      const d=await l.chat.completions.create({
        messages:[{
          role:"system",content:"You are a freelancer. Respond only the requested information. Do not include any extra text, explanations, or commentary outside the required response."
        },{
          role:"user",content:c
        }],model:o,max_tokens:300,temperature:.7
      }),p=d.choices[0]?.message?.content?.trim();if(!p)throw new Error("No content in response");return p
    }
    catch(d){
      let p=d?.status||d?.response?.status||500,u=d?.error?.message||d?.message||"";const f=(function(y){
        switch(y){
          case 400:return{
            cause:"The request was malformed or contained invalid parameters.",solution:"Check your request and ensure that all parameters are correctly formatted and valid."
          };case 401:return{
            cause:"Your Groc API key is invalid.",solution:"Ensure that you are using a valid API key and that it is included in your request headers."
          };case 403:return{
            cause:"You do not have access to this model.",solution:"Check your API key permissions and ensure it is authorized to access the requested resource."
          };case 404:return{
            cause:"The requested model does not exist in your Groc profile or you do not have access to it.",solution:"Double-check the API key you are trying to access to ensure it is correct."
          };case 409:return{
            cause:"Your request conflicts with another request or existing resource.",solution:"Review the request parameters for conflicts and ensure that you are not attempting to perform an action that results in a conflict."
          };case 429:return{
            cause:"Your Groc API exceeded rate limit.",solution:"Reduce the frequency of your requests. Free tier: 30 req/min, 10k tokens/min. Wait or upgrade."
          };case 500:return{
            cause:"Groc API network error or internal server error.",solution:"Try your request again."
          };case 502:case 503:case 504:return{
            cause:"The Groc API server is currently unable to handle the request.",solution:"Try your request again later. If the issue continues, it may be a temporary outage at OpenAI."
          };default:return{
            cause:"Groc API unexpected error occurred.",solution:"Check the request details and try again. Consider contacting OpenAI support for assistance."
          }
        }
      })(p);throw{
        errorCode:p,errorDescription:(u||f.cause)+" "+f.solution
      }
    }
  })(e.model,e.key,r).then(async o=>{
    if(a&&(e?.status!==200||e.errMsg!==""||e.key!==t?.key||e.provider!==t?.provider||e.model!==t?.model)){
      const i={
        ...e,status:200,errMsg:""
      },c=n?.map(l=>l.id===e?.id?i:l);await chrome.storage.local.set({
        aiModellocalStorage:JSON.stringify(i)
      }),await chrome.storage.local.set({
        AIModelListStorage:JSON.stringify(c)
      })
    }
    return{
      valid:!0,data:o
    }
  }).catch(async o=>{
    if(a&&t&&t.provider===e.provider&&t.model===e.model&&t.key===e.key){
      const i=o?.error?.errorCode||o?.errorCode;if(i>299&&i<500){
        let c=o?.error?.errorDescription||o?.errorDescription;c===""&&i==403?c="Not Allowed to use the API.":c===""&&(c="API Key is not valid.");const l={
          ...t,status:i,errMsg:c
        },d=n?.map(p=>p.id===t?.id?l:p);await chrome.storage.local.set({
          aiModellocalStorage:JSON.stringify(l)
        }),await chrome.storage.local.set({
          AIModelListStorage:JSON.stringify(d)
        })
      }
    }
    return{
      valid:!1,error:o
    }
  }).then(o=>s(o))
},
I_=(t,e)=>t.replace(/{{\s*([\w]+)\s*}}/g,(n,r)=>e[r]??""),
N_=(t,e,n,r)=>t+e+n+`.

 """Project Title: `+r.title+`.""" 

 """Project Description: `+r.description+'"""',
j_=(t,e)=>{
  if(!e||e.length===0||!t||t.length===0)return null;
  const n=new Set(t.map(a=>a.id));
  let r=null,
  s=-1;
  for(const a of e){
    if(!a.skill_ids||!Array.isArray(a.skill_ids))continue;
    const o=a.skill_ids.filter(i=>n.has(i)).length;
    o>s&&(s=o,r=a)
  }
  return r||null
};
async function ln(t){
  const e=new TextEncoder().encode(t),
  n=await crypto.subtle.digest("SHA-256",e);
  return Array.from(new Uint8Array(n)).map(r=>r.toString(16).padStart(2,"0")).join("")
}
async function D_(t,e,n){
  try{
    const r=await ln(t+e),
    s=await be.get(n+e,{
      headers:{
        "x-origin":"chrome-extension://freelancer-ai-assistance","x-extension-id":r
      },withCredentials:!1
    }),
    a=s.headers;
    let o;
    return a&&(o=a["x-customer-token"]),
    {
      data:s.data,
      headers:{
        token:o
      },
      status:s.status
    }
  }
  catch(r){
    let s,
    a,
    o;
    if(r instanceof Ot){
      s=r.response?.status||500,
      a=r.response?.data?.message||r.message;
      const i=r.response?.headers;
      o=i&&i["x-customer-token"]?{
        token:i["x-customer-token"]
      }
      :i
    }
    else s=500,
    a="",
    o={
      token:""
    };
    throw s>499&&(a="Connecting to server is experiencing technical difficulties, please try again or contact support."),
    {
      errorCode:s,
      errorDescription:a,
      headers:o
    }
  }
}
async function M_(t,e,n){
  try{
    const r=await ln(t+e.username),
    s=await be.post(n,{
      username:e.username,email:e.email,exEmail:e.exEmail
    },{
      headers:{
        "x-token":e.token,"x-origin":"chrome-extension://freelancer-ai-assistance","x-extension-id":r
      },withCredentials:!1
    }),
    a=s.headers;
    let o;
    return a&&(o=a["x-customer-token"]),
    {
      data:s.data,
      headers:{
        token:o
      },
      status:s.status
    }
  }
  catch(r){
    let s,
    a,
    o;
    if(r instanceof Ot){
      s=r.response?.status||500,
      a=r.response?.data?.message||r.message;
      const i=r.response?.headers;
      o=i&&i["x-customer-token"]?{
        token:i["x-customer-token"]
      }
      :i
    }
    else s=500,
    a="",
    o={
      token:""
    };
    throw s>499&&(a="Connecting to server is experiencing technical difficulties, please try again or contact support."),
    {
      errorCode:s,
      errorDescription:a,
      headers:o
    }
  }
}
async function L_(t,e,n){
  try{
    const r=await ln(t+e.username),
    s=await be.post(n,{
      username:e.username,email:e.email,password:e.password,temp_password:e.tempPassword
    },{
      headers:{
        "x-token":e.token,"x-origin":"chrome-extension://freelancer-ai-assistance","x-extension-id":r
      },withCredentials:!1
    }),
    a=s.headers;
    let o,
    i,
    c;
    return a&&(o=a["x-customer-token"],i=a["x-consumer-key"],c=a["x-consumer-secret"]),
    {
      data:s.data,
      headers:{
        token:o,
        consumerKey:i,
        consumerSecret:c
      },
      status:s.status
    }
  }
  catch(r){
    let s,
    a,
    o;
    if(r instanceof Ot){
      s=r.response?.status||500,
      a=r.response?.data?.message||r.message;
      const i=r.response?.headers;
      o=i&&i["x-customer-token"]?{
        token:i["x-customer-token"]
      }
      :i
    }
    else s=500,
    a="",
    o={
      token:""
    };
    throw s>499&&(a="Connecting to server is experiencing technical difficulties, please try again or contact support."),
    {
      errorCode:s,
      errorDescription:a,
      headers:o
    }
  }
}
async function $_(t,e,n){
  try{
    const r=await ln(t+e.username),
    s=await be.post(n,{
      username:e.username,email:e.email,password:e.password
    },{
      headers:{
        "x-token":e.token,"x-origin":"chrome-extension://freelancer-ai-assistance","x-extension-id":r
      },withCredentials:!1
    }),
    a=s.headers;
    let o,
    i,
    c;
    return a&&(o=a["x-customer-token"],i=a["x-consumer-key"],c=a["x-consumer-secret"]),
    {
      data:s.data,
      headers:{
        token:o,
        consumerKey:i,
        consumerSecret:c
      },
      status:s.status
    }
  }
  catch(r){
    let s,
    a,
    o;
    if(r instanceof Ot){
      s=r.response?.status||500,
      a=r.response?.data?.message||r.message;
      const i=r.response?.headers;
      o=i&&i["x-customer-token"]?{
        token:i["x-customer-token"]
      }
      :i
    }
    else s=500,
    a="",
    o={
      token:""
    };
    throw s>499&&(a="Connecting to server is experiencing technical difficulties, please try again or contact support."),
    {
      errorCode:s,
      errorDescription:a,
      headers:o
    }
  }
}
async function F_(t,e,n){
  try{
    const r=await ln(t+e.username),
    s=await be.post(n,{
      username:e.username,email:e.email
    },{
      headers:{
        "x-token":e.token,"x-origin":"chrome-extension://freelancer-ai-assistance","x-extension-id":r
      },withCredentials:!1
    }),
    a=s.headers;
    let o;
    return a&&(o=a["x-customer-token"]),
    {
      data:s.data,
      headers:{
        token:o
      },
      status:s.status
    }
  }
  catch(r){
    let s,
    a,
    o;
    if(r instanceof Ot){
      s=r.response?.status||500,
      a=r.response?.data?.message||r.message;
      const i=r.response?.headers;
      o=i&&i["x-customer-token"]?{
        token:i["x-customer-token"]
      }
      :i
    }
    else s=500,
    a="",
    o={
      token:""
    };
    throw s>499&&(a="Connecting to server is experiencing technical difficulties, please try again or contact support."),
    {
      errorCode:s,
      errorDescription:a,
      headers:o
    }
  }
}
const fy=async(t,e)=>{
  let n=await chrome.storage.session.get("nonce");
  if(n&&"nonce"in n){
    const r=JSON.parse(n.nonce);
    if(new Date().getTime()-r.timestamp<36e5)return r
  }
  if(await(async function(r,s){
    try{
      const a=await ln(r+s.username),o=await be.get(Mm,{
        headers:{
          "x-origin":"chrome-extension://freelancer-ai-assistance","x-extension-id":a,Authorization:`Basic ${btoa(`${s.ck
            }:${s.cs
            }`)
          }`
        },withCredentials:!1
      }),i={
        nonce:o.headers.nonce,timestamp:new Date().getTime()
      };return chrome.storage.session.set({
        nonce:JSON.stringify(i)
      }),{
        data:o.data,headers:o.headers,status:o.status
      }
    }
    catch(a){
      let o,i,c;throw a instanceof Ot?(o=a.response?.status||500,i=a.response?.data?.message||a.message,c=a.response?.headers):(o=500,i="",c={
        token:""
      }),o>499&&(i="Connecting to server is experiencing technical difficulties, please try again or contact support."),{
        errorCode:o,errorDescription:i,headers:c
      }
    }
  })(t,e),n=await chrome.storage.session.get("nonce"),n&&"nonce"in n){
    const r=JSON.parse(n.nonce);
    if(new Date().getTime()-r.timestamp<36e5)return r;
    throw new Error("getNonce: Invalid response from getCart")
  }
  throw new Error("getNonce: Invalid response from getCart")
};
async function U_(t,e,n){
  try{
    const r={
      username:n.username,
      token:n.token,
      ck:n.ck,
      cs:n.cs
    },
    s=Object.fromEntries(Object.entries(n).filter(([c])=>!["username","token","ck","cs"].includes(c))),
    a=await fy(t,r),
    o=await ln(t+n.username),
    i=await be.post(e,s,{
      headers:{
        "x-origin":"chrome-extension://freelancer-ai-assistance","x-extension-id":o,Authorization:`Basic ${btoa(`${n.ck.trim()
          }:${n.cs.trim()
          }`)
        }`,Nonce:a.nonce
      },withCredentials:!1
    });
    return{
      data:i.data,
      headers:i.headers,
      status:i.status
    }
  }
  catch(r){
    let s,
    a,
    o;
    throw r instanceof Ot?(s=r.response?.status||500,a=r.response?.data?.message||r.message,o=r.response?.headers):(s=500,a="",o={
      token:""
    }),
    s>499&&(a="Connecting to server is experiencing technical difficulties, please try again or contact support."),
    {
      errorCode:s,
      errorDescription:a,
      headers:o
    }
  }
}
async function B_(t,e,n){
  try{
    const r=await ln(t+n.username),
    s=await be.get(e,{
      headers:{
        "x-token":n.token||"","x-origin":"chrome-extension://freelancer-ai-assistance","x-extension-id":r,Authorization:`Basic ${btoa(`${n.ck.trim()
          }:${n.cs.trim()
          }`)
        }`,"x-user":n.username
      },withCredentials:!1
    });
    return{
      data:s.data,
      headers:s.headers,
      status:s.status
    }
  }
  catch(r){
    let s,
    a,
    o;
    throw r instanceof Ot?(s=r.response?.status||500,a=r.response?.data?.message||r.message,o=r.response?.headers):(s=500,a="",o={
      token:""
    }),
    s===401&&(a="Login credential inconsistency detected, possibly due to multiple device/browser access. Please log out and back in on all devices to resolve. To sign out, click on ‘Sign Out’ button."),
    s>499&&(a="Connecting to server is experiencing technical difficulties, please try again or contact support."),
    {
      errorCode:s,
      errorDescription:a,
      headers:o
    }
  }
}
function q_(t,e,n=!1){
  const r={
    type:"basic",
    iconUrl:e,
    title:`${t.title||"No Title"
    }`,
    message:t?.preview_description?.substring(0,100)+(t?.preview_description?.length>100?"...":"")+" ("+t?.budget?.minimum?.toString()+" - "+t.budget?.maximum?.toString()+" "+t.currency?.code+")"+(t?.type==="hourly"?"Per Hour":"")||"No description available...",
    priority:1,
    requireInteraction:n
  },
  s=Gs+"/projects/"+t.seo_url+"/details";
  chrome.notifications.create("blerpifyURL:"+s,r,a=>{
    chrome.runtime.lastError
  })
}
function H_(t,e,n,r,s=!1){
  const a={
    type:"basic",
    iconUrl:r,
    title:`${t||"No Title"
    }`,
    message:e||"No description available...",
    priority:1,
    requireInteraction:s
  };
  chrome.notifications.create(n,a,o=>{
    chrome.runtime.lastError
  })
}
function z_(t,e,n){
  chrome.alarms.get(t,r=>{
    r||chrome.alarms.create(t,{
      periodInMinutes:n
    })
  })
}
const W_=()=>{
  chrome.tabs.query({
    
  },t=>{
    t.forEach(e=>{
      e&&e.id&&e.url&&e.url.includes(Gs)&&chrome.tabs.reload(e.id)
    })
  })
},
K_=(t,e=.8)=>{
  let n=!1;
  chrome.tabs.query({
    
  },r=>{
    r.forEach(s=>{
      s&&s.id&&s.url&&s.url.includes(Gs)&&chrome.tabs.sendMessage(s.id,{
        action:"checkInteraction"
      },a=>{
        a&&a.interacted&&s&&s.id&&!n&&(chrome.tabs.sendMessage(s.id,{
          action:"playSound",audioUrl:t,volume:e
        }),n=!0)
      })
    })
  })
},
G_=(t,e,n=null)=>{
  chrome.tabs.create({
    url:t,active:e
  },r=>{
    chrome.runtime.lastError||r&&r.id&&n&&chrome.tabs.onUpdated.addListener(function s(a,o){
      a===r.id&&o.status==="complete"&&(chrome.tabs.sendMessage(r.id,{
        action:"newTabData",data:n
      }),chrome.tabs.onUpdated.removeListener(s))
    })
  })
},
Z_=t=>{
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
  `${Zs
  }/${t.toString()
  }/?${e.toString()
  }`
},
V_=t=>{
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
  t.ids.length&&t.ids.forEach(n=>{
    n&&e.append("projects[]",n?.toString())
  }),
  `${Zs
  }?${e.toString()
  }`
},
J_=t=>{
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
  t.length&&t.forEach(n=>{
    e.append("projects[]",n.toString())
  }),
  `${Zs
  }?${e.toString()
  }`
},
Y_=t=>{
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
  t.length&&t.forEach(n=>{
    e.append("contests[]",n.toString())
  }),
  `${Zs
  }?${e.toString()
  }`
},
X_=(t,e)=>{
  const n=new URLSearchParams;
  return n.append("compact","true"),
  n.append("reputation","true"),
  n.append("buyer_project_fee","true"),
  n.append("award_status_possibilities","true"),
  n.append("user_details","true"),
  n.append("user_avatar","true"),
  n.append("user_country_details","true"),
  n.append("user_profile_description","true"),
  n.append("user_display_info","true"),
  n.append("user_qualification_details","true"),
  n.append("user_membership_details","true"),
  n.append("user_financial_details","true"),
  n.append("user_balance_details","true"),
  n.append("user_portfolio_details","true"),
  n.append("limited_account","true"),
  n.append("user_location_details","true"),
  n.append("user_preferred_details","true"),
  n.append("sanction_details","true"),
  n.append("corporate_users","true"),
  n.append("user_badge_details","true"),
  n.append("user_responsiveness","true"),
  n.append("user_status","true"),
  n.append("user_reputation","true"),
  n.append("user_reputation_extra","true"),
  n.append("user_recommendations","true"),
  t.length&&t.forEach(r=>{
    n.append("projects[]",r.toString())
  }),
  n.append("bidders[]",e.freelancer_details.id.toString()),
  `${jm
  }?${n.toString()
  }`
},
pt=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),
hy=t=>{
  const e=t.title.toLowerCase(),
  n=t.description.toLowerCase(),
  r=rf.filter(s=>{
    const a=(s=s.trim()).includes(" ")?new RegExp(pt(s.toLowerCase()),"i"):new RegExp(`\\b${pt(s.toLowerCase())
    }\\b`,"i");return a.test(e)||a.test(n)
  });
  return r.length>0?{
    result:!0,
    reason:`This project involves legally restricted or illicit content that is in violation of legal and ethical guidelines. Phrases [${r.join(", ")
    }] found in project`
  }
  :{
    result:!1,
    reason:""
  }
},
Q_=(t,e,n,r)=>{
  const s=!e.query||(()=>{
    const m=e.query.trim().split(/\s+/).filter(Boolean),_=t.title.toLowerCase(),g=t.description.toLowerCase();return m.every(w=>{
      const A=new RegExp(`\\b${pt(w.toLowerCase())
      }\\b`,"i");return A.test(_)||A.test(g)
    })
  })();
  if(e.query?.trim()!==""&&!s)return{
    meets:!1,
    reason:`All keywords filter "${e.query
    }" not found in title or description`
  };
  if(!(e.project_types.length===0||e.project_types.includes(t.type)))return{
    meets:!1,
    reason:`Project type "${t.type
    }" not in allowed types [${e.project_types.join(", ")
    }]`
  };
  const a=ea.filter(m=>m!=="pf_only"),
  o=e.project_upgrades.filter(m=>m!=="pf_only");
  if(!(o.length===0||o.length===a.length||o.some(m=>t.upgrades[m])))return{
    meets:!1,
    reason:`Project upgrades [${o.join(", ")
    }] not met`
  };
  if(!(!n.preferred_freelancer&&!t.upgrades.pf_only||n.preferred_freelancer&&t.upgrades.pf_only&&e.project_upgrades.length===ea.length||n.preferred_freelancer&&t.upgrades.pf_only&&e.project_upgrades.includes("pf_only")||n.preferred_freelancer&&t.upgrades.pf_only&&e.project_upgrades.length===0||n.preferred_freelancer&&!t.upgrades.pf_only&&e.project_upgrades.length===ea.length||n.preferred_freelancer&&!t.upgrades.pf_only&&!e.project_upgrades.includes("pf_only")))return{
    meets:!1,
    reason:`You ${n.preferred_freelancer?"are":"are not"
    } in preferred freelancer program, project ${t.upgrades.pf_only?"requires":"does not require"
    } pf_only`
  };
  const i=t.currency?.exchange_rate||1,
  c=t.budget?.minimum?t.budget.minimum*i:0,
  l=t.budget?.maximum?t.budget.maximum*i:1e19;
  let d=!0;
  if(t.type==="fixed"?d=(e.min_price===null||c>=e.min_price)&&(e.max_price===null||l<=e.max_price):t.type==="hourly"&&(d=(e.min_hourly_rate===null||c>=e.min_hourly_rate)&&(e.max_hourly_rate===null||l<=e.max_hourly_rate)),!d)return{
    meets:!1,
    reason:`${t.type==="fixed"?`Budget ${c
      }-${l
      }`:`Hourly rate ${c
      }-${l
      }`
    } not in range [${t.type==="fixed"?`${e.min_price||0
      }-${e.max_price||"any"
      }`:`${e.min_hourly_rate||0
      }-${e.max_hourly_rate||"any"
      }`
    }]`
  };
  if(!(e.jobs.length===0&&t.jobs.some(m=>n.jobs.some(_=>_.id===m.id))||t.jobs.some(m=>e.jobs.includes(m.id))))return{
    meets:!1,
    reason:`Project required skills don't match, required: [${t.jobs.map(m=>m.name).join(", ")
    }]`
  };
  if(!(!n?.search_languages&&e.languages.length===0||n?.search_languages?.includes(t.language)&&e.languages.length===0||e.languages.includes(t.language)))return{
    meets:!1,
    reason:`Project language "${t.language
    }" not in allowed languages [${e.languages?.length?e.languages.join(", "):n?.search_languages?.length?n?.search_languages.join(", "):n.primary_language
    }]`
  };
  if(t.owner_id===n.id)return{
    meets:!1,
    reason:`Project is owned by the user (owner_id: ${t.owner_id
    })`
  };
  if(!(!t.deleted&&t.status==="active"&&t.frontend_project_status==="open"))return{
    meets:!1,
    reason:`Project is not active (deleted: ${t.deleted
    }, status: ${t.status
    }, frontend_status: ${t.frontend_project_status
    })`
  };
  if(!(!t.upgrades.premium||t.upgrades.premium&&n.status.freelancer_verified_user))return{
    meets:!1,
    reason:"Premium project requires verified user, but user is not verified"
  };
  if(!(!t.local||t.local&&e.bidOnLocalJobs!==void 0&&e.bidOnLocalJobs))return{
    meets:!1,
    reason:"Project is a local job, which is not allowed"
  };
  if(t.upgrades.qualified)return{
    meets:!1,
    reason:"Project requires qualifications, which is not allowed"
  };
  if(!(e.currencies.length===0||e.currencies.includes(t.currency.id)))return{
    meets:!1,
    reason:`Project currency "${t.currency.code
    }" not in allowed currencies`
  };
  if(!(e.maxBids===null||t.bid_stats.bid_count<=e.maxBids))return{
    meets:!1,
    reason:`Bid count ${t.bid_stats.bid_count
    } exceeds max allowed bids ${e.maxBids
    }`
  };
  if(!(!t.hireme||t.hireme&&e.bidOnHireMe!==void 0&&e.bidOnHireMe))return{
    meets:!1,
    reason:`project ${t.hireme?"is":"is not"
    } hire-me, condition requires ${e.bidOnHireMe?"hire-me":"non-hire-me"
    }`
  };
  if(!(e.bidOnOldProjectsMins===null||e.bidOnOldProjectsMins&&Date.now()/1e3-t.submitdate<=60*e.bidOnOldProjectsMins))return{
    meets:!1,
    reason:`Project age exceeds max allowed ${e.bidOnOldProjectsMins
    } minutes`
  };
  const p=(()=>{
    if(!e.include_query||e.include_query.length===0)return{
      result:!0,matchedKeywords:[]
    };const m=t.title.toLowerCase(),_=t.description.toLowerCase(),g=e.include_query.filter(w=>{
      const A=(w=w.trim()).includes(" ")?new RegExp(pt(w.toLowerCase()),"i"):new RegExp(`\\b${pt(w.toLowerCase())
      }\\b`,"i");return A.test(m)||A.test(_)
    });return{
      result:g.length===e.include_query.length,matchedKeywords:g
    }
  })();
  if(!p.result)return{
    meets:!1,
    reason:`Not all include phrases found; only matched: [${p.matchedKeywords.join(", ")
    }]`
  };
  const u=(()=>{
    if(!e.exclude_query||e.exclude_query.length===0)return{
      result:!0,failedKeywords:[]
    };const m=t.title.toLowerCase(),_=t.description.toLowerCase(),g=e.exclude_query.filter(w=>{
      const A=(w=w.trim()).includes(" ")?new RegExp(pt(w.toLowerCase()),"i"):new RegExp(`\\b${pt(w.toLowerCase())
      }\\b`,"i");return A.test(m)||A.test(_)
    });return{
      result:g.length!==e.exclude_query.length,matchedKeywords:g
    }
  })();
  if(!u.result)return{
    meets:!1,
    reason:`Exclude phrases [${u?.matchedKeywords?.join(", ")
    }] found in project`
  };
  if(!(()=>{
    if(!e.include_or_search_query||e.include_or_search_query.length===0)return{
      result:!0,matchedKeywords:[]
    };const m=t.title.toLowerCase(),_=t.description.toLowerCase(),g=e.include_or_search_query.filter(w=>{
      const A=(w=w.trim()).includes(" ")?new RegExp(pt(w.toLowerCase()),"i"):new RegExp(`\\b${pt(w.toLowerCase())
      }\\b`,"i");return A.test(m)||A.test(_)
    });return{
      result:e.include_or_search_query.some(w=>{
        const A=(w=w.trim()).includes(" ")?new RegExp(pt(w.toLowerCase()),"i"):new RegExp(`\\b${pt(w.toLowerCase())
        }\\b`,"i");return A.test(m)||A.test(_)
      }),matchedKeywords:g
    }
  })().result)return{
    meets:!1,
    reason:"None include filter(OR) phrases found"
  };
  const f=(()=>{
    if(!e.exclude_or_search_query||e.exclude_or_search_query.length===0)return{
      result:!0,failedKeywords:[]
    };const m=t.title.toLowerCase(),_=t.description.toLowerCase(),g=e.exclude_or_search_query.filter(w=>{
      const A=(w=w.trim()).includes(" ")?new RegExp(pt(w.toLowerCase()),"i"):new RegExp(`\\b${pt(w.toLowerCase())
      }\\b`,"i");return A.test(m)||A.test(_)
    });return{
      result:!g.length,failedKeywords:g
    }
  })();
  if(!f.result)return{
    meets:!1,
    reason:`Exclude filter(OR) phrases [${f.failedKeywords.join(", ")
    }] found in project`
  };
  const y=hy(t);
  return y.result?{
    meets:!1,
    reason:y.reason
  }
  :{
    meets:!0,
    reason:""
  }
},
eb=(t,e)=>{
  if(!(e.project_countries.length===0||e.project_countries.some(s=>t.owner_info.country.code.toLowerCase().includes(s.toLowerCase()))))return{
    meets:!1,
    reason:`Owner country "${t.owner_info.country.name
    }" not in allowed countries [${e.project_countries.join(", ")
    }]`
  };
  if(!(e.owner_status.exclude_owner_countries.length===0||!e.owner_status.exclude_owner_countries.some(s=>t.owner_info.country.code.toLowerCase().includes(s.toLowerCase()))))return{
    meets:!1,
    reason:`Owner country "${t.owner_info.country.name
    }" is in excluded countries [${e.owner_status.exclude_owner_countries.join(", ")
    }]`
  };
  if(!(e.owner_status.min_rating===null||t.owner_info.reputation.entire_history.overall>=e.owner_status.min_rating))return{
    meets:!1,
    reason:`Owner rating ${t.owner_info.reputation.entire_history.overall
    } is below minimum ${e.owner_status.min_rating
    }`
  };
  if(!(e.owner_status.min_completedProjects===null||t.owner_info.reputation.entire_history.complete>=e.owner_status.min_completedProjects))return{
    meets:!1,
    reason:`Owner completed projects ${t.owner_info.reputation.entire_history.complete
    } is below minimum ${e.owner_status.min_completedProjects
    }`
  };
  if(!(e.owner_status.payment_verified===null||e.owner_status.payment_verified&&t.owner_info.status.payment_verified))return{
    meets:!1,
    reason:"Owner payment verification required but not verified"
  };
  if(!(e.owner_status.identity_verified===null||e.owner_status.identity_verified&&t.owner_info.status.identity_verified))return{
    meets:!1,
    reason:"Owner identity verification required but not verified"
  };
  if(!(e.owner_status.deposit_made===null||e.owner_status.deposit_made&&t.owner_info.status.deposit_made))return{
    meets:!1,
    reason:"Owner deposit required but not made"
  };
  if(!(e.owner_status.email_verified===null||e.owner_status.email_verified&&t.owner_info.status.email_verified))return{
    meets:!1,
    reason:"Owner email verification required but not verified"
  };
  if(!(e.owner_status.phone_verified===null||e.owner_status.phone_verified&&t.owner_info.status.phone_verified))return{
    meets:!1,
    reason:"Owner phone verification required but not verified"
  };
  if(!(e.owner_status.profile_complete===null||e.owner_status.profile_complete&&t.owner_info.status.profile_complete))return{
    meets:!1,
    reason:"Owner profile completion required but not complete"
  };
  const n=yy(t),
  r=e.owner_status.hireProbability;
  return typeof r=="number"&&n.totalHireProbability<r?{
    meets:!1,
    reason:`Project feasibility ${n.totalHireProbability
    }% is below required ${r
    }%`
  }
  :{
    meets:!0,
    reason:""
  }
},
tb=t=>t.replace(/\[.*?\]/g,"").replace(/\{.*?\}/g,"").replace(/<.*?>/g,"").split(`
`).map(e=>e.replace(/ {2,}/g," ").trimEnd()).join(`
`).trim(),
nb=t=>Object.entries(t).some(([e,n])=>Array.isArray(n)?n.length>0:n!==null),
rb=t=>{
  const e=tf.find(n=>n.id===t);
  return e?e.link:void 0
},
sb=t=>{
  const e=new Date;
  e.setDate(e.getDate()-2);
  const n=t.autoBids.filter(i=>new Date(i.date)>=e),
  r=n.length,
  s=n.filter(i=>i.success).length,
  a=r-s,
  o={
    ...t,
    autoBids:n,
    totalAutoBids:r,
    totalSuccessAutoBids:s,
    totalFailedAutoBids:a
  };
  return chrome.storage.local.set({
    autoBidHistory:JSON.stringify(o)
  }),
  o
},
ab=t=>t.replace(/_/g," ").replace(/^\w/,e=>e.toUpperCase()),
my=t=>{
  if(!t)return null;
  let e;
  if(/^\d{4}-\d{2}-\d{2}$/.test(t))e=new Date(t);
  else if(/^\d{8}$/.test(t)){
    const n=Number(t.substring(0,4)),
    r=parseInt(t.substring(4,6),10)-1,
    s=parseInt(t.substring(6,8),10);
    e=new Date(n,r,s)
  }
  else e=(/^(?:\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4})$/.test(t)||/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[Zz]?$/.test(t),new Date(t));
  return isNaN(e.getTime())?null:e
};
function ob(t,e=!0){
  const n=new Date(t);
  if(isNaN(n.getTime()))return"Invalid Date";
  const r={
    year:"numeric",
    month:"long",
    day:"numeric"
  };
  return e&&(r.hour="2-digit",r.minute="2-digit",r.second="2-digit",r.timeZoneName="short"),
  n.toLocaleString("en-US",r)
}
const ib=t=>{
  if(!t)return null;
  const e=new Date,
  n=my(t),
  r=n?Math.ceil((n.getTime()-e.getTime())/864e5):null;
  return n&&r!==null?r>=3?{
    status:"success",
    days:Math.abs(r),
    msg:Math.abs(r)+" Day's ahead!"
  }
  :r>0?{
    status:"warning",
    days:Math.abs(r),
    msg:"Only "+Math.abs(r)+" Day(s) remaining!"
  }
  :{
    status:"danger",
    days:r,
    msg:r===0?"Expired today":"Expired "+Math.abs(r)+" Day(s) ago"
  }
  :null
};
function cb(t){
  return t%1==0?t.toFixed(2):(Math.trunc(100*t)/100).toFixed(2)
}
const lb=t=>{
  switch(t){
    case"/":return"Dashboard";
    case"/autobidhistory":return"Auto Bids History";
    case"/profile":return"Profile";
    case"/setting":return"Bid Setting";
    case"/chatagent":return"Chat Agent";
    case"/aimodels":return"AI Models";
    case"/membership":return"Membership";
    case"/checkout":return"Checkout";
    case"/faq":return"FAQ";
    case"/terms":return"Terms & Conditions";
    case"/privacypolicy":return"Privacy Policy";
    case"/about":return"About";
    case"/freelancerapihelp":return"Freelancer API Guide";
    case"/geminiapihelp":return"Gemini API Guide";
    case"/chatgptapihelp":return"ChatGPT API Guide";
    case"/groqapihelp":return"groq API Guide";
    default:return"Not Found"
  }
},
ub=t=>{
  if(t.length<=16)return t;
  const e=t.slice(0,10),
  n=t.slice(-6);
  return e+"*".repeat(t.length-16)+n
};
function db(t){
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))return"Invalid email";
  const[e,n]=t.split("@");
  return e.length<4?t:`${e[0]
  }*****${e.slice(-3)
  }@${n
  }`
}
function yy(t){
  const e=t.owner_info.reputation?.entire_history||{
    
  },
  n=t.owner_info.reputation?.project_stats||{
    
  },
  r=t.owner_info.reputation?.job_history||{
    
  },
  s=t.owner_info.reputation?.last3months||{
    
  },
  a=e.complete??0,
  o=a+(e.incomplete??0),
  i=100*(o>0?a/o:0),
  c=e.overall??0,
  l=e.reviews??0,
  d=c/5*(l/(l+5))*100,
  p=t.owner_info.status?.payment_verified?1:0,
  u=t.owner_info.status?.deposit_made?.5:0,
  f=100*Math.max(p,u),
  y=s.complete??0,
  m=a>0?y/a:0,
  _=100*Math.min(1,m),
  g=(n.complete??0)+(n.work_in_progress??0)+(n.open??0),
  w=Math.min(20*g,100),
  A=(r.job_counts??[]).length,
  $=Math.min(20*A,100),
  k=t.owner_info.reputation?.earnings_score??0,
  C=Math.min(k/5*100,100),
  R=t.owner_info.registration_date??0,
  B=Date.now()/1e3,
  z=R>0?Math.max(0,(B-R)/86400):0,
  L=100*Math.min(1,Math.sqrt(z/1825)),
  S=i*.33+d*.19+f*.14+_*.09+w*.09+$*.05+C*.05+L*.06;
  return{
    completionScore:Number(i.toFixed(2)),
    ratingScore:Number(d.toFixed(2)),
    paymentVerificationScore:Number(f.toFixed(2)),
    recentActivityScore:Number(_.toFixed(2)),
    engagementScore:Number(w.toFixed(2)),
    diversityScore:Number($.toFixed(2)),
    earningsScore:Number(C.toFixed(2)),
    accountAgeScore:Number(L.toFixed(2)),
    totalHireProbability:Number(Math.min(Math.max(S,0),100).toFixed(2))
  }
}
function pb(t,e,n){
  const r=[...t].sort((l,d)=>l.time_created-d.time_created).filter(l=>{
    const d=l.message?.trim().toLowerCase();return d?!["you're chatting with","assistant","bot","support","not available"].some(p=>d.includes(p)):!1
  }),
  s=r.map(l=>({
    from:l.from_user,text:l.message.trim(),timestamp:l.time_created
  })),
  a=[];
  let o=null;
  for(const l of s){
    const d=l.from===e.id?"freelancer":"client";
    o&&o.role===d?(o.messages.push(l.text),o.lastTime=l.timestamp):(o={
      role:d,messages:[l.text],lastTime:l.timestamp
    },a.push(o))
  }
  let i=e?.public_name||e?.display_name?.trim();
  e?.corporate?.status&&e?.corporate?.status==="active"&&e?.company?.trim()!==""&&(i=e?.company?.trim());
  let c=n?.public_name||n?.display_name?.trim();
  return n?.corporate?.status&&n?.corporate?.status==="active"&&n?.company?.trim()!==""&&(c=n?.company?.trim()),
  {
    thread_id:t[0]?.thread_id??null,
    context:{
      summary:`Freelancer ${i
      } (From: ${e.location.country.name
      }/${e.location.city
      }, Timezone: ${e.timezone.timezone??"unknown timezone"
      }) is communicating with client ${c
      } (From: ${n.location.country.name
      }/${n.location.city
      }, Timezone: ${n.timezone.timezone??"unknown timezone"
      }).`,
      participants:{
        freelancer:i,
        client:c
      }
    },
    messages:a.map(l=>({
      role:l.role,combinedText:l.messages.join(" "),lastTimestamp:l.lastTime
    }))
  }
}
function fb(t){
  return!t||t.length===0?null:t.map((e,n)=>`Service ${n+1
  }: ${e.serviceTitle
  }
                Description: ${e.serviceDescription
  }
                Price Formula: ${e.servicePriceFormula.isFlat?"Flat Price":"Variable Price"
  }
                Formula Details: ${e.servicePriceFormula.formula
  }`).join(`

`)
}
function hb(t){
  if(!t)return null;
  const e=t.title??"Untitled Project",
  n=t.type??"unspecified",
  r=t.status??"unknown",
  s=t.currency?.code??"",
  a=t.budget?.minimum,
  o=t.budget?.maximum,
  i=a&&o?`$${a
  }–${o
  } ${s
  }`:a?`From $${a
  } ${s
  }`:"",
  c=t.hourly_project_info?.commitment?.hours,
  l=t.hourly_project_info?.commitment?.interval,
  d=c&&l?`${c
  } hrs/${l
  }`:"",
  p=t.description?.replace(/\s+/g," ")?.slice(0,500)?.trim(),
  u=t.jobs&&t.jobs.length?t.jobs.map(y=>y.name).join(", "):"";
  let f=`Project Title: ${e
  }
`;
  return f+=`Type: ${n
  }`,
  (i||d)&&(f+=` (${[i,d].filter(Boolean).join(", ")
  })`),
  f+=`
Status: ${r
  }

`,
  p&&(f+=`Description:
${p
  }

`),
  u&&(f+=`Skills Required: ${u
  }
`),
  f.trim()
}
export{
  y_ as $,
  ig as A,
  cg as B,
  Ig as C,
  Xp as D,
  b_ as E,
  A_ as F,
  B_ as G,
  xg as H,
  E_ as I,
  P_ as J,
  Ag as K,
  dg as L,
  G_ as M,
  W_ as N,
  z_ as O,
  O_ as P,
  D_ as Q,
  Iu as R,
  M_ as S,
  L_ as T,
  $_ as U,
  F_ as V,
  d_ as W,
  U_ as X,
  p_ as Y,
  f_ as Z,
  m_ as _,
  lg as a,
  t_ as a$,
  g_ as a0,
  H_ as a1,
  Tg as a2,
  Z_ as a3,
  C_ as a4,
  pb as a5,
  K_ as a6,
  V_ as a7,
  Q_ as a8,
  vg as a9,
  Y_ as aA,
  ob as aB,
  T_ as aC,
  yy as aD,
  hy as aE,
  a_ as aF,
  gy as aG,
  lb as aH,
  ub as aI,
  cb as aJ,
  Dy as aK,
  db as aL,
  Rg as aM,
  ea as aN,
  n_ as aO,
  mg as aP,
  fg as aQ,
  hg as aR,
  ab as aS,
  yg as aT,
  tf as aU,
  wg as aV,
  bg as aW,
  gg as aX,
  _g as aY,
  kg as aZ,
  Jg as a_,
  nb as aa,
  eb as ab,
  q_ as ac,
  rb as ad,
  N_ as ae,
  Sg as af,
  tb as ag,
  I_ as ah,
  fb as ai,
  hb as aj,
  k_ as ak,
  Og as al,
  j_ as am,
  Qg as an,
  R_ as ao,
  e_ as ap,
  sg as aq,
  o_ as ar,
  i_ as as,
  c_ as at,
  l_ as au,
  u_ as av,
  Zg as aw,
  Pg as ax,
  ro as ay,
  J_ as az,
  pg as b,
  Oy as b$,
  Eg as b0,
  r_ as b1,
  ag as b2,
  h_ as b3,
  ht as b4,
  Vg as b5,
  Cg as b6,
  X_ as b7,
  ug as b8,
  vy as b9,
  $a as bA,
  _s as bB,
  on as bC,
  fs as bD,
  On as bE,
  Sn as bF,
  Ie as bG,
  zt as bH,
  j as bI,
  Fs as bJ,
  Pr as bK,
  vs as bL,
  oo as bM,
  Jn as bN,
  Dt as bO,
  ja as bP,
  Wt as bQ,
  ps as bR,
  hs as bS,
  zn as bT,
  Da as bU,
  I as bV,
  Ry as bW,
  zp as bX,
  Ey as bY,
  tg as bZ,
  Hp as b_,
  Na as ba,
  wy as bb,
  Z as bc,
  ng as bd,
  st as be,
  Je as bf,
  de as bg,
  Rr as bh,
  Lt as bi,
  An as bj,
  ds as bk,
  Lu as bl,
  ws as bm,
  Vn as bn,
  bs as bo,
  ao as bp,
  Ht as bq,
  En as br,
  yt as bs,
  V as bt,
  br as bu,
  ms as bv,
  O as bw,
  ys as bx,
  gs as by,
  La as bz,
  ef as c,
  $p as c0,
  Cr as c1,
  My as c2,
  Gy as c3,
  qy as c4,
  Pa as c5,
  nn as c6,
  Sy as c7,
  Ly as c8,
  hi as c9,
  jy as cA,
  ky as cB,
  $y as cC,
  Ty as cD,
  Py as cE,
  ye as cF,
  Ny as cG,
  Zs as cH,
  Yg as cI,
  Xg as cJ,
  jm as cK,
  yp as cL,
  so as cM,
  us as ca,
  mi as cb,
  Zn as cc,
  xy as cd,
  Hy as ce,
  zy as cf,
  Ia as cg,
  Uy as ch,
  Ay as ci,
  Wy as cj,
  Iy as ck,
  Cy as cl,
  Vy as cm,
  xe as cn,
  fi as co,
  eg as cp,
  Qy as cq,
  Zy as cr,
  Xy as cs,
  Yy as ct,
  Jy as cu,
  Ky as cv,
  _y as cw,
  Fy as cx,
  By as cy,
  by as cz,
  Nm as d,
  Lm as e,
  Xo as f,
  x_ as g,
  __ as h,
  S_ as i,
  rg as j,
  sf as k,
  Cu as l,
  sb as m,
  w_ as n,
  Kt as o,
  my as p,
  ib as q,
  Pu as r,
  Ne as s,
  s_ as t,
  og as u,
  Gs as v,
  v_ as w,
  ke as x,
  kn as y,
  Qp as z
};
