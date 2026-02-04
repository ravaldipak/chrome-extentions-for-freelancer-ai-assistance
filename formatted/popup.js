import{
  L as S1,
  B as F1
}
from"./LettersFadInUp.js";
import{
  j as e,
  B as w1,
  T as k1,
  m as l,
  F as P1,
  a as n1,
  b as c1,
  R as E,
  c as i1,
  d as e1,
  e as s1,
  f as V,
  I as _1,
  g as B1,
  h as E1,
  i as D1
}
from"./index.js";
import{
  n as F,
  u as Y,
  a as G,
  b as _,
  p as X,
  r as u,
  o as J,
  s as t1,
  h as K,
  f as V1,
  c as H,
  d as L1,
  e as l1,
  g as h1,
  w as K1,
  i as v1,
  t as r1,
  j as A1,
  k as o1,
  l as a1,
  m as d1,
  q as O1,
  v as M1,
  x as W1,
  A as $,
  y as U1,
  z as x1,
  B as J1,
  C as q1,
  D as f1,
  R as R1
}
from"./GeneralFunctions.js";
import{
  T as T1,
  r as z1
}
from"./robo.js";
import{
  u as q,
  t as R,
  F as L,
  H as $1,
  S as N1,
  P as H1,
  a as Y1,
  L as G1,
  T as m1,
  b as p1,
  A as X1
}
from"./StarRatingSingle.js";
import{
  f as Q1,
  a as e2,
  b as s2,
  d as a2,
  F as C1,
  g as t2,
  c as r2,
  e as i2,
  C as l2
}
from"./CheckBox.js";
const n2=()=>e.jsx("header",{
  children:e.jsx("div",{
    className:"headerWrapper lw-container",children:e.jsxs("div",{
      className:"lw-row",children:[e.jsx("div",{
        className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-6 headerLeftWrapper",children:e.jsxs("div",{
          className:"logoWrapper",children:[e.jsx(w1,{
            className:"logo"
          }),e.jsx("h1",{
            className:"title",children:"BLOOPI AI Assistant"
          })]
        })
      }),e.jsxs("div",{
        className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-6 headerRightWrapper",children:[e.jsx("button",{
          className:"header-settingBtn",onClick:c=>F(c),children:e.jsx(k1,{
            
          })
        }),e.jsx(T1,{
          
        })]
      })]
    })
  })
}),
u1=({
  currentStep:c
})=>{
  const a=Y(d=>d.freelancerAPI),
  s=G(d=>d.AIModel),
  r=_(d=>d.user),
  g=new Date,
  j=r?.subscriptionExpireDate&&X(r?.subscriptionExpireDate.toString()),
  b=[{
    key:"freelancerAPI",label:"Freelancer",number:1
  },{
    key:"aiSetup",label:"AI Setup",number:2
  },{
    key:"accountAPI",label:"Blerpify",number:3
  }];
  return e.jsx("div",{
    className:"formHeaderWrapper",children:b.map((d,p)=>{
      const m=c===d.key,y=d.key==="freelancerAPI"?a?.key!=="":d.key==="aiSetup"?s?.key!=="":r?.username_current!==""&&r?.username_current===r?.username_api&&r?.subscriptionStatus!==""&&j&&g<j&&r?.username_account!==""&&r?.username_account===r?.username_api&&r?.clientKeyID!==""&&r?.email!==""&&r?.token!=="";return e.jsxs(e.Fragment,{
        children:[e.jsxs(l.div,{
          className:`formStep ${m?"current":""
          } ${y?"active":""
          }`,initial:{
            opacity:0
          },animate:{
            opacity:1
          },transition:{
            delay:.3*p,duration:.9
          },exit:{
            opacity:0,y:20
          },children:[e.jsx(l.span,{
            animate:m?{
              scale:[1,1.2,1]
            }
            :{
              
            },transition:{
              type:"spring",stiffness:100,damping:10
            },className:"stepNum",children:d.number
          }),e.jsx("h2",{
            children:d.label
          })]
        },`${d.key
        }Title`),p<b.length-1&&e.jsx(P1,{
          
        },`${d.key
        }Arrow`)]
      })
    })
  })
},
j1=({
  currentStep:c
})=>{
  const a=Y(m=>m.freelancerAPI),
  s=G(m=>m.AIModel),
  r=_(m=>m.user),
  g=new Date,
  j=r?.subscriptionExpireDate&&X(r?.subscriptionExpireDate.toString());
  let b=!1,
  d=!1,
  p=!1;
  return a?.key!==""&&(b=!0),
  s?.key!==""&&(d=!0),
  r?.username_current!==""&&r?.username_current===r?.username_api&&r?.subscriptionStatus!==""&&j&&g<j&&r?.username_account!==""&&r?.username_account===r?.username_api&&r?.clientKeyID!==""&&r?.email!==""&&r?.token!==""&&(p=!0),
  e.jsxs(l.div,{
    variants:{
      hidden:{
        opacity:0,x:20
      },visible:m=>({
        opacity:1,x:0,transition:{
          delay:.05*m,duration:.4
        }
      })
    },initial:"hidden",animate:"visible",custom:2,className:"iconsWrapper mg-tp-20",children:[e.jsxs("div",{
      className:`singleIcon ${c==="freelancerAPI"?"current":""
      } ${b?"active":""
      }`,children:[b&&e.jsx(n1,{
        
      }),!b&&c==="freelancerAPI"&&e.jsx(c1,{
        
      }),e.jsx("img",{
        src:Q1,alt:"Freelancer API",title:"Freelancer API"
      })]
    }),e.jsxs("div",{
      className:`singleIcon ${c==="aiSetup"?"current":""
      } ${d?"active":""
      }`,children:[d&&e.jsx(n1,{
        
      }),!d&&c==="aiSetup"&&e.jsx(c1,{
        
      }),e.jsx("img",{
        src:e2,alt:"AI Setup",title:"AI Setup"
      })]
    }),e.jsxs("div",{
      className:`singleIcon ${c==="accountAPI"?"current":""
      } ${p?"active":""
      }`,children:[p&&e.jsx(n1,{
        
      }),c==="accountAPI"&&e.jsx(c1,{
        
      }),e.jsx("img",{
        src:s2,alt:"BLERPIFY Registration",title:"BLERPIFY Registration"
      })]
    })]
  })
},
c2=({
  setInitialStep:c
})=>{
  const a=Y(o=>o.freelancerAPI),
  [s,r]=u.useState(!1),
  [g,j]=u.useState({
    err:!1,errMsg:""
  }),
  b=J({
    freelancerAPIDefault:t1().optional(),freelancerAPI:t1().optional().refine(o=>!o||/^[A-Za-z0-9]{20,}$/.test(o),{
      message:"API Key is not valid"
    })
  }).refine(o=>!!o.freelancerAPIDefault||!!o.freelancerAPI,{
    message:"API Key is not valid"
  }),
  {
    register:d,
    handleSubmit:p,
    formState:{
      errors:m,
      isValid:y,
      isSubmitting:v
    },
    watch:h,
    setError:x,
    getValues:f
  }
  =q({
    resolver:R(b),defaultValues:{
      freelancerAPIDefault:V1
    },mode:"onBlur"
  }),
  C=async(o,S)=>{
    let w;
    await chrome.storage.local.set({
      user:JSON.stringify(H)
    }),
    j({
      err:!1,errMsg:""
    }),
    w=S==="default"?o.freelancerAPIDefault:o.freelancerAPI;
    const t={
      ...a,
      key:w
    },
    n=await chrome.runtime.sendMessage({
      action:"getFreelancerData",freelancerAPI:t,url:L1
    });
    if(n?.valid)c({
      isBack:!1,step:""
    });
    else{
      let O=n?.error.errorDescription.trim();
      n?.error.errorCode>299&&n?.error.errorCode<500?(x(S==="default"?"freelancerAPIDefault":"freelancerAPI",{
        type:"manual",message:O
      }),j({
        err:!1,errMsg:""
      })):j({
        err:!0,errMsg:O
      })
    }
  };
  h("freelancerAPI");
  const M=f("freelancerAPI"),
  i={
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
  return e.jsxs("div",{
    className:"content-section",children:[e.jsx(u1,{
      currentStep:"freelancerAPI"
    }),e.jsxs("div",{
      className:"step-wrapper",children:[e.jsx(l.h3,{
        variants:i,initial:"hidden",animate:"visible",custom:0,className:"title-xlg pd-tp-10",children:"Freelancer"
      }),e.jsx(l.p,{
        variants:i,initial:"hidden",animate:"visible",custom:1,className:"description-md pd-tp-5",children:"This extension utilizes the Freelancer API to automate assistant processes."
      }),e.jsx(j1,{
        currentStep:"freelancerAPI"
      }),!s&&e.jsxs("form",{
        onSubmit:p(o=>C(o,"default")),children:[e.jsxs("div",{
          className:"inputWrapper "+(m.freelancerAPIDefault?"inputError":""),children:[e.jsxs("div",{
            children:[e.jsx(l.h5,{
              variants:i,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-10",children:"Connect Without Token"
            }),e.jsxs(l.p,{
              variants:i,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["You must be logged into your ",e.jsx("a",{
                className:"btn-link",href:"https://Freelancer.com",target:"_blank",children:"Freelancer.com"
              })," account to connect without a personal token"]
            })]
          }),e.jsx("input",{
            ...d("freelancerAPIDefault"),type:"hidden"
          }),m.freelancerAPIDefault&&e.jsxs("p",{
            className:"errorMsgInput top",children:[m.freelancerAPIDefault.message,e.jsx("button",{
              type:"button",onClick:K,children:"X"
            })]
          })]
        }),e.jsxs("div",{
          className:"submitWrapper dual-btn-wrapper mg-tp-10",children:[e.jsx(l.button,{
            variants:i,initial:"hidden",animate:"visible",custom:5,onClick:o=>F(o,""),className:"btn btn-border",type:"button",children:"Full Screen"
          }),e.jsxs(l.button,{
            variants:i,initial:"hidden",animate:"visible",custom:6,className:"btn border-rotate",type:"submit",disabled:v,children:[v&&e.jsx("svg",{
              className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                cx:"50",cy:"50",r:"20"
              })
            }),e.jsx("span",{
              className:"btn-text",children:v?"Validating...":"Connect Freelancer"
            }),e.jsx(E,{
              
            })]
          }),g.err&&e.jsx("p",{
            className:"errorMsgInput mg-tp-5",children:g.errMsg
          })]
        }),e.jsx("div",{
          className:"mg-tp-10",children:e.jsxs(l.div,{
            variants:i,initial:"hidden",animate:"visible",custom:7,className:"divider-text-center",children:[e.jsx("span",{
              className:"border"
            }),e.jsx("span",{
              className:"text",children:"Or"
            }),e.jsx("span",{
              className:"border"
            })]
          })
        }),e.jsx("div",{
          className:"submitWrapper mg-tp-10",children:e.jsx(l.button,{
            variants:i,initial:"hidden",animate:"visible",custom:8,onClick:()=>r(!0),className:"btn btn-border",type:"button",children:"Connect with Personal Token"
          })
        })]
      }),s&&e.jsxs("form",{
        onSubmit:p(o=>C(o,"apikey")),children:[e.jsxs("div",{
          className:"inputWrapper "+(m.freelancerAPI?"inputError":""),children:[e.jsxs("div",{
            children:[e.jsx(l.h5,{
              variants:i,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-10",children:"Connect Freelancer with Personal Token"
            }),e.jsxs(l.p,{
              variants:i,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["If you need assistance with generating a Freelancer API key, please refer to the provided ",e.jsx("button",{
                onClick:o=>F(o,"freelancerapihelp"),className:"btn-link",type:"button",children:"guide here."
              })]
            })]
          }),e.jsxs(l.div,{
            variants:i,initial:"hidden",animate:"visible",custom:5,className:"input-box",children:[e.jsx("input",{
              ...d("freelancerAPI"),disabled:v,id:"freelancerAPI",className:"mg-tp-10 "+(M&&M.trim()!==""?"has-value":""),type:"text"
            }),e.jsx("span",{
              className:"brd"
            }),e.jsx("label",{
              htmlFor:"freelancerAPI",children:"Freelancer API Key"
            }),m.freelancerAPI&&e.jsxs("p",{
              className:"errorMsgInput top",children:[m.freelancerAPI.message,e.jsx("button",{
                type:"button",onClick:K,children:"X"
              })]
            })]
          })]
        }),e.jsxs("div",{
          className:"submitWrapper dual-btn-wrapper mg-tp-10",children:[e.jsx(l.button,{
            variants:i,initial:"hidden",animate:"visible",custom:6,onClick:o=>F(o,""),className:"btn btn-border",type:"button",children:"Full Screen"
          }),e.jsxs(l.button,{
            variants:i,initial:"hidden",animate:"visible",custom:7,className:"btn border-rotate "+(y?"":"disabled"),type:"submit",disabled:v,children:[v&&e.jsx("svg",{
              className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
                cx:"50",cy:"50",r:"20"
              })
            }),e.jsx("span",{
              className:"btn-text",children:v?"Validating...":"Validate Key"
            }),e.jsx(E,{
              
            })]
          }),g.err&&e.jsx("p",{
            className:"errorMsgInput mg-tp-5",children:g.errMsg
          })]
        }),e.jsx("div",{
          className:"mg-tp-10",children:e.jsxs(l.div,{
            variants:i,initial:"hidden",animate:"visible",custom:8,className:"divider-text-center",children:[e.jsx("span",{
              className:"border"
            }),e.jsx("span",{
              className:"text",children:"Or"
            }),e.jsx("span",{
              className:"border"
            })]
          })
        }),e.jsx("div",{
          className:"submitWrapper mg-tp-10",children:e.jsx(l.button,{
            variants:i,initial:"hidden",animate:"visible",custom:9,onClick:()=>r(!1),className:"btn btn-border",type:"button",children:"Connect without Personal Token"
          })
        })]
      }),e.jsxs(l.div,{
        variants:i,initial:"hidden",animate:"visible",custom:8,className:"noticeWrapper mg-tp-15",children:[e.jsxs("div",{
          className:"notice-title",children:[e.jsx(i1,{
            
          }),e.jsx("h6",{
            className:"title-xs",children:"Important"
          })]
        }),e.jsx("p",{
          className:"description-xs mg-tp-10",children:"The Freelancer API is free to use and your API key is securely stored in your browser's local storage. Keep a backup of your API key to avoid interrupted access."
        })]
      })]
    })]
  })
},
o2=({
  setIsExUser:c,setIsNewUser:a
})=>{
  const s=_(M=>M.user),
  [r,g]=u.useState({
    err:!1,errMsg:""
  }),
  j=J({
    accountEmail:t1({
      required_error:"Email is required",invalid_type_error:"Email is not valid"
    }).email({
      message:"Invalid email address"
    })
  }),
  {
    register:b,
    handleSubmit:d,
    formState:{
      errors:p,
      isValid:m,
      isSubmitting:y
    },
    watch:v,
    setError:h,
    getValues:x
  }
  =q({
    resolver:R(j)
  });
  v("accountEmail");
  const f=x("accountEmail"),
  C={
    hidden:{
      opacity:0,
      x:20
    },
    visible:M=>({
      opacity:1,x:0,transition:{
        delay:.05*M,duration:.4
      }
    })
  };
  return e.jsx(e.Fragment,{
    children:e.jsxs("form",{
      onSubmit:d(async M=>{
        const i=await chrome.runtime.sendMessage({
          action:"registerEmailAccount",userData:{
            email:M.accountEmail,exEmail:s.username_account===""?s.email:"",username:s.username_api,token:s.token
          }
        });if(i?.valid&&i.data?.data?.username){
          s.username_api=i.data.data.username,s.username_account=i.data.data.username,s.account_id=i.data.data.id,s.account_name=i.data.data.first_name,s.account_family=i.data.data.last_name,s.email=i.data.data.email,s.token=i?.data.headers.token,s.lastFDR=new Date().toString();const o=s.subscriptionExpireDate.toString(),S=s.clientKeyID+s.secretKeyID,w=await l1(o,S);s.userSig=w,c(!0),a(!1),chrome.storage.local.set({
            user:JSON.stringify(s)
          })
        }
        else{
          let o=i?.error?.errorDescription?.trim();i?.error?.errorCode&&i?.error.errorCode===402&&(a(!0),o+=" please try again.",s.token=i?.error.headers.token,chrome.storage.local.set({
            user:JSON.stringify(s)
          })),i?.error?.errorCode>200&&i?.error.errorCode<500?(o=o===""?"Unknown Error. please try again":o,h("accountEmail",{
            type:"manual",message:o
          }),g({
            err:!1,errMsg:""
          })):(o=o&&o!==""?o:"Could not connect. Please try again",g({
            err:!0,errMsg:o||"Unknown Error"
          }))
        }
      }),children:[e.jsxs("div",{
        className:"inputWrapper "+(p.accountEmail?"inputError":""),children:[e.jsx("div",{
          children:e.jsx(l.h5,{
            variants:C,initial:"hidden",animate:"visible",custom:0,className:"title-sm mg-tp-10",children:"Email:"
          })
        }),e.jsxs(l.div,{
          variants:C,initial:"hidden",animate:"visible",custom:1,className:"input-box",children:[e.jsx("input",{
            ...b("accountEmail"),disabled:y,id:"accountEmail",className:"mg-tp-10 "+(f&&f.trim()!==""?"has-value":""),type:"email"
          }),e.jsx("span",{
            className:"brd"
          }),e.jsx("label",{
            htmlFor:"accountEmail",children:"Email"
          })]
        }),p.accountEmail&&e.jsxs("p",{
          className:"errorMsgInput top",children:[p.accountEmail.message,e.jsx("button",{
            type:"button",onClick:K,children:"X"
          })]
        })]
      }),e.jsxs("div",{
        className:"submitWrapper mg-tp-10 pd-bm-10",children:[e.jsxs(l.button,{
          variants:C,initial:"hidden",animate:"visible",custom:2,className:"btn border-rotate "+(m?"":"disabled"),type:"submit",disabled:y,children:[y&&e.jsx("svg",{
            className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("span",{
            className:"btn-text",children:y?"Validating...":"Validate Email"
          }),e.jsx(E,{
            
          })]
        }),r.err&&e.jsx("p",{
          className:"errorMsgInput mg-tp-5",children:r.errMsg
        }),s.username_account===""&&s.email!==""&&e.jsx(l.button,{
          variants:C,initial:"hidden",animate:"visible",custom:3,className:"btn btn-border mg-tp-20",onClick:()=>{
            c(!1),a(!1)
          },type:"button",children:e.jsx("span",{
            className:"btn-text",children:"Cancel Email Change"
          })
        })]
      })]
    })
  })
},
d2=({
  setIsExUser:c,setIsNewUser:a
})=>{
  const s=_(P=>P.user),
  [r,g]=u.useState(!1),
  [j,b]=u.useState(!1),
  [d,p]=u.useState(!1),
  [m,y]=u.useState({
    err:!1,errMsg:""
  }),
  v=J({
    tempPassword:K1,newPassword:h1,repeatPassword:h1
  }).refine(P=>P.newPassword===P.repeatPassword,{
    message:"Passwords do not match",path:["repeatPassword"]
  }),
  {
    register:h,
    handleSubmit:x,
    formState:{
      errors:f,
      isValid:C,
      isSubmitting:M
    },
    watch:i,
    setError:o,
    getValues:S
  }
  =q({
    resolver:R(v)
  }),
  [w,t]=u.useState({
    length:!1,uppercase:!1,number:!1,specialCharacter:!1,matches:!0
  }),
  [n,O]=u.useState({
    length:!1,uppercase:!1,number:!1,specialCharacter:!1,matches:!1
  });
  i("tempPassword"),
  i("newPassword"),
  i("repeatPassword");
  const T=S("tempPassword"),
  B=S("newPassword"),
  D=S("repeatPassword");
  u.useEffect(()=>{
    t(v1(B,B))
  },[B]),
  u.useEffect(()=>{
    O(v1(D,B))
  },[D,B]);
  const[k,N]=u.useState(!1),
  [Z,Q]=u.useState(r1),
  z=u.useRef(null);
  u.useEffect(()=>{
    if(k)return z.current=window.setInterval(()=>{
      Q(P=>P-1),Z===1&&N(!1)
    },1e3),()=>{
      z.current&&window.clearInterval(z.current)
    }
  },[k,Z]);
  const[W,g1]=u.useState(!1),
  [y1,b1]=u.useState({
    err:!1,errMsg:""
  }),
  U={
    hidden:{
      opacity:0,
      x:20
    },
    visible:P=>({
      opacity:1,x:0,transition:{
        delay:.05*P,duration:.4
      }
    })
  };
  return e.jsxs("form",{
    onSubmit:x(async P=>{
      const A=await chrome.runtime.sendMessage({
        action:"confirmNewUser",userData:{
          email:s.email,username:s.username_api,token:s.token,password:P.newPassword,tempPassword:P.tempPassword
        }
      });if(A?.valid&&A.data?.data?.meta_data?.subscription_end_date){
        s.username_account=s.username_api,s.username_current=s.username_api,s.account_id=A.data.data.id,s.account_name=A.data.data.first_name,s.account_family=A.data.data.last_name,s.clientKeyID=A?.data.headers.consumerKey,s.secretKeyID=A?.data.headers.consumerSecret,s.token=A?.data.headers.token,s.subscriptionStatus=A.data.data.meta_data.subscription_activated,s.subscriptionStartDate=A.data.data.meta_data.subscription_start_date,s.subscriptionExpireDate=A.data.data.meta_data.subscription_end_date,s.lastFDR=new Date().toString();const I=s.subscriptionExpireDate.toString(),Z1=s.clientKeyID+s.secretKeyID,I1=await l1(I,Z1);s.userSig=I1,c(!1),a(!1),y({
          err:!1,errMsg:""
        }),chrome.storage.local.set({
          user:JSON.stringify(s)
        })
      }
      else{
        let I=A?.error?.errorDescription?.trim();A?.error?.errorCode&&A?.error.errorCode===402&&(a(!0),I+=" please try again.",s.token=A?.error.headers.token,chrome.storage.local.set({
          user:JSON.stringify(s)
        })),A?.error?.errorCode==422?(o("tempPassword",{
          type:"manual",message:I
        }),y({
          err:!1,errMsg:""
        })):(I=A?.error?.errorCode>200&&A?.error.errorCode<500?I===""?"Unknown Error. please try again":I:I&&I!==""?I:"Could not connect. Please try again",y({
          err:!0,errMsg:I||"Unknown Error"
        }))
      }
    }),children:[e.jsxs("div",{
      className:"inputWrapper pd-bm-15 "+(f.tempPassword?"inputError":""),children:[e.jsxs("div",{
        className:"relative-position",children:[e.jsx(l.h5,{
          variants:U,initial:"hidden",animate:"visible",custom:0,className:"title-sm mg-tp-10",children:"Confirm Email"
        }),e.jsxs(l.p,{
          variants:U,initial:"hidden",animate:"visible",custom:1,className:"description-sm mg-tp-5",children:[e.jsxs("span",{
            children:["Temporary password sent to: ",s.email,". (",e.jsx("button",{
              disabled:M||W,onClick:()=>{
                c(!1),a(!0),s.username_account="",chrome.storage.local.set({
                  user:JSON.stringify(s)
                })
              },className:"btn-link",type:"button",children:"Change Email"
            }),").  or  "]
          }),!k&&e.jsx("button",{
            className:"btn-link",onClick:async P=>{
              P.preventDefault(),g1(!0);const A=await chrome.runtime.sendMessage({
                action:"registerEmailAccount",userData:{
                  email:s.email,exEmail:s.email,username:s.username_api,token:s.token
                }
              });if(A?.valid)b1({
                err:!1,errMsg:""
              }),s.token=A?.data.headers.token,s.lastFDR=new Date().toString(),chrome.storage.local.set({
                user:JSON.stringify(s)
              }),Q(r1),N(!0);else{
                N(!1);let I=A?.error.errorDescription.trim();A?.error.errorCode&&A?.error.errorCode===402&&(s.token=A?.error.headers.token,s.lastFDR=new Date().toString(),chrome.storage.local.set({
                  user:JSON.stringify(s)
                })),I=A?.error.errorCode>200&&A?.error.errorCode<500?I===""?"Unknown Error. please try again":I:I===""?"Could not connect. Please try again":I,b1({
                  err:!0,errMsg:I
                })
              }
              g1(!1)
            },disabled:M||W,type:"button",children:e.jsx("span",{
              className:"btn-text",children:W?" Sending...":" Resend Temporary Password"
            })
          }),k&&e.jsxs("span",{
            className:"resendTempPassCounter mg-tp-20",children:[" Resend in ",Z," seconds"]
          })]
        }),y1.err&&e.jsxs("p",{
          className:"errorMsgInput",children:[y1.errMsg," Try again"]
        })]
      }),e.jsxs(l.div,{
        variants:U,initial:"hidden",animate:"visible",custom:2,className:"input-box",children:[e.jsx("input",{
          ...h("tempPassword"),disabled:M||W,id:"tempPassword",className:"mg-tp-10 "+(T&&T.trim()!==""?"has-value":""),type:r?"text":"password"
        }),e.jsx("span",{
          className:"brd"
        }),e.jsx("label",{
          htmlFor:"tempPassword",children:"Temporary Password"
        }),e.jsxs("button",{
          type:"button",onClick:()=>g(!r),className:"password-icon",children:[r&&e.jsx(e1,{
            
          }),!r&&e.jsx(s1,{
            
          })]
        })]
      }),f.tempPassword&&e.jsxs("p",{
        className:"errorMsgInput top",children:[f.tempPassword.message,e.jsx("button",{
          type:"button",onClick:K,children:"X"
        })]
      })]
    }),e.jsxs(l.div,{
      variants:U,initial:"hidden",animate:"visible",custom:3,className:"inputWrapper "+(f.newPassword?"inputError":""),children:[e.jsxs("div",{
        className:"input-box",children:[e.jsx("input",{
          ...h("newPassword"),disabled:M||W,id:"newPassword",className:"mg-tp-10 "+(B&&B.trim()!==""?"has-value":""),type:j?"text":"password"
        }),e.jsx("span",{
          className:"brd"
        }),e.jsx("label",{
          htmlFor:"newPassword",children:"New Password"
        }),e.jsxs("button",{
          type:"button",onClick:()=>b(!j),className:"password-icon",children:[j&&e.jsx(e1,{
            
          }),!j&&e.jsx(s1,{
            
          })]
        }),e.jsxs("div",{
          className:"input-tooltip",children:[e.jsxs("p",{
            className:w.length?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"Minimum length (8 characters):"
            })," ",w.length?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          }),e.jsxs("p",{
            className:w.uppercase?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one uppercase letter:"
            })," ",w.uppercase?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          }),e.jsxs("p",{
            className:w.number?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one number:"
            })," ",w.number?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          }),e.jsxs("p",{
            className:w.specialCharacter?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one special character:"
            })," ",w.specialCharacter?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          })]
        })]
      }),f.newPassword&&e.jsxs("p",{
        className:"errorMsgInput top",children:[f.newPassword.message,e.jsx("button",{
          type:"button",onClick:K,children:"X"
        })]
      })]
    }),e.jsxs(l.div,{
      variants:U,initial:"hidden",animate:"visible",custom:4,className:"inputWrapper "+(f.repeatPassword?"inputError":""),children:[e.jsxs("div",{
        className:"input-box",children:[e.jsx("input",{
          ...h("repeatPassword"),disabled:M||W,id:"repeatPassword",className:"mg-tp-10 "+(D&&D.trim()!==""?"has-value":""),type:d?"text":"password"
        }),e.jsx("span",{
          className:"brd"
        }),e.jsx("label",{
          htmlFor:"repeatPassword",children:"Repeat New Password"
        }),e.jsxs("button",{
          type:"button",onClick:()=>p(!d),className:"password-icon",children:[d&&e.jsx(e1,{
            
          }),!d&&e.jsx(s1,{
            
          })]
        }),e.jsxs("div",{
          className:"input-tooltip",children:[e.jsxs("p",{
            className:n.length?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"Minimum length (8 characters):"
            })," ",n.length?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          }),e.jsxs("p",{
            className:n.uppercase?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one uppercase letter:"
            })," ",n.uppercase?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          }),e.jsxs("p",{
            className:n.number?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one number:"
            })," ",n.number?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          }),e.jsxs("p",{
            className:n.specialCharacter?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"At least one special character:"
            })," ",n.specialCharacter?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          }),e.jsxs("p",{
            className:n.matches?"compliant":"not-compliant",children:[e.jsx("span",{
              children:"Passwords match:"
            })," ",n.matches?e.jsx(V,{
              
            }):e.jsx(L,{
              
            })]
          })]
        })]
      }),f.repeatPassword&&e.jsxs("p",{
        className:"errorMsgInput top",children:[f.repeatPassword.message,e.jsx("button",{
          type:"button",onClick:K,children:"X"
        })]
      })]
    }),e.jsxs(l.div,{
      variants:U,initial:"hidden",animate:"visible",custom:5,className:"submitWrapper mg-tp-10 pd-bm-10",children:[e.jsxs("button",{
        className:"btn border-rotate "+(C?"":"disabled"),type:"submit",disabled:M||W,children:[M&&e.jsx("svg",{
          className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
            cx:"50",cy:"50",r:"20"
          })
        }),e.jsx("span",{
          className:"btn-text",children:M?"Validating...":"Confirm Email"
        }),e.jsx(E,{
          
        })]
      }),m.err&&e.jsx("p",{
        className:"errorMsgInput mg-tp-5",children:m.errMsg
      })]
    })]
  })
},
m2=({
  setIsExUser:c,setIsNewUser:a
})=>{
  const s=_(k=>k.user),
  [r,g]=u.useState(!1),
  [j,b]=u.useState({
    err:!1,errMsg:""
  }),
  d=J({
    password:h1
  }),
  {
    register:p,
    handleSubmit:m,
    formState:{
      errors:y,
      isValid:v,
      isSubmitting:h
    },
    watch:x,
    setError:f,
    getValues:C
  }
  =q({
    resolver:R(d)
  });
  x("password");
  const M=C("password"),
  [i,o]=u.useState(!1),
  [S,w]=u.useState(r1),
  t=u.useRef(null);
  u.useEffect(()=>{
    if(i)return t.current=window.setInterval(()=>{
      w(k=>k-1),S===1&&o(!1)
    },1e3),()=>{
      t.current&&window.clearInterval(t.current)
    }
  },[i,S]);
  const[n,O]=u.useState(!1),
  [T,B]=u.useState({
    err:!1,errMsg:""
  }),
  D={
    hidden:{
      opacity:0,
      x:20
    },
    visible:k=>({
      opacity:1,x:0,transition:{
        delay:.05*k,duration:.4
      }
    })
  };
  return e.jsx(e.Fragment,{
    children:e.jsxs("form",{
      onSubmit:m(async k=>{
        const N=await chrome.runtime.sendMessage({
          action:"loginUser",userData:{
            email:s.email,username:s.username_api,token:s.token,password:k.password
          }
        });if(N?.valid&&N.data?.data?.meta_data?.subscription_end_date){
          s.username_current=s.username_api,s.username_account=s.username_api,s.account_id=N?.data.data.id,s.account_name=N.data.data.first_name,s.account_family=N.data.data.last_name,s.clientKeyID=N?.data.headers.consumerKey,s.secretKeyID=N?.data.headers.consumerSecret,s.token=N?.data.headers.token,s.subscriptionStatus=N.data.data.meta_data.subscription_activated,s.subscriptionStartDate=N.data.data.meta_data.subscription_start_date,s.subscriptionExpireDate=N.data.data.meta_data.subscription_end_date,s.lastFDR=new Date().toString();const Z=s.subscriptionExpireDate.toString(),Q=s.clientKeyID+s.secretKeyID,z=await l1(Z,Q);s.userSig=z,c(!1),a(!1),b({
            err:!1,errMsg:""
          }),chrome.storage.local.set({
            user:JSON.stringify(s)
          })
        }
        else{
          let Z=N?.error?.errorDescription?.trim();N?.error?.errorCode&&N?.error.errorCode===402&&(c(!0),Z+=" please try again.",s.token=N?.error.headers.token,chrome.storage.local.set({
            user:JSON.stringify(s)
          })),N?.error?.errorCode==422?(f("password",{
            type:"manual",message:Z
          }),b({
            err:!1,errMsg:""
          })):(Z=N?.error?.errorCode>200&&N?.error.errorCode<500?Z===""?"Unknown Error. please try again":Z:Z&&Z!==""?Z:"Could not connect. Please try again",b({
            err:!0,errMsg:Z||"Unknown Error"
          }))
        }
      }),children:[e.jsxs("div",{
        className:"inputWrapper "+(y.password?"inputError":""),children:[e.jsx("div",{
          children:e.jsx(l.h5,{
            variants:D,initial:"hidden",animate:"visible",custom:0,className:"title-sm mg-tp-10",children:"Login:"
          })
        }),e.jsxs(l.div,{
          variants:D,initial:"hidden",animate:"visible",custom:1,className:"input-box",children:[e.jsx("input",{
            ...p("password"),disabled:h,id:"password",className:"mg-tp-5 "+(M&&M.trim()!==""?"has-value":""),type:r?"text":"password"
          }),e.jsx("span",{
            className:"brd"
          }),e.jsx("label",{
            htmlFor:"password",children:"Enter Password"
          }),e.jsxs("button",{
            type:"button",onClick:()=>g(!r),className:"password-icon",children:[r&&e.jsx(e1,{
              
            }),!r&&e.jsx(s1,{
              
            })]
          })]
        }),y.password&&e.jsxs("p",{
          className:"errorMsgInput top",children:[y.password.message,e.jsx("button",{
            type:"button",onClick:K,children:"X"
          })]
        })]
      }),e.jsxs("div",{
        className:"submitWrapper mg-tp-10 pd-bm-10",children:[e.jsxs(l.button,{
          variants:D,initial:"hidden",animate:"visible",custom:2,className:"btn border-rotate "+(v?"":"disabled"),type:"submit",disabled:h,children:[h&&e.jsx("svg",{
            className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("span",{
            className:"btn-text",children:h?"Validating...":"Login"
          }),e.jsx(E,{
            
          })]
        }),j.err&&e.jsx("p",{
          className:"errorMsgInput mg-tp-5",children:j.errMsg
        }),!i&&e.jsxs(l.button,{
          variants:D,initial:"hidden",animate:"visible",custom:3,className:"btn btn-border mg-tp-20",onClick:async k=>{
            k.preventDefault(),O(!0);const N=await chrome.runtime.sendMessage({
              action:"sendTempPassforActiveUsers",userData:{
                email:s.email,username:s.username_api,token:s.token
              }
            });if(N?.valid)B({
              err:!1,errMsg:""
            }),s.token=N?.data.headers.token,s.lastFDR=new Date().toString(),chrome.storage.local.set({
              user:JSON.stringify(s)
            }),w(r1),o(!0);else{
              o(!1);let Z=N?.error.errorDescription.trim();N?.error.errorCode&&N?.error.errorCode===402&&(s.token=N?.error.headers.token,chrome.storage.local.set({
                user:JSON.stringify(s)
              })),Z=N?.error.errorCode>200&&N?.error.errorCode<500?Z===""?"Unknown Error. please try again":Z:Z===""?"Could not connect. Please try again":Z,B({
                err:!0,errMsg:Z
              })
            }
            O(!1)
          },disabled:h||n,type:"button",children:[n&&e.jsx("svg",{
            className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("span",{
            className:"btn-text",children:n?"Sending...":"Send Temporary Password"
          })]
        }),T.err&&e.jsxs("p",{
          className:"errorMsgInput",children:[T.errMsg," Try again"]
        }),i&&e.jsxs("p",{
          className:"resendTempPassCounter mg-tp-20",children:["Resend in ",S," seconds"]
        })]
      })]
    })
  })
},
p2=({
  setIsExUser:c,setIsNewUser:a
})=>{
  const s=_(r=>r.user);
  return e.jsxs(e.Fragment,{
    children:[(!s.subscriptionStatus||s.subscriptionStatus?.trim()==="")&&e.jsx(d2,{
      setIsExUser:c,setIsNewUser:a
    }),s.subscriptionStatus?.trim()!==""&&e.jsx(m2,{
      setIsExUser:c,setIsNewUser:a
    })]
  })
},
h2=({
  setInitialStep:c
})=>{
  const a=_(v=>v.user),
  [s,r]=u.useState(!1),
  [g,j]=u.useState({
    hasErr:!1,errMsg:""
  }),
  [b,d]=u.useState(!1),
  [p,m]=u.useState(!1),
  y={
    hidden:{
      opacity:0,
      x:20
    },
    visible:v=>({
      opacity:1,x:0,transition:{
        delay:.05*v,duration:.4
      }
    })
  };
  return e.jsxs(e.Fragment,{
    children:[e.jsx(l.h5,{
      variants:y,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-10",children:"Your account"
    }),e.jsxs(l.p,{
      variants:y,initial:"hidden",animate:"visible",custom:4,className:"description-sm",children:["If you have any questions, please visit our ",e.jsx("button",{
        onClick:v=>F(v,"faq"),className:"btn-link",type:"button",children:"FAQ page."
      })]
    }),!b&&!p&&e.jsxs(e.Fragment,{
      children:[e.jsxs("div",{
        className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx(l.button,{
          variants:y,initial:"hidden",animate:"visible",custom:5,onClick:()=>{
            c({
              isBack:!0,step:"AISetup"
            })
          },className:"btn btn-border",type:"button",children:"Back"
        }),e.jsxs(l.button,{
          variants:y,initial:"hidden",animate:"visible",custom:6,onClick:async v=>{
            if(v.preventDefault(),r(!0),a?.username_account?.trim()!==""&&(a?.username_account!==a?.username_api||a?.username_account!==a?.username_current||a?.username_current!==a?.username_api)){
              const x={
                ...H,username_api:a.username_api,freelancer_details:a.freelancer_details
              };return await chrome.storage.local.set({
                user:JSON.stringify(x)
              }),void c({
                isBack:!0,step:"freelancerAPI"
              })
            }
            const h=await chrome.runtime.sendMessage({
              action:"getUserData",username:a.username_api
            });if(h?.valid&&h.data?.data?.meta_data?.subscription_end_date){
              m(!0),j({
                hasErr:!1,errMsg:""
              }),a.username_current=h.data.data.username,a.username_account=h.data.data.username,a.account_id=h.data.data.id,a.account_name=h.data.data.first_name,a.account_family=h.data.data.last_name,a.email=h.data.data.email,a.token=h?.data.headers.token,a.subscriptionStatus=h.data.data.meta_data.subscription_activated,a.subscriptionStartDate=h.data.data.meta_data.subscription_start_date,a.subscriptionExpireDate=h.data.data.meta_data.subscription_end_date,a.lastFDR=new Date().toString();const x=a.subscriptionExpireDate.toString(),f=a.clientKeyID+a.secretKeyID,C=await l1(x,f);a.userSig=C,chrome.storage.local.set({
                user:JSON.stringify(a)
              }),c({
                isBack:!1,step:""
              })
            }
            else if(h?.error?.errorCode&&h?.error.errorCode===402)d(!0),a.token=h?.error.headers.token,chrome.storage.local.set({
              user:JSON.stringify(a)
            });else{
              const x=h?.error?.errorDescription?.trim();j({
                hasErr:!0,errMsg:x||"Could not connect."
              })
            }
            r(!1)
          },className:"btn border-rotate",type:"button",disabled:s,children:[s&&e.jsx("svg",{
            className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("span",{
            className:"btn-text",children:s?"Checking...":"Setup Account"
          }),e.jsx(E,{
            
          })]
        }),g.hasErr&&e.jsx("p",{
          className:"errorMsgInput mg-tp-5",children:g.errMsg
        })]
      }),e.jsxs(l.div,{
        variants:y,initial:"hidden",animate:"visible",custom:7,className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
          className:"notice-title",children:[e.jsx(i1,{
            
          }),e.jsx("h6",{
            className:"title-xs",children:"Important"
          })]
        }),e.jsx("p",{
          className:"description-xs mg-tp-10",children:"Your account will only be synchronized for subscription data, prioritizing your privacy and security by not storing personal information or activities."
        })]
      })]
    }),b&&e.jsx(o2,{
      setIsExUser:m,setIsNewUser:d
    }),p&&e.jsx(p2,{
      setIsExUser:m,setIsNewUser:d
    })]
  })
},
x2=({
  setInitialStep:c
})=>{
  const a=_(r=>r.user),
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
    children:[e.jsxs(l.h5,{
      variants:s,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-10",children:[e.jsx("span",{
        children:"Freelancer API and account"
      })," ",e.jsx("span",{
        className:"color-error",children:"mismatched"
      })]
    }),e.jsxs(l.p,{
      variants:s,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["Please log in to your correct freelancer account or register a new account. If you have any questions, please visit our ",e.jsx("button",{
        onClick:r=>F(r,"faq"),className:"btn-link",type:"button",children:"FAQ page."
      })]
    }),e.jsxs("div",{
      className:"submitWrapper dual-btn-wrapper mg-tp-20",children:[e.jsx(l.button,{
        variants:s,initial:"hidden",animate:"visible",custom:5,onClick:()=>{
          const r={
            ...H,username_api:a.username_api,freelancer_details:a.freelancer_details
          };chrome.storage.local.set({
            user:JSON.stringify(r)
          })
        },className:"btn btn-border",type:"button",children:e.jsx("span",{
          children:"Existing Freelancer"
        })
      }),e.jsxs(l.button,{
        variants:s,initial:"hidden",animate:"visible",custom:6,onClick:()=>{
          c({
            isBack:!0,step:"freelancerAPI"
          })
        },className:"btn border-rotate",type:"button",children:[e.jsx("span",{
          className:"btn-text",children:"New Freelancer API"
        }),e.jsx(E,{
          
        })]
      })]
    }),e.jsxs(l.div,{
      variants:s,initial:"hidden",animate:"visible",custom:7,className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
        className:"notice-title",children:[e.jsx(i1,{
          
        }),e.jsx("h6",{
          className:"title-xs",children:"Important"
        })]
      }),e.jsx("p",{
        className:"description-xs mg-tp-5",children:"Your account will only be synchronized for subscription data, prioritizing your privacy and security by not storing personal information or activities."
      })]
    })]
  })
},
u2=({
  setInitialStep:c
})=>{
  const a=_(j=>j.user);
  let s=!1,
  r=!1;
  a?.username_account!==""&&a?.email!==""&&a?.secretKeyID!==""&&a?.token!==""&&a?.username_api===a?.username_account&&a.subscriptionStatus&&a.subscriptionStatus?.trim()!==""?a?.username_current!==""&&a?.username_api!==a?.username_current&&(r=!0):s=!0;
  const g={
    hidden:{
      opacity:0,
      x:20
    },
    visible:j=>({
      opacity:1,x:0,transition:{
        delay:.05*j,duration:.4
      }
    })
  };
  return e.jsxs("div",{
    className:"content-section",children:[e.jsx(u1,{
      currentStep:"accountAPI"
    }),e.jsxs("div",{
      className:"step-wrapper",children:[e.jsx(l.h3,{
        variants:g,initial:"hidden",animate:"visible",custom:0,className:"title-xlg pd-tp-10",children:"Extension Account"
      }),e.jsx(l.p,{
        variants:g,initial:"hidden",animate:"visible",custom:1,className:"description-md mg-tp-5",children:"Enjoy full access for the free during trial."
      }),e.jsx(j1,{
        currentStep:"accountAPI"
      })]
    }),s&&e.jsx(h2,{
      setInitialStep:c
    }),r&&e.jsx(x2,{
      setInitialStep:c
    })]
  })
},
j2=()=>{
  const c=Y(x=>x.freelancerAPI),
  a=G(x=>x.AIModel),
  s=_(x=>x.user),
  r=A1(x=>x.theme),
  [g,j]=u.useState(o1);
  u.useEffect(()=>(chrome.storage.local.get("autoBidHistory",function(x){
    if(x.autoBidHistory){
      const f=JSON.parse(x.autoBidHistory);a1(f,g)||j(d1(f))
    }
  }),chrome.storage.onChanged.addListener((x,f)=>{
    if(f==="local"&&x.autoBidHistory)if(x.autoBidHistory.newValue){
      const C=JSON.parse(x.autoBidHistory.newValue);j(d1(C))
    }
    else j(o1)
  }),()=>{
    chrome.storage.onChanged.removeListener((x,f)=>{
      if(f==="local"&&x.autoBidHistory)if(x.autoBidHistory.newValue){
        const C=JSON.parse(x.autoBidHistory.newValue);j(d1(C))
      }
      else j(o1)
    })
  }),[g]);
  const b=new Date,
  d=s?.subscriptionExpireDate&&X(s?.subscriptionExpireDate.toString());
  let p={
    hasErr:!1,
    errMsg:""
  };
  c&&(c.status>299||c.errMsg!=="")&&(p={
    hasErr:!0,errMsg:c.errMsg!==""?c.errMsg:"Freelancer API Key missing."
  });
  let m={
    hasErr:!1,
    errMsg:""
  };
  a&&(a.status>299||a.errMsg!=="")&&(m={
    hasErr:!0,errMsg:a.errMsg!==""?a.errMsg:"AI API Key missing."
  });
  let y,
  v={
    hasErr:!1,
    errMsg:""
  };
  !s||s.username_account!==""&&s.username_account===s.username_api&&s.username_account===s.username_current?s&&s?.subscriptionStatus!==""&&d&&d<b&&(v={
    hasErr:!0,errMsg:"Subscription Expired."
  }):v={
    hasErr:!0,
    errMsg:"Account setup is required."
  },
  s&&s.subscriptionExpireDate?.toString().trim()!==""&&(y=O1(s.subscriptionExpireDate.toString()));
  const h=s?.freelancer_details?.cover_image?.current_image?.url&&s?.freelancer_details?.cover_image?.current_image?.url?.trim()!==""?"https:"+s.freelancer_details.cover_image.current_image.url:a2;
  return e.jsxs("div",{
    children:[e.jsx("div",{
      className:"lw-col-md-12 lw-col-sm-12 lw-col-xs-12 mg-tp-10",children:e.jsxs("div",{
        className:"dashboard-banner",children:[e.jsx("img",{
          src:h,alt:"Dashboard Banner Background Image",className:"banner-bg"
        }),e.jsxs("div",{
          className:"profile-header",children:[e.jsx("div",{
            className:"img-wrapper",children:e.jsx("img",{
              src:`https:${s.freelancer_details.avatar_cdn
              }`,alt:"Profile"
            })
          }),e.jsxs("div",{
            className:"profile-content-wrapper",children:[e.jsxs("div",{
              className:"profile-header-titles",children:[e.jsx("div",{
                className:"title-wrapper",children:e.jsx("h4",{
                  className:"title-lg",children:s.freelancer_details.public_name
                })
              }),e.jsxs("div",{
                className:"badges-wrapper",children:[s.freelancer_details.status.freelancer_verified_user&&e.jsx($1,{
                  title:"Verified Freelancer",className:"icon color-verified"
                }),s.freelancer_details.preferred_freelancer&&e.jsx(N1,{
                  title:"Preferred Freelancer",className:"icon color-preferred-freelancer"
                }),s.freelancer_details?.corporate?.status&&s.freelancer_details?.corporate?.status==="active"&&e.jsx(H1,{
                  title:"Corporate Freelancer",className:"icon color-company"
                })]
              })]
            }),e.jsxs("div",{
              className:"profile-subheader-details",children:[e.jsxs("a",{
                className:"description-sm",href:`${M1
                }/u/${s.freelancer_details.username
                }`,target:"_blank",children:["@",s.freelancer_details.username]
              }),e.jsxs("div",{
                className:"icons-summary-wrapper",children:[e.jsxs("div",{
                  title:"Overall Rating",className:"icon-summary",children:[e.jsx(Y1,{
                    rating:s.freelancer_details?.reputation.entire_history.overall.toFixed(1),className:"icon"
                  }),e.jsx("span",{
                    className:"description-md",children:s.freelancer_details.reputation.entire_history.overall.toFixed(1)
                  })]
                }),e.jsxs("div",{
                  title:"Number of reviews",className:"icon-summary",children:[e.jsx(_1,{
                    className:"icon color-warning"
                  }),e.jsx("span",{
                    className:"description-md",children:s.freelancer_details.reputation.entire_history.reviews
                  })]
                }),e.jsxs("div",{
                  title:"Percentage of successfully completed jobs",className:"icon-summary",children:[e.jsx(B1,{
                    className:"icon color-verified"
                  }),e.jsxs("span",{
                    className:"description-md",children:[(100*s.freelancer_details.reputation.entire_history.completion_rate).toFixed(0),"%"]
                  })]
                })]
              })]
            })]
          })]
        })]
      })
    }),e.jsxs("div",{
      className:"lw-row all-no-wrap mg-tp-20 mg-bm-10",style:{
        gap:"10px"
      },children:[e.jsxs("div",{
        className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-6",children:[e.jsx("div",{
          className:"options-box-border",children:e.jsx("div",{
            className:"box-wrapper-10",children:e.jsxs("div",{
              className:"card-box",children:[e.jsxs("div",{
                className:"card-heading",children:[e.jsx(w1,{
                  className:"card-img"
                }),e.jsx("button",{
                  onClick:x=>F(x,"membership"),type:"button",className:"btn btn-round btn-white icon-only",title:"Renew Subscription",children:e.jsx(G1,{
                    className:"btn-icon"
                  })
                })]
              }),e.jsx("div",{
                className:"card-content mg-tp-10",children:e.jsxs("div",{
                  children:[e.jsx("h3",{
                    className:"title-xs",children:"Subscription"
                  }),y&&e.jsxs("p",{
                    className:`description-xs ${y&&"color-"+y.status
                    }`,children:[y.msg," ",v.hasErr?e.jsx(m1,{
                      className:"color-warning"
                    }):e.jsx(p1,{
                      className:"color-success"
                    })]
                  })]
                })
              }),v.hasErr&&e.jsx("p",{
                className:"errorMsgBox mg-tp-5",children:v.errMsg
              })]
            })
          })
        }),e.jsx("div",{
          className:"options-box mg-tp-10",children:e.jsx("div",{
            className:"box-wrapper-10",children:e.jsxs("div",{
              className:"card-box",children:[e.jsxs("div",{
                className:"card-heading",children:[e.jsxs("div",{
                  children:[e.jsxs("div",{
                    children:[e.jsx("h3",{
                      className:"title-xs",children:"Auto Bids"
                    }),e.jsx("p",{
                      className:"description-xs",children:"(Last 2 Days)"
                    })]
                  }),e.jsx("p",{
                    className:"title-lg mg-tp-5",children:g.totalAutoBids
                  })]
                }),e.jsx("button",{
                  onClick:x=>F(x,"autobidhistory"),type:"button",className:"btn btn-round btn-white icon-only",title:"Auto Bids Page",children:e.jsx(E1,{
                    className:"btn-icon"
                  })
                })]
              }),e.jsx("div",{
                className:"card-content mg-tp-20",children:g&&e.jsxs(e.Fragment,{
                  children:[e.jsxs("div",{
                    children:[e.jsx("h6",{
                      className:"description-sm",children:"Successful"
                    }),e.jsx("p",{
                      className:"title-lg mg-tp-5",children:g.totalSuccessAutoBids
                    })]
                  }),e.jsxs("div",{
                    children:[e.jsx("h6",{
                      className:"description-sm",children:"Failed"
                    }),e.jsx("p",{
                      className:"title-lg mg-tp-5",children:g.totalFailedAutoBids
                    })]
                  })]
                })
              })]
            })
          })
        })]
      }),e.jsxs("div",{
        className:"lw-col-md-6 lw-col-sm-6 lw-col-xs-6",style:{
          display:"flex",flexDirection:"column"
        },children:[e.jsx("div",{
          className:"options-box-border",children:e.jsx("div",{
            className:"box-wrapper-10",children:e.jsxs("div",{
              className:"card-box",children:[e.jsxs("div",{
                className:"card-heading",children:[e.jsx(N1,{
                  className:"card-img",fill:"#29b2fe"
                }),e.jsx("button",{
                  onClick:x=>F(x,"profile"),type:"button",className:"btn btn-round btn-white icon-only",title:"Modify Freelancer API",children:e.jsx(C1,{
                    className:"btn-icon"
                  })
                })]
              }),e.jsx("div",{
                className:"card-content mg-tp-10",children:s&&s.username_api&&e.jsxs("div",{
                  children:[e.jsx("h4",{
                    className:"title-xs",children:"Freelancer"
                  }),e.jsxs("p",{
                    className:"description-xs",children:["@",s.username_api," ",p.hasErr?e.jsx(m1,{
                      className:"color-warning"
                    }):e.jsx(p1,{
                      className:"color-success"
                    })]
                  })]
                })
              }),p.hasErr&&e.jsx("p",{
                className:"errorMsgBox mg-tp-5",children:p.errMsg
              })]
            })
          })
        }),e.jsx("div",{
          className:"options-box-border mg-tp-10",children:e.jsx("div",{
            className:"box-wrapper-10",children:e.jsxs("div",{
              className:"card-box",children:[e.jsxs("div",{
                className:"card-heading",children:[(a&&a.provider)==="Gemini"&&e.jsx("img",{
                  className:"card-img",src:t2,alt:"Gemini Logo"
                }),(a&&a.provider)==="ChatGPT"&&e.jsx("img",{
                  className:"card-img",src:r2,alt:"ChatGPT Logo"
                }),(a&&a.provider)==="groq"&&e.jsx("img",{
                  className:"card-img",src:i2,alt:"groq Logo"
                }),e.jsx("button",{
                  onClick:x=>F(x,"aimodels"),type:"button",className:"btn btn-round btn-white icon-only",title:"Modify AI API",children:e.jsx(C1,{
                    className:"btn-icon"
                  })
                })]
              }),e.jsx("div",{
                className:"card-content mg-tp-10",children:a&&a.model&&e.jsxs("div",{
                  children:[e.jsx("h4",{
                    className:"title-xs",children:a.provider
                  }),e.jsxs("p",{
                    className:"description-xs",children:[a.model," ",m.hasErr?e.jsx(m1,{
                      className:"color-warning"
                    }):e.jsx(p1,{
                      className:"color-success"
                    })]
                  })]
                })
              }),m.hasErr&&e.jsx("p",{
                className:"errorMsgBox mg-tp-5",children:m.errMsg
              })]
            })
          })
        }),e.jsx("div",{
          style:{
            flex:1,display:"flex",height:"100%",width:"100%",alignItems:"flex-end",justifyContent:"flex-end"
          },children:e.jsxs("svg",{
            fill:r==="theme-dark"?"#eee":"#666",style:{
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
    })]
  })
},
g2=({
  closeInitiaSetuplPage:c
})=>{
  const[a,s]=u.useState("");
  u.useEffect(()=>{
    s("active")
  },[]);
  const r=J({
    agreementCheck:W1().refine(m=>m===!0,{
      message:"Please accept Terms and Conditions to proceed."
    })
  }),
  {
    register:g,
    handleSubmit:j,
    formState:{
      errors:b,
      isValid:d,
      isSubmitting:p
    }
  }
  =q({
    resolver:R(r)
  });
  return e.jsxs("div",{
    className:"content-section",children:[e.jsxs("div",{
      className:"logo-wrapper",children:[e.jsx("div",{
        className:"mainLogo-wrapper",children:e.jsxs("svg",{
          className:`mainLogo ${a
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
      }),e.jsx("h1",{
        className:"main-title",children:e.jsx(S1,{
          startDelay:.5,children:"Freelancer AI Assistant"
        })
      })]
    }),e.jsx("div",{
      className:"waves-wrapper",children:e.jsx(F1,{
        startDelay:1e3,direction:"left"
      })
    }),e.jsxs("form",{
      onSubmit:j(()=>{
        d&&c()
      }),children:[e.jsxs(l.div,{
        initial:{
          opacity:0
        },animate:{
          opacity:1
        },transition:{
          duration:.6,delay:.8
        },className:"inputWrapper pd-tp-5 pd-bm-5 "+(b.agreementCheck?"inputError":""),children:[e.jsxs(l2,{
          ...g("agreementCheck"),disabled:p,id:"agreementCheck",children:[e.jsx("span",{
            children:"Enhance your freelancing with our Chrome extension! Complies with Google and Freelancer.com policies. By using, you agree to our guidelines. Learn more"
          })," ",e.jsx("button",{
            onClick:m=>F(m,"terms"),className:"btn-link",type:"button",children:"here."
          })]
        }),b.agreementCheck&&e.jsx("p",{
          className:"errorMsgInput",children:b.agreementCheck.message
        })]
      }),e.jsxs("div",{
        className:"submitWrapper dual-btn-wrapper mg-tp-15",children:[e.jsx(l.button,{
          initial:{
            opacity:0
          },animate:{
            opacity:1
          },transition:{
            duration:.6,delay:.9
          },onClick:m=>F(m,""),className:"btn btn-border",type:"button",children:"Full Screen"
        }),e.jsxs(l.button,{
          initial:{
            opacity:0
          },animate:{
            opacity:1
          },transition:{
            duration:.6,delay:1
          },className:"btn border-rotate "+(d?"":"disabled"),type:"submit",disabled:p,children:[e.jsx("span",{
            className:"btn-text",children:"Agree"
          }),e.jsx(E,{
            
          })]
        })]
      })]
    })]
  })
},
y2=()=>e.jsxs("div",{
  className:"not-freelancer-popup",children:[e.jsx("h2",{
    className:"title-lg content-center mg-tp-30",children:"No Freelancer Tab Open"
  }),e.jsxs("p",{
    className:"description-md content-center mg-tp-10",children:["Please visit the ",e.jsx("a",{
      className:"btn-link",target:"_blank",href:M1,children:"freelancer"
    })," platform to begin placing your bids."]
  }),e.jsxs("svg",{
    xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 500 500",children:[e.jsxs("g",{
      id:"freepik--background-complete--inject-2",children:[e.jsx("path",{
        d:"M92.64,317.14l-14.84.28-7.51.12c-2.51,0-5,0-7.55,0H62.3v-.45l0-12.63V304h.5l14.95.07c5,0,10,.11,15,.16h.27v.27c0,2.14-.09,4.27-.13,6.38Zm0,0-.15-6.37c0-2.1-.11-4.19-.13-6.26l.28.27c-5,.06-10,.16-15,.17L62.74,305l.5-.5-.05,12.63-.45-.44c2.47,0,4.93,0,7.4.05l7.43.12Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M76,333.07l-14.83.28-7.52.12c-2.51,0-5,0-7.55,0h-.44v-.45l-.06-12.63v-.5h.5L61,320c5,0,10,.12,14.95.17h.27v.27c0,2.14-.08,4.27-.13,6.38Zm0,0-.14-6.37c0-2.1-.11-4.19-.13-6.26l.27.27c-5,.06-10,.16-14.95.17l-14.95.06.5-.5-.05,12.63-.45-.44c2.47,0,4.93,0,7.4.05l7.44.12Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M76,59.71,61.13,60l-7.52.11c-2.51,0-5,0-7.55.06h-.44v-.45l-.06-12.63v-.5h.5L61,46.64c5,0,10,.12,14.95.17h.27v.27c0,2.14-.08,4.27-.13,6.38Zm0,0-.14-6.37c0-2.1-.11-4.19-.13-6.26l.27.27c-5,0-10,.16-14.95.17l-14.95.06.5-.5-.05,12.63-.45-.44c2.47,0,4.93,0,7.4,0l7.44.12Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M453.94,59.71,439.1,60l-7.51.11c-2.51,0-5,0-7.55.06h-.44v-.45l0-12.63v-.5h.5l14.95.06c5,0,10,.12,14.95.17h.27v.27c0,2.14-.09,4.27-.13,6.38Zm0,0-.14-6.37c-.05-2.1-.12-4.19-.14-6.26l.28.27c-5,0-10,.16-14.95.17L424,47.58l.5-.5-.05,12.63-.45-.44c2.47,0,4.93,0,7.4,0l7.43.12Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M437.26,75.64l-14.83.28-7.52.11c-2.51,0-5,0-7.55.06h-.44v-.45L406.86,63v-.5h.5l14.95.06c5,0,10,.12,14.95.17h.28V63c0,2.14-.08,4.27-.13,6.38Zm0,0-.14-6.37c-.05-2.11-.11-4.19-.13-6.26l.27.27c-5,0-10,.16-14.95.17l-14.95.06.5-.5-.05,12.63-.45-.44c2.47,0,4.93,0,7.4,0l7.44.12Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M360.69,223.44l-14.83.28-7.52.11c-2.51,0-5,0-7.54,0h-.45v-.45l-.05-12.64v-.5h.51l14.94.07c5,0,10,.11,14.95.16H361v.27c0,2.14-.08,4.27-.13,6.38Zm0,0-.14-6.38c-.05-2.1-.11-4.18-.13-6.26l.27.28c-5,0-10,.16-14.95.16l-14.94.06.49-.5-.05,12.64-.44-.45c2.46,0,4.92,0,7.39.06l7.44.11Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M344,239.37l-14.83.28-7.51.11c-2.51.05-5,0-7.55.05h-.45v-.45l-.05-12.64v-.5h.5l14.95.07c5,0,10,.11,14.94.16h.28v.27c0,2.14-.09,4.27-.13,6.38Zm0,0-.14-6.38c0-2.1-.11-4.18-.13-6.26l.27.28c-5,.05-10,.16-14.94.16l-14.95.06.5-.5-.06,12.64-.44-.45c2.46,0,4.93,0,7.4.06l7.43.11Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M327.4,223.44l-14.83.28-7.51.11c-2.51,0-5,0-7.55,0h-.45v-.45L297,210.8v-.5h.51l14.94.07c5,0,10,.11,14.95.16h.28v.27c0,2.14-.09,4.27-.13,6.38Zm0,0-.14-6.38c0-2.1-.11-4.18-.13-6.26l.27.28c-5,0-10,.16-14.95.16l-14.94.06.5-.5L298,223.44l-.44-.45c2.46,0,4.92,0,7.4.06l7.43.11Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M453.94,333.07l-14.84.28-7.51.12c-2.51,0-5,0-7.55,0h-.44v-.45l0-12.63v-.5h.5L439,320c5,0,10,.12,14.95.17h.27v.27c0,2.14-.09,4.27-.13,6.38Zm0,0-.14-6.37c-.05-2.1-.12-4.19-.14-6.26l.28.27c-5,.06-10,.16-14.95.17l-14.95.06.5-.5-.05,12.63-.45-.44c2.47,0,4.93,0,7.4.05l7.43.12Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M199.93,97.28l-14.84.28-7.51.11c-2.51,0-5,0-7.55.06h-.44v-.45l-.05-12.63v-.5h.5l14.95.06c5,0,10,.11,15,.17h.27v.27c0,2.14-.09,4.27-.13,6.37Zm0,0-.15-6.37c0-2.11-.11-4.19-.13-6.26l.28.27c-5,0-10,.16-15,.16L170,85.15l.5-.5-.05,12.63-.45-.44c2.47,0,4.93,0,7.4,0l7.43.11Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M423.23,181l5.88-9.49-2.9-1.8a2.67,2.67,0,0,1-1.24-2.5,15.44,15.44,0,0,0,.06-1.67,2.65,2.65,0,0,1,1.38-2.41l3-1.61-5.28-9.85-3,1.62a2.66,2.66,0,0,1-2.77-.18,16,16,0,0,0-1.42-.88,2.66,2.66,0,0,1-1.4-2.41l.11-3.42L404.48,146l-.1,3.43a2.67,2.67,0,0,1-1.56,2.31c-.24.11-.49.24-.73.37s-.48.26-.71.4a2.65,2.65,0,0,1-2.78,0l-2.93-1.81-5.88,9.49,2.91,1.81a2.66,2.66,0,0,1,1.23,2.5,13.1,13.1,0,0,0-.05,1.66,2.68,2.68,0,0,1-1.39,2.41l-3,1.61,5.28,9.85,3-1.62a2.66,2.66,0,0,1,2.77.18,16,16,0,0,0,1.42.88,2.65,2.65,0,0,1,1.4,2.4l-.11,3.43,11.17.35.1-3.43a2.65,2.65,0,0,1,1.55-2.3l.74-.38c.25-.13.49-.26.72-.4a2.67,2.67,0,0,1,2.79,0Zm-9.46-7.05a9.14,9.14,0,1,1,3.75-12.38A9.14,9.14,0,0,1,413.77,173.92Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M101.53,288.51l5.89-9.49-2.91-1.8a2.66,2.66,0,0,1-1.23-2.5,15.45,15.45,0,0,0,0-1.67,2.66,2.66,0,0,1,1.39-2.41l3-1.61-5.28-9.85-3,1.62a2.68,2.68,0,0,1-2.78-.18,13.94,13.94,0,0,0-1.42-.88,2.68,2.68,0,0,1-1.4-2.41l.11-3.42-11.16-.35-.1,3.43a2.67,2.67,0,0,1-1.56,2.32c-.25.11-.49.24-.74.37s-.48.26-.71.4a2.63,2.63,0,0,1-2.77,0L74,258.29l-5.89,9.49L71,269.59a2.64,2.64,0,0,1,1.23,2.5c0,.55-.06,1.1,0,1.66a2.66,2.66,0,0,1-1.39,2.41l-3,1.61,5.28,9.85,3-1.62a2.68,2.68,0,0,1,2.78.18,13.71,13.71,0,0,0,1.41.87,2.68,2.68,0,0,1,1.4,2.41l-.1,3.43,11.16.34.11-3.42a2.66,2.66,0,0,1,1.55-2.31c.25-.11.49-.24.74-.37s.48-.26.71-.41a2.65,2.65,0,0,1,2.79,0Zm-9.45-7.05a9.15,9.15,0,1,1,3.74-12.38A9.14,9.14,0,0,1,92.08,281.46Z",style:{
          fill:"#ebebeb"
        }
      }),e.jsx("path",{
        d:"M215.87,106.74,212,100l-2.08,1.2a1.85,1.85,0,0,1-1.95-.07,11,11,0,0,0-1-.58,1.85,1.85,0,0,1-1-1.65v-2.4h-7.82v2.4a1.87,1.87,0,0,1-1,1.65c-.35.18-.69.37-1,.58a1.85,1.85,0,0,1-2,.07L192,100l-3.91,6.78,2.08,1.2a1.85,1.85,0,0,1,.91,1.72c0,.19,0,.39,0,.58s0,.38,0,.58a1.82,1.82,0,0,1-.9,1.71l-2.09,1.21,3.91,6.78,2.08-1.2a1.85,1.85,0,0,1,1.95.07,11,11,0,0,0,1,.58,1.87,1.87,0,0,1,1,1.65V124h7.82v-2.4a1.85,1.85,0,0,1,1-1.65c.35-.18.68-.37,1-.58a1.85,1.85,0,0,1,1.95-.07l2.08,1.2,3.91-6.78-2.08-1.2a1.85,1.85,0,0,1-.91-1.72c0-.19,0-.39,0-.58s0-.39,0-.58a1.85,1.85,0,0,1,.91-1.72Zm-7.48,3.5a6.41,6.41,0,1,1-6.41-6.41A6.41,6.41,0,0,1,208.39,110.24Z",style:{
          fill:"#ebebeb"
        }
      })]
    }),e.jsxs("g",{
      id:"freepik--Plant--inject-2",children:[e.jsx("path",{
        d:"M88.84,303.84c-13.07,12.79-15.27,32.59-12.51,49.92.07.4.68.29.68-.08,0-3.95-.12-7.86-.11-11.76.07-.17.13-.34.2-.52,3.41-2.48,6.55-5.28,8.49-9.12,2.18-4.29,3-9.14,4.71-13.62.16-.43-.3-.3-.6-.08-8,5.86-10.48,12.17-12.76,20.6a69.79,69.79,0,0,1,1.38-13.13c1.72-8,5.11-15.93,10.86-21.86C89.4,304,89.06,303.61,88.84,303.84Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M91.29,305.33c2.25.08,3.66,3.67,5.41,4.72a1.68,1.68,0,0,0,2.48-.39c1.74-2.42-.64-5.41-2.88-7.09,1.6.66,2.93,1.82,4.65,2.15a1.64,1.64,0,0,0,2.11-1.26c.76-3.31-3.39-4.77-6.23-4.84,1.38-1,5.33-3.57,3.23-4.85s-6.76,2.44-8.27,3.67c-2.23,1.8-4.88,4.5-5,7.32C86.68,308.05,89.56,306,91.29,305.33Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M91.29,305.33c2.25.08,3.66,3.67,5.41,4.72a1.68,1.68,0,0,0,2.48-.39c1.74-2.42-.64-5.41-2.88-7.09,1.6.66,2.93,1.82,4.65,2.15a1.64,1.64,0,0,0,2.11-1.26c.76-3.31-3.39-4.77-6.23-4.84,1.38-1,5.33-3.57,3.23-4.85s-6.76,2.44-8.27,3.67c-2.23,1.8-4.88,4.5-5,7.32C86.68,308.05,89.56,306,91.29,305.33Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M90.64,305.89c2.88-1.31,8.4.57,8.87-.52.95-2.21-3.46-3.73-5.85-4,2.2-.59,6.4-1.54,6.27-3.65-.16-2.59-6.44-.36-9.63,2.08-4,3.07-4,6-3.32,6.63C87.89,307.22,90.17,306.1,90.64,305.89Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M59.07,302.57c13.55,12.29,16.49,32,14.4,49.42-.06.39-.67.31-.68-.06-.15-3.95-.18-7.86-.34-11.75-.08-.18-.15-.34-.22-.52-3.51-2.35-6.75-5-8.83-8.79-2.35-4.21-3.39-9-5.23-13.43-.17-.42.29-.32.6-.11,8.17,5.56,10.94,11.77,13.54,20.11a71.38,71.38,0,0,0-1.88-13.07c-2-7.93-5.72-15.72-11.69-21.44C58.52,302.71,58.84,302.36,59.07,302.57Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M56.68,304.16c-2.25.16-3.52,3.8-5.23,4.92a1.68,1.68,0,0,1-2.49-.3c-1.83-2.35.43-5.43,2.61-7.19-1.58.72-2.86,1.93-4.57,2.32a1.62,1.62,0,0,1-2.15-1.18c-.89-3.27,3.2-4.9,6-5.07-1.41-.91-5.46-3.36-3.41-4.72s6.85,2.18,8.41,3.35c2.29,1.71,5,4.31,5.25,7.12C61.38,306.7,58.43,304.78,56.68,304.16Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M56.68,304.16c-2.25.16-3.52,3.8-5.23,4.92a1.68,1.68,0,0,1-2.49-.3c-1.83-2.35.43-5.43,2.61-7.19-1.58.72-2.86,1.93-4.57,2.32a1.62,1.62,0,0,1-2.15-1.18c-.89-3.27,3.2-4.9,6-5.07-1.41-.91-5.46-3.36-3.41-4.72s6.85,2.18,8.41,3.35c2.29,1.71,5,4.31,5.25,7.12C61.38,306.7,58.43,304.78,56.68,304.16Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M57.35,304.69c-2.93-1.2-8.37.89-8.88-.18-1-2.18,3.31-3.86,5.68-4.25-2.21-.51-6.45-1.29-6.4-3.41.06-2.59,6.43-.61,9.7,1.71,4.13,2.92,4.21,5.88,3.57,6.5C60.15,305.91,57.83,304.88,57.35,304.69Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M72.93,335a132.49,132.49,0,0,0,4.2,19.42.49.49,0,0,0,1-.19c-.89-6-2.51-11.86-3.4-17.85a89.21,89.21,0,0,1-1-18.32c.57-10.09,3.31-20.83,9.89-28.72.14-.19-.16-.45-.31-.28C70,304.46,72.13,323.3,72.15,325c-1.87-6.36-3.79-13.65-10.85-20.13-.31-.28-.54-.15-.49.33,1.26,11.8,4.54,18,11.38,24.27C72.39,331.33,72.63,333.19,72.93,335Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M83.65,291.14c2.37-1.06,5.64,2,8,2.17A1.94,1.94,0,0,0,94,291.66c.59-3.39-3.39-5.3-6.56-5.9,2-.13,4,.41,5.92-.12a1.87,1.87,0,0,0,1.54-2.37C94,279.46,89,280,86,281.38c.94-1.69,3.73-6.38.91-6.65s-5.79,5.93-6.74,8c-1.4,3-2.79,7.12-1.48,10.09C80.23,296.27,82.2,292.72,83.65,291.14Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M83.65,291.14c2.37-1.06,5.64,2,8,2.17A1.94,1.94,0,0,0,94,291.66c.59-3.39-3.39-5.3-6.56-5.9,2-.13,4,.41,5.92-.12a1.87,1.87,0,0,0,1.54-2.37C94,279.46,89,280,86,281.38c.94-1.69,3.73-6.38.91-6.65s-5.79,5.93-6.74,8c-1.4,3-2.79,7.12-1.48,10.09C80.23,296.27,82.2,292.72,83.65,291.14Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M83.25,292c2.33-2.8,9-3.63,8.94-5-.12-2.77-5.47-2.13-8.09-1.23,2-1.73,5.86-4.82,4.67-6.95-1.47-2.6-6.88,2.87-9,7-2.61,5.21-1.09,8.28-.1,8.56C81.07,294.81,82.87,292.5,83.25,292Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M64.25,338.58,58.44,383H93.81c-.72-3.93-7.31-44.46-7.31-44.46Z",style:{
          fill:"#407BFF"
        }
      })]
    }),e.jsx("g",{
      id:"freepik--Floor--inject-2",children:e.jsx("polygon",{
        points:"43.37 383.14 95.03 382.9 146.69 382.81 250 382.64 353.31 382.81 404.97 382.9 456.63 383.14 404.97 383.39 353.31 383.48 250 383.64 146.69 383.48 95.03 383.39 43.37 383.14",className:"svg-color-text"
      })
    }),e.jsx("g",{
      id:"freepik--Shadow--inject-2",children:e.jsx("ellipse",{
        cx:250,cy:"449.04",rx:"149.06",ry:"21.08",style:{
          fill:"#ebebeb"
        }
      })
    }),e.jsxs("g",{
      id:"freepik--404-error--inject-2",children:[e.jsx("path",{
        d:"M157.57,227.67l-6.21-24.43-49,12.47-6.48-25.5L135,100.89,154.47,96l18.9,74.36,15.69-4L195.59,192l-15.69,4,6.2,24.43ZM124,182.87l24.26-6.17-8-31.56Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M298,146.12a65.58,65.58,0,0,1-3.68,22.35,55.48,55.48,0,0,1-10.12,17.67A45.82,45.82,0,0,1,269,197.73a43.91,43.91,0,0,1-19,4.14,44.54,44.54,0,0,1-19.14-4.14,45.75,45.75,0,0,1-15.27-11.59,54.17,54.17,0,0,1-10-17.67A66.82,66.82,0,0,1,202,146.12a66.84,66.84,0,0,1,3.59-22.36,54.22,54.22,0,0,1,10-17.66,46.68,46.68,0,0,1,15.27-11.68A43.74,43.74,0,0,1,250,90.19a43.12,43.12,0,0,1,19,4.23,46.76,46.76,0,0,1,15.18,11.68,55.54,55.54,0,0,1,10.12,17.66A65.6,65.6,0,0,1,298,146.12Zm-29.62,0q0-12.88-5.15-20.88t-13.25-8q-8.46,0-13.52,8t-5.06,20.88q0,12.88,5.06,20.79T250,174.82q8.1,0,13.25-7.91T268.4,146.12Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M350.84,223l4-24.88L304.93,190l4.21-26,71.5-66.33,19.8,3.21-12.27,75.74,16,2.59-4.23,26.15-16-2.59-4,24.88Zm-13-54.47,24.7,4,5.21-32.15Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M208.68,72.46A13,13,0,0,1,203,71.23a13.94,13.94,0,0,1-4.4-3.27,15.19,15.19,0,0,1-3.86-10,14.37,14.37,0,0,1,1.07-5.5,15.16,15.16,0,0,1,2.95-4.64,13.94,13.94,0,0,1,4.46-3.21,13.18,13.18,0,0,1,5.62-1.19,12.56,12.56,0,0,1,5.67,1.27A14.22,14.22,0,0,1,218.85,48a15.11,15.11,0,0,1,2.83,4.69,14.67,14.67,0,0,1,0,10.8,14.91,14.91,0,0,1-2.91,4.61,13.89,13.89,0,0,1-4.44,3.19A13.31,13.31,0,0,1,208.68,72.46Zm-8.33-14.54a11.38,11.38,0,0,0,.57,3.59,9.53,9.53,0,0,0,1.64,3.07,7.91,7.91,0,0,0,2.62,2.14,7.57,7.57,0,0,0,3.54.81,7.41,7.41,0,0,0,3.57-.83,8.1,8.1,0,0,0,2.63-2.2,9.68,9.68,0,0,0,1.61-3.09,11.31,11.31,0,0,0,0-7.09,10,10,0,0,0-1.65-3.07,8,8,0,0,0-2.63-2.12,8.16,8.16,0,0,0-7.09,0,8,8,0,0,0-2.63,2.18,9.85,9.85,0,0,0-1.59,3.07A11.63,11.63,0,0,0,200.35,57.92Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M236.23,72.66a11.48,11.48,0,0,1-4.65-.89,10.34,10.34,0,0,1-3.49-2.4,10.68,10.68,0,0,1-2.21-3.49,11.9,11.9,0,0,1,0-8.37A10.68,10.68,0,0,1,228.09,54a10.34,10.34,0,0,1,3.49-2.4,11.48,11.48,0,0,1,4.65-.89,11.33,11.33,0,0,1,4.62.89,10.36,10.36,0,0,1,3.47,2.4,10.68,10.68,0,0,1,2.21,3.49,11.9,11.9,0,0,1,0,8.37,10.94,10.94,0,0,1-2.18,3.49,10.3,10.3,0,0,1-3.48,2.4A11.46,11.46,0,0,1,236.23,72.66Zm-5.54-10.94a7.2,7.2,0,0,0,.43,2.56,6.2,6.2,0,0,0,1.17,2A5.1,5.1,0,0,0,234,67.59a5.31,5.31,0,0,0,4.37,0,5.1,5.1,0,0,0,1.75-1.31,6.4,6.4,0,0,0,1.18-2,7.61,7.61,0,0,0,.42-2.59,7.48,7.48,0,0,0-.42-2.54,6.4,6.4,0,0,0-1.18-2,5.1,5.1,0,0,0-1.75-1.31,5.17,5.17,0,0,0-2.18-.47,4.92,4.92,0,0,0-2.19.49,5.42,5.42,0,0,0-1.75,1.33,6.2,6.2,0,0,0-1.17,2A7.26,7.26,0,0,0,230.69,61.72Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M263.61,72.66a8.34,8.34,0,0,1-4.36-1.11,7.86,7.86,0,0,1-2.91-3V80.86h-5.41V51.09h4.73v3.64a8.58,8.58,0,0,1,3-2.93A8.42,8.42,0,0,1,263,50.73a9.1,9.1,0,0,1,4,.87,9.93,9.93,0,0,1,3.13,2.34,11,11,0,0,1,2.06,3.47,11.94,11.94,0,0,1,.74,4.22,13.59,13.59,0,0,1-.68,4.33,11.11,11.11,0,0,1-1.92,3.51,8.82,8.82,0,0,1-2.93,2.34A8.14,8.14,0,0,1,263.61,72.66Zm-1.81-4.6a4.89,4.89,0,0,0,2.24-.53,5.45,5.45,0,0,0,1.75-1.41,6.55,6.55,0,0,0,1.14-2.06,7.37,7.37,0,0,0,.4-2.43,7,7,0,0,0-.44-2.48,6.19,6.19,0,0,0-1.24-2,5.65,5.65,0,0,0-1.86-1.33,5.42,5.42,0,0,0-2.32-.49,4.94,4.94,0,0,0-1.57.27,5.52,5.52,0,0,0-1.5.74,6.61,6.61,0,0,0-1.23,1.13,4.85,4.85,0,0,0-.83,1.42v5a7.34,7.34,0,0,0,2.22,3A5.13,5.13,0,0,0,261.8,68.06Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M284.54,72.66a16.21,16.21,0,0,1-5.21-.85A12.69,12.69,0,0,1,275,69.39L277,66a17.91,17.91,0,0,0,3.78,2.08,10.19,10.19,0,0,0,3.66.7,4.66,4.66,0,0,0,2.54-.6,2,2,0,0,0,.93-1.74,1.73,1.73,0,0,0-1.09-1.65,23.75,23.75,0,0,0-3.55-1.22c-1.38-.37-2.55-.74-3.52-1.09a8.78,8.78,0,0,1-2.34-1.19,4,4,0,0,1-1.29-1.53,4.91,4.91,0,0,1-.41-2.08,6.54,6.54,0,0,1,.63-2.91,6.26,6.26,0,0,1,1.76-2.2,8.13,8.13,0,0,1,2.64-1.4,10.86,10.86,0,0,1,3.29-.48,14.43,14.43,0,0,1,4.47.68,10.79,10.79,0,0,1,3.81,2.23l-2.18,3.27A12.59,12.59,0,0,0,287,55.09a8.49,8.49,0,0,0-3-.57,4.33,4.33,0,0,0-2.3.57,2,2,0,0,0-.93,1.82,1.85,1.85,0,0,0,.22.93,1.94,1.94,0,0,0,.71.64,7.15,7.15,0,0,0,1.27.55c.53.17,1.18.36,2,.54,1.46.38,2.7.76,3.74,1.14A9.69,9.69,0,0,1,291.18,62a4.59,4.59,0,0,1,1.46,1.67A5.2,5.2,0,0,1,293.1,66a5.91,5.91,0,0,1-2.3,4.91A10,10,0,0,1,284.54,72.66Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M297.67,61.47V43.29h5.41V61.47Zm0,10.79v-6.1h5.41v6.1Z",className:"svg-color-text"
      })]
    }),e.jsxs("g",{
      id:"freepik--Robot--inject-2",children:[e.jsx("rect",{
        x:"235.09",y:"313.85",width:"35.51",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"235.09",y:"317.63",width:"35.51",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"235.09",y:"321.42",width:"35.51",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"235.09",y:"325.21",width:"35.51",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"235.09",y:329,width:"35.51",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"218.46",y:"404.59",width:"67.52",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"218.46",y:"408.38",width:"67.52",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"218.46",y:"412.17",width:"67.52",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"218.46",y:"415.96",width:"67.52",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("rect",{
        x:"218.46",y:"419.75",width:"67.52",height:"2.91",style:{
          fill:"#37474f"
        }
      }),e.jsx("path",{
        d:"M188.83,289.8c0-.39-14.77-5.36-14.77-5.36l.87-50.88,19.64-4.22Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M188.83,289.8c0-.39-14.77-5.36-14.77-5.36l.87-50.88,19.64-4.22Z",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M324.49,309.77c.1-.38,15.72.06,15.72.06l16.69-48.08-17-10.71Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M324.49,309.77c.1-.38,15.72.06,15.72.06l16.69-48.08-17-10.71Z",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M186,308.54s5.49-82.3,10.31-109.38c0,0,99.42,7.52,153.09,28,0,0-27.67,96.12-29.1,100.89C320.28,328.09,250.27,314.3,186,308.54Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M274.72,210.15q-2.42,14.86-4.94,29.72l-5.13,29.67-.27-.41L297.69,277l16.64,4,16.61,4.11-16.7-3.74-16.69-3.81-33.34-7.79-.34-.08.06-.34,5.31-29.65Q271.91,225,274.72,210.15Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M271.07,215.8a2,2,0,0,1-1.75,1.94,2,2,0,0,1-1.46-.48,2,2,0,0,1-.66-1.46,2,2,0,0,1,.66-1.46,1.94,1.94,0,0,1,3.21,1.46Zm0,0a1.6,1.6,0,0,0-.55-1.19,1.57,1.57,0,1,0,0,2.39A1.64,1.64,0,0,0,271.07,215.8Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M269.32,228.05a1.93,1.93,0,0,1-1.74,1.93,1.92,1.92,0,0,1-2.12-1.93,1.94,1.94,0,0,1,.65-1.46,2,2,0,0,1,1.47-.48A2,2,0,0,1,269.32,228.05Zm0,0a1.6,1.6,0,0,0-.55-1.2,1.57,1.57,0,0,0-1.19-.36,1.57,1.57,0,0,0,0,3.12,1.56,1.56,0,0,0,1.74-1.56Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M267.17,241a1.93,1.93,0,0,1-1.74,1.93,2,2,0,0,1-1.47-3.4,2,2,0,0,1,1.47-.47A1.94,1.94,0,0,1,267.17,241Zm0,0a1.6,1.6,0,0,0-.55-1.2,1.57,1.57,0,0,0-1.19-.36,1.57,1.57,0,0,0,0,3.12,1.62,1.62,0,0,0,1.19-.37A1.56,1.56,0,0,0,267.17,241Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M265,253.93a1.94,1.94,0,0,1-1.74,1.93,1.94,1.94,0,1,1,0-3.87A1.94,1.94,0,0,1,265,253.93Zm0,0a1.6,1.6,0,0,0-.55-1.2,1.57,1.57,0,0,0-1.19-.36,1.57,1.57,0,0,0,0,3.12,1.62,1.62,0,0,0,1.19-.37A1.6,1.6,0,0,0,265,253.93Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M272.35,274.56a1.94,1.94,0,1,1-1.75-1.93A1.94,1.94,0,0,1,272.35,274.56Zm0,0a1.64,1.64,0,0,0-.55-1.2,1.62,1.62,0,0,0-1.2-.36,1.57,1.57,0,1,0,1.2,2.76A1.64,1.64,0,0,0,272.35,274.56Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M284.56,277.54a1.94,1.94,0,0,1-3.21,1.46,1.94,1.94,0,0,1,0-2.92,2,2,0,0,1,1.46-.47A1.93,1.93,0,0,1,284.56,277.54Zm0,0a1.6,1.6,0,0,0-.55-1.2,1.62,1.62,0,0,0-1.2-.36,1.57,1.57,0,1,0,1.2,2.76A1.6,1.6,0,0,0,284.56,277.54Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M296.77,280.52a1.93,1.93,0,0,1-3.2,1.46,2,2,0,0,1-.66-1.46,1.94,1.94,0,0,1,.65-1.46,2,2,0,0,1,1.47-.47A1.93,1.93,0,0,1,296.77,280.52Zm0,0a1.59,1.59,0,0,0-.54-1.2A1.64,1.64,0,0,0,295,279a1.57,1.57,0,0,0,0,3.12,1.63,1.63,0,0,0,1.2-.36A1.59,1.59,0,0,0,296.77,280.52Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M309,283.5a1.94,1.94,0,0,1-3.21,1.46,2,2,0,0,1-.66-1.46,2,2,0,0,1,.66-1.46,2,2,0,0,1,1.46-.48A2,2,0,0,1,309,283.5Zm0,0a1.64,1.64,0,0,0-.55-1.2,1.57,1.57,0,1,0-1.2,2.76,1.62,1.62,0,0,0,1.2-.36A1.64,1.64,0,0,0,309,283.5Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M321.2,286.61a2,2,0,0,1-1.89,1.79,2,2,0,0,1-1.43-.58,1.95,1.95,0,0,1,.23-2.91,1.92,1.92,0,0,1,1.49-.36A2,2,0,0,1,321.2,286.61Zm0,0a1.6,1.6,0,0,0-.46-1.23,1.57,1.57,0,1,0-.18,2.38A1.6,1.6,0,0,0,321.2,286.61Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M262.87,266.86a1.94,1.94,0,0,1-1.74,1.94,2.05,2.05,0,0,1-1.47-.47,1.94,1.94,0,0,1,1.47-3.4A1.94,1.94,0,0,1,262.87,266.86Zm0,0a1.6,1.6,0,0,0-.55-1.19,1.57,1.57,0,1,0,0,2.39A1.6,1.6,0,0,0,262.87,266.86Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("circle",{
        cx:"223.43",cy:"267.31",r:"28.23",transform:"translate(-121.44 217.93) rotate(-41.96)",style:{
          opacity:"0.2"
        }
      }),e.jsx("circle",{
        cx:"223.43",cy:"267.31",r:"22.64",transform:"translate(-105.66 381.64) rotate(-69.27)",className:"svg-color-text"
      }),e.jsx("rect",{
        x:"216.31",y:"258.54",width:"5.36",height:"5.36",transform:"translate(44.59 -31.66) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"211.87",y:"252.39",width:"5.36",height:"5.36",transform:"translate(43.55 -31.03) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"233.04",y:"255.82",width:"5.36",height:"5.36",transform:"translate(44.37 -34.37) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"208.46",y:"273.44",width:"5.36",height:"5.36",transform:"translate(46.87 -30.21) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"229.63",y:"276.87",width:"5.36",height:"5.36",transform:"translate(47.7 -33.55) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"214.61",y:269,width:"5.36",height:"5.36",transform:"translate(46.24 -31.25) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"220.75",y:"264.63",width:"5.36",height:"5.36",transform:"translate(45.62 -32.29) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"226.89",y:"260.25",width:"5.36",height:"5.36",transform:"translate(45 -33.33) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"225.2",y:"270.72",width:"5.36",height:"5.36",transform:"translate(46.66 -32.93) rotate(9.2)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("circle",{
        cx:"299.19",cy:"279.14",r:"28.23",transform:"translate(-106.35 333.63) rotate(-50.67)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("circle",{
        cx:"299.19",cy:"279.14",r:"28.23",transform:"translate(-106.35 333.63) rotate(-50.67)",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M326.66,285.67c-.13.56-.28,1.09-.44,1.63l-55-11.74c.13-1,.3-2,.53-2.95a28.24,28.24,0,1,1,54.94,13.06Z",style:{
          opacity:"0.2"
        }
      }),e.jsx("circle",{
        cx:"299.19",cy:"279.14",r:"22.64",transform:"translate(-84.49 136.92) rotate(-22.68)",className:"svg-color-text"
      }),e.jsx("rect",{
        x:"296.51",y:"265.8",width:"5.36",height:"26.69",transform:"translate(72.65 -61.61) rotate(13.37)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M328.3,285.14,270.5,271.4a29.71,29.71,0,0,1,57.8,13.74Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M328.3,285.14,270.5,271.4a29.71,29.71,0,0,1,57.8,13.74Z",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M250.07,295.92a10.51,10.51,0,0,1,2.61-6.35,7.67,7.67,0,0,1,3.07-2.07,8.66,8.66,0,0,1,3.7-.41,6.9,6.9,0,0,1,5.8,4.33,11.49,11.49,0,0,1,.59,6.85,18,18,0,0,0-2-6.14,5.88,5.88,0,0,0-4.61-3.06,7.06,7.06,0,0,0-5.49,1.61A14.78,14.78,0,0,0,250.07,295.92Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M193.72,238.34c.23-3,.57-6,.86-9s.65-6,1-9,.74-6,1.12-9,.81-6,1.22-9l.1-.8.81.05q9.78.61,19.51,1.61c3.24.33,6.48.71,9.72,1.12s6.47.9,9.68,1.48l-19.52-1.2-19.49-1.27.91-.74c-.44,3-.85,6-1.32,9s-.92,6-1.42,8.95-1,5.95-1.52,8.93S194.33,235.38,193.72,238.34Z",style:{
          fill:"#fff"
        }
      }),e.jsx("path",{
        d:"M198.41,261.16a24.55,24.55,0,0,1,4.52-10.09c.55-.76,1.18-1.46,1.78-2.18s1.33-1.33,2-2,1.47-1.18,2.22-1.75,1.58-1,2.39-1.52,1.71-.83,2.57-1.22l2.68-.93,2.78-.57c.93-.14,1.87-.17,2.81-.24A27.3,27.3,0,0,1,233,242.76a38.59,38.59,0,0,0-10.78-.72,25.22,25.22,0,0,0-10.07,3.13,29.14,29.14,0,0,0-8.18,6.75A33.21,33.21,0,0,0,198.41,261.16Z",style:{
          fill:"#fff"
        }
      }),e.jsx("path",{
        d:"M276.29,268.78a24.78,24.78,0,0,1,5.86-9.37c.65-.67,1.37-1.28,2.07-1.91s1.5-1.13,2.26-1.69,1.61-1,2.44-1.43,1.71-.8,2.58-1.17,1.8-.59,2.7-.86l2.79-.55,2.83-.18c.94,0,1.88.1,2.82.16a27.19,27.19,0,0,1,10.47,3.56,38.91,38.91,0,0,0-10.58-2.2,25.25,25.25,0,0,0-10.4,1.71,29.45,29.45,0,0,0-9,5.55A33.57,33.57,0,0,0,276.29,268.78Z",style:{
          fill:"#fff"
        }
      }),e.jsx("path",{
        d:"M189.14,359.25c-7.23,0-23.06-1.62-33.25-14.72-13-16.76-8.32-48.92-8.12-50.28l5.66.86c0,.31-4.54,31.09,7,45.9,11.26,14.48,31.69,12.41,31.89,12.38l.65,5.69C192.72,359.1,191.32,359.25,189.14,359.25Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M189.14,359.25c-7.23,0-23.06-1.62-33.25-14.72-13-16.76-8.32-48.92-8.12-50.28l5.66.86c0,.31-4.54,31.09,7,45.9,11.26,14.48,31.69,12.41,31.89,12.38l.65,5.69C192.72,359.1,191.32,359.25,189.14,359.25Z",style:{
          fill:"#fff",opacity:"0.4"
        }
      }),e.jsx("path",{
        d:"M155.1,299a19,19,0,0,1-3.16-.25c-9.55-1.55-13.77-7.26-15.64-11.78S134,277,135,270.68l12.1,2c-.63,3.89-.44,7.32.52,9.65.69,1.66,2,3.66,6.26,4.35,1.94.31,4,.15,6.23-3.16a22.84,22.84,0,0,0,3.06-8.23l12.11,2a35.47,35.47,0,0,1-5,13C166.56,296,161.22,299,155.1,299Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M201.1,375.63c0-.26-10.26-1.89-10.26-1.89l-5-33.41,12.39-4.9Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M201.1,375.63c0-.26-10.26-1.89-10.26-1.89l-5-33.41,12.39-4.9Z",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M302.3,375.69c0-.26,10.29-1.66,10.29-1.66l5.71-33.29L306,335.57Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M302.3,375.69c0-.26,10.29-1.66,10.29-1.66l5.71-33.29L306,335.57Z",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M196.84,328s82.79-3.53,110.75,1.13c0,0-8.21,80.1-8.65,81.66,0,0-82.36-.23-95.23,0C203.71,410.74,196.74,357.47,196.84,328Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M222,349.91s45.19-1.79,60.46.56c0,0-4.49,40.39-4.73,41.18,0,0-45-.11-52,0C225.74,391.65,222.65,364,222,349.91Z",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M228.16,391.63l-2.43,0S222.65,364,222,349.9l2.83-.1Z",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M241.49,359.87a4.81,4.81,0,1,0,3.14,6A4.81,4.81,0,0,0,241.49,359.87Zm2.58,5.86a4.22,4.22,0,1,1-2.75-5.3A4.22,4.22,0,0,1,244.07,365.73Zm-2.58-5.86a4.81,4.81,0,1,0,3.14,6A4.81,4.81,0,0,0,241.49,359.87Zm2.58,5.86a4.22,4.22,0,1,1-2.75-5.3A4.22,4.22,0,0,1,244.07,365.73Zm-2.58-5.86a4.81,4.81,0,1,0,3.14,6A4.81,4.81,0,0,0,241.49,359.87Zm2.58,5.86a4.22,4.22,0,1,1-2.75-5.3A4.22,4.22,0,0,1,244.07,365.73Zm-1-10.94a10.13,10.13,0,1,0,6.61,12.71A10.14,10.14,0,0,0,243.1,354.79Zm2.25,11.34a5.56,5.56,0,1,1-3.63-7A5.57,5.57,0,0,1,245.35,366.13Zm-.72-.23a4.81,4.81,0,1,0-6,3.14A4.8,4.8,0,0,0,244.63,365.9Zm-.56-.17a4.22,4.22,0,1,1-2.75-5.3A4.22,4.22,0,0,1,244.07,365.73Zm-2.58-5.86a4.81,4.81,0,1,0,3.14,6A4.81,4.81,0,0,0,241.49,359.87Zm2.58,5.86a4.22,4.22,0,1,1-2.75-5.3A4.22,4.22,0,0,1,244.07,365.73Zm-2.58-5.86a4.81,4.81,0,1,0,3.14,6A4.81,4.81,0,0,0,241.49,359.87Zm2.58,5.86a4.22,4.22,0,1,1-2.75-5.3A4.22,4.22,0,0,1,244.07,365.73Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"238.99 374.31 235.27 373.13 234.65 375.83 237.95 376.87 238.99 374.31",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"232.31 370.82 230.51 367.37 228.16 368.83 229.76 371.91 232.31 370.82",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"230.05 363.64 231.22 359.93 228.53 359.3 227.48 362.61 230.05 363.64",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"233.53 356.96 236.99 355.17 235.52 352.82 232.45 354.42 233.53 356.96",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"240.71 354.7 244.43 355.88 245.05 353.18 241.75 352.14 240.71 354.7",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"247.39 358.18 249.19 361.64 251.54 360.18 249.94 357.1 247.39 358.18",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"249.65 365.37 248.48 369.08 251.18 369.71 252.22 366.4 249.65 365.37",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"246.17 372.04 242.72 373.84 244.18 376.19 247.25 374.59 246.17 372.04",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M257.84,374a3.24,3.24,0,1,0,.94,4.48A3.24,3.24,0,0,0,257.84,374Zm.61,4.26a2.84,2.84,0,1,1-.83-3.93A2.84,2.84,0,0,1,258.45,378.27Zm-.61-4.26a3.24,3.24,0,1,0,.94,4.48A3.24,3.24,0,0,0,257.84,374Zm.61,4.26a2.84,2.84,0,1,1-.83-3.93A2.84,2.84,0,0,1,258.45,378.27Zm-.61-4.26a3.24,3.24,0,1,0,.94,4.48A3.24,3.24,0,0,0,257.84,374Zm.61,4.26a2.84,2.84,0,1,1-.83-3.93A2.84,2.84,0,0,1,258.45,378.27Zm1.34-7.26a6.82,6.82,0,1,0,2,9.44A6.82,6.82,0,0,0,259.79,371Zm-.59,7.75a3.74,3.74,0,1,1-1.09-5.17A3.74,3.74,0,0,1,259.2,378.76Zm-.42-.27a3.23,3.23,0,1,0-4.48.95A3.25,3.25,0,0,0,258.78,378.49Zm-.33-.22a2.84,2.84,0,1,1-.83-3.93A2.84,2.84,0,0,1,258.45,378.27Zm-.61-4.26a3.24,3.24,0,1,0,.94,4.48A3.24,3.24,0,0,0,257.84,374Zm.61,4.26a2.84,2.84,0,1,1-.83-3.93A2.84,2.84,0,0,1,258.45,378.27Zm-.61-4.26a3.24,3.24,0,1,0,.94,4.48A3.24,3.24,0,0,0,257.84,374Zm.61,4.26a2.84,2.84,0,1,1-.83-3.93A2.84,2.84,0,0,1,258.45,378.27Z",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"253.6 382.92 251.4 381.49 250.51 383.12 252.47 384.39 253.6 382.92",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"249.9 379.45 249.36 376.89 247.57 377.41 248.05 379.7 249.9 379.45",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"249.73 374.39 251.16 372.19 249.53 371.3 248.25 373.25 249.73 374.39",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"253.2 370.69 255.76 370.14 255.24 368.36 252.95 368.84 253.2 370.69",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"258.26 370.52 260.46 371.95 261.35 370.31 259.4 369.04 258.26 370.52",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"261.96 373.98 262.51 376.55 264.29 376.02 263.81 373.74 261.96 373.98",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"262.13 379.05 260.7 381.25 262.33 382.14 263.61 380.18 262.13 379.05",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"258.67 382.75 256.1 383.29 256.63 385.08 258.91 384.6 258.67 382.75",style:{
          fill:"#dbdbdb"
        }
      }),e.jsx("polygon",{
        points:"305.59 401.41 308.78 402.01 317.88 340.38 314.25 339.71 305.59 401.41",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M277.72,391.65l4.73-41.18,31.8-10.76s-8.66,62.37-8.66,61.7Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M277.72,391.65l4.73-41.18,31.8-10.76s-8.66,62.37-8.66,61.7Z",style:{
          fill:"#fff",opacity:"0.4"
        }
      }),e.jsx("path",{
        d:"M200.64,352.14c-.52-3.41-.8-6.85-1-10.29-.1-1.72-.14-3.45-.18-5.17s-.06-3.45,0-5.18v-.45l.44,0c6.32-.34,12.63-.76,19-1s12.64-.6,19-.8c-6.31.57-12.61,1.06-18.92,1.52s-12.63.84-18.94,1.27l.46-.47,0,5.15.06,5.15c0,1.72,0,3.44.09,5.15Z",style:{
          fill:"#fff"
        }
      }),e.jsx("path",{
        d:"M286.88,351.08q3-1.41,6-2.61t6.12-2.32c2.06-.7,4.13-1.39,6.24-2a57.54,57.54,0,0,1,6.39-1.49l.53-.09-.09.51c-.5,2.67-1,5.33-1.64,8,.23-2.71.56-5.41.9-8.1l.44.43c-2.1.5-4.18,1.08-6.26,1.7s-4.15,1.27-6.21,1.94Z",style:{
          fill:"#fff"
        }
      }),e.jsx("polygon",{
        points:"214.4 328.12 214.94 338.42 215.4 348.72 216.19 369.33 216.81 389.94 217.06 400.25 217.23 410.57 216.69 400.27 216.24 389.96 215.44 369.36 214.82 348.74 214.57 338.43 214.4 328.12",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M211.45,334.33a1.93,1.93,0,0,1-2.85,2.07,2,2,0,0,1-.94-1.31,2,2,0,0,1,.36-1.56,2,2,0,0,1,1.34-.75A1.94,1.94,0,0,1,211.45,334.33Zm0,0a1.56,1.56,0,1,0-.3,1.28A1.56,1.56,0,0,0,211.45,334.33Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M212.16,346.68a2,2,0,0,1-1.33,2.24,1.93,1.93,0,0,1-2.46-1.48,2,2,0,0,1,.36-1.56,2,2,0,0,1,1.34-.75A1.94,1.94,0,0,1,212.16,346.68Zm0,0a1.54,1.54,0,0,0-2-1.18,1.57,1.57,0,1,0,2,1.18Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M212.61,359.79a2,2,0,0,1-1.33,2.24,2,2,0,0,1-1.52-.17,2,2,0,0,1-.94-1.31,2,2,0,0,1,.36-1.56,1.93,1.93,0,0,1,3.43.8Zm0,0a1.54,1.54,0,0,0-2-1.18,1.57,1.57,0,1,0,2,1.18Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M213.06,372.9a2,2,0,0,1-1.33,2.24,2,2,0,0,1-2.46-1.48,2,2,0,0,1,.36-1.56,1.93,1.93,0,0,1,3.43.8Zm0,0a1.6,1.6,0,0,0-.77-1.07,1.66,1.66,0,0,0-1.25-.12,1.57,1.57,0,0,0,.62,3.06,1.61,1.61,0,0,0,1.1-.59A1.58,1.58,0,0,0,213.06,372.9Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M213.51,386a1.93,1.93,0,0,1-2.85,2.07,2,2,0,0,1-.94-1.3,2,2,0,0,1,.36-1.57,2,2,0,0,1,1.34-.75A2,2,0,0,1,213.51,386Zm0,0a1.56,1.56,0,0,0-2-1.18,1.57,1.57,0,0,0,.62,3.06,1.56,1.56,0,0,0,1.4-1.88Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("path",{
        d:"M214,399.11a1.93,1.93,0,1,1-3.79.77,1.94,1.94,0,0,1,1.7-2.32A2,2,0,0,1,214,399.11Zm0,0a1.58,1.58,0,0,0-.77-1.06,1.62,1.62,0,0,0-1.25-.12,1.57,1.57,0,0,0,.62,3.06,1.56,1.56,0,0,0,1.4-1.88Z",style:{
          opacity:"0.1"
        }
      }),e.jsx("rect",{
        x:"170.93",y:"426.13",width:"48.98",height:"5.72",transform:"translate(-116.03 75.12) rotate(-16.86)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"170.93",y:"426.13",width:"48.98",height:"5.72",transform:"translate(-116.03 75.12) rotate(-16.86)",style:{
          fill:"#fff",opacity:"0.4"
        }
      }),e.jsx("rect",{
        x:"191.27",y:"424.75",width:"5.72",height:"8.5",transform:"translate(-120.89 79.02) rotate(-17.64)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"172.43 446.86 160.33 394.48 123.82 403.14 141.8 454.19 172.43 446.86",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"180.53 444.2 172.43 446.86 160.33 394.48 171.98 397.26 180.53 444.2",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"180.53 444.2 172.43 446.86 160.33 394.48 171.98 397.26 180.53 444.2",style:{
          opacity:"0.2"
        }
      }),e.jsx("circle",{
        cx:"218.86",cy:"421.89",r:"6.21",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"302.54",y:"404.41",width:"5.72",height:"48.98",transform:"translate(-193.99 595.74) rotate(-73.02)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("rect",{
        x:"302.54",y:"404.41",width:"5.72",height:"48.98",transform:"translate(-193.99 595.74) rotate(-73.02)",style:{
          fill:"#fff",opacity:"0.4"
        }
      }),e.jsx("rect",{
        x:"302.44",y:"426.04",width:"8.5",height:"5.72",transform:"translate(-195.36 590.05) rotate(-72.23)",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"328.36 446.82 340.56 394.46 377.06 403.2 358.97 454.21 328.36 446.82",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"320.26 444.14 328.36 446.82 340.56 394.46 328.91 397.21 320.26 444.14",style:{
          fill:"#407BFF"
        }
      }),e.jsx("polygon",{
        points:"320.26 444.14 328.36 446.82 340.56 394.46 328.91 397.21 320.26 444.14",style:{
          opacity:"0.2"
        }
      }),e.jsx("path",{
        d:"M275.76,421.74a6.22,6.22,0,1,0,6.23-6.2A6.21,6.21,0,0,0,275.76,421.74Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M322.66,357.13c.15-.14,15.21-14.1,32.92-9.32,18.11,4.88,33.06,32.16,33.21,32.44l5-2.72c-.66-1.21-16.26-29.73-36.76-35.25-20.86-5.62-37.65,10-38.35,10.7Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M322.66,357.13c.15-.14,15.21-14.1,32.92-9.32,18.11,4.88,33.06,32.16,33.21,32.44l5-2.72c-.66-1.21-16.26-29.73-36.76-35.25-20.86-5.62-37.65,10-38.35,10.7Z",style:{
          fill:"#fff",opacity:"0.4"
        }
      }),e.jsx("path",{
        d:"M382.12,407.71,393,402a23,23,0,0,1-2.51-8.42c-.24-4,1.34-5.36,3.07-6.28,3.8-2,6.07-1.21,7.62-.3,2.17,1.29,4.38,3.91,6.22,7.4l10.85-5.73c-3-5.62-6.62-9.74-10.84-12.23s-11-4.5-19.57,0c-6.67,3.52-10.07,9.86-9.59,17.86A35.5,35.5,0,0,0,382.12,407.71Z",style:{
          fill:"#407BFF"
        }
      }),e.jsx("path",{
        d:"M325,338c2.35-1.62,4.76-3.15,7.17-4.67s4.86-3,7.31-4.44,4.92-2.87,7.42-4.24l3.76-2.05c1.27-.65,2.52-1.33,3.81-2-1.17.82-2.38,1.59-3.56,2.38l-3.62,2.29c-2.41,1.53-4.85,3-7.3,4.44s-4.93,2.87-7.43,4.24S327.51,336.75,325,338Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M318.72,361.42c3.37,1.92,6.56,4.09,9.71,6.31s6.21,4.56,9.12,7.12a115.22,115.22,0,0,1-9.71-6.31C324.72,366.29,321.63,364,318.72,361.42Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M324.25,358.54c2.6.79,5.16,1.69,7.71,2.59S337,363,339.57,364s5,2,7.52,3l3.74,1.6c1.23.57,2.47,1.11,3.69,1.7-1.3-.38-2.58-.83-3.87-1.24l-3.83-1.34c-2.56-.9-5.09-1.87-7.61-2.84s-5-2-7.53-3S326.7,359.72,324.25,358.54Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M331.63,340.22c2.49-.65,5-1.19,7.51-1.71s5-1,7.56-1.45,5.05-.86,7.59-1.22l3.81-.53c1.28-.14,2.55-.31,3.84-.42-1.25.33-2.5.6-3.75.91l-3.76.8c-2.51.53-5,1-7.56,1.45s-5.06.86-7.6,1.21S334.19,340,331.63,340.22Z",className:"svg-color-text"
      })]
    }),e.jsxs("g",{
      id:"freepik--Gears--inject-2",children:[e.jsx("path",{
        d:"M271.62,355.79a26.61,26.61,0,0,1,2-5.88,23.77,23.77,0,0,1,3.31-5.28,12.8,12.8,0,0,1,5-3.75,8.85,8.85,0,0,1,6.31.06,8.4,8.4,0,0,1,4.51,4.47,9.83,9.83,0,0,1,.84,3.11,7,7,0,0,1-.37,3.27,2.94,2.94,0,0,1-1.1,1.41,2.14,2.14,0,0,1-.91.34,2,2,0,0,1-1-.09,2.81,2.81,0,0,1-1.29-1.31,7.28,7.28,0,0,1-.59-1.54,20.11,20.11,0,0,1-.52-6.31,25.87,25.87,0,0,1,3.64-12,15.64,15.64,0,0,1,4.34-4.61,13.14,13.14,0,0,1,5.89-2.28,16.51,16.51,0,0,1,3.14-.27,9.25,9.25,0,0,1,1.58.1,10.26,10.26,0,0,1,1.56.21,19.16,19.16,0,0,1,5.86,2.21,24.69,24.69,0,0,1,4.9,3.85,26.13,26.13,0,0,1,3.86,4.85,27,27,0,0,0-9-8.27,18.75,18.75,0,0,0-5.73-2,20.94,20.94,0,0,0-3-.23,15.94,15.94,0,0,0-3,.33,13,13,0,0,0-5.53,2.23,14.65,14.65,0,0,0-4.06,4.38,25,25,0,0,0-3.43,11.54,19.31,19.31,0,0,0,.45,6c.24.92.67,2,1.3,2.24a1.32,1.32,0,0,0,.23.05,1,1,0,0,0,.3,0,1.25,1.25,0,0,0,.53-.19,2.08,2.08,0,0,0,.76-1,6,6,0,0,0,.33-2.83,9.38,9.38,0,0,0-.75-2.85,7.82,7.82,0,0,0-4-4.11,8.16,8.16,0,0,0-5.8-.18,12.46,12.46,0,0,0-4.88,3.48A27,27,0,0,0,271.62,355.79Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M179.22,381.7a14,14,0,0,1,4-4.63,15,15,0,0,1,5.6-2.69,12.05,12.05,0,0,1,6.25.13,12.48,12.48,0,0,1,5.34,3.32,15.79,15.79,0,0,1,3.34,5.33,14.64,14.64,0,0,1,1,6.23,5.24,5.24,0,0,1-1.16,3.12,2.44,2.44,0,0,1-1.69.76,3.7,3.7,0,0,1-1.72-.39,2.83,2.83,0,0,1-1.24-1.32,4.37,4.37,0,0,1-.38-1.68,9.17,9.17,0,0,1,.53-3.19,18.58,18.58,0,0,1,3.06-5.51,22,22,0,0,1,4.53-4.35,16.9,16.9,0,0,1,11.92-3.28,16,16,0,0,1,5.95,1.94,16.39,16.39,0,0,1,4.73,4.07,22.32,22.32,0,0,1,3.08,5.38,25.27,25.27,0,0,1,1.64,5.95,25,25,0,0,0-5.12-11,15.51,15.51,0,0,0-4.64-3.82,15.23,15.23,0,0,0-5.73-1.72,16.27,16.27,0,0,0-11.29,3.22,20.52,20.52,0,0,0-7.19,9.43,8.13,8.13,0,0,0-.51,2.85,2.42,2.42,0,0,0,1.1,2.2,2.53,2.53,0,0,0,1.25.29,1.49,1.49,0,0,0,1.06-.47,4.36,4.36,0,0,0,.92-2.56,13.7,13.7,0,0,0-1-5.84,15.56,15.56,0,0,0-3.12-5.08,11.8,11.8,0,0,0-5-3.22,11.43,11.43,0,0,0-5.92-.26A15.39,15.39,0,0,0,179.22,381.7Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M133,140.21a26.83,26.83,0,0,0-2.9-11.87,12.38,12.38,0,0,0-3.9-4.55,8.21,8.21,0,0,0-5.68-1.21,7.77,7.77,0,0,0-4.87,3,9,9,0,0,0-1.41,2.58,6,6,0,0,0-.36,2.83,2.1,2.1,0,0,0,.5,1.14,1.23,1.23,0,0,0,.47.32,1.57,1.57,0,0,0,.29.08,1.92,1.92,0,0,0,.24,0c.68-.13,1.35-1,1.8-1.86A19.62,19.62,0,0,0,119,125a25.06,25.06,0,0,0-.57-12,14.76,14.76,0,0,0-2.9-5.23,12.94,12.94,0,0,0-4.84-3.48,15.83,15.83,0,0,0-2.84-1,19.17,19.17,0,0,0-3-.5,18.38,18.38,0,0,0-6,.6,26.77,26.77,0,0,0-10.72,5.88,25.89,25.89,0,0,1,4.91-3.8,24.76,24.76,0,0,1,5.67-2.56,19.17,19.17,0,0,1,6.22-.75,22.84,22.84,0,0,1,3.12.45,17.14,17.14,0,0,1,3,1,13.2,13.2,0,0,1,5.18,3.62,15.53,15.53,0,0,1,3.11,5.51,25.92,25.92,0,0,1,.69,12.49,20.32,20.32,0,0,1-2,6,7.61,7.61,0,0,1-.94,1.35,2.81,2.81,0,0,1-1.57,1,2.11,2.11,0,0,1-1-.15,2.14,2.14,0,0,1-.79-.54,3.05,3.05,0,0,1-.74-1.64,7,7,0,0,1,.42-3.26,10,10,0,0,1,1.57-2.82,8.38,8.38,0,0,1,5.44-3.27,8.88,8.88,0,0,1,6.14,1.45,12.77,12.77,0,0,1,4,4.84,23.63,23.63,0,0,1,2,5.92A26.22,26.22,0,0,1,133,140.21Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M353.77,192.37a27,27,0,0,0-12.22,0,12.4,12.4,0,0,0-5.33,2.74,8.09,8.09,0,0,0-2.5,5.23,7.8,7.8,0,0,0,1.81,5.45,9.17,9.17,0,0,0,2.19,2,6.12,6.12,0,0,0,2.66,1,2.15,2.15,0,0,0,1.23-.23,1.19,1.19,0,0,0,.42-.38c.06-.07.09-.18.15-.26s0-.16.05-.23c0-.69-.68-1.55-1.39-2.19a19.79,19.79,0,0,0-5.12-3.14,25,25,0,0,0-11.82-2.25,14.76,14.76,0,0,0-5.76,1.6,12.88,12.88,0,0,0-4.51,3.89,16.25,16.25,0,0,0-1.68,2.52,9.62,9.62,0,0,0-.64,1.38,9.3,9.3,0,0,0-.54,1.41,18.53,18.53,0,0,0-.83,6,26.82,26.82,0,0,0,3.22,11.79,25.89,25.89,0,0,1-2.55-5.65,24.89,24.89,0,0,1-1.16-6.12,19.27,19.27,0,0,1,.71-6.22,11.49,11.49,0,0,1,.53-1.49,10.88,10.88,0,0,1,.64-1.44,16.42,16.42,0,0,1,1.68-2.67,13.26,13.26,0,0,1,4.73-4.19,15.81,15.81,0,0,1,6.08-1.74,25.86,25.86,0,0,1,12.3,2.25,20.31,20.31,0,0,1,5.37,3.35,8.11,8.11,0,0,1,1.1,1.23,2.84,2.84,0,0,1,.57,1.75,2,2,0,0,1-.37.93,2.14,2.14,0,0,1-.72.65,3,3,0,0,1-1.76.33,6.91,6.91,0,0,1-3.07-1.17,10.09,10.09,0,0,1-2.38-2.18,8.41,8.41,0,0,1-1.91-6,8.88,8.88,0,0,1,2.84-5.64,13,13,0,0,1,5.64-2.74,23.64,23.64,0,0,1,6.21-.51A27,27,0,0,1,353.77,192.37Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M291.86,127.67a17,17,0,0,1-.39-7.35,17.89,17.89,0,0,1,2.57-7,14.26,14.26,0,0,1,5.44-5.1,14.87,14.87,0,0,1,7.32-1.6,18.91,18.91,0,0,1,7.29,1.76,17.4,17.4,0,0,1,6.07,4.45,6.12,6.12,0,0,1,1.6,3.59,2.83,2.83,0,0,1-.78,2,4.3,4.3,0,0,1-1.77,1.08,3.28,3.28,0,0,1-2.1-.09,5.22,5.22,0,0,1-1.7-1.11,10.93,10.93,0,0,1-2.2-3.15,22.22,22.22,0,0,1-2-7.25,26.49,26.49,0,0,1,.23-7.49,20.22,20.22,0,0,1,7.42-12.74,19.21,19.21,0,0,1,6.7-3.32,19.42,19.42,0,0,1,7.43-.48,26.15,26.15,0,0,1,7.14,2,29.89,29.89,0,0,1,6.39,3.7A29.77,29.77,0,0,0,333,84.42a18.83,18.83,0,0,0-7.21.6,18.81,18.81,0,0,0-11,8.79,21.46,21.46,0,0,0-2.35,6.8,24.58,24.58,0,0,0,1.73,14.15,10.06,10.06,0,0,0,2,2.89,3,3,0,0,0,2.88,1,3.32,3.32,0,0,0,1.36-.83,1.86,1.86,0,0,0,.53-1.35,5.25,5.25,0,0,0-1.38-3,16.52,16.52,0,0,0-5.73-4.23,18.69,18.69,0,0,0-7-1.74,14.34,14.34,0,0,0-7,1.41,13.7,13.7,0,0,0-5.31,4.77A18.39,18.39,0,0,0,291.86,127.67Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M175.87,381.92a4.25,4.25,0,1,0,2.78,5.34A4.26,4.26,0,0,0,175.87,381.92Zm2.29,5.18a3.73,3.73,0,1,1-2.44-4.68A3.74,3.74,0,0,1,178.16,387.1Zm-2.29-5.18a4.25,4.25,0,1,0,2.78,5.34A4.26,4.26,0,0,0,175.87,381.92Zm2.29,5.18a3.73,3.73,0,1,1-2.44-4.68A3.74,3.74,0,0,1,178.16,387.1Zm-2.29-5.18a4.25,4.25,0,1,0,2.78,5.34A4.26,4.26,0,0,0,175.87,381.92Zm2.29,5.18a3.73,3.73,0,1,1-2.44-4.68A3.74,3.74,0,0,1,178.16,387.1Zm-.87-9.67a9,9,0,1,0,5.85,11.24A9,9,0,0,0,177.29,377.43Zm2,10a4.91,4.91,0,1,1-3.21-6.16A4.91,4.91,0,0,1,179.28,387.45Zm-.63-.19a4.25,4.25,0,1,0-5.33,2.77A4.26,4.26,0,0,0,178.65,387.26Zm-.49-.16a3.73,3.73,0,1,1-2.44-4.68A3.74,3.74,0,0,1,178.16,387.1Zm-2.29-5.18a4.25,4.25,0,1,0,2.78,5.34A4.26,4.26,0,0,0,175.87,381.92Zm2.29,5.18a3.73,3.73,0,1,1-2.44-4.68A3.74,3.74,0,0,1,178.16,387.1Zm-2.29-5.18a4.25,4.25,0,1,0,2.78,5.34A4.26,4.26,0,0,0,175.87,381.92Zm2.29,5.18a3.73,3.73,0,1,1-2.44-4.68A3.74,3.74,0,0,1,178.16,387.1Z",style:{
          fill:"#455a64"
        }
      }),e.jsx("polygon",{
        points:"173.66 394.69 170.37 393.65 169.82 396.04 172.74 396.96 173.66 394.69",style:{
          fill:"#455a64"
        }
      }),e.jsx("polygon",{
        points:"167.75 391.61 166.16 388.55 164.08 389.85 165.5 392.57 167.75 391.61",style:{
          fill:"#455a64"
        }
      }),e.jsx("polygon",{
        points:"165.75 385.26 166.79 381.97 164.4 381.42 163.48 384.34 165.75 385.26",style:{
          fill:"#455a64"
        }
      }),e.jsx("polygon",{
        points:"168.83 379.35 171.88 377.76 170.59 375.68 167.87 377.1 168.83 379.35",style:{
          fill:"#455a64"
        }
      }),e.jsx("polygon",{
        points:"175.18 377.35 178.47 378.38 179.02 376 176.1 375.08 175.18 377.35",style:{
          fill:"#455a64"
        }
      }),e.jsx("polygon",{
        points:"181.09 380.43 182.68 383.48 184.76 382.19 183.34 379.47 181.09 380.43",style:{
          fill:"#455a64"
        }
      }),e.jsx("polygon",{
        points:"183.09 386.78 182.05 390.07 184.44 390.62 185.36 387.7 183.09 386.78",style:{
          fill:"#455a64"
        }
      }),e.jsx("polygon",{
        points:"180.01 392.69 176.95 394.28 178.25 396.36 180.97 394.94 180.01 392.69",style:{
          fill:"#455a64"
        }
      }),e.jsx("path",{
        d:"M341.67,353.35a13.7,13.7,0,1,0-19.16,2.84A13.7,13.7,0,0,0,341.67,353.35ZM335.81,349a6.4,6.4,0,1,1-1.32-8.95A6.39,6.39,0,0,1,335.81,349Z",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"324.96 357.3 320.73 354.16 318.75 357.33 322.51 360.12 324.96 357.3",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"317.97 349.9 317.2 344.69 313.55 345.52 314.24 350.16 317.97 349.9",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"318.26 339.72 321.4 335.49 318.23 333.5 315.44 337.26 318.26 339.72",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"325.66 332.73 330.87 331.96 330.04 328.31 325.4 329 325.66 332.73",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"335.84 333.01 340.07 336.15 342.05 332.99 338.29 330.19 335.84 333.01",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"342.83 340.42 343.6 345.63 347.25 344.79 346.56 340.16 342.83 340.42",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"342.54 350.59 339.4 354.82 342.57 356.81 345.36 353.05 342.54 350.59",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"335.14 357.59 329.93 358.36 330.76 362 335.4 361.32 335.14 357.59",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M325.77,345.84l2.91,3.67,4.63-.69,1.72-4.35-2.91-3.67-4.63.69Zm5.51-1.87a1.48,1.48,0,1,1-1.77,2.38,1.49,1.49,0,0,1-.3-2.08A1.47,1.47,0,0,1,331.28,344Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M351.94,86.6a3.72,3.72,0,1,0,2.43,4.67A3.71,3.71,0,0,0,351.94,86.6Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.27,3.27,0,0,1,353.94,91.13Zm-2-4.53a3.72,3.72,0,1,0,2.43,4.67A3.71,3.71,0,0,0,351.94,86.6Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.27,3.27,0,0,1,353.94,91.13Zm-2-4.53a3.72,3.72,0,1,0,2.43,4.67A3.71,3.71,0,0,0,351.94,86.6Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.27,3.27,0,0,1,353.94,91.13Zm-.76-8.46a7.84,7.84,0,1,0,5.12,9.84A7.85,7.85,0,0,0,353.18,82.67Zm1.74,8.77a4.3,4.3,0,1,1-2.8-5.39A4.3,4.3,0,0,1,354.92,91.44Zm-.55-.17a3.72,3.72,0,1,0-4.66,2.43A3.72,3.72,0,0,0,354.37,91.27Zm-.43-.14a3.27,3.27,0,1,1-2.13-4.1A3.27,3.27,0,0,1,353.94,91.13Zm-2-4.53a3.72,3.72,0,1,0,2.43,4.67A3.71,3.71,0,0,0,351.94,86.6Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.27,3.27,0,0,1,353.94,91.13Zm-2-4.53a3.72,3.72,0,1,0,2.43,4.67A3.71,3.71,0,0,0,351.94,86.6Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.27,3.27,0,0,1,353.94,91.13Z",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"350 97.77 347.13 96.87 346.64 98.95 349.2 99.76 350 97.77",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"344.83 95.08 343.44 92.4 341.63 93.54 342.86 95.92 344.83 95.08",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"343.08 89.52 343.99 86.64 341.9 86.16 341.1 88.72 343.08 89.52",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"345.78 84.35 348.45 82.96 347.32 81.14 344.94 82.38 345.78 84.35",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"351.34 82.6 354.21 83.5 354.7 81.42 352.14 80.61 351.34 82.6",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"356.51 85.29 357.9 87.97 359.72 86.83 358.48 84.45 356.51 85.29",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"358.26 90.85 357.35 93.73 359.44 94.21 360.24 91.65 358.26 90.85",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"355.56 96.02 352.89 97.42 354.02 99.23 356.4 97.99 355.56 96.02",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M313.73,229.47a3.72,3.72,0,1,0,2.43,4.66A3.72,3.72,0,0,0,313.73,229.47Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.26,3.26,0,0,1,315.72,234Zm-2-4.53a3.72,3.72,0,1,0,2.43,4.66A3.72,3.72,0,0,0,313.73,229.47Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.26,3.26,0,0,1,315.72,234Zm-2-4.53a3.72,3.72,0,1,0,2.43,4.66A3.72,3.72,0,0,0,313.73,229.47Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.26,3.26,0,0,1,315.72,234Zm-.75-8.47a7.84,7.84,0,1,0,5.12,9.84A7.85,7.85,0,0,0,315,225.53Zm1.74,8.78a4.3,4.3,0,1,1-2.81-5.39A4.3,4.3,0,0,1,316.71,234.31Zm-.55-.18a3.72,3.72,0,1,0-4.67,2.43A3.72,3.72,0,0,0,316.16,234.13Zm-.44-.13a3.27,3.27,0,1,1-2.13-4.1A3.26,3.26,0,0,1,315.72,234Zm-2-4.53a3.72,3.72,0,1,0,2.43,4.66A3.72,3.72,0,0,0,313.73,229.47Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.26,3.26,0,0,1,315.72,234Zm-2-4.53a3.72,3.72,0,1,0,2.43,4.66A3.72,3.72,0,0,0,313.73,229.47Zm2,4.53a3.27,3.27,0,1,1-2.13-4.1A3.26,3.26,0,0,1,315.72,234Z",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"311.79 240.64 308.91 239.73 308.43 241.82 310.99 242.62 311.79 240.64",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"306.62 237.94 305.23 235.27 303.41 236.4 304.65 238.78 306.62 237.94",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"304.87 232.38 305.77 229.51 303.69 229.03 302.88 231.58 304.87 232.38",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"307.56 227.21 310.24 225.82 309.1 224 306.72 225.24 307.56 227.21",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"313.12 225.46 316 226.37 316.48 224.28 313.92 223.48 313.12 225.46",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"318.29 228.16 319.68 230.83 321.5 229.7 320.26 227.32 318.29 228.16",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"320.04 233.72 319.13 236.59 321.22 237.08 322.03 234.52 320.04 233.72",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"317.35 238.89 314.67 240.28 315.81 242.1 318.19 240.86 317.35 238.89",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M95,117a11.79,11.79,0,1,0-14.25,8.67A11.8,11.8,0,0,0,95,117Zm-6.11-1.49a5.51,5.51,0,1,1-4-6.65A5.5,5.5,0,0,1,88.91,115.5Z",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"83.09 125.72 78.68 124.65 78.17 127.83 82.08 128.78 83.09 125.72",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"75.06 122.19 72.7 118.32 70.09 120.2 72.19 123.65 75.06 122.19",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"71.88 114.02 72.95 109.62 69.78 109.1 68.82 113.02 71.88 114.02",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"75.41 106 79.28 103.64 77.4 101.03 73.96 103.13 75.41 106",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"83.58 102.82 87.99 103.89 88.5 100.71 84.58 99.76 83.58 102.82",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"91.61 106.35 93.96 110.22 96.58 108.34 94.48 104.89 91.61 106.35",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"94.79 114.52 93.71 118.92 96.89 119.44 97.85 115.52 94.79 114.52",className:"svg-color-text"
      }),e.jsx("polygon",{
        points:"91.26 122.54 87.38 124.9 89.27 127.51 92.71 125.42 91.26 122.54",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M79.89,116.37l3.54,1.93,3.44-2.1-.09-4-3.54-1.94-3.44,2.09ZM83.64,113a1.28,1.28,0,1,1-1.55.94A1.29,1.29,0,0,1,83.64,113Z",className:"svg-color-text"
      })]
    }),e.jsxs("g",{
      id:"freepik--speech-bubble--inject-2",children:[e.jsx("path",{
        d:"M361.59,238.94a24.58,24.58,0,0,1-4.2-13.58c0-17.19,18.88-31.13,42.16-31.13s42.14,13.94,42.14,31.13-18.86,31.14-42.14,31.14c-11.29,0-21.52-3.27-29.08-8.61L356,251.58Z",fill:"none"
      }),e.jsx("path",{
        d:"M361.59,238.94a24,24,0,0,1-.94-26,33,33,0,0,1,9.27-10.06,43.87,43.87,0,0,1,12.23-6.23A57.17,57.17,0,0,1,395.62,194a58.39,58.39,0,0,1,13.72.7c1.13.23,2.27.38,3.38.68l3.33.9,3.25,1.14c1.08.39,2.11.92,3.17,1.37a41,41,0,0,1,11.32,7.83,28.92,28.92,0,0,1,7.29,11.68,23.71,23.71,0,0,1,.14,13.76,28.74,28.74,0,0,1-7.11,11.79,40.4,40.4,0,0,1-11.22,8,49.49,49.49,0,0,1-13.1,4.2,57.79,57.79,0,0,1-13.71.78,53.82,53.82,0,0,1-13.48-2.56,45.26,45.26,0,0,1-12.26-6.12l.18,0L356,251.69l-.22.05.1-.2Zm0,0-5.54,12.68-.13-.15,14.49-3.8.1,0,.09.06A49.68,49.68,0,0,0,396.12,256a56.68,56.68,0,0,0,13.52-.89A48.74,48.74,0,0,0,422.5,251a39.59,39.59,0,0,0,10.95-7.82,27.66,27.66,0,0,0,6.84-11.41,22.71,22.71,0,0,0-.16-13.19,27.86,27.86,0,0,0-7-11.3,39.74,39.74,0,0,0-11-7.68c-1-.44-2-1-3.11-1.35l-3.19-1.14-3.27-.89c-1.09-.29-2.21-.45-3.32-.68a58.83,58.83,0,0,0-13.52-.74,55.85,55.85,0,0,0-13.3,2.54,43.43,43.43,0,0,0-12.11,6,33.34,33.34,0,0,0-9.24,9.8,24.28,24.28,0,0,0-3.51,12.95A24.68,24.68,0,0,0,361.59,238.94Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M377.86,230.46v2.32h-9.43V219.19h9.26v2.32h-6.62v3.27h5.72v2.14h-5.72v3.54Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M379.93,232.78V219.19h6a3.88,3.88,0,0,1,1.73.39,4.56,4.56,0,0,1,1.37,1,4.91,4.91,0,0,1,.9,1.45,4.56,4.56,0,0,1-.34,4,3.77,3.77,0,0,1-1.79,1.56l3.1,5.11h-3l-2.78-4.56h-2.6v4.56Zm2.64-6.87h3.31a1.46,1.46,0,0,0,.68-.17,1.89,1.89,0,0,0,.55-.47,2.43,2.43,0,0,0,.36-.7,2.71,2.71,0,0,0,.13-.86,2.5,2.5,0,0,0-.15-.88,2.31,2.31,0,0,0-.41-.7,1.85,1.85,0,0,0-.59-.46,1.54,1.54,0,0,0-.68-.16h-3.2Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M392.65,232.78V219.19h6a3.9,3.9,0,0,1,1.74.39,4.65,4.65,0,0,1,1.36,1,4.53,4.53,0,0,1,.9,1.45,4.33,4.33,0,0,1,.33,1.64,4.51,4.51,0,0,1-.66,2.4,3.81,3.81,0,0,1-1.79,1.56l3.1,5.11h-3l-2.77-4.56h-2.6v4.56Zm2.65-6.87h3.31a1.46,1.46,0,0,0,.68-.17,1.73,1.73,0,0,0,.54-.47,2.21,2.21,0,0,0,.36-.7,2.72,2.72,0,0,0,.14-.86,2.5,2.5,0,0,0-.15-.88,2.33,2.33,0,0,0-.42-.7,1.85,1.85,0,0,0-.59-.46,1.51,1.51,0,0,0-.68-.16H395.3Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M411.18,232.87a6.15,6.15,0,0,1-2.71-.58,6.55,6.55,0,0,1-2.08-1.55,6.85,6.85,0,0,1-1.35-2.21,7,7,0,0,1-.48-2.55,6.81,6.81,0,0,1,.51-2.6,7.09,7.09,0,0,1,1.39-2.2,6.74,6.74,0,0,1,2.12-1.52,6.19,6.19,0,0,1,2.66-.56,6,6,0,0,1,2.69.6,6.63,6.63,0,0,1,2.07,1.58,7.16,7.16,0,0,1,1.34,2.22,6.93,6.93,0,0,1,0,5.12A7.12,7.12,0,0,1,416,230.8a6.72,6.72,0,0,1-2.11,1.51A6.22,6.22,0,0,1,411.18,232.87ZM407.24,226a5.76,5.76,0,0,0,.26,1.71,4.5,4.5,0,0,0,.78,1.45,4,4,0,0,0,1.24,1,3.68,3.68,0,0,0,1.68.38,3.54,3.54,0,0,0,1.69-.39,3.84,3.84,0,0,0,1.25-1.05,4.72,4.72,0,0,0,.76-1.46,5.48,5.48,0,0,0,.26-1.66,5.18,5.18,0,0,0-.28-1.7,4.5,4.5,0,0,0-.78-1.45,3.74,3.74,0,0,0-1.25-1,3.88,3.88,0,0,0-3.35,0,3.73,3.73,0,0,0-1.25,1,4.54,4.54,0,0,0-.75,1.45A5.17,5.17,0,0,0,407.24,226Z",className:"svg-color-text"
      }),e.jsx("path",{
        d:"M419.85,232.78V219.19h6a3.88,3.88,0,0,1,1.73.39,4.56,4.56,0,0,1,1.37,1,4.91,4.91,0,0,1,.9,1.45,4.56,4.56,0,0,1-.34,4,3.77,3.77,0,0,1-1.79,1.56l3.1,5.11h-3l-2.78-4.56h-2.6v4.56Zm2.64-6.87h3.31a1.46,1.46,0,0,0,.68-.17,1.89,1.89,0,0,0,.55-.47,2.43,2.43,0,0,0,.36-.7,2.71,2.71,0,0,0,.13-.86,2.5,2.5,0,0,0-.15-.88,2.31,2.31,0,0,0-.41-.7,1.85,1.85,0,0,0-.59-.46,1.54,1.54,0,0,0-.68-.16h-3.2Z",className:"svg-color-text"
      })]
    })]
  })]
}),
b2=()=>{
  const c=_(s=>s.user),
  a=X(c.subscriptionExpireDate.toString());
  return e.jsxs("div",{
    className:"subscription-expired",children:[e.jsx("h1",{
      className:"title-xlg mg-tp-30",children:"Your Subscription Has Expired"
    }),e.jsxs("p",{
      className:"description-md mg-tp-5",children:["Your subscription ended on: ",a?.toDateString(),". Don’t miss out on the AI benefits!"]
    }),e.jsx("img",{
      className:"robo-img",src:z1,alt:"Robot"
    }),e.jsx("h2",{
      className:"title-sm mg-tp-10",children:"Unlock Your Freelancing Potential!"
    }),e.jsxs("ul",{
      className:"benefits mg-tp-10",children:[e.jsxs("li",{
        children:[e.jsx("h3",{
          className:"title-sm",children:"Smart Project Filtering"
        }),e.jsx("p",{
          className:"description-sm",children:"Find projects that match your skills effortlessly."
        })]
      }),e.jsxs("li",{
        children:[e.jsx("h3",{
          className:"title-sm",children:"Instant Notifications"
        }),e.jsx("p",{
          className:"description-sm",children:"Be the first to bid on new projects as they’re posted."
        })]
      }),e.jsxs("li",{
        children:[e.jsx("h3",{
          className:"title-sm",children:"AI-Powered Auto Bidding"
        }),e.jsx("p",{
          className:"description-sm",children:"Let AI maximize your chances of winning jobs."
        })]
      }),e.jsxs("li",{
        children:[e.jsx("h3",{
          className:"title-sm",children:"In-Depth Project Insights"
        }),e.jsx("p",{
          className:"description-sm",children:"Make informed bids with valuable project and owner info."
        })]
      }),e.jsxs("li",{
        children:[e.jsx("h3",{
          className:"title-sm",children:"Enhanced Client Communication"
        }),e.jsx("p",{
          className:"description-sm",children:"Use AI suggestions to craft compelling messages."
        })]
      })]
    }),e.jsxs("button",{
      className:"btn border-rotate mg-tp-20",type:"button",onClick:s=>F(s,"membership"),children:[e.jsx("span",{
        className:"btn-text",children:"Continue Your Subscription"
      }),e.jsx(E,{
        
      })]
    }),e.jsxs("p",{
      className:"description-xs mg-tp-15",children:["Don’t miss out on the opportunity to elevate your freelancing career. Have questions? Explore our ",e.jsx("button",{
        onClick:s=>F(s,"faq"),className:"btn-link",type:"button",children:"FAQ page"
      })," for quick answers."]
    })]
  })
},
v2=({
  setInitialStep:c
})=>{
  const a=G(i=>i.AIModel),
  [s,r]=u.useState({
    err:!1,errMsg:""
  }),
  g=$.map(i=>i.id.toString()),
  j=J({
    aiModelKey:t1({
      required_error:"AI API Key is required",invalid_type_error:"API Key is not valid"
    }).regex(/^(?:[A-Za-z0-9-_]{20,}|AIza[0-9A-Za-z_-]+)$/,{
      message:"API Key is not valid"
    }),aiModel:U1(g||[],{
      required_error:"AI Model is required",invalid_type_error:"AI Model is not valid"
    })
  }),
  {
    register:b,
    handleSubmit:d,
    formState:{
      errors:p,
      isValid:m,
      isSubmitting:y
    },
    watch:v,
    setError:h,
    getValues:x
  }
  =q({
    resolver:R(j),defaultValues:{
      aiModel:Number(a.id)>-1?a.id.toString():$[$.findIndex(i=>i.sort_id===x1.sort_id)].id.toString()
    }
  });
  v("aiModelKey");
  const f=x("aiModelKey"),
  C={
    hidden:{
      opacity:0,
      x:20
    },
    visible:i=>({
      opacity:1,x:0,transition:{
        delay:.05*i,duration:.4
      }
    })
  },
  M=$.sort((i,o)=>i.sort_id-o.sort_id);
  return e.jsxs("div",{
    className:"content-section",children:[e.jsx(u1,{
      currentStep:"aiSetup"
    }),e.jsxs("div",{
      className:"step-wrapper",children:[e.jsx(l.h3,{
        variants:C,initial:"hidden",animate:"visible",custom:0,className:"title-xlg pd-tp-10",children:"AI Model"
      }),e.jsx(l.p,{
        variants:C,initial:"hidden",animate:"visible",custom:1,className:"description-md pd-tp-5",children:"Integrate your chosen AI model to boost your freelancing efficiency."
      }),e.jsx(j1,{
        currentStep:"aiSetup"
      })]
    }),e.jsxs("div",{
      children:[e.jsx(l.h5,{
        variants:C,initial:"hidden",animate:"visible",custom:3,className:"title-sm mg-tp-10",children:"Connect AI API"
      }),e.jsxs(l.p,{
        variants:C,initial:"hidden",animate:"visible",custom:4,className:"description-sm mg-tp-5",children:["Visit the relevant AI API key guide for assistance: ",e.jsx("button",{
          onClick:i=>F(i,"geminiapihelp"),className:"btn-link-attention",type:"button",children:"Gemini API Guide"
        }),", ",e.jsx("button",{
          onClick:i=>F(i,"chatgptapihelp"),className:"btn-link-attention",type:"button",children:"ChatGPT API Guide"
        })," and ",e.jsx("button",{
          onClick:i=>F(i,"groqapihelp"),className:"btn-link-attention",type:"button",children:"groq API Guide"
        }),". ",e.jsx("strong",{
          children:"groq"
        })," API is almost free, ",e.jsx("span",{
          className:"color-freelancer-pink",children:"No Credit Card Needed"
        }),"."]
      })]
    }),e.jsxs("form",{
      onSubmit:d(async i=>{
        const o=J1(Number(i.aiModel),$);if(o){
          r({
            err:!1,errMsg:""
          });const S={
            ...o,key:i.aiModelKey
          },w=await chrome.runtime.sendMessage({
            action:"getAIResponse",AIModel:S,prompt:"Write a very short story about a magic backpack."
          });if(w?.valid)c({
            isBack:!1,step:""
          }),r({
            err:!1,errMsg:""
          });else{
            let t=w?.error?.errorDescription?.trim();w?.error?.errorCode>299&&w?.error?.errorCode<500?(t===""&&w?.error.errorCode==403?t="Not Allowed to use the API.":t===""&&(t="API Key is not valid."),h("aiModelKey",{
              type:"manual",message:t
            }),r({
              err:!1,errMsg:""
            })):(t=t===""?"Could not connect. Please try again":t,r({
              err:!0,errMsg:t
            }))
          }
        }
      }),children:[e.jsxs(l.div,{
        variants:C,initial:"hidden",animate:"visible",custom:5,className:"inputWrapper pd-bm-5 pd-tp-5 "+(p.aiModelKey?"inputError":""),children:[e.jsxs("div",{
          className:"input-box",children:[e.jsx("input",{
            ...b("aiModelKey"),disabled:y,id:"aiModelKey",className:f&&f.trim()!==""?"has-value":"",type:"text"
          }),e.jsx("span",{
            className:"brd"
          }),e.jsx("label",{
            htmlFor:"aiModelKey",children:"AI API Key"
          })]
        }),p.aiModelKey&&e.jsxs("p",{
          className:"errorMsgInput top",children:[p.aiModelKey.message,e.jsx("button",{
            type:"button",onClick:K,children:"X"
          })]
        })]
      }),e.jsx(l.div,{
        variants:C,initial:"hidden",animate:"visible",custom:6,className:"inputWrapper mg-tp-5",children:e.jsxs("div",{
          className:"input-box",children:[e.jsx("select",{
            ...b("aiModel"),disabled:y,id:"aiModel",children:M.map(i=>e.jsx("option",{
              value:i.id,children:`${i.provider
              } : ${i.model
              }`
            },i.id))
          }),e.jsx("label",{
            htmlFor:"aiModel",children:"AI Model"
          })]
        })
      }),e.jsxs("div",{
        className:"submitWrapper dual-btn-wrapper mg-tp-10",children:[e.jsx(l.button,{
          variants:C,initial:"hidden",animate:"visible",custom:7,onClick:()=>{
            c({
              isBack:!0,step:"freelancerAPI"
            })
          },className:"btn btn-border",type:"button",children:"Back"
        }),e.jsxs(l.button,{
          variants:C,initial:"hidden",animate:"visible",custom:8,className:"btn border-rotate "+(m?"":"disabled"),type:"submit",disabled:y,children:[y&&e.jsx("svg",{
            className:"loader",viewBox:"25 25 50 50",children:e.jsx("circle",{
              cx:"50",cy:"50",r:"20"
            })
          }),e.jsx("span",{
            className:"btn-text",children:y?"Validating...":"Validate API"
          }),e.jsx(E,{
            
          })]
        }),s.err&&e.jsx("p",{
          className:"errorMsgInput mg-tp-5",children:s.errMsg
        })]
      })]
    }),e.jsxs(l.div,{
      variants:C,initial:"hidden",animate:"visible",custom:9,className:"noticeWrapper mg-tp-20",children:[e.jsxs("div",{
        className:"notice-title",children:[e.jsx(i1,{
          
        }),e.jsx("h6",{
          className:"title-xs",children:"Important"
        })]
      }),e.jsx("p",{
        className:"description-xs mg-tp-10",children:"Some AI APIs are free, while others may not. Your API keys are securely stored in your browser local storage only, please back them up to prevent loss."
      })]
    })]
  })
},
f2=()=>{
  const[c,a]=u.useState("true");
  u.useEffect(()=>(chrome.storage.local.get("showInitialSetupPage",function(t){
    t.showInitialSetupPage?a(t.showInitialSetupPage):a("true")
  }),chrome.storage.onChanged.addListener((t,n)=>{
    n==="local"&&t.showInitialSetupPage&&(t.showInitialSetupPage.newValue?a(t.showInitialSetupPage.newValue):a("true"))
  }),()=>{
    chrome.storage.onChanged.removeListener((t,n)=>{
      n==="local"&&t.showInitialSetupPage&&(t.showInitialSetupPage.newValue?a(t.showInitialSetupPage.newValue):a("true"))
    })
  }),[c]);
  const[s,r]=u.useState("false");
  u.useEffect(()=>(chrome.storage.local.get("isFreelancer",function(t){
    t.isFreelancer&&r(t.isFreelancer)
  }),chrome.storage.onChanged.addListener((t,n)=>{
    n==="local"&&t.isFreelancer&&(t.isFreelancer.newValue?r(t.isFreelancer.newValue):r("false"))
  }),()=>{
    chrome.storage.onChanged.removeListener((t,n)=>{
      n==="local"&&t.isFreelancer&&(t.isFreelancer.newValue?r(t.isFreelancer.newValue):r("false"))
    })
  }),[s]);
  const{
    freelancerAPI:g,
    setFreelancerAPI:j
  }
  =Y(),
  {
    AIModel:b,
    setAIModel:d
  }
  =G(),
  {
    user:p,
    setUser:m
  }
  =_(),
  {
    startBid:y,
    setStartBid:v
  }
  =q1();
  u.useEffect(()=>(chrome.storage.local.get("startBid",function(t){
    t.startBid&&v(t.startBid)
  }),chrome.storage.onChanged.addListener((t,n)=>{
    n==="local"&&t.startBid&&(t.startBid.newValue?v(t.startBid.newValue):v(!1))
  }),()=>{
    chrome.storage.onChanged.removeListener((t,n)=>{
      n==="local"&&t.startBid&&(t.startBid.newValue?v(t.startBid.newValue):v(!1))
    })
  }),[y]),
  u.useEffect(()=>(chrome.storage.local.get("freelancerAPI",function(t){
    if(t.freelancerAPI){
      const n=JSON.parse(t.freelancerAPI);a1(n,g)||j(n)
    }
  }),chrome.storage.onChanged.addListener((t,n)=>{
    n==="local"&&t.freelancerAPI&&(t.freelancerAPI.newValue?j(JSON.parse(t.freelancerAPI.newValue)):j(f1))
  }),()=>{
    chrome.storage.onChanged.removeListener((t,n)=>{
      n==="local"&&t.freelancerAPI&&(t.freelancerAPI.newValue?j(JSON.parse(t.freelancerAPI.newValue)):j(f1))
    })
  }),[g]),
  u.useEffect(()=>(chrome.storage.local.get("aiModellocalStorage",function(t){
    if(t.aiModellocalStorage){
      const n=JSON.parse(t.aiModellocalStorage);a1(n,b)||d(n)
    }
  }),chrome.storage.onChanged.addListener((t,n)=>{
    n==="local"&&t.aiModellocalStorage&&(t.aiModellocalStorage.newValue?d(JSON.parse(t.aiModellocalStorage.newValue)):d(x1))
  }),()=>{
    chrome.storage.onChanged.removeListener((t,n)=>{
      n==="local"&&t.aiModellocalStorage&&(t.aiModellocalStorage.newValue?d(JSON.parse(t.aiModellocalStorage.newValue)):d(x1))
    })
  }),[b]),
  u.useEffect(()=>(chrome.storage.local.get("user",function(t){
    if(t.user){
      const n=JSON.parse(t.user);a1(n,p)||m(n)
    }
  }),chrome.storage.onChanged.addListener((t,n)=>{
    n==="local"&&t.user&&(t.user.newValue?m(JSON.parse(t.user.newValue)):m(H))
  }),()=>{
    chrome.storage.onChanged.removeListener((t,n)=>{
      n==="local"&&t.user&&(t.user.newValue?m(JSON.parse(t.user.newValue)):m(H))
    })
  }),[p]);
  const[h,x]=u.useState({
    isBack:!1,step:""
  });
  let f=c!=="false",
  C=!1,
  M=!1,
  i=!1,
  o=!1,
  S=!1,
  w=s!=="true";
  if(f)w=!1;
  else if(g&&g.key&&g.key!=="")if(b&&b.key&&b.key!==""){
    const t=new Date,
    n=p.subscriptionStatus&&X(p.subscriptionExpireDate.toString());
    p&&p.username_api&&p.username_account&&p.secretKeyID!==""&&(p.username_current===""||p.username_api===p.username_current)&&p.username_api===p.username_account&&n?n&&n<t?(o=!0,w=!1):s==="true"&&(S=!0,w=!1):(i=!0,w=!1)
  }
  else M=!0,
  w=!1;
  else C=!0,
  w=!1;
  return e.jsx(X1,{
    children:e.jsxs("div",{
      className:"page-content",children:[!h.isBack&&f&&e.jsx(g2,{
        closeInitiaSetuplPage:()=>{
          c&&(a("false"),chrome.storage.local.set({
            showInitialSetupPage:"false"
          },function(){
            
          }))
        }
      }),(C&&!h.isBack||h.isBack&&h.step==="freelancerAPI")&&e.jsx(c2,{
        setInitialStep:x
      }),(M&&!h.isBack||h.isBack&&h.step==="AISetup")&&e.jsx(v2,{
        setInitialStep:x
      }),!h.isBack&&i&&e.jsx(u2,{
        setInitialStep:x
      }),!h.isBack&&o&&e.jsx(b2,{
        
      }),!h.isBack&&S&&e.jsx(j2,{
        
      }),!h.isBack&&w&&e.jsx(y2,{
        
      })]
    })
  })
},
N2=()=>{
  const c=new Date().getFullYear(),
  [a,s]=u.useState("");
  return u.useEffect(()=>{
    if(chrome&&chrome.runtime&&chrome.runtime.getManifest){
      const r=chrome.runtime.getManifest();s(r.version)
    }
    else s("Unknown")
  },[]),
  e.jsxs("footer",{
    className:"footerNote",children:["© ",c," BLERPIFY. All rights reserved. Version: ",a]
  })
};
function C2(){
  const c=A1(a=>a.theme);
  return e.jsxs("main",{
    className:`theme-wrapper popup-page ${c
    } main-padding`,children:[e.jsx(n2,{
      
    }),e.jsx(f2,{
      
    }),e.jsx(N2,{
      
    })]
  })
}
D1.createRoot(document.getElementById("root")).render(e.jsx(R1.StrictMode,{
  children:e.jsx(C2,{
    
  })
}));
