import{
  k as animateVisualElement,
  s as setTarget,
  u as useConstant,
  l as useIsomorphicLayoutEffect,
  j as jsxRuntimeExports,
  B as BloopiIcon,
  m as motion,
  n as IoClose,
  o as TbPrompt,
  R as Ripple,
  p as FaPause,
  q as FaPlay,
  r as RiCloseLargeFill,
  t as TbUrgent,
  v as FaChartSimple,
  w as FaList,
  I as IoChatbox,
  x as FaSackDollar,
  g as RiDonutChartLine,
  y as TbBellRingingFilled,
  z as TbLayoutSidebarRightExpandFilled,
  A as IoCheckmarkDone,
  i as ReactDOM,
  C as RiArrowRightWideFill,
  D as RiArrowLeftWideFill,
  E as TbReportMoney
}
from"./index.js";
import{
  r as reactExports,
  aw as purify,
  ax as useBrowserEncryptKeyStore,
  a as useAIModelStore,
  ay as getDefaultExportFromCjs,
  R as React,
  b as useUserStore,
  az as buildFreelancerProjectsUrlString,
  aA as buildFreelancerContestsUrlString,
  v as freelancerUrl,
  h as handleCloseErr,
  aB as convertTimestampToReadableDate,
  f as freelancerDefaultAPIKey,
  aC as generateListThreadsUrl,
  aD as calculateEmployerMetrics,
  C as useStartBidStore,
  aE as isPornographicProject,
  ae as generateBidPrompt,
  af as autoBidConfigDefaults,
  ag as removePlaceholders,
  u as useFreelancerAPIStore,
  p as parseDate,
  F as isUserSigValid,
  a2 as AutoBidDailyLimitDefault,
  H as notificationSettingDefaults,
  k as initialAutoBidHistory,
  L as aiChatAgent_UserConfigDefault,
  E as isFDROldEnough,
  q as subsDaysDifference,
  aF as blerpifyUrl,
  l as areObjectsEqual,
  c as userInitial,
  z as AIModelInitial,
  D as freelancerAPIInitial
}
from"./GeneralFunctions.js";
import{
  m as minWordsForTextGeneration,
  c as copyToClipboard,
  g as generateText,
  a as getFreelancerProjectData,
  b as generateThreadsMessageUrl,
  p as postFreelancerProjectData,
  d as generateUserProjectsUrl,
  e as gotoOptions,
  s as setStorage,
  f as getAIBidText,
  h as formatTimeDifference,
  r as roundToFixed,
  i as generateProjectBidsUrlByID,
  j as base64ToUint8Array,
  k as initialGetLocalStorageData,
  w as waitForElement,
  l as getMostDecentChildText,
  n as isFreelancerProjectPage,
  o as isFreelancerProjectDetailsPage,
  q as extractProjectUrl,
  t as generateProjectUrlByUrl,
  u as extractProjectId,
  v as typeContentToInput,
  x as generateProjectUrlByID,
  y as generateProjectOwnerUrlByID,
  z as decryptMessage
}
from"./BrowserGeneralFunctions.js";
import{
  A as AnimatePresence,
  u as useForm,
  t,
  C as Controller,
  c as LuDelete,
  b as FaCheckCircle,
  T as TiWarning,
  d as FaExclamation,
  H as HiBadgeCheck,
  S as SiFreelancer,
  P as PiBuildingsFill,
  a as StarRatingSingle,
  e as HiCurrencyDollar
}
from"./StarRatingSingle.js";
import{
  B as BsSortUp,
  a as BsSortDown,
  z,
  M as MdTimelapse,
  b as MdOutlineTipsAndUpdates,
  T as TfiReload,
  c as MdLeaderboard,
  d as BloopiLogoLight,
  e as BloopiLogoDark,
  f as MdOutlineAutoAwesome,
  g as MdCardMembership,
  h as BsFillStoplightsFill,
  i as MdOutlineSettingsSuggest
}
from"./index2.js";
/* empty css            */function stopAnimation(e){
  e.values.forEach(i=>i.stop())
}
function setVariants(e,i){
  [...i].reverse().forEach(s=>{
    const r=e.getVariant(s);r&&setTarget(e,r),e.variantChildren&&e.variantChildren.forEach(a=>{
      setVariants(a,i)
    })
  })
}
function setValues(e,i){
  return Array.isArray(i)?setVariants(e,i):typeof i=="string"?setVariants(e,[i]):void setTarget(e,i)
}
function animationControls(){
  const e=new Set,
  i={
    subscribe:s=>(e.add(s),()=>{
      e.delete(s)
    }),
    start(s,r){
      const a=[];
      return e.forEach(n=>{
        a.push(animateVisualElement(n,s,{
          transitionOverride:r
        }))
      }),
      Promise.all(a)
    },
    set:s=>e.forEach(r=>{
      setValues(r,s)
    }),
    stop(){
      e.forEach(s=>{
        stopAnimation(s)
      })
    },
    mount:()=>()=>{
      i.stop()
    }
  };
  return i
}
function useAnimationControls(){
  const e=useConstant(animationControls);
  return useIsomorphicLayoutEffect(e.mount,[]),
  e
}
const useAnimation=useAnimationControls,
AIMessagingBoxBtns=({
  chatText:e,setChatText:i,showAIBtns:s,setShowAIBtns:r,handleChatStyleBtnClick:a
})=>{
  const n=reactExports.useRef(null),
  [o,l]=reactExports.useState(!1),
  c=useAnimation();
  return reactExports.useEffect(()=>{
    const p=x=>{
      const g=x.target;i(g.value)
    };let d;n.current&&(d=n.current.closest("app-messaging-thread-view")?.querySelector("app-messaging-typing-box textarea.TextArea"),d&&(i(purify.sanitize(d.value)),d.addEventListener("input",p)));const u=e.trim().split(/\s+/).filter(x=>x).length;return r(u>=minWordsForTextGeneration),()=>{
      d&&d.removeEventListener("input",p)
    }
  },[e]),
  reactExports.useEffect(()=>{
    o?c.start({
      opacity:0,height:0,transition:{
        duration:.4
      }
    }):c.start({
      opacity:1,height:"auto",transition:{
        duration:.4
      }
    })
  },[o,c]),
  jsxRuntimeExports.jsx("div",{
    ref:n,className:"aichat-styleBtns-wrapper",children:s&&jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
      children:[jsxRuntimeExports.jsxs("div",{
        className:"hide-header-section",children:[jsxRuntimeExports.jsx("button",{
          onClick:()=>{
            l(p=>!p)
          },className:"hide-aichat-styleBtns",type:"button",children:o?jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
            children:[jsxRuntimeExports.jsx("svg",{
              viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("g",{
                stroke:"none","stroke-width":"1",fill:"none","fill-rule":"evenodd",children:jsxRuntimeExports.jsx("g",{
                  transform:"translate(-991.000000, -105.000000)",fill:"currentColor",children:jsxRuntimeExports.jsx("path",{
                    d:"M1003,112 C1005.76,112 1008,114.24 1008,117 C1008,117.65 1007.87,118.26 1007.64,118.83 L1010.56,121.75 C1012.07,120.49 1013.26,118.86 1013.99,117 C1012.26,112.61 1007.99,109.5 1002.99,109.5 C1001.59,109.5 1000.25,109.75 999.01,110.2 L1001.17,112.36 C1001.74,112.13 1002.35,112 1003,112 L1003,112 Z M993,109.27 L995.28,111.55 L995.74,112.01 C994.08,113.3 992.78,115.02 992,117 C993.73,121.39 998,124.5 1003,124.5 C1004.55,124.5 1006.03,124.2 1007.38,123.66 L1007.8,124.08 L1010.73,127 L1012,125.73 L994.27,108 L993,109.27 L993,109.27 Z M998.53,114.8 L1000.08,116.35 C1000.03,116.56 1000,116.78 1000,117 C1000,118.66 1001.34,120 1003,120 C1003.22,120 1003.44,119.97 1003.65,119.92 L1005.2,121.47 C1004.53,121.8 1003.79,122 1003,122 C1000.24,122 998,119.76 998,117 C998,116.21 998.2,115.47 998.53,114.8 L998.53,114.8 Z M1002.84,114.02 L1005.99,117.17 L1006.01,117.01 C1006.01,115.35 1004.67,114.01 1003.01,114.01 L1002.84,114.02 L1002.84,114.02 Z"
                  })
                })
              })
            }),jsxRuntimeExports.jsx("span",{
              children:"Show"
            })]
          }):jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
            children:[jsxRuntimeExports.jsx("svg",{
              viewBox:"0 0 1024 1024",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
                fill:"currentColor",d:"M195.2 195.2a64 64 0 0 1 90.496 0L512 421.504 738.304 195.2a64 64 0 0 1 90.496 90.496L602.496 512 828.8 738.304a64 64 0 0 1-90.496 90.496L512 602.496 285.696 828.8a64 64 0 0 1-90.496-90.496L421.504 512 195.2 285.696a64 64 0 0 1 0-90.496z"
              })
            }),jsxRuntimeExports.jsx("span",{
              children:"Hide"
            })]
          })
        }),jsxRuntimeExports.jsx(BloopiIcon,{
          className:"bloopi-logo"
        })]
      }),jsxRuntimeExports.jsxs(motion.div,{
        className:"aichat-styleBtns",initial:{
          opacity:1,height:"auto"
        },animate:c,children:[jsxRuntimeExports.jsxs("button",{
          onClick:()=>a("Professional",e),className:"ai-styleBtn",type:"button",children:[jsxRuntimeExports.jsx("svg",{
            viewBox:"0 0 16 16",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
              d:"m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001zm-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708l-1.585-1.585z"
            })
          }),jsxRuntimeExports.jsx("span",{
            children:"Professional"
          })]
        }),jsxRuntimeExports.jsxs("button",{
          onClick:()=>a("Polite",e),className:"ai-styleBtn",type:"button",children:[jsxRuntimeExports.jsx("svg",{
            viewBox:"0 0 16 16",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
              d:"m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001zm-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708l-1.585-1.585z"
            })
          }),jsxRuntimeExports.jsx("span",{
            children:"Polite"
          })]
        }),jsxRuntimeExports.jsxs("button",{
          onClick:()=>a("Witty",e),className:"ai-styleBtn",type:"button",children:[jsxRuntimeExports.jsx("svg",{
            viewBox:"0 0 16 16",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
              d:"m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001zm-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708l-1.585-1.585z"
            })
          }),jsxRuntimeExports.jsx("span",{
            children:"Witty"
          })]
        }),jsxRuntimeExports.jsxs("button",{
          onClick:()=>a("Funny",e),className:"ai-styleBtn",type:"button",children:[jsxRuntimeExports.jsx("svg",{
            viewBox:"0 0 16 16",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
              d:"m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001zm-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708l-1.585-1.585z"
            })
          }),jsxRuntimeExports.jsx("span",{
            children:"Funny"
          })]
        }),jsxRuntimeExports.jsxs("button",{
          onClick:()=>a("Inspiration",e),className:"ai-styleBtn",type:"button",children:[jsxRuntimeExports.jsx("svg",{
            viewBox:"0 0 16 16",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
              d:"m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001zm-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708l-1.585-1.585z"
            })
          }),jsxRuntimeExports.jsx("span",{
            children:"Inspiration"
          })]
        })]
      })]
    })
  })
},
AIMessagingPopup=({
  setShowAIPopup:e,chatText:i,setChatText:s,btnStyle:r,loadingAIResponse:a,aiResponseText:n,aiResponseErr:o,handleChatStyleBtnClick:l
})=>{
  const[c,p]=reactExports.useState(i),
  [d,u]=reactExports.useState(!1),
  x=reactExports.useRef(null),
  g=reactExports.useRef(null),
  f=()=>{
    e(!1)
  };
  return jsxRuntimeExports.jsxs(AnimatePresence,{
    children:[" ",jsxRuntimeExports.jsxs(motion.div,{
      initial:{
        opacity:0,y:-20
      },animate:{
        opacity:1,y:0
      },exit:{
        opacity:0,y:-20,transition:{
          duration:.5
        }
      },ref:g,className:"AIMessagingPopup-wrapper",children:[jsxRuntimeExports.jsx(motion.button,{
        initial:{
          opacity:0,width:0
        },animate:{
          opacity:1,width:"100%",transition:{
            duration:.3
          }
        },exit:{
          opacity:0,height:0,transition:{
            duration:.6
          }
        },onClick:f,className:"popup-overlay",type:"button"
      }),jsxRuntimeExports.jsx(motion.div,{
        initial:{
          height:0,opacity:0
        },animate:{
          height:"auto",opacity:1,transition:{
            delay:.4
          }
        },exit:{
          height:0,opacity:0
        },className:"popup-content",children:jsxRuntimeExports.jsxs("div",{
          className:"popup-content-wrapper",children:[jsxRuntimeExports.jsx("button",{
            onClick:f,className:"header-top-close-btn",type:"button",children:jsxRuntimeExports.jsx("svg",{
              viewBox:"0 0 18 2",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
                d:"M 1,1 H 17",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",id:"path1"
              })
            })
          }),jsxRuntimeExports.jsxs(motion.div,{
            initial:{
              opacity:0,y:20
            },animate:{
              opacity:1,y:0,transition:{
                duration:.5,delay:.5
              }
            },exit:{
              opacity:0,y:20
            },className:"popup-header",children:[jsxRuntimeExports.jsx("button",{
              onClick:f,className:"header-btn cancel",type:"button",children:"Cancel"
            }),jsxRuntimeExports.jsx("button",{
              onClick:()=>{
                l(r,c)
              },className:"header-btn regenerate",type:"button",children:"Regenerate"
            }),jsxRuntimeExports.jsx("button",{
              onClick:()=>{
                if(g.current){
                  const y=g.current.closest("app-messaging-thread-view"),m=y?.querySelector("app-messaging-typing-box textarea.TextArea"),b=x.current;if(m&&b){
                    m.focus(),m.value=purify.sanitize(b.value.trim()),m.focus();const E=new Event("input",{
                      bubbles:!0
                    });m.dispatchEvent(E),s(b.value.trim()),f()
                  }
                }
              },className:"header-btn update",type:"button",children:"Update"
            })]
          }),jsxRuntimeExports.jsxs(motion.div,{
            initial:{
              opacity:0,y:20
            },animate:{
              opacity:1,y:0,transition:{
                duration:.5,delay:.6
              }
            },exit:{
              opacity:0,y:20
            },className:"popup-body",children:[o.err&&jsxRuntimeExports.jsx("p",{
              className:"error-text",children:o.errMsg
            }),jsxRuntimeExports.jsxs("div",{
              className:"input-wrapper",children:[jsxRuntimeExports.jsx("textarea",{
                ref:x,id:"AIMessagingPopup_regenerate_input",value:o.err?c:n||"",onChange:y=>(m=>{
                  const b=purify.sanitize(m.target.value);p(b),u(!1)
                })(y)
              }),jsxRuntimeExports.jsxs("button",{
                onClick:()=>{
                  const y=x.current;y&&copyToClipboard(y?.value).finally(()=>{
                    u(!0)
                  })
                },title:"Copy",className:"text-copy",type:"button",children:[!d&&jsxRuntimeExports.jsxs("svg",{
                  viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[jsxRuntimeExports.jsx("path",{
                    "fill-rule":"evenodd","clip-rule":"evenodd",d:"M21 8C21 6.34315 19.6569 5 18 5H10C8.34315 5 7 6.34315 7 8V20C7 21.6569 8.34315 23 10 23H18C19.6569 23 21 21.6569 21 20V8ZM19 8C19 7.44772 18.5523 7 18 7H10C9.44772 7 9 7.44772 9 8V20C9 20.5523 9.44772 21 10 21H18C18.5523 21 19 20.5523 19 20V8Z",fill:"currentColor"
                  }),jsxRuntimeExports.jsx("path",{
                    d:"M6 3H16C16.5523 3 17 2.55228 17 2C17 1.44772 16.5523 1 16 1H6C4.34315 1 3 2.34315 3 4V18C3 18.5523 3.44772 19 4 19C4.55228 19 5 18.5523 5 18V4C5 3.44772 5.44772 3 6 3Z",fill:"currentColor"
                  })]
                }),d&&jsxRuntimeExports.jsx("span",{
                  children:"Copied"
                })]
              })]
            }),a&&jsxRuntimeExports.jsx("div",{
              className:"loading",children:jsxRuntimeExports.jsxs("p",{
                className:"loading-text",children:[jsxRuntimeExports.jsx("svg",{
                  className:"loader",viewBox:"25 25 50 50",children:jsxRuntimeExports.jsx("circle",{
                    cx:"50",cy:"50",r:"20"
                  })
                }),jsxRuntimeExports.jsx("span",{
                  children:"Generating ..."
                })]
              })
            })]
          }),jsxRuntimeExports.jsxs(motion.div,{
            initial:{
              opacity:0,y:20
            },animate:{
              opacity:1,y:0,transition:{
                duration:.5,delay:.7
              }
            },exit:{
              opacity:0,y:20
            },className:"popup-footer",children:[jsxRuntimeExports.jsxs("div",{
              className:"popup-footer-heading",children:[jsxRuntimeExports.jsx("h3",{
                className:"footer-title",children:"Change Tone"
              }),jsxRuntimeExports.jsx(BloopiIcon,{
                className:"bloopi-logo"
              })]
            }),jsxRuntimeExports.jsxs("div",{
              className:"btns-wrapper",children:[jsxRuntimeExports.jsxs("button",{
                onClick:()=>{
                  l("Professional",i),u(!1)
                },className:"ai-styleBtn "+(r==="Professional"?"active":""),type:"button",children:[jsxRuntimeExports.jsx("svg",{
                  version:"1.1",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 297 297",children:jsxRuntimeExports.jsxs("g",{
                    children:[jsxRuntimeExports.jsx("circle",{
                      fill:"#FFDB77",cx:"148.5",cy:"62.821",r:"55.321"
                    }),jsxRuntimeExports.jsx("path",{
                      fill:"#13829B",d:`M210.948,174.042H86.052c-6.93,0-12.958,4.748-14.582,11.485l-20.601,85.458\r
		c-2.275,9.436,4.876,18.515,14.582,18.515h166.098c9.706,0,16.857-9.079,14.582-18.515l-20.601-85.458\r
		C223.906,178.79,217.878,174.042,210.948,174.042z`
                    }),jsxRuntimeExports.jsxs("g",{
                      children:[jsxRuntimeExports.jsx("polygon",{
                        fill:"#28D2E4",points:`168.166,174.042 148.5,174.042 128.833,174.042 118.166,249.5 148.5,289.5 178.833,249.5 \r
					`
                      }),jsxRuntimeExports.jsxs("g",{
                        children:[jsxRuntimeExports.jsx("path",{
                          fill:"#22313F",d:`M148.5,125.642c34.64,0,62.821-28.181,62.821-62.821S183.139,0,148.5,0\r
				S85.679,28.181,85.679,62.821S113.86,125.642,148.5,125.642z M148.5,15c26.369,0,47.821,21.452,47.821,47.821\r
				s-21.452,47.821-47.821,47.821s-47.821-21.452-47.821-47.821S122.131,15,148.5,15z`
                        }),jsxRuntimeExports.jsx("path",{
                          fill:"#22313F",d:`M253.422,269.227l-20.601-85.458c-2.445-10.143-11.439-17.227-21.874-17.227\r
				c-13.085,0-113.2,0-124.896,0c-10.434,0-19.429,7.084-21.874,17.227l-20.601,85.458C40.166,283.375,50.88,297,65.45,297h166.099\r
				C246.101,297,256.839,283.395,253.422,269.227z M161.652,181.542l9.318,65.915l-22.47,29.631l-22.47-29.631l9.318-65.915\r
				L161.652,181.542L161.652,181.542z M58.159,272.743l20.601-85.459c0.815-3.381,3.813-5.742,7.292-5.742h34.146l-9.458,66.908\r
				c-0.28,1.98,0.242,3.989,1.45,5.581L133.4,282H65.45C60.6,282,57.021,277.464,58.159,272.743z M231.549,282H163.6l21.209-27.968\r
				c1.208-1.593,1.73-3.602,1.45-5.581l-9.458-66.908h34.146c3.478,0,6.477,2.361,7.292,5.743l20.601,85.458\r
				C239.977,277.46,236.404,282,231.549,282z`
                        })]
                      })]
                    })]
                  })
                }),jsxRuntimeExports.jsx("span",{
                  children:"Professional"
                })]
              }),jsxRuntimeExports.jsxs("button",{
                onClick:()=>{
                  l("Polite",i),u(!1)
                },className:"ai-styleBtn "+(r==="Polite"?"active":""),type:"button",children:[jsxRuntimeExports.jsx("svg",{
                  fill:"#FFCC4D",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 247 260",children:jsxRuntimeExports.jsx("path",{
                    d:`M242.4,148.5c-1.9,5.7-5.8,11.3-12.7,16.7c-9.9,7.7-27,6.6-33.3-6.8c-4.4-9.3-1.1-17,0.2-20.5c2.9-8.1,4-17.8,1-24.4\r
	c-1.9-4.2,4.1-6.7,7.7-4.4c3.7,2.4,8.2,9.2,7,19.3s8,8.8,9.9,1.4c1.9-7.4-6.9-17.4-14.3-21.5L92,43l5.3-9.4l22.4,12.6l23-40.8\r
	c1.8-3.2,5.9-4.4,9.2-2.6l59.5,33.5c3.2,1.8,4.4,5.9,2.6,9.2l-23,40.8L211,97.8c2.5-0.4,6.2-0.4,11,1.2c6.5,2.2,13.2,8.6,16.5,14.6\r
	C241.3,118.7,248.3,130.2,242.4,148.5z M187.5,165.4c0,51.1-41.5,92.6-92.6,92.6c-51.1,0-92.6-41.5-92.6-92.6\r
	c0-51.1,41.5-92.6,92.6-92.6C146,72.8,187.5,114.3,187.5,165.4z M96.7,188.9c0.3,0,0.6,0,1,0c8.9-0.3,16.7-4.3,21.4-11.1l-9.3-6.4\r
	c-2.6,3.8-7.1,6-12.4,6.2c-5.7,0.2-11-2.1-14.2-6.2l-8.9,7C79.4,185,87.8,188.9,96.7,188.9z M151.6,218.2l-9.4-6.2\r
	c-5,7.6-13.3,12.3-22.1,12.6c-8.8,0.4-17.1-3.6-22.9-10.9l-8.9,7c7.7,9.7,18.8,15.2,30.6,15.2c0.5,0,1,0,1.5,0\r
	C132.9,235.3,144.5,228.7,151.6,218.2z M177.7,177.9l-8.2-5.6c-2.3,3.3-6.3,5.3-10.9,5.5c-5,0.2-9.7-1.9-12.5-5.5l-7.8,6.1\r
	c4.6,5.8,11.9,9.3,19.8,9.3c0.3,0,0.6,0,0.8,0C166.8,187.4,173.6,183.9,177.7,177.9z`
                  })
                }),jsxRuntimeExports.jsx("span",{
                  children:"Polite"
                })]
              }),jsxRuntimeExports.jsxs("button",{
                onClick:()=>{
                  l("Witty",i),u(!1)
                },className:"ai-styleBtn "+(r==="Witty"?"active":""),type:"button",children:[jsxRuntimeExports.jsxs("svg",{
                  version:"1.1",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512.009 512.009",children:[jsxRuntimeExports.jsx("circle",{
                    fill:"#F7B239",cx:"256.004",cy:"256.004",r:"256.004"
                  }),jsxRuntimeExports.jsxs("g",{
                    children:[jsxRuntimeExports.jsx("path",{
                      fill:"#E09B2D",d:`M121.499,390.501C29.407,298.407,22.15,153.608,99.723,53.204\r
		c-8.593,6.638-16.861,13.895-24.743,21.777c-99.974,99.974-99.974,262.065,0,362.038s262.065,99.974,362.038,0\r
		c7.881-7.881,15.138-16.15,21.777-24.743C358.392,489.85,213.593,482.593,121.499,390.501z`
                    }),jsxRuntimeExports.jsx("path",{
                      fill:"#E09B2D",d:`M256.001,378.454c-9.558,0-19.114-1.303-28.407-3.908c-5.045-1.416-7.989-6.652-6.575-11.699\r
		c1.414-5.045,6.651-7.991,11.698-6.575c15.234,4.271,31.335,4.271,46.569,0c5.049-1.413,10.283,1.53,11.698,6.575\r
		c1.414,5.045-1.53,10.283-6.575,11.699C275.115,377.151,265.558,378.454,256.001,378.454z`
                    })]
                  }),jsxRuntimeExports.jsxs("g",{
                    children:[jsxRuntimeExports.jsx("path",{
                      fill:"#4D4D4D",d:`M357.944,166.633c-19.358,0-35.107,15.749-35.107,35.107s15.749,35.107,35.107,35.107\r
		s35.107-15.749,35.107-35.107S377.303,166.633,357.944,166.633z`
                    }),jsxRuntimeExports.jsx("path",{
                      fill:"#4D4D4D",d:`M184.832,218.274c1.776,2.974,4.925,4.624,8.154,4.623c1.656,0,3.334-0.434,4.858-1.345\r
		c4.499-2.688,5.966-8.513,3.279-13.012c-10.46-17.506-28.878-27.957-49.27-27.957c-20.393,0-38.812,10.451-49.272,27.957\r
		c-2.687,4.499-1.22,10.325,3.279,13.012c4.5,2.688,10.325,1.22,13.012-3.279c7-11.718,19.329-18.714,32.98-18.714\r
		C165.501,199.559,177.832,206.555,184.832,218.274z`
                    }),jsxRuntimeExports.jsx("path",{
                      fill:"#4D4D4D",d:`M345.774,277.019c-4.495-2.686-10.324-1.221-13.012,3.279\r
		c-16.295,27.273-44.991,43.556-76.761,43.556s-60.466-16.283-76.761-43.556c-2.687-4.498-8.512-5.965-13.012-3.279\r
		c-4.499,2.688-5.966,8.513-3.279,13.012c19.753,33.061,54.538,52.8,93.052,52.8s73.299-19.739,93.052-52.8\r
		C351.74,285.532,350.271,279.706,345.774,277.019z`
                    })]
                  })]
                }),jsxRuntimeExports.jsx("span",{
                  children:"Witty"
                })]
              }),jsxRuntimeExports.jsxs("button",{
                onClick:()=>{
                  l("Funny",i),u(!1)
                },className:"ai-styleBtn "+(r==="Funny"?"active":""),type:"button",children:[jsxRuntimeExports.jsxs("svg",{
                  viewBox:"0 0 36 36",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",preserveAspectRatio:"xMidYMid meet",children:[jsxRuntimeExports.jsx("path",{
                    fill:"#FFCC4D",d:"M36 18c0 9.941-8.059 18-18 18c-9.94 0-18-8.059-18-18C0 8.06 8.06 0 18 0c9.941 0 18 8.06 18 18"
                  }),jsxRuntimeExports.jsx("path",{
                    fill:"#664500",d:"M18 22c-3.623 0-6.027-.422-9-1c-.679-.131-2 0-2 2c0 4 4.595 9 11 9c6.404 0 11-5 11-9c0-2-1.321-2.132-2-2c-2.973.578-5.377 1-9 1z"
                  }),jsxRuntimeExports.jsx("path",{
                    fill:"#FFF",d:"M9 23s3 1 9 1s9-1 9-1s-2 4-9 4s-9-4-9-4z"
                  }),jsxRuntimeExports.jsx("path",{
                    fill:"#664500",d:"M6.001 20a1 1 0 0 1-.601-1.799c.143-.107 2.951-2.183 6.856-2.933C9.781 14.027 7.034 14 6.999 14A1.001 1.001 0 0 1 7 12c.221 0 5.452.038 8.707 3.293A1 1 0 0 1 15 17c-4.613 0-8.363 2.772-8.4 2.8a.996.996 0 0 1-.599.2zm23.998-.001a.998.998 0 0 1-.598-.198C29.363 19.772 25.59 17 21 17a.999.999 0 0 1-.707-1.707C23.549 12.038 28.779 12 29 12a1 1 0 0 1 .002 2c-.036 0-2.783.027-5.258 1.268c3.905.75 6.713 2.825 6.855 2.933a1 1 0 0 1-.6 1.798z"
                  })]
                }),jsxRuntimeExports.jsx("span",{
                  children:"Funny"
                })]
              }),jsxRuntimeExports.jsxs("button",{
                onClick:()=>{
                  l("Inspiration",i),u(!1)
                },className:"ai-styleBtn "+(r==="Inspiration"?"active":""),type:"button",children:[jsxRuntimeExports.jsxs("svg",{
                  version:"1.1",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",children:[jsxRuntimeExports.jsx("circle",{
                    fill:"#FFDA44",cx:"256",cy:"179.685",r:"179.685"
                  }),jsxRuntimeExports.jsx("path",{
                    fill:"#FF9811",d:`M126.619,179.679c0-90.699,67.205-165.687,154.534-177.92C272.934,0.609,264.54,0,256.005,0\r
	C156.77,0,76.325,80.447,76.325,179.679c0,99.235,80.446,179.682,179.681,179.682c8.535,0,16.929-0.609,25.147-1.76\r
	C193.823,345.369,126.619,270.379,126.619,179.679z`
                  }),jsxRuntimeExports.jsxs("g",{
                    children:[jsxRuntimeExports.jsx("circle",{
                      fill:"#FFFFFF",cx:"323.965",cy:"231.079",r:"54.372"
                    }),jsxRuntimeExports.jsx("circle",{
                      fill:"#FFFFFF",cx:"351.15",cy:"122.336",r:"27.186"
                    })]
                  }),jsxRuntimeExports.jsx("path",{
                    fill:"#818085",d:`M201.634,421.38v36.248c0,30.028,24.344,54.372,54.372,54.372c30.028,0,54.372-24.344,54.372-54.372\r
	V421.38H201.634z`
                  }),jsxRuntimeExports.jsx("path",{
                    fill:"#565659",d:"M201.634,421.38v36.248c0,30.028,24.344,54.372,54.372,54.372c0-27.712,0-90.62,0-90.62H201.634z"
                  }),jsxRuntimeExports.jsx("rect",{
                    x:"174.443",y:"339.823",fill:"#DEDDE0",width:"163.115",height:"108.743"
                  }),jsxRuntimeExports.jsxs("g",{
                    children:[jsxRuntimeExports.jsx("rect",{
                      x:"174.443",y:"339.823",fill:"#BDBCC1",width:"81.557",height:"54.372"
                    }),jsxRuntimeExports.jsx("rect",{
                      x:"174.443",y:"394.194",fill:"#BDBCC1",width:"163.115",height:"54.372"
                    })]
                  }),jsxRuntimeExports.jsx("rect",{
                    x:"174.443",y:"394.194",fill:"#ACABB1",width:"81.557",height:"54.372"
                  })]
                }),jsxRuntimeExports.jsx("span",{
                  children:"Inspiration"
                })]
              })]
            })]
          })]
        })
      })]
    })]
  })
},
AIMessaginBox=({
  isAllowedToBid:e,textareaInput:i,parent:s
})=>{
  const r=useBrowserEncryptKeyStore(M=>M.browserEncryptKey),
  a=useAIModelStore(M=>M.AIModel),
  [n,o]=reactExports.useState(""),
  l=reactExports.useRef(null),
  c=reactExports.useRef(null),
  [p,d]=reactExports.useState(!1),
  [u,x]=reactExports.useState(""),
  [g,f]=reactExports.useState(!1),
  [y,m]=reactExports.useState(!1),
  [b,E]=reactExports.useState(null),
  [_,k]=reactExports.useState({
    err:!1,errMsg:""
  }),
  P=async(M,j)=>{
    if(j.trim().split(/\s+/).filter(C=>C).length>=minWordsForTextGeneration){
      x(M),
      m(!0),
      f(!0),
      E(null);
      const C=`Please revise the following chat message to maintain its original meaning and context while adopting "${M
      }" tone in english. Kindly refrain from adding any suggestions or additional content. Here is the chat message: "${j
      }"`,
      D=await generateText(r.key,r.tab_id,{
        prompt:C,AIModel:a
      });
      D.hasErr?k({
        err:!0,errMsg:D.data
      }):(E(D.data),k({
        err:!1,errMsg:""
      })),
      m(!1)
    }
    else k({
      err:!0,errMsg:`You need at least ${minWordsForTextGeneration
      } words`
    })
  };
  return reactExports.useEffect(()=>{
    l.current=i;const M=s.querySelector('app-messaging-typing-box fl-icon[fltrackinglabel="ChatboxSendButton"]');c.current=M;const j=(R=null)=>{
      const S=R?R.target:l.current;S&&o(S.value)
    },C=R=>{
      R.key==="Enter"&&o(`
`)
    },D=()=>{
      o(`
`)
    };return l.current&&(l.current.addEventListener("input",j),l.current.addEventListener("keydown",C)),c.current&&c.current.addEventListener("click",D),()=>{
      l.current&&(l.current.removeEventListener("input",j),l.current.removeEventListener("keydown",C)),c.current&&c.current.removeEventListener("click",D)
    }
  },[i]),
  jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment,{
    children:e&&jsxRuntimeExports.jsx(AnimatePresence,{
      children:jsxRuntimeExports.jsxs("div",{
        className:"AIMessaginBox",children:[jsxRuntimeExports.jsx(AIMessagingBoxBtns,{
          chatText:n,setChatText:o,showAIBtns:p,setShowAIBtns:d,handleChatStyleBtnClick:P
        }),g&&jsxRuntimeExports.jsx(AIMessagingPopup,{
          chatText:n,setChatText:o,btnStyle:u,setShowAIPopup:f,loadingAIResponse:y,aiResponseText:b,aiResponseErr:_,handleChatStyleBtnClick:P
        })]
      })
    })
  })
};
var lottie$2={
  exports:{
    
  }
},
lottie$1=lottie$2.exports,
hasRequiredLottie;
function requireLottie(){
  return hasRequiredLottie||(hasRequiredLottie=1,(function(module,exports){
    var factory;typeof document<"u"&&typeof navigator<"u"&&(factory=function(){
      var svgNS="http://www.w3.org/2000/svg",locationHref="",_useWebWorker=!1,initialDefaultFrame=-999999,setWebWorker=function(e){
        _useWebWorker=!!e
      },getWebWorker=function(){
        return _useWebWorker
      },setLocationHref=function(e){
        locationHref=e
      },getLocationHref=function(){
        return locationHref
      };function createTag(e){
        return document.createElement(e)
      }
      function extendPrototype(e,i){
        var s,r,a=e.length;for(s=0;s<a;s+=1)for(var n in r=e[s].prototype)Object.prototype.hasOwnProperty.call(r,n)&&(i.prototype[n]=r[n])
      }
      function getDescriptor(e,i){
        return Object.getOwnPropertyDescriptor(e,i)
      }
      function createProxyFunction(e){
        function i(){
          
        }
        return i.prototype=e,i
      }
      var audioControllerFactory=(function(){
        function e(i){
          this.audios=[],this.audioFactory=i,this._volume=1,this._isMuted=!1
        }
        return e.prototype={
          addAudio:function(i){
            this.audios.push(i)
          },pause:function(){
            var i,s=this.audios.length;for(i=0;i<s;i+=1)this.audios[i].pause()
          },resume:function(){
            var i,s=this.audios.length;for(i=0;i<s;i+=1)this.audios[i].resume()
          },setRate:function(i){
            var s,r=this.audios.length;for(s=0;s<r;s+=1)this.audios[s].setRate(i)
          },createAudio:function(i){
            return this.audioFactory?this.audioFactory(i):window.Howl?new window.Howl({
              src:[i]
            }):{
              isPlaying:!1,play:function(){
                this.isPlaying=!0
              },seek:function(){
                this.isPlaying=!1
              },playing:function(){
                
              },rate:function(){
                
              },setVolume:function(){
                
              }
            }
          },setAudioFactory:function(i){
            this.audioFactory=i
          },setVolume:function(i){
            this._volume=i,this._updateVolume()
          },mute:function(){
            this._isMuted=!0,this._updateVolume()
          },unmute:function(){
            this._isMuted=!1,this._updateVolume()
          },getVolume:function(){
            return this._volume
          },_updateVolume:function(){
            var i,s=this.audios.length;for(i=0;i<s;i+=1)this.audios[i].volume(this._volume*(this._isMuted?0:1))
          }
        },function(){
          return new e
        }
      })(),createTypedArray=(function(){
        function e(i,s){
          var r,a=0,n=[];switch(i){
            case"int16":case"uint8c":r=1;break;default:r=1.1
          }
          for(a=0;a<s;a+=1)n.push(r);return n
        }
        return typeof Uint8ClampedArray=="function"&&typeof Float32Array=="function"?function(i,s){
          return i==="float32"?new Float32Array(s):i==="int16"?new Int16Array(s):i==="uint8c"?new Uint8ClampedArray(s):e(i,s)
        }
        :e
      })();function createSizedArray(e){
        return Array.apply(null,{
          length:e
        })
      }
      function _typeof$6(e){
        return _typeof$6=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){
          return typeof i
        }
        :function(i){
          return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i
        },_typeof$6(e)
      }
      var subframeEnabled=!0,expressionsPlugin=null,expressionsInterfaces=null,idPrefix$1="",isSafari=/^((?!chrome|android).)*safari/i.test(navigator.userAgent),bmPow=Math.pow,bmSqrt=Math.sqrt,bmFloor=Math.floor,bmMax=Math.max,bmMin=Math.min,BMMath={
        
      };(function(){
        var e,i=["abs","acos","acosh","asin","asinh","atan","atanh","atan2","ceil","cbrt","expm1","clz32","cos","cosh","exp","floor","fround","hypot","imul","log","log1p","log2","log10","max","min","pow","random","round","sign","sin","sinh","sqrt","tan","tanh","trunc","E","LN10","LN2","LOG10E","LOG2E","PI","SQRT1_2","SQRT2"],s=i.length;for(e=0;e<s;e+=1)BMMath[i[e]]=Math[i[e]]
      })(),BMMath.random=Math.random,BMMath.abs=function(e){
        if(_typeof$6(e)==="object"&&e.length){
          var i,s=createSizedArray(e.length),r=e.length;for(i=0;i<r;i+=1)s[i]=Math.abs(e[i]);return s
        }
        return Math.abs(e)
      };var defaultCurveSegments=150,degToRads=Math.PI/180,roundCorner=.5519;function styleDiv(e){
        e.style.position="absolute",e.style.top=0,e.style.left=0,e.style.display="block",e.style.transformOrigin="0 0",e.style.webkitTransformOrigin="0 0",e.style.backfaceVisibility="visible",e.style.webkitBackfaceVisibility="visible",e.style.transformStyle="preserve-3d",e.style.webkitTransformStyle="preserve-3d",e.style.mozTransformStyle="preserve-3d"
      }
      function BMEnterFrameEvent(e,i,s,r){
        this.type=e,this.currentTime=i,this.totalTime=s,this.direction=r<0?-1:1
      }
      function BMCompleteEvent(e,i){
        this.type=e,this.direction=i<0?-1:1
      }
      function BMCompleteLoopEvent(e,i,s,r){
        this.type=e,this.currentLoop=s,this.totalLoops=i,this.direction=r<0?-1:1
      }
      function BMSegmentStartEvent(e,i,s){
        this.type=e,this.firstFrame=i,this.totalFrames=s
      }
      function BMDestroyEvent(e,i){
        this.type=e,this.target=i
      }
      function BMRenderFrameErrorEvent(e,i){
        this.type="renderFrameError",this.nativeError=e,this.currentTime=i
      }
      function BMConfigErrorEvent(e){
        this.type="configError",this.nativeError=e
      }
      var createElementID=(_count=0,function(){
        return idPrefix$1+"__lottie_element_"+(_count+=1)
      }),_count;function HSVtoRGB(e,i,s){
        var r,a,n,o,l,c,p,d;switch(c=s*(1-i),p=s*(1-(l=6*e-(o=Math.floor(6*e)))*i),d=s*(1-(1-l)*i),o%6){
          case 0:r=s,a=d,n=c;break;case 1:r=p,a=s,n=c;break;case 2:r=c,a=s,n=d;break;case 3:r=c,a=p,n=s;break;case 4:r=d,a=c,n=s;break;case 5:r=s,a=c,n=p
        }
        return[r,a,n]
      }
      function RGBtoHSV(e,i,s){
        var r,a=Math.max(e,i,s),n=Math.min(e,i,s),o=a-n,l=a===0?0:o/a,c=a/255;switch(a){
          case n:r=0;break;case e:r=i-s+o*(i<s?6:0),r/=6*o;break;case i:r=s-e+2*o,r/=6*o;break;case s:r=e-i+4*o,r/=6*o
        }
        return[r,l,c]
      }
      function addSaturationToRGB(e,i){
        var s=RGBtoHSV(255*e[0],255*e[1],255*e[2]);return s[1]+=i,s[1]>1?s[1]=1:s[1]<=0&&(s[1]=0),HSVtoRGB(s[0],s[1],s[2])
      }
      function addBrightnessToRGB(e,i){
        var s=RGBtoHSV(255*e[0],255*e[1],255*e[2]);return s[2]+=i,s[2]>1?s[2]=1:s[2]<0&&(s[2]=0),HSVtoRGB(s[0],s[1],s[2])
      }
      function addHueToRGB(e,i){
        var s=RGBtoHSV(255*e[0],255*e[1],255*e[2]);return s[0]+=i/360,s[0]>1?s[0]-=1:s[0]<0&&(s[0]+=1),HSVtoRGB(s[0],s[1],s[2])
      }
      var rgbToHex=(function(){
        var e,i,s=[];for(e=0;e<256;e+=1)i=e.toString(16),s[e]=i.length===1?"0"+i:i;return function(r,a,n){
          return r<0&&(r=0),a<0&&(a=0),n<0&&(n=0),"#"+s[r]+s[a]+s[n]
        }
      })(),setSubframeEnabled=function(e){
        subframeEnabled=!!e
      },getSubframeEnabled=function(){
        return subframeEnabled
      },setExpressionsPlugin=function(e){
        expressionsPlugin=e
      },getExpressionsPlugin=function(){
        return expressionsPlugin
      },setExpressionInterfaces=function(e){
        expressionsInterfaces=e
      },getExpressionInterfaces=function(){
        return expressionsInterfaces
      },setDefaultCurveSegments=function(e){
        defaultCurveSegments=e
      },getDefaultCurveSegments=function(){
        return defaultCurveSegments
      },setIdPrefix=function(e){
        idPrefix$1=e
      };function createNS(e){
        return document.createElementNS(svgNS,e)
      }
      function _typeof$5(e){
        return _typeof$5=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){
          return typeof i
        }
        :function(i){
          return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i
        },_typeof$5(e)
      }
      var dataManager=(function(){
        var e,i,s=1,r=[],a={
          onmessage:function(){
            
          },postMessage:function(c){
            e({
              data:c
            })
          }
        },n={
          postMessage:function(c){
            a.onmessage({
              data:c
            })
          }
        };function o(){
          i||(i=(function(c){
            if(window.Worker&&window.Blob&&getWebWorker()){
              var p=new Blob(["var _workerSelf = self; self.onmessage = ",c.toString()],{
                type:"text/javascript"
              }),d=URL.createObjectURL(p);return new Worker(d)
            }
            return e=c,a
          })(function(c){
            if(n.dataManager||(n.dataManager=(function(){
              function d(j,C){
                var D,R,S,V,N,I,L=j.length;for(R=0;R<L;R+=1)if("ks"in(D=j[R])&&!D.completed){
                  if(D.completed=!0,D.hasMask){
                    var F=D.masksProperties;for(V=F.length,S=0;S<V;S+=1)if(F[S].pt.k.i)g(F[S].pt.k);else for(I=F[S].pt.k.length,N=0;N<I;N+=1)F[S].pt.k[N].s&&g(F[S].pt.k[N].s[0]),F[S].pt.k[N].e&&g(F[S].pt.k[N].e[0])
                  }
                  D.ty===0?(D.layers=u(D.refId,C),d(D.layers,C)):D.ty===4?x(D.shapes):D.ty===5&&P(D)
                }
              }
              function u(j,C){
                var D=(function(R,S){
                  for(var V=0,N=S.length;V<N;){
                    if(S[V].id===R)return S[V];V+=1
                  }
                  return null
                })(j,C);return D?D.layers.__used?JSON.parse(JSON.stringify(D.layers)):(D.layers.__used=!0,D.layers):null
              }
              function x(j){
                var C,D,R;for(C=j.length-1;C>=0;C-=1)if(j[C].ty==="sh")if(j[C].ks.k.i)g(j[C].ks.k);else for(R=j[C].ks.k.length,D=0;D<R;D+=1)j[C].ks.k[D].s&&g(j[C].ks.k[D].s[0]),j[C].ks.k[D].e&&g(j[C].ks.k[D].e[0]);else j[C].ty==="gr"&&x(j[C].it)
              }
              function g(j){
                var C,D=j.i.length;for(C=0;C<D;C+=1)j.i[C][0]+=j.v[C][0],j.i[C][1]+=j.v[C][1],j.o[C][0]+=j.v[C][0],j.o[C][1]+=j.v[C][1]
              }
              function f(j,C){
                var D=C?C.split("."):[100,100,100];return j[0]>D[0]||!(D[0]>j[0])&&(j[1]>D[1]||!(D[1]>j[1])&&(j[2]>D[2]||!(D[2]>j[2])&&null))
              }
              var y,m=(function(){
                var j=[4,4,14];function C(R){
                  var S=R.t.d;R.t.d={
                    k:[{
                      s:S,t:0
                    }]
                  }
                }
                function D(R){
                  var S,V=R.length;for(S=0;S<V;S+=1)R[S].ty===5&&C(R[S])
                }
                return function(R){
                  if(f(j,R.v)&&(D(R.layers),R.assets)){
                    var S,V=R.assets.length;for(S=0;S<V;S+=1)R.assets[S].layers&&D(R.assets[S].layers)
                  }
                }
              })(),b=(y=[4,7,99],function(j){
                if(j.chars&&!f(y,j.v)){
                  var C,D=j.chars.length;for(C=0;C<D;C+=1){
                    var R=j.chars[C];R.data&&R.data.shapes&&(x(R.data.shapes),R.data.ip=0,R.data.op=99999,R.data.st=0,R.data.sr=1,R.data.ks={
                      p:{
                        k:[0,0],a:0
                      },s:{
                        k:[100,100],a:0
                      },a:{
                        k:[0,0],a:0
                      },r:{
                        k:0,a:0
                      },o:{
                        k:100,a:0
                      }
                    },j.chars[C].t||(R.data.shapes.push({
                      ty:"no"
                    }),R.data.shapes[0].it.push({
                      p:{
                        k:[0,0],a:0
                      },s:{
                        k:[100,100],a:0
                      },a:{
                        k:[0,0],a:0
                      },r:{
                        k:0,a:0
                      },o:{
                        k:100,a:0
                      },sk:{
                        k:0,a:0
                      },sa:{
                        k:0,a:0
                      },ty:"tr"
                    })))
                  }
                }
              }),E=(function(){
                var j=[5,7,15];function C(R){
                  var S=R.t.p;typeof S.a=="number"&&(S.a={
                    a:0,k:S.a
                  }),typeof S.p=="number"&&(S.p={
                    a:0,k:S.p
                  }),typeof S.r=="number"&&(S.r={
                    a:0,k:S.r
                  })
                }
                function D(R){
                  var S,V=R.length;for(S=0;S<V;S+=1)R[S].ty===5&&C(R[S])
                }
                return function(R){
                  if(f(j,R.v)&&(D(R.layers),R.assets)){
                    var S,V=R.assets.length;for(S=0;S<V;S+=1)R.assets[S].layers&&D(R.assets[S].layers)
                  }
                }
              })(),_=(function(){
                var j=[4,1,9];function C(R){
                  var S,V,N,I=R.length;for(S=0;S<I;S+=1)if(R[S].ty==="gr")C(R[S].it);else if(R[S].ty==="fl"||R[S].ty==="st")if(R[S].c.k&&R[S].c.k[0].i)for(N=R[S].c.k.length,V=0;V<N;V+=1)R[S].c.k[V].s&&(R[S].c.k[V].s[0]/=255,R[S].c.k[V].s[1]/=255,R[S].c.k[V].s[2]/=255,R[S].c.k[V].s[3]/=255),R[S].c.k[V].e&&(R[S].c.k[V].e[0]/=255,R[S].c.k[V].e[1]/=255,R[S].c.k[V].e[2]/=255,R[S].c.k[V].e[3]/=255);else R[S].c.k[0]/=255,R[S].c.k[1]/=255,R[S].c.k[2]/=255,R[S].c.k[3]/=255
                }
                function D(R){
                  var S,V=R.length;for(S=0;S<V;S+=1)R[S].ty===4&&C(R[S].shapes)
                }
                return function(R){
                  if(f(j,R.v)&&(D(R.layers),R.assets)){
                    var S,V=R.assets.length;for(S=0;S<V;S+=1)R.assets[S].layers&&D(R.assets[S].layers)
                  }
                }
              })(),k=(function(){
                var j=[4,4,18];function C(R){
                  var S,V,N;for(S=R.length-1;S>=0;S-=1)if(R[S].ty==="sh")if(R[S].ks.k.i)R[S].ks.k.c=R[S].closed;else for(N=R[S].ks.k.length,V=0;V<N;V+=1)R[S].ks.k[V].s&&(R[S].ks.k[V].s[0].c=R[S].closed),R[S].ks.k[V].e&&(R[S].ks.k[V].e[0].c=R[S].closed);else R[S].ty==="gr"&&C(R[S].it)
                }
                function D(R){
                  var S,V,N,I,L,F,at=R.length;for(V=0;V<at;V+=1){
                    if((S=R[V]).hasMask){
                      var A=S.masksProperties;for(I=A.length,N=0;N<I;N+=1)if(A[N].pt.k.i)A[N].pt.k.c=A[N].cl;else for(F=A[N].pt.k.length,L=0;L<F;L+=1)A[N].pt.k[L].s&&(A[N].pt.k[L].s[0].c=A[N].cl),A[N].pt.k[L].e&&(A[N].pt.k[L].e[0].c=A[N].cl)
                    }
                    S.ty===4&&C(S.shapes)
                  }
                }
                return function(R){
                  if(f(j,R.v)&&(D(R.layers),R.assets)){
                    var S,V=R.assets.length;for(S=0;S<V;S+=1)R.assets[S].layers&&D(R.assets[S].layers)
                  }
                }
              })();function P(j){
                j.t.a.length===0&&j.t.p
              }
              var M={
                completeData:function(j){
                  j.__complete||(_(j),m(j),b(j),E(j),k(j),d(j.layers,j.assets),(function(C,D){
                    if(C){
                      var R=0,S=C.length;for(R=0;R<S;R+=1)C[R].t===1&&(C[R].data.layers=u(C[R].data.refId,D),d(C[R].data.layers,D))
                    }
                  })(j.chars,j.assets),j.__complete=!0)
                }
              };return M.checkColors=_,M.checkChars=b,M.checkPathProperties=E,M.checkShapes=k,M.completeLayers=d,M
            })()),n.assetLoader||(n.assetLoader=(function(){
              function d(u){
                var x=u.getResponseHeader("content-type");return x&&u.responseType==="json"&&x.indexOf("json")!==-1||u.response&&_typeof$5(u.response)==="object"?u.response:u.response&&typeof u.response=="string"?JSON.parse(u.response):u.responseText?JSON.parse(u.responseText):null
              }
              return{
                load:function(u,x,g,f){
                  var y,m=new XMLHttpRequest;try{
                    m.responseType="json"
                  }
                  catch{
                    
                  }
                  m.onreadystatechange=function(){
                    if(m.readyState===4)if(m.status===200)y=d(m),g(y);else try{
                      y=d(m),g(y)
                    }
                    catch(b){
                      f&&f(b)
                    }
                  };try{
                    m.open(["G","E","T"].join(""),u,!0)
                  }
                  catch{
                    m.open(["G","E","T"].join(""),x+"/"+u,!0)
                  }
                  m.send()
                }
              }
            })()),c.data.type==="loadAnimation")n.assetLoader.load(c.data.path,c.data.fullPath,function(d){
              n.dataManager.completeData(d),n.postMessage({
                id:c.data.id,payload:d,status:"success"
              })
            },function(){
              n.postMessage({
                id:c.data.id,status:"error"
              })
            });else if(c.data.type==="complete"){
              var p=c.data.animation;n.dataManager.completeData(p),n.postMessage({
                id:c.data.id,payload:p,status:"success"
              })
            }
            else c.data.type==="loadData"&&n.assetLoader.load(c.data.path,c.data.fullPath,function(d){
              n.postMessage({
                id:c.data.id,payload:d,status:"success"
              })
            },function(){
              n.postMessage({
                id:c.data.id,status:"error"
              })
            })
          }),i.onmessage=function(c){
            var p=c.data,d=p.id,u=r[d];r[d]=null,p.status==="success"?u.onComplete(p.payload):u.onError&&u.onError()
          })
        }
        function l(c,p){
          var d="processId_"+(s+=1);return r[d]={
            onComplete:c,onError:p
          },d
        }
        return{
          loadAnimation:function(c,p,d){
            o();var u=l(p,d);i.postMessage({
              type:"loadAnimation",path:c,fullPath:window.location.origin+window.location.pathname,id:u
            })
          },loadData:function(c,p,d){
            o();var u=l(p,d);i.postMessage({
              type:"loadData",path:c,fullPath:window.location.origin+window.location.pathname,id:u
            })
          },completeAnimation:function(c,p,d){
            o();var u=l(p,d);i.postMessage({
              type:"complete",animation:c,id:u
            })
          }
        }
      })(),ImagePreloader=(function(){
        var e=(function(){
          var l=createTag("canvas");l.width=1,l.height=1;var c=l.getContext("2d");return c.fillStyle="rgba(0,0,0,0)",c.fillRect(0,0,1,1),l
        })();function i(){
          this.loadedAssets+=1,this.loadedAssets===this.totalImages&&this.loadedFootagesCount===this.totalFootages&&this.imagesLoadedCb&&this.imagesLoadedCb(null)
        }
        function s(){
          this.loadedFootagesCount+=1,this.loadedAssets===this.totalImages&&this.loadedFootagesCount===this.totalFootages&&this.imagesLoadedCb&&this.imagesLoadedCb(null)
        }
        function r(l,c,p){
          var d="";if(l.e)d=l.p;else if(c){
            var u=l.p;u.indexOf("images/")!==-1&&(u=u.split("/")[1]),d=c+u
          }
          else d=p,d+=l.u?l.u:"",d+=l.p;return d
        }
        function a(l){
          var c=0,p=setInterval(function(){
            (l.getBBox().width||c>500)&&(this._imageLoaded(),clearInterval(p)),c+=1
          }.bind(this),50)
        }
        function n(l){
          var c={
            assetData:l
          },p=r(l,this.assetsPath,this.path);return dataManager.loadData(p,function(d){
            c.img=d,this._footageLoaded()
          }.bind(this),function(){
            c.img={
              
            },this._footageLoaded()
          }.bind(this)),c
        }
        function o(){
          this._imageLoaded=i.bind(this),this._footageLoaded=s.bind(this),this.testImageLoaded=a.bind(this),this.createFootageData=n.bind(this),this.assetsPath="",this.path="",this.totalImages=0,this.totalFootages=0,this.loadedAssets=0,this.loadedFootagesCount=0,this.imagesLoadedCb=null,this.images=[]
        }
        return o.prototype={
          loadAssets:function(l,c){
            var p;this.imagesLoadedCb=c;var d=l.length;for(p=0;p<d;p+=1)l[p].layers||(l[p].t&&l[p].t!=="seq"?l[p].t===3&&(this.totalFootages+=1,this.images.push(this.createFootageData(l[p]))):(this.totalImages+=1,this.images.push(this._createImageData(l[p]))))
          },setAssetsPath:function(l){
            this.assetsPath=l||""
          },setPath:function(l){
            this.path=l||""
          },loadedImages:function(){
            return this.totalImages===this.loadedAssets
          },loadedFootages:function(){
            return this.totalFootages===this.loadedFootagesCount
          },destroy:function(){
            this.imagesLoadedCb=null,this.images.length=0
          },getAsset:function(l){
            for(var c=0,p=this.images.length;c<p;){
              if(this.images[c].assetData===l)return this.images[c].img;c+=1
            }
            return null
          },createImgData:function(l){
            var c=r(l,this.assetsPath,this.path),p=createTag("img");p.crossOrigin="anonymous",p.addEventListener("load",this._imageLoaded,!1),p.addEventListener("error",function(){
              d.img=e,this._imageLoaded()
            }.bind(this),!1),p.src=c;var d={
              img:p,assetData:l
            };return d
          },createImageData:function(l){
            var c=r(l,this.assetsPath,this.path),p=createNS("image");isSafari?this.testImageLoaded(p):p.addEventListener("load",this._imageLoaded,!1),p.addEventListener("error",function(){
              d.img=e,this._imageLoaded()
            }.bind(this),!1),p.setAttributeNS("http://www.w3.org/1999/xlink","href",c),this._elementHelper.append?this._elementHelper.append(p):this._elementHelper.appendChild(p);var d={
              img:p,assetData:l
            };return d
          },imageLoaded:i,footageLoaded:s,setCacheType:function(l,c){
            l==="svg"?(this._elementHelper=c,this._createImageData=this.createImageData.bind(this)):this._createImageData=this.createImgData.bind(this)
          }
        },o
      })();function BaseEvent(){
        
      }
      BaseEvent.prototype={
        triggerEvent:function(e,i){
          if(this._cbs[e])for(var s=this._cbs[e],r=0;r<s.length;r+=1)s[r](i)
        },addEventListener:function(e,i){
          return this._cbs[e]||(this._cbs[e]=[]),this._cbs[e].push(i),function(){
            this.removeEventListener(e,i)
          }.bind(this)
        },removeEventListener:function(e,i){
          if(i){
            if(this._cbs[e]){
              for(var s=0,r=this._cbs[e].length;s<r;)this._cbs[e][s]===i&&(this._cbs[e].splice(s,1),s-=1,r-=1),s+=1;this._cbs[e].length||(this._cbs[e]=null)
            }
          }
          else this._cbs[e]=null
        }
      };var markerParser=(function(){
        function e(i){
          for(var s,r=i.split(`\r
`),a={
            
          },n=0,o=0;o<r.length;o+=1)(s=r[o].split(":")).length===2&&(a[s[0]]=s[1].trim(),n+=1);if(n===0)throw new Error;return a
        }
        return function(i){
          for(var s=[],r=0;r<i.length;r+=1){
            var a=i[r],n={
              time:a.tm,duration:a.dr
            };try{
              n.payload=JSON.parse(i[r].cm)
            }
            catch{
              try{
                n.payload=e(i[r].cm)
              }
              catch{
                n.payload={
                  name:i[r].cm
                }
              }
            }
            s.push(n)
          }
          return s
        }
      })(),ProjectInterface=(function(){
        function e(i){
          this.compositions.push(i)
        }
        return function(){
          function i(s){
            for(var r=0,a=this.compositions.length;r<a;){
              if(this.compositions[r].data&&this.compositions[r].data.nm===s)return this.compositions[r].prepareFrame&&this.compositions[r].data.xt&&this.compositions[r].prepareFrame(this.currentFrame),this.compositions[r].compInterface;r+=1
            }
            return null
          }
          return i.compositions=[],i.currentFrame=0,i.registerComposition=e,i
        }
      })(),renderers={
        
      },registerRenderer=function(e,i){
        renderers[e]=i
      };function getRenderer(e){
        return renderers[e]
      }
      function getRegisteredRenderer(){
        if(renderers.canvas)return"canvas";for(var e in renderers)if(renderers[e])return e;return""
      }
      function _typeof$4(e){
        return _typeof$4=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){
          return typeof i
        }
        :function(i){
          return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i
        },_typeof$4(e)
      }
      var AnimationItem=function(){
        this._cbs=[],this.name="",this.path="",this.isLoaded=!1,this.currentFrame=0,this.currentRawFrame=0,this.firstFrame=0,this.totalFrames=0,this.frameRate=0,this.frameMult=0,this.playSpeed=1,this.playDirection=1,this.playCount=0,this.animationData={
          
        },this.assets=[],this.isPaused=!0,this.autoplay=!1,this.loop=!0,this.renderer=null,this.animationID=createElementID(),this.assetsPath="",this.timeCompleted=0,this.segmentPos=0,this.isSubframeEnabled=getSubframeEnabled(),this.segments=[],this._idle=!0,this._completedLoop=!1,this.projectInterface=ProjectInterface(),this.imagePreloader=new ImagePreloader,this.audioController=audioControllerFactory(),this.markers=[],this.configAnimation=this.configAnimation.bind(this),this.onSetupError=this.onSetupError.bind(this),this.onSegmentComplete=this.onSegmentComplete.bind(this),this.drawnFrameEvent=new BMEnterFrameEvent("drawnFrame",0,0,0),this.expressionsPlugin=getExpressionsPlugin()
      };extendPrototype([BaseEvent],AnimationItem),AnimationItem.prototype.setParams=function(e){
        (e.wrapper||e.container)&&(this.wrapper=e.wrapper||e.container);var i="svg";e.animType?i=e.animType:e.renderer&&(i=e.renderer);var s=getRenderer(i);this.renderer=new s(this,e.rendererSettings),this.imagePreloader.setCacheType(i,this.renderer.globalData.defs),this.renderer.setProjectInterface(this.projectInterface),this.animType=i,e.loop===""||e.loop===null||e.loop===void 0||e.loop===!0?this.loop=!0:e.loop===!1?this.loop=!1:this.loop=parseInt(e.loop,10),this.autoplay=!("autoplay"in e)||e.autoplay,this.name=e.name?e.name:"",this.autoloadSegments=!Object.prototype.hasOwnProperty.call(e,"autoloadSegments")||e.autoloadSegments,this.assetsPath=e.assetsPath,this.initialSegment=e.initialSegment,e.audioFactory&&this.audioController.setAudioFactory(e.audioFactory),e.animationData?this.setupAnimation(e.animationData):e.path&&(e.path.lastIndexOf("\\")!==-1?this.path=e.path.substr(0,e.path.lastIndexOf("\\")+1):this.path=e.path.substr(0,e.path.lastIndexOf("/")+1),this.fileName=e.path.substr(e.path.lastIndexOf("/")+1),this.fileName=this.fileName.substr(0,this.fileName.lastIndexOf(".json")),dataManager.loadAnimation(e.path,this.configAnimation,this.onSetupError))
      },AnimationItem.prototype.onSetupError=function(){
        this.trigger("data_failed")
      },AnimationItem.prototype.setupAnimation=function(e){
        dataManager.completeAnimation(e,this.configAnimation)
      },AnimationItem.prototype.setData=function(e,i){
        i&&_typeof$4(i)!=="object"&&(i=JSON.parse(i));var s={
          wrapper:e,animationData:i
        },r=e.attributes;s.path=r.getNamedItem("data-animation-path")?r.getNamedItem("data-animation-path").value:r.getNamedItem("data-bm-path")?r.getNamedItem("data-bm-path").value:r.getNamedItem("bm-path")?r.getNamedItem("bm-path").value:"",s.animType=r.getNamedItem("data-anim-type")?r.getNamedItem("data-anim-type").value:r.getNamedItem("data-bm-type")?r.getNamedItem("data-bm-type").value:r.getNamedItem("bm-type")?r.getNamedItem("bm-type").value:r.getNamedItem("data-bm-renderer")?r.getNamedItem("data-bm-renderer").value:r.getNamedItem("bm-renderer")?r.getNamedItem("bm-renderer").value:getRegisteredRenderer()||"canvas";var a=r.getNamedItem("data-anim-loop")?r.getNamedItem("data-anim-loop").value:r.getNamedItem("data-bm-loop")?r.getNamedItem("data-bm-loop").value:r.getNamedItem("bm-loop")?r.getNamedItem("bm-loop").value:"";a==="false"?s.loop=!1:a==="true"?s.loop=!0:a!==""&&(s.loop=parseInt(a,10));var n=r.getNamedItem("data-anim-autoplay")?r.getNamedItem("data-anim-autoplay").value:r.getNamedItem("data-bm-autoplay")?r.getNamedItem("data-bm-autoplay").value:!r.getNamedItem("bm-autoplay")||r.getNamedItem("bm-autoplay").value;s.autoplay=n!=="false",s.name=r.getNamedItem("data-name")?r.getNamedItem("data-name").value:r.getNamedItem("data-bm-name")?r.getNamedItem("data-bm-name").value:r.getNamedItem("bm-name")?r.getNamedItem("bm-name").value:"",(r.getNamedItem("data-anim-prerender")?r.getNamedItem("data-anim-prerender").value:r.getNamedItem("data-bm-prerender")?r.getNamedItem("data-bm-prerender").value:r.getNamedItem("bm-prerender")?r.getNamedItem("bm-prerender").value:"")==="false"&&(s.prerender=!1),s.path?this.setParams(s):this.trigger("destroy")
      },AnimationItem.prototype.includeLayers=function(e){
        e.op>this.animationData.op&&(this.animationData.op=e.op,this.totalFrames=Math.floor(e.op-this.animationData.ip));var i,s,r=this.animationData.layers,a=r.length,n=e.layers,o=n.length;for(s=0;s<o;s+=1)for(i=0;i<a;){
          if(r[i].id===n[s].id){
            r[i]=n[s];break
          }
          i+=1
        }
        if((e.chars||e.fonts)&&(this.renderer.globalData.fontManager.addChars(e.chars),this.renderer.globalData.fontManager.addFonts(e.fonts,this.renderer.globalData.defs)),e.assets)for(a=e.assets.length,i=0;i<a;i+=1)this.animationData.assets.push(e.assets[i]);this.animationData.__complete=!1,dataManager.completeAnimation(this.animationData,this.onSegmentComplete)
      },AnimationItem.prototype.onSegmentComplete=function(e){
        this.animationData=e;var i=getExpressionsPlugin();i&&i.initExpressions(this),this.loadNextSegment()
      },AnimationItem.prototype.loadNextSegment=function(){
        var e=this.animationData.segments;if(!e||e.length===0||!this.autoloadSegments)return this.trigger("data_ready"),void(this.timeCompleted=this.totalFrames);var i=e.shift();this.timeCompleted=i.time*this.frameRate;var s=this.path+this.fileName+"_"+this.segmentPos+".json";this.segmentPos+=1,dataManager.loadData(s,this.includeLayers.bind(this),function(){
          this.trigger("data_failed")
        }.bind(this))
      },AnimationItem.prototype.loadSegments=function(){
        this.animationData.segments||(this.timeCompleted=this.totalFrames),this.loadNextSegment()
      },AnimationItem.prototype.imagesLoaded=function(){
        this.trigger("loaded_images"),this.checkLoaded()
      },AnimationItem.prototype.preloadImages=function(){
        this.imagePreloader.setAssetsPath(this.assetsPath),this.imagePreloader.setPath(this.path),this.imagePreloader.loadAssets(this.animationData.assets,this.imagesLoaded.bind(this))
      },AnimationItem.prototype.configAnimation=function(e){
        if(this.renderer)try{
          this.animationData=e,this.initialSegment?(this.totalFrames=Math.floor(this.initialSegment[1]-this.initialSegment[0]),this.firstFrame=Math.round(this.initialSegment[0])):(this.totalFrames=Math.floor(this.animationData.op-this.animationData.ip),this.firstFrame=Math.round(this.animationData.ip)),this.renderer.configAnimation(e),e.assets||(e.assets=[]),this.assets=this.animationData.assets,this.frameRate=this.animationData.fr,this.frameMult=this.animationData.fr/1e3,this.renderer.searchExtraCompositions(e.assets),this.markers=markerParser(e.markers||[]),this.trigger("config_ready"),this.preloadImages(),this.loadSegments(),this.updaFrameModifier(),this.waitForFontsLoaded(),this.isPaused&&this.audioController.pause()
        }
        catch(i){
          this.triggerConfigError(i)
        }
      },AnimationItem.prototype.waitForFontsLoaded=function(){
        this.renderer&&(this.renderer.globalData.fontManager.isLoaded?this.checkLoaded():setTimeout(this.waitForFontsLoaded.bind(this),20))
      },AnimationItem.prototype.checkLoaded=function(){
        if(!this.isLoaded&&this.renderer.globalData.fontManager.isLoaded&&(this.imagePreloader.loadedImages()||this.renderer.rendererType!=="canvas")&&this.imagePreloader.loadedFootages()){
          this.isLoaded=!0;var e=getExpressionsPlugin();e&&e.initExpressions(this),this.renderer.initItems(),setTimeout(function(){
            this.trigger("DOMLoaded")
          }.bind(this),0),this.gotoFrame(),this.autoplay&&this.play()
        }
      },AnimationItem.prototype.resize=function(e,i){
        var s=typeof e=="number"?e:void 0,r=typeof i=="number"?i:void 0;this.renderer.updateContainerSize(s,r)
      },AnimationItem.prototype.setSubframe=function(e){
        this.isSubframeEnabled=!!e
      },AnimationItem.prototype.gotoFrame=function(){
        this.currentFrame=this.isSubframeEnabled?this.currentRawFrame:~~this.currentRawFrame,this.timeCompleted!==this.totalFrames&&this.currentFrame>this.timeCompleted&&(this.currentFrame=this.timeCompleted),this.trigger("enterFrame"),this.renderFrame(),this.trigger("drawnFrame")
      },AnimationItem.prototype.renderFrame=function(){
        if(this.isLoaded!==!1&&this.renderer)try{
          this.expressionsPlugin&&this.expressionsPlugin.resetFrame(),this.renderer.renderFrame(this.currentFrame+this.firstFrame)
        }
        catch(e){
          this.triggerRenderFrameError(e)
        }
      },AnimationItem.prototype.play=function(e){
        e&&this.name!==e||this.isPaused===!0&&(this.isPaused=!1,this.trigger("_play"),this.audioController.resume(),this._idle&&(this._idle=!1,this.trigger("_active")))
      },AnimationItem.prototype.pause=function(e){
        e&&this.name!==e||this.isPaused===!1&&(this.isPaused=!0,this.trigger("_pause"),this._idle=!0,this.trigger("_idle"),this.audioController.pause())
      },AnimationItem.prototype.togglePause=function(e){
        e&&this.name!==e||(this.isPaused===!0?this.play():this.pause())
      },AnimationItem.prototype.stop=function(e){
        e&&this.name!==e||(this.pause(),this.playCount=0,this._completedLoop=!1,this.setCurrentRawFrameValue(0))
      },AnimationItem.prototype.getMarkerData=function(e){
        for(var i,s=0;s<this.markers.length;s+=1)if((i=this.markers[s]).payload&&i.payload.name===e)return i;return null
      },AnimationItem.prototype.goToAndStop=function(e,i,s){
        if(!s||this.name===s){
          var r=Number(e);if(isNaN(r)){
            var a=this.getMarkerData(e);a&&this.goToAndStop(a.time,!0)
          }
          else i?this.setCurrentRawFrameValue(e):this.setCurrentRawFrameValue(e*this.frameModifier);this.pause()
        }
      },AnimationItem.prototype.goToAndPlay=function(e,i,s){
        if(!s||this.name===s){
          var r=Number(e);if(isNaN(r)){
            var a=this.getMarkerData(e);a&&(a.duration?this.playSegments([a.time,a.time+a.duration],!0):this.goToAndStop(a.time,!0))
          }
          else this.goToAndStop(r,i,s);this.play()
        }
      },AnimationItem.prototype.advanceTime=function(e){
        if(this.isPaused!==!0&&this.isLoaded!==!1){
          var i=this.currentRawFrame+e*this.frameModifier,s=!1;i>=this.totalFrames-1&&this.frameModifier>0?this.loop&&this.playCount!==this.loop?i>=this.totalFrames?(this.playCount+=1,this.checkSegments(i%this.totalFrames)||(this.setCurrentRawFrameValue(i%this.totalFrames),this._completedLoop=!0,this.trigger("loopComplete"))):this.setCurrentRawFrameValue(i):this.checkSegments(i>this.totalFrames?i%this.totalFrames:0)||(s=!0,i=this.totalFrames-1):i<0?this.checkSegments(i%this.totalFrames)||(!this.loop||this.playCount--<=0&&this.loop!==!0?(s=!0,i=0):(this.setCurrentRawFrameValue(this.totalFrames+i%this.totalFrames),this._completedLoop?this.trigger("loopComplete"):this._completedLoop=!0)):this.setCurrentRawFrameValue(i),s&&(this.setCurrentRawFrameValue(i),this.pause(),this.trigger("complete"))
        }
      },AnimationItem.prototype.adjustSegment=function(e,i){
        this.playCount=0,e[1]<e[0]?(this.frameModifier>0&&(this.playSpeed<0?this.setSpeed(-this.playSpeed):this.setDirection(-1)),this.totalFrames=e[0]-e[1],this.timeCompleted=this.totalFrames,this.firstFrame=e[1],this.setCurrentRawFrameValue(this.totalFrames-.001-i)):e[1]>e[0]&&(this.frameModifier<0&&(this.playSpeed<0?this.setSpeed(-this.playSpeed):this.setDirection(1)),this.totalFrames=e[1]-e[0],this.timeCompleted=this.totalFrames,this.firstFrame=e[0],this.setCurrentRawFrameValue(.001+i)),this.trigger("segmentStart")
      },AnimationItem.prototype.setSegment=function(e,i){
        var s=-1;this.isPaused&&(this.currentRawFrame+this.firstFrame<e?s=e:this.currentRawFrame+this.firstFrame>i&&(s=i-e)),this.firstFrame=e,this.totalFrames=i-e,this.timeCompleted=this.totalFrames,s!==-1&&this.goToAndStop(s,!0)
      },AnimationItem.prototype.playSegments=function(e,i){
        if(i&&(this.segments.length=0),_typeof$4(e[0])==="object"){
          var s,r=e.length;for(s=0;s<r;s+=1)this.segments.push(e[s])
        }
        else this.segments.push(e);this.segments.length&&i&&this.adjustSegment(this.segments.shift(),0),this.isPaused&&this.play()
      },AnimationItem.prototype.resetSegments=function(e){
        this.segments.length=0,this.segments.push([this.animationData.ip,this.animationData.op]),e&&this.checkSegments(0)
      },AnimationItem.prototype.checkSegments=function(e){
        return!!this.segments.length&&(this.adjustSegment(this.segments.shift(),e),!0)
      },AnimationItem.prototype.destroy=function(e){
        e&&this.name!==e||!this.renderer||(this.renderer.destroy(),this.imagePreloader.destroy(),this.trigger("destroy"),this._cbs=null,this.onEnterFrame=null,this.onLoopComplete=null,this.onComplete=null,this.onSegmentStart=null,this.onDestroy=null,this.renderer=null,this.expressionsPlugin=null,this.imagePreloader=null,this.projectInterface=null)
      },AnimationItem.prototype.setCurrentRawFrameValue=function(e){
        this.currentRawFrame=e,this.gotoFrame()
      },AnimationItem.prototype.setSpeed=function(e){
        this.playSpeed=e,this.updaFrameModifier()
      },AnimationItem.prototype.setDirection=function(e){
        this.playDirection=e<0?-1:1,this.updaFrameModifier()
      },AnimationItem.prototype.setLoop=function(e){
        this.loop=e
      },AnimationItem.prototype.setVolume=function(e,i){
        i&&this.name!==i||this.audioController.setVolume(e)
      },AnimationItem.prototype.getVolume=function(){
        return this.audioController.getVolume()
      },AnimationItem.prototype.mute=function(e){
        e&&this.name!==e||this.audioController.mute()
      },AnimationItem.prototype.unmute=function(e){
        e&&this.name!==e||this.audioController.unmute()
      },AnimationItem.prototype.updaFrameModifier=function(){
        this.frameModifier=this.frameMult*this.playSpeed*this.playDirection,this.audioController.setRate(this.playSpeed*this.playDirection)
      },AnimationItem.prototype.getPath=function(){
        return this.path
      },AnimationItem.prototype.getAssetsPath=function(e){
        var i="";if(e.e)i=e.p;else if(this.assetsPath){
          var s=e.p;s.indexOf("images/")!==-1&&(s=s.split("/")[1]),i=this.assetsPath+s
        }
        else i=this.path,i+=e.u?e.u:"",i+=e.p;return i
      },AnimationItem.prototype.getAssetData=function(e){
        for(var i=0,s=this.assets.length;i<s;){
          if(e===this.assets[i].id)return this.assets[i];i+=1
        }
        return null
      },AnimationItem.prototype.hide=function(){
        this.renderer.hide()
      },AnimationItem.prototype.show=function(){
        this.renderer.show()
      },AnimationItem.prototype.getDuration=function(e){
        return e?this.totalFrames:this.totalFrames/this.frameRate
      },AnimationItem.prototype.updateDocumentData=function(e,i,s){
        try{
          this.renderer.getElementByPath(e).updateDocumentData(i,s)
        }
        catch{
          
        }
      },AnimationItem.prototype.trigger=function(e){
        if(this._cbs&&this._cbs[e])switch(e){
          case"enterFrame":this.triggerEvent(e,new BMEnterFrameEvent(e,this.currentFrame,this.totalFrames,this.frameModifier));break;case"drawnFrame":this.drawnFrameEvent.currentTime=this.currentFrame,this.drawnFrameEvent.totalTime=this.totalFrames,this.drawnFrameEvent.direction=this.frameModifier,this.triggerEvent(e,this.drawnFrameEvent);break;case"loopComplete":this.triggerEvent(e,new BMCompleteLoopEvent(e,this.loop,this.playCount,this.frameMult));break;case"complete":this.triggerEvent(e,new BMCompleteEvent(e,this.frameMult));break;case"segmentStart":this.triggerEvent(e,new BMSegmentStartEvent(e,this.firstFrame,this.totalFrames));break;case"destroy":this.triggerEvent(e,new BMDestroyEvent(e,this));break;default:this.triggerEvent(e)
        }
        e==="enterFrame"&&this.onEnterFrame&&this.onEnterFrame.call(this,new BMEnterFrameEvent(e,this.currentFrame,this.totalFrames,this.frameMult)),e==="loopComplete"&&this.onLoopComplete&&this.onLoopComplete.call(this,new BMCompleteLoopEvent(e,this.loop,this.playCount,this.frameMult)),e==="complete"&&this.onComplete&&this.onComplete.call(this,new BMCompleteEvent(e,this.frameMult)),e==="segmentStart"&&this.onSegmentStart&&this.onSegmentStart.call(this,new BMSegmentStartEvent(e,this.firstFrame,this.totalFrames)),e==="destroy"&&this.onDestroy&&this.onDestroy.call(this,new BMDestroyEvent(e,this))
      },AnimationItem.prototype.triggerRenderFrameError=function(e){
        var i=new BMRenderFrameErrorEvent(e,this.currentFrame);this.triggerEvent("error",i),this.onError&&this.onError.call(this,i)
      },AnimationItem.prototype.triggerConfigError=function(e){
        var i=new BMConfigErrorEvent(e,this.currentFrame);this.triggerEvent("error",i),this.onError&&this.onError.call(this,i)
      };var animationManager=(function(){
        var e={
          
        },i=[],s=0,r=0,a=0,n=!0,o=!1;function l(y){
          for(var m=0,b=y.target;m<r;)i[m].animation===b&&(i.splice(m,1),m-=1,r-=1,b.isPaused||d()),m+=1
        }
        function c(y,m){
          if(!y)return null;for(var b=0;b<r;){
            if(i[b].elem===y&&i[b].elem!==null)return i[b].animation;b+=1
          }
          var E=new AnimationItem;return u(E,y),E.setData(y,m),E
        }
        function p(){
          a+=1,f()
        }
        function d(){
          a-=1
        }
        function u(y,m){
          y.addEventListener("destroy",l),y.addEventListener("_active",p),y.addEventListener("_idle",d),i.push({
            elem:m,animation:y
          }),r+=1
        }
        function x(y){
          var m,b=y-s;for(m=0;m<r;m+=1)i[m].animation.advanceTime(b);s=y,a&&!o?window.requestAnimationFrame(x):n=!0
        }
        function g(y){
          s=y,window.requestAnimationFrame(x)
        }
        function f(){
          !o&&a&&n&&(window.requestAnimationFrame(g),n=!1)
        }
        return e.registerAnimation=c,e.loadAnimation=function(y){
          var m=new AnimationItem;return u(m,null),m.setParams(y),m
        },e.setSpeed=function(y,m){
          var b;for(b=0;b<r;b+=1)i[b].animation.setSpeed(y,m)
        },e.setDirection=function(y,m){
          var b;for(b=0;b<r;b+=1)i[b].animation.setDirection(y,m)
        },e.play=function(y){
          var m;for(m=0;m<r;m+=1)i[m].animation.play(y)
        },e.pause=function(y){
          var m;for(m=0;m<r;m+=1)i[m].animation.pause(y)
        },e.stop=function(y){
          var m;for(m=0;m<r;m+=1)i[m].animation.stop(y)
        },e.togglePause=function(y){
          var m;for(m=0;m<r;m+=1)i[m].animation.togglePause(y)
        },e.searchAnimations=function(y,m,b){
          var E,_=[].concat([].slice.call(document.getElementsByClassName("lottie")),[].slice.call(document.getElementsByClassName("bodymovin"))),k=_.length;for(E=0;E<k;E+=1)b&&_[E].setAttribute("data-bm-type",b),c(_[E],y);if(m&&k===0){
            b||(b="svg");var P=document.getElementsByTagName("body")[0];P.innerText="";var M=createTag("div");M.style.width="100%",M.style.height="100%",M.setAttribute("data-bm-type",b),P.appendChild(M),c(M,y)
          }
        },e.resize=function(){
          var y;for(y=0;y<r;y+=1)i[y].animation.resize()
        },e.goToAndStop=function(y,m,b){
          var E;for(E=0;E<r;E+=1)i[E].animation.goToAndStop(y,m,b)
        },e.destroy=function(y){
          var m;for(m=r-1;m>=0;m-=1)i[m].animation.destroy(y)
        },e.freeze=function(){
          o=!0
        },e.unfreeze=function(){
          o=!1,f()
        },e.setVolume=function(y,m){
          var b;for(b=0;b<r;b+=1)i[b].animation.setVolume(y,m)
        },e.mute=function(y){
          var m;for(m=0;m<r;m+=1)i[m].animation.mute(y)
        },e.unmute=function(y){
          var m;for(m=0;m<r;m+=1)i[m].animation.unmute(y)
        },e.getRegisteredAnimations=function(){
          var y,m=i.length,b=[];for(y=0;y<m;y+=1)b.push(i[y].animation);return b
        },e
      })(),BezierFactory=(function(){
        var e={
          getBezierEasing:function(u,x,g,f,y){
            var m=y||("bez_"+u+"_"+x+"_"+g+"_"+f).replace(/\./g,"p");if(i[m])return i[m];var b=new d([u,x,g,f]);return i[m]=b,b
          }
        },i={
          
        },s=11,r=1/(s-1),a=typeof Float32Array=="function";function n(u,x){
          return 1-3*x+3*u
        }
        function o(u,x){
          return 3*x-6*u
        }
        function l(u){
          return 3*u
        }
        function c(u,x,g){
          return((n(x,g)*u+o(x,g))*u+l(x))*u
        }
        function p(u,x,g){
          return 3*n(x,g)*u*u+2*o(x,g)*u+l(x)
        }
        function d(u){
          this._p=u,this._mSampleValues=a?new Float32Array(s):new Array(s),this._precomputed=!1,this.get=this.get.bind(this)
        }
        return d.prototype={
          get:function(u){
            var x=this._p[0],g=this._p[1],f=this._p[2],y=this._p[3];return this._precomputed||this._precompute(),x===g&&f===y?u:u===0?0:u===1?1:c(this._getTForX(u),g,y)
          },_precompute:function(){
            var u=this._p[0],x=this._p[1],g=this._p[2],f=this._p[3];this._precomputed=!0,u===x&&g===f||this._calcSampleValues()
          },_calcSampleValues:function(){
            for(var u=this._p[0],x=this._p[2],g=0;g<s;++g)this._mSampleValues[g]=c(g*r,u,x)
          },_getTForX:function(u){
            for(var x=this._p[0],g=this._p[2],f=this._mSampleValues,y=0,m=1,b=s-1;m!==b&&f[m]<=u;++m)y+=r;var E=y+(u-f[--m])/(f[m+1]-f[m])*r,_=p(E,x,g);return _>=.001?(function(k,P,M,j){
              for(var C=0;C<4;++C){
                var D=p(P,M,j);if(D===0)return P;P-=(c(P,M,j)-k)/D
              }
              return P
            })(u,E,x,g):_===0?E:(function(k,P,M,j,C){
              var D,R,S=0;do(D=c(R=P+(M-P)/2,j,C)-k)>0?M=R:P=R;while(Math.abs(D)>1e-7&&++S<10);return R
            })(u,y,y+r,x,g)
          }
        },e
      })(),pooling={
        double:function(e){
          return e.concat(createSizedArray(e.length))
        }
      },poolFactory=function(e,i,s){
        var r=0,a=e,n=createSizedArray(a);return{
          newElement:function(){
            return r?n[r-=1]:i()
          },release:function(o){
            r===a&&(n=pooling.double(n),a*=2),s&&s(o),n[r]=o,r+=1
          }
        }
      },bezierLengthPool=poolFactory(8,function(){
        return{
          addedLength:0,percents:createTypedArray("float32",getDefaultCurveSegments()),lengths:createTypedArray("float32",getDefaultCurveSegments())
        }
      }),segmentsLengthPool=poolFactory(8,function(){
        return{
          lengths:[],totalLength:0
        }
      },function(e){
        var i,s=e.lengths.length;for(i=0;i<s;i+=1)bezierLengthPool.release(e.lengths[i]);e.lengths.length=0
      });function bezFunction(){
        var e=Math;function i(p,d,u,x,g,f){
          var y=p*x+d*g+u*f-g*x-f*p-u*d;return y>-.001&&y<.001
        }
        var s=function(p,d,u,x){
          var g,f,y,m,b,E,_=getDefaultCurveSegments(),k=0,P=[],M=[],j=bezierLengthPool.newElement();for(y=u.length,g=0;g<_;g+=1){
            for(b=g/(_-1),E=0,f=0;f<y;f+=1)m=bmPow(1-b,3)*p[f]+3*bmPow(1-b,2)*b*u[f]+3*(1-b)*bmPow(b,2)*x[f]+bmPow(b,3)*d[f],P[f]=m,M[f]!==null&&(E+=bmPow(P[f]-M[f],2)),M[f]=P[f];E&&(k+=E=bmSqrt(E)),j.percents[g]=b,j.lengths[g]=k
          }
          return j.addedLength=k,j
        };function r(p){
          this.segmentLength=0,this.points=new Array(p)
        }
        function a(p,d){
          this.partialLength=p,this.point=d
        }
        var n,o=(n={
          
        },function(p,d,u,x){
          var g=(p[0]+"_"+p[1]+"_"+d[0]+"_"+d[1]+"_"+u[0]+"_"+u[1]+"_"+x[0]+"_"+x[1]).replace(/\./g,"p");if(!n[g]){
            var f,y,m,b,E,_,k,P=getDefaultCurveSegments(),M=0,j=null;p.length===2&&(p[0]!==d[0]||p[1]!==d[1])&&i(p[0],p[1],d[0],d[1],p[0]+u[0],p[1]+u[1])&&i(p[0],p[1],d[0],d[1],d[0]+x[0],d[1]+x[1])&&(P=2);var C=new r(P);for(m=u.length,f=0;f<P;f+=1){
              for(k=createSizedArray(m),E=f/(P-1),_=0,y=0;y<m;y+=1)b=bmPow(1-E,3)*p[y]+3*bmPow(1-E,2)*E*(p[y]+u[y])+3*(1-E)*bmPow(E,2)*(d[y]+x[y])+bmPow(E,3)*d[y],k[y]=b,j!==null&&(_+=bmPow(k[y]-j[y],2));M+=_=bmSqrt(_),C.points[f]=new a(_,k),j=k
            }
            C.segmentLength=M,n[g]=C
          }
          return n[g]
        });function l(p,d){
          var u=d.percents,x=d.lengths,g=u.length,f=bmFloor((g-1)*p),y=p*d.addedLength,m=0;if(f===g-1||f===0||y===x[f])return u[f];for(var b=x[f]>y?-1:1,E=!0;E;)if(x[f]<=y&&x[f+1]>y?(m=(y-x[f])/(x[f+1]-x[f]),E=!1):f+=b,f<0||f>=g-1){
            if(f===g-1)return u[f];E=!1
          }
          return u[f]+(u[f+1]-u[f])*m
        }
        var c=createTypedArray("float32",8);return{
          getSegmentsLength:function(p){
            var d,u=segmentsLengthPool.newElement(),x=p.c,g=p.v,f=p.o,y=p.i,m=p._length,b=u.lengths,E=0;for(d=0;d<m-1;d+=1)b[d]=s(g[d],g[d+1],f[d],y[d+1]),E+=b[d].addedLength;return x&&m&&(b[d]=s(g[d],g[0],f[d],y[0]),E+=b[d].addedLength),u.totalLength=E,u
          },getNewSegment:function(p,d,u,x,g,f,y){
            g<0?g=0:g>1&&(g=1);var m,b=l(g,y),E=l(f=f>1?1:f,y),_=p.length,k=1-b,P=1-E,M=k*k*k,j=b*k*k*3,C=b*b*k*3,D=b*b*b,R=k*k*P,S=b*k*P+k*b*P+k*k*E,V=b*b*P+k*b*E+b*k*E,N=b*b*E,I=k*P*P,L=b*P*P+k*E*P+k*P*E,F=b*E*P+k*E*E+b*P*E,at=b*E*E,A=P*P*P,T=E*P*P+P*E*P+P*P*E,O=E*E*P+P*E*E+E*P*E,J=E*E*E;for(m=0;m<_;m+=1)c[4*m]=e.round(1e3*(M*p[m]+j*u[m]+C*x[m]+D*d[m]))/1e3,c[4*m+1]=e.round(1e3*(R*p[m]+S*u[m]+V*x[m]+N*d[m]))/1e3,c[4*m+2]=e.round(1e3*(I*p[m]+L*u[m]+F*x[m]+at*d[m]))/1e3,c[4*m+3]=e.round(1e3*(A*p[m]+T*u[m]+O*x[m]+J*d[m]))/1e3;return c
          },getPointInSegment:function(p,d,u,x,g,f){
            var y=l(g,f),m=1-y;return[e.round(1e3*(m*m*m*p[0]+(y*m*m+m*y*m+m*m*y)*u[0]+(y*y*m+m*y*y+y*m*y)*x[0]+y*y*y*d[0]))/1e3,e.round(1e3*(m*m*m*p[1]+(y*m*m+m*y*m+m*m*y)*u[1]+(y*y*m+m*y*y+y*m*y)*x[1]+y*y*y*d[1]))/1e3]
          },buildBezierData:o,pointOnLine2D:i,pointOnLine3D:function(p,d,u,x,g,f,y,m,b){
            if(u===0&&f===0&&b===0)return i(p,d,x,g,y,m);var E,_=e.sqrt(e.pow(x-p,2)+e.pow(g-d,2)+e.pow(f-u,2)),k=e.sqrt(e.pow(y-p,2)+e.pow(m-d,2)+e.pow(b-u,2)),P=e.sqrt(e.pow(y-x,2)+e.pow(m-g,2)+e.pow(b-f,2));return(E=_>k?_>P?_-k-P:P-k-_:P>k?P-k-_:k-_-P)>-1e-4&&E<1e-4
          }
        }
      }
      var bez=bezFunction(),initFrame=initialDefaultFrame,mathAbs=Math.abs;function interpolateValue(e,i){
        var s,r=this.offsetTime;this.propType==="multidimensional"&&(s=createTypedArray("float32",this.pv.length));for(var a,n,o,l,c,p,d,u,x,g=i.lastIndex,f=g,y=this.keyframes.length-1,m=!0;m;){
          if(a=this.keyframes[f],n=this.keyframes[f+1],f===y-1&&e>=n.t-r){
            a.h&&(a=n),g=0;break
          }
          if(n.t-r>e){
            g=f;break
          }
          f<y-1?f+=1:(g=0,m=!1)
        }
        o=this.keyframesMetadata[f]||{
          
        };var b,E=n.t-r,_=a.t-r;if(a.to){
          o.bezierData||(o.bezierData=bez.buildBezierData(a.s,n.s||a.e,a.to,a.ti));var k=o.bezierData;if(e>=E||e<_){
            var P=e>=E?k.points.length-1:0;for(c=k.points[P].point.length,l=0;l<c;l+=1)s[l]=k.points[P].point[l]
          }
          else{
            o.__fnct?x=o.__fnct:(x=BezierFactory.getBezierEasing(a.o.x,a.o.y,a.i.x,a.i.y,a.n).get,o.__fnct=x),p=x((e-_)/(E-_));var M,j=k.segmentLength*p,C=i.lastFrame<e&&i._lastKeyframeIndex===f?i._lastAddedLength:0;for(u=i.lastFrame<e&&i._lastKeyframeIndex===f?i._lastPoint:0,m=!0,d=k.points.length;m;){
              if(C+=k.points[u].partialLength,j===0||p===0||u===k.points.length-1){
                for(c=k.points[u].point.length,l=0;l<c;l+=1)s[l]=k.points[u].point[l];break
              }
              if(j>=C&&j<C+k.points[u+1].partialLength){
                for(M=(j-C)/k.points[u+1].partialLength,c=k.points[u].point.length,l=0;l<c;l+=1)s[l]=k.points[u].point[l]+(k.points[u+1].point[l]-k.points[u].point[l])*M;break
              }
              u<d-1?u+=1:m=!1
            }
            i._lastPoint=u,i._lastAddedLength=C-k.points[u].partialLength,i._lastKeyframeIndex=f
          }
        }
        else{
          var D,R,S,V,N;if(y=a.s.length,b=n.s||a.e,this.sh&&a.h!==1)e>=E?(s[0]=b[0],s[1]=b[1],s[2]=b[2]):e<=_?(s[0]=a.s[0],s[1]=a.s[1],s[2]=a.s[2]):quaternionToEuler(s,slerp(createQuaternion(a.s),createQuaternion(b),(e-_)/(E-_)));else for(f=0;f<y;f+=1)a.h!==1&&(e>=E?p=1:e<_?p=0:(a.o.x.constructor===Array?(o.__fnct||(o.__fnct=[]),o.__fnct[f]?x=o.__fnct[f]:(D=a.o.x[f]===void 0?a.o.x[0]:a.o.x[f],R=a.o.y[f]===void 0?a.o.y[0]:a.o.y[f],S=a.i.x[f]===void 0?a.i.x[0]:a.i.x[f],V=a.i.y[f]===void 0?a.i.y[0]:a.i.y[f],x=BezierFactory.getBezierEasing(D,R,S,V).get,o.__fnct[f]=x)):o.__fnct?x=o.__fnct:(D=a.o.x,R=a.o.y,S=a.i.x,V=a.i.y,x=BezierFactory.getBezierEasing(D,R,S,V).get,a.keyframeMetadata=x),p=x((e-_)/(E-_)))),b=n.s||a.e,N=a.h===1?a.s[f]:a.s[f]+(b[f]-a.s[f])*p,this.propType==="multidimensional"?s[f]=N:s=N
        }
        return i.lastIndex=g,s
      }
      function slerp(e,i,s){
        var r,a,n,o,l,c=[],p=e[0],d=e[1],u=e[2],x=e[3],g=i[0],f=i[1],y=i[2],m=i[3];return(a=p*g+d*f+u*y+x*m)<0&&(a=-a,g=-g,f=-f,y=-y,m=-m),1-a>1e-6?(r=Math.acos(a),n=Math.sin(r),o=Math.sin((1-s)*r)/n,l=Math.sin(s*r)/n):(o=1-s,l=s),c[0]=o*p+l*g,c[1]=o*d+l*f,c[2]=o*u+l*y,c[3]=o*x+l*m,c
      }
      function quaternionToEuler(e,i){
        var s=i[0],r=i[1],a=i[2],n=i[3],o=Math.atan2(2*r*n-2*s*a,1-2*r*r-2*a*a),l=Math.asin(2*s*r+2*a*n),c=Math.atan2(2*s*n-2*r*a,1-2*s*s-2*a*a);e[0]=o/degToRads,e[1]=l/degToRads,e[2]=c/degToRads
      }
      function createQuaternion(e){
        var i=e[0]*degToRads,s=e[1]*degToRads,r=e[2]*degToRads,a=Math.cos(i/2),n=Math.cos(s/2),o=Math.cos(r/2),l=Math.sin(i/2),c=Math.sin(s/2),p=Math.sin(r/2);return[l*c*o+a*n*p,l*n*o+a*c*p,a*c*o-l*n*p,a*n*o-l*c*p]
      }
      function getValueAtCurrentTime(){
        var e=this.comp.renderedFrame-this.offsetTime,i=this.keyframes[0].t-this.offsetTime,s=this.keyframes[this.keyframes.length-1].t-this.offsetTime;if(!(e===this._caching.lastFrame||this._caching.lastFrame!==initFrame&&(this._caching.lastFrame>=s&&e>=s||this._caching.lastFrame<i&&e<i))){
          this._caching.lastFrame>=e&&(this._caching._lastKeyframeIndex=-1,this._caching.lastIndex=0);var r=this.interpolateValue(e,this._caching);this.pv=r
        }
        return this._caching.lastFrame=e,this.pv
      }
      function setVValue(e){
        var i;if(this.propType==="unidimensional")i=e*this.mult,mathAbs(this.v-i)>1e-5&&(this.v=i,this._mdf=!0);else for(var s=0,r=this.v.length;s<r;)i=e[s]*this.mult,mathAbs(this.v[s]-i)>1e-5&&(this.v[s]=i,this._mdf=!0),s+=1
      }
      function processEffectsSequence(){
        if(this.elem.globalData.frameId!==this.frameId&&this.effectsSequence.length)if(this.lock)this.setVValue(this.pv);else{
          var e;this.lock=!0,this._mdf=this._isFirstFrame;var i=this.effectsSequence.length,s=this.kf?this.pv:this.data.k;for(e=0;e<i;e+=1)s=this.effectsSequence[e](s);this.setVValue(s),this._isFirstFrame=!1,this.lock=!1,this.frameId=this.elem.globalData.frameId
        }
      }
      function addEffect(e){
        this.effectsSequence.push(e),this.container.addDynamicProperty(this)
      }
      function ValueProperty(e,i,s,r){
        this.propType="unidimensional",this.mult=s||1,this.data=i,this.v=s?i.k*s:i.k,this.pv=i.k,this._mdf=!1,this.elem=e,this.container=r,this.comp=e.comp,this.k=!1,this.kf=!1,this.vel=0,this.effectsSequence=[],this._isFirstFrame=!0,this.getValue=processEffectsSequence,this.setVValue=setVValue,this.addEffect=addEffect
      }
      function MultiDimensionalProperty(e,i,s,r){
        var a;this.propType="multidimensional",this.mult=s||1,this.data=i,this._mdf=!1,this.elem=e,this.container=r,this.comp=e.comp,this.k=!1,this.kf=!1,this.frameId=-1;var n=i.k.length;for(this.v=createTypedArray("float32",n),this.pv=createTypedArray("float32",n),this.vel=createTypedArray("float32",n),a=0;a<n;a+=1)this.v[a]=i.k[a]*this.mult,this.pv[a]=i.k[a];this._isFirstFrame=!0,this.effectsSequence=[],this.getValue=processEffectsSequence,this.setVValue=setVValue,this.addEffect=addEffect
      }
      function KeyframedValueProperty(e,i,s,r){
        this.propType="unidimensional",this.keyframes=i.k,this.keyframesMetadata=[],this.offsetTime=e.data.st,this.frameId=-1,this._caching={
          lastFrame:initFrame,lastIndex:0,value:0,_lastKeyframeIndex:-1
        },this.k=!0,this.kf=!0,this.data=i,this.mult=s||1,this.elem=e,this.container=r,this.comp=e.comp,this.v=initFrame,this.pv=initFrame,this._isFirstFrame=!0,this.getValue=processEffectsSequence,this.setVValue=setVValue,this.interpolateValue=interpolateValue,this.effectsSequence=[getValueAtCurrentTime.bind(this)],this.addEffect=addEffect
      }
      function KeyframedMultidimensionalProperty(e,i,s,r){
        var a;this.propType="multidimensional";var n,o,l,c,p=i.k.length;for(a=0;a<p-1;a+=1)i.k[a].to&&i.k[a].s&&i.k[a+1]&&i.k[a+1].s&&(n=i.k[a].s,o=i.k[a+1].s,l=i.k[a].to,c=i.k[a].ti,(n.length===2&&(n[0]!==o[0]||n[1]!==o[1])&&bez.pointOnLine2D(n[0],n[1],o[0],o[1],n[0]+l[0],n[1]+l[1])&&bez.pointOnLine2D(n[0],n[1],o[0],o[1],o[0]+c[0],o[1]+c[1])||n.length===3&&(n[0]!==o[0]||n[1]!==o[1]||n[2]!==o[2])&&bez.pointOnLine3D(n[0],n[1],n[2],o[0],o[1],o[2],n[0]+l[0],n[1]+l[1],n[2]+l[2])&&bez.pointOnLine3D(n[0],n[1],n[2],o[0],o[1],o[2],o[0]+c[0],o[1]+c[1],o[2]+c[2]))&&(i.k[a].to=null,i.k[a].ti=null),n[0]===o[0]&&n[1]===o[1]&&l[0]===0&&l[1]===0&&c[0]===0&&c[1]===0&&(n.length===2||n[2]===o[2]&&l[2]===0&&c[2]===0)&&(i.k[a].to=null,i.k[a].ti=null));this.effectsSequence=[getValueAtCurrentTime.bind(this)],this.data=i,this.keyframes=i.k,this.keyframesMetadata=[],this.offsetTime=e.data.st,this.k=!0,this.kf=!0,this._isFirstFrame=!0,this.mult=s||1,this.elem=e,this.container=r,this.comp=e.comp,this.getValue=processEffectsSequence,this.setVValue=setVValue,this.interpolateValue=interpolateValue,this.frameId=-1;var d=i.k[0].s.length;for(this.v=createTypedArray("float32",d),this.pv=createTypedArray("float32",d),a=0;a<d;a+=1)this.v[a]=initFrame,this.pv[a]=initFrame;this._caching={
          lastFrame:initFrame,lastIndex:0,value:createTypedArray("float32",d)
        },this.addEffect=addEffect
      }
      var PropertyFactory={
        getProp:function(e,i,s,r,a){
          var n;if(i.sid&&(i=e.globalData.slotManager.getProp(i)),i.k.length)if(typeof i.k[0]=="number")n=new MultiDimensionalProperty(e,i,r,a);else switch(s){
            case 0:n=new KeyframedValueProperty(e,i,r,a);break;case 1:n=new KeyframedMultidimensionalProperty(e,i,r,a)
          }
          else n=new ValueProperty(e,i,r,a);return n.effectsSequence.length&&a.addDynamicProperty(n),n
        }
      };function DynamicPropertyContainer(){
        
      }
      DynamicPropertyContainer.prototype={
        addDynamicProperty:function(e){
          this.dynamicProperties.indexOf(e)===-1&&(this.dynamicProperties.push(e),this.container.addDynamicProperty(this),this._isAnimated=!0)
        },iterateDynamicProperties:function(){
          var e;this._mdf=!1;var i=this.dynamicProperties.length;for(e=0;e<i;e+=1)this.dynamicProperties[e].getValue(),this.dynamicProperties[e]._mdf&&(this._mdf=!0)
        },initDynamicPropertyContainer:function(e){
          this.container=e,this.dynamicProperties=[],this._mdf=!1,this._isAnimated=!1
        }
      };var pointPool=poolFactory(8,function(){
        return createTypedArray("float32",2)
      });function ShapePath(){
        this.c=!1,this._length=0,this._maxLength=8,this.v=createSizedArray(this._maxLength),this.o=createSizedArray(this._maxLength),this.i=createSizedArray(this._maxLength)
      }
      ShapePath.prototype.setPathData=function(e,i){
        this.c=e,this.setLength(i);for(var s=0;s<i;)this.v[s]=pointPool.newElement(),this.o[s]=pointPool.newElement(),this.i[s]=pointPool.newElement(),s+=1
      },ShapePath.prototype.setLength=function(e){
        for(;this._maxLength<e;)this.doubleArrayLength();this._length=e
      },ShapePath.prototype.doubleArrayLength=function(){
        this.v=this.v.concat(createSizedArray(this._maxLength)),this.i=this.i.concat(createSizedArray(this._maxLength)),this.o=this.o.concat(createSizedArray(this._maxLength)),this._maxLength*=2
      },ShapePath.prototype.setXYAt=function(e,i,s,r,a){
        var n;switch(this._length=Math.max(this._length,r+1),this._length>=this._maxLength&&this.doubleArrayLength(),s){
          case"v":n=this.v;break;case"i":n=this.i;break;case"o":n=this.o;break;default:n=[]
        }
        (!n[r]||n[r]&&!a)&&(n[r]=pointPool.newElement()),n[r][0]=e,n[r][1]=i
      },ShapePath.prototype.setTripleAt=function(e,i,s,r,a,n,o,l){
        this.setXYAt(e,i,"v",o,l),this.setXYAt(s,r,"o",o,l),this.setXYAt(a,n,"i",o,l)
      },ShapePath.prototype.reverse=function(){
        var e=new ShapePath;e.setPathData(this.c,this._length);var i=this.v,s=this.o,r=this.i,a=0;this.c&&(e.setTripleAt(i[0][0],i[0][1],r[0][0],r[0][1],s[0][0],s[0][1],0,!1),a=1);var n,o=this._length-1,l=this._length;for(n=a;n<l;n+=1)e.setTripleAt(i[o][0],i[o][1],r[o][0],r[o][1],s[o][0],s[o][1],n,!1),o-=1;return e
      },ShapePath.prototype.length=function(){
        return this._length
      };var shapePool=(factory=poolFactory(4,function(){
        return new ShapePath
      },function(e){
        var i,s=e._length;for(i=0;i<s;i+=1)pointPool.release(e.v[i]),pointPool.release(e.i[i]),pointPool.release(e.o[i]),e.v[i]=null,e.i[i]=null,e.o[i]=null;e._length=0,e.c=!1
      }),factory.clone=function(e){
        var i,s=factory.newElement(),r=e._length===void 0?e.v.length:e._length;for(s.setLength(r),s.c=e.c,i=0;i<r;i+=1)s.setTripleAt(e.v[i][0],e.v[i][1],e.o[i][0],e.o[i][1],e.i[i][0],e.i[i][1],i);return s
      },factory),factory;function ShapeCollection(){
        this._length=0,this._maxLength=4,this.shapes=createSizedArray(this._maxLength)
      }
      ShapeCollection.prototype.addShape=function(e){
        this._length===this._maxLength&&(this.shapes=this.shapes.concat(createSizedArray(this._maxLength)),this._maxLength*=2),this.shapes[this._length]=e,this._length+=1
      },ShapeCollection.prototype.releaseShapes=function(){
        var e;for(e=0;e<this._length;e+=1)shapePool.release(this.shapes[e]);this._length=0
      };var shapeCollectionPool=(ob={
        newShapeCollection:function(){
          return _length?pool[_length-=1]:new ShapeCollection
        },release:function(e){
          var i,s=e._length;for(i=0;i<s;i+=1)shapePool.release(e.shapes[i]);e._length=0,_length===_maxLength&&(pool=pooling.double(pool),_maxLength*=2),pool[_length]=e,_length+=1
        }
      },_length=0,_maxLength=4,pool=createSizedArray(_maxLength),ob),ob,_length,_maxLength,pool,ShapePropertyFactory=(function(){
        var e=-999999;function i(g,f,y){
          var m,b,E,_,k,P,M,j,C,D=y.lastIndex,R=this.keyframes;if(g<R[0].t-this.offsetTime)m=R[0].s[0],E=!0,D=0;else if(g>=R[R.length-1].t-this.offsetTime)m=R[R.length-1].s?R[R.length-1].s[0]:R[R.length-2].e[0],E=!0;else{
            for(var S,V,N,I=D,L=R.length-1,F=!0;F&&(S=R[I],!((V=R[I+1]).t-this.offsetTime>g));)I<L-1?I+=1:F=!1;if(N=this.keyframesMetadata[I]||{
              
            },D=I,!(E=S.h===1)){
              if(g>=V.t-this.offsetTime)j=1;else if(g<S.t-this.offsetTime)j=0;else{
                var at;N.__fnct?at=N.__fnct:(at=BezierFactory.getBezierEasing(S.o.x,S.o.y,S.i.x,S.i.y).get,N.__fnct=at),j=at((g-(S.t-this.offsetTime))/(V.t-this.offsetTime-(S.t-this.offsetTime)))
              }
              b=V.s?V.s[0]:S.e[0]
            }
            m=S.s[0]
          }
          for(P=f._length,M=m.i[0].length,y.lastIndex=D,_=0;_<P;_+=1)for(k=0;k<M;k+=1)C=E?m.i[_][k]:m.i[_][k]+(b.i[_][k]-m.i[_][k])*j,f.i[_][k]=C,C=E?m.o[_][k]:m.o[_][k]+(b.o[_][k]-m.o[_][k])*j,f.o[_][k]=C,C=E?m.v[_][k]:m.v[_][k]+(b.v[_][k]-m.v[_][k])*j,f.v[_][k]=C
        }
        function s(){
          var g=this.comp.renderedFrame-this.offsetTime,f=this.keyframes[0].t-this.offsetTime,y=this.keyframes[this.keyframes.length-1].t-this.offsetTime,m=this._caching.lastFrame;return m!==e&&(m<f&&g<f||m>y&&g>y)||(this._caching.lastIndex=m<g?this._caching.lastIndex:0,this.interpolateShape(g,this.pv,this._caching)),this._caching.lastFrame=g,this.pv
        }
        function r(){
          this.paths=this.localShapeCollection
        }
        function a(g){
          (function(f,y){
            if(f._length!==y._length||f.c!==y.c)return!1;var m,b=f._length;for(m=0;m<b;m+=1)if(f.v[m][0]!==y.v[m][0]||f.v[m][1]!==y.v[m][1]||f.o[m][0]!==y.o[m][0]||f.o[m][1]!==y.o[m][1]||f.i[m][0]!==y.i[m][0]||f.i[m][1]!==y.i[m][1])return!1;return!0
          })(this.v,g)||(this.v=shapePool.clone(g),this.localShapeCollection.releaseShapes(),this.localShapeCollection.addShape(this.v),this._mdf=!0,this.paths=this.localShapeCollection)
        }
        function n(){
          if(this.elem.globalData.frameId!==this.frameId)if(this.effectsSequence.length)if(this.lock)this.setVValue(this.pv);else{
            var g,f;this.lock=!0,this._mdf=!1,g=this.kf?this.pv:this.data.ks?this.data.ks.k:this.data.pt.k;var y=this.effectsSequence.length;for(f=0;f<y;f+=1)g=this.effectsSequence[f](g);this.setVValue(g),this.lock=!1,this.frameId=this.elem.globalData.frameId
          }
          else this._mdf=!1
        }
        function o(g,f,y){
          this.propType="shape",this.comp=g.comp,this.container=g,this.elem=g,this.data=f,this.k=!1,this.kf=!1,this._mdf=!1;var m=y===3?f.pt.k:f.ks.k;this.v=shapePool.clone(m),this.pv=shapePool.clone(this.v),this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.paths=this.localShapeCollection,this.paths.addShape(this.v),this.reset=r,this.effectsSequence=[]
        }
        function l(g){
          this.effectsSequence.push(g),this.container.addDynamicProperty(this)
        }
        function c(g,f,y){
          this.propType="shape",this.comp=g.comp,this.elem=g,this.container=g,this.offsetTime=g.data.st,this.keyframes=y===3?f.pt.k:f.ks.k,this.keyframesMetadata=[],this.k=!0,this.kf=!0;var m=this.keyframes[0].s[0].i.length;this.v=shapePool.newElement(),this.v.setPathData(this.keyframes[0].s[0].c,m),this.pv=shapePool.clone(this.v),this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.paths=this.localShapeCollection,this.paths.addShape(this.v),this.lastFrame=e,this.reset=r,this._caching={
            lastFrame:e,lastIndex:0
          },this.effectsSequence=[s.bind(this)]
        }
        o.prototype.interpolateShape=i,o.prototype.getValue=n,o.prototype.setVValue=a,o.prototype.addEffect=l,c.prototype.getValue=n,c.prototype.interpolateShape=i,c.prototype.setVValue=a,c.prototype.addEffect=l;var p=(function(){
          var g=roundCorner;function f(y,m){
            this.v=shapePool.newElement(),this.v.setPathData(!0,4),this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.paths=this.localShapeCollection,this.localShapeCollection.addShape(this.v),this.d=m.d,this.elem=y,this.comp=y.comp,this.frameId=-1,this.initDynamicPropertyContainer(y),this.p=PropertyFactory.getProp(y,m.p,1,0,this),this.s=PropertyFactory.getProp(y,m.s,1,0,this),this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertEllToPath())
          }
          return f.prototype={
            reset:r,getValue:function(){
              this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertEllToPath())
            },convertEllToPath:function(){
              var y=this.p.v[0],m=this.p.v[1],b=this.s.v[0]/2,E=this.s.v[1]/2,_=this.d!==3,k=this.v;k.v[0][0]=y,k.v[0][1]=m-E,k.v[1][0]=_?y+b:y-b,k.v[1][1]=m,k.v[2][0]=y,k.v[2][1]=m+E,k.v[3][0]=_?y-b:y+b,k.v[3][1]=m,k.i[0][0]=_?y-b*g:y+b*g,k.i[0][1]=m-E,k.i[1][0]=_?y+b:y-b,k.i[1][1]=m-E*g,k.i[2][0]=_?y+b*g:y-b*g,k.i[2][1]=m+E,k.i[3][0]=_?y-b:y+b,k.i[3][1]=m+E*g,k.o[0][0]=_?y+b*g:y-b*g,k.o[0][1]=m-E,k.o[1][0]=_?y+b:y-b,k.o[1][1]=m+E*g,k.o[2][0]=_?y-b*g:y+b*g,k.o[2][1]=m+E,k.o[3][0]=_?y-b:y+b,k.o[3][1]=m-E*g
            }
          },extendPrototype([DynamicPropertyContainer],f),f
        })(),d=(function(){
          function g(f,y){
            this.v=shapePool.newElement(),this.v.setPathData(!0,0),this.elem=f,this.comp=f.comp,this.data=y,this.frameId=-1,this.d=y.d,this.initDynamicPropertyContainer(f),y.sy===1?(this.ir=PropertyFactory.getProp(f,y.ir,0,0,this),this.is=PropertyFactory.getProp(f,y.is,0,.01,this),this.convertToPath=this.convertStarToPath):this.convertToPath=this.convertPolygonToPath,this.pt=PropertyFactory.getProp(f,y.pt,0,0,this),this.p=PropertyFactory.getProp(f,y.p,1,0,this),this.r=PropertyFactory.getProp(f,y.r,0,degToRads,this),this.or=PropertyFactory.getProp(f,y.or,0,0,this),this.os=PropertyFactory.getProp(f,y.os,0,.01,this),this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.localShapeCollection.addShape(this.v),this.paths=this.localShapeCollection,this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertToPath())
          }
          return g.prototype={
            reset:r,getValue:function(){
              this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertToPath())
            },convertStarToPath:function(){
              var f,y,m,b,E=2*Math.floor(this.pt.v),_=2*Math.PI/E,k=!0,P=this.or.v,M=this.ir.v,j=this.os.v,C=this.is.v,D=2*Math.PI*P/(2*E),R=2*Math.PI*M/(2*E),S=-Math.PI/2;S+=this.r.v;var V=this.data.d===3?-1:1;for(this.v._length=0,f=0;f<E;f+=1){
                m=k?j:C,b=k?D:R;var N=(y=k?P:M)*Math.cos(S),I=y*Math.sin(S),L=N===0&&I===0?0:I/Math.sqrt(N*N+I*I),F=N===0&&I===0?0:-N/Math.sqrt(N*N+I*I);N+=+this.p.v[0],I+=+this.p.v[1],this.v.setTripleAt(N,I,N-L*b*m*V,I-F*b*m*V,N+L*b*m*V,I+F*b*m*V,f,!0),k=!k,S+=_*V
              }
            },convertPolygonToPath:function(){
              var f,y=Math.floor(this.pt.v),m=2*Math.PI/y,b=this.or.v,E=this.os.v,_=2*Math.PI*b/(4*y),k=.5*-Math.PI,P=this.data.d===3?-1:1;for(k+=this.r.v,this.v._length=0,f=0;f<y;f+=1){
                var M=b*Math.cos(k),j=b*Math.sin(k),C=M===0&&j===0?0:j/Math.sqrt(M*M+j*j),D=M===0&&j===0?0:-M/Math.sqrt(M*M+j*j);M+=+this.p.v[0],j+=+this.p.v[1],this.v.setTripleAt(M,j,M-C*_*E*P,j-D*_*E*P,M+C*_*E*P,j+D*_*E*P,f,!0),k+=m*P
              }
              this.paths.length=0,this.paths[0]=this.v
            }
          },extendPrototype([DynamicPropertyContainer],g),g
        })(),u=(function(){
          function g(f,y){
            this.v=shapePool.newElement(),this.v.c=!0,this.localShapeCollection=shapeCollectionPool.newShapeCollection(),this.localShapeCollection.addShape(this.v),this.paths=this.localShapeCollection,this.elem=f,this.comp=f.comp,this.frameId=-1,this.d=y.d,this.initDynamicPropertyContainer(f),this.p=PropertyFactory.getProp(f,y.p,1,0,this),this.s=PropertyFactory.getProp(f,y.s,1,0,this),this.r=PropertyFactory.getProp(f,y.r,0,0,this),this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertRectToPath())
          }
          return g.prototype={
            convertRectToPath:function(){
              var f=this.p.v[0],y=this.p.v[1],m=this.s.v[0]/2,b=this.s.v[1]/2,E=bmMin(m,b,this.r.v),_=E*(1-roundCorner);this.v._length=0,this.d===2||this.d===1?(this.v.setTripleAt(f+m,y-b+E,f+m,y-b+E,f+m,y-b+_,0,!0),this.v.setTripleAt(f+m,y+b-E,f+m,y+b-_,f+m,y+b-E,1,!0),E!==0?(this.v.setTripleAt(f+m-E,y+b,f+m-E,y+b,f+m-_,y+b,2,!0),this.v.setTripleAt(f-m+E,y+b,f-m+_,y+b,f-m+E,y+b,3,!0),this.v.setTripleAt(f-m,y+b-E,f-m,y+b-E,f-m,y+b-_,4,!0),this.v.setTripleAt(f-m,y-b+E,f-m,y-b+_,f-m,y-b+E,5,!0),this.v.setTripleAt(f-m+E,y-b,f-m+E,y-b,f-m+_,y-b,6,!0),this.v.setTripleAt(f+m-E,y-b,f+m-_,y-b,f+m-E,y-b,7,!0)):(this.v.setTripleAt(f-m,y+b,f-m+_,y+b,f-m,y+b,2),this.v.setTripleAt(f-m,y-b,f-m,y-b+_,f-m,y-b,3))):(this.v.setTripleAt(f+m,y-b+E,f+m,y-b+_,f+m,y-b+E,0,!0),E!==0?(this.v.setTripleAt(f+m-E,y-b,f+m-E,y-b,f+m-_,y-b,1,!0),this.v.setTripleAt(f-m+E,y-b,f-m+_,y-b,f-m+E,y-b,2,!0),this.v.setTripleAt(f-m,y-b+E,f-m,y-b+E,f-m,y-b+_,3,!0),this.v.setTripleAt(f-m,y+b-E,f-m,y+b-_,f-m,y+b-E,4,!0),this.v.setTripleAt(f-m+E,y+b,f-m+E,y+b,f-m+_,y+b,5,!0),this.v.setTripleAt(f+m-E,y+b,f+m-_,y+b,f+m-E,y+b,6,!0),this.v.setTripleAt(f+m,y+b-E,f+m,y+b-E,f+m,y+b-_,7,!0)):(this.v.setTripleAt(f-m,y-b,f-m+_,y-b,f-m,y-b,1,!0),this.v.setTripleAt(f-m,y+b,f-m,y+b-_,f-m,y+b,2,!0),this.v.setTripleAt(f+m,y+b,f+m-_,y+b,f+m,y+b,3,!0)))
            },getValue:function(){
              this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertRectToPath())
            },reset:r
          },extendPrototype([DynamicPropertyContainer],g),g
        })(),x={
          getShapeProp:function(g,f,y){
            var m;return y===3||y===4?m=(y===3?f.pt:f.ks).k.length?new c(g,f,y):new o(g,f,y):y===5?m=new u(g,f):y===6?m=new p(g,f):y===7&&(m=new d(g,f)),m.k&&g.addDynamicProperty(m),m
          },getConstructorFunction:function(){
            return o
          },getKeyframedConstructorFunction:function(){
            return c
          }
        };return x
      })(),Matrix=(function(){
        var e=Math.cos,i=Math.sin,s=Math.tan,r=Math.round;function a(){
          return this.props[0]=1,this.props[1]=0,this.props[2]=0,this.props[3]=0,this.props[4]=0,this.props[5]=1,this.props[6]=0,this.props[7]=0,this.props[8]=0,this.props[9]=0,this.props[10]=1,this.props[11]=0,this.props[12]=0,this.props[13]=0,this.props[14]=0,this.props[15]=1,this
        }
        function n(A){
          if(A===0)return this;var T=e(A),O=i(A);return this._t(T,-O,0,0,O,T,0,0,0,0,1,0,0,0,0,1)
        }
        function o(A){
          if(A===0)return this;var T=e(A),O=i(A);return this._t(1,0,0,0,0,T,-O,0,0,O,T,0,0,0,0,1)
        }
        function l(A){
          if(A===0)return this;var T=e(A),O=i(A);return this._t(T,0,O,0,0,1,0,0,-O,0,T,0,0,0,0,1)
        }
        function c(A){
          if(A===0)return this;var T=e(A),O=i(A);return this._t(T,-O,0,0,O,T,0,0,0,0,1,0,0,0,0,1)
        }
        function p(A,T){
          return this._t(1,T,A,1,0,0)
        }
        function d(A,T){
          return this.shear(s(A),s(T))
        }
        function u(A,T){
          var O=e(T),J=i(T);return this._t(O,J,0,0,-J,O,0,0,0,0,1,0,0,0,0,1)._t(1,0,0,0,s(A),1,0,0,0,0,1,0,0,0,0,1)._t(O,-J,0,0,J,O,0,0,0,0,1,0,0,0,0,1)
        }
        function x(A,T,O){
          return O||O===0||(O=1),A===1&&T===1&&O===1?this:this._t(A,0,0,0,0,T,0,0,0,0,O,0,0,0,0,1)
        }
        function g(A,T,O,J,Y,B,U,q,it,W,G,X,Z,st,rt,ot){
          return this.props[0]=A,this.props[1]=T,this.props[2]=O,this.props[3]=J,this.props[4]=Y,this.props[5]=B,this.props[6]=U,this.props[7]=q,this.props[8]=it,this.props[9]=W,this.props[10]=G,this.props[11]=X,this.props[12]=Z,this.props[13]=st,this.props[14]=rt,this.props[15]=ot,this
        }
        function f(A,T,O){
          return O=O||0,A!==0||T!==0||O!==0?this._t(1,0,0,0,0,1,0,0,0,0,1,0,A,T,O,1):this
        }
        function y(A,T,O,J,Y,B,U,q,it,W,G,X,Z,st,rt,ot){
          var K=this.props;if(A===1&&T===0&&O===0&&J===0&&Y===0&&B===1&&U===0&&q===0&&it===0&&W===0&&G===1&&X===0)return K[12]=K[12]*A+K[15]*Z,K[13]=K[13]*B+K[15]*st,K[14]=K[14]*G+K[15]*rt,K[15]*=ot,this._identityCalculated=!1,this;var yt=K[0],ct=K[1],bt=K[2],vt=K[3],Et=K[4],dt=K[5],jt=K[6],xt=K[7],kt=K[8],St=K[9],gt=K[10],At=K[11],Dt=K[12],Tt=K[13],Ft=K[14],wt=K[15];return K[0]=yt*A+ct*Y+bt*it+vt*Z,K[1]=yt*T+ct*B+bt*W+vt*st,K[2]=yt*O+ct*U+bt*G+vt*rt,K[3]=yt*J+ct*q+bt*X+vt*ot,K[4]=Et*A+dt*Y+jt*it+xt*Z,K[5]=Et*T+dt*B+jt*W+xt*st,K[6]=Et*O+dt*U+jt*G+xt*rt,K[7]=Et*J+dt*q+jt*X+xt*ot,K[8]=kt*A+St*Y+gt*it+At*Z,K[9]=kt*T+St*B+gt*W+At*st,K[10]=kt*O+St*U+gt*G+At*rt,K[11]=kt*J+St*q+gt*X+At*ot,K[12]=Dt*A+Tt*Y+Ft*it+wt*Z,K[13]=Dt*T+Tt*B+Ft*W+wt*st,K[14]=Dt*O+Tt*U+Ft*G+wt*rt,K[15]=Dt*J+Tt*q+Ft*X+wt*ot,this._identityCalculated=!1,this
        }
        function m(A){
          var T=A.props;return this.transform(T[0],T[1],T[2],T[3],T[4],T[5],T[6],T[7],T[8],T[9],T[10],T[11],T[12],T[13],T[14],T[15])
        }
        function b(){
          return this._identityCalculated||(this._identity=!(this.props[0]!==1||this.props[1]!==0||this.props[2]!==0||this.props[3]!==0||this.props[4]!==0||this.props[5]!==1||this.props[6]!==0||this.props[7]!==0||this.props[8]!==0||this.props[9]!==0||this.props[10]!==1||this.props[11]!==0||this.props[12]!==0||this.props[13]!==0||this.props[14]!==0||this.props[15]!==1),this._identityCalculated=!0),this._identity
        }
        function E(A){
          for(var T=0;T<16;){
            if(A.props[T]!==this.props[T])return!1;T+=1
          }
          return!0
        }
        function _(A){
          var T;for(T=0;T<16;T+=1)A.props[T]=this.props[T];return A
        }
        function k(A){
          var T;for(T=0;T<16;T+=1)this.props[T]=A[T]
        }
        function P(A,T,O){
          return{
            x:A*this.props[0]+T*this.props[4]+O*this.props[8]+this.props[12],y:A*this.props[1]+T*this.props[5]+O*this.props[9]+this.props[13],z:A*this.props[2]+T*this.props[6]+O*this.props[10]+this.props[14]
          }
        }
        function M(A,T,O){
          return A*this.props[0]+T*this.props[4]+O*this.props[8]+this.props[12]
        }
        function j(A,T,O){
          return A*this.props[1]+T*this.props[5]+O*this.props[9]+this.props[13]
        }
        function C(A,T,O){
          return A*this.props[2]+T*this.props[6]+O*this.props[10]+this.props[14]
        }
        function D(){
          var A=this.props[0]*this.props[5]-this.props[1]*this.props[4],T=this.props[5]/A,O=-this.props[1]/A,J=-this.props[4]/A,Y=this.props[0]/A,B=(this.props[4]*this.props[13]-this.props[5]*this.props[12])/A,U=-(this.props[0]*this.props[13]-this.props[1]*this.props[12])/A,q=new Matrix;return q.props[0]=T,q.props[1]=O,q.props[4]=J,q.props[5]=Y,q.props[12]=B,q.props[13]=U,q
        }
        function R(A){
          return this.getInverseMatrix().applyToPointArray(A[0],A[1],A[2]||0)
        }
        function S(A){
          var T,O=A.length,J=[];for(T=0;T<O;T+=1)J[T]=R(A[T]);return J
        }
        function V(A,T,O){
          var J=createTypedArray("float32",6);if(this.isIdentity())J[0]=A[0],J[1]=A[1],J[2]=T[0],J[3]=T[1],J[4]=O[0],J[5]=O[1];else{
            var Y=this.props[0],B=this.props[1],U=this.props[4],q=this.props[5],it=this.props[12],W=this.props[13];J[0]=A[0]*Y+A[1]*U+it,J[1]=A[0]*B+A[1]*q+W,J[2]=T[0]*Y+T[1]*U+it,J[3]=T[0]*B+T[1]*q+W,J[4]=O[0]*Y+O[1]*U+it,J[5]=O[0]*B+O[1]*q+W
          }
          return J
        }
        function N(A,T,O){
          return this.isIdentity()?[A,T,O]:[A*this.props[0]+T*this.props[4]+O*this.props[8]+this.props[12],A*this.props[1]+T*this.props[5]+O*this.props[9]+this.props[13],A*this.props[2]+T*this.props[6]+O*this.props[10]+this.props[14]]
        }
        function I(A,T){
          if(this.isIdentity())return A+","+T;var O=this.props;return Math.round(100*(A*O[0]+T*O[4]+O[12]))/100+","+Math.round(100*(A*O[1]+T*O[5]+O[13]))/100
        }
        function L(){
          for(var A=0,T=this.props,O="matrix3d(";A<16;)O+=r(1e4*T[A])/1e4,O+=A===15?")":",",A+=1;return O
        }
        function F(A){
          return A<1e-6&&A>0||A>-1e-6&&A<0?r(1e4*A)/1e4:A
        }
        function at(){
          var A=this.props;return"matrix("+F(A[0])+","+F(A[1])+","+F(A[4])+","+F(A[5])+","+F(A[12])+","+F(A[13])+")"
        }
        return function(){
          this.reset=a,this.rotate=n,this.rotateX=o,this.rotateY=l,this.rotateZ=c,this.skew=d,this.skewFromAxis=u,this.shear=p,this.scale=x,this.setTransform=g,this.translate=f,this.transform=y,this.multiply=m,this.applyToPoint=P,this.applyToX=M,this.applyToY=j,this.applyToZ=C,this.applyToPointArray=N,this.applyToTriplePoints=V,this.applyToPointStringified=I,this.toCSS=L,this.to2dCSS=at,this.clone=_,this.cloneFromProps=k,this.equals=E,this.inversePoints=S,this.inversePoint=R,this.getInverseMatrix=D,this._t=this.transform,this.isIdentity=b,this._identity=!0,this._identityCalculated=!1,this.props=createTypedArray("float32",16),this.reset()
        }
      })();function _typeof$3(e){
        return _typeof$3=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){
          return typeof i
        }
        :function(i){
          return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i
        },_typeof$3(e)
      }
      var lottie={
        
      };function setLocation(e){
        setLocationHref(e)
      }
      function searchAnimations(){
        animationManager.searchAnimations()
      }
      function setSubframeRendering(e){
        setSubframeEnabled(e)
      }
      function setPrefix(e){
        setIdPrefix(e)
      }
      function loadAnimation(e){
        return animationManager.loadAnimation(e)
      }
      function setQuality(e){
        if(typeof e=="string")switch(e){
          case"high":setDefaultCurveSegments(200);break;default:case"medium":setDefaultCurveSegments(50);break;case"low":setDefaultCurveSegments(10)
        }
        else!isNaN(e)&&e>1&&setDefaultCurveSegments(e)
      }
      function inBrowser(){
        return typeof navigator<"u"
      }
      function installPlugin(e,i){
        e==="expressions"&&setExpressionsPlugin(i)
      }
      function getFactory(e){
        switch(e){
          case"propertyFactory":return PropertyFactory;case"shapePropertyFactory":return ShapePropertyFactory;case"matrix":return Matrix;default:return null
        }
      }
      function checkReady(){
        document.readyState==="complete"&&(clearInterval(readyStateCheckInterval),searchAnimations())
      }
      function getQueryVariable(e){
        for(var i=queryString.split("&"),s=0;s<i.length;s+=1){
          var r=i[s].split("=");if(decodeURIComponent(r[0])==e)return decodeURIComponent(r[1])
        }
        return null
      }
      lottie.play=animationManager.play,lottie.pause=animationManager.pause,lottie.setLocationHref=setLocation,lottie.togglePause=animationManager.togglePause,lottie.setSpeed=animationManager.setSpeed,lottie.setDirection=animationManager.setDirection,lottie.stop=animationManager.stop,lottie.searchAnimations=searchAnimations,lottie.registerAnimation=animationManager.registerAnimation,lottie.loadAnimation=loadAnimation,lottie.setSubframeRendering=setSubframeRendering,lottie.resize=animationManager.resize,lottie.goToAndStop=animationManager.goToAndStop,lottie.destroy=animationManager.destroy,lottie.setQuality=setQuality,lottie.inBrowser=inBrowser,lottie.installPlugin=installPlugin,lottie.freeze=animationManager.freeze,lottie.unfreeze=animationManager.unfreeze,lottie.setVolume=animationManager.setVolume,lottie.mute=animationManager.mute,lottie.unmute=animationManager.unmute,lottie.getRegisteredAnimations=animationManager.getRegisteredAnimations,lottie.useWebWorker=setWebWorker,lottie.setIDPrefix=setPrefix,lottie.__getFactory=getFactory,lottie.version="5.13.0";var queryString="",scripts=document.getElementsByTagName("script"),index=scripts.length-1,myScript=scripts[index]||{
        src:""
      };queryString=myScript.src?myScript.src.replace(/^[^\?]+\??/,""):"",getQueryVariable("renderer");var readyStateCheckInterval=setInterval(checkReady,100);try{
        _typeof$3(exports)!=="object"&&(window.bodymovin=lottie)
      }
      catch(e){
        
      }
      var ShapeModifiers=(function(){
        var e={
          
        },i={
          
        };return e.registerModifier=function(s,r){
          i[s]||(i[s]=r)
        },e.getModifier=function(s,r,a){
          return new i[s](r,a)
        },e
      })();function ShapeModifier(){
        
      }
      function TrimModifier(){
        
      }
      function PuckerAndBloatModifier(){
        
      }
      ShapeModifier.prototype.initModifierProperties=function(){
        
      },ShapeModifier.prototype.addShapeToModifier=function(){
        
      },ShapeModifier.prototype.addShape=function(e){
        if(!this.closed){
          e.sh.container.addDynamicProperty(e.sh);var i={
            shape:e.sh,data:e,localShapeCollection:shapeCollectionPool.newShapeCollection()
          };this.shapes.push(i),this.addShapeToModifier(i),this._isAnimated&&e.setAsAnimated()
        }
      },ShapeModifier.prototype.init=function(e,i){
        this.shapes=[],this.elem=e,this.initDynamicPropertyContainer(e),this.initModifierProperties(e,i),this.frameId=initialDefaultFrame,this.closed=!1,this.k=!1,this.dynamicProperties.length?this.k=!0:this.getValue(!0)
      },ShapeModifier.prototype.processKeys=function(){
        this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties())
      },extendPrototype([DynamicPropertyContainer],ShapeModifier),extendPrototype([ShapeModifier],TrimModifier),TrimModifier.prototype.initModifierProperties=function(e,i){
        this.s=PropertyFactory.getProp(e,i.s,0,.01,this),this.e=PropertyFactory.getProp(e,i.e,0,.01,this),this.o=PropertyFactory.getProp(e,i.o,0,0,this),this.sValue=0,this.eValue=0,this.getValue=this.processKeys,this.m=i.m,this._isAnimated=!!this.s.effectsSequence.length||!!this.e.effectsSequence.length||!!this.o.effectsSequence.length
      },TrimModifier.prototype.addShapeToModifier=function(e){
        e.pathsData=[]
      },TrimModifier.prototype.calculateShapeEdges=function(e,i,s,r,a){
        var n=[];i<=1?n.push({
          s:e,e:i
        }):e>=1?n.push({
          s:e-1,e:i-1
        }):(n.push({
          s:e,e:1
        }),n.push({
          s:0,e:i-1
        }));var o,l,c=[],p=n.length;for(o=0;o<p;o+=1){
          var d,u;(l=n[o]).e*a<r||l.s*a>r+s||(d=l.s*a<=r?0:(l.s*a-r)/s,u=l.e*a>=r+s?1:(l.e*a-r)/s,c.push([d,u]))
        }
        return c.length||c.push([0,0]),c
      },TrimModifier.prototype.releasePathsData=function(e){
        var i,s=e.length;for(i=0;i<s;i+=1)segmentsLengthPool.release(e[i]);return e.length=0,e
      },TrimModifier.prototype.processShapes=function(e){
        var i,s,r,a;if(this._mdf||e){
          var n=this.o.v%360/360;if(n<0&&(n+=1),(i=this.s.v>1?1+n:this.s.v<0?0+n:this.s.v+n)>(s=this.e.v>1?1+n:this.e.v<0?0+n:this.e.v+n)){
            var o=i;i=s,s=o
          }
          i=1e-4*Math.round(1e4*i),s=1e-4*Math.round(1e4*s),this.sValue=i,this.eValue=s
        }
        else i=this.sValue,s=this.eValue;var l,c,p,d,u,x=this.shapes.length,g=0;if(s===i)for(a=0;a<x;a+=1)this.shapes[a].localShapeCollection.releaseShapes(),this.shapes[a].shape._mdf=!0,this.shapes[a].shape.paths=this.shapes[a].localShapeCollection,this._mdf&&(this.shapes[a].pathsData.length=0);else if(s===1&&i===0||s===0&&i===1){
          if(this._mdf)for(a=0;a<x;a+=1)this.shapes[a].pathsData.length=0,this.shapes[a].shape._mdf=!0
        }
        else{
          var f,y,m=[];for(a=0;a<x;a+=1)if((f=this.shapes[a]).shape._mdf||this._mdf||e||this.m===2){
            if(c=(r=f.shape.paths)._length,u=0,!f.shape._mdf&&f.pathsData.length)u=f.totalShapeLength;else{
              for(p=this.releasePathsData(f.pathsData),l=0;l<c;l+=1)d=bez.getSegmentsLength(r.shapes[l]),p.push(d),u+=d.totalLength;f.totalShapeLength=u,f.pathsData=p
            }
            g+=u,f.shape._mdf=!0
          }
          else f.shape.paths=f.localShapeCollection;var b,E=i,_=s,k=0;for(a=x-1;a>=0;a-=1)if((f=this.shapes[a]).shape._mdf){
            for((y=f.localShapeCollection).releaseShapes(),this.m===2&&x>1?(b=this.calculateShapeEdges(i,s,f.totalShapeLength,k,g),k+=f.totalShapeLength):b=[[E,_]],c=b.length,l=0;l<c;l+=1){
              E=b[l][0],_=b[l][1],m.length=0,_<=1?m.push({
                s:f.totalShapeLength*E,e:f.totalShapeLength*_
              }):E>=1?m.push({
                s:f.totalShapeLength*(E-1),e:f.totalShapeLength*(_-1)
              }):(m.push({
                s:f.totalShapeLength*E,e:f.totalShapeLength
              }),m.push({
                s:0,e:f.totalShapeLength*(_-1)
              }));var P=this.addShapes(f,m[0]);if(m[0].s!==m[0].e){
                if(m.length>1)if(f.shape.paths.shapes[f.shape.paths._length-1].c){
                  var M=P.pop();this.addPaths(P,y),P=this.addShapes(f,m[1],M)
                }
                else this.addPaths(P,y),P=this.addShapes(f,m[1]);this.addPaths(P,y)
              }
            }
            f.shape.paths=y
          }
        }
      },TrimModifier.prototype.addPaths=function(e,i){
        var s,r=e.length;for(s=0;s<r;s+=1)i.addShape(e[s])
      },TrimModifier.prototype.addSegment=function(e,i,s,r,a,n,o){
        a.setXYAt(i[0],i[1],"o",n),a.setXYAt(s[0],s[1],"i",n+1),o&&a.setXYAt(e[0],e[1],"v",n),a.setXYAt(r[0],r[1],"v",n+1)
      },TrimModifier.prototype.addSegmentFromArray=function(e,i,s,r){
        i.setXYAt(e[1],e[5],"o",s),i.setXYAt(e[2],e[6],"i",s+1),r&&i.setXYAt(e[0],e[4],"v",s),i.setXYAt(e[3],e[7],"v",s+1)
      },TrimModifier.prototype.addShapes=function(e,i,s){
        var r,a,n,o,l,c,p,d,u=e.pathsData,x=e.shape.paths.shapes,g=e.shape.paths._length,f=0,y=[],m=!0;for(s?(l=s._length,d=s._length):(s=shapePool.newElement(),l=0,d=0),y.push(s),r=0;r<g;r+=1){
          for(c=u[r].lengths,s.c=x[r].c,n=x[r].c?c.length:c.length+1,a=1;a<n;a+=1)if(f+(o=c[a-1]).addedLength<i.s)f+=o.addedLength,s.c=!1;else{
            if(f>i.e){
              s.c=!1;break
            }
            i.s<=f&&i.e>=f+o.addedLength?(this.addSegment(x[r].v[a-1],x[r].o[a-1],x[r].i[a],x[r].v[a],s,l,m),m=!1):(p=bez.getNewSegment(x[r].v[a-1],x[r].v[a],x[r].o[a-1],x[r].i[a],(i.s-f)/o.addedLength,(i.e-f)/o.addedLength,c[a-1]),this.addSegmentFromArray(p,s,l,m),m=!1,s.c=!1),f+=o.addedLength,l+=1
          }
          if(x[r].c&&c.length){
            if(o=c[a-1],f<=i.e){
              var b=c[a-1].addedLength;i.s<=f&&i.e>=f+b?(this.addSegment(x[r].v[a-1],x[r].o[a-1],x[r].i[0],x[r].v[0],s,l,m),m=!1):(p=bez.getNewSegment(x[r].v[a-1],x[r].v[0],x[r].o[a-1],x[r].i[0],(i.s-f)/b,(i.e-f)/b,c[a-1]),this.addSegmentFromArray(p,s,l,m),m=!1,s.c=!1)
            }
            else s.c=!1;f+=o.addedLength,l+=1
          }
          if(s._length&&(s.setXYAt(s.v[d][0],s.v[d][1],"i",d),s.setXYAt(s.v[s._length-1][0],s.v[s._length-1][1],"o",s._length-1)),f>i.e)break;r<g-1&&(s=shapePool.newElement(),m=!0,y.push(s),l=0)
        }
        return y
      },extendPrototype([ShapeModifier],PuckerAndBloatModifier),PuckerAndBloatModifier.prototype.initModifierProperties=function(e,i){
        this.getValue=this.processKeys,this.amount=PropertyFactory.getProp(e,i.a,0,null,this),this._isAnimated=!!this.amount.effectsSequence.length
      },PuckerAndBloatModifier.prototype.processPath=function(e,i){
        var s=i/100,r=[0,0],a=e._length,n=0;for(n=0;n<a;n+=1)r[0]+=e.v[n][0],r[1]+=e.v[n][1];r[0]/=a,r[1]/=a;var o,l,c,p,d,u,x=shapePool.newElement();for(x.c=e.c,n=0;n<a;n+=1)o=e.v[n][0]+(r[0]-e.v[n][0])*s,l=e.v[n][1]+(r[1]-e.v[n][1])*s,c=e.o[n][0]+(r[0]-e.o[n][0])*-s,p=e.o[n][1]+(r[1]-e.o[n][1])*-s,d=e.i[n][0]+(r[0]-e.i[n][0])*-s,u=e.i[n][1]+(r[1]-e.i[n][1])*-s,x.setTripleAt(o,l,c,p,d,u,n);return x
      },PuckerAndBloatModifier.prototype.processShapes=function(e){
        var i,s,r,a,n,o,l=this.shapes.length,c=this.amount.v;if(c!==0)for(s=0;s<l;s+=1){
          if(o=(n=this.shapes[s]).localShapeCollection,n.shape._mdf||this._mdf||e)for(o.releaseShapes(),n.shape._mdf=!0,i=n.shape.paths.shapes,a=n.shape.paths._length,r=0;r<a;r+=1)o.addShape(this.processPath(i[r],c));n.shape.paths=n.localShapeCollection
        }
        this.dynamicProperties.length||(this._mdf=!1)
      };var TransformPropertyFactory=(function(){
        var e=[0,0];function i(s,r,a){
          if(this.elem=s,this.frameId=-1,this.propType="transform",this.data=r,this.v=new Matrix,this.pre=new Matrix,this.appliedTransformations=0,this.initDynamicPropertyContainer(a||s),r.p&&r.p.s?(this.px=PropertyFactory.getProp(s,r.p.x,0,0,this),this.py=PropertyFactory.getProp(s,r.p.y,0,0,this),r.p.z&&(this.pz=PropertyFactory.getProp(s,r.p.z,0,0,this))):this.p=PropertyFactory.getProp(s,r.p||{
            k:[0,0,0]
          },1,0,this),r.rx){
            if(this.rx=PropertyFactory.getProp(s,r.rx,0,degToRads,this),this.ry=PropertyFactory.getProp(s,r.ry,0,degToRads,this),this.rz=PropertyFactory.getProp(s,r.rz,0,degToRads,this),r.or.k[0].ti){
              var n,o=r.or.k.length;for(n=0;n<o;n+=1)r.or.k[n].to=null,r.or.k[n].ti=null
            }
            this.or=PropertyFactory.getProp(s,r.or,1,degToRads,this),this.or.sh=!0
          }
          else this.r=PropertyFactory.getProp(s,r.r||{
            k:0
          },0,degToRads,this);r.sk&&(this.sk=PropertyFactory.getProp(s,r.sk,0,degToRads,this),this.sa=PropertyFactory.getProp(s,r.sa,0,degToRads,this)),this.a=PropertyFactory.getProp(s,r.a||{
            k:[0,0,0]
          },1,0,this),this.s=PropertyFactory.getProp(s,r.s||{
            k:[100,100,100]
          },1,.01,this),r.o?this.o=PropertyFactory.getProp(s,r.o,0,.01,s):this.o={
            _mdf:!1,v:1
          },this._isDirty=!0,this.dynamicProperties.length||this.getValue(!0)
        }
        return i.prototype={
          applyToMatrix:function(s){
            var r=this._mdf;this.iterateDynamicProperties(),this._mdf=this._mdf||r,this.a&&s.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.s&&s.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.sk&&s.skewFromAxis(-this.sk.v,this.sa.v),this.r?s.rotate(-this.r.v):s.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.data.p.s?this.data.p.z?s.translate(this.px.v,this.py.v,-this.pz.v):s.translate(this.px.v,this.py.v,0):s.translate(this.p.v[0],this.p.v[1],-this.p.v[2])
          },getValue:function(s){
            if(this.elem.globalData.frameId!==this.frameId){
              if(this._isDirty&&(this.precalculateMatrix(),this._isDirty=!1),this.iterateDynamicProperties(),this._mdf||s){
                var r;if(this.v.cloneFromProps(this.pre.props),this.appliedTransformations<1&&this.v.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.appliedTransformations<2&&this.v.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.sk&&this.appliedTransformations<3&&this.v.skewFromAxis(-this.sk.v,this.sa.v),this.r&&this.appliedTransformations<4?this.v.rotate(-this.r.v):!this.r&&this.appliedTransformations<4&&this.v.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.autoOriented){
                  var a,n;if(r=this.elem.globalData.frameRate,this.p&&this.p.keyframes&&this.p.getValueAtTime)this.p._caching.lastFrame+this.p.offsetTime<=this.p.keyframes[0].t?(a=this.p.getValueAtTime((this.p.keyframes[0].t+.01)/r,0),n=this.p.getValueAtTime(this.p.keyframes[0].t/r,0)):this.p._caching.lastFrame+this.p.offsetTime>=this.p.keyframes[this.p.keyframes.length-1].t?(a=this.p.getValueAtTime(this.p.keyframes[this.p.keyframes.length-1].t/r,0),n=this.p.getValueAtTime((this.p.keyframes[this.p.keyframes.length-1].t-.05)/r,0)):(a=this.p.pv,n=this.p.getValueAtTime((this.p._caching.lastFrame+this.p.offsetTime-.01)/r,this.p.offsetTime));else if(this.px&&this.px.keyframes&&this.py.keyframes&&this.px.getValueAtTime&&this.py.getValueAtTime){
                    a=[],n=[];var o=this.px,l=this.py;o._caching.lastFrame+o.offsetTime<=o.keyframes[0].t?(a[0]=o.getValueAtTime((o.keyframes[0].t+.01)/r,0),a[1]=l.getValueAtTime((l.keyframes[0].t+.01)/r,0),n[0]=o.getValueAtTime(o.keyframes[0].t/r,0),n[1]=l.getValueAtTime(l.keyframes[0].t/r,0)):o._caching.lastFrame+o.offsetTime>=o.keyframes[o.keyframes.length-1].t?(a[0]=o.getValueAtTime(o.keyframes[o.keyframes.length-1].t/r,0),a[1]=l.getValueAtTime(l.keyframes[l.keyframes.length-1].t/r,0),n[0]=o.getValueAtTime((o.keyframes[o.keyframes.length-1].t-.01)/r,0),n[1]=l.getValueAtTime((l.keyframes[l.keyframes.length-1].t-.01)/r,0)):(a=[o.pv,l.pv],n[0]=o.getValueAtTime((o._caching.lastFrame+o.offsetTime-.01)/r,o.offsetTime),n[1]=l.getValueAtTime((l._caching.lastFrame+l.offsetTime-.01)/r,l.offsetTime))
                  }
                  else a=n=e;this.v.rotate(-Math.atan2(a[1]-n[1],a[0]-n[0]))
                }
                this.data.p&&this.data.p.s?this.data.p.z?this.v.translate(this.px.v,this.py.v,-this.pz.v):this.v.translate(this.px.v,this.py.v,0):this.v.translate(this.p.v[0],this.p.v[1],-this.p.v[2])
              }
              this.frameId=this.elem.globalData.frameId
            }
          },precalculateMatrix:function(){
            if(this.appliedTransformations=0,this.pre.reset(),!this.a.effectsSequence.length&&(this.pre.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.appliedTransformations=1,!this.s.effectsSequence.length)){
              if(this.pre.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.appliedTransformations=2,this.sk){
                if(this.sk.effectsSequence.length||this.sa.effectsSequence.length)return;this.pre.skewFromAxis(-this.sk.v,this.sa.v),this.appliedTransformations=3
              }
              this.r?this.r.effectsSequence.length||(this.pre.rotate(-this.r.v),this.appliedTransformations=4):this.rz.effectsSequence.length||this.ry.effectsSequence.length||this.rx.effectsSequence.length||this.or.effectsSequence.length||(this.pre.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.appliedTransformations=4)
            }
          },autoOrient:function(){
            
          }
        },extendPrototype([DynamicPropertyContainer],i),i.prototype.addDynamicProperty=function(s){
          this._addDynamicProperty(s),this.elem.addDynamicProperty(s),this._isDirty=!0
        },i.prototype._addDynamicProperty=DynamicPropertyContainer.prototype.addDynamicProperty,{
          getTransformProperty:function(s,r,a){
            return new i(s,r,a)
          }
        }
      })();function RepeaterModifier(){
        
      }
      function RoundCornersModifier(){
        
      }
      function floatEqual(e,i){
        return 1e5*Math.abs(e-i)<=Math.min(Math.abs(e),Math.abs(i))
      }
      function floatZero(e){
        return Math.abs(e)<=1e-5
      }
      function lerp(e,i,s){
        return e*(1-s)+i*s
      }
      function lerpPoint(e,i,s){
        return[lerp(e[0],i[0],s),lerp(e[1],i[1],s)]
      }
      function quadRoots(e,i,s){
        if(e===0)return[];var r=i*i-4*e*s;if(r<0)return[];var a=-i/(2*e);if(r===0)return[a];var n=Math.sqrt(r)/(2*e);return[a-n,a+n]
      }
      function polynomialCoefficients(e,i,s,r){
        return[3*i-e-3*s+r,3*e-6*i+3*s,-3*e+3*i,e]
      }
      function singlePoint(e){
        return new PolynomialBezier(e,e,e,e,!1)
      }
      function PolynomialBezier(e,i,s,r,a){
        a&&pointEqual(e,i)&&(i=lerpPoint(e,r,1/3)),a&&pointEqual(s,r)&&(s=lerpPoint(e,r,2/3));var n=polynomialCoefficients(e[0],i[0],s[0],r[0]),o=polynomialCoefficients(e[1],i[1],s[1],r[1]);this.a=[n[0],o[0]],this.b=[n[1],o[1]],this.c=[n[2],o[2]],this.d=[n[3],o[3]],this.points=[e,i,s,r]
      }
      function extrema(e,i){
        var s=e.points[0][i],r=e.points[e.points.length-1][i];if(s>r){
          var a=r;r=s,s=a
        }
        for(var n=quadRoots(3*e.a[i],2*e.b[i],e.c[i]),o=0;o<n.length;o+=1)if(n[o]>0&&n[o]<1){
          var l=e.point(n[o])[i];l<s?s=l:l>r&&(r=l)
        }
        return{
          min:s,max:r
        }
      }
      function intersectData(e,i,s){
        var r=e.boundingBox();return{
          cx:r.cx,cy:r.cy,width:r.width,height:r.height,bez:e,t:(i+s)/2,t1:i,t2:s
        }
      }
      function splitData(e){
        var i=e.bez.split(.5);return[intersectData(i[0],e.t1,e.t),intersectData(i[1],e.t,e.t2)]
      }
      function boxIntersect(e,i){
        return 2*Math.abs(e.cx-i.cx)<e.width+i.width&&2*Math.abs(e.cy-i.cy)<e.height+i.height
      }
      function intersectsImpl(e,i,s,r,a,n){
        if(boxIntersect(e,i))if(s>=n||e.width<=r&&e.height<=r&&i.width<=r&&i.height<=r)a.push([e.t,i.t]);else{
          var o=splitData(e),l=splitData(i);intersectsImpl(o[0],l[0],s+1,r,a,n),intersectsImpl(o[0],l[1],s+1,r,a,n),intersectsImpl(o[1],l[0],s+1,r,a,n),intersectsImpl(o[1],l[1],s+1,r,a,n)
        }
      }
      function crossProduct(e,i){
        return[e[1]*i[2]-e[2]*i[1],e[2]*i[0]-e[0]*i[2],e[0]*i[1]-e[1]*i[0]]
      }
      function lineIntersection(e,i,s,r){
        var a=[e[0],e[1],1],n=[i[0],i[1],1],o=[s[0],s[1],1],l=[r[0],r[1],1],c=crossProduct(crossProduct(a,n),crossProduct(o,l));return floatZero(c[2])?null:[c[0]/c[2],c[1]/c[2]]
      }
      function polarOffset(e,i,s){
        return[e[0]+Math.cos(i)*s,e[1]-Math.sin(i)*s]
      }
      function pointDistance(e,i){
        return Math.hypot(e[0]-i[0],e[1]-i[1])
      }
      function pointEqual(e,i){
        return floatEqual(e[0],i[0])&&floatEqual(e[1],i[1])
      }
      function ZigZagModifier(){
        
      }
      function setPoint(e,i,s,r,a,n,o){
        var l=s-Math.PI/2,c=s+Math.PI/2,p=i[0]+Math.cos(s)*r*a,d=i[1]-Math.sin(s)*r*a;e.setTripleAt(p,d,p+Math.cos(l)*n,d-Math.sin(l)*n,p+Math.cos(c)*o,d-Math.sin(c)*o,e.length())
      }
      function getPerpendicularVector(e,i){
        var s=[i[0]-e[0],i[1]-e[1]],r=.5*-Math.PI;return[Math.cos(r)*s[0]-Math.sin(r)*s[1],Math.sin(r)*s[0]+Math.cos(r)*s[1]]
      }
      function getProjectingAngle(e,i){
        var s=i===0?e.length()-1:i-1,r=(i+1)%e.length(),a=getPerpendicularVector(e.v[s],e.v[r]);return Math.atan2(0,1)-Math.atan2(a[1],a[0])
      }
      function zigZagCorner(e,i,s,r,a,n,o){
        var l=getProjectingAngle(i,s),c=i.v[s%i._length],p=i.v[s===0?i._length-1:s-1],d=i.v[(s+1)%i._length],u=n===2?Math.sqrt(Math.pow(c[0]-p[0],2)+Math.pow(c[1]-p[1],2)):0,x=n===2?Math.sqrt(Math.pow(c[0]-d[0],2)+Math.pow(c[1]-d[1],2)):0;setPoint(e,i.v[s%i._length],l,o,r,x/(2*(a+1)),u/(2*(a+1)))
      }
      function zigZagSegment(e,i,s,r,a,n){
        for(var o=0;o<r;o+=1){
          var l=(o+1)/(r+1),c=a===2?Math.sqrt(Math.pow(i.points[3][0]-i.points[0][0],2)+Math.pow(i.points[3][1]-i.points[0][1],2)):0,p=i.normalAngle(l);setPoint(e,i.point(l),p,n,s,c/(2*(r+1)),c/(2*(r+1))),n=-n
        }
        return n
      }
      function linearOffset(e,i,s){
        var r=Math.atan2(i[0]-e[0],i[1]-e[1]);return[polarOffset(e,r,s),polarOffset(i,r,s)]
      }
      function offsetSegment(e,i){
        var s,r,a,n,o,l,c;s=(c=linearOffset(e.points[0],e.points[1],i))[0],r=c[1],a=(c=linearOffset(e.points[1],e.points[2],i))[0],n=c[1],o=(c=linearOffset(e.points[2],e.points[3],i))[0],l=c[1];var p=lineIntersection(s,r,a,n);p===null&&(p=r);var d=lineIntersection(o,l,a,n);return d===null&&(d=o),new PolynomialBezier(s,p,d,l)
      }
      function joinLines(e,i,s,r,a){
        var n=i.points[3],o=s.points[0];if(r===3||pointEqual(n,o))return n;if(r===2){
          var l=-i.tangentAngle(1),c=-s.tangentAngle(0)+Math.PI,p=lineIntersection(n,polarOffset(n,l+Math.PI/2,100),o,polarOffset(o,l+Math.PI/2,100)),d=p?pointDistance(p,n):pointDistance(n,o)/2,u=polarOffset(n,l,2*d*roundCorner);return e.setXYAt(u[0],u[1],"o",e.length()-1),u=polarOffset(o,c,2*d*roundCorner),e.setTripleAt(o[0],o[1],o[0],o[1],u[0],u[1],e.length()),o
        }
        var x=lineIntersection(pointEqual(n,i.points[2])?i.points[0]:i.points[2],n,o,pointEqual(o,s.points[1])?s.points[3]:s.points[1]);return x&&pointDistance(x,n)<a?(e.setTripleAt(x[0],x[1],x[0],x[1],x[0],x[1],e.length()),x):n
      }
      function getIntersection(e,i){
        var s=e.intersections(i);return s.length&&floatEqual(s[0][0],1)&&s.shift(),s.length?s[0]:null
      }
      function pruneSegmentIntersection(e,i){
        var s=e.slice(),r=i.slice(),a=getIntersection(e[e.length-1],i[0]);return a&&(s[e.length-1]=e[e.length-1].split(a[0])[0],r[0]=i[0].split(a[1])[1]),e.length>1&&i.length>1&&(a=getIntersection(e[0],i[i.length-1]))?[[e[0].split(a[0])[0]],[i[i.length-1].split(a[1])[1]]]:[s,r]
      }
      function pruneIntersections(e){
        for(var i,s=1;s<e.length;s+=1)i=pruneSegmentIntersection(e[s-1],e[s]),e[s-1]=i[0],e[s]=i[1];return e.length>1&&(i=pruneSegmentIntersection(e[e.length-1],e[0]),e[e.length-1]=i[0],e[0]=i[1]),e
      }
      function offsetSegmentSplit(e,i){
        var s,r,a,n,o=e.inflectionPoints();if(o.length===0)return[offsetSegment(e,i)];if(o.length===1||floatEqual(o[1],1))return s=(a=e.split(o[0]))[0],r=a[1],[offsetSegment(s,i),offsetSegment(r,i)];s=(a=e.split(o[0]))[0];var l=(o[1]-o[0])/(1-o[0]);return n=(a=a[1].split(l))[0],r=a[1],[offsetSegment(s,i),offsetSegment(n,i),offsetSegment(r,i)]
      }
      function OffsetPathModifier(){
        
      }
      function getFontProperties(e){
        for(var i=e.fStyle?e.fStyle.split(" "):[],s="normal",r="normal",a=i.length,n=0;n<a;n+=1)switch(i[n].toLowerCase()){
          case"italic":r="italic";break;case"bold":s="700";break;case"black":s="900";break;case"medium":s="500";break;case"regular":case"normal":s="400";break;case"light":case"thin":s="200"
        }
        return{
          style:r,weight:e.fWeight||s
        }
      }
      extendPrototype([ShapeModifier],RepeaterModifier),RepeaterModifier.prototype.initModifierProperties=function(e,i){
        this.getValue=this.processKeys,this.c=PropertyFactory.getProp(e,i.c,0,null,this),this.o=PropertyFactory.getProp(e,i.o,0,null,this),this.tr=TransformPropertyFactory.getTransformProperty(e,i.tr,this),this.so=PropertyFactory.getProp(e,i.tr.so,0,.01,this),this.eo=PropertyFactory.getProp(e,i.tr.eo,0,.01,this),this.data=i,this.dynamicProperties.length||this.getValue(!0),this._isAnimated=!!this.dynamicProperties.length,this.pMatrix=new Matrix,this.rMatrix=new Matrix,this.sMatrix=new Matrix,this.tMatrix=new Matrix,this.matrix=new Matrix
      },RepeaterModifier.prototype.applyTransforms=function(e,i,s,r,a,n){
        var o=n?-1:1,l=r.s.v[0]+(1-r.s.v[0])*(1-a),c=r.s.v[1]+(1-r.s.v[1])*(1-a);e.translate(r.p.v[0]*o*a,r.p.v[1]*o*a,r.p.v[2]),i.translate(-r.a.v[0],-r.a.v[1],r.a.v[2]),i.rotate(-r.r.v*o*a),i.translate(r.a.v[0],r.a.v[1],r.a.v[2]),s.translate(-r.a.v[0],-r.a.v[1],r.a.v[2]),s.scale(n?1/l:l,n?1/c:c),s.translate(r.a.v[0],r.a.v[1],r.a.v[2])
      },RepeaterModifier.prototype.init=function(e,i,s,r){
        for(this.elem=e,this.arr=i,this.pos=s,this.elemsData=r,this._currentCopies=0,this._elements=[],this._groups=[],this.frameId=-1,this.initDynamicPropertyContainer(e),this.initModifierProperties(e,i[s]);s>0;)s-=1,this._elements.unshift(i[s]);this.dynamicProperties.length?this.k=!0:this.getValue(!0)
      },RepeaterModifier.prototype.resetElements=function(e){
        var i,s=e.length;for(i=0;i<s;i+=1)e[i]._processed=!1,e[i].ty==="gr"&&this.resetElements(e[i].it)
      },RepeaterModifier.prototype.cloneElements=function(e){
        var i=JSON.parse(JSON.stringify(e));return this.resetElements(i),i
      },RepeaterModifier.prototype.changeGroupRender=function(e,i){
        var s,r=e.length;for(s=0;s<r;s+=1)e[s]._render=i,e[s].ty==="gr"&&this.changeGroupRender(e[s].it,i)
      },RepeaterModifier.prototype.processShapes=function(e){
        var i,s,r,a,n,o=!1;if(this._mdf||e){
          var l,c=Math.ceil(this.c.v);if(this._groups.length<c){
            for(;this._groups.length<c;){
              var p={
                it:this.cloneElements(this._elements),ty:"gr"
              };p.it.push({
                a:{
                  a:0,ix:1,k:[0,0]
                },nm:"Transform",o:{
                  a:0,ix:7,k:100
                },p:{
                  a:0,ix:2,k:[0,0]
                },r:{
                  a:1,ix:6,k:[{
                    s:0,e:0,t:0
                  },{
                    s:0,e:0,t:1
                  }]
                },s:{
                  a:0,ix:3,k:[100,100]
                },sa:{
                  a:0,ix:5,k:0
                },sk:{
                  a:0,ix:4,k:0
                },ty:"tr"
              }),this.arr.splice(0,0,p),this._groups.splice(0,0,p),this._currentCopies+=1
            }
            this.elem.reloadShapes(),o=!0
          }
          for(n=0,r=0;r<=this._groups.length-1;r+=1){
            if(l=n<c,this._groups[r]._render=l,this.changeGroupRender(this._groups[r].it,l),!l){
              var d=this.elemsData[r].it,u=d[d.length-1];u.transform.op.v!==0?(u.transform.op._mdf=!0,u.transform.op.v=0):u.transform.op._mdf=!1
            }
            n+=1
          }
          this._currentCopies=c;var x=this.o.v,g=x%1,f=x>0?Math.floor(x):Math.ceil(x),y=this.pMatrix.props,m=this.rMatrix.props,b=this.sMatrix.props;this.pMatrix.reset(),this.rMatrix.reset(),this.sMatrix.reset(),this.tMatrix.reset(),this.matrix.reset();var E,_,k=0;if(x>0){
            for(;k<f;)this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!1),k+=1;g&&(this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,g,!1),k+=g)
          }
          else if(x<0){
            for(;k>f;)this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!0),k-=1;g&&(this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,-g,!0),k-=g)
          }
          for(r=this.data.m===1?0:this._currentCopies-1,a=this.data.m===1?1:-1,n=this._currentCopies;n;){
            if(_=(s=(i=this.elemsData[r].it)[i.length-1].transform.mProps.v.props).length,i[i.length-1].transform.mProps._mdf=!0,i[i.length-1].transform.op._mdf=!0,i[i.length-1].transform.op.v=this._currentCopies===1?this.so.v:this.so.v+(this.eo.v-this.so.v)*(r/(this._currentCopies-1)),k!==0){
              for((r!==0&&a===1||r!==this._currentCopies-1&&a===-1)&&this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!1),this.matrix.transform(m[0],m[1],m[2],m[3],m[4],m[5],m[6],m[7],m[8],m[9],m[10],m[11],m[12],m[13],m[14],m[15]),this.matrix.transform(b[0],b[1],b[2],b[3],b[4],b[5],b[6],b[7],b[8],b[9],b[10],b[11],b[12],b[13],b[14],b[15]),this.matrix.transform(y[0],y[1],y[2],y[3],y[4],y[5],y[6],y[7],y[8],y[9],y[10],y[11],y[12],y[13],y[14],y[15]),E=0;E<_;E+=1)s[E]=this.matrix.props[E];this.matrix.reset()
            }
            else for(this.matrix.reset(),E=0;E<_;E+=1)s[E]=this.matrix.props[E];k+=1,n-=1,r+=a
          }
        }
        else for(n=this._currentCopies,r=0,a=1;n;)s=(i=this.elemsData[r].it)[i.length-1].transform.mProps.v.props,i[i.length-1].transform.mProps._mdf=!1,i[i.length-1].transform.op._mdf=!1,n-=1,r+=a;return o
      },RepeaterModifier.prototype.addShape=function(){
        
      },extendPrototype([ShapeModifier],RoundCornersModifier),RoundCornersModifier.prototype.initModifierProperties=function(e,i){
        this.getValue=this.processKeys,this.rd=PropertyFactory.getProp(e,i.r,0,null,this),this._isAnimated=!!this.rd.effectsSequence.length
      },RoundCornersModifier.prototype.processPath=function(e,i){
        var s,r=shapePool.newElement();r.c=e.c;var a,n,o,l,c,p,d,u,x,g,f,y,m=e._length,b=0;for(s=0;s<m;s+=1)a=e.v[s],o=e.o[s],n=e.i[s],a[0]===o[0]&&a[1]===o[1]&&a[0]===n[0]&&a[1]===n[1]?s!==0&&s!==m-1||e.c?(l=s===0?e.v[m-1]:e.v[s-1],p=(c=Math.sqrt(Math.pow(a[0]-l[0],2)+Math.pow(a[1]-l[1],2)))?Math.min(c/2,i)/c:0,d=f=a[0]+(l[0]-a[0])*p,u=y=a[1]-(a[1]-l[1])*p,x=d-(d-a[0])*roundCorner,g=u-(u-a[1])*roundCorner,r.setTripleAt(d,u,x,g,f,y,b),b+=1,l=s===m-1?e.v[0]:e.v[s+1],p=(c=Math.sqrt(Math.pow(a[0]-l[0],2)+Math.pow(a[1]-l[1],2)))?Math.min(c/2,i)/c:0,d=x=a[0]+(l[0]-a[0])*p,u=g=a[1]+(l[1]-a[1])*p,f=d-(d-a[0])*roundCorner,y=u-(u-a[1])*roundCorner,r.setTripleAt(d,u,x,g,f,y,b),b+=1):(r.setTripleAt(a[0],a[1],o[0],o[1],n[0],n[1],b),b+=1):(r.setTripleAt(e.v[s][0],e.v[s][1],e.o[s][0],e.o[s][1],e.i[s][0],e.i[s][1],b),b+=1);return r
      },RoundCornersModifier.prototype.processShapes=function(e){
        var i,s,r,a,n,o,l=this.shapes.length,c=this.rd.v;if(c!==0)for(s=0;s<l;s+=1){
          if(o=(n=this.shapes[s]).localShapeCollection,n.shape._mdf||this._mdf||e)for(o.releaseShapes(),n.shape._mdf=!0,i=n.shape.paths.shapes,a=n.shape.paths._length,r=0;r<a;r+=1)o.addShape(this.processPath(i[r],c));n.shape.paths=n.localShapeCollection
        }
        this.dynamicProperties.length||(this._mdf=!1)
      },PolynomialBezier.prototype.point=function(e){
        return[((this.a[0]*e+this.b[0])*e+this.c[0])*e+this.d[0],((this.a[1]*e+this.b[1])*e+this.c[1])*e+this.d[1]]
      },PolynomialBezier.prototype.derivative=function(e){
        return[(3*e*this.a[0]+2*this.b[0])*e+this.c[0],(3*e*this.a[1]+2*this.b[1])*e+this.c[1]]
      },PolynomialBezier.prototype.tangentAngle=function(e){
        var i=this.derivative(e);return Math.atan2(i[1],i[0])
      },PolynomialBezier.prototype.normalAngle=function(e){
        var i=this.derivative(e);return Math.atan2(i[0],i[1])
      },PolynomialBezier.prototype.inflectionPoints=function(){
        var e=this.a[1]*this.b[0]-this.a[0]*this.b[1];if(floatZero(e))return[];var i=-.5*(this.a[1]*this.c[0]-this.a[0]*this.c[1])/e,s=i*i-1/3*(this.b[1]*this.c[0]-this.b[0]*this.c[1])/e;if(s<0)return[];var r=Math.sqrt(s);return floatZero(r)?r>0&&r<1?[i]:[]:[i-r,i+r].filter(function(a){
          return a>0&&a<1
        })
      },PolynomialBezier.prototype.split=function(e){
        if(e<=0)return[singlePoint(this.points[0]),this];if(e>=1)return[this,singlePoint(this.points[this.points.length-1])];var i=lerpPoint(this.points[0],this.points[1],e),s=lerpPoint(this.points[1],this.points[2],e),r=lerpPoint(this.points[2],this.points[3],e),a=lerpPoint(i,s,e),n=lerpPoint(s,r,e),o=lerpPoint(a,n,e);return[new PolynomialBezier(this.points[0],i,a,o,!0),new PolynomialBezier(o,n,r,this.points[3],!0)]
      },PolynomialBezier.prototype.bounds=function(){
        return{
          x:extrema(this,0),y:extrema(this,1)
        }
      },PolynomialBezier.prototype.boundingBox=function(){
        var e=this.bounds();return{
          left:e.x.min,right:e.x.max,top:e.y.min,bottom:e.y.max,width:e.x.max-e.x.min,height:e.y.max-e.y.min,cx:(e.x.max+e.x.min)/2,cy:(e.y.max+e.y.min)/2
        }
      },PolynomialBezier.prototype.intersections=function(e,i,s){
        i===void 0&&(i=2),s===void 0&&(s=7);var r=[];return intersectsImpl(intersectData(this,0,1),intersectData(e,0,1),0,i,r,s),r
      },PolynomialBezier.shapeSegment=function(e,i){
        var s=(i+1)%e.length();return new PolynomialBezier(e.v[i],e.o[i],e.i[s],e.v[s],!0)
      },PolynomialBezier.shapeSegmentInverted=function(e,i){
        var s=(i+1)%e.length();return new PolynomialBezier(e.v[s],e.i[s],e.o[i],e.v[i],!0)
      },extendPrototype([ShapeModifier],ZigZagModifier),ZigZagModifier.prototype.initModifierProperties=function(e,i){
        this.getValue=this.processKeys,this.amplitude=PropertyFactory.getProp(e,i.s,0,null,this),this.frequency=PropertyFactory.getProp(e,i.r,0,null,this),this.pointsType=PropertyFactory.getProp(e,i.pt,0,null,this),this._isAnimated=this.amplitude.effectsSequence.length!==0||this.frequency.effectsSequence.length!==0||this.pointsType.effectsSequence.length!==0
      },ZigZagModifier.prototype.processPath=function(e,i,s,r){
        var a=e._length,n=shapePool.newElement();if(n.c=e.c,e.c||(a-=1),a===0)return n;var o=-1,l=PolynomialBezier.shapeSegment(e,0);zigZagCorner(n,e,0,i,s,r,o);for(var c=0;c<a;c+=1)o=zigZagSegment(n,l,i,s,r,-o),l=c!==a-1||e.c?PolynomialBezier.shapeSegment(e,(c+1)%a):null,zigZagCorner(n,e,c+1,i,s,r,o);return n
      },ZigZagModifier.prototype.processShapes=function(e){
        var i,s,r,a,n,o,l=this.shapes.length,c=this.amplitude.v,p=Math.max(0,Math.round(this.frequency.v)),d=this.pointsType.v;if(c!==0)for(s=0;s<l;s+=1){
          if(o=(n=this.shapes[s]).localShapeCollection,n.shape._mdf||this._mdf||e)for(o.releaseShapes(),n.shape._mdf=!0,i=n.shape.paths.shapes,a=n.shape.paths._length,r=0;r<a;r+=1)o.addShape(this.processPath(i[r],c,p,d));n.shape.paths=n.localShapeCollection
        }
        this.dynamicProperties.length||(this._mdf=!1)
      },extendPrototype([ShapeModifier],OffsetPathModifier),OffsetPathModifier.prototype.initModifierProperties=function(e,i){
        this.getValue=this.processKeys,this.amount=PropertyFactory.getProp(e,i.a,0,null,this),this.miterLimit=PropertyFactory.getProp(e,i.ml,0,null,this),this.lineJoin=i.lj,this._isAnimated=this.amount.effectsSequence.length!==0
      },OffsetPathModifier.prototype.processPath=function(e,i,s,r){
        var a=shapePool.newElement();a.c=e.c;var n,o,l,c=e.length();e.c||(c-=1);var p=[];for(n=0;n<c;n+=1)l=PolynomialBezier.shapeSegment(e,n),p.push(offsetSegmentSplit(l,i));if(!e.c)for(n=c-1;n>=0;n-=1)l=PolynomialBezier.shapeSegmentInverted(e,n),p.push(offsetSegmentSplit(l,i));p=pruneIntersections(p);var d=null,u=null;for(n=0;n<p.length;n+=1){
          var x=p[n];for(u&&(d=joinLines(a,u,x[0],s,r)),u=x[x.length-1],o=0;o<x.length;o+=1)l=x[o],d&&pointEqual(l.points[0],d)?a.setXYAt(l.points[1][0],l.points[1][1],"o",a.length()-1):a.setTripleAt(l.points[0][0],l.points[0][1],l.points[1][0],l.points[1][1],l.points[0][0],l.points[0][1],a.length()),a.setTripleAt(l.points[3][0],l.points[3][1],l.points[3][0],l.points[3][1],l.points[2][0],l.points[2][1],a.length()),d=l.points[3]
        }
        return p.length&&joinLines(a,u,p[0][0],s,r),a
      },OffsetPathModifier.prototype.processShapes=function(e){
        var i,s,r,a,n,o,l=this.shapes.length,c=this.amount.v,p=this.miterLimit.v,d=this.lineJoin;if(c!==0)for(s=0;s<l;s+=1){
          if(o=(n=this.shapes[s]).localShapeCollection,n.shape._mdf||this._mdf||e)for(o.releaseShapes(),n.shape._mdf=!0,i=n.shape.paths.shapes,a=n.shape.paths._length,r=0;r<a;r+=1)o.addShape(this.processPath(i[r],c,d,p));n.shape.paths=n.localShapeCollection
        }
        this.dynamicProperties.length||(this._mdf=!1)
      };var FontManager=(function(){
        var e={
          w:0,size:0,shapes:[],data:{
            shapes:[]
          }
        },i=[];i=i.concat([2304,2305,2306,2307,2362,2363,2364,2364,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2387,2388,2389,2390,2391,2402,2403]);var s=127988,r=["d83cdffb","d83cdffc","d83cdffd","d83cdffe","d83cdfff"];function a(d,u){
          var x=createTag("span");x.setAttribute("aria-hidden",!0),x.style.fontFamily=u;var g=createTag("span");g.innerText="giItT1WQy@!-/#",x.style.position="absolute",x.style.left="-10000px",x.style.top="-10000px",x.style.fontSize="300px",x.style.fontVariant="normal",x.style.fontStyle="normal",x.style.fontWeight="normal",x.style.letterSpacing="0",x.appendChild(g),document.body.appendChild(x);var f=g.offsetWidth;return g.style.fontFamily=(function(y){
            var m,b=y.split(","),E=b.length,_=[];for(m=0;m<E;m+=1)b[m]!=="sans-serif"&&b[m]!=="monospace"&&_.push(b[m]);return _.join(",")
          })(d)+", "+u,{
            node:g,w:f,parent:x
          }
        }
        function n(d,u){
          var x,g=document.body&&u?"svg":"canvas",f=getFontProperties(d);if(g==="svg"){
            var y=createNS("text");y.style.fontSize="100px",y.setAttribute("font-family",d.fFamily),y.setAttribute("font-style",f.style),y.setAttribute("font-weight",f.weight),y.textContent="1",d.fClass?(y.style.fontFamily="inherit",y.setAttribute("class",d.fClass)):y.style.fontFamily=d.fFamily,u.appendChild(y),x=y
          }
          else{
            var m=new OffscreenCanvas(500,500).getContext("2d");m.font=f.style+" "+f.weight+" 100px "+d.fFamily,x=m
          }
          return{
            measureText:function(b){
              return g==="svg"?(x.textContent=b,x.getComputedTextLength()):x.measureText(b).width
            }
          }
        }
        function o(d){
          var u=0,x=d.charCodeAt(0);if(x>=55296&&x<=56319){
            var g=d.charCodeAt(1);g>=56320&&g<=57343&&(u=1024*(x-55296)+g-56320+65536)
          }
          return u
        }
        function l(d){
          var u=o(d);return u>=127462&&u<=127487
        }
        var c=function(){
          this.fonts=[],this.chars=null,this.typekitLoaded=0,this.isLoaded=!1,this._warned=!1,this.initTime=Date.now(),this.setIsLoadedBinded=this.setIsLoaded.bind(this),this.checkLoadedFontsBinded=this.checkLoadedFonts.bind(this)
        };c.isModifier=function(d,u){
          var x=d.toString(16)+u.toString(16);return r.indexOf(x)!==-1
        },c.isZeroWidthJoiner=function(d){
          return d===8205
        },c.isFlagEmoji=function(d){
          return l(d.substr(0,2))&&l(d.substr(2,2))
        },c.isRegionalCode=l,c.isCombinedCharacter=function(d){
          return i.indexOf(d)!==-1
        },c.isRegionalFlag=function(d,u){
          var x=o(d.substr(u,2));if(x!==s)return!1;var g=0;for(u+=2;g<5;){
            if((x=o(d.substr(u,2)))<917601||x>917626)return!1;g+=1,u+=2
          }
          return o(d.substr(u,2))===917631
        },c.isVariationSelector=function(d){
          return d===65039
        },c.BLACK_FLAG_CODE_POINT=s;var p={
          addChars:function(d){
            if(d){
              var u;this.chars||(this.chars=[]);var x,g,f=d.length,y=this.chars.length;for(u=0;u<f;u+=1){
                for(x=0,g=!1;x<y;)this.chars[x].style===d[u].style&&this.chars[x].fFamily===d[u].fFamily&&this.chars[x].ch===d[u].ch&&(g=!0),x+=1;g||(this.chars.push(d[u]),y+=1)
              }
            }
          },addFonts:function(d,u){
            if(d){
              if(this.chars)return this.isLoaded=!0,void(this.fonts=d.list);if(!document.body)return this.isLoaded=!0,d.list.forEach(function(M){
                M.helper=n(M),M.cache={
                  
                }
              }),void(this.fonts=d.list);var x,g=d.list,f=g.length,y=f;for(x=0;x<f;x+=1){
                var m,b,E=!0;if(g[x].loaded=!1,g[x].monoCase=a(g[x].fFamily,"monospace"),g[x].sansCase=a(g[x].fFamily,"sans-serif"),g[x].fPath){
                  if(g[x].fOrigin==="p"||g[x].origin===3){
                    if((m=document.querySelectorAll('style[f-forigin="p"][f-family="'+g[x].fFamily+'"], style[f-origin="3"][f-family="'+g[x].fFamily+'"]')).length>0&&(E=!1),E){
                      var _=createTag("style");_.setAttribute("f-forigin",g[x].fOrigin),_.setAttribute("f-origin",g[x].origin),_.setAttribute("f-family",g[x].fFamily),_.type="text/css",_.innerText="@font-face {font-family: "+g[x].fFamily+"; font-style: normal; src: url('"+g[x].fPath+"');}",u.appendChild(_)
                    }
                  }
                  else if(g[x].fOrigin==="g"||g[x].origin===1){
                    for(m=document.querySelectorAll('link[f-forigin="g"], link[f-origin="1"]'),b=0;b<m.length;b+=1)m[b].href.indexOf(g[x].fPath)!==-1&&(E=!1);if(E){
                      var k=createTag("link");k.setAttribute("f-forigin",g[x].fOrigin),k.setAttribute("f-origin",g[x].origin),k.type="text/css",k.rel="stylesheet",k.href=g[x].fPath,document.body.appendChild(k)
                    }
                  }
                  else if(g[x].fOrigin==="t"||g[x].origin===2){
                    for(m=document.querySelectorAll('script[f-forigin="t"], script[f-origin="2"]'),b=0;b<m.length;b+=1)g[x].fPath===m[b].src&&(E=!1);if(E){
                      var P=createTag("link");P.setAttribute("f-forigin",g[x].fOrigin),P.setAttribute("f-origin",g[x].origin),P.setAttribute("rel","stylesheet"),P.setAttribute("href",g[x].fPath),u.appendChild(P)
                    }
                  }
                }
                else g[x].loaded=!0,y-=1;g[x].helper=n(g[x],u),g[x].cache={
                  
                },this.fonts.push(g[x])
              }
              y===0?this.isLoaded=!0:setTimeout(this.checkLoadedFonts.bind(this),100)
            }
            else this.isLoaded=!0
          },getCharData:function(d,u,x){
            for(var g=0,f=this.chars.length;g<f;){
              if(this.chars[g].ch===d&&this.chars[g].style===u&&this.chars[g].fFamily===x)return this.chars[g];g+=1
            }
            return(typeof d=="string"&&d.charCodeAt(0)!==13||!d)&&console&&console.warn&&!this._warned&&(this._warned=!0),e
          },getFontByName:function(d){
            for(var u=0,x=this.fonts.length;u<x;){
              if(this.fonts[u].fName===d)return this.fonts[u];u+=1
            }
            return this.fonts[0]
          },measureText:function(d,u,x){
            var g=this.getFontByName(u),f=d;if(!g.cache[f]){
              var y=g.helper;if(d===" "){
                var m=y.measureText("|"+d+"|"),b=y.measureText("||");g.cache[f]=(m-b)/100
              }
              else g.cache[f]=y.measureText(d)/100
            }
            return g.cache[f]*x
          },checkLoadedFonts:function(){
            var d,u,x,g=this.fonts.length,f=g;for(d=0;d<g;d+=1)this.fonts[d].loaded?f-=1:this.fonts[d].fOrigin==="n"||this.fonts[d].origin===0?this.fonts[d].loaded=!0:(u=this.fonts[d].monoCase.node,x=this.fonts[d].monoCase.w,u.offsetWidth!==x?(f-=1,this.fonts[d].loaded=!0):(u=this.fonts[d].sansCase.node,x=this.fonts[d].sansCase.w,u.offsetWidth!==x&&(f-=1,this.fonts[d].loaded=!0)),this.fonts[d].loaded&&(this.fonts[d].sansCase.parent.parentNode.removeChild(this.fonts[d].sansCase.parent),this.fonts[d].monoCase.parent.parentNode.removeChild(this.fonts[d].monoCase.parent)));f!==0&&Date.now()-this.initTime<5e3?setTimeout(this.checkLoadedFontsBinded,20):setTimeout(this.setIsLoadedBinded,10)
          },setIsLoaded:function(){
            this.isLoaded=!0
          }
        };return c.prototype=p,c
      })();function SlotManager(e){
        this.animationData=e
      }
      function slotFactory(e){
        return new SlotManager(e)
      }
      function RenderableElement(){
        
      }
      SlotManager.prototype.getProp=function(e){
        return this.animationData.slots&&this.animationData.slots[e.sid]?Object.assign(e,this.animationData.slots[e.sid].p):e
      },RenderableElement.prototype={
        initRenderable:function(){
          this.isInRange=!1,this.hidden=!1,this.isTransparent=!1,this.renderableComponents=[]
        },addRenderableComponent:function(e){
          this.renderableComponents.indexOf(e)===-1&&this.renderableComponents.push(e)
        },removeRenderableComponent:function(e){
          this.renderableComponents.indexOf(e)!==-1&&this.renderableComponents.splice(this.renderableComponents.indexOf(e),1)
        },prepareRenderableFrame:function(e){
          this.checkLayerLimits(e)
        },checkTransparency:function(){
          this.finalTransform.mProp.o.v<=0?!this.isTransparent&&this.globalData.renderConfig.hideOnTransparent&&(this.isTransparent=!0,this.hide()):this.isTransparent&&(this.isTransparent=!1,this.show())
        },checkLayerLimits:function(e){
          this.data.ip-this.data.st<=e&&this.data.op-this.data.st>e?this.isInRange!==!0&&(this.globalData._mdf=!0,this._mdf=!0,this.isInRange=!0,this.show()):this.isInRange!==!1&&(this.globalData._mdf=!0,this.isInRange=!1,this.hide())
        },renderRenderable:function(){
          var e,i=this.renderableComponents.length;for(e=0;e<i;e+=1)this.renderableComponents[e].renderFrame(this._isFirstFrame)
        },sourceRectAtTime:function(){
          return{
            top:0,left:0,width:100,height:100
          }
        },getLayerSize:function(){
          return this.data.ty===5?{
            w:this.data.textData.width,h:this.data.textData.height
          }
          :{
            w:this.data.width,h:this.data.height
          }
        }
      };var getBlendMode=(blendModeEnums={
        0:"source-over",1:"multiply",2:"screen",3:"overlay",4:"darken",5:"lighten",6:"color-dodge",7:"color-burn",8:"hard-light",9:"soft-light",10:"difference",11:"exclusion",12:"hue",13:"saturation",14:"color",15:"luminosity"
      },function(e){
        return blendModeEnums[e]||""
      }),blendModeEnums;function SliderEffect(e,i,s){
        this.p=PropertyFactory.getProp(i,e.v,0,0,s)
      }
      function AngleEffect(e,i,s){
        this.p=PropertyFactory.getProp(i,e.v,0,0,s)
      }
      function ColorEffect(e,i,s){
        this.p=PropertyFactory.getProp(i,e.v,1,0,s)
      }
      function PointEffect(e,i,s){
        this.p=PropertyFactory.getProp(i,e.v,1,0,s)
      }
      function LayerIndexEffect(e,i,s){
        this.p=PropertyFactory.getProp(i,e.v,0,0,s)
      }
      function MaskIndexEffect(e,i,s){
        this.p=PropertyFactory.getProp(i,e.v,0,0,s)
      }
      function CheckboxEffect(e,i,s){
        this.p=PropertyFactory.getProp(i,e.v,0,0,s)
      }
      function NoValueEffect(){
        this.p={
          
        }
      }
      function EffectsManager(e,i){
        var s,r=e.ef||[];this.effectElements=[];var a,n=r.length;for(s=0;s<n;s+=1)a=new GroupEffect(r[s],i),this.effectElements.push(a)
      }
      function GroupEffect(e,i){
        this.init(e,i)
      }
      function BaseElement(){
        
      }
      function FrameElement(){
        
      }
      function FootageElement(e,i,s){
        this.initFrame(),this.initRenderable(),this.assetData=i.getAssetData(e.refId),this.footageData=i.imageLoader.getAsset(this.assetData),this.initBaseData(e,i,s)
      }
      function AudioElement(e,i,s){
        this.initFrame(),this.initRenderable(),this.assetData=i.getAssetData(e.refId),this.initBaseData(e,i,s),this._isPlaying=!1,this._canPlay=!1;var r=this.globalData.getAssetsPath(this.assetData);this.audio=this.globalData.audioController.createAudio(r),this._currentTime=0,this.globalData.audioController.addAudio(this),this._volumeMultiplier=1,this._volume=1,this._previousVolume=null,this.tm=e.tm?PropertyFactory.getProp(this,e.tm,0,i.frameRate,this):{
          _placeholder:!0
        },this.lv=PropertyFactory.getProp(this,e.au&&e.au.lv?e.au.lv:{
          k:[100]
        },1,.01,this)
      }
      function BaseRenderer(){
        
      }
      extendPrototype([DynamicPropertyContainer],GroupEffect),GroupEffect.prototype.getValue=GroupEffect.prototype.iterateDynamicProperties,GroupEffect.prototype.init=function(e,i){
        var s;this.data=e,this.effectElements=[],this.initDynamicPropertyContainer(i);var r,a=this.data.ef.length,n=this.data.ef;for(s=0;s<a;s+=1){
          switch(r=null,n[s].ty){
            case 0:r=new SliderEffect(n[s],i,this);break;case 1:r=new AngleEffect(n[s],i,this);break;case 2:r=new ColorEffect(n[s],i,this);break;case 3:r=new PointEffect(n[s],i,this);break;case 4:case 7:r=new CheckboxEffect(n[s],i,this);break;case 10:r=new LayerIndexEffect(n[s],i,this);break;case 11:r=new MaskIndexEffect(n[s],i,this);break;case 5:r=new EffectsManager(n[s],i);break;default:r=new NoValueEffect(n[s])
          }
          r&&this.effectElements.push(r)
        }
      },BaseElement.prototype={
        checkMasks:function(){
          if(!this.data.hasMask)return!1;for(var e=0,i=this.data.masksProperties.length;e<i;){
            if(this.data.masksProperties[e].mode!=="n"&&this.data.masksProperties[e].cl!==!1)return!0;e+=1
          }
          return!1
        },initExpressions:function(){
          var e=getExpressionInterfaces();if(e){
            var i=e("layer"),s=e("effects"),r=e("shape"),a=e("text"),n=e("comp");this.layerInterface=i(this),this.data.hasMask&&this.maskManager&&this.layerInterface.registerMaskInterface(this.maskManager);var o=s.createEffectsInterface(this,this.layerInterface);this.layerInterface.registerEffectsInterface(o),this.data.ty===0||this.data.xt?this.compInterface=n(this):this.data.ty===4?(this.layerInterface.shapeInterface=r(this.shapesData,this.itemsData,this.layerInterface),this.layerInterface.content=this.layerInterface.shapeInterface):this.data.ty===5&&(this.layerInterface.textInterface=a(this),this.layerInterface.text=this.layerInterface.textInterface)
          }
        },setBlendMode:function(){
          var e=getBlendMode(this.data.bm);(this.baseElement||this.layerElement).style["mix-blend-mode"]=e
        },initBaseData:function(e,i,s){
          this.globalData=i,this.comp=s,this.data=e,this.layerId=createElementID(),this.data.sr||(this.data.sr=1),this.effectsManager=new EffectsManager(this.data,this,this.dynamicProperties)
        },getType:function(){
          return this.type
        },sourceRectAtTime:function(){
          
        }
      },FrameElement.prototype={
        initFrame:function(){
          this._isFirstFrame=!1,this.dynamicProperties=[],this._mdf=!1
        },prepareProperties:function(e,i){
          var s,r=this.dynamicProperties.length;for(s=0;s<r;s+=1)(i||this._isParent&&this.dynamicProperties[s].propType==="transform")&&(this.dynamicProperties[s].getValue(),this.dynamicProperties[s]._mdf&&(this.globalData._mdf=!0,this._mdf=!0))
        },addDynamicProperty:function(e){
          this.dynamicProperties.indexOf(e)===-1&&this.dynamicProperties.push(e)
        }
      },FootageElement.prototype.prepareFrame=function(){
        
      },extendPrototype([RenderableElement,BaseElement,FrameElement],FootageElement),FootageElement.prototype.getBaseElement=function(){
        return null
      },FootageElement.prototype.renderFrame=function(){
        
      },FootageElement.prototype.destroy=function(){
        
      },FootageElement.prototype.initExpressions=function(){
        var e=getExpressionInterfaces();if(e){
          var i=e("footage");this.layerInterface=i(this)
        }
      },FootageElement.prototype.getFootageData=function(){
        return this.footageData
      },AudioElement.prototype.prepareFrame=function(e){
        if(this.prepareRenderableFrame(e,!0),this.prepareProperties(e,!0),this.tm._placeholder)this._currentTime=e/this.data.sr;else{
          var i=this.tm.v;this._currentTime=i
        }
        this._volume=this.lv.v[0];var s=this._volume*this._volumeMultiplier;this._previousVolume!==s&&(this._previousVolume=s,this.audio.volume(s))
      },extendPrototype([RenderableElement,BaseElement,FrameElement],AudioElement),AudioElement.prototype.renderFrame=function(){
        this.isInRange&&this._canPlay&&(this._isPlaying?(!this.audio.playing()||Math.abs(this._currentTime/this.globalData.frameRate-this.audio.seek())>.1)&&this.audio.seek(this._currentTime/this.globalData.frameRate):(this.audio.play(),this.audio.seek(this._currentTime/this.globalData.frameRate),this._isPlaying=!0))
      },AudioElement.prototype.show=function(){
        
      },AudioElement.prototype.hide=function(){
        this.audio.pause(),this._isPlaying=!1
      },AudioElement.prototype.pause=function(){
        this.audio.pause(),this._isPlaying=!1,this._canPlay=!1
      },AudioElement.prototype.resume=function(){
        this._canPlay=!0
      },AudioElement.prototype.setRate=function(e){
        this.audio.rate(e)
      },AudioElement.prototype.volume=function(e){
        this._volumeMultiplier=e,this._previousVolume=e*this._volume,this.audio.volume(this._previousVolume)
      },AudioElement.prototype.getBaseElement=function(){
        return null
      },AudioElement.prototype.destroy=function(){
        
      },AudioElement.prototype.sourceRectAtTime=function(){
        
      },AudioElement.prototype.initExpressions=function(){
        
      },BaseRenderer.prototype.checkLayers=function(e){
        var i,s,r=this.layers.length;for(this.completeLayers=!0,i=r-1;i>=0;i-=1)this.elements[i]||(s=this.layers[i]).ip-s.st<=e-this.layers[i].st&&s.op-s.st>e-this.layers[i].st&&this.buildItem(i),this.completeLayers=!!this.elements[i]&&this.completeLayers;this.checkPendingElements()
      },BaseRenderer.prototype.createItem=function(e){
        switch(e.ty){
          case 2:return this.createImage(e);case 0:return this.createComp(e);case 1:return this.createSolid(e);case 3:default:return this.createNull(e);case 4:return this.createShape(e);case 5:return this.createText(e);case 6:return this.createAudio(e);case 13:return this.createCamera(e);case 15:return this.createFootage(e)
        }
      },BaseRenderer.prototype.createCamera=function(){
        throw new Error("You're using a 3d camera. Try the html renderer.")
      },BaseRenderer.prototype.createAudio=function(e){
        return new AudioElement(e,this.globalData,this)
      },BaseRenderer.prototype.createFootage=function(e){
        return new FootageElement(e,this.globalData,this)
      },BaseRenderer.prototype.buildAllItems=function(){
        var e,i=this.layers.length;for(e=0;e<i;e+=1)this.buildItem(e);this.checkPendingElements()
      },BaseRenderer.prototype.includeLayers=function(e){
        var i;this.completeLayers=!1;var s,r=e.length,a=this.layers.length;for(i=0;i<r;i+=1)for(s=0;s<a;){
          if(this.layers[s].id===e[i].id){
            this.layers[s]=e[i];break
          }
          s+=1
        }
      },BaseRenderer.prototype.setProjectInterface=function(e){
        this.globalData.projectInterface=e
      },BaseRenderer.prototype.initItems=function(){
        this.globalData.progressiveLoad||this.buildAllItems()
      },BaseRenderer.prototype.buildElementParenting=function(e,i,s){
        for(var r=this.elements,a=this.layers,n=0,o=a.length;n<o;)a[n].ind==i&&(r[n]&&r[n]!==!0?(s.push(r[n]),r[n].setAsParent(),a[n].parent!==void 0?this.buildElementParenting(e,a[n].parent,s):e.setHierarchy(s)):(this.buildItem(n),this.addPendingElement(e))),n+=1
      },BaseRenderer.prototype.addPendingElement=function(e){
        this.pendingElements.push(e)
      },BaseRenderer.prototype.searchExtraCompositions=function(e){
        var i,s=e.length;for(i=0;i<s;i+=1)if(e[i].xt){
          var r=this.createComp(e[i]);r.initExpressions(),this.globalData.projectInterface.registerComposition(r)
        }
      },BaseRenderer.prototype.getElementById=function(e){
        var i,s=this.elements.length;for(i=0;i<s;i+=1)if(this.elements[i].data.ind===e)return this.elements[i];return null
      },BaseRenderer.prototype.getElementByPath=function(e){
        var i,s=e.shift();if(typeof s=="number")i=this.elements[s];else{
          var r,a=this.elements.length;for(r=0;r<a;r+=1)if(this.elements[r].data.nm===s){
            i=this.elements[r];break
          }
        }
        return e.length===0?i:i.getElementByPath(e)
      },BaseRenderer.prototype.setupGlobalData=function(e,i){
        this.globalData.fontManager=new FontManager,this.globalData.slotManager=slotFactory(e),this.globalData.fontManager.addChars(e.chars),this.globalData.fontManager.addFonts(e.fonts,i),this.globalData.getAssetData=this.animationItem.getAssetData.bind(this.animationItem),this.globalData.getAssetsPath=this.animationItem.getAssetsPath.bind(this.animationItem),this.globalData.imageLoader=this.animationItem.imagePreloader,this.globalData.audioController=this.animationItem.audioController,this.globalData.frameId=0,this.globalData.frameRate=e.fr,this.globalData.nm=e.nm,this.globalData.compSize={
          w:e.w,h:e.h
        }
      };var effectTypes={
        TRANSFORM_EFFECT:"transformEFfect"
      };function TransformElement(){
        
      }
      function MaskElement(e,i,s){
        this.data=e,this.element=i,this.globalData=s,this.storedData=[],this.masksProperties=this.data.masksProperties||[],this.maskElement=null;var r,a,n=this.globalData.defs,o=this.masksProperties?this.masksProperties.length:0;this.viewData=createSizedArray(o),this.solidPath="";var l,c,p,d,u,x,g=this.masksProperties,f=0,y=[],m=createElementID(),b="clipPath",E="clip-path";for(r=0;r<o;r+=1)if((g[r].mode!=="a"&&g[r].mode!=="n"||g[r].inv||g[r].o.k!==100||g[r].o.x)&&(b="mask",E="mask"),g[r].mode!=="s"&&g[r].mode!=="i"||f!==0?p=null:((p=createNS("rect")).setAttribute("fill","#ffffff"),p.setAttribute("width",this.element.comp.data.w||0),p.setAttribute("height",this.element.comp.data.h||0),y.push(p)),a=createNS("path"),g[r].mode==="n")this.viewData[r]={
          op:PropertyFactory.getProp(this.element,g[r].o,0,.01,this.element),prop:ShapePropertyFactory.getShapeProp(this.element,g[r],3),elem:a,lastPath:""
        },n.appendChild(a);else{
          var _;if(f+=1,a.setAttribute("fill",g[r].mode==="s"?"#000000":"#ffffff"),a.setAttribute("clip-rule","nonzero"),g[r].x.k!==0?(b="mask",E="mask",x=PropertyFactory.getProp(this.element,g[r].x,0,null,this.element),_=createElementID(),(d=createNS("filter")).setAttribute("id",_),(u=createNS("feMorphology")).setAttribute("operator","erode"),u.setAttribute("in","SourceGraphic"),u.setAttribute("radius","0"),d.appendChild(u),n.appendChild(d),a.setAttribute("stroke",g[r].mode==="s"?"#000000":"#ffffff")):(u=null,x=null),this.storedData[r]={
            elem:a,x,expan:u,lastPath:"",lastOperator:"",filterId:_,lastRadius:0
          },g[r].mode==="i"){
            c=y.length;var k=createNS("g");for(l=0;l<c;l+=1)k.appendChild(y[l]);var P=createNS("mask");P.setAttribute("mask-type","alpha"),P.setAttribute("id",m+"_"+f),P.appendChild(a),n.appendChild(P),k.setAttribute("mask","url("+getLocationHref()+"#"+m+"_"+f+")"),y.length=0,y.push(k)
          }
          else y.push(a);g[r].inv&&!this.solidPath&&(this.solidPath=this.createLayerSolidPath()),this.viewData[r]={
            elem:a,lastPath:"",op:PropertyFactory.getProp(this.element,g[r].o,0,.01,this.element),prop:ShapePropertyFactory.getShapeProp(this.element,g[r],3),invRect:p
          },this.viewData[r].prop.k||this.drawPath(g[r],this.viewData[r].prop.v,this.viewData[r])
        }
        for(this.maskElement=createNS(b),o=y.length,r=0;r<o;r+=1)this.maskElement.appendChild(y[r]);f>0&&(this.maskElement.setAttribute("id",m),this.element.maskedElement.setAttribute(E,"url("+getLocationHref()+"#"+m+")"),n.appendChild(this.maskElement)),this.viewData.length&&this.element.addRenderableComponent(this)
      }
      TransformElement.prototype={
        initTransform:function(){
          var e=new Matrix;this.finalTransform={
            mProp:this.data.ks?TransformPropertyFactory.getTransformProperty(this,this.data.ks,this):{
              o:0
            },_matMdf:!1,_localMatMdf:!1,_opMdf:!1,mat:e,localMat:e,localOpacity:1
          },this.data.ao&&(this.finalTransform.mProp.autoOriented=!0),this.data.ty
        },renderTransform:function(){
          if(this.finalTransform._opMdf=this.finalTransform.mProp.o._mdf||this._isFirstFrame,this.finalTransform._matMdf=this.finalTransform.mProp._mdf||this._isFirstFrame,this.hierarchy){
            var e,i=this.finalTransform.mat,s=0,r=this.hierarchy.length;if(!this.finalTransform._matMdf)for(;s<r;){
              if(this.hierarchy[s].finalTransform.mProp._mdf){
                this.finalTransform._matMdf=!0;break
              }
              s+=1
            }
            if(this.finalTransform._matMdf)for(e=this.finalTransform.mProp.v.props,i.cloneFromProps(e),s=0;s<r;s+=1)i.multiply(this.hierarchy[s].finalTransform.mProp.v)
          }
          this.localTransforms&&!this.finalTransform._matMdf||(this.finalTransform._localMatMdf=this.finalTransform._matMdf),this.finalTransform._opMdf&&(this.finalTransform.localOpacity=this.finalTransform.mProp.o.v)
        },renderLocalTransform:function(){
          if(this.localTransforms){
            var e=0,i=this.localTransforms.length;if(this.finalTransform._localMatMdf=this.finalTransform._matMdf,!this.finalTransform._localMatMdf||!this.finalTransform._opMdf)for(;e<i;)this.localTransforms[e]._mdf&&(this.finalTransform._localMatMdf=!0),this.localTransforms[e]._opMdf&&!this.finalTransform._opMdf&&(this.finalTransform.localOpacity=this.finalTransform.mProp.o.v,this.finalTransform._opMdf=!0),e+=1;if(this.finalTransform._localMatMdf){
              var s=this.finalTransform.localMat;for(this.localTransforms[0].matrix.clone(s),e=1;e<i;e+=1){
                var r=this.localTransforms[e].matrix;s.multiply(r)
              }
              s.multiply(this.finalTransform.mat)
            }
            if(this.finalTransform._opMdf){
              var a=this.finalTransform.localOpacity;for(e=0;e<i;e+=1)a*=.01*this.localTransforms[e].opacity;this.finalTransform.localOpacity=a
            }
          }
        },searchEffectTransforms:function(){
          if(this.renderableEffectsManager){
            var e=this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT);if(e.length){
              this.localTransforms=[],this.finalTransform.localMat=new Matrix;var i=0,s=e.length;for(i=0;i<s;i+=1)this.localTransforms.push(e[i])
            }
          }
        },globalToLocal:function(e){
          var i=[];i.push(this.finalTransform);for(var s,r=!0,a=this.comp;r;)a.finalTransform?(a.data.hasMask&&i.splice(0,0,a.finalTransform),a=a.comp):r=!1;var n,o=i.length;for(s=0;s<o;s+=1)n=i[s].mat.applyToPointArray(0,0,0),e=[e[0]-n[0],e[1]-n[1],0];return e
        },mHelper:new Matrix
      },MaskElement.prototype.getMaskProperty=function(e){
        return this.viewData[e].prop
      },MaskElement.prototype.renderFrame=function(e){
        var i,s=this.element.finalTransform.mat,r=this.masksProperties.length;for(i=0;i<r;i+=1)if((this.viewData[i].prop._mdf||e)&&this.drawPath(this.masksProperties[i],this.viewData[i].prop.v,this.viewData[i]),(this.viewData[i].op._mdf||e)&&this.viewData[i].elem.setAttribute("fill-opacity",this.viewData[i].op.v),this.masksProperties[i].mode!=="n"&&(this.viewData[i].invRect&&(this.element.finalTransform.mProp._mdf||e)&&this.viewData[i].invRect.setAttribute("transform",s.getInverseMatrix().to2dCSS()),this.storedData[i].x&&(this.storedData[i].x._mdf||e))){
          var a=this.storedData[i].expan;this.storedData[i].x.v<0?(this.storedData[i].lastOperator!=="erode"&&(this.storedData[i].lastOperator="erode",this.storedData[i].elem.setAttribute("filter","url("+getLocationHref()+"#"+this.storedData[i].filterId+")")),a.setAttribute("radius",-this.storedData[i].x.v)):(this.storedData[i].lastOperator!=="dilate"&&(this.storedData[i].lastOperator="dilate",this.storedData[i].elem.setAttribute("filter",null)),this.storedData[i].elem.setAttribute("stroke-width",2*this.storedData[i].x.v))
        }
      },MaskElement.prototype.getMaskelement=function(){
        return this.maskElement
      },MaskElement.prototype.createLayerSolidPath=function(){
        var e="M0,0 ";return e+=" h"+this.globalData.compSize.w,e+=" v"+this.globalData.compSize.h,e+=" h-"+this.globalData.compSize.w,e+=" v-"+this.globalData.compSize.h+" "
      },MaskElement.prototype.drawPath=function(e,i,s){
        var r,a,n=" M"+i.v[0][0]+","+i.v[0][1];for(a=i._length,r=1;r<a;r+=1)n+=" C"+i.o[r-1][0]+","+i.o[r-1][1]+" "+i.i[r][0]+","+i.i[r][1]+" "+i.v[r][0]+","+i.v[r][1];if(i.c&&a>1&&(n+=" C"+i.o[r-1][0]+","+i.o[r-1][1]+" "+i.i[0][0]+","+i.i[0][1]+" "+i.v[0][0]+","+i.v[0][1]),s.lastPath!==n){
          var o="";s.elem&&(i.c&&(o=e.inv?this.solidPath+n:n),s.elem.setAttribute("d",o)),s.lastPath=n
        }
      },MaskElement.prototype.destroy=function(){
        this.element=null,this.globalData=null,this.maskElement=null,this.data=null,this.masksProperties=null
      };var filtersFactory=(function(){
        var e={
          createFilter:function(i,s){
            var r=createNS("filter");return r.setAttribute("id",i),s!==!0&&(r.setAttribute("filterUnits","objectBoundingBox"),r.setAttribute("x","0%"),r.setAttribute("y","0%"),r.setAttribute("width","100%"),r.setAttribute("height","100%")),r
          },createAlphaToLuminanceFilter:function(){
            var i=createNS("feColorMatrix");return i.setAttribute("type","matrix"),i.setAttribute("color-interpolation-filters","sRGB"),i.setAttribute("values","0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 1"),i
          }
        };return e
      })(),featureSupport=(function(){
        var e={
          maskType:!0,svgLumaHidden:!0,offscreenCanvas:typeof OffscreenCanvas<"u"
        };return(/MSIE 10/i.test(navigator.userAgent)||/MSIE 9/i.test(navigator.userAgent)||/rv:11.0/i.test(navigator.userAgent)||/Edge\/\d./i.test(navigator.userAgent))&&(e.maskType=!1),/firefox/i.test(navigator.userAgent)&&(e.svgLumaHidden=!1),e
      })(),registeredEffects$1={
        
      },idPrefix="filter_result_";function SVGEffects(e){
        var i,s,r="SourceGraphic",a=e.data.ef?e.data.ef.length:0,n=createElementID(),o=filtersFactory.createFilter(n,!0),l=0;for(this.filters=[],i=0;i<a;i+=1){
          s=null;var c=e.data.ef[i].ty;registeredEffects$1[c]&&(s=new registeredEffects$1[c].effect(o,e.effectsManager.effectElements[i],e,idPrefix+l,r),r=idPrefix+l,registeredEffects$1[c].countsAsEffect&&(l+=1)),s&&this.filters.push(s)
        }
        l&&(e.globalData.defs.appendChild(o),e.layerElement.setAttribute("filter","url("+getLocationHref()+"#"+n+")")),this.filters.length&&e.addRenderableComponent(this)
      }
      function registerEffect$1(e,i,s){
        registeredEffects$1[e]={
          effect:i,countsAsEffect:s
        }
      }
      function SVGBaseElement(){
        
      }
      function HierarchyElement(){
        
      }
      function RenderableDOMElement(){
        
      }
      function IImageElement(e,i,s){
        this.assetData=i.getAssetData(e.refId),this.assetData&&this.assetData.sid&&(this.assetData=i.slotManager.getProp(this.assetData)),this.initElement(e,i,s),this.sourceRect={
          top:0,left:0,width:this.assetData.w,height:this.assetData.h
        }
      }
      function ProcessedElement(e,i){
        this.elem=e,this.pos=i
      }
      function IShapeElement(){
        
      }
      SVGEffects.prototype.renderFrame=function(e){
        var i,s=this.filters.length;for(i=0;i<s;i+=1)this.filters[i].renderFrame(e)
      },SVGEffects.prototype.getEffects=function(e){
        var i,s=this.filters.length,r=[];for(i=0;i<s;i+=1)this.filters[i].type===e&&r.push(this.filters[i]);return r
      },SVGBaseElement.prototype={
        initRendererElement:function(){
          this.layerElement=createNS("g")
        },createContainerElements:function(){
          this.matteElement=createNS("g"),this.transformedElement=this.layerElement,this.maskedElement=this.layerElement,this._sizeChanged=!1;var e=null;if(this.data.td){
            this.matteMasks={
              
            };var i=createNS("g");i.setAttribute("id",this.layerId),i.appendChild(this.layerElement),e=i,this.globalData.defs.appendChild(i)
          }
          else this.data.tt?(this.matteElement.appendChild(this.layerElement),e=this.matteElement,this.baseElement=this.matteElement):this.baseElement=this.layerElement;if(this.data.ln&&this.layerElement.setAttribute("id",this.data.ln),this.data.cl&&this.layerElement.setAttribute("class",this.data.cl),this.data.ty===0&&!this.data.hd){
            var s=createNS("clipPath"),r=createNS("path");r.setAttribute("d","M0,0 L"+this.data.w+",0 L"+this.data.w+","+this.data.h+" L0,"+this.data.h+"z");var a=createElementID();if(s.setAttribute("id",a),s.appendChild(r),this.globalData.defs.appendChild(s),this.checkMasks()){
              var n=createNS("g");n.setAttribute("clip-path","url("+getLocationHref()+"#"+a+")"),n.appendChild(this.layerElement),this.transformedElement=n,e?e.appendChild(this.transformedElement):this.baseElement=this.transformedElement
            }
            else this.layerElement.setAttribute("clip-path","url("+getLocationHref()+"#"+a+")")
          }
          this.data.bm!==0&&this.setBlendMode()
        },renderElement:function(){
          this.finalTransform._localMatMdf&&this.transformedElement.setAttribute("transform",this.finalTransform.localMat.to2dCSS()),this.finalTransform._opMdf&&this.transformedElement.setAttribute("opacity",this.finalTransform.localOpacity)
        },destroyBaseElement:function(){
          this.layerElement=null,this.matteElement=null,this.maskManager.destroy()
        },getBaseElement:function(){
          return this.data.hd?null:this.baseElement
        },createRenderableComponents:function(){
          this.maskManager=new MaskElement(this.data,this,this.globalData),this.renderableEffectsManager=new SVGEffects(this),this.searchEffectTransforms()
        },getMatte:function(e){
          if(this.matteMasks||(this.matteMasks={
            
          }),!this.matteMasks[e]){
            var i,s,r,a,n=this.layerId+"_"+e;if(e===1||e===3){
              var o=createNS("mask");o.setAttribute("id",n),o.setAttribute("mask-type",e===3?"luminance":"alpha"),(r=createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink","href","#"+this.layerId),o.appendChild(r),this.globalData.defs.appendChild(o),featureSupport.maskType||e!==1||(o.setAttribute("mask-type","luminance"),i=createElementID(),s=filtersFactory.createFilter(i),this.globalData.defs.appendChild(s),s.appendChild(filtersFactory.createAlphaToLuminanceFilter()),(a=createNS("g")).appendChild(r),o.appendChild(a),a.setAttribute("filter","url("+getLocationHref()+"#"+i+")"))
            }
            else if(e===2){
              var l=createNS("mask");l.setAttribute("id",n),l.setAttribute("mask-type","alpha");var c=createNS("g");l.appendChild(c),i=createElementID(),s=filtersFactory.createFilter(i);var p=createNS("feComponentTransfer");p.setAttribute("in","SourceGraphic"),s.appendChild(p);var d=createNS("feFuncA");d.setAttribute("type","table"),d.setAttribute("tableValues","1.0 0.0"),p.appendChild(d),this.globalData.defs.appendChild(s);var u=createNS("rect");u.setAttribute("width",this.comp.data.w),u.setAttribute("height",this.comp.data.h),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("fill","#ffffff"),u.setAttribute("opacity","0"),c.setAttribute("filter","url("+getLocationHref()+"#"+i+")"),c.appendChild(u),(r=createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink","href","#"+this.layerId),c.appendChild(r),featureSupport.maskType||(l.setAttribute("mask-type","luminance"),s.appendChild(filtersFactory.createAlphaToLuminanceFilter()),a=createNS("g"),c.appendChild(u),a.appendChild(this.layerElement),c.appendChild(a)),this.globalData.defs.appendChild(l)
            }
            this.matteMasks[e]=n
          }
          return this.matteMasks[e]
        },setMatte:function(e){
          this.matteElement&&this.matteElement.setAttribute("mask","url("+getLocationHref()+"#"+e+")")
        }
      },HierarchyElement.prototype={
        initHierarchy:function(){
          this.hierarchy=[],this._isParent=!1,this.checkParenting()
        },setHierarchy:function(e){
          this.hierarchy=e
        },setAsParent:function(){
          this._isParent=!0
        },checkParenting:function(){
          this.data.parent!==void 0&&this.comp.buildElementParenting(this,this.data.parent,[])
        }
      },extendPrototype([RenderableElement,createProxyFunction({
        initElement:function(e,i,s){
          this.initFrame(),this.initBaseData(e,i,s),this.initTransform(e,i,s),this.initHierarchy(),this.initRenderable(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),this.createContent(),this.hide()
        },hide:function(){
          this.hidden||this.isInRange&&!this.isTransparent||((this.baseElement||this.layerElement).style.display="none",this.hidden=!0)
        },show:function(){
          this.isInRange&&!this.isTransparent&&(this.data.hd||((this.baseElement||this.layerElement).style.display="block"),this.hidden=!1,this._isFirstFrame=!0)
        },renderFrame:function(){
          this.data.hd||this.hidden||(this.renderTransform(),this.renderRenderable(),this.renderLocalTransform(),this.renderElement(),this.renderInnerContent(),this._isFirstFrame&&(this._isFirstFrame=!1))
        },renderInnerContent:function(){
          
        },prepareFrame:function(e){
          this._mdf=!1,this.prepareRenderableFrame(e),this.prepareProperties(e,this.isInRange),this.checkTransparency()
        },destroy:function(){
          this.innerElem=null,this.destroyBaseElement()
        }
      })],RenderableDOMElement),extendPrototype([BaseElement,TransformElement,SVGBaseElement,HierarchyElement,FrameElement,RenderableDOMElement],IImageElement),IImageElement.prototype.createContent=function(){
        var e=this.globalData.getAssetsPath(this.assetData);this.innerElem=createNS("image"),this.innerElem.setAttribute("width",this.assetData.w+"px"),this.innerElem.setAttribute("height",this.assetData.h+"px"),this.innerElem.setAttribute("preserveAspectRatio",this.assetData.pr||this.globalData.renderConfig.imagePreserveAspectRatio),this.innerElem.setAttributeNS("http://www.w3.org/1999/xlink","href",e),this.layerElement.appendChild(this.innerElem)
      },IImageElement.prototype.sourceRectAtTime=function(){
        return this.sourceRect
      },IShapeElement.prototype={
        addShapeToModifiers:function(e){
          var i,s=this.shapeModifiers.length;for(i=0;i<s;i+=1)this.shapeModifiers[i].addShape(e)
        },isShapeInAnimatedModifiers:function(e){
          for(var i=this.shapeModifiers.length;0<i;)if(this.shapeModifiers[0].isAnimatedWithShape(e))return!0;return!1
        },renderModifiers:function(){
          if(this.shapeModifiers.length){
            var e,i=this.shapes.length;for(e=0;e<i;e+=1)this.shapes[e].sh.reset();for(e=(i=this.shapeModifiers.length)-1;e>=0&&!this.shapeModifiers[e].processShapes(this._isFirstFrame);e-=1);
          }
        },searchProcessedElement:function(e){
          for(var i=this.processedElements,s=0,r=i.length;s<r;){
            if(i[s].elem===e)return i[s].pos;s+=1
          }
          return 0
        },addProcessedElement:function(e,i){
          for(var s=this.processedElements,r=s.length;r;)if(s[r-=1].elem===e)return void(s[r].pos=i);s.push(new ProcessedElement(e,i))
        },prepareFrame:function(e){
          this.prepareRenderableFrame(e),this.prepareProperties(e,this.isInRange)
        }
      };var lineCapEnum={
        1:"butt",2:"round",3:"square"
      },lineJoinEnum={
        1:"miter",2:"round",3:"bevel"
      };function SVGShapeData(e,i,s){
        this.caches=[],this.styles=[],this.transformers=e,this.lStr="",this.sh=s,this.lvl=i,this._isAnimated=!!s.k;for(var r=0,a=e.length;r<a;){
          if(e[r].mProps.dynamicProperties.length){
            this._isAnimated=!0;break
          }
          r+=1
        }
      }
      function SVGStyleData(e,i){
        this.data=e,this.type=e.ty,this.d="",this.lvl=i,this._mdf=!1,this.closed=e.hd===!0,this.pElem=createNS("path"),this.msElem=null
      }
      function DashProperty(e,i,s,r){
        var a;this.elem=e,this.frameId=-1,this.dataProps=createSizedArray(i.length),this.renderer=s,this.k=!1,this.dashStr="",this.dashArray=createTypedArray("float32",i.length?i.length-1:0),this.dashoffset=createTypedArray("float32",1),this.initDynamicPropertyContainer(r);var n,o=i.length||0;for(a=0;a<o;a+=1)n=PropertyFactory.getProp(e,i[a].v,0,0,this),this.k=n.k||this.k,this.dataProps[a]={
          n:i[a].n,p:n
        };this.k||this.getValue(!0),this._isAnimated=this.k
      }
      function SVGStrokeStyleData(e,i,s){
        this.initDynamicPropertyContainer(e),this.getValue=this.iterateDynamicProperties,this.o=PropertyFactory.getProp(e,i.o,0,.01,this),this.w=PropertyFactory.getProp(e,i.w,0,null,this),this.d=new DashProperty(e,i.d||{
          
        },"svg",this),this.c=PropertyFactory.getProp(e,i.c,1,255,this),this.style=s,this._isAnimated=!!this._isAnimated
      }
      function SVGFillStyleData(e,i,s){
        this.initDynamicPropertyContainer(e),this.getValue=this.iterateDynamicProperties,this.o=PropertyFactory.getProp(e,i.o,0,.01,this),this.c=PropertyFactory.getProp(e,i.c,1,255,this),this.style=s
      }
      function SVGNoStyleData(e,i,s){
        this.initDynamicPropertyContainer(e),this.getValue=this.iterateDynamicProperties,this.style=s
      }
      function GradientProperty(e,i,s){
        this.data=i,this.c=createTypedArray("uint8c",4*i.p);var r=i.k.k[0].s?i.k.k[0].s.length-4*i.p:i.k.k.length-4*i.p;this.o=createTypedArray("float32",r),this._cmdf=!1,this._omdf=!1,this._collapsable=this.checkCollapsable(),this._hasOpacity=r,this.initDynamicPropertyContainer(s),this.prop=PropertyFactory.getProp(e,i.k,1,null,this),this.k=this.prop.k,this.getValue(!0)
      }
      function SVGGradientFillStyleData(e,i,s){
        this.initDynamicPropertyContainer(e),this.getValue=this.iterateDynamicProperties,this.initGradientData(e,i,s)
      }
      function SVGGradientStrokeStyleData(e,i,s){
        this.initDynamicPropertyContainer(e),this.getValue=this.iterateDynamicProperties,this.w=PropertyFactory.getProp(e,i.w,0,null,this),this.d=new DashProperty(e,i.d||{
          
        },"svg",this),this.initGradientData(e,i,s),this._isAnimated=!!this._isAnimated
      }
      function ShapeGroupData(){
        this.it=[],this.prevViewData=[],this.gr=createNS("g")
      }
      function SVGTransformData(e,i,s){
        this.transform={
          mProps:e,op:i,container:s
        },this.elements=[],this._isAnimated=this.transform.mProps.dynamicProperties.length||this.transform.op.effectsSequence.length
      }
      SVGShapeData.prototype.setAsAnimated=function(){
        this._isAnimated=!0
      },SVGStyleData.prototype.reset=function(){
        this.d="",this._mdf=!1
      },DashProperty.prototype.getValue=function(e){
        if((this.elem.globalData.frameId!==this.frameId||e)&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf=this._mdf||e,this._mdf)){
          var i=0,s=this.dataProps.length;for(this.renderer==="svg"&&(this.dashStr=""),i=0;i<s;i+=1)this.dataProps[i].n!=="o"?this.renderer==="svg"?this.dashStr+=" "+this.dataProps[i].p.v:this.dashArray[i]=this.dataProps[i].p.v:this.dashoffset[0]=this.dataProps[i].p.v
        }
      },extendPrototype([DynamicPropertyContainer],DashProperty),extendPrototype([DynamicPropertyContainer],SVGStrokeStyleData),extendPrototype([DynamicPropertyContainer],SVGFillStyleData),extendPrototype([DynamicPropertyContainer],SVGNoStyleData),GradientProperty.prototype.comparePoints=function(e,i){
        for(var s=0,r=this.o.length/2;s<r;){
          if(Math.abs(e[4*s]-e[4*i+2*s])>.01)return!1;s+=1
        }
        return!0
      },GradientProperty.prototype.checkCollapsable=function(){
        if(this.o.length/2!=this.c.length/4)return!1;if(this.data.k.k[0].s)for(var e=0,i=this.data.k.k.length;e<i;){
          if(!this.comparePoints(this.data.k.k[e].s,this.data.p))return!1;e+=1
        }
        else if(!this.comparePoints(this.data.k.k,this.data.p))return!1;return!0
      },GradientProperty.prototype.getValue=function(e){
        if(this.prop.getValue(),this._mdf=!1,this._cmdf=!1,this._omdf=!1,this.prop._mdf||e){
          var i,s,r,a=4*this.data.p;for(i=0;i<a;i+=1)s=i%4==0?100:255,r=Math.round(this.prop.v[i]*s),this.c[i]!==r&&(this.c[i]=r,this._cmdf=!e);if(this.o.length)for(a=this.prop.v.length,i=4*this.data.p;i<a;i+=1)s=i%2==0?100:1,r=i%2==0?Math.round(100*this.prop.v[i]):this.prop.v[i],this.o[i-4*this.data.p]!==r&&(this.o[i-4*this.data.p]=r,this._omdf=!e);this._mdf=!e
        }
      },extendPrototype([DynamicPropertyContainer],GradientProperty),SVGGradientFillStyleData.prototype.initGradientData=function(e,i,s){
        this.o=PropertyFactory.getProp(e,i.o,0,.01,this),this.s=PropertyFactory.getProp(e,i.s,1,null,this),this.e=PropertyFactory.getProp(e,i.e,1,null,this),this.h=PropertyFactory.getProp(e,i.h||{
          k:0
        },0,.01,this),this.a=PropertyFactory.getProp(e,i.a||{
          k:0
        },0,degToRads,this),this.g=new GradientProperty(e,i.g,this),this.style=s,this.stops=[],this.setGradientData(s.pElem,i),this.setGradientOpacity(i,s),this._isAnimated=!!this._isAnimated
      },SVGGradientFillStyleData.prototype.setGradientData=function(e,i){
        var s=createElementID(),r=createNS(i.t===1?"linearGradient":"radialGradient");r.setAttribute("id",s),r.setAttribute("spreadMethod","pad"),r.setAttribute("gradientUnits","userSpaceOnUse");var a,n,o,l=[];for(o=4*i.g.p,n=0;n<o;n+=4)a=createNS("stop"),r.appendChild(a),l.push(a);e.setAttribute(i.ty==="gf"?"fill":"stroke","url("+getLocationHref()+"#"+s+")"),this.gf=r,this.cst=l
      },SVGGradientFillStyleData.prototype.setGradientOpacity=function(e,i){
        if(this.g._hasOpacity&&!this.g._collapsable){
          var s,r,a,n=createNS("mask"),o=createNS("path");n.appendChild(o);var l=createElementID(),c=createElementID();n.setAttribute("id",c);var p=createNS(e.t===1?"linearGradient":"radialGradient");p.setAttribute("id",l),p.setAttribute("spreadMethod","pad"),p.setAttribute("gradientUnits","userSpaceOnUse"),a=e.g.k.k[0].s?e.g.k.k[0].s.length:e.g.k.k.length;var d=this.stops;for(r=4*e.g.p;r<a;r+=2)(s=createNS("stop")).setAttribute("stop-color","rgb(255,255,255)"),p.appendChild(s),d.push(s);o.setAttribute(e.ty==="gf"?"fill":"stroke","url("+getLocationHref()+"#"+l+")"),e.ty==="gs"&&(o.setAttribute("stroke-linecap",lineCapEnum[e.lc||2]),o.setAttribute("stroke-linejoin",lineJoinEnum[e.lj||2]),e.lj===1&&o.setAttribute("stroke-miterlimit",e.ml)),this.of=p,this.ms=n,this.ost=d,this.maskId=c,i.msElem=o
        }
      },extendPrototype([DynamicPropertyContainer],SVGGradientFillStyleData),extendPrototype([SVGGradientFillStyleData,DynamicPropertyContainer],SVGGradientStrokeStyleData);var buildShapeString=function(e,i,s,r){
        if(i===0)return"";var a,n=e.o,o=e.i,l=e.v,c=" M"+r.applyToPointStringified(l[0][0],l[0][1]);for(a=1;a<i;a+=1)c+=" C"+r.applyToPointStringified(n[a-1][0],n[a-1][1])+" "+r.applyToPointStringified(o[a][0],o[a][1])+" "+r.applyToPointStringified(l[a][0],l[a][1]);return s&&i&&(c+=" C"+r.applyToPointStringified(n[a-1][0],n[a-1][1])+" "+r.applyToPointStringified(o[0][0],o[0][1])+" "+r.applyToPointStringified(l[0][0],l[0][1]),c+="z"),c
      },SVGElementsRenderer=(function(){
        var e=new Matrix,i=new Matrix;function s(p,d,u){
          (u||d.transform.op._mdf)&&d.transform.container.setAttribute("opacity",d.transform.op.v),(u||d.transform.mProps._mdf)&&d.transform.container.setAttribute("transform",d.transform.mProps.v.to2dCSS())
        }
        function r(){
          
        }
        function a(p,d,u){
          var x,g,f,y,m,b,E,_,k,P,M=d.styles.length,j=d.lvl;for(b=0;b<M;b+=1){
            if(y=d.sh._mdf||u,d.styles[b].lvl<j){
              for(_=i.reset(),k=j-d.styles[b].lvl,P=d.transformers.length-1;!y&&k>0;)y=d.transformers[P].mProps._mdf||y,k-=1,P-=1;if(y)for(k=j-d.styles[b].lvl,P=d.transformers.length-1;k>0;)_.multiply(d.transformers[P].mProps.v),k-=1,P-=1
            }
            else _=e;if(g=(E=d.sh.paths)._length,y){
              for(f="",x=0;x<g;x+=1)(m=E.shapes[x])&&m._length&&(f+=buildShapeString(m,m._length,m.c,_));d.caches[b]=f
            }
            else f=d.caches[b];d.styles[b].d+=p.hd===!0?"":f,d.styles[b]._mdf=y||d.styles[b]._mdf
          }
        }
        function n(p,d,u){
          var x=d.style;(d.c._mdf||u)&&x.pElem.setAttribute("fill","rgb("+bmFloor(d.c.v[0])+","+bmFloor(d.c.v[1])+","+bmFloor(d.c.v[2])+")"),(d.o._mdf||u)&&x.pElem.setAttribute("fill-opacity",d.o.v)
        }
        function o(p,d,u){
          l(p,d,u),c(0,d,u)
        }
        function l(p,d,u){
          var x,g,f,y,m,b=d.gf,E=d.g._hasOpacity,_=d.s.v,k=d.e.v;if(d.o._mdf||u){
            var P=p.ty==="gf"?"fill-opacity":"stroke-opacity";d.style.pElem.setAttribute(P,d.o.v)
          }
          if(d.s._mdf||u){
            var M=p.t===1?"x1":"cx",j=M==="x1"?"y1":"cy";b.setAttribute(M,_[0]),b.setAttribute(j,_[1]),E&&!d.g._collapsable&&(d.of.setAttribute(M,_[0]),d.of.setAttribute(j,_[1]))
          }
          if(d.g._cmdf||u){
            x=d.cst;var C=d.g.c;for(f=x.length,g=0;g<f;g+=1)(y=x[g]).setAttribute("offset",C[4*g]+"%"),y.setAttribute("stop-color","rgb("+C[4*g+1]+","+C[4*g+2]+","+C[4*g+3]+")")
          }
          if(E&&(d.g._omdf||u)){
            var D=d.g.o;for(f=(x=d.g._collapsable?d.cst:d.ost).length,g=0;g<f;g+=1)y=x[g],d.g._collapsable||y.setAttribute("offset",D[2*g]+"%"),y.setAttribute("stop-opacity",D[2*g+1])
          }
          if(p.t===1)(d.e._mdf||u)&&(b.setAttribute("x2",k[0]),b.setAttribute("y2",k[1]),E&&!d.g._collapsable&&(d.of.setAttribute("x2",k[0]),d.of.setAttribute("y2",k[1])));else if((d.s._mdf||d.e._mdf||u)&&(m=Math.sqrt(Math.pow(_[0]-k[0],2)+Math.pow(_[1]-k[1],2)),b.setAttribute("r",m),E&&!d.g._collapsable&&d.of.setAttribute("r",m)),d.s._mdf||d.e._mdf||d.h._mdf||d.a._mdf||u){
            m||(m=Math.sqrt(Math.pow(_[0]-k[0],2)+Math.pow(_[1]-k[1],2)));var R=Math.atan2(k[1]-_[1],k[0]-_[0]),S=d.h.v;S>=1?S=.99:S<=-1&&(S=-.99);var V=m*S,N=Math.cos(R+d.a.v)*V+_[0],I=Math.sin(R+d.a.v)*V+_[1];b.setAttribute("fx",N),b.setAttribute("fy",I),E&&!d.g._collapsable&&(d.of.setAttribute("fx",N),d.of.setAttribute("fy",I))
          }
        }
        function c(p,d,u){
          var x=d.style,g=d.d;g&&(g._mdf||u)&&g.dashStr&&(x.pElem.setAttribute("stroke-dasharray",g.dashStr),x.pElem.setAttribute("stroke-dashoffset",g.dashoffset[0])),d.c&&(d.c._mdf||u)&&x.pElem.setAttribute("stroke","rgb("+bmFloor(d.c.v[0])+","+bmFloor(d.c.v[1])+","+bmFloor(d.c.v[2])+")"),(d.o._mdf||u)&&x.pElem.setAttribute("stroke-opacity",d.o.v),(d.w._mdf||u)&&(x.pElem.setAttribute("stroke-width",d.w.v),x.msElem&&x.msElem.setAttribute("stroke-width",d.w.v))
        }
        return{
          createRenderFunction:function(p){
            switch(p.ty){
              case"fl":return n;case"gf":return l;case"gs":return o;case"st":return c;case"sh":case"el":case"rc":case"sr":return a;case"tr":return s;case"no":return r;default:return null
            }
          }
        }
      })();function SVGShapeElement(e,i,s){
        this.shapes=[],this.shapesData=e.shapes,this.stylesList=[],this.shapeModifiers=[],this.itemsData=[],this.processedElements=[],this.animatedContents=[],this.initElement(e,i,s),this.prevViewData=[]
      }
      function LetterProps(e,i,s,r,a,n){
        this.o=e,this.sw=i,this.sc=s,this.fc=r,this.m=a,this.p=n,this._mdf={
          o:!0,sw:!!i,sc:!!s,fc:!!r,m:!0,p:!0
        }
      }
      function TextProperty(e,i){
        this._frameId=initialDefaultFrame,this.pv="",this.v="",this.kf=!1,this._isFirstFrame=!0,this._mdf=!1,i.d&&i.d.sid&&(i.d=e.globalData.slotManager.getProp(i.d)),this.data=i,this.elem=e,this.comp=this.elem.comp,this.keysIndex=0,this.canResize=!1,this.minimumFontSize=1,this.effectsSequence=[],this.currentData={
          ascent:0,boxWidth:this.defaultBoxWidth,f:"",fStyle:"",fWeight:"",fc:"",j:"",justifyOffset:"",l:[],lh:0,lineWidths:[],ls:"",of:"",s:"",sc:"",sw:0,t:0,tr:0,sz:0,ps:null,fillColorAnim:!1,strokeColorAnim:!1,strokeWidthAnim:!1,yOffset:0,finalSize:0,finalText:[],finalLineHeight:0,__complete:!1
        },this.copyData(this.currentData,this.data.d.k[0].s),this.searchProperty()||this.completeTextData(this.currentData)
      }
      extendPrototype([BaseElement,TransformElement,SVGBaseElement,IShapeElement,HierarchyElement,FrameElement,RenderableDOMElement],SVGShapeElement),SVGShapeElement.prototype.initSecondaryElement=function(){
        
      },SVGShapeElement.prototype.identityMatrix=new Matrix,SVGShapeElement.prototype.buildExpressionInterface=function(){
        
      },SVGShapeElement.prototype.createContent=function(){
        this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,this.layerElement,0,[],!0),this.filterUniqueShapes()
      },SVGShapeElement.prototype.filterUniqueShapes=function(){
        var e,i,s,r,a=this.shapes.length,n=this.stylesList.length,o=[],l=!1;for(s=0;s<n;s+=1){
          for(r=this.stylesList[s],l=!1,o.length=0,e=0;e<a;e+=1)(i=this.shapes[e]).styles.indexOf(r)!==-1&&(o.push(i),l=i._isAnimated||l);o.length>1&&l&&this.setShapesAsAnimated(o)
        }
      },SVGShapeElement.prototype.setShapesAsAnimated=function(e){
        var i,s=e.length;for(i=0;i<s;i+=1)e[i].setAsAnimated()
      },SVGShapeElement.prototype.createStyleElement=function(e,i){
        var s,r=new SVGStyleData(e,i),a=r.pElem;return e.ty==="st"?s=new SVGStrokeStyleData(this,e,r):e.ty==="fl"?s=new SVGFillStyleData(this,e,r):e.ty==="gf"||e.ty==="gs"?(s=new(e.ty==="gf"?SVGGradientFillStyleData:SVGGradientStrokeStyleData)(this,e,r),this.globalData.defs.appendChild(s.gf),s.maskId&&(this.globalData.defs.appendChild(s.ms),this.globalData.defs.appendChild(s.of),a.setAttribute("mask","url("+getLocationHref()+"#"+s.maskId+")"))):e.ty==="no"&&(s=new SVGNoStyleData(this,e,r)),e.ty!=="st"&&e.ty!=="gs"||(a.setAttribute("stroke-linecap",lineCapEnum[e.lc||2]),a.setAttribute("stroke-linejoin",lineJoinEnum[e.lj||2]),a.setAttribute("fill-opacity","0"),e.lj===1&&a.setAttribute("stroke-miterlimit",e.ml)),e.r===2&&a.setAttribute("fill-rule","evenodd"),e.ln&&a.setAttribute("id",e.ln),e.cl&&a.setAttribute("class",e.cl),e.bm&&(a.style["mix-blend-mode"]=getBlendMode(e.bm)),this.stylesList.push(r),this.addToAnimatedContents(e,s),s
      },SVGShapeElement.prototype.createGroupElement=function(e){
        var i=new ShapeGroupData;return e.ln&&i.gr.setAttribute("id",e.ln),e.cl&&i.gr.setAttribute("class",e.cl),e.bm&&(i.gr.style["mix-blend-mode"]=getBlendMode(e.bm)),i
      },SVGShapeElement.prototype.createTransformElement=function(e,i){
        var s=TransformPropertyFactory.getTransformProperty(this,e,this),r=new SVGTransformData(s,s.o,i);return this.addToAnimatedContents(e,r),r
      },SVGShapeElement.prototype.createShapeElement=function(e,i,s){
        var r=4;e.ty==="rc"?r=5:e.ty==="el"?r=6:e.ty==="sr"&&(r=7);var a=new SVGShapeData(i,s,ShapePropertyFactory.getShapeProp(this,e,r,this));return this.shapes.push(a),this.addShapeToModifiers(a),this.addToAnimatedContents(e,a),a
      },SVGShapeElement.prototype.addToAnimatedContents=function(e,i){
        for(var s=0,r=this.animatedContents.length;s<r;){
          if(this.animatedContents[s].element===i)return;s+=1
        }
        this.animatedContents.push({
          fn:SVGElementsRenderer.createRenderFunction(e),element:i,data:e
        })
      },SVGShapeElement.prototype.setElementStyles=function(e){
        var i,s=e.styles,r=this.stylesList.length;for(i=0;i<r;i+=1)s.indexOf(this.stylesList[i])!==-1||this.stylesList[i].closed||s.push(this.stylesList[i])
      },SVGShapeElement.prototype.reloadShapes=function(){
        var e;this._isFirstFrame=!0;var i=this.itemsData.length;for(e=0;e<i;e+=1)this.prevViewData[e]=this.itemsData[e];for(this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,this.layerElement,0,[],!0),this.filterUniqueShapes(),i=this.dynamicProperties.length,e=0;e<i;e+=1)this.dynamicProperties[e].getValue();this.renderModifiers()
      },SVGShapeElement.prototype.searchShapes=function(e,i,s,r,a,n,o){
        var l,c,p,d,u,x,g=[].concat(n),f=e.length-1,y=[],m=[];for(l=f;l>=0;l-=1){
          if((x=this.searchProcessedElement(e[l]))?i[l]=s[x-1]:e[l]._render=o,e[l].ty==="fl"||e[l].ty==="st"||e[l].ty==="gf"||e[l].ty==="gs"||e[l].ty==="no")x?i[l].style.closed=e[l].hd:i[l]=this.createStyleElement(e[l],a),e[l]._render&&i[l].style.pElem.parentNode!==r&&r.appendChild(i[l].style.pElem),y.push(i[l].style);else if(e[l].ty==="gr"){
            if(x)for(p=i[l].it.length,c=0;c<p;c+=1)i[l].prevViewData[c]=i[l].it[c];else i[l]=this.createGroupElement(e[l]);this.searchShapes(e[l].it,i[l].it,i[l].prevViewData,i[l].gr,a+1,g,o),e[l]._render&&i[l].gr.parentNode!==r&&r.appendChild(i[l].gr)
          }
          else e[l].ty==="tr"?(x||(i[l]=this.createTransformElement(e[l],r)),d=i[l].transform,g.push(d)):e[l].ty==="sh"||e[l].ty==="rc"||e[l].ty==="el"||e[l].ty==="sr"?(x||(i[l]=this.createShapeElement(e[l],g,a)),this.setElementStyles(i[l])):e[l].ty==="tm"||e[l].ty==="rd"||e[l].ty==="ms"||e[l].ty==="pb"||e[l].ty==="zz"||e[l].ty==="op"?(x?(u=i[l]).closed=!1:((u=ShapeModifiers.getModifier(e[l].ty)).init(this,e[l]),i[l]=u,this.shapeModifiers.push(u)),m.push(u)):e[l].ty==="rp"&&(x?(u=i[l]).closed=!0:(u=ShapeModifiers.getModifier(e[l].ty),i[l]=u,u.init(this,e,l,i),this.shapeModifiers.push(u),o=!1),m.push(u));this.addProcessedElement(e[l],l+1)
        }
        for(f=y.length,l=0;l<f;l+=1)y[l].closed=!0;for(f=m.length,l=0;l<f;l+=1)m[l].closed=!0
      },SVGShapeElement.prototype.renderInnerContent=function(){
        var e;this.renderModifiers();var i=this.stylesList.length;for(e=0;e<i;e+=1)this.stylesList[e].reset();for(this.renderShape(),e=0;e<i;e+=1)(this.stylesList[e]._mdf||this._isFirstFrame)&&(this.stylesList[e].msElem&&(this.stylesList[e].msElem.setAttribute("d",this.stylesList[e].d),this.stylesList[e].d="M0 0"+this.stylesList[e].d),this.stylesList[e].pElem.setAttribute("d",this.stylesList[e].d||"M0 0"))
      },SVGShapeElement.prototype.renderShape=function(){
        var e,i,s=this.animatedContents.length;for(e=0;e<s;e+=1)i=this.animatedContents[e],(this._isFirstFrame||i.element._isAnimated)&&i.data!==!0&&i.fn(i.data,i.element,this._isFirstFrame)
      },SVGShapeElement.prototype.destroy=function(){
        this.destroyBaseElement(),this.shapesData=null,this.itemsData=null
      },LetterProps.prototype.update=function(e,i,s,r,a,n){
        this._mdf.o=!1,this._mdf.sw=!1,this._mdf.sc=!1,this._mdf.fc=!1,this._mdf.m=!1,this._mdf.p=!1;var o=!1;return this.o!==e&&(this.o=e,this._mdf.o=!0,o=!0),this.sw!==i&&(this.sw=i,this._mdf.sw=!0,o=!0),this.sc!==s&&(this.sc=s,this._mdf.sc=!0,o=!0),this.fc!==r&&(this.fc=r,this._mdf.fc=!0,o=!0),this.m!==a&&(this.m=a,this._mdf.m=!0,o=!0),!n.length||this.p[0]===n[0]&&this.p[1]===n[1]&&this.p[4]===n[4]&&this.p[5]===n[5]&&this.p[12]===n[12]&&this.p[13]===n[13]||(this.p=n,this._mdf.p=!0,o=!0),o
      },TextProperty.prototype.defaultBoxWidth=[0,0],TextProperty.prototype.copyData=function(e,i){
        for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(e[s]=i[s]);return e
      },TextProperty.prototype.setCurrentData=function(e){
        e.__complete||this.completeTextData(e),this.currentData=e,this.currentData.boxWidth=this.currentData.boxWidth||this.defaultBoxWidth,this._mdf=!0
      },TextProperty.prototype.searchProperty=function(){
        return this.searchKeyframes()
      },TextProperty.prototype.searchKeyframes=function(){
        return this.kf=this.data.d.k.length>1,this.kf&&this.addEffect(this.getKeyframeValue.bind(this)),this.kf
      },TextProperty.prototype.addEffect=function(e){
        this.effectsSequence.push(e),this.elem.addDynamicProperty(this)
      },TextProperty.prototype.getValue=function(e){
        if(this.elem.globalData.frameId!==this.frameId&&this.effectsSequence.length||e){
          this.currentData.t=this.data.d.k[this.keysIndex].s.t;var i=this.currentData,s=this.keysIndex;if(this.lock)this.setCurrentData(this.currentData);else{
            var r;this.lock=!0,this._mdf=!1;var a=this.effectsSequence.length,n=e||this.data.d.k[this.keysIndex].s;for(r=0;r<a;r+=1)n=s!==this.keysIndex?this.effectsSequence[r](n,n.t):this.effectsSequence[r](this.currentData,n.t);i!==n&&this.setCurrentData(n),this.v=this.currentData,this.pv=this.v,this.lock=!1,this.frameId=this.elem.globalData.frameId
          }
        }
      },TextProperty.prototype.getKeyframeValue=function(){
        for(var e=this.data.d.k,i=this.elem.comp.renderedFrame,s=0,r=e.length;s<=r-1&&!(s===r-1||e[s+1].t>i);)s+=1;return this.keysIndex!==s&&(this.keysIndex=s),this.data.d.k[this.keysIndex].s
      },TextProperty.prototype.buildFinalText=function(e){
        for(var i,s,r=[],a=0,n=e.length,o=!1,l=!1,c="";a<n;)o=l,l=!1,i=e.charCodeAt(a),c=e.charAt(a),FontManager.isCombinedCharacter(i)?o=!0:i>=55296&&i<=56319?FontManager.isRegionalFlag(e,a)?c=e.substr(a,14):(s=e.charCodeAt(a+1))>=56320&&s<=57343&&(FontManager.isModifier(i,s)?(c=e.substr(a,2),o=!0):c=FontManager.isFlagEmoji(e.substr(a,4))?e.substr(a,4):e.substr(a,2)):i>56319?(s=e.charCodeAt(a+1),FontManager.isVariationSelector(i)&&(o=!0)):FontManager.isZeroWidthJoiner(i)&&(o=!0,l=!0),o?(r[r.length-1]+=c,o=!1):r.push(c),a+=c.length;return r
      },TextProperty.prototype.completeTextData=function(e){
        e.__complete=!0;var i,s,r,a,n,o,l,c=this.elem.globalData.fontManager,p=this.data,d=[],u=0,x=p.m.g,g=0,f=0,y=0,m=[],b=0,E=0,_=c.getFontByName(e.f),k=0,P=getFontProperties(_);e.fWeight=P.weight,e.fStyle=P.style,e.finalSize=e.s,e.finalText=this.buildFinalText(e.t),s=e.finalText.length,e.finalLineHeight=e.lh;var M,j=e.tr/1e3*e.finalSize;if(e.sz)for(var C,D,R=!0,S=e.sz[0],V=e.sz[1];R;){
          C=0,b=0,s=(D=this.buildFinalText(e.t)).length,j=e.tr/1e3*e.finalSize;var N=-1;for(i=0;i<s;i+=1)M=D[i].charCodeAt(0),r=!1,D[i]===" "?N=i:M!==13&&M!==3||(b=0,r=!0,C+=e.finalLineHeight||1.2*e.finalSize),c.chars?(l=c.getCharData(D[i],_.fStyle,_.fFamily),k=r?0:l.w*e.finalSize/100):k=c.measureText(D[i],e.f,e.finalSize),b+k>S&&D[i]!==" "?(N===-1?s+=1:i=N,C+=e.finalLineHeight||1.2*e.finalSize,D.splice(i,N===i?1:0,"\r"),N=-1,b=0):(b+=k,b+=j);C+=_.ascent*e.finalSize/100,this.canResize&&e.finalSize>this.minimumFontSize&&V<C?(e.finalSize-=1,e.finalLineHeight=e.finalSize*e.lh/e.s):(e.finalText=D,s=e.finalText.length,R=!1)
        }
        b=-j,k=0;var I,L=0;for(i=0;i<s;i+=1)if(r=!1,(M=(I=e.finalText[i]).charCodeAt(0))===13||M===3?(L=0,m.push(b),E=b>E?b:E,b=-2*j,a="",r=!0,y+=1):a=I,c.chars?(l=c.getCharData(I,_.fStyle,c.getFontByName(e.f).fFamily),k=r?0:l.w*e.finalSize/100):k=c.measureText(a,e.f,e.finalSize),I===" "?L+=k+j:(b+=k+j+L,L=0),d.push({
          l:k,an:k,add:g,n:r,anIndexes:[],val:a,line:y,animatorJustifyOffset:0
        }),x==2){
          if(g+=k,a===""||a===" "||i===s-1){
            for(a!==""&&a!==" "||(g-=k);f<=i;)d[f].an=g,d[f].ind=u,d[f].extra=k,f+=1;u+=1,g=0
          }
        }
        else if(x==3){
          if(g+=k,a===""||i===s-1){
            for(a===""&&(g-=k);f<=i;)d[f].an=g,d[f].ind=u,d[f].extra=k,f+=1;g=0,u+=1
          }
        }
        else d[u].ind=u,d[u].extra=0,u+=1;if(e.l=d,E=b>E?b:E,m.push(b),e.sz)e.boxWidth=e.sz[0],e.justifyOffset=0;else switch(e.boxWidth=E,e.j){
          case 1:e.justifyOffset=-e.boxWidth;break;case 2:e.justifyOffset=-e.boxWidth/2;break;default:e.justifyOffset=0
        }
        e.lineWidths=m;var F,at,A,T,O=p.a;o=O.length;var J=[];for(n=0;n<o;n+=1){
          for((F=O[n]).a.sc&&(e.strokeColorAnim=!0),F.a.sw&&(e.strokeWidthAnim=!0),(F.a.fc||F.a.fh||F.a.fs||F.a.fb)&&(e.fillColorAnim=!0),T=0,A=F.s.b,i=0;i<s;i+=1)(at=d[i]).anIndexes[n]=T,(A==1&&at.val!==""||A==2&&at.val!==""&&at.val!==" "||A==3&&(at.n||at.val==" "||i==s-1)||A==4&&(at.n||i==s-1))&&(F.s.rn===1&&J.push(T),T+=1);p.a[n].s.totalChars=T;var Y,B=-1;if(F.s.rn===1)for(i=0;i<s;i+=1)B!=(at=d[i]).anIndexes[n]&&(B=at.anIndexes[n],Y=J.splice(Math.floor(Math.random()*J.length),1)[0]),at.anIndexes[n]=Y
        }
        e.yOffset=e.finalLineHeight||1.2*e.finalSize,e.ls=e.ls||0,e.ascent=_.ascent*e.finalSize/100
      },TextProperty.prototype.updateDocumentData=function(e,i){
        i=i===void 0?this.keysIndex:i;var s=this.copyData({
          
        },this.data.d.k[i].s);s=this.copyData(s,e),this.data.d.k[i].s=s,this.recalculate(i),this.setCurrentData(s),this.elem.addDynamicProperty(this)
      },TextProperty.prototype.recalculate=function(e){
        var i=this.data.d.k[e].s;i.__complete=!1,this.keysIndex=0,this._isFirstFrame=!0,this.getValue(i)
      },TextProperty.prototype.canResizeFont=function(e){
        this.canResize=e,this.recalculate(this.keysIndex),this.elem.addDynamicProperty(this)
      },TextProperty.prototype.setMinimumFontSize=function(e){
        this.minimumFontSize=Math.floor(e)||1,this.recalculate(this.keysIndex),this.elem.addDynamicProperty(this)
      };var TextSelectorProp=(function(){
        var e=Math.max,i=Math.min,s=Math.floor;function r(a,n){
          this._currentTextLength=-1,this.k=!1,this.data=n,this.elem=a,this.comp=a.comp,this.finalS=0,this.finalE=0,this.initDynamicPropertyContainer(a),this.s=PropertyFactory.getProp(a,n.s||{
            k:0
          },0,0,this),this.e="e"in n?PropertyFactory.getProp(a,n.e,0,0,this):{
            v:100
          },this.o=PropertyFactory.getProp(a,n.o||{
            k:0
          },0,0,this),this.xe=PropertyFactory.getProp(a,n.xe||{
            k:0
          },0,0,this),this.ne=PropertyFactory.getProp(a,n.ne||{
            k:0
          },0,0,this),this.sm=PropertyFactory.getProp(a,n.sm||{
            k:100
          },0,0,this),this.a=PropertyFactory.getProp(a,n.a,0,.01,this),this.dynamicProperties.length||this.getValue()
        }
        return r.prototype={
          getMult:function(a){
            this._currentTextLength!==this.elem.textProperty.currentData.l.length&&this.getValue();var n=0,o=0,l=1,c=1;this.ne.v>0?n=this.ne.v/100:o=-this.ne.v/100,this.xe.v>0?l=1-this.xe.v/100:c=1+this.xe.v/100;var p=BezierFactory.getBezierEasing(n,o,l,c).get,d=0,u=this.finalS,x=this.finalE,g=this.data.sh;if(g===2)d=p(d=x===u?a>=x?1:0:e(0,i(.5/(x-u)+(a-u)/(x-u),1)));else if(g===3)d=p(d=x===u?a>=x?0:1:1-e(0,i(.5/(x-u)+(a-u)/(x-u),1)));else if(g===4)x===u?d=0:(d=e(0,i(.5/(x-u)+(a-u)/(x-u),1)))<.5?d*=2:d=1-2*(d-.5),d=p(d);else if(g===5){
              if(x===u)d=0;else{
                var f=x-u,y=-f/2+(a=i(e(0,a+.5-u),x-u)),m=f/2;d=Math.sqrt(1-y*y/(m*m))
              }
              d=p(d)
            }
            else g===6?(x===u?d=0:(a=i(e(0,a+.5-u),x-u),d=(1+Math.cos(Math.PI+2*Math.PI*a/(x-u)))/2),d=p(d)):(a>=s(u)&&(d=e(0,i(a-u<0?i(x,1)-(u-a):x-a,1))),d=p(d));if(this.sm.v!==100){
              var b=.01*this.sm.v;b===0&&(b=1e-8);var E=.5-.5*b;d<E?d=0:(d=(d-E)/b)>1&&(d=1)
            }
            return d*this.a.v
          },getValue:function(a){
            this.iterateDynamicProperties(),this._mdf=a||this._mdf,this._currentTextLength=this.elem.textProperty.currentData.l.length||0,a&&this.data.r===2&&(this.e.v=this._currentTextLength);var n=this.data.r===2?1:100/this.data.totalChars,o=this.o.v/n,l=this.s.v/n+o,c=this.e.v/n+o;if(l>c){
              var p=l;l=c,c=p
            }
            this.finalS=l,this.finalE=c
          }
        },extendPrototype([DynamicPropertyContainer],r),{
          getTextSelectorProp:function(a,n,o){
            return new r(a,n)
          }
        }
      })();function TextAnimatorDataProperty(e,i,s){
        var r={
          propType:!1
        },a=PropertyFactory.getProp,n=i.a;this.a={
          r:n.r?a(e,n.r,0,degToRads,s):r,rx:n.rx?a(e,n.rx,0,degToRads,s):r,ry:n.ry?a(e,n.ry,0,degToRads,s):r,sk:n.sk?a(e,n.sk,0,degToRads,s):r,sa:n.sa?a(e,n.sa,0,degToRads,s):r,s:n.s?a(e,n.s,1,.01,s):r,a:n.a?a(e,n.a,1,0,s):r,o:n.o?a(e,n.o,0,.01,s):r,p:n.p?a(e,n.p,1,0,s):r,sw:n.sw?a(e,n.sw,0,0,s):r,sc:n.sc?a(e,n.sc,1,0,s):r,fc:n.fc?a(e,n.fc,1,0,s):r,fh:n.fh?a(e,n.fh,0,0,s):r,fs:n.fs?a(e,n.fs,0,.01,s):r,fb:n.fb?a(e,n.fb,0,.01,s):r,t:n.t?a(e,n.t,0,0,s):r
        },this.s=TextSelectorProp.getTextSelectorProp(e,i.s,s),this.s.t=i.s.t
      }
      function TextAnimatorProperty(e,i,s){
        this._isFirstFrame=!0,this._hasMaskedPath=!1,this._frameId=-1,this._textData=e,this._renderType=i,this._elem=s,this._animatorsData=createSizedArray(this._textData.a.length),this._pathData={
          
        },this._moreOptions={
          alignment:{
            
          }
        },this.renderedLetters=[],this.lettersChangedFlag=!1,this.initDynamicPropertyContainer(s)
      }
      function ITextElement(){
        
      }
      TextAnimatorProperty.prototype.searchProperties=function(){
        var e,i,s=this._textData.a.length,r=PropertyFactory.getProp;for(e=0;e<s;e+=1)i=this._textData.a[e],this._animatorsData[e]=new TextAnimatorDataProperty(this._elem,i,this);this._textData.p&&"m"in this._textData.p?(this._pathData={
          a:r(this._elem,this._textData.p.a,0,0,this),f:r(this._elem,this._textData.p.f,0,0,this),l:r(this._elem,this._textData.p.l,0,0,this),r:r(this._elem,this._textData.p.r,0,0,this),p:r(this._elem,this._textData.p.p,0,0,this),m:this._elem.maskManager.getMaskProperty(this._textData.p.m)
        },this._hasMaskedPath=!0):this._hasMaskedPath=!1,this._moreOptions.alignment=r(this._elem,this._textData.m.a,1,0,this)
      },TextAnimatorProperty.prototype.getMeasures=function(e,i){
        if(this.lettersChangedFlag=i,this._mdf||this._isFirstFrame||i||this._hasMaskedPath&&this._pathData.m._mdf){
          this._isFirstFrame=!1;var s,r,a,n,o,l,c,p,d,u,x,g,f,y,m,b,E,_,k,P=this._moreOptions.alignment.v,M=this._animatorsData,j=this._textData,C=this.mHelper,D=this._renderType,R=this.renderedLetters.length,S=e.l;if(this._hasMaskedPath){
            if(k=this._pathData.m,!this._pathData.n||this._pathData._mdf){
              var V,N=k.v;for(this._pathData.r.v&&(N=N.reverse()),o={
                tLength:0,segments:[]
              },n=N._length-1,b=0,a=0;a<n;a+=1)V=bez.buildBezierData(N.v[a],N.v[a+1],[N.o[a][0]-N.v[a][0],N.o[a][1]-N.v[a][1]],[N.i[a+1][0]-N.v[a+1][0],N.i[a+1][1]-N.v[a+1][1]]),o.tLength+=V.segmentLength,o.segments.push(V),b+=V.segmentLength;a=n,k.v.c&&(V=bez.buildBezierData(N.v[a],N.v[0],[N.o[a][0]-N.v[a][0],N.o[a][1]-N.v[a][1]],[N.i[0][0]-N.v[0][0],N.i[0][1]-N.v[0][1]]),o.tLength+=V.segmentLength,o.segments.push(V),b+=V.segmentLength),this._pathData.pi=o
            }
            if(o=this._pathData.pi,l=this._pathData.f.v,x=0,u=1,p=0,d=!0,y=o.segments,l<0&&k.v.c)for(o.tLength<Math.abs(l)&&(l=-Math.abs(l)%o.tLength),u=(f=y[x=y.length-1].points).length-1;l<0;)l+=f[u].partialLength,(u-=1)<0&&(u=(f=y[x-=1].points).length-1);g=(f=y[x].points)[u-1],m=(c=f[u]).partialLength
          }
          n=S.length,s=0,r=0;var I,L,F,at,A,T=1.2*e.finalSize*.714,O=!0;F=M.length;var J,Y,B,U,q,it,W,G,X,Z,st,rt,ot=-1,K=l,yt=x,ct=u,bt=-1,vt="",Et=this.defaultPropsArray;if(e.j===2||e.j===1){
            var dt=0,jt=0,xt=e.j===2?-.5:-1,kt=0,St=!0;for(a=0;a<n;a+=1)if(S[a].n){
              for(dt&&(dt+=jt);kt<a;)S[kt].animatorJustifyOffset=dt,kt+=1;dt=0,St=!0
            }
            else{
              for(L=0;L<F;L+=1)(I=M[L].a).t.propType&&(St&&e.j===2&&(jt+=I.t.v*xt),(A=M[L].s.getMult(S[a].anIndexes[L],j.a[L].s.totalChars)).length?dt+=I.t.v*A[0]*xt:dt+=I.t.v*A*xt);St=!1
            }
            for(dt&&(dt+=jt);kt<a;)S[kt].animatorJustifyOffset=dt,kt+=1
          }
          for(a=0;a<n;a+=1){
            if(C.reset(),U=1,S[a].n)s=0,r+=e.yOffset,r+=O?1:0,l=K,O=!1,this._hasMaskedPath&&(u=ct,g=(f=y[x=yt].points)[u-1],m=(c=f[u]).partialLength,p=0),vt="",st="",X="",rt="",Et=this.defaultPropsArray;else{
              if(this._hasMaskedPath){
                if(bt!==S[a].line){
                  switch(e.j){
                    case 1:l+=b-e.lineWidths[S[a].line];break;case 2:l+=(b-e.lineWidths[S[a].line])/2
                  }
                  bt=S[a].line
                }
                ot!==S[a].ind&&(S[ot]&&(l+=S[ot].extra),l+=S[a].an/2,ot=S[a].ind),l+=P[0]*S[a].an*.005;var gt=0;for(L=0;L<F;L+=1)(I=M[L].a).p.propType&&((A=M[L].s.getMult(S[a].anIndexes[L],j.a[L].s.totalChars)).length?gt+=I.p.v[0]*A[0]:gt+=I.p.v[0]*A),I.a.propType&&((A=M[L].s.getMult(S[a].anIndexes[L],j.a[L].s.totalChars)).length?gt+=I.a.v[0]*A[0]:gt+=I.a.v[0]*A);for(d=!0,this._pathData.a.v&&(l=.5*S[0].an+(b-this._pathData.f.v-.5*S[0].an-.5*S[S.length-1].an)*ot/(n-1),l+=this._pathData.f.v);d;)p+m>=l+gt||!f?(E=(l+gt-p)/c.partialLength,Y=g.point[0]+(c.point[0]-g.point[0])*E,B=g.point[1]+(c.point[1]-g.point[1])*E,C.translate(-P[0]*S[a].an*.005,-P[1]*T*.01),d=!1):f&&(p+=c.partialLength,(u+=1)>=f.length&&(u=0,y[x+=1]?f=y[x].points:k.v.c?(u=0,f=y[x=0].points):(p-=c.partialLength,f=null)),f&&(g=c,m=(c=f[u]).partialLength));J=S[a].an/2-S[a].add,C.translate(-J,0,0)
              }
              else J=S[a].an/2-S[a].add,C.translate(-J,0,0),C.translate(-P[0]*S[a].an*.005,-P[1]*T*.01,0);for(L=0;L<F;L+=1)(I=M[L].a).t.propType&&(A=M[L].s.getMult(S[a].anIndexes[L],j.a[L].s.totalChars),s===0&&e.j===0||(this._hasMaskedPath?A.length?l+=I.t.v*A[0]:l+=I.t.v*A:A.length?s+=I.t.v*A[0]:s+=I.t.v*A));for(e.strokeWidthAnim&&(it=e.sw||0),e.strokeColorAnim&&(q=e.sc?[e.sc[0],e.sc[1],e.sc[2]]:[0,0,0]),e.fillColorAnim&&e.fc&&(W=[e.fc[0],e.fc[1],e.fc[2]]),L=0;L<F;L+=1)(I=M[L].a).a.propType&&((A=M[L].s.getMult(S[a].anIndexes[L],j.a[L].s.totalChars)).length?C.translate(-I.a.v[0]*A[0],-I.a.v[1]*A[1],I.a.v[2]*A[2]):C.translate(-I.a.v[0]*A,-I.a.v[1]*A,I.a.v[2]*A));for(L=0;L<F;L+=1)(I=M[L].a).s.propType&&((A=M[L].s.getMult(S[a].anIndexes[L],j.a[L].s.totalChars)).length?C.scale(1+(I.s.v[0]-1)*A[0],1+(I.s.v[1]-1)*A[1],1):C.scale(1+(I.s.v[0]-1)*A,1+(I.s.v[1]-1)*A,1));for(L=0;L<F;L+=1){
                if(I=M[L].a,A=M[L].s.getMult(S[a].anIndexes[L],j.a[L].s.totalChars),I.sk.propType&&(A.length?C.skewFromAxis(-I.sk.v*A[0],I.sa.v*A[1]):C.skewFromAxis(-I.sk.v*A,I.sa.v*A)),I.r.propType&&(A.length?C.rotateZ(-I.r.v*A[2]):C.rotateZ(-I.r.v*A)),I.ry.propType&&(A.length?C.rotateY(I.ry.v*A[1]):C.rotateY(I.ry.v*A)),I.rx.propType&&(A.length?C.rotateX(I.rx.v*A[0]):C.rotateX(I.rx.v*A)),I.o.propType&&(A.length?U+=(I.o.v*A[0]-U)*A[0]:U+=(I.o.v*A-U)*A),e.strokeWidthAnim&&I.sw.propType&&(A.length?it+=I.sw.v*A[0]:it+=I.sw.v*A),e.strokeColorAnim&&I.sc.propType)for(G=0;G<3;G+=1)A.length?q[G]+=(I.sc.v[G]-q[G])*A[0]:q[G]+=(I.sc.v[G]-q[G])*A;if(e.fillColorAnim&&e.fc){
                  if(I.fc.propType)for(G=0;G<3;G+=1)A.length?W[G]+=(I.fc.v[G]-W[G])*A[0]:W[G]+=(I.fc.v[G]-W[G])*A;I.fh.propType&&(W=A.length?addHueToRGB(W,I.fh.v*A[0]):addHueToRGB(W,I.fh.v*A)),I.fs.propType&&(W=A.length?addSaturationToRGB(W,I.fs.v*A[0]):addSaturationToRGB(W,I.fs.v*A)),I.fb.propType&&(W=A.length?addBrightnessToRGB(W,I.fb.v*A[0]):addBrightnessToRGB(W,I.fb.v*A))
                }
              }
              for(L=0;L<F;L+=1)(I=M[L].a).p.propType&&(A=M[L].s.getMult(S[a].anIndexes[L],j.a[L].s.totalChars),this._hasMaskedPath?A.length?C.translate(0,I.p.v[1]*A[0],-I.p.v[2]*A[1]):C.translate(0,I.p.v[1]*A,-I.p.v[2]*A):A.length?C.translate(I.p.v[0]*A[0],I.p.v[1]*A[1],-I.p.v[2]*A[2]):C.translate(I.p.v[0]*A,I.p.v[1]*A,-I.p.v[2]*A));if(e.strokeWidthAnim&&(X=it<0?0:it),e.strokeColorAnim&&(Z="rgb("+Math.round(255*q[0])+","+Math.round(255*q[1])+","+Math.round(255*q[2])+")"),e.fillColorAnim&&e.fc&&(st="rgb("+Math.round(255*W[0])+","+Math.round(255*W[1])+","+Math.round(255*W[2])+")"),this._hasMaskedPath){
                if(C.translate(0,-e.ls),C.translate(0,P[1]*T*.01+r,0),this._pathData.p.v){
                  _=(c.point[1]-g.point[1])/(c.point[0]-g.point[0]);var At=180*Math.atan(_)/Math.PI;c.point[0]<g.point[0]&&(At+=180),C.rotate(-At*Math.PI/180)
                }
                C.translate(Y,B,0),l-=P[0]*S[a].an*.005,S[a+1]&&ot!==S[a+1].ind&&(l+=S[a].an/2,l+=.001*e.tr*e.finalSize)
              }
              else{
                switch(C.translate(s,r,0),e.ps&&C.translate(e.ps[0],e.ps[1]+e.ascent,0),e.j){
                  case 1:C.translate(S[a].animatorJustifyOffset+e.justifyOffset+(e.boxWidth-e.lineWidths[S[a].line]),0,0);break;case 2:C.translate(S[a].animatorJustifyOffset+e.justifyOffset+(e.boxWidth-e.lineWidths[S[a].line])/2,0,0)
                }
                C.translate(0,-e.ls),C.translate(J,0,0),C.translate(P[0]*S[a].an*.005,P[1]*T*.01,0),s+=S[a].l+.001*e.tr*e.finalSize
              }
              D==="html"?vt=C.toCSS():D==="svg"?vt=C.to2dCSS():Et=[C.props[0],C.props[1],C.props[2],C.props[3],C.props[4],C.props[5],C.props[6],C.props[7],C.props[8],C.props[9],C.props[10],C.props[11],C.props[12],C.props[13],C.props[14],C.props[15]],rt=U
            }
            R<=a?(at=new LetterProps(rt,X,Z,st,vt,Et),this.renderedLetters.push(at),R+=1,this.lettersChangedFlag=!0):(at=this.renderedLetters[a],this.lettersChangedFlag=at.update(rt,X,Z,st,vt,Et)||this.lettersChangedFlag)
          }
        }
      },TextAnimatorProperty.prototype.getValue=function(){
        this._elem.globalData.frameId!==this._frameId&&(this._frameId=this._elem.globalData.frameId,this.iterateDynamicProperties())
      },TextAnimatorProperty.prototype.mHelper=new Matrix,TextAnimatorProperty.prototype.defaultPropsArray=[],extendPrototype([DynamicPropertyContainer],TextAnimatorProperty),ITextElement.prototype.initElement=function(e,i,s){
        this.lettersChangedFlag=!0,this.initFrame(),this.initBaseData(e,i,s),this.textProperty=new TextProperty(this,e.t,this.dynamicProperties),this.textAnimator=new TextAnimatorProperty(e.t,this.renderType,this),this.initTransform(e,i,s),this.initHierarchy(),this.initRenderable(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),this.createContent(),this.hide(),this.textAnimator.searchProperties(this.dynamicProperties)
      },ITextElement.prototype.prepareFrame=function(e){
        this._mdf=!1,this.prepareRenderableFrame(e),this.prepareProperties(e,this.isInRange)
      },ITextElement.prototype.createPathShape=function(e,i){
        var s,r,a=i.length,n="";for(s=0;s<a;s+=1)i[s].ty==="sh"&&(r=i[s].ks.k,n+=buildShapeString(r,r.i.length,!0,e));return n
      },ITextElement.prototype.updateDocumentData=function(e,i){
        this.textProperty.updateDocumentData(e,i)
      },ITextElement.prototype.canResizeFont=function(e){
        this.textProperty.canResizeFont(e)
      },ITextElement.prototype.setMinimumFontSize=function(e){
        this.textProperty.setMinimumFontSize(e)
      },ITextElement.prototype.applyTextPropertiesToMatrix=function(e,i,s,r,a){
        switch(e.ps&&i.translate(e.ps[0],e.ps[1]+e.ascent,0),i.translate(0,-e.ls,0),e.j){
          case 1:i.translate(e.justifyOffset+(e.boxWidth-e.lineWidths[s]),0,0);break;case 2:i.translate(e.justifyOffset+(e.boxWidth-e.lineWidths[s])/2,0,0)
        }
        i.translate(r,a,0)
      },ITextElement.prototype.buildColor=function(e){
        return"rgb("+Math.round(255*e[0])+","+Math.round(255*e[1])+","+Math.round(255*e[2])+")"
      },ITextElement.prototype.emptyProp=new LetterProps,ITextElement.prototype.destroy=function(){
        
      },ITextElement.prototype.validateText=function(){
        (this.textProperty._mdf||this.textProperty._isFirstFrame)&&(this.buildNewText(),this.textProperty._isFirstFrame=!1,this.textProperty._mdf=!1)
      };var emptyShapeData={
        shapes:[]
      };function SVGTextLottieElement(e,i,s){
        this.textSpans=[],this.renderType="svg",this.initElement(e,i,s)
      }
      function ISolidElement(e,i,s){
        this.initElement(e,i,s)
      }
      function NullElement(e,i,s){
        this.initFrame(),this.initBaseData(e,i,s),this.initFrame(),this.initTransform(e,i,s),this.initHierarchy()
      }
      function SVGRendererBase(){
        
      }
      function ICompElement(){
        
      }
      function SVGCompElement(e,i,s){
        this.layers=e.layers,this.supports3d=!0,this.completeLayers=!1,this.pendingElements=[],this.elements=this.layers?createSizedArray(this.layers.length):[],this.initElement(e,i,s),this.tm=e.tm?PropertyFactory.getProp(this,e.tm,0,i.frameRate,this):{
          _placeholder:!0
        }
      }
      function SVGRenderer(e,i){
        this.animationItem=e,this.layers=null,this.renderedFrame=-1,this.svgElement=createNS("svg");var s="";if(i&&i.title){
          var r=createNS("title"),a=createElementID();r.setAttribute("id",a),r.textContent=i.title,this.svgElement.appendChild(r),s+=a
        }
        if(i&&i.description){
          var n=createNS("desc"),o=createElementID();n.setAttribute("id",o),n.textContent=i.description,this.svgElement.appendChild(n),s+=" "+o
        }
        s&&this.svgElement.setAttribute("aria-labelledby",s);var l=createNS("defs");this.svgElement.appendChild(l);var c=createNS("g");this.svgElement.appendChild(c),this.layerElement=c,this.renderConfig={
          preserveAspectRatio:i&&i.preserveAspectRatio||"xMidYMid meet",imagePreserveAspectRatio:i&&i.imagePreserveAspectRatio||"xMidYMid slice",contentVisibility:i&&i.contentVisibility||"visible",progressiveLoad:i&&i.progressiveLoad||!1,hideOnTransparent:!(i&&i.hideOnTransparent===!1),viewBoxOnly:i&&i.viewBoxOnly||!1,viewBoxSize:i&&i.viewBoxSize||!1,className:i&&i.className||"",id:i&&i.id||"",focusable:i&&i.focusable,filterSize:{
            width:i&&i.filterSize&&i.filterSize.width||"100%",height:i&&i.filterSize&&i.filterSize.height||"100%",x:i&&i.filterSize&&i.filterSize.x||"0%",y:i&&i.filterSize&&i.filterSize.y||"0%"
          },width:i&&i.width,height:i&&i.height,runExpressions:!i||i.runExpressions===void 0||i.runExpressions
        },this.globalData={
          _mdf:!1,frameNum:-1,defs:l,renderConfig:this.renderConfig
        },this.elements=[],this.pendingElements=[],this.destroyed=!1,this.rendererType="svg"
      }
      function ShapeTransformManager(){
        this.sequences={
          
        },this.sequenceList=[],this.transform_key_count=0
      }
      extendPrototype([BaseElement,TransformElement,SVGBaseElement,HierarchyElement,FrameElement,RenderableDOMElement,ITextElement],SVGTextLottieElement),SVGTextLottieElement.prototype.createContent=function(){
        this.data.singleShape&&!this.globalData.fontManager.chars&&(this.textContainer=createNS("text"))
      },SVGTextLottieElement.prototype.buildTextContents=function(e){
        for(var i=0,s=e.length,r=[],a="";i<s;)e[i]==="\r"||e[i]===""?(r.push(a),a=""):a+=e[i],i+=1;return r.push(a),r
      },SVGTextLottieElement.prototype.buildShapeData=function(e,i){
        if(e.shapes&&e.shapes.length){
          var s=e.shapes[0];if(s.it){
            var r=s.it[s.it.length-1];r.s&&(r.s.k[0]=i,r.s.k[1]=i)
          }
        }
        return e
      },SVGTextLottieElement.prototype.buildNewText=function(){
        var e,i;this.addDynamicProperty(this);var s=this.textProperty.currentData;this.renderedLetters=createSizedArray(s?s.l.length:0),s.fc?this.layerElement.setAttribute("fill",this.buildColor(s.fc)):this.layerElement.setAttribute("fill","rgba(0,0,0,0)"),s.sc&&(this.layerElement.setAttribute("stroke",this.buildColor(s.sc)),this.layerElement.setAttribute("stroke-width",s.sw)),this.layerElement.setAttribute("font-size",s.finalSize);var r=this.globalData.fontManager.getFontByName(s.f);if(r.fClass)this.layerElement.setAttribute("class",r.fClass);else{
          this.layerElement.setAttribute("font-family",r.fFamily);var a=s.fWeight,n=s.fStyle;this.layerElement.setAttribute("font-style",n),this.layerElement.setAttribute("font-weight",a)
        }
        this.layerElement.setAttribute("aria-label",s.t);var o,l=s.l||[],c=!!this.globalData.fontManager.chars;i=l.length;var p=this.mHelper,d=this.data.singleShape,u=0,x=0,g=!0,f=.001*s.tr*s.finalSize;if(!d||c||s.sz){
          var y,m=this.textSpans.length;for(e=0;e<i;e+=1){
            if(this.textSpans[e]||(this.textSpans[e]={
              span:null,childSpan:null,glyph:null
            }),!c||!d||e===0){
              if(o=m>e?this.textSpans[e].span:createNS(c?"g":"text"),m<=e){
                if(o.setAttribute("stroke-linecap","butt"),o.setAttribute("stroke-linejoin","round"),o.setAttribute("stroke-miterlimit","4"),this.textSpans[e].span=o,c){
                  var b=createNS("g");o.appendChild(b),this.textSpans[e].childSpan=b
                }
                this.textSpans[e].span=o,this.layerElement.appendChild(o)
              }
              o.style.display="inherit"
            }
            if(p.reset(),d&&(l[e].n&&(u=-f,x+=s.yOffset,x+=g?1:0,g=!1),this.applyTextPropertiesToMatrix(s,p,l[e].line,u,x),u+=l[e].l||0,u+=f),c){
              var E;if((y=this.globalData.fontManager.getCharData(s.finalText[e],r.fStyle,this.globalData.fontManager.getFontByName(s.f).fFamily)).t===1)E=new SVGCompElement(y.data,this.globalData,this);else{
                var _=emptyShapeData;y.data&&y.data.shapes&&(_=this.buildShapeData(y.data,s.finalSize)),E=new SVGShapeElement(_,this.globalData,this)
              }
              if(this.textSpans[e].glyph){
                var k=this.textSpans[e].glyph;this.textSpans[e].childSpan.removeChild(k.layerElement),k.destroy()
              }
              this.textSpans[e].glyph=E,E._debug=!0,E.prepareFrame(0),E.renderFrame(),this.textSpans[e].childSpan.appendChild(E.layerElement),y.t===1&&this.textSpans[e].childSpan.setAttribute("transform","scale("+s.finalSize/100+","+s.finalSize/100+")")
            }
            else d&&o.setAttribute("transform","translate("+p.props[12]+","+p.props[13]+")"),o.textContent=l[e].val,o.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve")
          }
          d&&o&&o.setAttribute("d","")
        }
        else{
          var P=this.textContainer,M="start";switch(s.j){
            case 1:M="end";break;case 2:M="middle";break;default:M="start"
          }
          P.setAttribute("text-anchor",M),P.setAttribute("letter-spacing",f);var j=this.buildTextContents(s.finalText);for(i=j.length,x=s.ps?s.ps[1]+s.ascent:0,e=0;e<i;e+=1)(o=this.textSpans[e].span||createNS("tspan")).textContent=j[e],o.setAttribute("x",0),o.setAttribute("y",x),o.style.display="inherit",P.appendChild(o),this.textSpans[e]||(this.textSpans[e]={
            span:null,glyph:null
          }),this.textSpans[e].span=o,x+=s.finalLineHeight;this.layerElement.appendChild(P)
        }
        for(;e<this.textSpans.length;)this.textSpans[e].span.style.display="none",e+=1;this._sizeChanged=!0
      },SVGTextLottieElement.prototype.sourceRectAtTime=function(){
        if(this.prepareFrame(this.comp.renderedFrame-this.data.st),this.renderInnerContent(),this._sizeChanged){
          this._sizeChanged=!1;var e=this.layerElement.getBBox();this.bbox={
            top:e.y,left:e.x,width:e.width,height:e.height
          }
        }
        return this.bbox
      },SVGTextLottieElement.prototype.getValue=function(){
        var e,i,s=this.textSpans.length;for(this.renderedFrame=this.comp.renderedFrame,e=0;e<s;e+=1)(i=this.textSpans[e].glyph)&&(i.prepareFrame(this.comp.renderedFrame-this.data.st),i._mdf&&(this._mdf=!0))
      },SVGTextLottieElement.prototype.renderInnerContent=function(){
        if(this.validateText(),(!this.data.singleShape||this._mdf)&&(this.textAnimator.getMeasures(this.textProperty.currentData,this.lettersChangedFlag),this.lettersChangedFlag||this.textAnimator.lettersChangedFlag)){
          var e,i;this._sizeChanged=!0;var s,r,a,n=this.textAnimator.renderedLetters,o=this.textProperty.currentData.l;for(i=o.length,e=0;e<i;e+=1)o[e].n||(s=n[e],r=this.textSpans[e].span,(a=this.textSpans[e].glyph)&&a.renderFrame(),s._mdf.m&&r.setAttribute("transform",s.m),s._mdf.o&&r.setAttribute("opacity",s.o),s._mdf.sw&&r.setAttribute("stroke-width",s.sw),s._mdf.sc&&r.setAttribute("stroke",s.sc),s._mdf.fc&&r.setAttribute("fill",s.fc))
        }
      },extendPrototype([IImageElement],ISolidElement),ISolidElement.prototype.createContent=function(){
        var e=createNS("rect");e.setAttribute("width",this.data.sw),e.setAttribute("height",this.data.sh),e.setAttribute("fill",this.data.sc),this.layerElement.appendChild(e)
      },NullElement.prototype.prepareFrame=function(e){
        this.prepareProperties(e,!0)
      },NullElement.prototype.renderFrame=function(){
        
      },NullElement.prototype.getBaseElement=function(){
        return null
      },NullElement.prototype.destroy=function(){
        
      },NullElement.prototype.sourceRectAtTime=function(){
        
      },NullElement.prototype.hide=function(){
        
      },extendPrototype([BaseElement,TransformElement,HierarchyElement,FrameElement],NullElement),extendPrototype([BaseRenderer],SVGRendererBase),SVGRendererBase.prototype.createNull=function(e){
        return new NullElement(e,this.globalData,this)
      },SVGRendererBase.prototype.createShape=function(e){
        return new SVGShapeElement(e,this.globalData,this)
      },SVGRendererBase.prototype.createText=function(e){
        return new SVGTextLottieElement(e,this.globalData,this)
      },SVGRendererBase.prototype.createImage=function(e){
        return new IImageElement(e,this.globalData,this)
      },SVGRendererBase.prototype.createSolid=function(e){
        return new ISolidElement(e,this.globalData,this)
      },SVGRendererBase.prototype.configAnimation=function(e){
        this.svgElement.setAttribute("xmlns","http://www.w3.org/2000/svg"),this.svgElement.setAttribute("xmlns:xlink","http://www.w3.org/1999/xlink"),this.renderConfig.viewBoxSize?this.svgElement.setAttribute("viewBox",this.renderConfig.viewBoxSize):this.svgElement.setAttribute("viewBox","0 0 "+e.w+" "+e.h),this.renderConfig.viewBoxOnly||(this.svgElement.setAttribute("width",e.w),this.svgElement.setAttribute("height",e.h),this.svgElement.style.width="100%",this.svgElement.style.height="100%",this.svgElement.style.transform="translate3d(0,0,0)",this.svgElement.style.contentVisibility=this.renderConfig.contentVisibility),this.renderConfig.width&&this.svgElement.setAttribute("width",this.renderConfig.width),this.renderConfig.height&&this.svgElement.setAttribute("height",this.renderConfig.height),this.renderConfig.className&&this.svgElement.setAttribute("class",this.renderConfig.className),this.renderConfig.id&&this.svgElement.setAttribute("id",this.renderConfig.id),this.renderConfig.focusable!==void 0&&this.svgElement.setAttribute("focusable",this.renderConfig.focusable),this.svgElement.setAttribute("preserveAspectRatio",this.renderConfig.preserveAspectRatio),this.animationItem.wrapper.appendChild(this.svgElement);var i=this.globalData.defs;this.setupGlobalData(e,i),this.globalData.progressiveLoad=this.renderConfig.progressiveLoad,this.data=e;var s=createNS("clipPath"),r=createNS("rect");r.setAttribute("width",e.w),r.setAttribute("height",e.h),r.setAttribute("x",0),r.setAttribute("y",0);var a=createElementID();s.setAttribute("id",a),s.appendChild(r),this.layerElement.setAttribute("clip-path","url("+getLocationHref()+"#"+a+")"),i.appendChild(s),this.layers=e.layers,this.elements=createSizedArray(e.layers.length)
      },SVGRendererBase.prototype.destroy=function(){
        var e;this.animationItem.wrapper&&(this.animationItem.wrapper.innerText=""),this.layerElement=null,this.globalData.defs=null;var i=this.layers?this.layers.length:0;for(e=0;e<i;e+=1)this.elements[e]&&this.elements[e].destroy&&this.elements[e].destroy();this.elements.length=0,this.destroyed=!0,this.animationItem=null
      },SVGRendererBase.prototype.updateContainerSize=function(){
        
      },SVGRendererBase.prototype.findIndexByInd=function(e){
        var i=0,s=this.layers.length;for(i=0;i<s;i+=1)if(this.layers[i].ind===e)return i;return-1
      },SVGRendererBase.prototype.buildItem=function(e){
        var i=this.elements;if(!i[e]&&this.layers[e].ty!==99){
          i[e]=!0;var s=this.createItem(this.layers[e]);if(i[e]=s,getExpressionsPlugin()&&(this.layers[e].ty===0&&this.globalData.projectInterface.registerComposition(s),s.initExpressions()),this.appendElementInPos(s,e),this.layers[e].tt){
            var r="tp"in this.layers[e]?this.findIndexByInd(this.layers[e].tp):e-1;if(r===-1)return;if(this.elements[r]&&this.elements[r]!==!0){
              var a=i[r].getMatte(this.layers[e].tt);s.setMatte(a)
            }
            else this.buildItem(r),this.addPendingElement(s)
          }
        }
      },SVGRendererBase.prototype.checkPendingElements=function(){
        for(;this.pendingElements.length;){
          var e=this.pendingElements.pop();if(e.checkParenting(),e.data.tt)for(var i=0,s=this.elements.length;i<s;){
            if(this.elements[i]===e){
              var r="tp"in e.data?this.findIndexByInd(e.data.tp):i-1,a=this.elements[r].getMatte(this.layers[i].tt);e.setMatte(a);break
            }
            i+=1
          }
        }
      },SVGRendererBase.prototype.renderFrame=function(e){
        if(this.renderedFrame!==e&&!this.destroyed){
          var i;e===null?e=this.renderedFrame:this.renderedFrame=e,this.globalData.frameNum=e,this.globalData.frameId+=1,this.globalData.projectInterface.currentFrame=e,this.globalData._mdf=!1;var s=this.layers.length;for(this.completeLayers||this.checkLayers(e),i=s-1;i>=0;i-=1)(this.completeLayers||this.elements[i])&&this.elements[i].prepareFrame(e-this.layers[i].st);if(this.globalData._mdf)for(i=0;i<s;i+=1)(this.completeLayers||this.elements[i])&&this.elements[i].renderFrame()
        }
      },SVGRendererBase.prototype.appendElementInPos=function(e,i){
        var s=e.getBaseElement();if(s){
          for(var r,a=0;a<i;)this.elements[a]&&this.elements[a]!==!0&&this.elements[a].getBaseElement()&&(r=this.elements[a].getBaseElement()),a+=1;r?this.layerElement.insertBefore(s,r):this.layerElement.appendChild(s)
        }
      },SVGRendererBase.prototype.hide=function(){
        this.layerElement.style.display="none"
      },SVGRendererBase.prototype.show=function(){
        this.layerElement.style.display="block"
      },extendPrototype([BaseElement,TransformElement,HierarchyElement,FrameElement,RenderableDOMElement],ICompElement),ICompElement.prototype.initElement=function(e,i,s){
        this.initFrame(),this.initBaseData(e,i,s),this.initTransform(e,i,s),this.initRenderable(),this.initHierarchy(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),!this.data.xt&&i.progressiveLoad||this.buildAllItems(),this.hide()
      },ICompElement.prototype.prepareFrame=function(e){
        if(this._mdf=!1,this.prepareRenderableFrame(e),this.prepareProperties(e,this.isInRange),this.isInRange||this.data.xt){
          if(this.tm._placeholder)this.renderedFrame=e/this.data.sr;else{
            var i=this.tm.v;i===this.data.op&&(i=this.data.op-1),this.renderedFrame=i
          }
          var s,r=this.elements.length;for(this.completeLayers||this.checkLayers(this.renderedFrame),s=r-1;s>=0;s-=1)(this.completeLayers||this.elements[s])&&(this.elements[s].prepareFrame(this.renderedFrame-this.layers[s].st),this.elements[s]._mdf&&(this._mdf=!0))
        }
      },ICompElement.prototype.renderInnerContent=function(){
        var e,i=this.layers.length;for(e=0;e<i;e+=1)(this.completeLayers||this.elements[e])&&this.elements[e].renderFrame()
      },ICompElement.prototype.setElements=function(e){
        this.elements=e
      },ICompElement.prototype.getElements=function(){
        return this.elements
      },ICompElement.prototype.destroyElements=function(){
        var e,i=this.layers.length;for(e=0;e<i;e+=1)this.elements[e]&&this.elements[e].destroy()
      },ICompElement.prototype.destroy=function(){
        this.destroyElements(),this.destroyBaseElement()
      },extendPrototype([SVGRendererBase,ICompElement,SVGBaseElement],SVGCompElement),SVGCompElement.prototype.createComp=function(e){
        return new SVGCompElement(e,this.globalData,this)
      },extendPrototype([SVGRendererBase],SVGRenderer),SVGRenderer.prototype.createComp=function(e){
        return new SVGCompElement(e,this.globalData,this)
      },ShapeTransformManager.prototype={
        addTransformSequence:function(e){
          var i,s=e.length,r="_";for(i=0;i<s;i+=1)r+=e[i].transform.key+"_";var a=this.sequences[r];return a||(a={
            transforms:[].concat(e),finalTransform:new Matrix,_mdf:!1
          },this.sequences[r]=a,this.sequenceList.push(a)),a
        },processSequence:function(e,i){
          for(var s=0,r=e.transforms.length,a=i;s<r&&!i;){
            if(e.transforms[s].transform.mProps._mdf){
              a=!0;break
            }
            s+=1
          }
          if(a)for(e.finalTransform.reset(),s=r-1;s>=0;s-=1)e.finalTransform.multiply(e.transforms[s].transform.mProps.v);e._mdf=a
        },processSequences:function(e){
          var i,s=this.sequenceList.length;for(i=0;i<s;i+=1)this.processSequence(this.sequenceList[i],e)
        },getNewKey:function(){
          return this.transform_key_count+=1,"_"+this.transform_key_count
        }
      };var lumaLoader=function(){
        var e="__lottie_element_luma_buffer",i=null,s=null,r=null;function a(){
          var n,o,l;i||(n=createNS("svg"),o=createNS("filter"),l=createNS("feColorMatrix"),o.setAttribute("id",e),l.setAttribute("type","matrix"),l.setAttribute("color-interpolation-filters","sRGB"),l.setAttribute("values","0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0"),o.appendChild(l),n.appendChild(o),n.setAttribute("id",e+"_svg"),featureSupport.svgLumaHidden&&(n.style.display="none"),r=n,document.body.appendChild(r),i=createTag("canvas"),(s=i.getContext("2d")).filter="url(#"+e+")",s.fillStyle="rgba(0,0,0,0)",s.fillRect(0,0,1,1))
        }
        return{
          load:a,get:function(n){
            return i||a(),i.width=n.width,i.height=n.height,s.filter="url(#"+e+")",i
          }
        }
      };function createCanvas(e,i){
        if(featureSupport.offscreenCanvas)return new OffscreenCanvas(e,i);var s=createTag("canvas");return s.width=e,s.height=i,s
      }
      var assetLoader={
        loadLumaCanvas:lumaLoader.load,getLumaCanvas:lumaLoader.get,createCanvas
      },registeredEffects={
        
      };function CVEffects(e){
        var i,s,r=e.data.ef?e.data.ef.length:0;for(this.filters=[],i=0;i<r;i+=1){
          s=null;var a=e.data.ef[i].ty;registeredEffects[a]&&(s=new registeredEffects[a].effect(e.effectsManager.effectElements[i],e)),s&&this.filters.push(s)
        }
        this.filters.length&&e.addRenderableComponent(this)
      }
      function registerEffect(e,i){
        registeredEffects[e]={
          effect:i
        }
      }
      function CVMaskElement(e,i){
        var s;this.data=e,this.element=i,this.masksProperties=this.data.masksProperties||[],this.viewData=createSizedArray(this.masksProperties.length);var r=this.masksProperties.length,a=!1;for(s=0;s<r;s+=1)this.masksProperties[s].mode!=="n"&&(a=!0),this.viewData[s]=ShapePropertyFactory.getShapeProp(this.element,this.masksProperties[s],3);this.hasMasks=a,a&&this.element.addRenderableComponent(this)
      }
      function CVBaseElement(){
        
      }
      CVEffects.prototype.renderFrame=function(e){
        var i,s=this.filters.length;for(i=0;i<s;i+=1)this.filters[i].renderFrame(e)
      },CVEffects.prototype.getEffects=function(e){
        var i,s=this.filters.length,r=[];for(i=0;i<s;i+=1)this.filters[i].type===e&&r.push(this.filters[i]);return r
      },CVMaskElement.prototype.renderFrame=function(){
        if(this.hasMasks){
          var e,i,s,r,a=this.element.finalTransform.mat,n=this.element.canvasContext,o=this.masksProperties.length;for(n.beginPath(),e=0;e<o;e+=1)if(this.masksProperties[e].mode!=="n"){
            var l;this.masksProperties[e].inv&&(n.moveTo(0,0),n.lineTo(this.element.globalData.compSize.w,0),n.lineTo(this.element.globalData.compSize.w,this.element.globalData.compSize.h),n.lineTo(0,this.element.globalData.compSize.h),n.lineTo(0,0)),r=this.viewData[e].v,i=a.applyToPointArray(r.v[0][0],r.v[0][1],0),n.moveTo(i[0],i[1]);var c=r._length;for(l=1;l<c;l+=1)s=a.applyToTriplePoints(r.o[l-1],r.i[l],r.v[l]),n.bezierCurveTo(s[0],s[1],s[2],s[3],s[4],s[5]);s=a.applyToTriplePoints(r.o[l-1],r.i[0],r.v[0]),n.bezierCurveTo(s[0],s[1],s[2],s[3],s[4],s[5])
          }
          this.element.globalData.renderer.save(!0),n.clip()
        }
      },CVMaskElement.prototype.getMaskProperty=MaskElement.prototype.getMaskProperty,CVMaskElement.prototype.destroy=function(){
        this.element=null
      };var operationsMap={
        1:"source-in",2:"source-out",3:"source-in",4:"source-out"
      };function CVShapeData(e,i,s,r){
        this.styledShapes=[],this.tr=[0,0,0,0,0,0];var a,n=4;i.ty==="rc"?n=5:i.ty==="el"?n=6:i.ty==="sr"&&(n=7),this.sh=ShapePropertyFactory.getShapeProp(e,i,n,e);var o,l=s.length;for(a=0;a<l;a+=1)s[a].closed||(o={
          transforms:r.addTransformSequence(s[a].transforms),trNodes:[]
        },this.styledShapes.push(o),s[a].elements.push(o))
      }
      function CVShapeElement(e,i,s){
        this.shapes=[],this.shapesData=e.shapes,this.stylesList=[],this.itemsData=[],this.prevViewData=[],this.shapeModifiers=[],this.processedElements=[],this.transformsManager=new ShapeTransformManager,this.initElement(e,i,s)
      }
      function CVTextElement(e,i,s){
        this.textSpans=[],this.yOffset=0,this.fillColorAnim=!1,this.strokeColorAnim=!1,this.strokeWidthAnim=!1,this.stroke=!1,this.fill=!1,this.justifyOffset=0,this.currentRender=null,this.renderType="canvas",this.values={
          fill:"rgba(0,0,0,0)",stroke:"rgba(0,0,0,0)",sWidth:0,fValue:""
        },this.initElement(e,i,s)
      }
      function CVImageElement(e,i,s){
        this.assetData=i.getAssetData(e.refId),this.img=i.imageLoader.getAsset(this.assetData),this.initElement(e,i,s)
      }
      function CVSolidElement(e,i,s){
        this.initElement(e,i,s)
      }
      function CanvasRendererBase(){
        
      }
      function CanvasContext(){
        this.opacity=-1,this.transform=createTypedArray("float32",16),this.fillStyle="",this.strokeStyle="",this.lineWidth="",this.lineCap="",this.lineJoin="",this.miterLimit="",this.id=Math.random()
      }
      function CVContextData(){
        var e;for(this.stack=[],this.cArrPos=0,this.cTr=new Matrix,e=0;e<15;e+=1){
          var i=new CanvasContext;this.stack[e]=i
        }
        this._length=15,this.nativeContext=null,this.transformMat=new Matrix,this.currentOpacity=1,this.currentFillStyle="",this.appliedFillStyle="",this.currentStrokeStyle="",this.appliedStrokeStyle="",this.currentLineWidth="",this.appliedLineWidth="",this.currentLineCap="",this.appliedLineCap="",this.currentLineJoin="",this.appliedLineJoin="",this.appliedMiterLimit="",this.currentMiterLimit=""
      }
      function CVCompElement(e,i,s){
        this.completeLayers=!1,this.layers=e.layers,this.pendingElements=[],this.elements=createSizedArray(this.layers.length),this.initElement(e,i,s),this.tm=e.tm?PropertyFactory.getProp(this,e.tm,0,i.frameRate,this):{
          _placeholder:!0
        }
      }
      function CanvasRenderer(e,i){
        this.animationItem=e,this.renderConfig={
          clearCanvas:!i||i.clearCanvas===void 0||i.clearCanvas,context:i&&i.context||null,progressiveLoad:i&&i.progressiveLoad||!1,preserveAspectRatio:i&&i.preserveAspectRatio||"xMidYMid meet",imagePreserveAspectRatio:i&&i.imagePreserveAspectRatio||"xMidYMid slice",contentVisibility:i&&i.contentVisibility||"visible",className:i&&i.className||"",id:i&&i.id||"",runExpressions:!i||i.runExpressions===void 0||i.runExpressions
        },this.renderConfig.dpr=i&&i.dpr||1,this.animationItem.wrapper&&(this.renderConfig.dpr=i&&i.dpr||window.devicePixelRatio||1),this.renderedFrame=-1,this.globalData={
          frameNum:-1,_mdf:!1,renderConfig:this.renderConfig,currentGlobalAlpha:-1
        },this.contextData=new CVContextData,this.elements=[],this.pendingElements=[],this.transformMat=new Matrix,this.completeLayers=!1,this.rendererType="canvas",this.renderConfig.clearCanvas&&(this.ctxTransform=this.contextData.transform.bind(this.contextData),this.ctxOpacity=this.contextData.opacity.bind(this.contextData),this.ctxFillStyle=this.contextData.fillStyle.bind(this.contextData),this.ctxStrokeStyle=this.contextData.strokeStyle.bind(this.contextData),this.ctxLineWidth=this.contextData.lineWidth.bind(this.contextData),this.ctxLineCap=this.contextData.lineCap.bind(this.contextData),this.ctxLineJoin=this.contextData.lineJoin.bind(this.contextData),this.ctxMiterLimit=this.contextData.miterLimit.bind(this.contextData),this.ctxFill=this.contextData.fill.bind(this.contextData),this.ctxFillRect=this.contextData.fillRect.bind(this.contextData),this.ctxStroke=this.contextData.stroke.bind(this.contextData),this.save=this.contextData.save.bind(this.contextData))
      }
      function HBaseElement(){
        
      }
      function HSolidElement(e,i,s){
        this.initElement(e,i,s)
      }
      function HShapeElement(e,i,s){
        this.shapes=[],this.shapesData=e.shapes,this.stylesList=[],this.shapeModifiers=[],this.itemsData=[],this.processedElements=[],this.animatedContents=[],this.shapesContainer=createNS("g"),this.initElement(e,i,s),this.prevViewData=[],this.currentBBox={
          x:999999,y:-999999,h:0,w:0
        }
      }
      function HTextElement(e,i,s){
        this.textSpans=[],this.textPaths=[],this.currentBBox={
          x:999999,y:-999999,h:0,w:0
        },this.renderType="svg",this.isMasked=!1,this.initElement(e,i,s)
      }
      function HCameraElement(e,i,s){
        this.initFrame(),this.initBaseData(e,i,s),this.initHierarchy();var r=PropertyFactory.getProp;if(this.pe=r(this,e.pe,0,0,this),e.ks.p.s?(this.px=r(this,e.ks.p.x,1,0,this),this.py=r(this,e.ks.p.y,1,0,this),this.pz=r(this,e.ks.p.z,1,0,this)):this.p=r(this,e.ks.p,1,0,this),e.ks.a&&(this.a=r(this,e.ks.a,1,0,this)),e.ks.or.k.length&&e.ks.or.k[0].to){
          var a,n=e.ks.or.k.length;for(a=0;a<n;a+=1)e.ks.or.k[a].to=null,e.ks.or.k[a].ti=null
        }
        this.or=r(this,e.ks.or,1,degToRads,this),this.or.sh=!0,this.rx=r(this,e.ks.rx,0,degToRads,this),this.ry=r(this,e.ks.ry,0,degToRads,this),this.rz=r(this,e.ks.rz,0,degToRads,this),this.mat=new Matrix,this._prevMat=new Matrix,this._isFirstFrame=!0,this.finalTransform={
          mProp:this
        }
      }
      function HImageElement(e,i,s){
        this.assetData=i.getAssetData(e.refId),this.initElement(e,i,s)
      }
      function HybridRendererBase(e,i){
        this.animationItem=e,this.layers=null,this.renderedFrame=-1,this.renderConfig={
          className:i&&i.className||"",imagePreserveAspectRatio:i&&i.imagePreserveAspectRatio||"xMidYMid slice",hideOnTransparent:!(i&&i.hideOnTransparent===!1),filterSize:{
            width:i&&i.filterSize&&i.filterSize.width||"400%",height:i&&i.filterSize&&i.filterSize.height||"400%",x:i&&i.filterSize&&i.filterSize.x||"-100%",y:i&&i.filterSize&&i.filterSize.y||"-100%"
          }
        },this.globalData={
          _mdf:!1,frameNum:-1,renderConfig:this.renderConfig
        },this.pendingElements=[],this.elements=[],this.threeDElements=[],this.destroyed=!1,this.camera=null,this.supports3d=!0,this.rendererType="html"
      }
      function HCompElement(e,i,s){
        this.layers=e.layers,this.supports3d=!e.hasMask,this.completeLayers=!1,this.pendingElements=[],this.elements=this.layers?createSizedArray(this.layers.length):[],this.initElement(e,i,s),this.tm=e.tm?PropertyFactory.getProp(this,e.tm,0,i.frameRate,this):{
          _placeholder:!0
        }
      }
      function HybridRenderer(e,i){
        this.animationItem=e,this.layers=null,this.renderedFrame=-1,this.renderConfig={
          className:i&&i.className||"",imagePreserveAspectRatio:i&&i.imagePreserveAspectRatio||"xMidYMid slice",hideOnTransparent:!(i&&i.hideOnTransparent===!1),filterSize:{
            width:i&&i.filterSize&&i.filterSize.width||"400%",height:i&&i.filterSize&&i.filterSize.height||"400%",x:i&&i.filterSize&&i.filterSize.x||"-100%",y:i&&i.filterSize&&i.filterSize.y||"-100%"
          },runExpressions:!i||i.runExpressions===void 0||i.runExpressions
        },this.globalData={
          _mdf:!1,frameNum:-1,renderConfig:this.renderConfig
        },this.pendingElements=[],this.elements=[],this.threeDElements=[],this.destroyed=!1,this.camera=null,this.supports3d=!0,this.rendererType="html"
      }
      CVBaseElement.prototype={
        createElements:function(){
          
        },initRendererElement:function(){
          
        },createContainerElements:function(){
          if(this.data.tt>=1){
            this.buffers=[];var e=this.globalData.canvasContext,i=assetLoader.createCanvas(e.canvas.width,e.canvas.height);this.buffers.push(i);var s=assetLoader.createCanvas(e.canvas.width,e.canvas.height);this.buffers.push(s),this.data.tt>=3&&!document._isProxy&&assetLoader.loadLumaCanvas()
          }
          this.canvasContext=this.globalData.canvasContext,this.transformCanvas=this.globalData.transformCanvas,this.renderableEffectsManager=new CVEffects(this),this.searchEffectTransforms()
        },createContent:function(){
          
        },setBlendMode:function(){
          var e=this.globalData;if(e.blendMode!==this.data.bm){
            e.blendMode=this.data.bm;var i=getBlendMode(this.data.bm);e.canvasContext.globalCompositeOperation=i
          }
        },createRenderableComponents:function(){
          this.maskManager=new CVMaskElement(this.data,this),this.transformEffects=this.renderableEffectsManager.getEffects(effectTypes.TRANSFORM_EFFECT)
        },hideElement:function(){
          this.hidden||this.isInRange&&!this.isTransparent||(this.hidden=!0)
        },showElement:function(){
          this.isInRange&&!this.isTransparent&&(this.hidden=!1,this._isFirstFrame=!0,this.maskManager._isFirstFrame=!0)
        },clearCanvas:function(e){
          e.clearRect(this.transformCanvas.tx,this.transformCanvas.ty,this.transformCanvas.w*this.transformCanvas.sx,this.transformCanvas.h*this.transformCanvas.sy)
        },prepareLayer:function(){
          if(this.data.tt>=1){
            var e=this.buffers[0].getContext("2d");this.clearCanvas(e),e.drawImage(this.canvasContext.canvas,0,0),this.currentTransform=this.canvasContext.getTransform(),this.canvasContext.setTransform(1,0,0,1,0,0),this.clearCanvas(this.canvasContext),this.canvasContext.setTransform(this.currentTransform)
          }
        },exitLayer:function(){
          if(this.data.tt>=1){
            var e=this.buffers[1],i=e.getContext("2d");if(this.clearCanvas(i),i.drawImage(this.canvasContext.canvas,0,0),this.canvasContext.setTransform(1,0,0,1,0,0),this.clearCanvas(this.canvasContext),this.canvasContext.setTransform(this.currentTransform),this.comp.getElementById("tp"in this.data?this.data.tp:this.data.ind-1).renderFrame(!0),this.canvasContext.setTransform(1,0,0,1,0,0),this.data.tt>=3&&!document._isProxy){
              var s=assetLoader.getLumaCanvas(this.canvasContext.canvas);s.getContext("2d").drawImage(this.canvasContext.canvas,0,0),this.clearCanvas(this.canvasContext),this.canvasContext.drawImage(s,0,0)
            }
            this.canvasContext.globalCompositeOperation=operationsMap[this.data.tt],this.canvasContext.drawImage(e,0,0),this.canvasContext.globalCompositeOperation="destination-over",this.canvasContext.drawImage(this.buffers[0],0,0),this.canvasContext.setTransform(this.currentTransform),this.canvasContext.globalCompositeOperation="source-over"
          }
        },renderFrame:function(e){
          if(!this.hidden&&!this.data.hd&&(this.data.td!==1||e)){
            this.renderTransform(),this.renderRenderable(),this.renderLocalTransform(),this.setBlendMode();var i=this.data.ty===0;this.prepareLayer(),this.globalData.renderer.save(i),this.globalData.renderer.ctxTransform(this.finalTransform.localMat.props),this.globalData.renderer.ctxOpacity(this.finalTransform.localOpacity),this.renderInnerContent(),this.globalData.renderer.restore(i),this.exitLayer(),this.maskManager.hasMasks&&this.globalData.renderer.restore(!0),this._isFirstFrame&&(this._isFirstFrame=!1)
          }
        },destroy:function(){
          this.canvasContext=null,this.data=null,this.globalData=null,this.maskManager.destroy()
        },mHelper:new Matrix
      },CVBaseElement.prototype.hide=CVBaseElement.prototype.hideElement,CVBaseElement.prototype.show=CVBaseElement.prototype.showElement,CVShapeData.prototype.setAsAnimated=SVGShapeData.prototype.setAsAnimated,extendPrototype([BaseElement,TransformElement,CVBaseElement,IShapeElement,HierarchyElement,FrameElement,RenderableElement],CVShapeElement),CVShapeElement.prototype.initElement=RenderableDOMElement.prototype.initElement,CVShapeElement.prototype.transformHelper={
        opacity:1,_opMdf:!1
      },CVShapeElement.prototype.dashResetter=[],CVShapeElement.prototype.createContent=function(){
        this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,!0,[])
      },CVShapeElement.prototype.createStyleElement=function(e,i){
        var s={
          data:e,type:e.ty,preTransforms:this.transformsManager.addTransformSequence(i),transforms:[],elements:[],closed:e.hd===!0
        },r={
          
        };if(e.ty==="fl"||e.ty==="st"?(r.c=PropertyFactory.getProp(this,e.c,1,255,this),r.c.k||(s.co="rgb("+bmFloor(r.c.v[0])+","+bmFloor(r.c.v[1])+","+bmFloor(r.c.v[2])+")")):e.ty!=="gf"&&e.ty!=="gs"||(r.s=PropertyFactory.getProp(this,e.s,1,null,this),r.e=PropertyFactory.getProp(this,e.e,1,null,this),r.h=PropertyFactory.getProp(this,e.h||{
          k:0
        },0,.01,this),r.a=PropertyFactory.getProp(this,e.a||{
          k:0
        },0,degToRads,this),r.g=new GradientProperty(this,e.g,this)),r.o=PropertyFactory.getProp(this,e.o,0,.01,this),e.ty==="st"||e.ty==="gs"){
          if(s.lc=lineCapEnum[e.lc||2],s.lj=lineJoinEnum[e.lj||2],e.lj==1&&(s.ml=e.ml),r.w=PropertyFactory.getProp(this,e.w,0,null,this),r.w.k||(s.wi=r.w.v),e.d){
            var a=new DashProperty(this,e.d,"canvas",this);r.d=a,r.d.k||(s.da=r.d.dashArray,s.do=r.d.dashoffset[0])
          }
        }
        else s.r=e.r===2?"evenodd":"nonzero";return this.stylesList.push(s),r.style=s,r
      },CVShapeElement.prototype.createGroupElement=function(){
        return{
          it:[],prevViewData:[]
        }
      },CVShapeElement.prototype.createTransformElement=function(e){
        return{
          transform:{
            opacity:1,_opMdf:!1,key:this.transformsManager.getNewKey(),op:PropertyFactory.getProp(this,e.o,0,.01,this),mProps:TransformPropertyFactory.getTransformProperty(this,e,this)
          }
        }
      },CVShapeElement.prototype.createShapeElement=function(e){
        var i=new CVShapeData(this,e,this.stylesList,this.transformsManager);return this.shapes.push(i),this.addShapeToModifiers(i),i
      },CVShapeElement.prototype.reloadShapes=function(){
        var e;this._isFirstFrame=!0;var i=this.itemsData.length;for(e=0;e<i;e+=1)this.prevViewData[e]=this.itemsData[e];for(this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,!0,[]),i=this.dynamicProperties.length,e=0;e<i;e+=1)this.dynamicProperties[e].getValue();this.renderModifiers(),this.transformsManager.processSequences(this._isFirstFrame)
      },CVShapeElement.prototype.addTransformToStyleList=function(e){
        var i,s=this.stylesList.length;for(i=0;i<s;i+=1)this.stylesList[i].closed||this.stylesList[i].transforms.push(e)
      },CVShapeElement.prototype.removeTransformFromStyleList=function(){
        var e,i=this.stylesList.length;for(e=0;e<i;e+=1)this.stylesList[e].closed||this.stylesList[e].transforms.pop()
      },CVShapeElement.prototype.closeStyles=function(e){
        var i,s=e.length;for(i=0;i<s;i+=1)e[i].closed=!0
      },CVShapeElement.prototype.searchShapes=function(e,i,s,r,a){
        var n,o,l,c,p,d,u=e.length-1,x=[],g=[],f=[].concat(a);for(n=u;n>=0;n-=1){
          if((c=this.searchProcessedElement(e[n]))?i[n]=s[c-1]:e[n]._shouldRender=r,e[n].ty==="fl"||e[n].ty==="st"||e[n].ty==="gf"||e[n].ty==="gs")c?i[n].style.closed=!1:i[n]=this.createStyleElement(e[n],f),x.push(i[n].style);else if(e[n].ty==="gr"){
            if(c)for(l=i[n].it.length,o=0;o<l;o+=1)i[n].prevViewData[o]=i[n].it[o];else i[n]=this.createGroupElement(e[n]);this.searchShapes(e[n].it,i[n].it,i[n].prevViewData,r,f)
          }
          else e[n].ty==="tr"?(c||(d=this.createTransformElement(e[n]),i[n]=d),f.push(i[n]),this.addTransformToStyleList(i[n])):e[n].ty==="sh"||e[n].ty==="rc"||e[n].ty==="el"||e[n].ty==="sr"?c||(i[n]=this.createShapeElement(e[n])):e[n].ty==="tm"||e[n].ty==="rd"||e[n].ty==="pb"||e[n].ty==="zz"||e[n].ty==="op"?(c?(p=i[n]).closed=!1:((p=ShapeModifiers.getModifier(e[n].ty)).init(this,e[n]),i[n]=p,this.shapeModifiers.push(p)),g.push(p)):e[n].ty==="rp"&&(c?(p=i[n]).closed=!0:(p=ShapeModifiers.getModifier(e[n].ty),i[n]=p,p.init(this,e,n,i),this.shapeModifiers.push(p),r=!1),g.push(p));this.addProcessedElement(e[n],n+1)
        }
        for(this.removeTransformFromStyleList(),this.closeStyles(x),u=g.length,n=0;n<u;n+=1)g[n].closed=!0
      },CVShapeElement.prototype.renderInnerContent=function(){
        this.transformHelper.opacity=1,this.transformHelper._opMdf=!1,this.renderModifiers(),this.transformsManager.processSequences(this._isFirstFrame),this.renderShape(this.transformHelper,this.shapesData,this.itemsData,!0)
      },CVShapeElement.prototype.renderShapeTransform=function(e,i){
        (e._opMdf||i.op._mdf||this._isFirstFrame)&&(i.opacity=e.opacity,i.opacity*=i.op.v,i._opMdf=!0)
      },CVShapeElement.prototype.drawLayer=function(){
        var e,i,s,r,a,n,o,l,c,p=this.stylesList.length,d=this.globalData.renderer,u=this.globalData.canvasContext;for(e=0;e<p;e+=1)if(((l=(c=this.stylesList[e]).type)!=="st"&&l!=="gs"||c.wi!==0)&&c.data._shouldRender&&c.coOp!==0&&this.globalData.currentGlobalAlpha!==0){
          for(d.save(),n=c.elements,l==="st"||l==="gs"?(d.ctxStrokeStyle(l==="st"?c.co:c.grd),d.ctxLineWidth(c.wi),d.ctxLineCap(c.lc),d.ctxLineJoin(c.lj),d.ctxMiterLimit(c.ml||0)):d.ctxFillStyle(l==="fl"?c.co:c.grd),d.ctxOpacity(c.coOp),l!=="st"&&l!=="gs"&&u.beginPath(),d.ctxTransform(c.preTransforms.finalTransform.props),s=n.length,i=0;i<s;i+=1){
            for(l!=="st"&&l!=="gs"||(u.beginPath(),c.da&&(u.setLineDash(c.da),u.lineDashOffset=c.do)),a=(o=n[i].trNodes).length,r=0;r<a;r+=1)o[r].t==="m"?u.moveTo(o[r].p[0],o[r].p[1]):o[r].t==="c"?u.bezierCurveTo(o[r].pts[0],o[r].pts[1],o[r].pts[2],o[r].pts[3],o[r].pts[4],o[r].pts[5]):u.closePath();l!=="st"&&l!=="gs"||(d.ctxStroke(),c.da&&u.setLineDash(this.dashResetter))
          }
          l!=="st"&&l!=="gs"&&this.globalData.renderer.ctxFill(c.r),d.restore()
        }
      },CVShapeElement.prototype.renderShape=function(e,i,s,r){
        var a,n;for(n=e,a=i.length-1;a>=0;a-=1)i[a].ty==="tr"?(n=s[a].transform,this.renderShapeTransform(e,n)):i[a].ty==="sh"||i[a].ty==="el"||i[a].ty==="rc"||i[a].ty==="sr"?this.renderPath(i[a],s[a]):i[a].ty==="fl"?this.renderFill(i[a],s[a],n):i[a].ty==="st"?this.renderStroke(i[a],s[a],n):i[a].ty==="gf"||i[a].ty==="gs"?this.renderGradientFill(i[a],s[a],n):i[a].ty==="gr"?this.renderShape(n,i[a].it,s[a].it):i[a].ty;r&&this.drawLayer()
      },CVShapeElement.prototype.renderStyledShape=function(e,i){
        if(this._isFirstFrame||i._mdf||e.transforms._mdf){
          var s,r,a,n=e.trNodes,o=i.paths,l=o._length;n.length=0;var c=e.transforms.finalTransform;for(a=0;a<l;a+=1){
            var p=o.shapes[a];if(p&&p.v){
              for(r=p._length,s=1;s<r;s+=1)s===1&&n.push({
                t:"m",p:c.applyToPointArray(p.v[0][0],p.v[0][1],0)
              }),n.push({
                t:"c",pts:c.applyToTriplePoints(p.o[s-1],p.i[s],p.v[s])
              });r===1&&n.push({
                t:"m",p:c.applyToPointArray(p.v[0][0],p.v[0][1],0)
              }),p.c&&r&&(n.push({
                t:"c",pts:c.applyToTriplePoints(p.o[s-1],p.i[0],p.v[0])
              }),n.push({
                t:"z"
              }))
            }
          }
          e.trNodes=n
        }
      },CVShapeElement.prototype.renderPath=function(e,i){
        if(e.hd!==!0&&e._shouldRender){
          var s,r=i.styledShapes.length;for(s=0;s<r;s+=1)this.renderStyledShape(i.styledShapes[s],i.sh)
        }
      },CVShapeElement.prototype.renderFill=function(e,i,s){
        var r=i.style;(i.c._mdf||this._isFirstFrame)&&(r.co="rgb("+bmFloor(i.c.v[0])+","+bmFloor(i.c.v[1])+","+bmFloor(i.c.v[2])+")"),(i.o._mdf||s._opMdf||this._isFirstFrame)&&(r.coOp=i.o.v*s.opacity)
      },CVShapeElement.prototype.renderGradientFill=function(e,i,s){
        var r,a=i.style;if(!a.grd||i.g._mdf||i.s._mdf||i.e._mdf||e.t!==1&&(i.h._mdf||i.a._mdf)){
          var n,o=this.globalData.canvasContext,l=i.s.v,c=i.e.v;if(e.t===1)r=o.createLinearGradient(l[0],l[1],c[0],c[1]);else{
            var p=Math.sqrt(Math.pow(l[0]-c[0],2)+Math.pow(l[1]-c[1],2)),d=Math.atan2(c[1]-l[1],c[0]-l[0]),u=i.h.v;u>=1?u=.99:u<=-1&&(u=-.99);var x=p*u,g=Math.cos(d+i.a.v)*x+l[0],f=Math.sin(d+i.a.v)*x+l[1];r=o.createRadialGradient(g,f,0,l[0],l[1],p)
          }
          var y=e.g.p,m=i.g.c,b=1;for(n=0;n<y;n+=1)i.g._hasOpacity&&i.g._collapsable&&(b=i.g.o[2*n+1]),r.addColorStop(m[4*n]/100,"rgba("+m[4*n+1]+","+m[4*n+2]+","+m[4*n+3]+","+b+")");a.grd=r
        }
        a.coOp=i.o.v*s.opacity
      },CVShapeElement.prototype.renderStroke=function(e,i,s){
        var r=i.style,a=i.d;a&&(a._mdf||this._isFirstFrame)&&(r.da=a.dashArray,r.do=a.dashoffset[0]),(i.c._mdf||this._isFirstFrame)&&(r.co="rgb("+bmFloor(i.c.v[0])+","+bmFloor(i.c.v[1])+","+bmFloor(i.c.v[2])+")"),(i.o._mdf||s._opMdf||this._isFirstFrame)&&(r.coOp=i.o.v*s.opacity),(i.w._mdf||this._isFirstFrame)&&(r.wi=i.w.v)
      },CVShapeElement.prototype.destroy=function(){
        this.shapesData=null,this.globalData=null,this.canvasContext=null,this.stylesList.length=0,this.itemsData.length=0
      },extendPrototype([BaseElement,TransformElement,CVBaseElement,HierarchyElement,FrameElement,RenderableElement,ITextElement],CVTextElement),CVTextElement.prototype.tHelper=createTag("canvas").getContext("2d"),CVTextElement.prototype.buildNewText=function(){
        var e=this.textProperty.currentData;this.renderedLetters=createSizedArray(e.l?e.l.length:0);var i=!1;e.fc?(i=!0,this.values.fill=this.buildColor(e.fc)):this.values.fill="rgba(0,0,0,0)",this.fill=i;var s=!1;e.sc&&(s=!0,this.values.stroke=this.buildColor(e.sc),this.values.sWidth=e.sw);var r,a,n,o,l,c,p,d,u,x,g,f,y=this.globalData.fontManager.getFontByName(e.f),m=e.l,b=this.mHelper;this.stroke=s,this.values.fValue=e.finalSize+"px "+this.globalData.fontManager.getFontByName(e.f).fFamily,a=e.finalText.length;var E=this.data.singleShape,_=.001*e.tr*e.finalSize,k=0,P=0,M=!0,j=0;for(r=0;r<a;r+=1){
          o=(n=this.globalData.fontManager.getCharData(e.finalText[r],y.fStyle,this.globalData.fontManager.getFontByName(e.f).fFamily))&&n.data||{
            
          },b.reset(),E&&m[r].n&&(k=-_,P+=e.yOffset,P+=M?1:0,M=!1),u=(p=o.shapes?o.shapes[0].it:[]).length,b.scale(e.finalSize/100,e.finalSize/100),E&&this.applyTextPropertiesToMatrix(e,b,m[r].line,k,P),g=createSizedArray(u-1);var C=0;for(d=0;d<u;d+=1)if(p[d].ty==="sh"){
            for(c=p[d].ks.k.i.length,x=p[d].ks.k,f=[],l=1;l<c;l+=1)l===1&&f.push(b.applyToX(x.v[0][0],x.v[0][1],0),b.applyToY(x.v[0][0],x.v[0][1],0)),f.push(b.applyToX(x.o[l-1][0],x.o[l-1][1],0),b.applyToY(x.o[l-1][0],x.o[l-1][1],0),b.applyToX(x.i[l][0],x.i[l][1],0),b.applyToY(x.i[l][0],x.i[l][1],0),b.applyToX(x.v[l][0],x.v[l][1],0),b.applyToY(x.v[l][0],x.v[l][1],0));f.push(b.applyToX(x.o[l-1][0],x.o[l-1][1],0),b.applyToY(x.o[l-1][0],x.o[l-1][1],0),b.applyToX(x.i[0][0],x.i[0][1],0),b.applyToY(x.i[0][0],x.i[0][1],0),b.applyToX(x.v[0][0],x.v[0][1],0),b.applyToY(x.v[0][0],x.v[0][1],0)),g[C]=f,C+=1
          }
          E&&(k+=m[r].l,k+=_),this.textSpans[j]?this.textSpans[j].elem=g:this.textSpans[j]={
            elem:g
          },j+=1
        }
      },CVTextElement.prototype.renderInnerContent=function(){
        var e,i,s,r,a,n;this.validateText(),this.canvasContext.font=this.values.fValue,this.globalData.renderer.ctxLineCap("butt"),this.globalData.renderer.ctxLineJoin("miter"),this.globalData.renderer.ctxMiterLimit(4),this.data.singleShape||this.textAnimator.getMeasures(this.textProperty.currentData,this.lettersChangedFlag);var o,l=this.textAnimator.renderedLetters,c=this.textProperty.currentData.l;i=c.length;var p,d,u=null,x=null,g=null,f=this.globalData.renderer;for(e=0;e<i;e+=1)if(!c[e].n){
          if((o=l[e])&&(f.save(),f.ctxTransform(o.p),f.ctxOpacity(o.o)),this.fill){
            for(o&&o.fc?u!==o.fc&&(f.ctxFillStyle(o.fc),u=o.fc):u!==this.values.fill&&(u=this.values.fill,f.ctxFillStyle(this.values.fill)),r=(p=this.textSpans[e].elem).length,this.globalData.canvasContext.beginPath(),s=0;s<r;s+=1)for(n=(d=p[s]).length,this.globalData.canvasContext.moveTo(d[0],d[1]),a=2;a<n;a+=6)this.globalData.canvasContext.bezierCurveTo(d[a],d[a+1],d[a+2],d[a+3],d[a+4],d[a+5]);this.globalData.canvasContext.closePath(),f.ctxFill()
          }
          if(this.stroke){
            for(o&&o.sw?g!==o.sw&&(g=o.sw,f.ctxLineWidth(o.sw)):g!==this.values.sWidth&&(g=this.values.sWidth,f.ctxLineWidth(this.values.sWidth)),o&&o.sc?x!==o.sc&&(x=o.sc,f.ctxStrokeStyle(o.sc)):x!==this.values.stroke&&(x=this.values.stroke,f.ctxStrokeStyle(this.values.stroke)),r=(p=this.textSpans[e].elem).length,this.globalData.canvasContext.beginPath(),s=0;s<r;s+=1)for(n=(d=p[s]).length,this.globalData.canvasContext.moveTo(d[0],d[1]),a=2;a<n;a+=6)this.globalData.canvasContext.bezierCurveTo(d[a],d[a+1],d[a+2],d[a+3],d[a+4],d[a+5]);this.globalData.canvasContext.closePath(),f.ctxStroke()
          }
          o&&this.globalData.renderer.restore()
        }
      },extendPrototype([BaseElement,TransformElement,CVBaseElement,HierarchyElement,FrameElement,RenderableElement],CVImageElement),CVImageElement.prototype.initElement=SVGShapeElement.prototype.initElement,CVImageElement.prototype.prepareFrame=IImageElement.prototype.prepareFrame,CVImageElement.prototype.createContent=function(){
        if(this.img.width&&(this.assetData.w!==this.img.width||this.assetData.h!==this.img.height)){
          var e=createTag("canvas");e.width=this.assetData.w,e.height=this.assetData.h;var i,s,r=e.getContext("2d"),a=this.img.width,n=this.img.height,o=a/n,l=this.assetData.w/this.assetData.h,c=this.assetData.pr||this.globalData.renderConfig.imagePreserveAspectRatio;o>l&&c==="xMidYMid slice"||o<l&&c!=="xMidYMid slice"?i=(s=n)*l:s=(i=a)/l,r.drawImage(this.img,(a-i)/2,(n-s)/2,i,s,0,0,this.assetData.w,this.assetData.h),this.img=e
        }
      },CVImageElement.prototype.renderInnerContent=function(){
        this.canvasContext.drawImage(this.img,0,0)
      },CVImageElement.prototype.destroy=function(){
        this.img=null
      },extendPrototype([BaseElement,TransformElement,CVBaseElement,HierarchyElement,FrameElement,RenderableElement],CVSolidElement),CVSolidElement.prototype.initElement=SVGShapeElement.prototype.initElement,CVSolidElement.prototype.prepareFrame=IImageElement.prototype.prepareFrame,CVSolidElement.prototype.renderInnerContent=function(){
        this.globalData.renderer.ctxFillStyle(this.data.sc),this.globalData.renderer.ctxFillRect(0,0,this.data.sw,this.data.sh)
      },extendPrototype([BaseRenderer],CanvasRendererBase),CanvasRendererBase.prototype.createShape=function(e){
        return new CVShapeElement(e,this.globalData,this)
      },CanvasRendererBase.prototype.createText=function(e){
        return new CVTextElement(e,this.globalData,this)
      },CanvasRendererBase.prototype.createImage=function(e){
        return new CVImageElement(e,this.globalData,this)
      },CanvasRendererBase.prototype.createSolid=function(e){
        return new CVSolidElement(e,this.globalData,this)
      },CanvasRendererBase.prototype.createNull=SVGRenderer.prototype.createNull,CanvasRendererBase.prototype.ctxTransform=function(e){
        e[0]===1&&e[1]===0&&e[4]===0&&e[5]===1&&e[12]===0&&e[13]===0||this.canvasContext.transform(e[0],e[1],e[4],e[5],e[12],e[13])
      },CanvasRendererBase.prototype.ctxOpacity=function(e){
        this.canvasContext.globalAlpha*=e<0?0:e
      },CanvasRendererBase.prototype.ctxFillStyle=function(e){
        this.canvasContext.fillStyle=e
      },CanvasRendererBase.prototype.ctxStrokeStyle=function(e){
        this.canvasContext.strokeStyle=e
      },CanvasRendererBase.prototype.ctxLineWidth=function(e){
        this.canvasContext.lineWidth=e
      },CanvasRendererBase.prototype.ctxLineCap=function(e){
        this.canvasContext.lineCap=e
      },CanvasRendererBase.prototype.ctxLineJoin=function(e){
        this.canvasContext.lineJoin=e
      },CanvasRendererBase.prototype.ctxMiterLimit=function(e){
        this.canvasContext.miterLimit=e
      },CanvasRendererBase.prototype.ctxFill=function(e){
        this.canvasContext.fill(e)
      },CanvasRendererBase.prototype.ctxFillRect=function(e,i,s,r){
        this.canvasContext.fillRect(e,i,s,r)
      },CanvasRendererBase.prototype.ctxStroke=function(){
        this.canvasContext.stroke()
      },CanvasRendererBase.prototype.reset=function(){
        this.renderConfig.clearCanvas?this.contextData.reset():this.canvasContext.restore()
      },CanvasRendererBase.prototype.save=function(){
        this.canvasContext.save()
      },CanvasRendererBase.prototype.restore=function(e){
        this.renderConfig.clearCanvas?(e&&(this.globalData.blendMode="source-over"),this.contextData.restore(e)):this.canvasContext.restore()
      },CanvasRendererBase.prototype.configAnimation=function(e){
        if(this.animationItem.wrapper){
          this.animationItem.container=createTag("canvas");var i=this.animationItem.container.style;i.width="100%",i.height="100%";var s="0px 0px 0px";i.transformOrigin=s,i.mozTransformOrigin=s,i.webkitTransformOrigin=s,i["-webkit-transform"]=s,i.contentVisibility=this.renderConfig.contentVisibility,this.animationItem.wrapper.appendChild(this.animationItem.container),this.canvasContext=this.animationItem.container.getContext("2d"),this.renderConfig.className&&this.animationItem.container.setAttribute("class",this.renderConfig.className),this.renderConfig.id&&this.animationItem.container.setAttribute("id",this.renderConfig.id)
        }
        else this.canvasContext=this.renderConfig.context;this.contextData.setContext(this.canvasContext),this.data=e,this.layers=e.layers,this.transformCanvas={
          w:e.w,h:e.h,sx:0,sy:0,tx:0,ty:0
        },this.setupGlobalData(e,document.body),this.globalData.canvasContext=this.canvasContext,this.globalData.renderer=this,this.globalData.isDashed=!1,this.globalData.progressiveLoad=this.renderConfig.progressiveLoad,this.globalData.transformCanvas=this.transformCanvas,this.elements=createSizedArray(e.layers.length),this.updateContainerSize()
      },CanvasRendererBase.prototype.updateContainerSize=function(e,i){
        var s,r,a,n;if(this.reset(),e?(s=e,r=i,this.canvasContext.canvas.width=s,this.canvasContext.canvas.height=r):(this.animationItem.wrapper&&this.animationItem.container?(s=this.animationItem.wrapper.offsetWidth,r=this.animationItem.wrapper.offsetHeight):(s=this.canvasContext.canvas.width,r=this.canvasContext.canvas.height),this.canvasContext.canvas.width=s*this.renderConfig.dpr,this.canvasContext.canvas.height=r*this.renderConfig.dpr),this.renderConfig.preserveAspectRatio.indexOf("meet")!==-1||this.renderConfig.preserveAspectRatio.indexOf("slice")!==-1){
          var o=this.renderConfig.preserveAspectRatio.split(" "),l=o[1]||"meet",c=o[0]||"xMidYMid",p=c.substr(0,4),d=c.substr(4);a=s/r,(n=this.transformCanvas.w/this.transformCanvas.h)>a&&l==="meet"||n<a&&l==="slice"?(this.transformCanvas.sx=s/(this.transformCanvas.w/this.renderConfig.dpr),this.transformCanvas.sy=s/(this.transformCanvas.w/this.renderConfig.dpr)):(this.transformCanvas.sx=r/(this.transformCanvas.h/this.renderConfig.dpr),this.transformCanvas.sy=r/(this.transformCanvas.h/this.renderConfig.dpr)),this.transformCanvas.tx=p==="xMid"&&(n<a&&l==="meet"||n>a&&l==="slice")?(s-this.transformCanvas.w*(r/this.transformCanvas.h))/2*this.renderConfig.dpr:p==="xMax"&&(n<a&&l==="meet"||n>a&&l==="slice")?(s-this.transformCanvas.w*(r/this.transformCanvas.h))*this.renderConfig.dpr:0,this.transformCanvas.ty=d==="YMid"&&(n>a&&l==="meet"||n<a&&l==="slice")?(r-this.transformCanvas.h*(s/this.transformCanvas.w))/2*this.renderConfig.dpr:d==="YMax"&&(n>a&&l==="meet"||n<a&&l==="slice")?(r-this.transformCanvas.h*(s/this.transformCanvas.w))*this.renderConfig.dpr:0
        }
        else this.renderConfig.preserveAspectRatio==="none"?(this.transformCanvas.sx=s/(this.transformCanvas.w/this.renderConfig.dpr),this.transformCanvas.sy=r/(this.transformCanvas.h/this.renderConfig.dpr),this.transformCanvas.tx=0,this.transformCanvas.ty=0):(this.transformCanvas.sx=this.renderConfig.dpr,this.transformCanvas.sy=this.renderConfig.dpr,this.transformCanvas.tx=0,this.transformCanvas.ty=0);this.transformCanvas.props=[this.transformCanvas.sx,0,0,0,0,this.transformCanvas.sy,0,0,0,0,1,0,this.transformCanvas.tx,this.transformCanvas.ty,0,1],this.ctxTransform(this.transformCanvas.props),this.canvasContext.beginPath(),this.canvasContext.rect(0,0,this.transformCanvas.w,this.transformCanvas.h),this.canvasContext.closePath(),this.canvasContext.clip(),this.renderFrame(this.renderedFrame,!0)
      },CanvasRendererBase.prototype.destroy=function(){
        var e;for(this.renderConfig.clearCanvas&&this.animationItem.wrapper&&(this.animationItem.wrapper.innerText=""),e=(this.layers?this.layers.length:0)-1;e>=0;e-=1)this.elements[e]&&this.elements[e].destroy&&this.elements[e].destroy();this.elements.length=0,this.globalData.canvasContext=null,this.animationItem.container=null,this.destroyed=!0
      },CanvasRendererBase.prototype.renderFrame=function(e,i){
        if((this.renderedFrame!==e||this.renderConfig.clearCanvas!==!0||i)&&!this.destroyed&&e!==-1){
          var s;this.renderedFrame=e,this.globalData.frameNum=e-this.animationItem._isFirstFrame,this.globalData.frameId+=1,this.globalData._mdf=!this.renderConfig.clearCanvas||i,this.globalData.projectInterface.currentFrame=e;var r=this.layers.length;for(this.completeLayers||this.checkLayers(e),s=r-1;s>=0;s-=1)(this.completeLayers||this.elements[s])&&this.elements[s].prepareFrame(e-this.layers[s].st);if(this.globalData._mdf){
            for(this.renderConfig.clearCanvas===!0?this.canvasContext.clearRect(0,0,this.transformCanvas.w,this.transformCanvas.h):this.save(),s=r-1;s>=0;s-=1)(this.completeLayers||this.elements[s])&&this.elements[s].renderFrame();this.renderConfig.clearCanvas!==!0&&this.restore()
          }
        }
      },CanvasRendererBase.prototype.buildItem=function(e){
        var i=this.elements;if(!i[e]&&this.layers[e].ty!==99){
          var s=this.createItem(this.layers[e],this,this.globalData);i[e]=s,s.initExpressions()
        }
      },CanvasRendererBase.prototype.checkPendingElements=function(){
        for(;this.pendingElements.length;)this.pendingElements.pop().checkParenting()
      },CanvasRendererBase.prototype.hide=function(){
        this.animationItem.container.style.display="none"
      },CanvasRendererBase.prototype.show=function(){
        this.animationItem.container.style.display="block"
      },CVContextData.prototype.duplicate=function(){
        var e=2*this._length,i=0;for(i=this._length;i<e;i+=1)this.stack[i]=new CanvasContext;this._length=e
      },CVContextData.prototype.reset=function(){
        this.cArrPos=0,this.cTr.reset(),this.stack[this.cArrPos].opacity=1
      },CVContextData.prototype.restore=function(e){
        this.cArrPos-=1;var i,s=this.stack[this.cArrPos],r=s.transform,a=this.cTr.props;for(i=0;i<16;i+=1)a[i]=r[i];if(e){
          this.nativeContext.restore();var n=this.stack[this.cArrPos+1];this.appliedFillStyle=n.fillStyle,this.appliedStrokeStyle=n.strokeStyle,this.appliedLineWidth=n.lineWidth,this.appliedLineCap=n.lineCap,this.appliedLineJoin=n.lineJoin,this.appliedMiterLimit=n.miterLimit
        }
        this.nativeContext.setTransform(r[0],r[1],r[4],r[5],r[12],r[13]),(e||s.opacity!==-1&&this.currentOpacity!==s.opacity)&&(this.nativeContext.globalAlpha=s.opacity,this.currentOpacity=s.opacity),this.currentFillStyle=s.fillStyle,this.currentStrokeStyle=s.strokeStyle,this.currentLineWidth=s.lineWidth,this.currentLineCap=s.lineCap,this.currentLineJoin=s.lineJoin,this.currentMiterLimit=s.miterLimit
      },CVContextData.prototype.save=function(e){
        e&&this.nativeContext.save();var i=this.cTr.props;this._length<=this.cArrPos&&this.duplicate();var s,r=this.stack[this.cArrPos];for(s=0;s<16;s+=1)r.transform[s]=i[s];this.cArrPos+=1;var a=this.stack[this.cArrPos];a.opacity=r.opacity,a.fillStyle=r.fillStyle,a.strokeStyle=r.strokeStyle,a.lineWidth=r.lineWidth,a.lineCap=r.lineCap,a.lineJoin=r.lineJoin,a.miterLimit=r.miterLimit
      },CVContextData.prototype.setOpacity=function(e){
        this.stack[this.cArrPos].opacity=e
      },CVContextData.prototype.setContext=function(e){
        this.nativeContext=e
      },CVContextData.prototype.fillStyle=function(e){
        this.stack[this.cArrPos].fillStyle!==e&&(this.currentFillStyle=e,this.stack[this.cArrPos].fillStyle=e)
      },CVContextData.prototype.strokeStyle=function(e){
        this.stack[this.cArrPos].strokeStyle!==e&&(this.currentStrokeStyle=e,this.stack[this.cArrPos].strokeStyle=e)
      },CVContextData.prototype.lineWidth=function(e){
        this.stack[this.cArrPos].lineWidth!==e&&(this.currentLineWidth=e,this.stack[this.cArrPos].lineWidth=e)
      },CVContextData.prototype.lineCap=function(e){
        this.stack[this.cArrPos].lineCap!==e&&(this.currentLineCap=e,this.stack[this.cArrPos].lineCap=e)
      },CVContextData.prototype.lineJoin=function(e){
        this.stack[this.cArrPos].lineJoin!==e&&(this.currentLineJoin=e,this.stack[this.cArrPos].lineJoin=e)
      },CVContextData.prototype.miterLimit=function(e){
        this.stack[this.cArrPos].miterLimit!==e&&(this.currentMiterLimit=e,this.stack[this.cArrPos].miterLimit=e)
      },CVContextData.prototype.transform=function(e){
        this.transformMat.cloneFromProps(e);var i=this.cTr;this.transformMat.multiply(i),i.cloneFromProps(this.transformMat.props);var s=i.props;this.nativeContext.setTransform(s[0],s[1],s[4],s[5],s[12],s[13])
      },CVContextData.prototype.opacity=function(e){
        var i=this.stack[this.cArrPos].opacity;i*=e<0?0:e,this.stack[this.cArrPos].opacity!==i&&(this.currentOpacity!==e&&(this.nativeContext.globalAlpha=e,this.currentOpacity=e),this.stack[this.cArrPos].opacity=i)
      },CVContextData.prototype.fill=function(e){
        this.appliedFillStyle!==this.currentFillStyle&&(this.appliedFillStyle=this.currentFillStyle,this.nativeContext.fillStyle=this.appliedFillStyle),this.nativeContext.fill(e)
      },CVContextData.prototype.fillRect=function(e,i,s,r){
        this.appliedFillStyle!==this.currentFillStyle&&(this.appliedFillStyle=this.currentFillStyle,this.nativeContext.fillStyle=this.appliedFillStyle),this.nativeContext.fillRect(e,i,s,r)
      },CVContextData.prototype.stroke=function(){
        this.appliedStrokeStyle!==this.currentStrokeStyle&&(this.appliedStrokeStyle=this.currentStrokeStyle,this.nativeContext.strokeStyle=this.appliedStrokeStyle),this.appliedLineWidth!==this.currentLineWidth&&(this.appliedLineWidth=this.currentLineWidth,this.nativeContext.lineWidth=this.appliedLineWidth),this.appliedLineCap!==this.currentLineCap&&(this.appliedLineCap=this.currentLineCap,this.nativeContext.lineCap=this.appliedLineCap),this.appliedLineJoin!==this.currentLineJoin&&(this.appliedLineJoin=this.currentLineJoin,this.nativeContext.lineJoin=this.appliedLineJoin),this.appliedMiterLimit!==this.currentMiterLimit&&(this.appliedMiterLimit=this.currentMiterLimit,this.nativeContext.miterLimit=this.appliedMiterLimit),this.nativeContext.stroke()
      },extendPrototype([CanvasRendererBase,ICompElement,CVBaseElement],CVCompElement),CVCompElement.prototype.renderInnerContent=function(){
        var e,i=this.canvasContext;for(i.beginPath(),i.moveTo(0,0),i.lineTo(this.data.w,0),i.lineTo(this.data.w,this.data.h),i.lineTo(0,this.data.h),i.lineTo(0,0),i.clip(),e=this.layers.length-1;e>=0;e-=1)(this.completeLayers||this.elements[e])&&this.elements[e].renderFrame()
      },CVCompElement.prototype.destroy=function(){
        var e;for(e=this.layers.length-1;e>=0;e-=1)this.elements[e]&&this.elements[e].destroy();this.layers=null,this.elements=null
      },CVCompElement.prototype.createComp=function(e){
        return new CVCompElement(e,this.globalData,this)
      },extendPrototype([CanvasRendererBase],CanvasRenderer),CanvasRenderer.prototype.createComp=function(e){
        return new CVCompElement(e,this.globalData,this)
      },HBaseElement.prototype={
        checkBlendMode:function(){
          
        },initRendererElement:function(){
          this.baseElement=createTag(this.data.tg||"div"),this.data.hasMask?(this.svgElement=createNS("svg"),this.layerElement=createNS("g"),this.maskedElement=this.layerElement,this.svgElement.appendChild(this.layerElement),this.baseElement.appendChild(this.svgElement)):this.layerElement=this.baseElement,styleDiv(this.baseElement)
        },createContainerElements:function(){
          this.renderableEffectsManager=new CVEffects(this),this.transformedElement=this.baseElement,this.maskedElement=this.layerElement,this.data.ln&&this.layerElement.setAttribute("id",this.data.ln),this.data.cl&&this.layerElement.setAttribute("class",this.data.cl),this.data.bm!==0&&this.setBlendMode()
        },renderElement:function(){
          var e=this.transformedElement?this.transformedElement.style:{
            
          };if(this.finalTransform._matMdf){
            var i=this.finalTransform.mat.toCSS();e.transform=i,e.webkitTransform=i
          }
          this.finalTransform._opMdf&&(e.opacity=this.finalTransform.mProp.o.v)
        },renderFrame:function(){
          this.data.hd||this.hidden||(this.renderTransform(),this.renderRenderable(),this.renderElement(),this.renderInnerContent(),this._isFirstFrame&&(this._isFirstFrame=!1))
        },destroy:function(){
          this.layerElement=null,this.transformedElement=null,this.matteElement&&(this.matteElement=null),this.maskManager&&(this.maskManager.destroy(),this.maskManager=null)
        },createRenderableComponents:function(){
          this.maskManager=new MaskElement(this.data,this,this.globalData)
        },addEffects:function(){
          
        },setMatte:function(){
          
        }
      },HBaseElement.prototype.getBaseElement=SVGBaseElement.prototype.getBaseElement,HBaseElement.prototype.destroyBaseElement=HBaseElement.prototype.destroy,HBaseElement.prototype.buildElementParenting=BaseRenderer.prototype.buildElementParenting,extendPrototype([BaseElement,TransformElement,HBaseElement,HierarchyElement,FrameElement,RenderableDOMElement],HSolidElement),HSolidElement.prototype.createContent=function(){
        var e;this.data.hasMask?((e=createNS("rect")).setAttribute("width",this.data.sw),e.setAttribute("height",this.data.sh),e.setAttribute("fill",this.data.sc),this.svgElement.setAttribute("width",this.data.sw),this.svgElement.setAttribute("height",this.data.sh)):((e=createTag("div")).style.width=this.data.sw+"px",e.style.height=this.data.sh+"px",e.style.backgroundColor=this.data.sc),this.layerElement.appendChild(e)
      },extendPrototype([BaseElement,TransformElement,HSolidElement,SVGShapeElement,HBaseElement,HierarchyElement,FrameElement,RenderableElement],HShapeElement),HShapeElement.prototype._renderShapeFrame=HShapeElement.prototype.renderInnerContent,HShapeElement.prototype.createContent=function(){
        var e;if(this.baseElement.style.fontSize=0,this.data.hasMask)this.layerElement.appendChild(this.shapesContainer),e=this.svgElement;else{
          e=createNS("svg");var i=this.comp.data?this.comp.data:this.globalData.compSize;e.setAttribute("width",i.w),e.setAttribute("height",i.h),e.appendChild(this.shapesContainer),this.layerElement.appendChild(e)
        }
        this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,this.shapesContainer,0,[],!0),this.filterUniqueShapes(),this.shapeCont=e
      },HShapeElement.prototype.getTransformedPoint=function(e,i){
        var s,r=e.length;for(s=0;s<r;s+=1)i=e[s].mProps.v.applyToPointArray(i[0],i[1],0);return i
      },HShapeElement.prototype.calculateShapeBoundingBox=function(e,i){
        var s,r,a,n,o,l=e.sh.v,c=e.transformers,p=l._length;if(!(p<=1)){
          for(s=0;s<p-1;s+=1)r=this.getTransformedPoint(c,l.v[s]),a=this.getTransformedPoint(c,l.o[s]),n=this.getTransformedPoint(c,l.i[s+1]),o=this.getTransformedPoint(c,l.v[s+1]),this.checkBounds(r,a,n,o,i);l.c&&(r=this.getTransformedPoint(c,l.v[s]),a=this.getTransformedPoint(c,l.o[s]),n=this.getTransformedPoint(c,l.i[0]),o=this.getTransformedPoint(c,l.v[0]),this.checkBounds(r,a,n,o,i))
        }
      },HShapeElement.prototype.checkBounds=function(e,i,s,r,a){
        this.getBoundsOfCurve(e,i,s,r);var n=this.shapeBoundingBox;a.x=bmMin(n.left,a.x),a.xMax=bmMax(n.right,a.xMax),a.y=bmMin(n.top,a.y),a.yMax=bmMax(n.bottom,a.yMax)
      },HShapeElement.prototype.shapeBoundingBox={
        left:0,right:0,top:0,bottom:0
      },HShapeElement.prototype.tempBoundingBox={
        x:0,xMax:0,y:0,yMax:0,width:0,height:0
      },HShapeElement.prototype.getBoundsOfCurve=function(e,i,s,r){
        for(var a,n,o,l,c,p,d,u=[[e[0],r[0]],[e[1],r[1]]],x=0;x<2;++x)n=6*e[x]-12*i[x]+6*s[x],a=-3*e[x]+9*i[x]-9*s[x]+3*r[x],o=3*i[x]-3*e[x],n|=0,o|=0,(a|=0)==0&&n===0||(a===0?(l=-o/n)>0&&l<1&&u[x].push(this.calculateF(l,e,i,s,r,x)):(c=n*n-4*o*a)>=0&&((p=(-n+bmSqrt(c))/(2*a))>0&&p<1&&u[x].push(this.calculateF(p,e,i,s,r,x)),(d=(-n-bmSqrt(c))/(2*a))>0&&d<1&&u[x].push(this.calculateF(d,e,i,s,r,x))));this.shapeBoundingBox.left=bmMin.apply(null,u[0]),this.shapeBoundingBox.top=bmMin.apply(null,u[1]),this.shapeBoundingBox.right=bmMax.apply(null,u[0]),this.shapeBoundingBox.bottom=bmMax.apply(null,u[1])
      },HShapeElement.prototype.calculateF=function(e,i,s,r,a,n){
        return bmPow(1-e,3)*i[n]+3*bmPow(1-e,2)*e*s[n]+3*(1-e)*bmPow(e,2)*r[n]+bmPow(e,3)*a[n]
      },HShapeElement.prototype.calculateBoundingBox=function(e,i){
        var s,r=e.length;for(s=0;s<r;s+=1)e[s]&&e[s].sh?this.calculateShapeBoundingBox(e[s],i):e[s]&&e[s].it?this.calculateBoundingBox(e[s].it,i):e[s]&&e[s].style&&e[s].w&&this.expandStrokeBoundingBox(e[s].w,i)
      },HShapeElement.prototype.expandStrokeBoundingBox=function(e,i){
        var s=0;if(e.keyframes){
          for(var r=0;r<e.keyframes.length;r+=1){
            var a=e.keyframes[r].s;a>s&&(s=a)
          }
          s*=e.mult
        }
        else s=e.v*e.mult;i.x-=s,i.xMax+=s,i.y-=s,i.yMax+=s
      },HShapeElement.prototype.currentBoxContains=function(e){
        return this.currentBBox.x<=e.x&&this.currentBBox.y<=e.y&&this.currentBBox.width+this.currentBBox.x>=e.x+e.width&&this.currentBBox.height+this.currentBBox.y>=e.y+e.height
      },HShapeElement.prototype.renderInnerContent=function(){
        if(this._renderShapeFrame(),!this.hidden&&(this._isFirstFrame||this._mdf)){
          var e=this.tempBoundingBox,i=999999;if(e.x=i,e.xMax=-i,e.y=i,e.yMax=-i,this.calculateBoundingBox(this.itemsData,e),e.width=e.xMax<e.x?0:e.xMax-e.x,e.height=e.yMax<e.y?0:e.yMax-e.y,this.currentBoxContains(e))return;var s=!1;if(this.currentBBox.w!==e.width&&(this.currentBBox.w=e.width,this.shapeCont.setAttribute("width",e.width),s=!0),this.currentBBox.h!==e.height&&(this.currentBBox.h=e.height,this.shapeCont.setAttribute("height",e.height),s=!0),s||this.currentBBox.x!==e.x||this.currentBBox.y!==e.y){
            this.currentBBox.w=e.width,this.currentBBox.h=e.height,this.currentBBox.x=e.x,this.currentBBox.y=e.y,this.shapeCont.setAttribute("viewBox",this.currentBBox.x+" "+this.currentBBox.y+" "+this.currentBBox.w+" "+this.currentBBox.h);var r=this.shapeCont.style,a="translate("+this.currentBBox.x+"px,"+this.currentBBox.y+"px)";r.transform=a,r.webkitTransform=a
          }
        }
      },extendPrototype([BaseElement,TransformElement,HBaseElement,HierarchyElement,FrameElement,RenderableDOMElement,ITextElement],HTextElement),HTextElement.prototype.createContent=function(){
        if(this.isMasked=this.checkMasks(),this.isMasked){
          this.renderType="svg",this.compW=this.comp.data.w,this.compH=this.comp.data.h,this.svgElement.setAttribute("width",this.compW),this.svgElement.setAttribute("height",this.compH);var e=createNS("g");this.maskedElement.appendChild(e),this.innerElem=e
        }
        else this.renderType="html",this.innerElem=this.layerElement;this.checkParenting()
      },HTextElement.prototype.buildNewText=function(){
        var e=this.textProperty.currentData;this.renderedLetters=createSizedArray(e.l?e.l.length:0);var i=this.innerElem.style,s=e.fc?this.buildColor(e.fc):"rgba(0,0,0,0)";i.fill=s,i.color=s,e.sc&&(i.stroke=this.buildColor(e.sc),i.strokeWidth=e.sw+"px");var r,a,n=this.globalData.fontManager.getFontByName(e.f);if(!this.globalData.fontManager.chars)if(i.fontSize=e.finalSize+"px",i.lineHeight=e.finalSize+"px",n.fClass)this.innerElem.className=n.fClass;else{
          i.fontFamily=n.fFamily;var o=e.fWeight,l=e.fStyle;i.fontStyle=l,i.fontWeight=o
        }
        var c,p,d,u=e.l;a=u.length;var x,g=this.mHelper,f="",y=0;for(r=0;r<a;r+=1){
          if(this.globalData.fontManager.chars?(this.textPaths[y]?c=this.textPaths[y]:((c=createNS("path")).setAttribute("stroke-linecap",lineCapEnum[1]),c.setAttribute("stroke-linejoin",lineJoinEnum[2]),c.setAttribute("stroke-miterlimit","4")),this.isMasked||(this.textSpans[y]?d=(p=this.textSpans[y]).children[0]:((p=createTag("div")).style.lineHeight=0,(d=createNS("svg")).appendChild(c),styleDiv(p)))):this.isMasked?c=this.textPaths[y]?this.textPaths[y]:createNS("text"):this.textSpans[y]?(p=this.textSpans[y],c=this.textPaths[y]):(styleDiv(p=createTag("span")),styleDiv(c=createTag("span")),p.appendChild(c)),this.globalData.fontManager.chars){
            var m,b=this.globalData.fontManager.getCharData(e.finalText[r],n.fStyle,this.globalData.fontManager.getFontByName(e.f).fFamily);if(m=b?b.data:null,g.reset(),m&&m.shapes&&m.shapes.length&&(x=m.shapes[0].it,g.scale(e.finalSize/100,e.finalSize/100),f=this.createPathShape(g,x),c.setAttribute("d",f)),this.isMasked)this.innerElem.appendChild(c);else{
              if(this.innerElem.appendChild(p),m&&m.shapes){
                document.body.appendChild(d);var E=d.getBBox();d.setAttribute("width",E.width+2),d.setAttribute("height",E.height+2),d.setAttribute("viewBox",E.x-1+" "+(E.y-1)+" "+(E.width+2)+" "+(E.height+2));var _=d.style,k="translate("+(E.x-1)+"px,"+(E.y-1)+"px)";_.transform=k,_.webkitTransform=k,u[r].yOffset=E.y-1
              }
              else d.setAttribute("width",1),d.setAttribute("height",1);p.appendChild(d)
            }
          }
          else if(c.textContent=u[r].val,c.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve"),this.isMasked)this.innerElem.appendChild(c);else{
            this.innerElem.appendChild(p);var P=c.style,M="translate3d(0,"+-e.finalSize/1.2+"px,0)";P.transform=M,P.webkitTransform=M
          }
          this.isMasked?this.textSpans[y]=c:this.textSpans[y]=p,this.textSpans[y].style.display="block",this.textPaths[y]=c,y+=1
        }
        for(;y<this.textSpans.length;)this.textSpans[y].style.display="none",y+=1
      },HTextElement.prototype.renderInnerContent=function(){
        var e;if(this.validateText(),this.data.singleShape){
          if(!this._isFirstFrame&&!this.lettersChangedFlag)return;if(this.isMasked&&this.finalTransform._matMdf){
            this.svgElement.setAttribute("viewBox",-this.finalTransform.mProp.p.v[0]+" "+-this.finalTransform.mProp.p.v[1]+" "+this.compW+" "+this.compH),e=this.svgElement.style;var i="translate("+-this.finalTransform.mProp.p.v[0]+"px,"+-this.finalTransform.mProp.p.v[1]+"px)";e.transform=i,e.webkitTransform=i
          }
        }
        if(this.textAnimator.getMeasures(this.textProperty.currentData,this.lettersChangedFlag),this.lettersChangedFlag||this.textAnimator.lettersChangedFlag){
          var s,r,a,n,o,l=0,c=this.textAnimator.renderedLetters,p=this.textProperty.currentData.l;for(r=p.length,s=0;s<r;s+=1)p[s].n?l+=1:(n=this.textSpans[s],o=this.textPaths[s],a=c[l],l+=1,a._mdf.m&&(this.isMasked?n.setAttribute("transform",a.m):(n.style.webkitTransform=a.m,n.style.transform=a.m)),n.style.opacity=a.o,a.sw&&a._mdf.sw&&o.setAttribute("stroke-width",a.sw),a.sc&&a._mdf.sc&&o.setAttribute("stroke",a.sc),a.fc&&a._mdf.fc&&(o.setAttribute("fill",a.fc),o.style.color=a.fc));if(this.innerElem.getBBox&&!this.hidden&&(this._isFirstFrame||this._mdf)){
            var d=this.innerElem.getBBox();if(this.currentBBox.w!==d.width&&(this.currentBBox.w=d.width,this.svgElement.setAttribute("width",d.width)),this.currentBBox.h!==d.height&&(this.currentBBox.h=d.height,this.svgElement.setAttribute("height",d.height)),this.currentBBox.w!==d.width+2||this.currentBBox.h!==d.height+2||this.currentBBox.x!==d.x-1||this.currentBBox.y!==d.y-1){
              this.currentBBox.w=d.width+2,this.currentBBox.h=d.height+2,this.currentBBox.x=d.x-1,this.currentBBox.y=d.y-1,this.svgElement.setAttribute("viewBox",this.currentBBox.x+" "+this.currentBBox.y+" "+this.currentBBox.w+" "+this.currentBBox.h),e=this.svgElement.style;var u="translate("+this.currentBBox.x+"px,"+this.currentBBox.y+"px)";e.transform=u,e.webkitTransform=u
            }
          }
        }
      },extendPrototype([BaseElement,FrameElement,HierarchyElement],HCameraElement),HCameraElement.prototype.setup=function(){
        var e,i,s,r,a=this.comp.threeDElements.length;for(e=0;e<a;e+=1)if((i=this.comp.threeDElements[e]).type==="3d"){
          s=i.perspectiveElem.style,r=i.container.style;var n=this.pe.v+"px",o="0px 0px 0px",l="matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";s.perspective=n,s.webkitPerspective=n,r.transformOrigin=o,r.mozTransformOrigin=o,r.webkitTransformOrigin=o,s.transform=l,s.webkitTransform=l
        }
      },HCameraElement.prototype.createElements=function(){
        
      },HCameraElement.prototype.hide=function(){
        
      },HCameraElement.prototype.renderFrame=function(){
        var e,i,s=this._isFirstFrame;if(this.hierarchy)for(i=this.hierarchy.length,e=0;e<i;e+=1)s=this.hierarchy[e].finalTransform.mProp._mdf||s;if(s||this.pe._mdf||this.p&&this.p._mdf||this.px&&(this.px._mdf||this.py._mdf||this.pz._mdf)||this.rx._mdf||this.ry._mdf||this.rz._mdf||this.or._mdf||this.a&&this.a._mdf){
          if(this.mat.reset(),this.hierarchy)for(e=i=this.hierarchy.length-1;e>=0;e-=1){
            var r=this.hierarchy[e].finalTransform.mProp;this.mat.translate(-r.p.v[0],-r.p.v[1],r.p.v[2]),this.mat.rotateX(-r.or.v[0]).rotateY(-r.or.v[1]).rotateZ(r.or.v[2]),this.mat.rotateX(-r.rx.v).rotateY(-r.ry.v).rotateZ(r.rz.v),this.mat.scale(1/r.s.v[0],1/r.s.v[1],1/r.s.v[2]),this.mat.translate(r.a.v[0],r.a.v[1],r.a.v[2])
          }
          if(this.p?this.mat.translate(-this.p.v[0],-this.p.v[1],this.p.v[2]):this.mat.translate(-this.px.v,-this.py.v,this.pz.v),this.a){
            var a;a=this.p?[this.p.v[0]-this.a.v[0],this.p.v[1]-this.a.v[1],this.p.v[2]-this.a.v[2]]:[this.px.v-this.a.v[0],this.py.v-this.a.v[1],this.pz.v-this.a.v[2]];var n=Math.sqrt(Math.pow(a[0],2)+Math.pow(a[1],2)+Math.pow(a[2],2)),o=[a[0]/n,a[1]/n,a[2]/n],l=Math.sqrt(o[2]*o[2]+o[0]*o[0]),c=Math.atan2(o[1],l),p=Math.atan2(o[0],-o[2]);this.mat.rotateY(p).rotateX(-c)
          }
          this.mat.rotateX(-this.rx.v).rotateY(-this.ry.v).rotateZ(this.rz.v),this.mat.rotateX(-this.or.v[0]).rotateY(-this.or.v[1]).rotateZ(this.or.v[2]),this.mat.translate(this.globalData.compSize.w/2,this.globalData.compSize.h/2,0),this.mat.translate(0,0,this.pe.v);var d=!this._prevMat.equals(this.mat);if((d||this.pe._mdf)&&this.comp.threeDElements){
            var u,x,g;for(i=this.comp.threeDElements.length,e=0;e<i;e+=1)if((u=this.comp.threeDElements[e]).type==="3d"){
              if(d){
                var f=this.mat.toCSS();(g=u.container.style).transform=f,g.webkitTransform=f
              }
              this.pe._mdf&&((x=u.perspectiveElem.style).perspective=this.pe.v+"px",x.webkitPerspective=this.pe.v+"px")
            }
            this.mat.clone(this._prevMat)
          }
        }
        this._isFirstFrame=!1
      },HCameraElement.prototype.prepareFrame=function(e){
        this.prepareProperties(e,!0)
      },HCameraElement.prototype.destroy=function(){
        
      },HCameraElement.prototype.getBaseElement=function(){
        return null
      },extendPrototype([BaseElement,TransformElement,HBaseElement,HSolidElement,HierarchyElement,FrameElement,RenderableElement],HImageElement),HImageElement.prototype.createContent=function(){
        var e=this.globalData.getAssetsPath(this.assetData),i=new Image;this.data.hasMask?(this.imageElem=createNS("image"),this.imageElem.setAttribute("width",this.assetData.w+"px"),this.imageElem.setAttribute("height",this.assetData.h+"px"),this.imageElem.setAttributeNS("http://www.w3.org/1999/xlink","href",e),this.layerElement.appendChild(this.imageElem),this.baseElement.setAttribute("width",this.assetData.w),this.baseElement.setAttribute("height",this.assetData.h)):this.layerElement.appendChild(i),i.crossOrigin="anonymous",i.src=e,this.data.ln&&this.baseElement.setAttribute("id",this.data.ln)
      },extendPrototype([BaseRenderer],HybridRendererBase),HybridRendererBase.prototype.buildItem=SVGRenderer.prototype.buildItem,HybridRendererBase.prototype.checkPendingElements=function(){
        for(;this.pendingElements.length;)this.pendingElements.pop().checkParenting()
      },HybridRendererBase.prototype.appendElementInPos=function(e,i){
        var s=e.getBaseElement();if(s){
          var r=this.layers[i];if(r.ddd&&this.supports3d)this.addTo3dContainer(s,i);else if(this.threeDElements)this.addTo3dContainer(s,i);else{
            for(var a,n,o=0;o<i;)this.elements[o]&&this.elements[o]!==!0&&this.elements[o].getBaseElement&&(n=this.elements[o],a=(this.layers[o].ddd?this.getThreeDContainerByPos(o):n.getBaseElement())||a),o+=1;a?r.ddd&&this.supports3d||this.layerElement.insertBefore(s,a):r.ddd&&this.supports3d||this.layerElement.appendChild(s)
          }
        }
      },HybridRendererBase.prototype.createShape=function(e){
        return this.supports3d?new HShapeElement(e,this.globalData,this):new SVGShapeElement(e,this.globalData,this)
      },HybridRendererBase.prototype.createText=function(e){
        return this.supports3d?new HTextElement(e,this.globalData,this):new SVGTextLottieElement(e,this.globalData,this)
      },HybridRendererBase.prototype.createCamera=function(e){
        return this.camera=new HCameraElement(e,this.globalData,this),this.camera
      },HybridRendererBase.prototype.createImage=function(e){
        return this.supports3d?new HImageElement(e,this.globalData,this):new IImageElement(e,this.globalData,this)
      },HybridRendererBase.prototype.createSolid=function(e){
        return this.supports3d?new HSolidElement(e,this.globalData,this):new ISolidElement(e,this.globalData,this)
      },HybridRendererBase.prototype.createNull=SVGRenderer.prototype.createNull,HybridRendererBase.prototype.getThreeDContainerByPos=function(e){
        for(var i=0,s=this.threeDElements.length;i<s;){
          if(this.threeDElements[i].startPos<=e&&this.threeDElements[i].endPos>=e)return this.threeDElements[i].perspectiveElem;i+=1
        }
        return null
      },HybridRendererBase.prototype.createThreeDContainer=function(e,i){
        var s,r,a=createTag("div");styleDiv(a);var n=createTag("div");if(styleDiv(n),i==="3d"){
          (s=a.style).width=this.globalData.compSize.w+"px",s.height=this.globalData.compSize.h+"px";var o="50% 50%";s.webkitTransformOrigin=o,s.mozTransformOrigin=o,s.transformOrigin=o;var l="matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";(r=n.style).transform=l,r.webkitTransform=l
        }
        a.appendChild(n);var c={
          container:n,perspectiveElem:a,startPos:e,endPos:e,type:i
        };return this.threeDElements.push(c),c
      },HybridRendererBase.prototype.build3dContainers=function(){
        var e,i,s=this.layers.length,r="";for(e=0;e<s;e+=1)this.layers[e].ddd&&this.layers[e].ty!==3?(r!=="3d"&&(r="3d",i=this.createThreeDContainer(e,"3d")),i.endPos=Math.max(i.endPos,e)):(r!=="2d"&&(r="2d",i=this.createThreeDContainer(e,"2d")),i.endPos=Math.max(i.endPos,e));for(e=(s=this.threeDElements.length)-1;e>=0;e-=1)this.resizerElem.appendChild(this.threeDElements[e].perspectiveElem)
      },HybridRendererBase.prototype.addTo3dContainer=function(e,i){
        for(var s=0,r=this.threeDElements.length;s<r;){
          if(i<=this.threeDElements[s].endPos){
            for(var a,n=this.threeDElements[s].startPos;n<i;)this.elements[n]&&this.elements[n].getBaseElement&&(a=this.elements[n].getBaseElement()),n+=1;a?this.threeDElements[s].container.insertBefore(e,a):this.threeDElements[s].container.appendChild(e);break
          }
          s+=1
        }
      },HybridRendererBase.prototype.configAnimation=function(e){
        var i=createTag("div"),s=this.animationItem.wrapper,r=i.style;r.width=e.w+"px",r.height=e.h+"px",this.resizerElem=i,styleDiv(i),r.transformStyle="flat",r.mozTransformStyle="flat",r.webkitTransformStyle="flat",this.renderConfig.className&&i.setAttribute("class",this.renderConfig.className),s.appendChild(i),r.overflow="hidden";var a=createNS("svg");a.setAttribute("width","1"),a.setAttribute("height","1"),styleDiv(a),this.resizerElem.appendChild(a);var n=createNS("defs");a.appendChild(n),this.data=e,this.setupGlobalData(e,a),this.globalData.defs=n,this.layers=e.layers,this.layerElement=this.resizerElem,this.build3dContainers(),this.updateContainerSize()
      },HybridRendererBase.prototype.destroy=function(){
        var e;this.animationItem.wrapper&&(this.animationItem.wrapper.innerText=""),this.animationItem.container=null,this.globalData.defs=null;var i=this.layers?this.layers.length:0;for(e=0;e<i;e+=1)this.elements[e]&&this.elements[e].destroy&&this.elements[e].destroy();this.elements.length=0,this.destroyed=!0,this.animationItem=null
      },HybridRendererBase.prototype.updateContainerSize=function(){
        var e,i,s,r,a=this.animationItem.wrapper.offsetWidth,n=this.animationItem.wrapper.offsetHeight,o=a/n;this.globalData.compSize.w/this.globalData.compSize.h>o?(e=a/this.globalData.compSize.w,i=a/this.globalData.compSize.w,s=0,r=(n-this.globalData.compSize.h*(a/this.globalData.compSize.w))/2):(e=n/this.globalData.compSize.h,i=n/this.globalData.compSize.h,s=(a-this.globalData.compSize.w*(n/this.globalData.compSize.h))/2,r=0);var l=this.resizerElem.style;l.webkitTransform="matrix3d("+e+",0,0,0,0,"+i+",0,0,0,0,1,0,"+s+","+r+",0,1)",l.transform=l.webkitTransform
      },HybridRendererBase.prototype.renderFrame=SVGRenderer.prototype.renderFrame,HybridRendererBase.prototype.hide=function(){
        this.resizerElem.style.display="none"
      },HybridRendererBase.prototype.show=function(){
        this.resizerElem.style.display="block"
      },HybridRendererBase.prototype.initItems=function(){
        if(this.buildAllItems(),this.camera)this.camera.setup();else{
          var e,i=this.globalData.compSize.w,s=this.globalData.compSize.h,r=this.threeDElements.length;for(e=0;e<r;e+=1){
            var a=this.threeDElements[e].perspectiveElem.style;a.webkitPerspective=Math.sqrt(Math.pow(i,2)+Math.pow(s,2))+"px",a.perspective=a.webkitPerspective
          }
        }
      },HybridRendererBase.prototype.searchExtraCompositions=function(e){
        var i,s=e.length,r=createTag("div");for(i=0;i<s;i+=1)if(e[i].xt){
          var a=this.createComp(e[i],r,this.globalData.comp,null);a.initExpressions(),this.globalData.projectInterface.registerComposition(a)
        }
      },extendPrototype([HybridRendererBase,ICompElement,HBaseElement],HCompElement),HCompElement.prototype._createBaseContainerElements=HCompElement.prototype.createContainerElements,HCompElement.prototype.createContainerElements=function(){
        this._createBaseContainerElements(),this.data.hasMask?(this.svgElement.setAttribute("width",this.data.w),this.svgElement.setAttribute("height",this.data.h),this.transformedElement=this.baseElement):this.transformedElement=this.layerElement
      },HCompElement.prototype.addTo3dContainer=function(e,i){
        for(var s,r=0;r<i;)this.elements[r]&&this.elements[r].getBaseElement&&(s=this.elements[r].getBaseElement()),r+=1;s?this.layerElement.insertBefore(e,s):this.layerElement.appendChild(e)
      },HCompElement.prototype.createComp=function(e){
        return this.supports3d?new HCompElement(e,this.globalData,this):new SVGCompElement(e,this.globalData,this)
      },extendPrototype([HybridRendererBase],HybridRenderer),HybridRenderer.prototype.createComp=function(e){
        return this.supports3d?new HCompElement(e,this.globalData,this):new SVGCompElement(e,this.globalData,this)
      };var CompExpressionInterface=function(e){
        function i(s){
          for(var r=0,a=e.layers.length;r<a;){
            if(e.layers[r].nm===s||e.layers[r].ind===s)return e.elements[r].layerInterface;r+=1
          }
          return null
        }
        return Object.defineProperty(i,"_name",{
          value:e.data.nm
        }),i.layer=i,i.pixelAspect=1,i.height=e.data.h||e.globalData.compSize.h,i.width=e.data.w||e.globalData.compSize.w,i.pixelAspect=1,i.frameDuration=1/e.globalData.frameRate,i.displayStartTime=0,i.numLayers=e.layers.length,i
      };function _typeof$2(e){
        return _typeof$2=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){
          return typeof i
        }
        :function(i){
          return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i
        },_typeof$2(e)
      }
      function seedRandom(e,i){
        var s=this,r=256,a="random",n=i.pow(r,6),o=i.pow(2,52),l=2*o,c=255;function p(f){
          var y,m=f.length,b=this,E=0,_=b.i=b.j=0,k=b.S=[];for(m||(f=[m++]);E<r;)k[E]=E++;for(E=0;E<r;E++)k[E]=k[_=c&_+f[E%m]+(y=k[E])],k[_]=y;b.g=function(P){
            for(var M,j=0,C=b.i,D=b.j,R=b.S;P--;)M=R[C=c&C+1],j=j*r+R[c&(R[C]=R[D=c&D+M])+(R[D]=M)];return b.i=C,b.j=D,j
          }
        }
        function d(f,y){
          return y.i=f.i,y.j=f.j,y.S=f.S.slice(),y
        }
        function u(f,y){
          var m,b=[],E=_typeof$2(f);if(y&&E=="object")for(m in f)try{
            b.push(u(f[m],y-1))
          }
          catch{
            
          }
          return b.length?b:E=="string"?f:f+"\0"
        }
        function x(f,y){
          for(var m,b=f+"",E=0;E<b.length;)y[c&E]=c&(m^=19*y[c&E])+b.charCodeAt(E++);return g(y)
        }
        function g(f){
          return String.fromCharCode.apply(0,f)
        }
        i["seed"+a]=function(f,y,m){
          var b=[],E=x(u((y=y===!0?{
            entropy:!0
          }
          :y||{
            
          }).entropy?[f,g(e)]:f===null?(function(){
            try{
              var P=new Uint8Array(r);return(s.crypto||s.msCrypto).getRandomValues(P),g(P)
            }
            catch{
              var M=s.navigator,j=M&&M.plugins;return[+new Date,s,j,s.screen,g(e)]
            }
          })():f,3),b),_=new p(b),k=function(){
            for(var P=_.g(6),M=n,j=0;P<o;)P=(P+j)*r,M*=r,j=_.g(1);for(;P>=l;)P/=2,M/=2,j>>>=1;return(P+j)/M
          };return k.int32=function(){
            return 0|_.g(4)
          },k.quick=function(){
            return _.g(4)/4294967296
          },k.double=k,x(g(_.S),e),(y.pass||m||function(P,M,j,C){
            return C&&(C.S&&d(C,_),P.state=function(){
              return d(_,{
                
              })
            }),j?(i[a]=P,M):P
          })(k,E,"global"in y?y.global:this==i,y.state)
        },x(i.random(),e)
      }
      function initialize$2(e){
        seedRandom([],e)
      }
      var propTypes={
        SHAPE:"shape"
      };function _typeof$1(e){
        return _typeof$1=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){
          return typeof i
        }
        :function(i){
          return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i
        },_typeof$1(e)
      }
      var ExpressionManager=(function(){
        var ob={
          
        },Math=BMMath,window=null,document=null,XMLHttpRequest=null,fetch=null,frames=null,_lottieGlobal={
          
        };function resetFrame(){
          _lottieGlobal={
            
          }
        }
        function $bm_isInstanceOfArray(e){
          return e.constructor===Array||e.constructor===Float32Array
        }
        function isNumerable(e,i){
          return e==="number"||i instanceof Number||e==="boolean"||e==="string"
        }
        function $bm_neg(e){
          var i=_typeof$1(e);if(i==="number"||e instanceof Number||i==="boolean")return-e;if($bm_isInstanceOfArray(e)){
            var s,r=e.length,a=[];for(s=0;s<r;s+=1)a[s]=-e[s];return a
          }
          return e.propType?e.v:-e
        }
        initialize$2(BMMath);var easeInBez=BezierFactory.getBezierEasing(.333,0,.833,.833,"easeIn").get,easeOutBez=BezierFactory.getBezierEasing(.167,.167,.667,1,"easeOut").get,easeInOutBez=BezierFactory.getBezierEasing(.33,0,.667,1,"easeInOut").get;function sum(e,i){
          var s=_typeof$1(e),r=_typeof$1(i);if(isNumerable(s,e)&&isNumerable(r,i)||s==="string"||r==="string")return e+i;if($bm_isInstanceOfArray(e)&&isNumerable(r,i))return(e=e.slice(0))[0]+=i,e;if(isNumerable(s,e)&&$bm_isInstanceOfArray(i))return(i=i.slice(0))[0]=e+i[0],i;if($bm_isInstanceOfArray(e)&&$bm_isInstanceOfArray(i)){
            for(var a=0,n=e.length,o=i.length,l=[];a<n||a<o;)(typeof e[a]=="number"||e[a]instanceof Number)&&(typeof i[a]=="number"||i[a]instanceof Number)?l[a]=e[a]+i[a]:l[a]=i[a]===void 0?e[a]:e[a]||i[a],a+=1;return l
          }
          return 0
        }
        var add=sum;function sub(e,i){
          var s=_typeof$1(e),r=_typeof$1(i);if(isNumerable(s,e)&&isNumerable(r,i))return s==="string"&&(e=parseInt(e,10)),r==="string"&&(i=parseInt(i,10)),e-i;if($bm_isInstanceOfArray(e)&&isNumerable(r,i))return(e=e.slice(0))[0]-=i,e;if(isNumerable(s,e)&&$bm_isInstanceOfArray(i))return(i=i.slice(0))[0]=e-i[0],i;if($bm_isInstanceOfArray(e)&&$bm_isInstanceOfArray(i)){
            for(var a=0,n=e.length,o=i.length,l=[];a<n||a<o;)(typeof e[a]=="number"||e[a]instanceof Number)&&(typeof i[a]=="number"||i[a]instanceof Number)?l[a]=e[a]-i[a]:l[a]=i[a]===void 0?e[a]:e[a]||i[a],a+=1;return l
          }
          return 0
        }
        function mul(e,i){
          var s,r,a,n=_typeof$1(e),o=_typeof$1(i);if(isNumerable(n,e)&&isNumerable(o,i))return e*i;if($bm_isInstanceOfArray(e)&&isNumerable(o,i)){
            for(a=e.length,s=createTypedArray("float32",a),r=0;r<a;r+=1)s[r]=e[r]*i;return s
          }
          if(isNumerable(n,e)&&$bm_isInstanceOfArray(i)){
            for(a=i.length,s=createTypedArray("float32",a),r=0;r<a;r+=1)s[r]=e*i[r];return s
          }
          return 0
        }
        function div(e,i){
          var s,r,a,n=_typeof$1(e),o=_typeof$1(i);if(isNumerable(n,e)&&isNumerable(o,i))return e/i;if($bm_isInstanceOfArray(e)&&isNumerable(o,i)){
            for(a=e.length,s=createTypedArray("float32",a),r=0;r<a;r+=1)s[r]=e[r]/i;return s
          }
          if(isNumerable(n,e)&&$bm_isInstanceOfArray(i)){
            for(a=i.length,s=createTypedArray("float32",a),r=0;r<a;r+=1)s[r]=e/i[r];return s
          }
          return 0
        }
        function mod(e,i){
          return typeof e=="string"&&(e=parseInt(e,10)),typeof i=="string"&&(i=parseInt(i,10)),e%i
        }
        var $bm_sum=sum,$bm_sub=sub,$bm_mul=mul,$bm_div=div,$bm_mod=mod;function clamp(e,i,s){
          if(i>s){
            var r=s;s=i,i=r
          }
          return Math.min(Math.max(e,i),s)
        }
        function radiansToDegrees(e){
          return e/degToRads
        }
        var radians_to_degrees=radiansToDegrees;function degreesToRadians(e){
          return e*degToRads
        }
        var degrees_to_radians=radiansToDegrees,helperLengthArray=[0,0,0,0,0,0];function length(e,i){
          if(typeof e=="number"||e instanceof Number)return i=i||0,Math.abs(e-i);var s;i||(i=helperLengthArray);var r=Math.min(e.length,i.length),a=0;for(s=0;s<r;s+=1)a+=Math.pow(i[s]-e[s],2);return Math.sqrt(a)
        }
        function normalize(e){
          return div(e,length(e))
        }
        function rgbToHsl(e){
          var i,s,r=e[0],a=e[1],n=e[2],o=Math.max(r,a,n),l=Math.min(r,a,n),c=(o+l)/2;if(o===l)i=0,s=0;else{
            var p=o-l;switch(s=c>.5?p/(2-o-l):p/(o+l),o){
              case r:i=(a-n)/p+(a<n?6:0);break;case a:i=(n-r)/p+2;break;case n:i=(r-a)/p+4
            }
            i/=6
          }
          return[i,s,c,e[3]]
        }
        function hue2rgb(e,i,s){
          return s<0&&(s+=1),s>1&&(s-=1),s<1/6?e+6*(i-e)*s:s<.5?i:s<2/3?e+(i-e)*(2/3-s)*6:e
        }
        function hslToRgb(e){
          var i,s,r,a=e[0],n=e[1],o=e[2];if(n===0)i=o,r=o,s=o;else{
            var l=o<.5?o*(1+n):o+n-o*n,c=2*o-l;i=hue2rgb(c,l,a+1/3),s=hue2rgb(c,l,a),r=hue2rgb(c,l,a-1/3)
          }
          return[i,s,r,e[3]]
        }
        function linear(e,i,s,r,a){
          if(r!==void 0&&a!==void 0||(r=i,a=s,i=0,s=1),s<i){
            var n=s;s=i,i=n
          }
          if(e<=i)return r;if(e>=s)return a;var o,l=s===i?0:(e-i)/(s-i);if(!r.length)return r+(a-r)*l;var c=r.length,p=createTypedArray("float32",c);for(o=0;o<c;o+=1)p[o]=r[o]+(a[o]-r[o])*l;return p
        }
        function random(e,i){
          if(i===void 0&&(e===void 0?(e=0,i=1):(i=e,e=void 0)),i.length){
            var s,r=i.length;e||(e=createTypedArray("float32",r));var a=createTypedArray("float32",r),n=BMMath.random();for(s=0;s<r;s+=1)a[s]=e[s]+n*(i[s]-e[s]);return a
          }
          return e===void 0&&(e=0),e+BMMath.random()*(i-e)
        }
        function createPath(e,i,s,r){
          var a,n=e.length,o=shapePool.newElement();o.setPathData(!!r,n);var l,c,p=[0,0];for(a=0;a<n;a+=1)l=i&&i[a]?i[a]:p,c=s&&s[a]?s[a]:p,o.setTripleAt(e[a][0],e[a][1],c[0]+e[a][0],c[1]+e[a][1],l[0]+e[a][0],l[1]+e[a][1],a,!0);return o
        }
        function initiateExpression(elem,data,property){
          function noOp(e){
            return e
          }
          if(!elem.globalData.renderConfig.runExpressions)return noOp;var val=data.x,needsVelocity=/velocity(?![\w\d])/.test(val),_needsRandom=val.indexOf("random")!==-1,elemType=elem.data.ty,transform,$bm_transform,content,effect,thisProperty=property;thisProperty._name=elem.data.nm,thisProperty.valueAtTime=thisProperty.getValueAtTime,Object.defineProperty(thisProperty,"value",{
            get:function(){
              return thisProperty.v
            }
          }),elem.comp.frameDuration=1/elem.comp.globalData.frameRate,elem.comp.displayStartTime=0;var inPoint=elem.data.ip/elem.comp.globalData.frameRate,outPoint=elem.data.op/elem.comp.globalData.frameRate,width=elem.data.sw?elem.data.sw:0,height=elem.data.sh?elem.data.sh:0,name=elem.data.nm,loopIn,loop_in,loopOut,loop_out,smooth,toWorld,fromWorld,fromComp,toComp,fromCompToSurface,position,rotation,anchorPoint,scale,thisLayer,thisComp,mask,valueAtTime,velocityAtTime,scoped_bm_rt,expression_function=eval("[function _expression_function(){"+val+";scoped_bm_rt=$bm_rt}]")[0],numKeys=property.kf?data.k.length:0,active=!this.data||this.data.hd!==!0,wiggle=function(e,i){
            var s,r,a=this.pv.length?this.pv.length:1,n=createTypedArray("float32",a),o=Math.floor(5*time);for(s=0,r=0;s<o;){
              for(r=0;r<a;r+=1)n[r]+=-i+2*i*BMMath.random();s+=1
            }
            var l=5*time,c=l-Math.floor(l),p=createTypedArray("float32",a);if(a>1){
              for(r=0;r<a;r+=1)p[r]=this.pv[r]+n[r]+(-i+2*i*BMMath.random())*c;return p
            }
            return this.pv+n[0]+(-i+2*i*BMMath.random())*c
          }.bind(this);function loopInDuration(e,i){
            return loopIn(e,i,!0)
          }
          function loopOutDuration(e,i){
            return loopOut(e,i,!0)
          }
          thisProperty.loopIn&&(loopIn=thisProperty.loopIn.bind(thisProperty),loop_in=loopIn),thisProperty.loopOut&&(loopOut=thisProperty.loopOut.bind(thisProperty),loop_out=loopOut),thisProperty.smooth&&(smooth=thisProperty.smooth.bind(thisProperty)),this.getValueAtTime&&(valueAtTime=this.getValueAtTime.bind(this)),this.getVelocityAtTime&&(velocityAtTime=this.getVelocityAtTime.bind(this));var comp=elem.comp.globalData.projectInterface.bind(elem.comp.globalData.projectInterface),time,velocity,value,text,textIndex,textTotal,selectorValue;function lookAt(e,i){
            var s=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],r=Math.atan2(s[0],Math.sqrt(s[1]*s[1]+s[2]*s[2]))/degToRads;return[-Math.atan2(s[1],s[2])/degToRads,r,0]
          }
          function easeOut(e,i,s,r,a){
            return applyEase(easeOutBez,e,i,s,r,a)
          }
          function easeIn(e,i,s,r,a){
            return applyEase(easeInBez,e,i,s,r,a)
          }
          function ease(e,i,s,r,a){
            return applyEase(easeInOutBez,e,i,s,r,a)
          }
          function applyEase(e,i,s,r,a,n){
            a===void 0?(a=s,n=r):i=(i-s)/(r-s),i>1?i=1:i<0&&(i=0);var o=e(i);if($bm_isInstanceOfArray(a)){
              var l,c=a.length,p=createTypedArray("float32",c);for(l=0;l<c;l+=1)p[l]=(n[l]-a[l])*o+a[l];return p
            }
            return(n-a)*o+a
          }
          function nearestKey(e){
            var i,s,r,a=data.k.length;if(data.k.length&&typeof data.k[0]!="number")if(s=-1,(e*=elem.comp.globalData.frameRate)<data.k[0].t)s=1,r=data.k[0].t;else{
              for(i=0;i<a-1;i+=1){
                if(e===data.k[i].t){
                  s=i+1,r=data.k[i].t;break
                }
                if(e>data.k[i].t&&e<data.k[i+1].t){
                  e-data.k[i].t>data.k[i+1].t-e?(s=i+2,r=data.k[i+1].t):(s=i+1,r=data.k[i].t);break
                }
              }
              s===-1&&(s=i+1,r=data.k[i].t)
            }
            else s=0,r=0;var n={
              
            };return n.index=s,n.time=r/elem.comp.globalData.frameRate,n
          }
          function key(e){
            var i,s,r;if(!data.k.length||typeof data.k[0]=="number")throw new Error("The property has no keyframe at index "+e);e-=1,i={
              time:data.k[e].t/elem.comp.globalData.frameRate,value:[]
            };var a=Object.prototype.hasOwnProperty.call(data.k[e],"s")?data.k[e].s:data.k[e-1].e;for(r=a.length,s=0;s<r;s+=1)i[s]=a[s],i.value[s]=a[s];return i
          }
          function framesToTime(e,i){
            return i||(i=elem.comp.globalData.frameRate),e/i
          }
          function timeToFrames(e,i){
            return e||e===0||(e=time),i||(i=elem.comp.globalData.frameRate),e*i
          }
          function seedRandom(e){
            BMMath.seedrandom(randSeed+e)
          }
          function sourceRectAtTime(){
            return elem.sourceRectAtTime()
          }
          function substring(e,i){
            return typeof value=="string"?i===void 0?value.substring(e):value.substring(e,i):""
          }
          function substr(e,i){
            return typeof value=="string"?i===void 0?value.substr(e):value.substr(e,i):""
          }
          function posterizeTime(e){
            time=e===0?0:Math.floor(time*e)/e,value=valueAtTime(time)
          }
          var index=elem.data.ind,hasParent=!(!elem.hierarchy||!elem.hierarchy.length),parent,randSeed=Math.floor(1e6*Math.random()),globalData=elem.globalData;function executeExpression(e){
            return value=e,this.frameExpressionId===elem.globalData.frameId&&this.propType!=="textSelector"?value:(this.propType==="textSelector"&&(textIndex=this.textIndex,textTotal=this.textTotal,selectorValue=this.selectorValue),thisLayer||(text=elem.layerInterface.text,thisLayer=elem.layerInterface,thisComp=elem.comp.compInterface,toWorld=thisLayer.toWorld.bind(thisLayer),fromWorld=thisLayer.fromWorld.bind(thisLayer),fromComp=thisLayer.fromComp.bind(thisLayer),toComp=thisLayer.toComp.bind(thisLayer),mask=thisLayer.mask?thisLayer.mask.bind(thisLayer):null,fromCompToSurface=fromComp),transform||(transform=elem.layerInterface("ADBE Transform Group"),$bm_transform=transform,transform&&(anchorPoint=transform.anchorPoint)),elemType!==4||content||(content=thisLayer("ADBE Root Vectors Group")),effect||(effect=thisLayer(4)),(hasParent=!(!elem.hierarchy||!elem.hierarchy.length))&&!parent&&(parent=elem.hierarchy[0].layerInterface),time=this.comp.renderedFrame/this.comp.globalData.frameRate,_needsRandom&&seedRandom(randSeed+time),needsVelocity&&(velocity=velocityAtTime(time)),expression_function(),this.frameExpressionId=elem.globalData.frameId,scoped_bm_rt=scoped_bm_rt.propType===propTypes.SHAPE?scoped_bm_rt.v:scoped_bm_rt)
          }
          return executeExpression.__preventDeadCodeRemoval=[$bm_transform,anchorPoint,time,velocity,inPoint,outPoint,width,height,name,loop_in,loop_out,smooth,toComp,fromCompToSurface,toWorld,fromWorld,mask,position,rotation,scale,thisComp,numKeys,active,wiggle,loopInDuration,loopOutDuration,comp,lookAt,easeOut,easeIn,ease,nearestKey,key,text,textIndex,textTotal,selectorValue,framesToTime,timeToFrames,sourceRectAtTime,substring,substr,posterizeTime,index,globalData],executeExpression
        }
        return ob.initiateExpression=initiateExpression,ob.__preventDeadCodeRemoval=[window,document,XMLHttpRequest,fetch,frames,$bm_neg,add,$bm_sum,$bm_sub,$bm_mul,$bm_div,$bm_mod,clamp,radians_to_degrees,degreesToRadians,degrees_to_radians,normalize,rgbToHsl,hslToRgb,linear,random,createPath,_lottieGlobal],ob.resetFrame=resetFrame,ob
      })(),Expressions=(function(){
        var e={
          initExpressions:function(i){
            var s=0,r=[];i.renderer.compInterface=CompExpressionInterface(i.renderer),i.renderer.globalData.projectInterface.registerComposition(i.renderer),i.renderer.globalData.pushExpression=function(){
              s+=1
            },i.renderer.globalData.popExpression=function(){
              (s-=1)==0&&(function(){
                var a,n=r.length;for(a=0;a<n;a+=1)r[a].release();r.length=0
              })()
            },i.renderer.globalData.registerExpressionProperty=function(a){
              r.indexOf(a)===-1&&r.push(a)
            }
          }
        };return e.resetFrame=ExpressionManager.resetFrame,e
      })(),MaskManagerInterface=(function(){
        function e(i,s){
          this._mask=i,this._data=s
        }
        return Object.defineProperty(e.prototype,"maskPath",{
          get:function(){
            return this._mask.prop.k&&this._mask.prop.getValue(),this._mask.prop
          }
        }),Object.defineProperty(e.prototype,"maskOpacity",{
          get:function(){
            return this._mask.op.k&&this._mask.op.getValue(),100*this._mask.op.v
          }
        }),function(i){
          var s,r=createSizedArray(i.viewData.length),a=i.viewData.length;for(s=0;s<a;s+=1)r[s]=new e(i.viewData[s],i.masksProperties[s]);return function(n){
            for(s=0;s<a;){
              if(i.masksProperties[s].nm===n)return r[s];s+=1
            }
            return null
          }
        }
      })(),ExpressionPropertyInterface=(function(){
        var e={
          pv:0,v:0,mult:1
        },i={
          pv:[0,0,0],v:[0,0,0],mult:1
        };function s(a,n,o){
          Object.defineProperty(a,"velocity",{
            get:function(){
              return n.getVelocityAtTime(n.comp.currentFrame)
            }
          }),a.numKeys=n.keyframes?n.keyframes.length:0,a.key=function(l){
            if(!a.numKeys)return 0;var c="";c="s"in n.keyframes[l-1]?n.keyframes[l-1].s:"e"in n.keyframes[l-2]?n.keyframes[l-2].e:n.keyframes[l-2].s;var p=o==="unidimensional"?new Number(c):Object.assign({
              
            },c);return p.time=n.keyframes[l-1].t/n.elem.comp.globalData.frameRate,p.value=o==="unidimensional"?c[0]:c,p
          },a.valueAtTime=n.getValueAtTime,a.speedAtTime=n.getSpeedAtTime,a.velocityAtTime=n.getVelocityAtTime,a.propertyGroup=n.propertyGroup
        }
        function r(){
          return e
        }
        return function(a){
          return a?a.propType==="unidimensional"?(function(n){
            n&&"pv"in n||(n=e);var o=1/n.mult,l=n.pv*o,c=new Number(l);return c.value=l,s(c,n,"unidimensional"),function(){
              return n.k&&n.getValue(),l=n.v*o,c.value!==l&&((c=new Number(l)).value=l,c[0]=l,s(c,n,"unidimensional")),c
            }
          })(a):(function(n){
            n&&"pv"in n||(n=i);var o=1/n.mult,l=n.data&&n.data.l||n.pv.length,c=createTypedArray("float32",l),p=createTypedArray("float32",l);return c.value=p,s(c,n,"multidimensional"),function(){
              n.k&&n.getValue();for(var d=0;d<l;d+=1)p[d]=n.v[d]*o,c[d]=p[d];return c
            }
          })(a):r
        }
      })(),TransformExpressionInterface=function(e){
        function i(o){
          switch(o){
            case"scale":case"Scale":case"ADBE Scale":case 6:return i.scale;case"rotation":case"Rotation":case"ADBE Rotation":case"ADBE Rotate Z":case 10:return i.rotation;case"ADBE Rotate X":return i.xRotation;case"ADBE Rotate Y":return i.yRotation;case"position":case"Position":case"ADBE Position":case 2:return i.position;case"ADBE Position_0":return i.xPosition;case"ADBE Position_1":return i.yPosition;case"ADBE Position_2":return i.zPosition;case"anchorPoint":case"AnchorPoint":case"Anchor Point":case"ADBE AnchorPoint":case 1:return i.anchorPoint;case"opacity":case"Opacity":case 11:return i.opacity;default:return null
          }
        }
        var s,r,a,n;return Object.defineProperty(i,"rotation",{
          get:ExpressionPropertyInterface(e.r||e.rz)
        }),Object.defineProperty(i,"zRotation",{
          get:ExpressionPropertyInterface(e.rz||e.r)
        }),Object.defineProperty(i,"xRotation",{
          get:ExpressionPropertyInterface(e.rx)
        }),Object.defineProperty(i,"yRotation",{
          get:ExpressionPropertyInterface(e.ry)
        }),Object.defineProperty(i,"scale",{
          get:ExpressionPropertyInterface(e.s)
        }),e.p?n=ExpressionPropertyInterface(e.p):(s=ExpressionPropertyInterface(e.px),r=ExpressionPropertyInterface(e.py),e.pz&&(a=ExpressionPropertyInterface(e.pz))),Object.defineProperty(i,"position",{
          get:function(){
            return e.p?n():[s(),r(),a?a():0]
          }
        }),Object.defineProperty(i,"xPosition",{
          get:ExpressionPropertyInterface(e.px)
        }),Object.defineProperty(i,"yPosition",{
          get:ExpressionPropertyInterface(e.py)
        }),Object.defineProperty(i,"zPosition",{
          get:ExpressionPropertyInterface(e.pz)
        }),Object.defineProperty(i,"anchorPoint",{
          get:ExpressionPropertyInterface(e.a)
        }),Object.defineProperty(i,"opacity",{
          get:ExpressionPropertyInterface(e.o)
        }),Object.defineProperty(i,"skew",{
          get:ExpressionPropertyInterface(e.sk)
        }),Object.defineProperty(i,"skewAxis",{
          get:ExpressionPropertyInterface(e.sa)
        }),Object.defineProperty(i,"orientation",{
          get:ExpressionPropertyInterface(e.or)
        }),i
      },LayerExpressionInterface=(function(){
        function e(p){
          var d=new Matrix;return p!==void 0?this._elem.finalTransform.mProp.getValueAtTime(p).clone(d):this._elem.finalTransform.mProp.applyToMatrix(d),d
        }
        function i(p,d){
          var u=this.getMatrix(d);return u.props[12]=0,u.props[13]=0,u.props[14]=0,this.applyPoint(u,p)
        }
        function s(p,d){
          var u=this.getMatrix(d);return this.applyPoint(u,p)
        }
        function r(p,d){
          var u=this.getMatrix(d);return u.props[12]=0,u.props[13]=0,u.props[14]=0,this.invertPoint(u,p)
        }
        function a(p,d){
          var u=this.getMatrix(d);return this.invertPoint(u,p)
        }
        function n(p,d){
          if(this._elem.hierarchy&&this._elem.hierarchy.length){
            var u,x=this._elem.hierarchy.length;for(u=0;u<x;u+=1)this._elem.hierarchy[u].finalTransform.mProp.applyToMatrix(p)
          }
          return p.applyToPointArray(d[0],d[1],d[2]||0)
        }
        function o(p,d){
          if(this._elem.hierarchy&&this._elem.hierarchy.length){
            var u,x=this._elem.hierarchy.length;for(u=0;u<x;u+=1)this._elem.hierarchy[u].finalTransform.mProp.applyToMatrix(p)
          }
          return p.inversePoint(d)
        }
        function l(p){
          var d=new Matrix;if(d.reset(),this._elem.finalTransform.mProp.applyToMatrix(d),this._elem.hierarchy&&this._elem.hierarchy.length){
            var u,x=this._elem.hierarchy.length;for(u=0;u<x;u+=1)this._elem.hierarchy[u].finalTransform.mProp.applyToMatrix(d);return d.inversePoint(p)
          }
          return d.inversePoint(p)
        }
        function c(){
          return[1,1,1,1]
        }
        return function(p){
          var d;function u(g){
            switch(g){
              case"ADBE Root Vectors Group":case"Contents":case 2:return u.shapeInterface;case 1:case 6:case"Transform":case"transform":case"ADBE Transform Group":return d;case 4:case"ADBE Effect Parade":case"effects":case"Effects":return u.effect;case"ADBE Text Properties":return u.textInterface;default:return null
            }
          }
          u.getMatrix=e,u.invertPoint=o,u.applyPoint=n,u.toWorld=s,u.toWorldVec=i,u.fromWorld=a,u.fromWorldVec=r,u.toComp=s,u.fromComp=l,u.sampleImage=c,u.sourceRectAtTime=p.sourceRectAtTime.bind(p),u._elem=p;var x=getDescriptor(d=TransformExpressionInterface(p.finalTransform.mProp),"anchorPoint");return Object.defineProperties(u,{
            hasParent:{
              get:function(){
                return p.hierarchy.length
              }
            },parent:{
              get:function(){
                return p.hierarchy[0].layerInterface
              }
            },rotation:getDescriptor(d,"rotation"),scale:getDescriptor(d,"scale"),position:getDescriptor(d,"position"),opacity:getDescriptor(d,"opacity"),anchorPoint:x,anchor_point:x,transform:{
              get:function(){
                return d
              }
            },active:{
              get:function(){
                return p.isInRange
              }
            }
          }),u.startTime=p.data.st,u.index=p.data.ind,u.source=p.data.refId,u.height=p.data.ty===0?p.data.h:100,u.width=p.data.ty===0?p.data.w:100,u.inPoint=p.data.ip/p.comp.globalData.frameRate,u.outPoint=p.data.op/p.comp.globalData.frameRate,u._name=p.data.nm,u.registerMaskInterface=function(g){
            u.mask=new MaskManagerInterface(g,p)
          },u.registerEffectsInterface=function(g){
            u.effect=g
          },u
        }
      })(),propertyGroupFactory=function(e,i){
        return function(s){
          return(s=s===void 0?1:s)<=0?e:i(s-1)
        }
      },PropertyInterface=function(e,i){
        var s={
          _name:e
        };return function(r){
          return(r=r===void 0?1:r)<=0?s:i(r-1)
        }
      },EffectsExpressionInterface=(function(){
        var e={
          createEffectsInterface:function(r,a){
            if(r.effectsManager){
              var n,o=[],l=r.data.ef,c=r.effectsManager.effectElements.length;for(n=0;n<c;n+=1)o.push(i(l[n],r.effectsManager.effectElements[n],a,r));var p=r.data.ef||[],d=function(u){
                for(n=0,c=p.length;n<c;){
                  if(u===p[n].nm||u===p[n].mn||u===p[n].ix)return o[n];n+=1
                }
                return null
              };return Object.defineProperty(d,"numProperties",{
                get:function(){
                  return p.length
                }
              }),d
            }
            return null
          }
        };function i(r,a,n,o){
          function l(x){
            for(var g=r.ef,f=0,y=g.length;f<y;){
              if(x===g[f].nm||x===g[f].mn||x===g[f].ix)return g[f].ty===5?d[f]:d[f]();f+=1
            }
            throw new Error
          }
          var c,p=propertyGroupFactory(l,n),d=[],u=r.ef.length;for(c=0;c<u;c+=1)r.ef[c].ty===5?d.push(i(r.ef[c],a.effectElements[c],a.effectElements[c].propertyGroup,o)):d.push(s(a.effectElements[c],r.ef[c].ty,o,p));return r.mn==="ADBE Color Control"&&Object.defineProperty(l,"color",{
            get:function(){
              return d[0]()
            }
          }),Object.defineProperties(l,{
            numProperties:{
              get:function(){
                return r.np
              }
            },_name:{
              value:r.nm
            },propertyGroup:{
              value:p
            }
          }),l.enabled=r.en!==0,l.active=l.enabled,l
        }
        function s(r,a,n,o){
          var l=ExpressionPropertyInterface(r.p);return r.p.setGroupProperty&&r.p.setGroupProperty(PropertyInterface("",o)),function(){
            return a===10?n.comp.compInterface(r.p.v):l()
          }
        }
        return e
      })(),ShapePathInterface=function(e,i,s){
        var r=i.sh;function a(o){
          return o==="Shape"||o==="shape"||o==="Path"||o==="path"||o==="ADBE Vector Shape"||o===2?a.path:null
        }
        var n=propertyGroupFactory(a,s);return r.setGroupProperty(PropertyInterface("Path",n)),Object.defineProperties(a,{
          path:{
            get:function(){
              return r.k&&r.getValue(),r
            }
          },shape:{
            get:function(){
              return r.k&&r.getValue(),r
            }
          },_name:{
            value:e.nm
          },ix:{
            value:e.ix
          },propertyIndex:{
            value:e.ix
          },mn:{
            value:e.mn
          },propertyGroup:{
            value:s
          }
        }),a
      },ShapeExpressionInterface=(function(){
        function e(g,f,y){
          var m,b=[],E=g?g.length:0;for(m=0;m<E;m+=1)g[m].ty==="gr"?b.push(i(g[m],f[m],y)):g[m].ty==="fl"?b.push(s(g[m],f[m],y)):g[m].ty==="st"?b.push(n(g[m],f[m],y)):g[m].ty==="tm"?b.push(o(g[m],f[m],y)):g[m].ty==="tr"||(g[m].ty==="el"?b.push(c(g[m],f[m],y)):g[m].ty==="sr"?b.push(p(g[m],f[m],y)):g[m].ty==="sh"?b.push(ShapePathInterface(g[m],f[m],y)):g[m].ty==="rc"?b.push(d(g[m],f[m],y)):g[m].ty==="rd"?b.push(u(g[m],f[m],y)):g[m].ty==="rp"?b.push(x(g[m],f[m],y)):g[m].ty==="gf"?b.push(r(g[m],f[m],y)):b.push(a(g[m],f[m])));return b
        }
        function i(g,f,y){
          var m=function(_){
            switch(_){
              case"ADBE Vectors Group":case"Contents":case 2:return m.content;default:return m.transform
            }
          };m.propertyGroup=propertyGroupFactory(m,y);var b=(function(_,k,P){
            var M,j=function(D){
              for(var R=0,S=M.length;R<S;){
                if(M[R]._name===D||M[R].mn===D||M[R].propertyIndex===D||M[R].ix===D||M[R].ind===D)return M[R];R+=1
              }
              return typeof D=="number"?M[D-1]:null
            };j.propertyGroup=propertyGroupFactory(j,P),M=e(_.it,k.it,j.propertyGroup),j.numProperties=M.length;var C=l(_.it[_.it.length-1],k.it[k.it.length-1],j.propertyGroup);return j.transform=C,j.propertyIndex=_.cix,j._name=_.nm,j
          })(g,f,m.propertyGroup),E=l(g.it[g.it.length-1],f.it[f.it.length-1],m.propertyGroup);return m.content=b,m.transform=E,Object.defineProperty(m,"_name",{
            get:function(){
              return g.nm
            }
          }),m.numProperties=g.np,m.propertyIndex=g.ix,m.nm=g.nm,m.mn=g.mn,m
        }
        function s(g,f,y){
          function m(b){
            return b==="Color"||b==="color"?m.color:b==="Opacity"||b==="opacity"?m.opacity:null
          }
          return Object.defineProperties(m,{
            color:{
              get:ExpressionPropertyInterface(f.c)
            },opacity:{
              get:ExpressionPropertyInterface(f.o)
            },_name:{
              value:g.nm
            },mn:{
              value:g.mn
            }
          }),f.c.setGroupProperty(PropertyInterface("Color",y)),f.o.setGroupProperty(PropertyInterface("Opacity",y)),m
        }
        function r(g,f,y){
          function m(b){
            return b==="Start Point"||b==="start point"?m.startPoint:b==="End Point"||b==="end point"?m.endPoint:b==="Opacity"||b==="opacity"?m.opacity:null
          }
          return Object.defineProperties(m,{
            startPoint:{
              get:ExpressionPropertyInterface(f.s)
            },endPoint:{
              get:ExpressionPropertyInterface(f.e)
            },opacity:{
              get:ExpressionPropertyInterface(f.o)
            },type:{
              get:function(){
                return"a"
              }
            },_name:{
              value:g.nm
            },mn:{
              value:g.mn
            }
          }),f.s.setGroupProperty(PropertyInterface("Start Point",y)),f.e.setGroupProperty(PropertyInterface("End Point",y)),f.o.setGroupProperty(PropertyInterface("Opacity",y)),m
        }
        function a(){
          return function(){
            return null
          }
        }
        function n(g,f,y){
          var m,b=propertyGroupFactory(M,y),E=propertyGroupFactory(P,b);function _(j){
            Object.defineProperty(P,g.d[j].nm,{
              get:ExpressionPropertyInterface(f.d.dataProps[j].p)
            })
          }
          var k=g.d?g.d.length:0,P={
            
          };for(m=0;m<k;m+=1)_(m),f.d.dataProps[m].p.setGroupProperty(E);function M(j){
            return j==="Color"||j==="color"?M.color:j==="Opacity"||j==="opacity"?M.opacity:j==="Stroke Width"||j==="stroke width"?M.strokeWidth:null
          }
          return Object.defineProperties(M,{
            color:{
              get:ExpressionPropertyInterface(f.c)
            },opacity:{
              get:ExpressionPropertyInterface(f.o)
            },strokeWidth:{
              get:ExpressionPropertyInterface(f.w)
            },dash:{
              get:function(){
                return P
              }
            },_name:{
              value:g.nm
            },mn:{
              value:g.mn
            }
          }),f.c.setGroupProperty(PropertyInterface("Color",b)),f.o.setGroupProperty(PropertyInterface("Opacity",b)),f.w.setGroupProperty(PropertyInterface("Stroke Width",b)),M
        }
        function o(g,f,y){
          function m(E){
            return E===g.e.ix||E==="End"||E==="end"?m.end:E===g.s.ix?m.start:E===g.o.ix?m.offset:null
          }
          var b=propertyGroupFactory(m,y);return m.propertyIndex=g.ix,f.s.setGroupProperty(PropertyInterface("Start",b)),f.e.setGroupProperty(PropertyInterface("End",b)),f.o.setGroupProperty(PropertyInterface("Offset",b)),m.propertyIndex=g.ix,m.propertyGroup=y,Object.defineProperties(m,{
            start:{
              get:ExpressionPropertyInterface(f.s)
            },end:{
              get:ExpressionPropertyInterface(f.e)
            },offset:{
              get:ExpressionPropertyInterface(f.o)
            },_name:{
              value:g.nm
            }
          }),m.mn=g.mn,m
        }
        function l(g,f,y){
          function m(E){
            return g.a.ix===E||E==="Anchor Point"?m.anchorPoint:g.o.ix===E||E==="Opacity"?m.opacity:g.p.ix===E||E==="Position"?m.position:g.r.ix===E||E==="Rotation"||E==="ADBE Vector Rotation"?m.rotation:g.s.ix===E||E==="Scale"?m.scale:g.sk&&g.sk.ix===E||E==="Skew"?m.skew:g.sa&&g.sa.ix===E||E==="Skew Axis"?m.skewAxis:null
          }
          var b=propertyGroupFactory(m,y);return f.transform.mProps.o.setGroupProperty(PropertyInterface("Opacity",b)),f.transform.mProps.p.setGroupProperty(PropertyInterface("Position",b)),f.transform.mProps.a.setGroupProperty(PropertyInterface("Anchor Point",b)),f.transform.mProps.s.setGroupProperty(PropertyInterface("Scale",b)),f.transform.mProps.r.setGroupProperty(PropertyInterface("Rotation",b)),f.transform.mProps.sk&&(f.transform.mProps.sk.setGroupProperty(PropertyInterface("Skew",b)),f.transform.mProps.sa.setGroupProperty(PropertyInterface("Skew Angle",b))),f.transform.op.setGroupProperty(PropertyInterface("Opacity",b)),Object.defineProperties(m,{
            opacity:{
              get:ExpressionPropertyInterface(f.transform.mProps.o)
            },position:{
              get:ExpressionPropertyInterface(f.transform.mProps.p)
            },anchorPoint:{
              get:ExpressionPropertyInterface(f.transform.mProps.a)
            },scale:{
              get:ExpressionPropertyInterface(f.transform.mProps.s)
            },rotation:{
              get:ExpressionPropertyInterface(f.transform.mProps.r)
            },skew:{
              get:ExpressionPropertyInterface(f.transform.mProps.sk)
            },skewAxis:{
              get:ExpressionPropertyInterface(f.transform.mProps.sa)
            },_name:{
              value:g.nm
            }
          }),m.ty="tr",m.mn=g.mn,m.propertyGroup=y,m
        }
        function c(g,f,y){
          function m(_){
            return g.p.ix===_?m.position:g.s.ix===_?m.size:null
          }
          var b=propertyGroupFactory(m,y);m.propertyIndex=g.ix;var E=f.sh.ty==="tm"?f.sh.prop:f.sh;return E.s.setGroupProperty(PropertyInterface("Size",b)),E.p.setGroupProperty(PropertyInterface("Position",b)),Object.defineProperties(m,{
            size:{
              get:ExpressionPropertyInterface(E.s)
            },position:{
              get:ExpressionPropertyInterface(E.p)
            },_name:{
              value:g.nm
            }
          }),m.mn=g.mn,m
        }
        function p(g,f,y){
          function m(_){
            return g.p.ix===_?m.position:g.r.ix===_?m.rotation:g.pt.ix===_?m.points:g.or.ix===_||_==="ADBE Vector Star Outer Radius"?m.outerRadius:g.os.ix===_?m.outerRoundness:!g.ir||g.ir.ix!==_&&_!=="ADBE Vector Star Inner Radius"?g.is&&g.is.ix===_?m.innerRoundness:null:m.innerRadius
          }
          var b=propertyGroupFactory(m,y),E=f.sh.ty==="tm"?f.sh.prop:f.sh;return m.propertyIndex=g.ix,E.or.setGroupProperty(PropertyInterface("Outer Radius",b)),E.os.setGroupProperty(PropertyInterface("Outer Roundness",b)),E.pt.setGroupProperty(PropertyInterface("Points",b)),E.p.setGroupProperty(PropertyInterface("Position",b)),E.r.setGroupProperty(PropertyInterface("Rotation",b)),g.ir&&(E.ir.setGroupProperty(PropertyInterface("Inner Radius",b)),E.is.setGroupProperty(PropertyInterface("Inner Roundness",b))),Object.defineProperties(m,{
            position:{
              get:ExpressionPropertyInterface(E.p)
            },rotation:{
              get:ExpressionPropertyInterface(E.r)
            },points:{
              get:ExpressionPropertyInterface(E.pt)
            },outerRadius:{
              get:ExpressionPropertyInterface(E.or)
            },outerRoundness:{
              get:ExpressionPropertyInterface(E.os)
            },innerRadius:{
              get:ExpressionPropertyInterface(E.ir)
            },innerRoundness:{
              get:ExpressionPropertyInterface(E.is)
            },_name:{
              value:g.nm
            }
          }),m.mn=g.mn,m
        }
        function d(g,f,y){
          function m(_){
            return g.p.ix===_?m.position:g.r.ix===_?m.roundness:g.s.ix===_||_==="Size"||_==="ADBE Vector Rect Size"?m.size:null
          }
          var b=propertyGroupFactory(m,y),E=f.sh.ty==="tm"?f.sh.prop:f.sh;return m.propertyIndex=g.ix,E.p.setGroupProperty(PropertyInterface("Position",b)),E.s.setGroupProperty(PropertyInterface("Size",b)),E.r.setGroupProperty(PropertyInterface("Rotation",b)),Object.defineProperties(m,{
            position:{
              get:ExpressionPropertyInterface(E.p)
            },roundness:{
              get:ExpressionPropertyInterface(E.r)
            },size:{
              get:ExpressionPropertyInterface(E.s)
            },_name:{
              value:g.nm
            }
          }),m.mn=g.mn,m
        }
        function u(g,f,y){
          function m(_){
            return g.r.ix===_||_==="Round Corners 1"?m.radius:null
          }
          var b=propertyGroupFactory(m,y),E=f;return m.propertyIndex=g.ix,E.rd.setGroupProperty(PropertyInterface("Radius",b)),Object.defineProperties(m,{
            radius:{
              get:ExpressionPropertyInterface(E.rd)
            },_name:{
              value:g.nm
            }
          }),m.mn=g.mn,m
        }
        function x(g,f,y){
          function m(_){
            return g.c.ix===_||_==="Copies"?m.copies:g.o.ix===_||_==="Offset"?m.offset:null
          }
          var b=propertyGroupFactory(m,y),E=f;return m.propertyIndex=g.ix,E.c.setGroupProperty(PropertyInterface("Copies",b)),E.o.setGroupProperty(PropertyInterface("Offset",b)),Object.defineProperties(m,{
            copies:{
              get:ExpressionPropertyInterface(E.c)
            },offset:{
              get:ExpressionPropertyInterface(E.o)
            },_name:{
              value:g.nm
            }
          }),m.mn=g.mn,m
        }
        return function(g,f,y){
          var m;function b(E){
            if(typeof E=="number")return(E=E===void 0?1:E)===0?y:m[E-1];for(var _=0,k=m.length;_<k;){
              if(m[_]._name===E)return m[_];_+=1
            }
            return null
          }
          return b.propertyGroup=propertyGroupFactory(b,function(){
            return y
          }),m=e(g,f,b.propertyGroup),b.numProperties=m.length,b._name="Contents",b
        }
      })(),TextExpressionInterface=function(e){
        var i;function s(r){
          return r==="ADBE Text Document"?s.sourceText:null
        }
        return Object.defineProperty(s,"sourceText",{
          get:function(){
            e.textProperty.getValue();var r=e.textProperty.currentData.t;return i&&r===i.value||((i=new String(r)).value=r||new String(r),Object.defineProperty(i,"style",{
              get:function(){
                return{
                  fillColor:e.textProperty.currentData.fc
                }
              }
            })),i
          }
        }),s
      };function _typeof(e){
        return _typeof=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){
          return typeof i
        }
        :function(i){
          return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i
        },_typeof(e)
      }
      var FootageInterface=(dataInterfaceFactory=function(e){
        function i(s){
          return s==="Outline"?i.outlineInterface():null
        }
        return i._name="Outline",i.outlineInterface=(function(s){
          var r="",a=s.getFootageData();function n(o){
            if(a[o])return r=o,_typeof(a=a[o])==="object"?n:a;var l=o.indexOf(r);if(l!==-1){
              var c=parseInt(o.substr(l+r.length),10);return _typeof(a=a[c])==="object"?n:a
            }
            return""
          }
          return function(){
            return r="",a=s.getFootageData(),n
          }
        })(e),i
      },function(e){
        function i(s){
          return s==="Data"?i.dataInterface:null
        }
        return i._name="Data",i.dataInterface=dataInterfaceFactory(e),i
      }),dataInterfaceFactory,interfaces={
        layer:LayerExpressionInterface,effects:EffectsExpressionInterface,comp:CompExpressionInterface,shape:ShapeExpressionInterface,text:TextExpressionInterface,footage:FootageInterface
      };function getInterface(e){
        return interfaces[e]||null
      }
      var expressionHelpers={
        searchExpressions:function(e,i,s){
          i.x&&(s.k=!0,s.x=!0,s.initiateExpression=ExpressionManager.initiateExpression,s.effectsSequence.push(s.initiateExpression(e,i,s).bind(s)))
        },getSpeedAtTime:function(e){
          var i=this.getValueAtTime(e),s=this.getValueAtTime(e+-.01),r=0;if(i.length){
            var a;for(a=0;a<i.length;a+=1)r+=Math.pow(s[a]-i[a],2);r=100*Math.sqrt(r)
          }
          else r=0;return r
        },getVelocityAtTime:function(e){
          if(this.vel!==void 0)return this.vel;var i,s,r=-.001,a=this.getValueAtTime(e),n=this.getValueAtTime(e+r);if(a.length)for(i=createTypedArray("float32",a.length),s=0;s<a.length;s+=1)i[s]=(n[s]-a[s])/r;else i=(n-a)/r;return i
        },getValueAtTime:function(e){
          return e*=this.elem.globalData.frameRate,(e-=this.offsetTime)!==this._cachingAtTime.lastFrame&&(this._cachingAtTime.lastIndex=this._cachingAtTime.lastFrame<e?this._cachingAtTime.lastIndex:0,this._cachingAtTime.value=this.interpolateValue(e,this._cachingAtTime),this._cachingAtTime.lastFrame=e),this._cachingAtTime.value
        },getStaticValueAtTime:function(){
          return this.pv
        },setGroupProperty:function(e){
          this.propertyGroup=e
        }
      };function addPropertyDecorator(){
        function e(u,x,g){
          if(!this.k||!this.keyframes)return this.pv;u=u?u.toLowerCase():"";var f,y,m,b,E,_=this.comp.renderedFrame,k=this.keyframes,P=k[k.length-1].t;if(_<=P)return this.pv;if(g?y=P-(f=x?Math.abs(P-this.elem.comp.globalData.frameRate*x):Math.max(0,P-this.elem.data.ip)):((!x||x>k.length-1)&&(x=k.length-1),f=P-(y=k[k.length-1-x].t)),u==="pingpong"){
            if(Math.floor((_-y)/f)%2!=0)return this.getValueAtTime((f-(_-y)%f+y)/this.comp.globalData.frameRate,0)
          }
          else{
            if(u==="offset"){
              var M=this.getValueAtTime(y/this.comp.globalData.frameRate,0),j=this.getValueAtTime(P/this.comp.globalData.frameRate,0),C=this.getValueAtTime(((_-y)%f+y)/this.comp.globalData.frameRate,0),D=Math.floor((_-y)/f);if(this.pv.length){
                for(b=(E=new Array(M.length)).length,m=0;m<b;m+=1)E[m]=(j[m]-M[m])*D+C[m];return E
              }
              return(j-M)*D+C
            }
            if(u==="continue"){
              var R=this.getValueAtTime(P/this.comp.globalData.frameRate,0),S=this.getValueAtTime((P-.001)/this.comp.globalData.frameRate,0);if(this.pv.length){
                for(b=(E=new Array(R.length)).length,m=0;m<b;m+=1)E[m]=R[m]+(R[m]-S[m])*((_-P)/this.comp.globalData.frameRate)/5e-4;return E
              }
              return R+(_-P)/.001*(R-S)
            }
          }
          return this.getValueAtTime(((_-y)%f+y)/this.comp.globalData.frameRate,0)
        }
        function i(u,x,g){
          if(!this.k)return this.pv;u=u?u.toLowerCase():"";var f,y,m,b,E,_=this.comp.renderedFrame,k=this.keyframes,P=k[0].t;if(_>=P)return this.pv;if(g?y=P+(f=x?Math.abs(this.elem.comp.globalData.frameRate*x):Math.max(0,this.elem.data.op-P)):((!x||x>k.length-1)&&(x=k.length-1),f=(y=k[x].t)-P),u==="pingpong"){
            if(Math.floor((P-_)/f)%2==0)return this.getValueAtTime(((P-_)%f+P)/this.comp.globalData.frameRate,0)
          }
          else{
            if(u==="offset"){
              var M=this.getValueAtTime(P/this.comp.globalData.frameRate,0),j=this.getValueAtTime(y/this.comp.globalData.frameRate,0),C=this.getValueAtTime((f-(P-_)%f+P)/this.comp.globalData.frameRate,0),D=Math.floor((P-_)/f)+1;if(this.pv.length){
                for(b=(E=new Array(M.length)).length,m=0;m<b;m+=1)E[m]=C[m]-(j[m]-M[m])*D;return E
              }
              return C-(j-M)*D
            }
            if(u==="continue"){
              var R=this.getValueAtTime(P/this.comp.globalData.frameRate,0),S=this.getValueAtTime((P+.001)/this.comp.globalData.frameRate,0);if(this.pv.length){
                for(b=(E=new Array(R.length)).length,m=0;m<b;m+=1)E[m]=R[m]+(R[m]-S[m])*(P-_)/.001;return E
              }
              return R+(R-S)*(P-_)/.001
            }
          }
          return this.getValueAtTime((f-((P-_)%f+P))/this.comp.globalData.frameRate,0)
        }
        function s(u,x){
          if(!this.k)return this.pv;if(u=.5*(u||.4),(x=Math.floor(x||5))<=1)return this.pv;var g,f,y=this.comp.renderedFrame/this.comp.globalData.frameRate,m=y-u,b=x>1?(y+u-m)/(x-1):1,E=0,_=0;for(g=this.pv.length?createTypedArray("float32",this.pv.length):0;E<x;){
            if(f=this.getValueAtTime(m+E*b),this.pv.length)for(_=0;_<this.pv.length;_+=1)g[_]+=f[_];else g+=f;E+=1
          }
          if(this.pv.length)for(_=0;_<this.pv.length;_+=1)g[_]/=x;else g/=x;return g
        }
        function r(u){
          this._transformCachingAtTime||(this._transformCachingAtTime={
            v:new Matrix
          });var x=this._transformCachingAtTime.v;if(x.cloneFromProps(this.pre.props),this.appliedTransformations<1){
            var g=this.a.getValueAtTime(u);x.translate(-g[0]*this.a.mult,-g[1]*this.a.mult,g[2]*this.a.mult)
          }
          if(this.appliedTransformations<2){
            var f=this.s.getValueAtTime(u);x.scale(f[0]*this.s.mult,f[1]*this.s.mult,f[2]*this.s.mult)
          }
          if(this.sk&&this.appliedTransformations<3){
            var y=this.sk.getValueAtTime(u),m=this.sa.getValueAtTime(u);x.skewFromAxis(-y*this.sk.mult,m*this.sa.mult)
          }
          if(this.r&&this.appliedTransformations<4){
            var b=this.r.getValueAtTime(u);x.rotate(-b*this.r.mult)
          }
          else if(!this.r&&this.appliedTransformations<4){
            var E=this.rz.getValueAtTime(u),_=this.ry.getValueAtTime(u),k=this.rx.getValueAtTime(u),P=this.or.getValueAtTime(u);x.rotateZ(-E*this.rz.mult).rotateY(_*this.ry.mult).rotateX(k*this.rx.mult).rotateZ(-P[2]*this.or.mult).rotateY(P[1]*this.or.mult).rotateX(P[0]*this.or.mult)
          }
          if(this.data.p&&this.data.p.s){
            var M=this.px.getValueAtTime(u),j=this.py.getValueAtTime(u);if(this.data.p.z){
              var C=this.pz.getValueAtTime(u);x.translate(M*this.px.mult,j*this.py.mult,-C*this.pz.mult)
            }
            else x.translate(M*this.px.mult,j*this.py.mult,0)
          }
          else{
            var D=this.p.getValueAtTime(u);x.translate(D[0]*this.p.mult,D[1]*this.p.mult,-D[2]*this.p.mult)
          }
          return x
        }
        function a(){
          return this.v.clone(new Matrix)
        }
        var n=TransformPropertyFactory.getTransformProperty;TransformPropertyFactory.getTransformProperty=function(u,x,g){
          var f=n(u,x,g);return f.dynamicProperties.length?f.getValueAtTime=r.bind(f):f.getValueAtTime=a.bind(f),f.setGroupProperty=expressionHelpers.setGroupProperty,f
        };var o=PropertyFactory.getProp;PropertyFactory.getProp=function(u,x,g,f,y){
          var m=o(u,x,g,f,y);m.kf?m.getValueAtTime=expressionHelpers.getValueAtTime.bind(m):m.getValueAtTime=expressionHelpers.getStaticValueAtTime.bind(m),m.setGroupProperty=expressionHelpers.setGroupProperty,m.loopOut=e,m.loopIn=i,m.smooth=s,m.getVelocityAtTime=expressionHelpers.getVelocityAtTime.bind(m),m.getSpeedAtTime=expressionHelpers.getSpeedAtTime.bind(m),m.numKeys=x.a===1?x.k.length:0,m.propertyIndex=x.ix;var b=0;return g!==0&&(b=createTypedArray("float32",x.a===1?x.k[0].s.length:x.k.length)),m._cachingAtTime={
            lastFrame:initialDefaultFrame,lastIndex:0,value:b
          },expressionHelpers.searchExpressions(u,x,m),m.k&&y.addDynamicProperty(m),m
        };var l=ShapePropertyFactory.getConstructorFunction(),c=ShapePropertyFactory.getKeyframedConstructorFunction();function p(){
          
        }
        p.prototype={
          vertices:function(u,x){
            this.k&&this.getValue();var g,f=this.v;x!==void 0&&(f=this.getValueAtTime(x,0));var y=f._length,m=f[u],b=f.v,E=createSizedArray(y);for(g=0;g<y;g+=1)E[g]=u==="i"||u==="o"?[m[g][0]-b[g][0],m[g][1]-b[g][1]]:[m[g][0],m[g][1]];return E
          },points:function(u){
            return this.vertices("v",u)
          },inTangents:function(u){
            return this.vertices("i",u)
          },outTangents:function(u){
            return this.vertices("o",u)
          },isClosed:function(){
            return this.v.c
          },pointOnPath:function(u,x){
            var g=this.v;x!==void 0&&(g=this.getValueAtTime(x,0)),this._segmentsLength||(this._segmentsLength=bez.getSegmentsLength(g));for(var f,y=this._segmentsLength,m=y.lengths,b=y.totalLength*u,E=0,_=m.length,k=0;E<_;){
              if(k+m[E].addedLength>b){
                var P=E,M=g.c&&E===_-1?0:E+1,j=(b-k)/m[E].addedLength;f=bez.getPointInSegment(g.v[P],g.v[M],g.o[P],g.i[M],j,m[E]);break
              }
              k+=m[E].addedLength,E+=1
            }
            return f||(f=g.c?[g.v[0][0],g.v[0][1]]:[g.v[g._length-1][0],g.v[g._length-1][1]]),f
          },vectorOnPath:function(u,x,g){
            u==1?u=this.v.c:u==0&&(u=.999);var f=this.pointOnPath(u,x),y=this.pointOnPath(u+.001,x),m=y[0]-f[0],b=y[1]-f[1],E=Math.sqrt(Math.pow(m,2)+Math.pow(b,2));return E===0?[0,0]:g==="tangent"?[m/E,b/E]:[-b/E,m/E]
          },tangentOnPath:function(u,x){
            return this.vectorOnPath(u,x,"tangent")
          },normalOnPath:function(u,x){
            return this.vectorOnPath(u,x,"normal")
          },setGroupProperty:expressionHelpers.setGroupProperty,getValueAtTime:expressionHelpers.getStaticValueAtTime
        },extendPrototype([p],l),extendPrototype([p],c),c.prototype.getValueAtTime=function(u){
          return this._cachingAtTime||(this._cachingAtTime={
            shapeValue:shapePool.clone(this.pv),lastIndex:0,lastTime:initialDefaultFrame
          }),u*=this.elem.globalData.frameRate,(u-=this.offsetTime)!==this._cachingAtTime.lastTime&&(this._cachingAtTime.lastIndex=this._cachingAtTime.lastTime<u?this._caching.lastIndex:0,this._cachingAtTime.lastTime=u,this.interpolateShape(u,this._cachingAtTime.shapeValue,this._cachingAtTime)),this._cachingAtTime.shapeValue
        },c.prototype.initiateExpression=ExpressionManager.initiateExpression;var d=ShapePropertyFactory.getShapeProp;ShapePropertyFactory.getShapeProp=function(u,x,g,f,y){
          var m=d(u,x,g,f,y);return m.propertyIndex=x.ix,m.lock=!1,g===3?expressionHelpers.searchExpressions(u,x.pt,m):g===4&&expressionHelpers.searchExpressions(u,x.ks,m),m.k&&u.addDynamicProperty(m),m
        }
      }
      function initialize$1(){
        addPropertyDecorator()
      }
      function addDecorator(){
        TextProperty.prototype.getExpressionValue=function(e,i){
          var s=this.calculateExpression(i);if(e.t!==s){
            var r={
              
            };return this.copyData(r,e),r.t=s.toString(),r.__complete=!1,r
          }
          return e
        },TextProperty.prototype.searchProperty=function(){
          var e=this.searchKeyframes(),i=this.searchExpressions();return this.kf=e||i,this.kf
        },TextProperty.prototype.searchExpressions=function(){
          return this.data.d.x?(this.calculateExpression=ExpressionManager.initiateExpression.bind(this)(this.elem,this.data.d,this),this.addEffect(this.getExpressionValue.bind(this)),!0):null
        }
      }
      function initialize(){
        addDecorator()
      }
      function SVGComposableEffect(){
        
      }
      SVGComposableEffect.prototype={
        createMergeNode:function(e,i){
          var s,r,a=createNS("feMerge");for(a.setAttribute("result",e),r=0;r<i.length;r+=1)(s=createNS("feMergeNode")).setAttribute("in",i[r]),a.appendChild(s),a.appendChild(s);return a
        }
      };var linearFilterValue="0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0";function SVGTintFilter(e,i,s,r,a){
        this.filterManager=i;var n=createNS("feColorMatrix");n.setAttribute("type","matrix"),n.setAttribute("color-interpolation-filters","linearRGB"),n.setAttribute("values",linearFilterValue+" 1 0"),this.linearFilter=n,n.setAttribute("result",r+"_tint_1"),e.appendChild(n),(n=createNS("feColorMatrix")).setAttribute("type","matrix"),n.setAttribute("color-interpolation-filters","sRGB"),n.setAttribute("values","1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"),n.setAttribute("result",r+"_tint_2"),e.appendChild(n),this.matrixFilter=n;var o=this.createMergeNode(r,[a,r+"_tint_1",r+"_tint_2"]);e.appendChild(o)
      }
      function SVGFillFilter(e,i,s,r){
        this.filterManager=i;var a=createNS("feColorMatrix");a.setAttribute("type","matrix"),a.setAttribute("color-interpolation-filters","sRGB"),a.setAttribute("values","1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"),a.setAttribute("result",r),e.appendChild(a),this.matrixFilter=a
      }
      function SVGStrokeEffect(e,i,s){
        this.initialized=!1,this.filterManager=i,this.elem=s,this.paths=[]
      }
      function SVGTritoneFilter(e,i,s,r){
        this.filterManager=i;var a=createNS("feColorMatrix");a.setAttribute("type","matrix"),a.setAttribute("color-interpolation-filters","linearRGB"),a.setAttribute("values","0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0 1 0"),e.appendChild(a);var n=createNS("feComponentTransfer");n.setAttribute("color-interpolation-filters","sRGB"),n.setAttribute("result",r),this.matrixFilter=n;var o=createNS("feFuncR");o.setAttribute("type","table"),n.appendChild(o),this.feFuncR=o;var l=createNS("feFuncG");l.setAttribute("type","table"),n.appendChild(l),this.feFuncG=l;var c=createNS("feFuncB");c.setAttribute("type","table"),n.appendChild(c),this.feFuncB=c,e.appendChild(n)
      }
      function SVGProLevelsFilter(e,i,s,r){
        this.filterManager=i;var a=this.filterManager.effectElements,n=createNS("feComponentTransfer");(a[10].p.k||a[10].p.v!==0||a[11].p.k||a[11].p.v!==1||a[12].p.k||a[12].p.v!==1||a[13].p.k||a[13].p.v!==0||a[14].p.k||a[14].p.v!==1)&&(this.feFuncR=this.createFeFunc("feFuncR",n)),(a[17].p.k||a[17].p.v!==0||a[18].p.k||a[18].p.v!==1||a[19].p.k||a[19].p.v!==1||a[20].p.k||a[20].p.v!==0||a[21].p.k||a[21].p.v!==1)&&(this.feFuncG=this.createFeFunc("feFuncG",n)),(a[24].p.k||a[24].p.v!==0||a[25].p.k||a[25].p.v!==1||a[26].p.k||a[26].p.v!==1||a[27].p.k||a[27].p.v!==0||a[28].p.k||a[28].p.v!==1)&&(this.feFuncB=this.createFeFunc("feFuncB",n)),(a[31].p.k||a[31].p.v!==0||a[32].p.k||a[32].p.v!==1||a[33].p.k||a[33].p.v!==1||a[34].p.k||a[34].p.v!==0||a[35].p.k||a[35].p.v!==1)&&(this.feFuncA=this.createFeFunc("feFuncA",n)),(this.feFuncR||this.feFuncG||this.feFuncB||this.feFuncA)&&(n.setAttribute("color-interpolation-filters","sRGB"),e.appendChild(n)),(a[3].p.k||a[3].p.v!==0||a[4].p.k||a[4].p.v!==1||a[5].p.k||a[5].p.v!==1||a[6].p.k||a[6].p.v!==0||a[7].p.k||a[7].p.v!==1)&&((n=createNS("feComponentTransfer")).setAttribute("color-interpolation-filters","sRGB"),n.setAttribute("result",r),e.appendChild(n),this.feFuncRComposed=this.createFeFunc("feFuncR",n),this.feFuncGComposed=this.createFeFunc("feFuncG",n),this.feFuncBComposed=this.createFeFunc("feFuncB",n))
      }
      function SVGDropShadowEffect(e,i,s,r,a){
        var n=i.container.globalData.renderConfig.filterSize,o=i.data.fs||n;e.setAttribute("x",o.x||n.x),e.setAttribute("y",o.y||n.y),e.setAttribute("width",o.width||n.width),e.setAttribute("height",o.height||n.height),this.filterManager=i;var l=createNS("feGaussianBlur");l.setAttribute("in","SourceAlpha"),l.setAttribute("result",r+"_drop_shadow_1"),l.setAttribute("stdDeviation","0"),this.feGaussianBlur=l,e.appendChild(l);var c=createNS("feOffset");c.setAttribute("dx","25"),c.setAttribute("dy","0"),c.setAttribute("in",r+"_drop_shadow_1"),c.setAttribute("result",r+"_drop_shadow_2"),this.feOffset=c,e.appendChild(c);var p=createNS("feFlood");p.setAttribute("flood-color","#00ff00"),p.setAttribute("flood-opacity","1"),p.setAttribute("result",r+"_drop_shadow_3"),this.feFlood=p,e.appendChild(p);var d=createNS("feComposite");d.setAttribute("in",r+"_drop_shadow_3"),d.setAttribute("in2",r+"_drop_shadow_2"),d.setAttribute("operator","in"),d.setAttribute("result",r+"_drop_shadow_4"),e.appendChild(d);var u=this.createMergeNode(r,[r+"_drop_shadow_4",a]);e.appendChild(u)
      }
      extendPrototype([SVGComposableEffect],SVGTintFilter),SVGTintFilter.prototype.renderFrame=function(e){
        if(e||this.filterManager._mdf){
          var i=this.filterManager.effectElements[0].p.v,s=this.filterManager.effectElements[1].p.v,r=this.filterManager.effectElements[2].p.v/100;this.linearFilter.setAttribute("values",linearFilterValue+" "+r+" 0"),this.matrixFilter.setAttribute("values",s[0]-i[0]+" 0 0 0 "+i[0]+" "+(s[1]-i[1])+" 0 0 0 "+i[1]+" "+(s[2]-i[2])+" 0 0 0 "+i[2]+" 0 0 0 1 0")
        }
      },SVGFillFilter.prototype.renderFrame=function(e){
        if(e||this.filterManager._mdf){
          var i=this.filterManager.effectElements[2].p.v,s=this.filterManager.effectElements[6].p.v;this.matrixFilter.setAttribute("values","0 0 0 0 "+i[0]+" 0 0 0 0 "+i[1]+" 0 0 0 0 "+i[2]+" 0 0 0 "+s+" 0")
        }
      },SVGStrokeEffect.prototype.initialize=function(){
        var e,i,s,r,a=this.elem.layerElement.children||this.elem.layerElement.childNodes;for(this.filterManager.effectElements[1].p.v===1?(r=this.elem.maskManager.masksProperties.length,s=0):r=1+(s=this.filterManager.effectElements[0].p.v-1),(i=createNS("g")).setAttribute("fill","none"),i.setAttribute("stroke-linecap","round"),i.setAttribute("stroke-dashoffset",1);s<r;s+=1)e=createNS("path"),i.appendChild(e),this.paths.push({
          p:e,m:s
        });if(this.filterManager.effectElements[10].p.v===3){
          var n=createNS("mask"),o=createElementID();n.setAttribute("id",o),n.setAttribute("mask-type","alpha"),n.appendChild(i),this.elem.globalData.defs.appendChild(n);var l=createNS("g");for(l.setAttribute("mask","url("+getLocationHref()+"#"+o+")");a[0];)l.appendChild(a[0]);this.elem.layerElement.appendChild(l),this.masker=n,i.setAttribute("stroke","#fff")
        }
        else if(this.filterManager.effectElements[10].p.v===1||this.filterManager.effectElements[10].p.v===2){
          if(this.filterManager.effectElements[10].p.v===2)for(a=this.elem.layerElement.children||this.elem.layerElement.childNodes;a.length;)this.elem.layerElement.removeChild(a[0]);this.elem.layerElement.appendChild(i),this.elem.layerElement.removeAttribute("mask"),i.setAttribute("stroke","#fff")
        }
        this.initialized=!0,this.pathMasker=i
      },SVGStrokeEffect.prototype.renderFrame=function(e){
        var i;this.initialized||this.initialize();var s,r,a=this.paths.length;for(i=0;i<a;i+=1)if(this.paths[i].m!==-1&&(s=this.elem.maskManager.viewData[this.paths[i].m],r=this.paths[i].p,(e||this.filterManager._mdf||s.prop._mdf)&&r.setAttribute("d",s.lastPath),e||this.filterManager.effectElements[9].p._mdf||this.filterManager.effectElements[4].p._mdf||this.filterManager.effectElements[7].p._mdf||this.filterManager.effectElements[8].p._mdf||s.prop._mdf)){
          var n;if(this.filterManager.effectElements[7].p.v!==0||this.filterManager.effectElements[8].p.v!==100){
            var o=.01*Math.min(this.filterManager.effectElements[7].p.v,this.filterManager.effectElements[8].p.v),l=.01*Math.max(this.filterManager.effectElements[7].p.v,this.filterManager.effectElements[8].p.v),c=r.getTotalLength();n="0 0 0 "+c*o+" ";var p,d=c*(l-o),u=1+2*this.filterManager.effectElements[4].p.v*this.filterManager.effectElements[9].p.v*.01,x=Math.floor(d/u);for(p=0;p<x;p+=1)n+="1 "+2*this.filterManager.effectElements[4].p.v*this.filterManager.effectElements[9].p.v*.01+" ";n+="0 "+10*c+" 0 0"
          }
          else n="1 "+2*this.filterManager.effectElements[4].p.v*this.filterManager.effectElements[9].p.v*.01;r.setAttribute("stroke-dasharray",n)
        }
        if((e||this.filterManager.effectElements[4].p._mdf)&&this.pathMasker.setAttribute("stroke-width",2*this.filterManager.effectElements[4].p.v),(e||this.filterManager.effectElements[6].p._mdf)&&this.pathMasker.setAttribute("opacity",this.filterManager.effectElements[6].p.v),(this.filterManager.effectElements[10].p.v===1||this.filterManager.effectElements[10].p.v===2)&&(e||this.filterManager.effectElements[3].p._mdf)){
          var g=this.filterManager.effectElements[3].p.v;this.pathMasker.setAttribute("stroke","rgb("+bmFloor(255*g[0])+","+bmFloor(255*g[1])+","+bmFloor(255*g[2])+")")
        }
      },SVGTritoneFilter.prototype.renderFrame=function(e){
        if(e||this.filterManager._mdf){
          var i=this.filterManager.effectElements[0].p.v,s=this.filterManager.effectElements[1].p.v,r=this.filterManager.effectElements[2].p.v,a=r[0]+" "+s[0]+" "+i[0],n=r[1]+" "+s[1]+" "+i[1],o=r[2]+" "+s[2]+" "+i[2];this.feFuncR.setAttribute("tableValues",a),this.feFuncG.setAttribute("tableValues",n),this.feFuncB.setAttribute("tableValues",o)
        }
      },SVGProLevelsFilter.prototype.createFeFunc=function(e,i){
        var s=createNS(e);return s.setAttribute("type","table"),i.appendChild(s),s
      },SVGProLevelsFilter.prototype.getTableValue=function(e,i,s,r,a){
        for(var n,o,l=0,c=Math.min(e,i),p=Math.max(e,i),d=Array.call(null,{
          length:256
        }),u=0,x=a-r,g=i-e;l<=256;)o=(n=l/256)<=c?g<0?a:r:n>=p?g<0?r:a:r+x*Math.pow((n-e)/g,1/s),d[u]=o,u+=1,l+=256/255;return d.join(" ")
      },SVGProLevelsFilter.prototype.renderFrame=function(e){
        if(e||this.filterManager._mdf){
          var i,s=this.filterManager.effectElements;this.feFuncRComposed&&(e||s[3].p._mdf||s[4].p._mdf||s[5].p._mdf||s[6].p._mdf||s[7].p._mdf)&&(i=this.getTableValue(s[3].p.v,s[4].p.v,s[5].p.v,s[6].p.v,s[7].p.v),this.feFuncRComposed.setAttribute("tableValues",i),this.feFuncGComposed.setAttribute("tableValues",i),this.feFuncBComposed.setAttribute("tableValues",i)),this.feFuncR&&(e||s[10].p._mdf||s[11].p._mdf||s[12].p._mdf||s[13].p._mdf||s[14].p._mdf)&&(i=this.getTableValue(s[10].p.v,s[11].p.v,s[12].p.v,s[13].p.v,s[14].p.v),this.feFuncR.setAttribute("tableValues",i)),this.feFuncG&&(e||s[17].p._mdf||s[18].p._mdf||s[19].p._mdf||s[20].p._mdf||s[21].p._mdf)&&(i=this.getTableValue(s[17].p.v,s[18].p.v,s[19].p.v,s[20].p.v,s[21].p.v),this.feFuncG.setAttribute("tableValues",i)),this.feFuncB&&(e||s[24].p._mdf||s[25].p._mdf||s[26].p._mdf||s[27].p._mdf||s[28].p._mdf)&&(i=this.getTableValue(s[24].p.v,s[25].p.v,s[26].p.v,s[27].p.v,s[28].p.v),this.feFuncB.setAttribute("tableValues",i)),this.feFuncA&&(e||s[31].p._mdf||s[32].p._mdf||s[33].p._mdf||s[34].p._mdf||s[35].p._mdf)&&(i=this.getTableValue(s[31].p.v,s[32].p.v,s[33].p.v,s[34].p.v,s[35].p.v),this.feFuncA.setAttribute("tableValues",i))
        }
      },extendPrototype([SVGComposableEffect],SVGDropShadowEffect),SVGDropShadowEffect.prototype.renderFrame=function(e){
        if(e||this.filterManager._mdf){
          if((e||this.filterManager.effectElements[4].p._mdf)&&this.feGaussianBlur.setAttribute("stdDeviation",this.filterManager.effectElements[4].p.v/4),e||this.filterManager.effectElements[0].p._mdf){
            var i=this.filterManager.effectElements[0].p.v;this.feFlood.setAttribute("flood-color",rgbToHex(Math.round(255*i[0]),Math.round(255*i[1]),Math.round(255*i[2])))
          }
          if((e||this.filterManager.effectElements[1].p._mdf)&&this.feFlood.setAttribute("flood-opacity",this.filterManager.effectElements[1].p.v/255),e||this.filterManager.effectElements[2].p._mdf||this.filterManager.effectElements[3].p._mdf){
            var s=this.filterManager.effectElements[3].p.v,r=(this.filterManager.effectElements[2].p.v-90)*degToRads,a=s*Math.cos(r),n=s*Math.sin(r);this.feOffset.setAttribute("dx",a),this.feOffset.setAttribute("dy",n)
          }
        }
      };var _svgMatteSymbols=[];function SVGMatte3Effect(e,i,s){
        this.initialized=!1,this.filterManager=i,this.filterElem=e,this.elem=s,s.matteElement=createNS("g"),s.matteElement.appendChild(s.layerElement),s.matteElement.appendChild(s.transformedElement),s.baseElement=s.matteElement
      }
      function SVGGaussianBlurEffect(e,i,s,r){
        e.setAttribute("x","-100%"),e.setAttribute("y","-100%"),e.setAttribute("width","300%"),e.setAttribute("height","300%"),this.filterManager=i;var a=createNS("feGaussianBlur");a.setAttribute("result",r),e.appendChild(a),this.feGaussianBlur=a
      }
      function TransformEffect(){
        
      }
      function SVGTransformEffect(e,i){
        this.init(i)
      }
      function CVTransformEffect(e){
        this.init(e)
      }
      return SVGMatte3Effect.prototype.findSymbol=function(e){
        for(var i=0,s=_svgMatteSymbols.length;i<s;){
          if(_svgMatteSymbols[i]===e)return _svgMatteSymbols[i];i+=1
        }
        return null
      },SVGMatte3Effect.prototype.replaceInParent=function(e,i){
        var s=e.layerElement.parentNode;if(s){
          for(var r,a=s.children,n=0,o=a.length;n<o&&a[n]!==e.layerElement;)n+=1;n<=o-2&&(r=a[n+1]);var l=createNS("use");l.setAttribute("href","#"+i),r?s.insertBefore(l,r):s.appendChild(l)
        }
      },SVGMatte3Effect.prototype.setElementAsMask=function(e,i){
        if(!this.findSymbol(i)){
          var s=createElementID(),r=createNS("mask");r.setAttribute("id",i.layerId),r.setAttribute("mask-type","alpha"),_svgMatteSymbols.push(i);var a=e.globalData.defs;a.appendChild(r);var n=createNS("symbol");n.setAttribute("id",s),this.replaceInParent(i,s),n.appendChild(i.layerElement),a.appendChild(n);var o=createNS("use");o.setAttribute("href","#"+s),r.appendChild(o),i.data.hd=!1,i.show()
        }
        e.setMatte(i.layerId)
      },SVGMatte3Effect.prototype.initialize=function(){
        for(var e=this.filterManager.effectElements[0].p.v,i=this.elem.comp.elements,s=0,r=i.length;s<r;)i[s]&&i[s].data.ind===e&&this.setElementAsMask(this.elem,i[s]),s+=1;this.initialized=!0
      },SVGMatte3Effect.prototype.renderFrame=function(){
        this.initialized||this.initialize()
      },SVGGaussianBlurEffect.prototype.renderFrame=function(e){
        if(e||this.filterManager._mdf){
          var i=.3*this.filterManager.effectElements[0].p.v,s=this.filterManager.effectElements[1].p.v,r=s==3?0:i,a=s==2?0:i;this.feGaussianBlur.setAttribute("stdDeviation",r+" "+a);var n=this.filterManager.effectElements[2].p.v==1?"wrap":"duplicate";this.feGaussianBlur.setAttribute("edgeMode",n)
        }
      },TransformEffect.prototype.init=function(e){
        this.effectsManager=e,this.type=effectTypes.TRANSFORM_EFFECT,this.matrix=new Matrix,this.opacity=-1,this._mdf=!1,this._opMdf=!1
      },TransformEffect.prototype.renderFrame=function(e){
        if(this._opMdf=!1,this._mdf=!1,e||this.effectsManager._mdf){
          var i=this.effectsManager.effectElements,s=i[0].p.v,r=i[1].p.v,a=i[2].p.v===1,n=i[3].p.v,o=a?n:i[4].p.v,l=i[5].p.v,c=i[6].p.v,p=i[7].p.v;this.matrix.reset(),this.matrix.translate(-s[0],-s[1],s[2]),this.matrix.scale(.01*o,.01*n,1),this.matrix.rotate(-p*degToRads),this.matrix.skewFromAxis(-l*degToRads,(c+90)*degToRads),this.matrix.translate(r[0],r[1],0),this._mdf=!0,this.opacity!==i[8].p.v&&(this.opacity=i[8].p.v,this._opMdf=!0)
        }
      },extendPrototype([TransformEffect],SVGTransformEffect),extendPrototype([TransformEffect],CVTransformEffect),registerRenderer("canvas",CanvasRenderer),registerRenderer("html",HybridRenderer),registerRenderer("svg",SVGRenderer),ShapeModifiers.registerModifier("tm",TrimModifier),ShapeModifiers.registerModifier("pb",PuckerAndBloatModifier),ShapeModifiers.registerModifier("rp",RepeaterModifier),ShapeModifiers.registerModifier("rd",RoundCornersModifier),ShapeModifiers.registerModifier("zz",ZigZagModifier),ShapeModifiers.registerModifier("op",OffsetPathModifier),setExpressionsPlugin(Expressions),setExpressionInterfaces(getInterface),initialize$1(),initialize(),registerEffect$1(20,SVGTintFilter,!0),registerEffect$1(21,SVGFillFilter,!0),registerEffect$1(22,SVGStrokeEffect,!1),registerEffect$1(23,SVGTritoneFilter,!0),registerEffect$1(24,SVGProLevelsFilter,!0),registerEffect$1(25,SVGDropShadowEffect,!0),registerEffect$1(28,SVGMatte3Effect,!1),registerEffect$1(29,SVGGaussianBlurEffect,!0),registerEffect$1(35,SVGTransformEffect,!1),registerEffect(35,CVTransformEffect),lottie
    },module.exports=factory())
  })(lottie$2,lottie$2.exports)),
  lottie$2.exports
}
var lottieExports=requireLottie();
const lottie=getDefaultExportFromCjs(lottieExports);
function _arrayLikeToArray(e,i){
  (i==null||i>e.length)&&(i=e.length);
  for(var s=0,r=Array(i);s<i;s++)r[s]=e[s];
  return r
}
function _arrayWithHoles(e){
  if(Array.isArray(e))return e
}
function _defineProperty(e,i,s){
  return(i=_toPropertyKey(i))in e?Object.defineProperty(e,i,{
    value:s,enumerable:!0,configurable:!0,writable:!0
  }):e[i]=s,
  e
}
function _iterableToArrayLimit(e,i){
  var s=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];
  if(s!=null){
    var r,
    a,
    n,
    o,
    l=[],
    c=!0,
    p=!1;
    try{
      if(n=(s=s.call(e)).next,i!==0)for(;!(c=(r=n.call(s)).done)&&(l.push(r.value),l.length!==i);c=!0);
    }
    catch(d){
      p=!0,
      a=d
    }
    finally{
      try{
        if(!c&&s.return!=null&&(o=s.return(),Object(o)!==o))return
      }
      finally{
        if(p)throw a
      }
    }
    return l
  }
}
function _nonIterableRest(){
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function ownKeys(e,i){
  var s=Object.keys(e);
  if(Object.getOwnPropertySymbols){
    var r=Object.getOwnPropertySymbols(e);
    i&&(r=r.filter(function(a){
      return Object.getOwnPropertyDescriptor(e,a).enumerable
    })),
    s.push.apply(s,r)
  }
  return s
}
function _objectSpread2(e){
  for(var i=1;i<arguments.length;i++){
    var s=arguments[i]!=null?arguments[i]:{
      
    };
    i%2?ownKeys(Object(s),!0).forEach(function(r){
      _defineProperty(e,r,s[r])
    }):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(s)):ownKeys(Object(s)).forEach(function(r){
      Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(s,r))
    })
  }
  return e
}
function _objectWithoutProperties(e,i){
  if(e==null)return{
    
  };
  var s,
  r,
  a=_objectWithoutPropertiesLoose(e,i);
  if(Object.getOwnPropertySymbols){
    var n=Object.getOwnPropertySymbols(e);
    for(r=0;r<n.length;r++)s=n[r],
    i.includes(s)||{
      
    }.propertyIsEnumerable.call(e,s)&&(a[s]=e[s])
  }
  return a
}
function _objectWithoutPropertiesLoose(e,i){
  if(e==null)return{
    
  };
  var s={
    
  };
  for(var r in e)if({
    
  }.hasOwnProperty.call(e,r)){
    if(i.includes(r))continue;
    s[r]=e[r]
  }
  return s
}
function _slicedToArray(e,i){
  return _arrayWithHoles(e)||_iterableToArrayLimit(e,i)||_unsupportedIterableToArray(e,i)||_nonIterableRest()
}
function _toPrimitive(e,i){
  if(typeof e!="object"||!e)return e;
  var s=e[Symbol.toPrimitive];
  if(s!==void 0){
    var r=s.call(e,i);
    if(typeof r!="object")return r;
    throw new TypeError("@@toPrimitive must return a primitive value.")
  }
  return(i==="string"?String:Number)(e)
}
function _toPropertyKey(e){
  var i=_toPrimitive(e,"string");
  return typeof i=="symbol"?i:i+""
}
function _unsupportedIterableToArray(e,i){
  if(e){
    if(typeof e=="string")return _arrayLikeToArray(e,i);
    var s={
      
    }.toString.call(e).slice(8,-1);
    return s==="Object"&&e.constructor&&(s=e.constructor.name),
    s==="Map"||s==="Set"?Array.from(e):s==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(s)?_arrayLikeToArray(e,i):void 0
  }
}
var _excluded$1=["animationData","loop","autoplay","initialSegment","onComplete","onLoopComplete","onEnterFrame","onSegmentStart","onConfigReady","onDataReady","onDataFailed","onLoadedImages","onDOMLoaded","onDestroy","lottieRef","renderer","name","assetsPath","rendererSettings"],
useLottie=function(e,i){
  var s=e.animationData,
  r=e.loop,
  a=e.autoplay,
  n=e.initialSegment,
  o=e.onComplete,
  l=e.onLoopComplete,
  c=e.onEnterFrame,
  p=e.onSegmentStart,
  d=e.onConfigReady,
  u=e.onDataReady,
  x=e.onDataFailed,
  g=e.onLoadedImages,
  f=e.onDOMLoaded,
  y=e.onDestroy;
  e.lottieRef,
  e.renderer,
  e.name,
  e.assetsPath,
  e.rendererSettings;
  var m=_objectWithoutProperties(e,_excluded$1),
  b=_slicedToArray(reactExports.useState(!1),2),
  E=b[0],
  _=b[1],
  k=reactExports.useRef(),
  P=reactExports.useRef(null);
  return reactExports.useEffect(function(){
    var M=(function(){
      var j,C=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{
        
      };if(P.current){
        (j=k.current)===null||j===void 0||j.destroy();var D=_objectSpread2(_objectSpread2(_objectSpread2({
          
        },e),C),{
          
        },{
          container:P.current
        });return k.current=lottie.loadAnimation(D),_(!!k.current),function(){
          var R;(R=k.current)===null||R===void 0||R.destroy(),k.current=void 0
        }
      }
    })();return function(){
      return M?.()
    }
  },[s,r]),
  reactExports.useEffect(function(){
    k.current&&(k.current.autoplay=!!a)
  },[a]),
  reactExports.useEffect(function(){
    k.current&&(n?Array.isArray(n)&&n.length&&((k.current.currentRawFrame<n[0]||k.current.currentRawFrame>n[1])&&(k.current.currentRawFrame=n[0]),k.current.setSegment(n[0],n[1])):k.current.resetSegments(!0))
  },[n]),
  reactExports.useEffect(function(){
    var M=[{
      name:"complete",handler:o
    },{
      name:"loopComplete",handler:l
    },{
      name:"enterFrame",handler:c
    },{
      name:"segmentStart",handler:p
    },{
      name:"config_ready",handler:d
    },{
      name:"data_ready",handler:u
    },{
      name:"data_failed",handler:x
    },{
      name:"loaded_images",handler:g
    },{
      name:"DOMLoaded",handler:f
    },{
      name:"destroy",handler:y
    }].filter(function(C){
      return C.handler!=null
    });if(M.length){
      var j=M.map(function(C){
        var D;return(D=k.current)===null||D===void 0||D.addEventListener(C.name,C.handler),function(){
          var R;(R=k.current)===null||R===void 0||R.removeEventListener(C.name,C.handler)
        }
      });return function(){
        j.forEach(function(C){
          return C()
        })
      }
    }
  },[o,l,c,p,d,u,x,g,f,y]),
  {
    View:React.createElement("div",_objectSpread2({
      style:i,ref:P
    },m)),
    play:function(){
      var M;
      (M=k.current)===null||M===void 0||M.play()
    },
    stop:function(){
      var M;
      (M=k.current)===null||M===void 0||M.stop()
    },
    pause:function(){
      var M;
      (M=k.current)===null||M===void 0||M.pause()
    },
    setSpeed:function(M){
      var j;
      (j=k.current)===null||j===void 0||j.setSpeed(M)
    },
    goToAndStop:function(M,j){
      var C;
      (C=k.current)===null||C===void 0||C.goToAndStop(M,j)
    },
    goToAndPlay:function(M,j){
      var C;
      (C=k.current)===null||C===void 0||C.goToAndPlay(M,j)
    },
    setDirection:function(M){
      var j;
      (j=k.current)===null||j===void 0||j.setDirection(M)
    },
    playSegments:function(M,j){
      var C;
      (C=k.current)===null||C===void 0||C.playSegments(M,j)
    },
    setSubframe:function(M){
      var j;
      (j=k.current)===null||j===void 0||j.setSubframe(M)
    },
    getDuration:function(M){
      var j;
      return(j=k.current)===null||j===void 0?void 0:j.getDuration(M)
    },
    destroy:function(){
      var M;
      (M=k.current)===null||M===void 0||M.destroy(),
      k.current=void 0
    },
    animationContainerRef:P,
    animationLoaded:E,
    animationItem:k.current
  }
};
function getContainerVisibility(e){
  var i=e.getBoundingClientRect(),
  s=i.top,
  r=i.height;
  return(window.innerHeight-s)/(window.innerHeight+r)
}
function getContainerCursorPosition(e,i,s){
  var r=e.getBoundingClientRect(),
  a=r.top;
  return{
    x:(i-r.left)/r.width,
    y:(s-a)/r.height
  }
}
var useInitInteractivity=function(e){
  var i=e.wrapperRef,
  s=e.animationItem,
  r=e.mode,
  a=e.actions;
  reactExports.useEffect(function(){
    var n=i.current;if(n&&s&&a.length){
      s.stop();var o,l,c,p,d;switch(r){
        case"scroll":return p=null,d=function(){
          var u=getContainerVisibility(n),x=a.find(function(f){
            var y=f.visibility;return y&&u>=y[0]&&u<=y[1]
          });if(x){
            if(x.type==="seek"&&x.visibility&&x.frames.length===2){
              var g=x.frames[0]+Math.ceil((u-x.visibility[0])/(x.visibility[1]-x.visibility[0])*x.frames[1]);//! goToAndStop must be relative to the start of the current segment
              s.goToAndStop(g-s.firstFrame-1,!0)
            }
            x.type==="loop"&&(p===null||p!==x.frames||s.isPaused)&&(s.playSegments(x.frames,!0),p=x.frames),x.type==="play"&&s.isPaused&&(s.resetSegments(!0),s.play()),x.type==="stop"&&s.goToAndStop(x.frames[0]-s.firstFrame-1,!0)
          }
        },document.addEventListener("scroll",d),function(){
          document.removeEventListener("scroll",d)
        };case"cursor":return o=function(u,x){
          var g=u,f=x;if(g!==-1&&f!==-1){
            var y=getContainerCursorPosition(n,g,f);g=y.x,f=y.y
          }
          var m=a.find(function(_){
            var k=_.position;return k&&Array.isArray(k.x)&&Array.isArray(k.y)?g>=k.x[0]&&g<=k.x[1]&&f>=k.y[0]&&f<=k.y[1]:!(!k||Number.isNaN(k.x)||Number.isNaN(k.y))&&g===k.x&&f===k.y
          });if(m){
            if(m.type==="seek"&&m.position&&Array.isArray(m.position.x)&&Array.isArray(m.position.y)&&m.frames.length===2){
              var b=(g-m.position.x[0])/(m.position.x[1]-m.position.x[0]),E=(f-m.position.y[0])/(m.position.y[1]-m.position.y[0]);s.playSegments(m.frames,!0),s.goToAndStop(Math.ceil((b+E)/2*(m.frames[1]-m.frames[0])),!0)
            }
            m.type==="loop"&&s.playSegments(m.frames,!0),m.type==="play"&&(s.isPaused&&s.resetSegments(!1),s.playSegments(m.frames)),m.type==="stop"&&s.goToAndStop(m.frames[0],!0)
          }
        },l=function(u){
          o(u.clientX,u.clientY)
        },c=function(){
          o(-1,-1)
        },n.addEventListener("mousemove",l),n.addEventListener("mouseout",c),function(){
          n.removeEventListener("mousemove",l),n.removeEventListener("mouseout",c)
        }
      }
    }
  },[r,s])
},
useLottieInteractivity=function(e){
  var i=e.actions,
  s=e.mode,
  r=e.lottieObj,
  a=r.animationItem,
  n=r.View,
  o=r.animationContainerRef;
  return useInitInteractivity({
    actions:i,animationItem:a,mode:s,wrapperRef:o
  }),
  n
},
_excluded=["style","interactivity"],
Lottie=function(e){
  var i,
  s,
  r,
  a=e.style,
  n=e.interactivity,
  o=_objectWithoutProperties(e,_excluded),
  l=useLottie(o,a),
  c=l.View,
  p=l.play,
  d=l.stop,
  u=l.pause,
  x=l.setSpeed,
  g=l.goToAndStop,
  f=l.goToAndPlay,
  y=l.setDirection,
  m=l.playSegments,
  b=l.setSubframe,
  E=l.getDuration,
  _=l.destroy,
  k=l.animationContainerRef,
  P=l.animationLoaded,
  M=l.animationItem;
  return reactExports.useEffect(function(){
    e.lottieRef&&(e.lottieRef.current={
      play:p,stop:d,pause:u,setSpeed:x,goToAndPlay:f,goToAndStop:g,setDirection:y,playSegments:m,setSubframe:b,getDuration:E,destroy:_,animationContainerRef:k,animationLoaded:P,animationItem:M
    })
  },[(i=e.lottieRef)===null||i===void 0?void 0:i.current]),
  useLottieInteractivity({
    lottieObj:{
      View:c,play:p,stop:d,pause:u,setSpeed:x,goToAndStop:g,goToAndPlay:f,setDirection:y,playSegments:m,setSubframe:b,getDuration:E,destroy:_,animationContainerRef:k,animationLoaded:P,animationItem:M
    },actions:(s=n?.actions)!==null&&s!==void 0?s:[],mode:(r=n?.mode)!==null&&r!==void 0?r:"scroll"
  })
};
const v$5="5.12.2",
fr$5=60,
ip$5=0,
op$5=160,
w$5=48,
h$5=48,
nm$5="Face Id",
ddd$5=0,
assets$5=[],
layers$5=JSON.parse('[{"ddd":0,"ind":1,"ty":4,"nm":"Faceid-outline-top_s1g1_s2g1_s3g1_s4g2 Outlines","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[24,24,0],"ix":2,"l":2},"a":{"a":0,"k":[24,24,0],"ix":1,"l":2},"s":{"a":1,"k":[{"i":{"x":[0,0,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":0,"s":[100,100,100]},{"i":{"x":[0,0,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":69,"s":[113.9,113.9,100]},{"t":140,"s":[100,100,100]}],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,2.558],[0,0]],"o":[[0,0],[-2.559,0],[0,0],[0,0]],"v":[[3.337,3.337],[1.296,3.337],[-3.337,-1.295],[-3.337,-3.337]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[10.25,37.786],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,2.558],[0,0]],"o":[[0,0],[2.559,0],[0,0],[0,0]],"v":[[-3.337,3.337],[-1.296,3.337],[3.337,-1.295],[3.337,-3.337]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[37.75,37.786],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,-2.558],[0,0]],"o":[[0,0],[-2.559,0],[0,0],[0,0]],"v":[[3.337,-3.337],[1.296,-3.337],[-3.337,1.295],[-3.337,3.337]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[10.25,10.214],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 3","np":2,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,-2.558],[0,0]],"o":[[0,0],[2.559,0],[0,0],[0,0]],"v":[[-3.337,-3.337],[-1.296,-3.337],[3.337,1.295],[3.337,3.337]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[37.75,10.214],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 4","np":2,"cix":2,"bm":0,"ix":4,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":160,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"Faceid-outline-top_s1g1_s2g1_s3g1_s4g1 Outlines","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0,"y":1},"o":{"x":0.328,"y":0},"t":0,"s":[24,24,0],"to":[0,3.938,0],"ti":[0,-3.938,0]},{"i":{"x":0,"y":0},"o":{"x":0.167,"y":0.167},"t":41,"s":[24,47.625,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0},"t":81,"s":[24,47.625,0],"to":[0,-3.938,0],"ti":[0,3.938,0]},{"t":130,"s":[24,24,0]}],"ix":2,"l":2},"a":{"a":0,"k":[24,24,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[14.485,16.818],[33.498,16.818]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":160,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"Faceid-outline-top_s1g1_s2g1_s3g1_s4g2 Outlines","parent":2,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[24,24,0],"ix":2,"l":2},"a":{"a":0,"k":[24,24,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[33.498,16.818],[39.004,16.818]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[8.979,16.818],[14.485,16.818]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":160,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"Faceid-outline-bot_s1g1_s2g2_s3g1_s4g1_background Outlines","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[24,24,0],"ix":2,"l":2},"a":{"a":0,"k":[24,24,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":11,"s":[{"i":[[0,0],[-1.048,0],[-0.401,0.901]],"o":[[0.4,0.901],[1.048,0],[0,0]],"v":[[-2.343,-0.764],[0,0.764],[2.343,-0.764]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":31,"s":[{"i":[[0,0],[-1.048,0],[-0.401,0.901]],"o":[[0.4,0.901],[1.048,0],[0,0]],"v":[[-4.468,-0.778],[0,0.452],[3.843,-0.778]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":92,"s":[{"i":[[0,0],[-1.048,0],[-0.401,0.901]],"o":[[0.4,0.901],[1.048,0],[0,0]],"v":[[-4.468,-0.778],[0,0.452],[3.843,-0.778]],"c":false}]},{"t":112,"s":[{"i":[[0,0],[-1.048,0],[-0.401,0.901]],"o":[[0.4,0.901],[1.048,0],[0,0]],"v":[[-2.343,-0.764],[0,0.764],[2.343,-0.764]],"c":false}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[24.021,32.246],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-1.495,0],[0,0],[0,0],[0,0],[0,-1.496]],"o":[[0,0],[0,0],[0,0],[-1.495,0],[0,1.495]],"v":[[0.695,2.708],[2.012,2.708],[2.012,-2.708],[0.695,-2.708],[-2.012,0.001]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[12.498,26.185],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":3,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[1.495,0],[0,0],[0,0],[0,0],[0,-1.496]],"o":[[0,0],[0,0],[0,0],[1.495,0],[0,1.495]],"v":[[-0.695,2.708],[-2.012,2.708],[-2.012,-2.708],[-0.695,-2.708],[2.012,0.001]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[35.511,26.185],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 3","np":3,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[-0.648,1.624],[0,0],[0,0],[-1.384,0],[0,0],[0,0],[3.688,0.061],[0.055,0],[0,0],[1.667,-0.795],[0,0]],"o":[[0,0],[1.749,0],[0,0],[0,0],[0.801,1.128],[0,0],[0,0],[0,-3.689],[-0.054,0],[-5.414,0],[0,0],[-2.709,1.293],[0,0]],"v":[[-9.43,5.559],[-7.504,5.559],[-3.535,2.868],[-2.661,0.676],[-0.47,3.76],[3.013,5.559],[9.522,5.559],[9.522,1.286],[2.915,-5.557],[2.753,-5.559],[-3.5,-3.385],[-6.813,-3.456],[-9.43,1.786]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[23.976,16.828],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 4","np":3,"cix":2,"bm":0,"ix":4,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-5.233,0],[0,0],[0,-5.233],[0,0],[5.233,0],[0,5.234],[0,0]],"o":[[0,0],[5.233,0],[0,0],[0,5.234],[-5.233,0],[0,0],[0,-5.233]],"v":[[0,-11.507],[0,-11.507],[9.476,-2.031],[9.476,2.031],[0,11.507],[-9.476,2.031],[-9.476,-2.031]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[24.022,25.713],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 5","np":3,"cix":2,"bm":0,"ix":5,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":160,"st":0,"ct":1,"bm":0}]'),
markers$5=[],
props$5={
  
},
FaceScan={
  v:v$5,
  fr:fr$5,
  ip:ip$5,
  op:op$5,
  w:w$5,
  h:h$5,
  nm:nm$5,
  ddd:ddd$5,
  assets:assets$5,
  layers:layers$5,
  markers:markers$5,
  props:props$5
},
v$4="5.12.2",
fr$4=60,
ip$4=0,
op$4=120,
w$4=48,
h$4=48,
nm$4="Register",
ddd$4=0,
assets$4=[],
layers$4=JSON.parse('[{"ddd":0,"ind":1,"ty":4,"nm":"register-outline-bot_s1g1_s2g1_s3g1_s4g1_background 5","parent":6,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[21.375,24.125,0],"ix":2,"l":2},"a":{"a":0,"k":[21.375,24.125,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":20,"s":[{"i":[[-2.276,0.001],[0,0],[0,0],[0.026,0.027],[0,0],[0,0]],"o":[[0,0],[0,0],[-2.374,-0.562],[0,0],[0,0],[0,0]],"v":[[-7.956,17.124],[1.018,17.124],[-8.17,17.124],[-12.32,12.41],[-12.258,6.375],[-12.282,12.518]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":50,"s":[{"i":[[-2.276,0.001],[0,0],[0,0],[2.012,0.275],[0,0],[0,-1.651]],"o":[[0,0],[0,0],[-0.699,-3.788],[0,0],[0,0],[0.188,1.756]],"v":[[-7.956,17.124],[1.018,17.124],[0.392,10.486],[-4.689,5.648],[-12.258,6.375],[-12.266,13.014]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":81,"s":[{"i":[[-2.276,0.001],[0,0],[0,0],[2.012,0.275],[0,0],[0,-1.651]],"o":[[0,0],[0,0],[-0.699,-3.788],[0,0],[0,0],[0.188,1.756]],"v":[[-7.956,17.124],[1.018,17.124],[0.392,10.486],[-4.689,5.648],[-12.258,6.375],[-12.266,13.014]],"c":true}]},{"t":119,"s":[{"i":[[-2.276,0.001],[0,0],[0,0],[0.026,0.027],[0,0],[0,0]],"o":[[0,0],[0,0],[-2.374,-0.562],[0,0],[0,0],[0,0]],"v":[[-7.956,17.124],[1.018,17.124],[-8.17,17.125],[-12.32,12.41],[-12.258,6.375],[-12.282,12.518]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[21.607,24],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 7","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":20,"op":130,"st":20,"ct":1,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"register-outline-bot_s1g1_s2g1_s3g1_s4g1_background 4","parent":6,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[21.375,24.125,0],"ix":2,"l":2},"a":{"a":0,"k":[21.375,24.125,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":10,"s":[{"i":[[-2.276,0.001],[0,0],[0,0],[0.026,0.027],[0,0],[0,0]],"o":[[0,0],[0,0],[-2.374,-0.562],[0,0],[0,0],[0,0]],"v":[[-7.956,17.124],[1.018,17.124],[-8.17,17.124],[-12.32,12.41],[-12.258,6.375],[-12.282,12.518]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":43.613,"s":[{"i":[[-2.276,0.001],[0,0],[0,0],[2.026,0.277],[0,0],[0,0]],"o":[[0,0],[0,0],[-0.687,-3.812],[0,0],[0,0],[0,0]],"v":[[-7.956,17.124],[1.018,17.124],[0.455,10.437],[-4.633,5.598],[-12.258,6.375],[-12.266,13.018]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":77.227,"s":[{"i":[[-2.276,0.001],[0,0],[0,0],[2.026,0.277],[0,0],[0,0]],"o":[[0,0],[0,0],[-0.687,-3.812],[0,0],[0,0],[0,0]],"v":[[-7.956,17.124],[1.018,17.124],[0.455,10.437],[-4.633,5.598],[-12.258,6.375],[-12.266,13.018]],"c":true}]},{"t":119,"s":[{"i":[[-2.276,0.001],[0,0],[0,0],[0.026,0.027],[0,0],[0,0]],"o":[[0,0],[0,0],[-2.374,-0.562],[0,0],[0,0],[0,0]],"v":[[-7.956,17.124],[1.018,17.124],[-8.17,17.125],[-12.32,12.41],[-12.258,6.375],[-12.282,12.518]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[21.607,24],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 7","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":10,"op":120,"st":10,"ct":1,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"register-outline-bot_s1g1_s2g2_s3g1_s4g1_background","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":0,"s":[31.875,34.375,0],"to":[0.167,0.417,0],"ti":[-0.167,-0.417,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.333,"y":0.333},"t":41,"s":[32.875,36.875,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":85,"s":[32.875,36.875,0],"to":[-0.167,-0.417,0],"ti":[0.167,0.417,0]},{"t":119,"s":[31.875,34.375,0]}],"ix":2,"l":2},"a":{"a":0,"k":[31.875,34.375,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"v":[[-2.533,0.031],[-0.865,1.699],[2.533,-1.699]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"tm","s":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":0,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":51.738,"s":[99]},{"t":119,"s":[0]}],"ix":1},"e":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":0,"s":[100]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":51.738,"s":[100]},{"t":119,"s":[100]}],"ix":2},"o":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":51.738,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":52,"s":[84.615]},{"t":119,"s":[360]}],"ix":3},"m":1,"ix":2,"nm":"Trim Paths 1","mn":"ADBE Vector Filter - Trim","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[32.106,34.494],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,3.615],[-3.615,0],[0,-3.615],[3.615,0]],"o":[[0,-3.615],[3.615,0],[0,3.615],[-3.615,0]],"v":[[-6.546,0],[-0.001,-6.545],[6.546,0],[-0.001,6.545]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[32.106,34.494],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":3,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"register-outline-top_s1g1_s2g2_s3g1_s4g1","parent":6,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":0,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":39,"s":[-9]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":80,"s":[9]},{"t":119,"s":[0]}],"ix":10},"p":{"a":0,"k":[21.625,23.25,0],"ix":2,"l":2},"a":{"a":0,"k":[21.625,23.25,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":0,"s":[{"i":[[0,1.582],[-1.582,0],[0,-1.582],[1.582,0]],"o":[[0,-1.582],[1.582,0],[0,1.582],[-1.582,0]],"v":[[-2.865,0],[0,-2.865],[2.865,0],[0,2.865]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":39,"s":[{"i":[[0,1.582],[-1.582,0],[0,-1.582],[1.582,0]],"o":[[0,-1.582],[1.582,0],[0,1.582],[-1.582,0]],"v":[[-2.865,-1.5],[0,-4.365],[2.865,-1.5],[0,1.365]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":80,"s":[{"i":[[0,1.582],[-1.582,0],[0,-1.582],[1.582,0]],"o":[[0,-1.582],[1.582,0],[0,1.582],[-1.582,0]],"v":[[-2.865,-1.5],[0,-4.365],[2.865,-1.5],[0,1.365]],"c":true}]},{"t":119,"s":[{"i":[[0,1.582],[-1.582,0],[0,-1.582],[1.582,0]],"o":[[0,-1.582],[1.582,0],[0,1.582],[-1.582,0]],"v":[[-2.865,0],[0,-2.865],[2.865,0],[0,2.865]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[21.606,14.618],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 3","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":0,"s":[{"i":[[0,-2.272],[0,0],[1.037,0],[0,0],[0,0.94],[-2.506,0],[0,0]],"o":[[0,0],[0,0.94],[0,0],[-1.037,0],[0,-2.272],[0,0],[2.506,0]],"v":[[5.613,1.206],[5.613,1.206],[3.735,2.908],[-3.736,2.908],[-5.613,1.206],[-1.076,-2.908],[1.076,-2.908]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":39,"s":[{"i":[[0,-2.272],[0,0],[1.037,0],[0,0],[0,0.94],[-2.506,0],[0,0]],"o":[[0,0],[0,0.94],[0,0],[-1.037,0],[0,-2.272],[0,0],[2.506,0]],"v":[[5.577,1.581],[5.577,1.581],[3.696,3.658],[-3.775,3.658],[-5.649,1.581],[-1.088,-4.47],[1.064,-4.47]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":80,"s":[{"i":[[0,-2.272],[0,0],[1.037,0],[0,0],[0,0.94],[-2.506,0],[0,0]],"o":[[0,0],[0,0.94],[0,0],[-1.037,0],[0,-2.272],[0,0],[2.506,0]],"v":[[5.577,1.581],[5.577,1.581],[3.696,3.658],[-3.775,3.658],[-5.649,1.581],[-1.088,-4.47],[1.064,-4.47]],"c":true}]},{"t":119,"s":[{"i":[[0,-2.272],[0,0],[1.037,0],[0,0],[0,0.94],[-2.506,0],[0,0]],"o":[[0,0],[0,0.94],[0,0],[-1.037,0],[0,-2.272],[0,0],[2.506,0]],"v":[[5.613,1.206],[5.613,1.206],[3.735,2.908],[-3.736,2.908],[-5.613,1.206],[-1.076,-2.908],[1.076,-2.908]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[21.606,22.316],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 4","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":5,"ty":4,"nm":"register-outline-bot_s1g1_s2g1_s3g1_s4g1_background 3","parent":6,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[21.375,24.125,0],"ix":2,"l":2},"a":{"a":0,"k":[21.375,24.125,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[15.837,30.61],[21.646,30.61]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 5","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[15.837,35.996],[19.209,35.996]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 6","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":0,"s":[{"i":[[2.948,0],[0,0],[0,0],[0,2.949],[0,0],[0,0],[0,0],[0,0],[-2.948,0],[0,0],[0,0],[0,-2.949],[0,0]],"o":[[0,0],[0,0],[-2.948,0],[0,0],[0,0],[0,0],[0,0],[0,-2.949],[0,0],[0,0],[2.948,0],[0,0],[0,2.949]],"v":[[6.919,17.062],[-3.231,17.062],[-6.92,17.062],[-12.258,11.723],[-12.258,6.13],[-12.258,2.018],[-12.258,-8.546],[-12.258,-11.723],[-6.92,-17.062],[1.235,-17.062],[6.919,-17.062],[12.258,-11.723],[12.258,11.723]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":40,"s":[{"i":[[2.948,0],[0,0],[0,0],[2.026,0.277],[0,0],[0,0],[0,0],[0,0],[-2.948,0],[0,0],[0,0],[0,-2.949],[0,0]],"o":[[0,0],[0,0],[-0.687,-3.812],[0,0],[0,0],[0,0],[0,0],[0,-2.949],[0,0],[0,0],[2.948,0],[0,0],[0,2.949]],"v":[[6.919,17.062],[1.018,17.124],[0.455,10.437],[-4.633,5.598],[-12.258,6.375],[-12.258,2.018],[-12.258,-8.546],[-12.258,-11.723],[-6.92,-17.062],[1.235,-17.062],[6.919,-17.062],[12.258,-11.723],[12.258,11.723]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":80,"s":[{"i":[[2.948,0],[0,0],[0,0],[2.026,0.277],[0,0],[0,0],[0,0],[0,0],[-2.948,0],[0,0],[0,0],[0,-2.949],[0,0]],"o":[[0,0],[0,0],[-0.687,-3.812],[0,0],[0,0],[0,0],[0,0],[0,-2.949],[0,0],[0,0],[2.948,0],[0,0],[0,2.949]],"v":[[6.919,17.062],[1.018,17.124],[0.455,10.437],[-4.633,5.598],[-12.258,6.375],[-12.258,2.018],[-12.258,-8.546],[-12.258,-11.723],[-6.92,-17.062],[1.235,-17.062],[6.919,-17.062],[12.258,-11.723],[12.258,11.723]],"c":true}]},{"t":119,"s":[{"i":[[2.948,0],[0,0],[0,0],[0,2.949],[0,0],[0,0],[0,0],[0,0],[-2.948,0],[0,0],[0,0],[0,-2.949],[0,0]],"o":[[0,0],[0,0],[-2.948,0],[0,0],[0,0],[0,0],[0,0],[0,-2.949],[0,0],[0,0],[2.948,0],[0,0],[0,2.949]],"v":[[6.919,17.062],[-3.231,17.062],[-6.92,17.062],[-12.258,11.723],[-12.258,6.13],[-12.258,2.018],[-12.258,-8.546],[-12.258,-11.723],[-6.92,-17.062],[1.235,-17.062],[6.919,-17.062],[12.258,-11.723],[12.258,11.723]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[21.607,24],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 7","np":3,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"register-outline-bot_s1g1_s2g1_s3g1_s4g1_background 2","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":0,"s":[21.375,24.125,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":60,"s":[22.375,22.625,0],"to":[0,0,0],"ti":[0,0,0]},{"t":119,"s":[21.375,24.125,0]}],"ix":2,"l":2},"a":{"a":0,"k":[21.375,24.125,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[15.837,30.61],[21.646,30.61]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 5","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[15.837,35.996],[19.209,35.996]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 6","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[2.948,0],[0,0],[0,2.949],[0,0],[0,0],[-2.948,0],[0,0],[0,0],[0,-2.949],[0,0]],"o":[[0,0],[-2.948,0],[0,0],[0,0],[0,-2.949],[0,0],[0,0],[2.948,0],[0,0],[0,2.949]],"v":[[6.919,17.062],[-6.92,17.062],[-12.258,11.723],[-12.258,-8.546],[-12.258,-11.723],[-6.92,-17.062],[1.235,-17.062],[6.919,-17.062],[12.258,-11.723],[12.258,11.723]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[21.607,24],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 7","np":3,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0}]'),
markers$4=[],
props$4={
  
},
historyIcon={
  v:v$4,
  fr:fr$4,
  ip:ip$4,
  op:op$4,
  w:w$4,
  h:h$4,
  nm:nm$4,
  ddd:ddd$4,
  assets:assets$4,
  layers:layers$4,
  markers:markers$4,
  props:props$4
},
v$3="5.12.2",
fr$3=60,
ip$3=0,
op$3=120,
w$3=48,
h$3=48,
nm$3="Remark",
ddd$3=0,
assets$3=[],
layers$3=JSON.parse('[{"ddd":0,"ind":1,"ty":4,"nm":"Remark-outline-top_s1g1_s2g1_s3g1_s4g1_background","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":0,"s":[14.875,41,0],"to":[0,-1.083,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":30,"s":[14.875,34.5,0],"to":[0,0,0],"ti":[0,-0.375,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":60,"s":[14.875,41,0],"to":[0,0.375,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":80,"s":[14.875,36.75,0],"to":[0,0,0],"ti":[0,-0.708,0]},{"t":100,"s":[14.875,41,0]}],"ix":2,"l":2},"a":{"a":0,"k":[14.875,41,0],"ix":1,"l":2},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":0,"s":[100,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":30,"s":[85.386,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":60,"s":[100,72.059,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":80,"s":[91.881,100,100]},{"t":100,"s":[100,100,100]}],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,1.504],[-1.504,0],[0,-1.504],[1.504,0]],"o":[[0,-1.504],[1.504,0],[0,1.504],[-1.504,0]],"v":[[-2.724,0],[0,-2.724],[2.724,0],[0,2.724]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[14.71,31.704],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-0.679,-1.33],[1.862,0],[1.35,1.082],[-0.349,0.316],[-1.189,0],[0,0]],"o":[[-1.351,1.082],[-1.861,0],[0.208,-0.417],[0.78,-0.712],[0,0],[1.727,0]],"v":[[4.919,0.262],[-0.001,1.989],[-4.919,0.262],[-4.072,-0.84],[-1.021,-1.989],[1.021,-1.989]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[14.711,39.078],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,4.343],[-4.343,0],[0,-4.343],[4.343,0]],"o":[[0,-4.343],[4.343,0],[0,4.343],[-4.343,0]],"v":[[-7.863,0],[0.001,-7.864],[7.863,0],[0.001,7.864]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0,0,0],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[14.71,33.206],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 3","np":3,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"Remark-outline-top_s1g1_s2g2_s3g1_s4g2 ","parent":3,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[24,24,0],"ix":2,"l":2},"a":{"a":0,"k":[24,24,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[-0.93,0.498]],"o":[[0,0],[0,-1.054],[0,0]],"v":[[-0.755,1.288],[-0.755,1.233],[0.755,-1.288]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[7.693,8.218],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[-0.93,0.498]],"o":[[0,0],[0,-1.054],[0,0]],"v":[[-0.755,1.288],[-0.755,1.233],[0.755,-1.288]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[12.074,8.218],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":3,"ty":4,"nm":"Remark-outline-bot_s1g1_s2g2_s3g1_s4g1_background","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":0,"s":[10.25,10,0],"to":[-0.25,-0.302,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":30,"s":[8.75,8.188,0],"to":[0,0,0],"ti":[-0.25,-0.302,0]},{"t":60,"s":[10.25,10,0]}],"ix":2,"l":2},"a":{"a":0,"k":[10.25,10,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-0.381,0],[0,0],[0,-0.38],[0,0],[0.38,0],[0,0],[0,0.38],[0,0]],"o":[[0,0],[0.38,0],[0,0],[0,0.38],[0,0],[-0.381,0],[0,0],[0,-0.38]],"v":[[-0.492,-1.182],[0.492,-1.182],[1.182,-0.492],[1.182,0.493],[0.492,1.182],[-0.492,1.182],[-1.182,0.493],[-1.182,-0.492]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[8.12,9.999],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-0.381,0],[0,0],[0,-0.38],[0,0],[0.38,0],[0,0],[0,0.38],[0,0]],"o":[[0,0],[0.38,0],[0,0],[0,0.38],[0,0],[-0.381,0],[0,0],[0,-0.38]],"v":[[-0.492,-1.182],[0.493,-1.182],[1.182,-0.492],[1.182,0.493],[0.493,1.182],[-0.492,1.182],[-1.182,0.493],[-1.182,-0.492]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[12.501,9.999],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":3,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"Remark-outline-top_s1g1_s2g2_s3g1_s4g2 2","parent":5,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[24,24,0],"ix":2,"l":2},"a":{"a":0,"k":[24,24,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0.93,-0.498]],"o":[[0,0],[0,1.054],[0,0]],"v":[[0.755,-1.288],[0.755,-1.233],[-0.755,1.288]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[40.399,38.392],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 3","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0.93,-0.498]],"o":[[0,0],[0,1.054],[0,0]],"v":[[0.755,-1.288],[0.755,-1.233],[-0.755,1.288]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[36.018,38.392],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 4","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":5,"ty":4,"nm":"Remark-outline-bot_s1g1_s2g2_s3g1_s4g1_background","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":0,"s":[37.875,37,0],"to":[0.302,0.292,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":30,"s":[39.688,38.75,0],"to":[0,0,0],"ti":[0.302,0.292,0]},{"t":60,"s":[37.875,37,0]}],"ix":2,"l":2},"a":{"a":0,"k":[37.875,37,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0.381,0],[0,0],[0,0.38],[0,0],[-0.38,0],[0,0],[0,-0.38],[0,0]],"o":[[0,0],[-0.38,0],[0,0],[0,-0.38],[0,0],[0.381,0],[0,0],[0,0.38]],"v":[[0.493,1.182],[-0.492,1.182],[-1.182,0.493],[-1.182,-0.492],[-0.492,-1.182],[0.493,-1.182],[1.182,-0.492],[1.182,0.493]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[39.972,36.612],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 3","np":3,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0.381,0],[0,0],[0,0.38],[0,0],[-0.38,0],[0,0],[0,-0.38],[0,0]],"o":[[0,0],[-0.38,0],[0,0],[0,-0.38],[0,0],[0.381,0],[0,0],[0,0.38]],"v":[[0.493,1.182],[-0.492,1.182],[-1.182,0.493],[-1.182,-0.492],[-0.492,-1.182],[0.493,-1.182],[1.182,-0.492],[1.182,0.493]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[35.591,36.612],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 4","np":3,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"Remark-outline-bot_s1g1_s2g2_s3g1_s4g1_background","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":0,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":30,"s":[8]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":60,"s":[-8]},{"t":100,"s":[0]}],"ix":10},"p":{"a":0,"k":[26.125,36.75,0],"ix":2,"l":2},"a":{"a":0,"k":[26.125,36.75,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[27.861,25.234],[34.917,25.234]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 5","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"v":[[21.679,20.734],[34.917,20.734]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 6","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[2.481,0],[0,0],[0,-2.481],[0,0],[-2.482,0],[0,0],[0,0],[-1.044,0.989],[0,0],[0,0],[0,2.482],[0,0]],"o":[[0,0],[-2.482,0],[0,0],[0,2.482],[0,0],[0,0],[0,1.437],[0,0],[0,0],[2.481,0],[0,0],[0,-2.481]],"v":[[11.131,-11.754],[-11.13,-11.754],[-15.624,-7.261],[-15.624,1.593],[-11.13,6.086],[-0.001,6.086],[-0.001,9.577],[2.764,10.765],[7.702,6.086],[11.131,6.086],[15.624,1.593],[15.624,-7.261]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.09019607843137255,0.4470588235294118,0.9215686274509803],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":1,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"fl","c":{"a":0,"k":[1,1,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[25.53,25.817],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 7","np":3,"cix":2,"bm":0,"ix":3,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":120,"st":0,"ct":1,"bm":0}]'),
markers$3=[],
props$3={
  
},
chatIcon={
  v:v$3,
  fr:fr$3,
  ip:ip$3,
  op:op$3,
  w:w$3,
  h:h$3,
  nm:nm$3,
  ddd:ddd$3,
  assets:assets$3,
  layers:layers$3,
  markers:markers$3,
  props:props$3
},
v$2="5.12.2",
fr$2=60,
ip$2=0,
op$2=75,
w$2=48,
h$2=48,
nm$2="history",
ddd$2=0,
assets$2=[],
layers$2=[{
  ddd:0,ind:1,ty:4,nm:"history-outline-top_s1g1_s2g2_s3g1_s4g1_background Outlines",sr:1,ks:{
    o:{
      a:0,k:100,ix:11
    },r:{
      a:0,k:0,ix:10
    },p:{
      a:0,k:[33.266,24,0],ix:2,l:2
    },a:{
      a:0,k:[19.375,12.736,0],ix:1,l:2
    },s:{
      a:0,k:[100,100,100],ix:6,l:2
    }
  },ao:0,shapes:[{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[0,0]],o:[[0,0],[0,0]],v:[[1,21.486],[6.25,21.486]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.09019607843137255,.4470588235294118,.9215686274509803],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:1,k:[{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:0,s:[0,0],to:[.5,0],ti:[0,0]
        },{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:18,s:[3,0],to:[0,0],ti:[.5,0]
        },{
          t:35,s:[0,0]
        }],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 1",np:2,cix:2,bm:0,ix:1,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:1,k:[{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:0,s:[{
            i:[[0,0],[0,0]],o:[[0,0],[0,0]],v:[[1,12.736],[6.25,12.736]],c:!1
          }]
        },{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:18,s:[{
            i:[[0,0],[0,0]],o:[[0,0],[0,0]],v:[[1,12.736],[5.156,12.736]],c:!1
          }]
        },{
          t:35,s:[{
            i:[[0,0],[0,0]],o:[[0,0],[0,0]],v:[[1,12.736],[6.25,12.736]],c:!1
          }]
        }],ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.09019607843137255,.4470588235294118,.9215686274509803],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:1,k:[{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:0,s:[0,0],to:[.5,0],ti:[0,0]
        },{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:18,s:[3,0],to:[0,0],ti:[.5,0]
        },{
          t:35,s:[0,0]
        }],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 2",np:2,cix:2,bm:0,ix:2,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[0,0]],o:[[0,0],[0,0]],v:[[1,3.986],[6.25,3.986]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.09019607843137255,.4470588235294118,.9215686274509803],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:1,k:[{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:0,s:[0,0],to:[.5,0],ti:[0,0]
        },{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:18,s:[3,0],to:[0,0],ti:[.5,0]
        },{
          t:35,s:[0,0]
        }],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 3",np:2,cix:2,bm:0,ix:3,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[0,0]],o:[[0,0],[0,0]],v:[[19.533,8.963],[19.533,12.736]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.09019607843137255,.4470588235294118,.9215686274509803],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:1,k:[{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:0,s:[19.531,12.73],to:[-.604,0],ti:[0,0]
        },{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:18,s:[15.906,12.73],to:[0,0],ti:[-.604,0]
        },{
          t:35,s:[19.531,12.73]
        }],ix:2
      },a:{
        a:0,k:[19.531,12.73],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:1,k:[{
          i:{
            x:[.667],y:[1]
          },o:{
            x:[.333],y:[0]
          },t:0,s:[0]
        },{
          t:35,s:[720]
        }],ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 4",np:2,cix:2,bm:0,ix:4,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[0,0]],o:[[0,0],[0,0]],v:[[19.514,12.736],[22.477,12.736]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.09019607843137255,.4470588235294118,.9215686274509803],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:1,k:[{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:0,s:[19.516,12.738],to:[-.604,0],ti:[0,0]
        },{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:18,s:[15.891,12.738],to:[0,0],ti:[-.604,0]
        },{
          t:35,s:[19.516,12.738]
        }],ix:2
      },a:{
        a:0,k:[19.516,12.738],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:1,k:[{
          i:{
            x:[.667],y:[1]
          },o:{
            x:[.333],y:[0]
          },t:0,s:[0]
        },{
          t:35,s:[360]
        }],ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 5",np:2,cix:2,bm:0,ix:5,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,4.272],[-4.272,0],[0,-4.272],[4.272,0]],o:[[0,-4.272],[4.272,0],[0,4.272],[-4.272,0]],v:[[-7.736,0],[0,-7.736],[7.736,0],[0,7.736]],c:!0
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.09019607843137255,.4470588235294118,.9215686274509803],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"fl",c:{
        a:0,k:[1,1,1],ix:4
      },o:{
        a:0,k:100,ix:5
      },r:1,bm:0,nm:"Fill 1",mn:"ADBE Vector Graphic - Fill",hd:!1
    },{
      ty:"tr",p:{
        a:1,k:[{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:0,s:[19.514,12.736],to:[-.604,0],ti:[0,0]
        },{
          i:{
            x:.667,y:1
          },o:{
            x:.333,y:0
          },t:18,s:[15.889,12.736],to:[0,0],ti:[-.604,0]
        },{
          t:35,s:[19.514,12.736]
        }],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 6",np:3,cix:2,bm:0,ix:6,mn:"ADBE Vector Group",hd:!1
  }],ip:0,op:75,st:0,ct:1,bm:0
},{
  ddd:0,ind:2,ty:4,nm:"history-outline-bot_s1g1_s2g1_s3g1_s4g1_background Outlines",sr:1,ks:{
    o:{
      a:0,k:100,ix:11
    },r:{
      a:0,k:0,ix:10
    },p:{
      a:1,k:[{
        i:{
          x:.667,y:1
        },o:{
          x:.333,y:0
        },t:0,s:[20.141,24,0],to:[.458,0,0],ti:[0,0,0]
      },{
        i:{
          x:.667,y:1
        },o:{
          x:.333,y:0
        },t:18,s:[22.891,24,0],to:[0,0,0],ti:[.458,0,0]
      },{
        t:35,s:[20.141,24,0]
      }],ix:2,l:2
    },a:{
      a:0,k:[18.283,21.636,0],ix:1,l:2
    },s:{
      a:0,k:[100,100,100],ix:6,l:2
    }
  },ao:0,shapes:[{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[4.433,0],[0,0],[0,4.433],[0,0],[-4.433,0],[0,0],[0,-4.433],[0,0]],o:[[0,0],[-4.433,0],[0,0],[0,-4.433],[0,0],[4.433,0],[0,0],[0,4.433]],v:[[5.256,16.637],[-5.256,16.637],[-13.283,8.609],[-13.283,-8.609],[-5.256,-16.637],[5.256,-16.637],[13.283,-8.609],[13.283,8.609]],c:!0
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[0,0,0],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"fl",c:{
        a:0,k:[1,1,1],ix:4
      },o:{
        a:0,k:100,ix:5
      },r:1,bm:0,nm:"Fill 1",mn:"ADBE Vector Graphic - Fill",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[18.283,21.636],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 1",np:3,cix:2,bm:0,ix:1,mn:"ADBE Vector Group",hd:!1
  }],ip:0,op:75,st:0,ct:1,bm:0
}],
markers$2=[],
props$2={
  
},
noHistoryIcon={
  v:v$2,
  fr:fr$2,
  ip:ip$2,
  op:op$2,
  w:w$2,
  h:h$2,
  nm:nm$2,
  ddd:ddd$2,
  assets:assets$2,
  layers:layers$2,
  markers:markers$2,
  props:props$2
},
v$1="5.12.2",
fr$1=60,
ip$1=0,
op$1=70,
w$1=48,
h$1=48,
nm$1="Restart",
ddd$1=0,
assets$1=[],
layers$1=[{
  ddd:0,ind:1,ty:4,nm:"restart-outline-top_s1g1_s2g2_s3g1_s4g2",parent:2,sr:1,ks:{
    o:{
      a:0,k:100,ix:11
    },r:{
      a:0,k:0,ix:10
    },p:{
      a:0,k:[24,24,0],ix:2,l:2
    },a:{
      a:0,k:[24,24,0],ix:1,l:2
    },s:{
      a:0,k:[100,100,100],ix:6,l:2
    }
  },ao:0,shapes:[{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[0,0]],o:[[0,0],[0,0]],v:[[8.881,24],[13.381,24]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"tm",s:{
        a:1,k:[{
          i:{
            x:[.833],y:[.833]
          },o:{
            x:[.167],y:[.167]
          },t:0,s:[0]
        },{
          i:{
            x:[.833],y:[.833]
          },o:{
            x:[.167],y:[.167]
          },t:35,s:[50]
        },{
          t:69,s:[0]
        }],ix:1
      },e:{
        a:1,k:[{
          i:{
            x:[.833],y:[.833]
          },o:{
            x:[.167],y:[.167]
          },t:0,s:[100]
        },{
          i:{
            x:[.833],y:[.833]
          },o:{
            x:[.167],y:[.167]
          },t:35,s:[50]
        },{
          t:69,s:[100]
        }],ix:2
      },o:{
        a:0,k:0,ix:3
      },m:1,ix:2,nm:"Trim Paths 1",mn:"ADBE Vector Filter - Trim",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.09019607843137255,.4470588235294118,.9215686274509803],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[0,0],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 1",np:3,cix:2,bm:0,ix:1,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0]],v:[[-2.217,-1.68],[-1.196,1.68],[2.217,.642]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.09019607843137255,.4470588235294118,.9215686274509803],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[11.369,18.031],ix:2
      },a:{
        a:0,k:[-1.25,1.672],ix:1
      },s:{
        a:1,k:[{
          i:{
            x:[.833,.833],y:[.833,.833]
          },o:{
            x:[.167,.167],y:[.167,.167]
          },t:30,s:[100,100]
        },{
          i:{
            x:[.833,.833],y:[.833,.833]
          },o:{
            x:[.167,.167],y:[.167,.167]
          },t:35,s:[0,0]
        },{
          i:{
            x:[.833,.833],y:[.833,.833]
          },o:{
            x:[.167,.167],y:[.167,.167]
          },t:64,s:[0,0]
        },{
          t:69,s:[100,100]
        }],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 2",np:2,cix:2,bm:0,ix:2,mn:"ADBE Vector Group",hd:!1
  }],ip:0,op:70,st:0,ct:1,bm:0
},{
  ddd:0,ind:2,ty:4,nm:"restart-outline-top_s1g1_s2g1_s3g1_s4g2",sr:1,ks:{
    o:{
      a:0,k:100,ix:11
    },r:{
      a:1,k:[{
        i:{
          x:[.833],y:[.833]
        },o:{
          x:[.167],y:[.167]
        },t:0,s:[0]
      },{
        i:{
          x:[.833],y:[.833]
        },o:{
          x:[.167],y:[.167]
        },t:40,s:[-25]
      },{
        t:69,s:[0]
      }],ix:10
    },p:{
      a:0,k:[25.75,22.875,0],ix:2,l:2
    },a:{
      a:0,k:[25.03,23.497,0],ix:1,l:2
    },s:{
      a:0,k:[100,100,100],ix:6,l:2
    }
  },ao:0,shapes:[{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[7.999,0],[2.235,5.116]],o:[[0,7.999],[-5.939,0],[0,0]],v:[[13.882,-7.242],[-.603,7.242],[-13.882,-1.448]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[0,0,0],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,d:[{
        n:"d",nm:"dash",v:{
          a:0,k:3.74,ix:1
        }
      },{
        n:"g",nm:"gap",v:{
          a:0,k:3.74,ix:2
        }
      },{
        n:"o",nm:"offset",v:{
          a:0,k:0,ix:7
        }
      }],nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[25.238,31.242],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 3",np:2,cix:2,bm:0,ix:1,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[-5.862,0],[0,-8]],o:[[2.279,-5.009],[8,0],[0,0]],v:[[-13.837,1.249],[-.647,-7.242],[13.837,7.242]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[0,0,0],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[25.282,16.758],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 4",np:2,cix:2,bm:0,ix:2,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"tm",s:{
      a:1,k:[{
        i:{
          x:[.833],y:[.833]
        },o:{
          x:[.167],y:[.167]
        },t:0,s:[100]
      },{
        i:{
          x:[.833],y:[.833]
        },o:{
          x:[.167],y:[.167]
        },t:35,s:[0]
      },{
        t:69,s:[100]
      }],ix:1
    },e:{
      a:1,k:[{
        i:{
          x:[.833],y:[.833]
        },o:{
          x:[.167],y:[.167]
        },t:0,s:[0]
      },{
        t:69,s:[0]
      }],ix:2
    },o:{
      a:1,k:[{
        i:{
          x:[.833],y:[.833]
        },o:{
          x:[.167],y:[.167]
        },t:35,s:[0]
      },{
        t:69,s:[360]
      }],ix:3
    },m:1,ix:3,nm:"Trim Paths 1",mn:"ADBE Vector Filter - Trim",hd:!1
  }],ip:0,op:70,st:0,ct:1,bm:0
}],
markers$1=[],
props$1={
  
},
Reload={
  v:v$1,
  fr:fr$1,
  ip:ip$1,
  op:op$1,
  w:w$1,
  h:h$1,
  nm:nm$1,
  ddd:ddd$1,
  assets:assets$1,
  layers:layers$1,
  markers:markers$1,
  props:props$1
},
v="5.12.2",
fr=60,
ip=0,
op=75,
w=48,
h=48,
nm="faq",
ddd=0,
assets=[],
layers=[{
  ddd:0,ind:1,ty:4,nm:"faq-outline-top_s1g1_s2g2_s3g1_s4g1 Outlines",parent:2,sr:1,ks:{
    o:{
      a:0,k:100,ix:11
    },r:{
      a:0,k:0,ix:10
    },p:{
      a:0,k:[16.453,17.336,0],ix:2,l:2
    },a:{
      a:0,k:[8.405,9.73,0],ix:1,l:2
    },s:{
      a:0,k:[100,100,100],ix:6,l:2
    }
  },ao:0,shapes:[{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0]],o:[[0,0]],v:[[8.405,17.913]],c:!0
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.3254901960784314,.42745098039215684,.996078431372549],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[0,0],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:1,k:[{
          i:{
            x:[.667],y:[1]
          },o:{
            x:[.333],y:[0]
          },t:29.953,s:[100]
        },{
          i:{
            x:[.667],y:[1]
          },o:{
            x:[.333],y:[0]
          },t:38.762,s:[0]
        },{
          i:{
            x:[.667],y:[1]
          },o:{
            x:[.333],y:[0]
          },t:65.191,s:[0]
        },{
          t:74,s:[100]
        }],ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 1",np:2,cix:2,bm:0,ix:1,mn:"ADBE Vector Group",hd:!1
  },{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[0,0],[-1.881,0],[0,-1.841],[1.455,-.388],[0,-.541],[0,0]],o:[[0,-1.88],[1.841,0],[0,1.577],[-.523,.139],[0,0],[0,0]],v:[[-3.405,-1.325],[0,-4.73],[3.405,-1.325],[.878,1.966],[0,3.133],[0,4.73]],c:!1
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.3254901960784314,.42745098039215684,.996078431372549],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"tm",s:{
        a:0,k:0,ix:1
      },e:{
        a:0,k:100,ix:2
      },o:{
        a:0,k:0,ix:3
      },m:1,ix:3,nm:"Trim Paths 1",mn:"ADBE Vector Filter - Trim",hd:!1
    },{
      ty:"tm",s:{
        a:1,k:[{
          i:{
            x:[.667],y:[1]
          },o:{
            x:[.333],y:[0]
          },t:0,s:[0]
        },{
          i:{
            x:[.667],y:[1]
          },o:{
            x:[.333],y:[0]
          },t:35.238,s:[100]
        },{
          t:70.4765625,s:[2]
        }],ix:1
      },e:{
        a:0,k:100,ix:2
      },o:{
        a:1,k:[{
          i:{
            x:[.667],y:[1]
          },o:{
            x:[.333],y:[0]
          },t:35.238,s:[0]
        },{
          t:70.4765625,s:[360]
        }],ix:3
      },m:1,ix:4,nm:"Trim Paths 2",mn:"ADBE Vector Filter - Trim",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[8.405,9.73],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 2",np:4,cix:2,bm:0,ix:2,mn:"ADBE Vector Group",hd:!1
  }],ip:0,op:75,st:0,ct:1,bm:0
},{
  ddd:0,ind:2,ty:4,nm:"faq-outline-top_s1g1_s2g1_s3g1_s4g1_background Outlines",sr:1,ks:{
    o:{
      a:0,k:100,ix:11
    },r:{
      a:1,k:[{
        i:{
          x:[.667],y:[1]
        },o:{
          x:[.333],y:[0]
        },t:0,s:[0]
      },{
        i:{
          x:[.667],y:[1]
        },o:{
          x:[.333],y:[0]
        },t:20,s:[-21]
      },{
        t:40,s:[0]
      }],ix:10
    },p:{
      a:1,k:[{
        i:{
          x:.667,y:1
        },o:{
          x:.333,y:0
        },t:0,s:[19.73,26.564,0],to:[.354,-.333,0],ti:[0,0,0]
      },{
        i:{
          x:.667,y:1
        },o:{
          x:.333,y:0
        },t:20,s:[21.855,24.564,0],to:[0,0,0],ti:[.354,-.333,0]
      },{
        i:{
          x:.667,y:.667
        },o:{
          x:.333,y:.333
        },t:40,s:[19.73,26.564,0],to:[0,0,0],ti:[0,0,0]
      },{
        t:42,s:[19.73,26.564,0]
      }],ix:2,l:2
    },a:{
      a:0,k:[16.453,19.063,0],ix:1,l:2
    },s:{
      a:0,k:[100,100,100],ix:6,l:2
    }
  },ao:0,shapes:[{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[4.099,0],[0,0],[0,4.098],[0,0],[-4.099,0],[0,0],[0,-4.099],[0,0]],o:[[0,0],[-4.099,0],[0,0],[0,-4.099],[0,0],[4.099,0],[0,0],[0,4.098]],v:[[4.032,14.063],[-4.031,14.063],[-11.453,6.641],[-11.453,-6.641],[-4.031,-14.063],[4.032,-14.063],[11.453,-6.641],[11.453,6.641]],c:!0
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[0,0,0],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"fl",c:{
        a:0,k:[1,1,1],ix:4
      },o:{
        a:0,k:100,ix:5
      },r:1,bm:0,nm:"Fill 1",mn:"ADBE Vector Graphic - Fill",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[16.453,19.063],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 1",np:3,cix:2,bm:0,ix:1,mn:"ADBE Vector Group",hd:!1
  }],ip:0,op:75,st:0,ct:1,bm:0
},{
  ddd:0,ind:3,ty:4,nm:"faq-outline-bot_s1g1_s2g2_s3g1_s4g1_background Outlines",sr:1,ks:{
    o:{
      a:0,k:100,ix:11
    },r:{
      a:1,k:[{
        i:{
          x:[.667],y:[1]
        },o:{
          x:[.333],y:[0]
        },t:0,s:[8]
      },{
        i:{
          x:[.667],y:[1]
        },o:{
          x:[.333],y:[0]
        },t:20,s:[19]
      },{
        t:40,s:[8]
      }],ix:10
    },p:{
      a:1,k:[{
        i:{
          x:.667,y:1
        },o:{
          x:.333,y:0
        },t:0,s:[28.27,21.686,0],to:[-.25,.25,0],ti:[0,0,0]
      },{
        i:{
          x:.667,y:1
        },o:{
          x:.333,y:0
        },t:20,s:[26.77,23.186,0],to:[0,0,0],ti:[-.25,.25,0]
      },{
        i:{
          x:.667,y:.667
        },o:{
          x:.333,y:.333
        },t:40,s:[28.27,21.686,0],to:[0,0,0],ti:[0,0,0]
      },{
        t:42,s:[28.27,21.686,0]
      }],ix:2,l:2
    },a:{
      a:0,k:[16.453,19.063,0],ix:1,l:2
    },s:{
      a:0,k:[100,100,100],ix:6,l:2
    }
  },ao:0,shapes:[{
    ty:"gr",it:[{
      ind:0,ty:"sh",ix:1,ks:{
        a:0,k:{
          i:[[4.099,0],[0,0],[0,4.098],[0,0],[-4.099,0],[0,0],[0,-4.099],[0,0]],o:[[0,0],[-4.099,0],[0,0],[0,-4.099],[0,0],[4.099,0],[0,0],[0,4.098]],v:[[4.032,14.063],[-4.031,14.063],[-11.453,6.641],[-11.453,-6.642],[-4.031,-14.063],[4.032,-14.063],[11.453,-6.642],[11.453,6.641]],c:!0
        },ix:2
      },nm:"Path 1",mn:"ADBE Vector Shape - Group",hd:!1
    },{
      ty:"st",c:{
        a:0,k:[.3254901960784314,.42745098039215684,.996078431372549],ix:3
      },o:{
        a:0,k:100,ix:4
      },w:{
        a:0,k:1,ix:5
      },lc:2,lj:2,bm:0,nm:"Stroke 1",mn:"ADBE Vector Graphic - Stroke",hd:!1
    },{
      ty:"fl",c:{
        a:0,k:[1,1,1],ix:4
      },o:{
        a:0,k:100,ix:5
      },r:1,bm:0,nm:"Fill 1",mn:"ADBE Vector Graphic - Fill",hd:!1
    },{
      ty:"tr",p:{
        a:0,k:[16.453,19.063],ix:2
      },a:{
        a:0,k:[0,0],ix:1
      },s:{
        a:0,k:[100,100],ix:3
      },r:{
        a:0,k:0,ix:6
      },o:{
        a:0,k:100,ix:7
      },sk:{
        a:0,k:0,ix:4
      },sa:{
        a:0,k:0,ix:5
      },nm:"Transform"
    }],nm:"Group 1",np:3,cix:2,bm:0,ix:1,mn:"ADBE Vector Group",hd:!1
  }],ip:0,op:75,st:0,ct:1,bm:0
}],
markers=[],
props={
  
},
APIIcon={
  v,
  fr,
  ip,
  op,
  w,
  h,
  nm,
  ddd,
  assets,
  layers,
  markers,
  props
},
SharedProjectsPopup=({
  browserEncryptKey:e,freelancerAPI:i,setShowSharedProjectsPopup:s,sharedProjects:r,projectOwnerInfo:a
})=>{
  const n=useUserStore(S=>S.user),
  [o,l]=reactExports.useState("desc"),
  [c,p]=reactExports.useState("all"),
  [d,u]=reactExports.useState(new Set),
  [x,g]=reactExports.useState(null),
  [f,y]=reactExports.useState(!1),
  [m,b]=reactExports.useState({
    hasErr:!1,errMsg:""
  }),
  [E,_]=reactExports.useState(null),
  [k,P]=reactExports.useState(!1),
  [M,j]=reactExports.useState({
    hasErr:!1,errMsg:""
  });
  reactExports.useEffect(()=>{
    if(a&&i.key!==""&&i.status<300&&e.key&&e.tab_id&&!x&&!f&&!m.hasErr&&r?.projects?.total_count>0){
      const S=r?.projects?.projects.map(N=>N.id)||[],V=buildFreelancerProjectsUrlString(S);getFreelancerProjectData(e.key,e.tab_id,i,V,y,b,g)
    }
  },[x,f]),
  reactExports.useEffect(()=>{
    if(a&&i.key!==""&&i.status<300&&e.key&&e.tab_id&&!E&&!k&&!M.hasErr&&r?.contests?.total_count>0){
      const S=r?.contests?.contests.map(N=>N.id)||[],V=buildFreelancerContestsUrlString(S);getFreelancerProjectData(e.key,e.tab_id,i,V,P,j,_)
    }
  },[E,k]);
  const C=[...(r?.projects?.projects||[]).map(S=>({
    ...S,itemType:"projects"
  })),...(r?.contests?.contests||[]).map(S=>({
    ...S,itemType:"contest"
  }))].filter(S=>{
    if(c==="all")return!0;if(!n?.freelancer_details?.id)return!1;if(S.itemType==="projects"){
      const V=(x?.selected_bids?.[S.id]||[]).some(N=>N.bidder_id===n.freelancer_details.id&&N.award_status==="awarded");if(c==="awarded_projects")return V;if(c==="not_awarded_projects")return!V;if(c==="awarded_contests"||c==="not_awarded_contests")return!1
    }
    else{
      const V=(E?.selected_bids?.[S.id]||[]).some(N=>N.bidder_id===n.freelancer_details.id&&N.award_status==="awarded");if(c==="awarded_contests")return V;if(c==="not_awarded_contests")return!V;if(c==="awarded_projects"||c==="not_awarded_projects")return!1
    }
    return!0
  }).sort((S,V)=>{
    const N=S.time_submitted||0,I=V.time_submitted||0;return o==="asc"?N-I:I-N
  }),
  D=S=>{
    u(V=>{
      const N=new Set(V);return N.has(S)?N.delete(S):N.add(S),N
    })
  },
  R=()=>{
    s(!1)
  };
  return jsxRuntimeExports.jsx("div",{
    className:"popup-wrapper",children:jsxRuntimeExports.jsxs("div",{
      className:"popup-inner",children:[jsxRuntimeExports.jsx("button",{
        onClick:R,className:"popup-overlay",type:"button"
      }),jsxRuntimeExports.jsx("div",{
        className:"popup-box",children:jsxRuntimeExports.jsxs("div",{
          className:"popup-box-wrapper",children:[jsxRuntimeExports.jsx("button",{
            onClick:R,className:"popup-close",type:"button",children:jsxRuntimeExports.jsx(IoClose,{
              
            })
          }),jsxRuntimeExports.jsxs("div",{
            className:"content-wrapper",style:{
              maxWidth:"700px",marginTop:0
            },children:[jsxRuntimeExports.jsx("h3",{
              className:"font-title font-bold font-xlg",children:"Past Collaborative Projects and Contests"
            }),jsxRuntimeExports.jsx("p",{
              className:"font-description font-md mg-tp-10",children:"In this section, you will find a curated list of selected projects and contests that highlight your collaborative efforts with this previous employer."
            }),jsxRuntimeExports.jsxs("div",{
              className:"heading-flex pd-bm-10 border-bm-normal",style:{
                marginTop:"35px"
              },children:[jsxRuntimeExports.jsxs("div",{
                className:"heading-wrapper project-owner-box",style:{
                  margin:0,border:"none",padding:0,width:"auto"
                },children:[jsxRuntimeExports.jsx("div",{
                  className:"bloopi-icon-wrapper",style:{
                    top:"-10px"
                  },children:jsxRuntimeExports.jsx(BloopiIcon,{
                    
                  })
                }),jsxRuntimeExports.jsx("div",{
                  className:"img-wrapper",style:{
                    flexShrink:0
                  },children:jsxRuntimeExports.jsx("img",{
                    src:"https:"+a?.avatar_cdn,alt:a.public_name
                  })
                }),jsxRuntimeExports.jsxs("div",{
                  className:"heading",style:{
                    flex:1
                  },children:[jsxRuntimeExports.jsx("h4",{
                    className:"name",children:a.public_name
                  }),jsxRuntimeExports.jsx("a",{
                    href:`${freelancerUrl
                    }/u/${a.username
                    }`,target:"_blank",children:`@${a.username
                    }`
                  })]
                })]
              }),jsxRuntimeExports.jsx("div",{
                className:"inputWrapper inline-label",children:jsxRuntimeExports.jsxs("div",{
                  className:"input-box",children:[jsxRuntimeExports.jsx("label",{
                    htmlFor:"sortBy",children:"Sort By"
                  }),jsxRuntimeExports.jsxs("select",{
                    id:"sortBy",onChange:S=>p(S.target.value),value:c,children:[jsxRuntimeExports.jsx("option",{
                      value:"all",children:"All"
                    }),jsxRuntimeExports.jsx("option",{
                      value:"awarded_projects",children:"Awarded Projects"
                    }),jsxRuntimeExports.jsx("option",{
                      value:"not_awarded_projects",children:"Not Awarded Projects"
                    }),jsxRuntimeExports.jsx("option",{
                      value:"awarded_contests",children:"Awarded Contests"
                    }),jsxRuntimeExports.jsx("option",{
                      value:"not_awarded_contests",children:"Not Awarded Contests"
                    })]
                  })]
                })
              }),jsxRuntimeExports.jsx("div",{
                style:{
                  flexShrink:0
                },children:jsxRuntimeExports.jsxs("button",{
                  onClick:()=>{
                    l(S=>S==="asc"?"desc":"asc")
                  },type:"button",className:"btn-bloopi btn-sort",title:"Order By",children:[jsxRuntimeExports.jsx("span",{
                    className:"btn-text",children:"Order By Date"
                  }),o==="asc"?jsxRuntimeExports.jsx(BsSortUp,{
                    className:"btn-icon"
                  }):jsxRuntimeExports.jsx(BsSortDown,{
                    className:"btn-icon"
                  })]
                })
              })]
            }),jsxRuntimeExports.jsxs("div",{
              className:"bloopi-items-list mg-tp-20",children:[!f&&!k&&!m.hasErr&&!M.hasErr&&jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment,{
                children:C.length>0?C.map((S,V)=>{
                  const N=d.has(S.id),I=S.description?.length>90?`${S.description.substring(0,90)
                  }`:S.description,L=S.itemType==="projects"?x?.selected_bids?.[S.id]?.some(F=>F.bidder_id===n?.freelancer_details?.id&&F.award_status==="awarded")||!1:E?.selected_bids?.[S.id]?.some(F=>F.bidder_id===n?.freelancer_details?.id&&F.award_status==="awarded")||!1;return jsxRuntimeExports.jsxs("div",{
                    className:"bloopi-item bloopi-flex-box",children:[jsxRuntimeExports.jsx("div",{
                      className:"bloopi-item-img",children:S.itemType==="projects"?jsxRuntimeExports.jsxs("svg",{
                        xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 128 128",fill:"none",children:[jsxRuntimeExports.jsx("path",{
                          fill:"#fff",d:"M44.832 30h44.124s3.394 0 3.394 3.394v39.522s0 3.394-3.394 3.394H44.832s-3.395 0-3.395-3.394V33.394s0-3.394 3.395-3.394Z"
                        }),jsxRuntimeExports.jsx("path",{
                          fill:"#ACCCF8",d:"M102.468 64.179a3.385 3.385 0 0 0-.697-2.827 3.4 3.4 0 0 0-2.632-1.246H57.39a3.394 3.394 0 0 1-3.33-2.715l-.944-4.752a3.394 3.394 0 0 0-3.33-2.716H27.862a3.394 3.394 0 0 0-3.33 4.073l8.825 44.125a3.394 3.394 0 0 0 3.33 2.715H92.35a3.394 3.394 0 0 0 3.327-2.715l6.791-33.942Z"
                        }),jsxRuntimeExports.jsx("path",{
                          stroke:"#1772EB","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"3.54",d:"M41.438 53.336V34.394A3.395 3.395 0 0 1 44.832 31h44.124a3.394 3.394 0 0 1 3.394 3.394V60M51.621 40h28.85M65.197 50.183h15.274"
                        }),jsxRuntimeExports.jsx("path",{
                          fill:"#fff",d:"M57.39 60.106a3.394 3.394 0 0 1-3.33-2.715l-.943-4.752a3.394 3.394 0 0 0-3.33-2.716H27.862a3.394 3.394 0 0 0-3.326 4.073l8.825 44.125a3.394 3.394 0 0 0 3.326 2.715h4.48l40.73-40.73H57.391Z"
                        }),jsxRuntimeExports.jsx("path",{
                          stroke:"#1772EB","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"3.54",d:"M102.468 64.179a3.385 3.385 0 0 0-.697-2.827 3.4 3.4 0 0 0-2.632-1.246H57.39a3.394 3.394 0 0 1-3.33-2.715l-.944-4.752a3.394 3.394 0 0 0-3.33-2.716H27.862a3.394 3.394 0 0 0-3.33 4.073l8.825 44.125a3.394 3.394 0 0 0 3.33 2.715H92.35a3.394 3.394 0 0 0 3.327-2.715l6.791-33.942Z"
                        })]
                      }):jsxRuntimeExports.jsxs("svg",{
                        xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 128 128",fill:"none",children:[jsxRuntimeExports.jsx("path",{
                          fill:"#ACCCF8",d:"M92.347 26.167v16.97a28.85 28.85 0 0 1-21.382 27.866 3.333 3.333 0 0 0-2.512 3.088 39.37 39.37 0 0 0 3.224 17.514 6.788 6.788 0 0 0 6.246 4.14H49.039a6.812 6.812 0 0 0 6.245-4.14 38.211 38.211 0 0 0 3.36-17.582 3.438 3.438 0 0 0-2.545-3.02 28.82 28.82 0 0 1-21.451-27.866v-16.97a1.697 1.697 0 0 1 1.697-1.697H90.65a1.697 1.697 0 0 1 1.697 1.697Z"
                        }),jsxRuntimeExports.jsx("path",{
                          fill:"#fff",d:"M49.039 95.746h14.459V24.47H36.345a1.697 1.697 0 0 0-1.697 1.697v16.97a28.818 28.818 0 0 0 21.45 27.866 3.439 3.439 0 0 1 2.546 3.02 38.211 38.211 0 0 1-3.36 17.582 6.811 6.811 0 0 1-6.245 4.14Z"
                        }),jsxRuntimeExports.jsx("path",{
                          stroke:"#1772EB","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"3.54",d:"M89.931 54.724c11.9-2.314 12.626-17.727 12.619-24.515a1.689 1.689 0 0 0-.705-1.376 1.695 1.695 0 0 0-1.528-.233l-7.966 2.658M37.068 54.724c-11.9-2.314-12.626-17.727-12.602-24.512a1.697 1.697 0 0 1 2.233-1.608l7.95 2.654"
                        }),jsxRuntimeExports.jsx("path",{
                          fill:"#ACCCF8",stroke:"#1772EB","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"3.54",d:"M85.564 99.14a3.393 3.393 0 0 1-3.394 3.394H44.835a3.392 3.392 0 0 1-3.394-3.394 3.394 3.394 0 0 1 3.394-3.394H82.17a3.394 3.394 0 0 1 3.394 3.394Z"
                        }),jsxRuntimeExports.jsx("path",{
                          stroke:"#1772EB","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"3.54",d:"M92.347 26.167v16.97a28.85 28.85 0 0 1-21.382 27.866 3.333 3.333 0 0 0-2.512 3.088 39.37 39.37 0 0 0 3.224 17.514 6.788 6.788 0 0 0 6.246 4.14H49.039a6.812 6.812 0 0 0 6.245-4.14 38.211 38.211 0 0 0 3.36-17.582 3.438 3.438 0 0 0-2.545-3.02 28.82 28.82 0 0 1-21.451-27.866v-16.97a1.697 1.697 0 0 1 1.697-1.697H90.65a1.697 1.697 0 0 1 1.697 1.697Z"
                        })]
                      })
                    }),jsxRuntimeExports.jsxs("div",{
                      className:"bloopi-item-content mg-tp-5",children:[jsxRuntimeExports.jsxs("div",{
                        className:"bloopi-flex-box",children:[jsxRuntimeExports.jsx("h4",{
                          className:"font-title font-lg font-bold",children:jsxRuntimeExports.jsx("a",{
                            href:freelancerUrl+"/"+S.itemType+"/"+S.seo_url,target:"_blank",rel:"noopener noreferrer",children:S.title
                          })
                        }),jsxRuntimeExports.jsxs("span",{
                          className:"font-description font-sm",children:[S.itemType==="projects"?"Project":"Contest"," | ",new Date(1e3*S.time_submitted).toLocaleDateString(),jsxRuntimeExports.jsx("em",{
                            className:"award-tag font-bold "+(L?"awarded":"not-awarded"),children:L?"Awarded":"Not Awarded"
                          })]
                        })]
                      }),S.description?.trim()!==""&&jsxRuntimeExports.jsxs("p",{
                        className:"item-description font-description font-sm mg-tp-5",children:[N?S.description:I,S.description?.length>100&&!N&&jsxRuntimeExports.jsx("button",{
                          onClick:()=>D(S.id),className:"more-button",children:"more..."
                        }),N&&jsxRuntimeExports.jsx("button",{
                          onClick:()=>D(S.id),className:"more-button",children:"less"
                        })]
                      })]
                    })]
                  },`${S.type
                  }-${S.id
                  }-${V
                  }`)
                }):jsxRuntimeExports.jsx("p",{
                  className:"font-description font-md",children:"No projects or contests found."
                })
              }),(f||k)&&jsxRuntimeExports.jsx("div",{
                className:"loading-box mg-tp-20",children:jsxRuntimeExports.jsxs("p",{
                  className:"loading-box-text",children:[jsxRuntimeExports.jsx("svg",{
                    className:"loader",fill:"currentColor",stroke:"currentColor",viewBox:"25 25 50 50",children:jsxRuntimeExports.jsx("circle",{
                      cx:"50",cy:"50",r:"20"
                    })
                  }),jsxRuntimeExports.jsx("span",{
                    children:"'Loading your bids..."
                  })]
                })
              }),m.hasErr&&jsxRuntimeExports.jsx("p",{
                className:"errorMsgBox mg-tp-10",style:{
                  fontSize:"12px",paddingInline:"10px"
                },children:m.errMsg
              }),!m.hasErr&&M.hasErr&&jsxRuntimeExports.jsx("p",{
                className:"errorMsgBox mg-tp-10",style:{
                  fontSize:"12px",paddingInline:"10px"
                },children:M.errMsg
              })]
            })]
          })]
        })
      })]
    })
  })
},
SendMessagePopup=({
  browserEncryptKey:e,freelancerAPI:i,setShowSendMessagePopup:s,latestThread:r
})=>{
  const[a,n]=reactExports.useState(!1),
  [o,l]=reactExports.useState(!1),
  [c,p]=reactExports.useState(!1),
  [d,u]=reactExports.useState({
    hasErr:!1,errMsg:""
  }),
  x=z.object({
    bloopi_message:z.string().min(6,{
      message:"Message must contain at least 2 character(s)"
    })
  }),
  {
    control:g,
    handleSubmit:f,
    setValue:y,
    formState:{
      isValid:m
    }
  }
  =useForm({
    resolver:t(x)
  }),
  b=()=>{
    s(!1)
  };
  return jsxRuntimeExports.jsx("div",{
    className:"popup-wrapper",children:jsxRuntimeExports.jsxs("div",{
      className:"popup-inner",children:[jsxRuntimeExports.jsx("button",{
        onClick:b,className:"popup-overlay",type:"button"
      }),jsxRuntimeExports.jsx("div",{
        className:"popup-box",children:jsxRuntimeExports.jsxs("div",{
          className:"popup-box-wrapper",children:[jsxRuntimeExports.jsx("button",{
            onClick:b,className:"popup-close",type:"button",children:jsxRuntimeExports.jsx(IoClose,{
              
            })
          }),jsxRuntimeExports.jsxs("div",{
            className:"content-wrapper",style:{
              maxWidth:"700px",marginTop:0
            },children:[jsxRuntimeExports.jsx("h3",{
              className:"font-title font-bold font-xlg",children:"Reconnect with Your Employer"
            }),jsxRuntimeExports.jsx("p",{
              className:"font-description font-md mg-tp-10",children:"Send a message to reconnect with your employer from your previous project. This message will be sent to your latest chat with them, ensuring a seamless continuation of your conversation. You can check your Freelancer chat box to view the message and any ongoing discussions. Take the opportunity to touch base and strengthen your professional relationship!"
            }),!a&&jsxRuntimeExports.jsx("div",{
              className:"mg-tp-20",children:jsxRuntimeExports.jsxs("form",{
                onSubmit:f(async E=>{
                  if(n(!1),p(!0),u({
                    hasErr:!1,errMsg:""
                  }),!purify.sanitize(E.bloopi_message,{
                    ALLOWED_TAGS:[],ALLOWED_ATTR:[]
                  }).trim())return u({
                    hasErr:!0,errMsg:"Message is empty after sanitization."
                  }),void p(!1);const _=generateThreadsMessageUrl(r.id,E.bloopi_message);try{
                    await postFreelancerProjectData(e.key,e.tab_id,i,_,null,p,u,l)&&n(!0)
                  }
                  catch{
                    u({
                      hasErr:!0,errMsg:"Failed to send message. Please try again."
                    })
                  }
                  finally{
                    p(!1)
                  }
                }),children:[jsxRuntimeExports.jsx(Controller,{
                  control:g,name:"bloopi_message",render:({
                    field:E,fieldState:_
                  })=>jsxRuntimeExports.jsxs("div",{
                    className:"inputWrapper "+(_.invalid?"inputError":""),children:[jsxRuntimeExports.jsx("div",{
                      children:jsxRuntimeExports.jsx("h5",{
                        className:"title-sm",children:"Your Message"
                      })
                    }),jsxRuntimeExports.jsxs("div",{
                      className:"input-box mg-tp-10",children:[jsxRuntimeExports.jsx("div",{
                        className:"start-icon",children:jsxRuntimeExports.jsx(TbPrompt,{
                          
                        })
                      }),E.value&&E.value.toString()!==""&&jsxRuntimeExports.jsx("button",{
                        type:"button",onClick:()=>{
                          y("bloopi_message","")
                        },className:"simple-icon",children:jsxRuntimeExports.jsx(LuDelete,{
                          stroke:"#e60278"
                        })
                      }),jsxRuntimeExports.jsx("textarea",{
                        id:"bloopi_message",className:E.value&&E.value.toString()!==""?"has-value no-label":"no-label",...E,rows:6,placeholder:"Message to your employer..."
                      }),jsxRuntimeExports.jsx("span",{
                        className:"brd"
                      })]
                    }),_.invalid&&jsxRuntimeExports.jsxs("p",{
                      className:"errorMsgInput",children:[_?.error?.message,jsxRuntimeExports.jsx("button",{
                        type:"button",onClick:handleCloseErr,children:"X"
                      })]
                    })]
                  })
                }),jsxRuntimeExports.jsxs("div",{
                  className:"heading-flex mg-tp-20",children:[jsxRuntimeExports.jsx("button",{
                    onClick:b,className:"btn-bloopi btn-border",style:{
                      maxWidth:"140px"
                    },type:"button",children:"Cancel"
                  }),jsxRuntimeExports.jsxs("button",{
                    type:"submit",style:{
                      maxWidth:"140px"
                    },disabled:c,className:"btn-bloopi border-rotate "+(m?"":"disabled"),children:[c&&jsxRuntimeExports.jsx("svg",{
                      className:"loader btn-icon",viewBox:"25 25 50 50",stroke:"#fff",children:jsxRuntimeExports.jsx("circle",{
                        cx:"50",cy:"50",r:"20"
                      })
                    }),jsxRuntimeExports.jsx("span",{
                      className:"btn-text",style:{
                        color:"#f9f9f9"
                      },children:c?"Sending...":"Send Message"
                    }),jsxRuntimeExports.jsx(Ripple,{
                      
                    })]
                  })]
                }),d.hasErr&&jsxRuntimeExports.jsx("p",{
                  className:"errorMsgBox mg-tp-10",style:{
                    fontSize:"12px",paddingInline:"10px"
                  },children:d.errMsg
                })]
              })
            }),a&&jsxRuntimeExports.jsx("div",{
              className:"popup-success-wrapper mg-tp-20",children:jsxRuntimeExports.jsxs("p",{
                className:"description-lg color-success mg-tp-10",children:["Your message has been successfully sent. Please check your freelancer chat box. ",jsxRuntimeExports.jsx(FaCheckCircle,{
                  className:"color-success"
                }),jsxRuntimeExports.jsx("br",{
                  
                }),jsxRuntimeExports.jsx("span",{
                  className:"font-sm color-primary",children:o&&convertTimestampToReadableDate(o?.time_created)
                })]
              })
            })]
          })]
        })
      })]
    })
  })
};
/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */function round(e){
  return e+.5|0
}
const lim=(e,i,s)=>Math.max(Math.min(e,s),i);
function p2b(e){
  return lim(round(2.55*e),0,255)
}
function n2b(e){
  return lim(round(255*e),0,255)
}
function b2n(e){
  return lim(round(e/2.55)/100,0,1)
}
function n2p(e){
  return lim(round(100*e),0,100)
}
const map$1={
  0:0,
  1:1,
  2:2,
  3:3,
  4:4,
  5:5,
  6:6,
  7:7,
  8:8,
  9:9,
  A:10,
  B:11,
  C:12,
  D:13,
  E:14,
  F:15,
  a:10,
  b:11,
  c:12,
  d:13,
  e:14,
  f:15
},
hex=[..."0123456789ABCDEF"],
h1=e=>hex[15&e],
h2=e=>hex[(240&e)>>4]+hex[15&e],
eq=e=>(240&e)>>4==(15&e),
isShort=e=>eq(e.r)&&eq(e.g)&&eq(e.b)&&eq(e.a);
function hexParse(e){
  var i,
  s=e.length;
  return e[0]==="#"&&(s===4||s===5?i={
    r:255&17*map$1[e[1]],g:255&17*map$1[e[2]],b:255&17*map$1[e[3]],a:s===5?17*map$1[e[4]]:255
  }
  :s!==7&&s!==9||(i={
    r:map$1[e[1]]<<4|map$1[e[2]],g:map$1[e[3]]<<4|map$1[e[4]],b:map$1[e[5]]<<4|map$1[e[6]],a:s===9?map$1[e[7]]<<4|map$1[e[8]]:255
  })),
  i
}
const alpha=(e,i)=>e<255?i(e):"";
function hexString(e){
  var i=isShort(e)?h1:h2;
  return e?"#"+i(e.r)+i(e.g)+i(e.b)+alpha(e.a,i):void 0
}
const HUE_RE=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
function hsl2rgbn(e,i,s){
  const r=i*Math.min(s,1-s),
  a=(n,o=(n+e/30)%12)=>s-r*Math.max(Math.min(o-3,9-o,1),-1);
  return[a(0),a(8),a(4)]
}
function hsv2rgbn(e,i,s){
  const r=(a,n=(a+e/60)%6)=>s-s*i*Math.max(Math.min(n,4-n,1),0);
  return[r(5),r(3),r(1)]
}
function hwb2rgbn(e,i,s){
  const r=hsl2rgbn(e,1,.5);
  let a;
  for(i+s>1&&(a=1/(i+s),i*=a,s*=a),a=0;a<3;a++)r[a]*=1-i-s,
  r[a]+=i;
  return r
}
function hueValue(e,i,s,r,a){
  return e===a?(i-s)/r+(i<s?6:0):i===a?(s-e)/r+2:(e-i)/r+4
}
function rgb2hsl(e){
  const i=e.r/255,
  s=e.g/255,
  r=e.b/255,
  a=Math.max(i,s,r),
  n=Math.min(i,s,r),
  o=(a+n)/2;
  let l,
  c,
  p;
  return a!==n&&(p=a-n,c=o>.5?p/(2-a-n):p/(a+n),l=hueValue(i,s,r,p,a),l=60*l+.5),
  [0|l,c||0,o]
}
function calln(e,i,s,r){
  return(Array.isArray(i)?e(i[0],i[1],i[2]):e(i,s,r)).map(n2b)
}
function hsl2rgb(e,i,s){
  return calln(hsl2rgbn,e,i,s)
}
function hwb2rgb(e,i,s){
  return calln(hwb2rgbn,e,i,s)
}
function hsv2rgb(e,i,s){
  return calln(hsv2rgbn,e,i,s)
}
function hue(e){
  return(e%360+360)%360
}
function hueParse(e){
  const i=HUE_RE.exec(e);
  let s,
  r=255;
  if(!i)return;
  i[5]!==s&&(r=i[6]?p2b(+i[5]):n2b(+i[5]));
  const a=hue(+i[2]),
  n=+i[3]/100,
  o=+i[4]/100;
  return s=i[1]==="hwb"?hwb2rgb(a,n,o):i[1]==="hsv"?hsv2rgb(a,n,o):hsl2rgb(a,n,o),
  {
    r:s[0],
    g:s[1],
    b:s[2],
    a:r
  }
}
function rotate(e,i){
  var s=rgb2hsl(e);
  s[0]=hue(s[0]+i),
  s=hsl2rgb(s),
  e.r=s[0],
  e.g=s[1],
  e.b=s[2]
}
function hslString(e){
  if(!e)return;
  const i=rgb2hsl(e),
  s=i[0],
  r=n2p(i[1]),
  a=n2p(i[2]);
  return e.a<255?`hsla(${s
  }, ${r
  }%, ${a
  }%, ${b2n(e.a)
  })`:`hsl(${s
  }, ${r
  }%, ${a
  }%)`
}
const map={
  x:"dark",
  Z:"light",
  Y:"re",
  X:"blu",
  W:"gr",
  V:"medium",
  U:"slate",
  A:"ee",
  T:"ol",
  S:"or",
  B:"ra",
  C:"lateg",
  D:"ights",
  R:"in",
  Q:"turquois",
  E:"hi",
  P:"ro",
  O:"al",
  N:"le",
  M:"de",
  L:"yello",
  F:"en",
  K:"ch",
  G:"arks",
  H:"ea",
  I:"ightg",
  J:"wh"
},
names$1={
  OiceXe:"f0f8ff",
  antiquewEte:"faebd7",
  aqua:"ffff",
  aquamarRe:"7fffd4",
  azuY:"f0ffff",
  beige:"f5f5dc",
  bisque:"ffe4c4",
  black:"0",
  blanKedOmond:"ffebcd",
  Xe:"ff",
  XeviTet:"8a2be2",
  bPwn:"a52a2a",
  burlywood:"deb887",
  caMtXe:"5f9ea0",
  KartYuse:"7fff00",
  KocTate:"d2691e",
  cSO:"ff7f50",
  cSnflowerXe:"6495ed",
  cSnsilk:"fff8dc",
  crimson:"dc143c",
  cyan:"ffff",
  xXe:"8b",
  xcyan:"8b8b",
  xgTMnPd:"b8860b",
  xWay:"a9a9a9",
  xgYF:"6400",
  xgYy:"a9a9a9",
  xkhaki:"bdb76b",
  xmagFta:"8b008b",
  xTivegYF:"556b2f",
  xSange:"ff8c00",
  xScEd:"9932cc",
  xYd:"8b0000",
  xsOmon:"e9967a",
  xsHgYF:"8fbc8f",
  xUXe:"483d8b",
  xUWay:"2f4f4f",
  xUgYy:"2f4f4f",
  xQe:"ced1",
  xviTet:"9400d3",
  dAppRk:"ff1493",
  dApskyXe:"bfff",
  dimWay:"696969",
  dimgYy:"696969",
  dodgerXe:"1e90ff",
  fiYbrick:"b22222",
  flSOwEte:"fffaf0",
  foYstWAn:"228b22",
  fuKsia:"ff00ff",
  gaRsbSo:"dcdcdc",
  ghostwEte:"f8f8ff",
  gTd:"ffd700",
  gTMnPd:"daa520",
  Way:"808080",
  gYF:"8000",
  gYFLw:"adff2f",
  gYy:"808080",
  honeyMw:"f0fff0",
  hotpRk:"ff69b4",
  RdianYd:"cd5c5c",
  Rdigo:"4b0082",
  ivSy:"fffff0",
  khaki:"f0e68c",
  lavFMr:"e6e6fa",
  lavFMrXsh:"fff0f5",
  lawngYF:"7cfc00",
  NmoncEffon:"fffacd",
  ZXe:"add8e6",
  ZcSO:"f08080",
  Zcyan:"e0ffff",
  ZgTMnPdLw:"fafad2",
  ZWay:"d3d3d3",
  ZgYF:"90ee90",
  ZgYy:"d3d3d3",
  ZpRk:"ffb6c1",
  ZsOmon:"ffa07a",
  ZsHgYF:"20b2aa",
  ZskyXe:"87cefa",
  ZUWay:"778899",
  ZUgYy:"778899",
  ZstAlXe:"b0c4de",
  ZLw:"ffffe0",
  lime:"ff00",
  limegYF:"32cd32",
  lRF:"faf0e6",
  magFta:"ff00ff",
  maPon:"800000",
  VaquamarRe:"66cdaa",
  VXe:"cd",
  VScEd:"ba55d3",
  VpurpN:"9370db",
  VsHgYF:"3cb371",
  VUXe:"7b68ee",
  VsprRggYF:"fa9a",
  VQe:"48d1cc",
  VviTetYd:"c71585",
  midnightXe:"191970",
  mRtcYam:"f5fffa",
  mistyPse:"ffe4e1",
  moccasR:"ffe4b5",
  navajowEte:"ffdead",
  navy:"80",
  Tdlace:"fdf5e6",
  Tive:"808000",
  TivedBb:"6b8e23",
  Sange:"ffa500",
  SangeYd:"ff4500",
  ScEd:"da70d6",
  pOegTMnPd:"eee8aa",
  pOegYF:"98fb98",
  pOeQe:"afeeee",
  pOeviTetYd:"db7093",
  papayawEp:"ffefd5",
  pHKpuff:"ffdab9",
  peru:"cd853f",
  pRk:"ffc0cb",
  plum:"dda0dd",
  powMrXe:"b0e0e6",
  purpN:"800080",
  YbeccapurpN:"663399",
  Yd:"ff0000",
  Psybrown:"bc8f8f",
  PyOXe:"4169e1",
  saddNbPwn:"8b4513",
  sOmon:"fa8072",
  sandybPwn:"f4a460",
  sHgYF:"2e8b57",
  sHshell:"fff5ee",
  siFna:"a0522d",
  silver:"c0c0c0",
  skyXe:"87ceeb",
  UXe:"6a5acd",
  UWay:"708090",
  UgYy:"708090",
  snow:"fffafa",
  sprRggYF:"ff7f",
  stAlXe:"4682b4",
  tan:"d2b48c",
  teO:"8080",
  tEstN:"d8bfd8",
  tomato:"ff6347",
  Qe:"40e0d0",
  viTet:"ee82ee",
  JHt:"f5deb3",
  wEte:"ffffff",
  wEtesmoke:"f5f5f5",
  Lw:"ffff00",
  LwgYF:"9acd32"
};
function unpack(){
  const e={
    
  },
  i=Object.keys(names$1),
  s=Object.keys(map);
  let r,
  a,
  n,
  o,
  l;
  for(r=0;r<i.length;r++){
    for(o=l=i[r],a=0;a<s.length;a++)n=s[a],
    l=l.replace(n,map[n]);
    n=parseInt(names$1[o],16),
    e[l]=[n>>16&255,n>>8&255,255&n]
  }
  return e
}
let names;
function nameParse(e){
  names||(names=unpack(),names.transparent=[0,0,0,0]);
  const i=names[e.toLowerCase()];
  return i&&{
    r:i[0],
    g:i[1],
    b:i[2],
    a:i.length===4?i[3]:255
  }
}
const RGB_RE=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
function rgbParse(e){
  const i=RGB_RE.exec(e);
  let s,
  r,
  a,
  n=255;
  if(i){
    if(i[7]!==s){
      const o=+i[7];
      n=i[8]?p2b(o):lim(255*o,0,255)
    }
    return s=+i[1],
    r=+i[3],
    a=+i[5],
    s=255&(i[2]?p2b(s):lim(s,0,255)),
    r=255&(i[4]?p2b(r):lim(r,0,255)),
    a=255&(i[6]?p2b(a):lim(a,0,255)),
    {
      r:s,
      g:r,
      b:a,
      a:n
    }
  }
}
function rgbString(e){
  return e&&(e.a<255?`rgba(${e.r
  }, ${e.g
  }, ${e.b
  }, ${b2n(e.a)
  })`:`rgb(${e.r
  }, ${e.g
  }, ${e.b
  })`)
}
const to=e=>e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055,
from=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4);
function interpolate$1(e,i,s){
  const r=from(b2n(e.r)),
  a=from(b2n(e.g)),
  n=from(b2n(e.b));
  return{
    r:n2b(to(r+s*(from(b2n(i.r))-r))),
    g:n2b(to(a+s*(from(b2n(i.g))-a))),
    b:n2b(to(n+s*(from(b2n(i.b))-n))),
    a:e.a+s*(i.a-e.a)
  }
}
function modHSL(e,i,s){
  if(e){
    let r=rgb2hsl(e);
    r[i]=Math.max(0,Math.min(r[i]+r[i]*s,i===0?360:1)),
    r=hsl2rgb(r),
    e.r=r[0],
    e.g=r[1],
    e.b=r[2]
  }
}
function clone$1(e,i){
  return e&&Object.assign(i||{
    
  },e)
}
function fromObject(e){
  var i={
    r:0,
    g:0,
    b:0,
    a:255
  };
  return Array.isArray(e)?e.length>=3&&(i={
    r:e[0],g:e[1],b:e[2],a:255
  },e.length>3&&(i.a=n2b(e[3]))):(i=clone$1(e,{
    r:0,g:0,b:0,a:1
  })).a=n2b(i.a),
  i
}
function functionParse(e){
  return e.charAt(0)==="r"?rgbParse(e):hueParse(e)
}
class Color{
  constructor(i){
    if(i instanceof Color)return i;
    const s=typeof i;
    let r;
    s==="object"?r=fromObject(i):s==="string"&&(r=hexParse(i)||nameParse(i)||functionParse(i)),
    this._rgb=r,
    this._valid=!!r
  }
  get valid(){
    return this._valid
  }
  get rgb(){
    var i=clone$1(this._rgb);
    return i&&(i.a=b2n(i.a)),
    i
  }
  set rgb(i){
    this._rgb=fromObject(i)
  }
  rgbString(){
    return this._valid?rgbString(this._rgb):void 0
  }
  hexString(){
    return this._valid?hexString(this._rgb):void 0
  }
  hslString(){
    return this._valid?hslString(this._rgb):void 0
  }
  mix(i,s){
    if(i){
      const r=this.rgb,
      a=i.rgb;
      let n;
      const o=s===n?.5:s,
      l=2*o-1,
      c=r.a-a.a,
      p=((l*c===-1?l:(l+c)/(1+l*c))+1)/2;
      n=1-p,
      r.r=255&p*r.r+n*a.r+.5,
      r.g=255&p*r.g+n*a.g+.5,
      r.b=255&p*r.b+n*a.b+.5,
      r.a=o*r.a+(1-o)*a.a,
      this.rgb=r
    }
    return this
  }
  interpolate(i,s){
    return i&&(this._rgb=interpolate$1(this._rgb,i._rgb,s)),
    this
  }
  clone(){
    return new Color(this.rgb)
  }
  alpha(i){
    return this._rgb.a=n2b(i),
    this
  }
  clearer(i){
    return this._rgb.a*=1-i,
    this
  }
  greyscale(){
    const i=this._rgb,
    s=round(.3*i.r+.59*i.g+.11*i.b);
    return i.r=i.g=i.b=s,
    this
  }
  opaquer(i){
    return this._rgb.a*=1+i,
    this
  }
  negate(){
    const i=this._rgb;
    return i.r=255-i.r,
    i.g=255-i.g,
    i.b=255-i.b,
    this
  }
  lighten(i){
    return modHSL(this._rgb,2,i),
    this
  }
  darken(i){
    return modHSL(this._rgb,2,-i),
    this
  }
  saturate(i){
    return modHSL(this._rgb,1,i),
    this
  }
  desaturate(i){
    return modHSL(this._rgb,1,-i),
    this
  }
  rotate(i){
    return rotate(this._rgb,i),
    this
  }
}
/*!
 * Chart.js v4.5.0
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */function noop(){
  
}
const uid=(()=>{
  let e=0;return()=>e++
})();
function isNullOrUndef(e){
  return e==null
}
function isArray(e){
  if(Array.isArray&&Array.isArray(e))return!0;
  const i=Object.prototype.toString.call(e);
  return i.slice(0,7)==="[object"&&i.slice(-6)==="Array]"
}
function isObject(e){
  return e!==null&&Object.prototype.toString.call(e)==="[object Object]"
}
function isNumberFinite(e){
  return(typeof e=="number"||e instanceof Number)&&isFinite(+e)
}
function finiteOrDefault(e,i){
  return isNumberFinite(e)?e:i
}
function valueOrDefault(e,i){
  return e===void 0?i:e
}
const toPercentage=(e,i)=>typeof e=="string"&&e.endsWith("%")?parseFloat(e)/100:+e/i,
toDimension=(e,i)=>typeof e=="string"&&e.endsWith("%")?parseFloat(e)/100*i:+e;
function callback(e,i,s){
  if(e&&typeof e.call=="function")return e.apply(s,i)
}
function each(e,i,s,r){
  let a,
  n,
  o;
  if(isArray(e))for(n=e.length,a=0;a<n;a++)i.call(s,e[a],a);
  else if(isObject(e))for(o=Object.keys(e),n=o.length,a=0;a<n;a++)i.call(s,e[o[a]],o[a])
}
function _elementsEqual(e,i){
  let s,
  r,
  a,
  n;
  if(!e||!i||e.length!==i.length)return!1;
  for(s=0,r=e.length;s<r;++s)if(a=e[s],n=i[s],a.datasetIndex!==n.datasetIndex||a.index!==n.index)return!1;
  return!0
}
function clone(e){
  if(isArray(e))return e.map(clone);
  if(isObject(e)){
    const i=Object.create(null),
    s=Object.keys(e),
    r=s.length;
    let a=0;
    for(;a<r;++a)i[s[a]]=clone(e[s[a]]);
    return i
  }
  return e
}
function isValidKey(e){
  return["__proto__","prototype","constructor"].indexOf(e)===-1
}
function _merger(e,i,s,r){
  if(!isValidKey(e))return;
  const a=i[e],
  n=s[e];
  isObject(a)&&isObject(n)?merge(a,n,r):i[e]=clone(n)
}
function merge(e,i,s){
  const r=isArray(i)?i:[i],
  a=r.length;
  if(!isObject(e))return e;
  const n=(s=s||{
    
  }).merger||_merger;
  let o;
  for(let l=0;l<a;++l){
    if(o=r[l],!isObject(o))continue;
    const c=Object.keys(o);
    for(let p=0,d=c.length;p<d;++p)n(c[p],e,o,s)
  }
  return e
}
function mergeIf(e,i){
  return merge(e,i,{
    merger:_mergerIf
  })
}
function _mergerIf(e,i,s){
  if(!isValidKey(e))return;
  const r=i[e],
  a=s[e];
  isObject(r)&&isObject(a)?mergeIf(r,a):Object.prototype.hasOwnProperty.call(i,e)||(i[e]=clone(a))
}
const keyResolvers={
  "":e=>e,
  x:e=>e.x,
  y:e=>e.y
};
function _splitKey(e){
  const i=e.split("."),
  s=[];
  let r="";
  for(const a of i)r+=a,
  r.endsWith("\\")?r=r.slice(0,-1)+".":(s.push(r),r="");
  return s
}
function _getKeyResolver(e){
  const i=_splitKey(e);
  return s=>{
    for(const r of i){
      if(r==="")break;
      s=s&&s[r]
    }
    return s
  }
}
function resolveObjectKey(e,i){
  return(keyResolvers[i]||(keyResolvers[i]=_getKeyResolver(i)))(e)
}
function _capitalize(e){
  return e.charAt(0).toUpperCase()+e.slice(1)
}
const defined=e=>e!==void 0,
isFunction=e=>typeof e=="function",
setsEqual=(e,i)=>{
  if(e.size!==i.size)return!1;
  for(const s of e)if(!i.has(s))return!1;
  return!0
};
function _isClickEvent(e){
  return e.type==="mouseup"||e.type==="click"||e.type==="contextmenu"
}
const PI=Math.PI,
TAU=2*PI,
INFINITY=Number.POSITIVE_INFINITY,
RAD_PER_DEG=PI/180,
HALF_PI=PI/2,
QUARTER_PI=PI/4,
TWO_THIRDS_PI=2*PI/3,
log10=Math.log10,
sign=Math.sign;
function almostEquals(e,i,s){
  return Math.abs(e-i)<s
}
function niceNum(e){
  const i=Math.round(e);
  e=almostEquals(e,i,e/1e3)?i:e;
  const s=Math.pow(10,Math.floor(log10(e))),
  r=e/s;
  return(r<=1?1:r<=2?2:r<=5?5:10)*s
}
function _factorize(e){
  const i=[],
  s=Math.sqrt(e);
  let r;
  for(r=1;r<s;r++)e%r===0&&(i.push(r),i.push(e/r));
  return s===(0|s)&&i.push(s),
  i.sort((a,n)=>a-n).pop(),
  i
}
function isNonPrimitive(e){
  return typeof e=="symbol"||typeof e=="object"&&e!==null&&!(Symbol.toPrimitive in e||"toString"in e||"valueOf"in e)
}
function isNumber(e){
  return!isNonPrimitive(e)&&!isNaN(parseFloat(e))&&isFinite(e)
}
function almostWhole(e,i){
  const s=Math.round(e);
  return s-i<=e&&s+i>=e
}
function _setMinAndMaxByKey(e,i,s){
  let r,
  a,
  n;
  for(r=0,a=e.length;r<a;r++)n=e[r][s],
  isNaN(n)||(i.min=Math.min(i.min,n),i.max=Math.max(i.max,n))
}
function toRadians(e){
  return e*(PI/180)
}
function toDegrees(e){
  return e*(180/PI)
}
function _decimalPlaces(e){
  if(!isNumberFinite(e))return;
  let i=1,
  s=0;
  for(;Math.round(e*i)/i!==e;)i*=10,
  s++;
  return s
}
function getAngleFromPoint(e,i){
  const s=i.x-e.x,
  r=i.y-e.y,
  a=Math.sqrt(s*s+r*r);
  let n=Math.atan2(r,s);
  return n<-.5*PI&&(n+=TAU),
  {
    angle:n,
    distance:a
  }
}
function distanceBetweenPoints(e,i){
  return Math.sqrt(Math.pow(i.x-e.x,2)+Math.pow(i.y-e.y,2))
}
function _normalizeAngle(e){
  return(e%TAU+TAU)%TAU
}
function _angleBetween(e,i,s,r){
  const a=_normalizeAngle(e),
  n=_normalizeAngle(i),
  o=_normalizeAngle(s),
  l=_normalizeAngle(n-a),
  c=_normalizeAngle(o-a),
  p=_normalizeAngle(a-n),
  d=_normalizeAngle(a-o);
  return a===n||a===o||r&&n===o||l>c&&p<d
}
function _limitValue(e,i,s){
  return Math.max(i,Math.min(s,e))
}
function _int16Range(e){
  return _limitValue(e,-32768,32767)
}
function _isBetween(e,i,s,r=1e-6){
  return e>=Math.min(i,s)-r&&e<=Math.max(i,s)+r
}
function _lookup(e,i,s){
  s=s||(o=>e[o]<i);
  let r,
  a=e.length-1,
  n=0;
  for(;a-n>1;)r=n+a>>1,
  s(r)?n=r:a=r;
  return{
    lo:n,
    hi:a
  }
}
const _lookupByKey=(e,i,s,r)=>_lookup(e,s,r?a=>{
  const n=e[a][i];return n<s||n===s&&e[a+1][i]===s
}
:a=>e[a][i]<s),
_rlookupByKey=(e,i,s)=>_lookup(e,s,r=>e[r][i]>=s);
function _filterBetween(e,i,s){
  let r=0,
  a=e.length;
  for(;r<a&&e[r]<i;)r++;
  for(;a>r&&e[a-1]>s;)a--;
  return r>0||a<e.length?e.slice(r,a):e
}
const arrayEvents=["push","pop","shift","splice","unshift"];
function listenArrayEvents(e,i){
  e._chartjs?e._chartjs.listeners.push(i):(Object.defineProperty(e,"_chartjs",{
    configurable:!0,enumerable:!1,value:{
      listeners:[i]
    }
  }),arrayEvents.forEach(s=>{
    const r="_onData"+_capitalize(s),a=e[s];Object.defineProperty(e,s,{
      configurable:!0,enumerable:!1,value(...n){
        const o=a.apply(this,n);return e._chartjs.listeners.forEach(l=>{
          typeof l[r]=="function"&&l[r](...n)
        }),o
      }
    })
  }))
}
function unlistenArrayEvents(e,i){
  const s=e._chartjs;
  if(!s)return;
  const r=s.listeners,
  a=r.indexOf(i);
  a!==-1&&r.splice(a,1),
  r.length>0||(arrayEvents.forEach(n=>{
    delete e[n]
  }),delete e._chartjs)
}
function _arrayUnique(e){
  const i=new Set(e);
  return i.size===e.length?e:Array.from(i)
}
const requestAnimFrame=typeof window>"u"?function(e){
  return e()
}
:window.requestAnimationFrame;
function throttled(e,i){
  let s=[],
  r=!1;
  return function(...a){
    s=a,
    r||(r=!0,requestAnimFrame.call(window,()=>{
      r=!1,e.apply(i,s)
    }))
  }
}
function debounce(e,i){
  let s;
  return function(...r){
    return i?(clearTimeout(s),s=setTimeout(e,i,r)):e.apply(this,r),
    i
  }
}
const _toLeftRightCenter=e=>e==="start"?"left":e==="end"?"right":"center",
_alignStartEnd=(e,i,s)=>e==="start"?i:e==="end"?s:(i+s)/2,
_textX=(e,i,s,r)=>e===(r?"left":"right")?s:e==="center"?(i+s)/2:i,
atEdge=e=>e===0||e===1,
elasticIn=(e,i,s)=>-Math.pow(2,10*(e-=1))*Math.sin((e-i)*TAU/s),
elasticOut=(e,i,s)=>Math.pow(2,-10*e)*Math.sin((e-i)*TAU/s)+1,
effects={
  linear:e=>e,
  easeInQuad:e=>e*e,
  easeOutQuad:e=>-e*(e-2),
  easeInOutQuad:e=>(e/=.5)<1?.5*e*e:-.5*(--e*(e-2)-1),
  easeInCubic:e=>e*e*e,
  easeOutCubic:e=>(e-=1)*e*e+1,
  easeInOutCubic:e=>(e/=.5)<1?.5*e*e*e:.5*((e-=2)*e*e+2),
  easeInQuart:e=>e*e*e*e,
  easeOutQuart:e=>-((e-=1)*e*e*e-1),
  easeInOutQuart:e=>(e/=.5)<1?.5*e*e*e*e:-.5*((e-=2)*e*e*e-2),
  easeInQuint:e=>e*e*e*e*e,
  easeOutQuint:e=>(e-=1)*e*e*e*e+1,
  easeInOutQuint:e=>(e/=.5)<1?.5*e*e*e*e*e:.5*((e-=2)*e*e*e*e+2),
  easeInSine:e=>1-Math.cos(e*HALF_PI),
  easeOutSine:e=>Math.sin(e*HALF_PI),
  easeInOutSine:e=>-.5*(Math.cos(PI*e)-1),
  easeInExpo:e=>e===0?0:Math.pow(2,10*(e-1)),
  easeOutExpo:e=>e===1?1:1-Math.pow(2,-10*e),
  easeInOutExpo:e=>atEdge(e)?e:e<.5?.5*Math.pow(2,10*(2*e-1)):.5*(2-Math.pow(2,-10*(2*e-1))),
  easeInCirc:e=>e>=1?e:-(Math.sqrt(1-e*e)-1),
  easeOutCirc:e=>Math.sqrt(1-(e-=1)*e),
  easeInOutCirc:e=>(e/=.5)<1?-.5*(Math.sqrt(1-e*e)-1):.5*(Math.sqrt(1-(e-=2)*e)+1),
  easeInElastic:e=>atEdge(e)?e:elasticIn(e,.075,.3),
  easeOutElastic:e=>atEdge(e)?e:elasticOut(e,.075,.3),
  easeInOutElastic(e){
    return atEdge(e)?e:e<.5?.5*elasticIn(2*e,.1125,.45):.5+.5*elasticOut(2*e-1,.1125,.45)
  },
  easeInBack(e){
    return e*e*((1.70158+1)*e-1.70158)
  },
  easeOutBack(e){
    return(e-=1)*e*((1.70158+1)*e+1.70158)+1
  },
  easeInOutBack(e){
    let i=1.70158;
    return(e/=.5)<1?e*e*((1+(i*=1.525))*e-i)*.5:.5*((e-=2)*e*((1+(i*=1.525))*e+i)+2)
  },
  easeInBounce:e=>1-effects.easeOutBounce(1-e),
  easeOutBounce(e){
    return e<1/2.75?7.5625*e*e:e<2/2.75?7.5625*(e-=1.5/2.75)*e+.75:e<2.5/2.75?7.5625*(e-=2.25/2.75)*e+.9375:7.5625*(e-=2.625/2.75)*e+.984375
  },
  easeInOutBounce:e=>e<.5?.5*effects.easeInBounce(2*e):.5*effects.easeOutBounce(2*e-1)+.5
};
function isPatternOrGradient(e){
  if(e&&typeof e=="object"){
    const i=e.toString();
    return i==="[object CanvasPattern]"||i==="[object CanvasGradient]"
  }
  return!1
}
function color(e){
  return isPatternOrGradient(e)?e:new Color(e)
}
function getHoverColor(e){
  return isPatternOrGradient(e)?e:new Color(e).saturate(.5).darken(.1).hexString()
}
const numbers=["x","y","borderWidth","radius","tension"],
colors=["color","borderColor","backgroundColor"];
function applyAnimationsDefaults(e){
  e.set("animation",{
    delay:void 0,duration:1e3,easing:"easeOutQuart",fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0
  }),
  e.describe("animation",{
    _fallback:!1,_indexable:!1,_scriptable:i=>i!=="onProgress"&&i!=="onComplete"&&i!=="fn"
  }),
  e.set("animations",{
    colors:{
      type:"color",properties:colors
    },numbers:{
      type:"number",properties:numbers
    }
  }),
  e.describe("animations",{
    _fallback:"animation"
  }),
  e.set("transitions",{
    active:{
      animation:{
        duration:400
      }
    },resize:{
      animation:{
        duration:0
      }
    },show:{
      animations:{
        colors:{
          from:"transparent"
        },visible:{
          type:"boolean",duration:0
        }
      }
    },hide:{
      animations:{
        colors:{
          to:"transparent"
        },visible:{
          type:"boolean",easing:"linear",fn:i=>0|i
        }
      }
    }
  })
}
function applyLayoutsDefaults(e){
  e.set("layout",{
    autoPadding:!0,padding:{
      top:0,right:0,bottom:0,left:0
    }
  })
}
const intlCache=new Map;
function getNumberFormat(e,i){
  i=i||{
    
  };
  const s=e+JSON.stringify(i);
  let r=intlCache.get(s);
  return r||(r=new Intl.NumberFormat(e,i),intlCache.set(s,r)),
  r
}
function formatNumber(e,i,s){
  return getNumberFormat(i,s).format(e)
}
const formatters={
  values:e=>isArray(e)?e:""+e,
  numeric(e,i,s){
    if(e===0)return"0";
    const r=this.chart.options.locale;
    let a,
    n=e;
    if(s.length>1){
      const p=Math.max(Math.abs(s[0].value),Math.abs(s[s.length-1].value));
      (p<1e-4||p>1e15)&&(a="scientific"),
      n=calculateDelta(e,s)
    }
    const o=log10(Math.abs(n)),
    l=isNaN(o)?1:Math.max(Math.min(-1*Math.floor(o),20),0),
    c={
      notation:a,
      minimumFractionDigits:l,
      maximumFractionDigits:l
    };
    return Object.assign(c,this.options.ticks.format),
    formatNumber(e,r,c)
  }
};
function calculateDelta(e,i){
  let s=i.length>3?i[2].value-i[1].value:i[1].value-i[0].value;
  return Math.abs(s)>=1&&e!==Math.floor(e)&&(s=e-Math.floor(e)),
  s
}
var Ticks={
  formatters
};
function applyScaleDefaults(e){
  e.set("scale",{
    display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:"ticks",clip:!0,grace:0,grid:{
      display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(i,s)=>s.lineWidth,tickColor:(i,s)=>s.color,offset:!1
    },border:{
      display:!0,dash:[],dashOffset:0,width:1
    },title:{
      display:!1,text:"",padding:{
        top:4,bottom:4
      }
    },ticks:{
      minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:"",padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:Ticks.formatters.values,minor:{
        
      },major:{
        
      },align:"center",crossAlign:"near",showLabelBackdrop:!1,backdropColor:"rgba(255, 255, 255, 0.75)",backdropPadding:2
    }
  }),
  e.route("scale.ticks","color","","color"),
  e.route("scale.grid","color","","borderColor"),
  e.route("scale.border","color","","borderColor"),
  e.route("scale.title","color","","color"),
  e.describe("scale",{
    _fallback:!1,_scriptable:i=>!i.startsWith("before")&&!i.startsWith("after")&&i!=="callback"&&i!=="parser",_indexable:i=>i!=="borderDash"&&i!=="tickBorderDash"&&i!=="dash"
  }),
  e.describe("scales",{
    _fallback:"scale"
  }),
  e.describe("scale.ticks",{
    _scriptable:i=>i!=="backdropPadding"&&i!=="callback",_indexable:i=>i!=="backdropPadding"
  })
}
const overrides=Object.create(null),
descriptors=Object.create(null);
function getScope$1(e,i){
  if(!i)return e;
  const s=i.split(".");
  for(let r=0,a=s.length;r<a;++r){
    const n=s[r];
    e=e[n]||(e[n]=Object.create(null))
  }
  return e
}
function set(e,i,s){
  return typeof i=="string"?merge(getScope$1(e,i),s):merge(getScope$1(e,""),i)
}
class Defaults{
  constructor(i,s){
    this.animation=void 0,
    this.backgroundColor="rgba(0,0,0,0.1)",
    this.borderColor="rgba(0,0,0,0.1)",
    this.color="#666",
    this.datasets={
      
    },
    this.devicePixelRatio=r=>r.chart.platform.getDevicePixelRatio(),
    this.elements={
      
    },
    this.events=["mousemove","mouseout","click","touchstart","touchmove"],
    this.font={
      family:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
      size:12,
      style:"normal",
      lineHeight:1.2,
      weight:null
    },
    this.hover={
      
    },
    this.hoverBackgroundColor=(r,a)=>getHoverColor(a.backgroundColor),
    this.hoverBorderColor=(r,a)=>getHoverColor(a.borderColor),
    this.hoverColor=(r,a)=>getHoverColor(a.color),
    this.indexAxis="x",
    this.interaction={
      mode:"nearest",
      intersect:!0,
      includeInvisible:!1
    },
    this.maintainAspectRatio=!0,
    this.onHover=null,
    this.onClick=null,
    this.parsing=!0,
    this.plugins={
      
    },
    this.responsive=!0,
    this.scale=void 0,
    this.scales={
      
    },
    this.showLine=!0,
    this.drawActiveElementsOnTop=!0,
    this.describe(i),
    this.apply(s)
  }
  set(i,s){
    return set(this,i,s)
  }
  get(i){
    return getScope$1(this,i)
  }
  describe(i,s){
    return set(descriptors,i,s)
  }
  override(i,s){
    return set(overrides,i,s)
  }
  route(i,s,r,a){
    const n=getScope$1(this,i),
    o=getScope$1(this,r),
    l="_"+s;
    Object.defineProperties(n,{
      [l]:{
        value:n[s],writable:!0
      },[s]:{
        enumerable:!0,get(){
          const c=this[l],p=o[a];return isObject(c)?Object.assign({
            
          },p,c):valueOrDefault(c,p)
        },set(c){
          this[l]=c
        }
      }
    })
  }
  apply(i){
    i.forEach(s=>s(this))
  }
}
var defaults=new Defaults({
  _scriptable:e=>!e.startsWith("on"),_indexable:e=>e!=="events",hover:{
    _fallback:"interaction"
  },interaction:{
    _scriptable:!1,_indexable:!1
  }
},[applyAnimationsDefaults,applyLayoutsDefaults,applyScaleDefaults]);
function toFontString(e){
  return!e||isNullOrUndef(e.size)||isNullOrUndef(e.family)?null:(e.style?e.style+" ":"")+(e.weight?e.weight+" ":"")+e.size+"px "+e.family
}
function _measureText(e,i,s,r,a){
  let n=i[a];
  return n||(n=i[a]=e.measureText(a).width,s.push(a)),
  n>r&&(r=n),
  r
}
function _alignPixel(e,i,s){
  const r=e.currentDevicePixelRatio,
  a=s!==0?Math.max(s/2,.5):0;
  return Math.round((i-a)*r)/r+a
}
function clearCanvas(e,i){
  (i||e)&&((i=i||e.getContext("2d")).save(),i.resetTransform(),i.clearRect(0,0,e.width,e.height),i.restore())
}
function drawPoint(e,i,s,r){
  drawPointLegend(e,i,s,r,null)
}
function drawPointLegend(e,i,s,r,a){
  let n,
  o,
  l,
  c,
  p,
  d,
  u,
  x;
  const g=i.pointStyle,
  f=i.rotation,
  y=i.radius;
  let m=(f||0)*RAD_PER_DEG;
  if(g&&typeof g=="object"&&(n=g.toString(),n==="[object HTMLImageElement]"||n==="[object HTMLCanvasElement]"))return e.save(),
  e.translate(s,r),
  e.rotate(m),
  e.drawImage(g,-g.width/2,-g.height/2,g.width,g.height),
  void e.restore();
  if(!(isNaN(y)||y<=0)){
    switch(e.beginPath(),g){
      default:a?e.ellipse(s,r,a/2,y,0,0,TAU):e.arc(s,r,y,0,TAU),
      e.closePath();
      break;
      case"triangle":d=a?a/2:y,
      e.moveTo(s+Math.sin(m)*d,r-Math.cos(m)*y),
      m+=TWO_THIRDS_PI,
      e.lineTo(s+Math.sin(m)*d,r-Math.cos(m)*y),
      m+=TWO_THIRDS_PI,
      e.lineTo(s+Math.sin(m)*d,r-Math.cos(m)*y),
      e.closePath();
      break;
      case"rectRounded":p=.516*y,
      c=y-p,
      o=Math.cos(m+QUARTER_PI)*c,
      u=Math.cos(m+QUARTER_PI)*(a?a/2-p:c),
      l=Math.sin(m+QUARTER_PI)*c,
      x=Math.sin(m+QUARTER_PI)*(a?a/2-p:c),
      e.arc(s-u,r-l,p,m-PI,m-HALF_PI),
      e.arc(s+x,r-o,p,m-HALF_PI,m),
      e.arc(s+u,r+l,p,m,m+HALF_PI),
      e.arc(s-x,r+o,p,m+HALF_PI,m+PI),
      e.closePath();
      break;
      case"rect":if(!f){
        c=Math.SQRT1_2*y,
        d=a?a/2:c,
        e.rect(s-d,r-c,2*d,2*c);
        break
      }
      m+=QUARTER_PI;
      case"rectRot":u=Math.cos(m)*(a?a/2:y),
      o=Math.cos(m)*y,
      l=Math.sin(m)*y,
      x=Math.sin(m)*(a?a/2:y),
      e.moveTo(s-u,r-l),
      e.lineTo(s+x,r-o),
      e.lineTo(s+u,r+l),
      e.lineTo(s-x,r+o),
      e.closePath();
      break;
      case"crossRot":m+=QUARTER_PI;
      case"cross":u=Math.cos(m)*(a?a/2:y),
      o=Math.cos(m)*y,
      l=Math.sin(m)*y,
      x=Math.sin(m)*(a?a/2:y),
      e.moveTo(s-u,r-l),
      e.lineTo(s+u,r+l),
      e.moveTo(s+x,r-o),
      e.lineTo(s-x,r+o);
      break;
      case"star":u=Math.cos(m)*(a?a/2:y),
      o=Math.cos(m)*y,
      l=Math.sin(m)*y,
      x=Math.sin(m)*(a?a/2:y),
      e.moveTo(s-u,r-l),
      e.lineTo(s+u,r+l),
      e.moveTo(s+x,r-o),
      e.lineTo(s-x,r+o),
      m+=QUARTER_PI,
      u=Math.cos(m)*(a?a/2:y),
      o=Math.cos(m)*y,
      l=Math.sin(m)*y,
      x=Math.sin(m)*(a?a/2:y),
      e.moveTo(s-u,r-l),
      e.lineTo(s+u,r+l),
      e.moveTo(s+x,r-o),
      e.lineTo(s-x,r+o);
      break;
      case"line":o=a?a/2:Math.cos(m)*y,
      l=Math.sin(m)*y,
      e.moveTo(s-o,r-l),
      e.lineTo(s+o,r+l);
      break;
      case"dash":e.moveTo(s,r),
      e.lineTo(s+Math.cos(m)*(a?a/2:y),r+Math.sin(m)*y);
      break;
      case!1:e.closePath()
    }
    e.fill(),
    i.borderWidth>0&&e.stroke()
  }
}
function _isPointInArea(e,i,s){
  return s=s||.5,
  !i||e&&e.x>i.left-s&&e.x<i.right+s&&e.y>i.top-s&&e.y<i.bottom+s
}
function clipArea(e,i){
  e.save(),
  e.beginPath(),
  e.rect(i.left,i.top,i.right-i.left,i.bottom-i.top),
  e.clip()
}
function unclipArea(e){
  e.restore()
}
function setRenderOpts(e,i){
  i.translation&&e.translate(i.translation[0],i.translation[1]),
  isNullOrUndef(i.rotation)||e.rotate(i.rotation),
  i.color&&(e.fillStyle=i.color),
  i.textAlign&&(e.textAlign=i.textAlign),
  i.textBaseline&&(e.textBaseline=i.textBaseline)
}
function decorateText(e,i,s,r,a){
  if(a.strikethrough||a.underline){
    const n=e.measureText(r),
    o=i-n.actualBoundingBoxLeft,
    l=i+n.actualBoundingBoxRight,
    c=s-n.actualBoundingBoxAscent,
    p=s+n.actualBoundingBoxDescent,
    d=a.strikethrough?(c+p)/2:p;
    e.strokeStyle=e.fillStyle,
    e.beginPath(),
    e.lineWidth=a.decorationWidth||2,
    e.moveTo(o,d),
    e.lineTo(l,d),
    e.stroke()
  }
}
function drawBackdrop(e,i){
  const s=e.fillStyle;
  e.fillStyle=i.color,
  e.fillRect(i.left,i.top,i.width,i.height),
  e.fillStyle=s
}
function renderText(e,i,s,r,a,n={
  
}){
  const o=isArray(i)?i:[i],
  l=n.strokeWidth>0&&n.strokeColor!=="";
  let c,
  p;
  for(e.save(),e.font=a.string,setRenderOpts(e,n),c=0;c<o.length;++c)p=o[c],
  n.backdrop&&drawBackdrop(e,n.backdrop),
  l&&(n.strokeColor&&(e.strokeStyle=n.strokeColor),isNullOrUndef(n.strokeWidth)||(e.lineWidth=n.strokeWidth),e.strokeText(p,s,r,n.maxWidth)),
  e.fillText(p,s,r,n.maxWidth),
  decorateText(e,s,r,p,n),
  r+=Number(a.lineHeight);
  e.restore()
}
function addRoundedRectPath(e,i){
  const{
    x:s,
    y:r,
    w:a,
    h:n,
    radius:o
  }
  =i;
  e.arc(s+o.topLeft,r+o.topLeft,o.topLeft,1.5*PI,PI,!0),
  e.lineTo(s,r+n-o.bottomLeft),
  e.arc(s+o.bottomLeft,r+n-o.bottomLeft,o.bottomLeft,PI,HALF_PI,!0),
  e.lineTo(s+a-o.bottomRight,r+n),
  e.arc(s+a-o.bottomRight,r+n-o.bottomRight,o.bottomRight,HALF_PI,0,!0),
  e.lineTo(s+a,r+o.topRight),
  e.arc(s+a-o.topRight,r+o.topRight,o.topRight,0,-HALF_PI,!0),
  e.lineTo(s+o.topLeft,r)
}
const LINE_HEIGHT=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,
FONT_STYLE=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
function toLineHeight(e,i){
  const s=(""+e).match(LINE_HEIGHT);
  if(!s||s[1]==="normal")return 1.2*i;
  switch(e=+s[2],s[3]){
    case"px":return e;
    case"%":e/=100
  }
  return i*e
}
const numberOrZero=e=>+e||0;
function _readValueToProps(e,i){
  const s={
    
  },
  r=isObject(i),
  a=r?Object.keys(i):i,
  n=isObject(e)?r?o=>valueOrDefault(e[o],e[i[o]]):o=>e[o]:()=>e;
  for(const o of a)s[o]=numberOrZero(n(o));
  return s
}
function toTRBL(e){
  return _readValueToProps(e,{
    top:"y",right:"x",bottom:"y",left:"x"
  })
}
function toTRBLCorners(e){
  return _readValueToProps(e,["topLeft","topRight","bottomLeft","bottomRight"])
}
function toPadding(e){
  const i=toTRBL(e);
  return i.width=i.left+i.right,
  i.height=i.top+i.bottom,
  i
}
function toFont(e,i){
  e=e||{
    
  },
  i=i||defaults.font;
  let s=valueOrDefault(e.size,i.size);
  typeof s=="string"&&(s=parseInt(s,10));
  let r=valueOrDefault(e.style,i.style);
  r&&!(""+r).match(FONT_STYLE)&&(r=void 0);
  const a={
    family:valueOrDefault(e.family,i.family),
    lineHeight:toLineHeight(valueOrDefault(e.lineHeight,i.lineHeight),s),
    size:s,
    style:r,
    weight:valueOrDefault(e.weight,i.weight),
    string:""
  };
  return a.string=toFontString(a),
  a
}
function resolve(e,i,s,r){
  let a,
  n,
  o;
  for(a=0,n=e.length;a<n;++a)if(o=e[a],o!==void 0&&o!==void 0)return o
}
function _addGrace(e,i,s){
  const{
    min:r,
    max:a
  }
  =e,
  n=toDimension(i,(a-r)/2),
  o=(l,c)=>s&&l===0?0:l+c;
  return{
    min:o(r,-Math.abs(n)),
    max:o(a,n)
  }
}
function createContext(e,i){
  return Object.assign(Object.create(e),i)
}
function _createResolver(e,i=[""],s,r,a=()=>e[0]){
  const n=s||e;
  r===void 0&&(r=_resolve("_fallback",e));
  const o={
    [Symbol.toStringTag]:"Object",
    _cacheable:!0,
    _scopes:e,
    _rootScopes:n,
    _fallback:r,
    _getTarget:a,
    override:l=>_createResolver([l,...e],i,n,r)
  };
  return new Proxy(o,{
    deleteProperty:(l,c)=>(delete l[c],delete l._keys,delete e[0][c],!0),get:(l,c)=>_cached(l,c,()=>_resolveWithPrefixes(c,i,e,l)),getOwnPropertyDescriptor:(l,c)=>Reflect.getOwnPropertyDescriptor(l._scopes[0],c),getPrototypeOf:()=>Reflect.getPrototypeOf(e[0]),has:(l,c)=>getKeysFromAllScopes(l).includes(c),ownKeys:l=>getKeysFromAllScopes(l),set(l,c,p){
      const d=l._storage||(l._storage=a());return l[c]=d[c]=p,delete l._keys,!0
    }
  })
}
function _attachContext(e,i,s,r){
  const a={
    _cacheable:!1,
    _proxy:e,
    _context:i,
    _subProxy:s,
    _stack:new Set,
    _descriptors:_descriptors(e,r),
    setContext:n=>_attachContext(e,n,s,r),
    override:n=>_attachContext(e.override(n),i,s,r)
  };
  return new Proxy(a,{
    deleteProperty:(n,o)=>(delete n[o],delete e[o],!0),get:(n,o,l)=>_cached(n,o,()=>_resolveWithContext(n,o,l)),getOwnPropertyDescriptor:(n,o)=>n._descriptors.allKeys?Reflect.has(e,o)?{
      enumerable:!0,configurable:!0
    }
    :void 0:Reflect.getOwnPropertyDescriptor(e,o),getPrototypeOf:()=>Reflect.getPrototypeOf(e),has:(n,o)=>Reflect.has(e,o),ownKeys:()=>Reflect.ownKeys(e),set:(n,o,l)=>(e[o]=l,delete n[o],!0)
  })
}
function _descriptors(e,i={
  scriptable:!0,indexable:!0
}){
  const{
    _scriptable:s=i.scriptable,
    _indexable:r=i.indexable,
    _allKeys:a=i.allKeys
  }
  =e;
  return{
    allKeys:a,
    scriptable:s,
    indexable:r,
    isScriptable:isFunction(s)?s:()=>s,
    isIndexable:isFunction(r)?r:()=>r
  }
}
const readKey=(e,i)=>e?e+_capitalize(i):i,
needsSubResolver=(e,i)=>isObject(i)&&e!=="adapters"&&(Object.getPrototypeOf(i)===null||i.constructor===Object);
function _cached(e,i,s){
  if(Object.prototype.hasOwnProperty.call(e,i)||i==="constructor")return e[i];
  const r=s();
  return e[i]=r,
  r
}
function _resolveWithContext(e,i,s){
  const{
    _proxy:r,
    _context:a,
    _subProxy:n,
    _descriptors:o
  }
  =e;
  let l=r[i];
  return isFunction(l)&&o.isScriptable(i)&&(l=_resolveScriptable(i,l,e,s)),
  isArray(l)&&l.length&&(l=_resolveArray(i,l,e,o.isIndexable)),
  needsSubResolver(i,l)&&(l=_attachContext(l,a,n&&n[i],o)),
  l
}
function _resolveScriptable(e,i,s,r){
  const{
    _proxy:a,
    _context:n,
    _subProxy:o,
    _stack:l
  }
  =s;
  if(l.has(e))throw new Error("Recursion detected: "+Array.from(l).join("->")+"->"+e);
  l.add(e);
  let c=i(n,o||r);
  return l.delete(e),
  needsSubResolver(e,c)&&(c=createSubResolver(a._scopes,a,e,c)),
  c
}
function _resolveArray(e,i,s,r){
  const{
    _proxy:a,
    _context:n,
    _subProxy:o,
    _descriptors:l
  }
  =s;
  if(n.index!==void 0&&r(e))return i[n.index%i.length];
  if(isObject(i[0])){
    const c=i,
    p=a._scopes.filter(d=>d!==c);
    i=[];
    for(const d of c){
      const u=createSubResolver(p,a,e,d);
      i.push(_attachContext(u,n,o&&o[e],l))
    }
  }
  return i
}
function resolveFallback(e,i,s){
  return isFunction(e)?e(i,s):e
}
const getScope=(e,i)=>e===!0?i:typeof e=="string"?resolveObjectKey(i,e):void 0;
function addScopes(e,i,s,r,a){
  for(const n of i){
    const o=getScope(s,n);
    if(o){
      e.add(o);
      const l=resolveFallback(o._fallback,s,a);
      if(l!==void 0&&l!==s&&l!==r)return l
    }
    else if(o===!1&&r!==void 0&&s!==r)return null
  }
  return!1
}
function createSubResolver(e,i,s,r){
  const a=i._rootScopes,
  n=resolveFallback(i._fallback,s,r),
  o=[...e,...a],
  l=new Set;
  l.add(r);
  let c=addScopesFromKey(l,o,s,n||s,r);
  return c!==null&&(n===void 0||n===s||(c=addScopesFromKey(l,o,n,c,r),c!==null))&&_createResolver(Array.from(l),[""],a,n,()=>subGetTarget(i,s,r))
}
function addScopesFromKey(e,i,s,r,a){
  for(;s;)s=addScopes(e,i,s,r,a);
  return s
}
function subGetTarget(e,i,s){
  const r=e._getTarget();
  i in r||(r[i]={
    
  });
  const a=r[i];
  return isArray(a)&&isObject(s)?s:a||{
    
  }
}
function _resolveWithPrefixes(e,i,s,r){
  let a;
  for(const n of i)if(a=_resolve(readKey(n,e),s),a!==void 0)return needsSubResolver(e,a)?createSubResolver(s,r,e,a):a
}
function _resolve(e,i){
  for(const s of i){
    if(!s)continue;
    const r=s[e];
    if(r!==void 0)return r
  }
}
function getKeysFromAllScopes(e){
  let i=e._keys;
  return i||(i=e._keys=resolveKeysFromAllScopes(e._scopes)),
  i
}
function resolveKeysFromAllScopes(e){
  const i=new Set;
  for(const s of e)for(const r of Object.keys(s).filter(a=>!a.startsWith("_")))i.add(r);
  return Array.from(i)
}
function _isDomSupported(){
  return typeof window<"u"&&typeof document<"u"
}
function _getParentNode(e){
  let i=e.parentNode;
  return i&&i.toString()==="[object ShadowRoot]"&&(i=i.host),
  i
}
function parseMaxStyle(e,i,s){
  let r;
  return typeof e=="string"?(r=parseInt(e,10),e.indexOf("%")!==-1&&(r=r/100*i.parentNode[s])):r=e,
  r
}
const getComputedStyle=e=>e.ownerDocument.defaultView.getComputedStyle(e,null);
function getStyle(e,i){
  return getComputedStyle(e).getPropertyValue(i)
}
const positions=["top","right","bottom","left"];
function getPositionedStyle(e,i,s){
  const r={
    
  };
  s=s?"-"+s:"";
  for(let a=0;a<4;a++){
    const n=positions[a];
    r[n]=parseFloat(e[i+"-"+n+s])||0
  }
  return r.width=r.left+r.right,
  r.height=r.top+r.bottom,
  r
}
const useOffsetPos=(e,i,s)=>(e>0||i>0)&&(!s||!s.shadowRoot);
function getCanvasPosition(e,i){
  const s=e.touches,
  r=s&&s.length?s[0]:e,
  {
    offsetX:a,
    offsetY:n
  }
  =r;
  let o,
  l,
  c=!1;
  if(useOffsetPos(a,n,e.target))o=a,
  l=n;
  else{
    const p=i.getBoundingClientRect();
    o=r.clientX-p.left,
    l=r.clientY-p.top,
    c=!0
  }
  return{
    x:o,
    y:l,
    box:c
  }
}
function getRelativePosition(e,i){
  if("native"in e)return e;
  const{
    canvas:s,
    currentDevicePixelRatio:r
  }
  =i,
  a=getComputedStyle(s),
  n=a.boxSizing==="border-box",
  o=getPositionedStyle(a,"padding"),
  l=getPositionedStyle(a,"border","width"),
  {
    x:c,
    y:p,
    box:d
  }
  =getCanvasPosition(e,s),
  u=o.left+(d&&l.left),
  x=o.top+(d&&l.top);
  let{
    width:g,
    height:f
  }
  =i;
  return n&&(g-=o.width+l.width,f-=o.height+l.height),
  {
    x:Math.round((c-u)/g*s.width/r),
    y:Math.round((p-x)/f*s.height/r)
  }
}
function getContainerSize(e,i,s){
  let r,
  a;
  if(i===void 0||s===void 0){
    const n=e&&_getParentNode(e);
    if(n){
      const o=n.getBoundingClientRect(),
      l=getComputedStyle(n),
      c=getPositionedStyle(l,"border","width"),
      p=getPositionedStyle(l,"padding");
      i=o.width-p.width-c.width,
      s=o.height-p.height-c.height,
      r=parseMaxStyle(l.maxWidth,n,"clientWidth"),
      a=parseMaxStyle(l.maxHeight,n,"clientHeight")
    }
    else i=e.clientWidth,
    s=e.clientHeight
  }
  return{
    width:i,
    height:s,
    maxWidth:r||INFINITY,
    maxHeight:a||INFINITY
  }
}
const round1=e=>Math.round(10*e)/10;
function getMaximumSize(e,i,s,r){
  const a=getComputedStyle(e),
  n=getPositionedStyle(a,"margin"),
  o=parseMaxStyle(a.maxWidth,e,"clientWidth")||INFINITY,
  l=parseMaxStyle(a.maxHeight,e,"clientHeight")||INFINITY,
  c=getContainerSize(e,i,s);
  let{
    width:p,
    height:d
  }
  =c;
  if(a.boxSizing==="content-box"){
    const u=getPositionedStyle(a,"border","width"),
    x=getPositionedStyle(a,"padding");
    p-=x.width+u.width,
    d-=x.height+u.height
  }
  return p=Math.max(0,p-n.width),
  d=Math.max(0,r?p/r:d-n.height),
  p=round1(Math.min(p,o,c.maxWidth)),
  d=round1(Math.min(d,l,c.maxHeight)),
  p&&!d&&(d=round1(p/2)),
  (i!==void 0||s!==void 0)&&r&&c.height&&d>c.height&&(d=c.height,p=round1(Math.floor(d*r))),
  {
    width:p,
    height:d
  }
}
function retinaScale(e,i,s){
  const r=i||1,
  a=Math.floor(e.height*r),
  n=Math.floor(e.width*r);
  e.height=Math.floor(e.height),
  e.width=Math.floor(e.width);
  const o=e.canvas;
  return o.style&&(s||!o.style.height&&!o.style.width)&&(o.style.height=`${e.height
  }px`,o.style.width=`${e.width
  }px`),
  (e.currentDevicePixelRatio!==r||o.height!==a||o.width!==n)&&(e.currentDevicePixelRatio=r,o.height=a,o.width=n,e.ctx.setTransform(r,0,0,r,0,0),!0)
}
const supportsEventListenerOptions=(function(){
  let e=!1;try{
    const i={
      get passive(){
        return e=!0,!1
      }
    };_isDomSupported()&&(window.addEventListener("test",null,i),window.removeEventListener("test",null,i))
  }
  catch{
    
  }
  return e
})();
function readUsedSize(e,i){
  const s=getStyle(e,i),
  r=s&&s.match(/^(\d+)(\.\d+)?px$/);
  return r?+r[1]:void 0
}
const getRightToLeftAdapter=function(e,i){
  return{
    x:s=>e+e+i-s,
    setWidth(s){
      i=s
    },
    textAlign:s=>s==="center"?s:s==="right"?"left":"right",
    xPlus:(s,r)=>s-r,
    leftForLtr:(s,r)=>s-r
  }
},
getLeftToRightAdapter=function(){
  return{
    x:e=>e,
    setWidth(e){
      
    },
    textAlign:e=>e,
    xPlus:(e,i)=>e+i,
    leftForLtr:(e,i)=>e
  }
};
function getRtlAdapter(e,i,s){
  return e?getRightToLeftAdapter(i,s):getLeftToRightAdapter()
}
function overrideTextDirection(e,i){
  let s,
  r;
  i!=="ltr"&&i!=="rtl"||(s=e.canvas.style,r=[s.getPropertyValue("direction"),s.getPropertyPriority("direction")],s.setProperty("direction",i,"important"),e.prevTextDirection=r)
}
function restoreTextDirection(e,i){
  i!==void 0&&(delete e.prevTextDirection,e.canvas.style.setProperty("direction",i[0],i[1]))
}
function getSizeForArea(e,i,s){
  return e.options.clip?e[s]:i[s]
}
function getDatasetArea(e,i){
  const{
    xScale:s,
    yScale:r
  }
  =e;
  return s&&r?{
    left:getSizeForArea(s,i,"left"),
    right:getSizeForArea(s,i,"right"),
    top:getSizeForArea(r,i,"top"),
    bottom:getSizeForArea(r,i,"bottom")
  }
  :i
}
function getDatasetClipArea(e,i){
  const s=i._clip;
  if(s.disabled)return!1;
  const r=getDatasetArea(i,e.chartArea);
  return{
    left:s.left===!1?0:r.left-(s.left===!0?0:s.left),
    right:s.right===!1?e.width:r.right+(s.right===!0?0:s.right),
    top:s.top===!1?0:r.top-(s.top===!0?0:s.top),
    bottom:s.bottom===!1?e.height:r.bottom+(s.bottom===!0?0:s.bottom)
  }
}
/*!
 * Chart.js v4.5.0
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */class Animator{
  constructor(){
    this._request=null,
    this._charts=new Map,
    this._running=!1,
    this._lastDate=void 0
  }
  _notify(i,s,r,a){
    const n=s.listeners[a],
    o=s.duration;
    n.forEach(l=>l({
      chart:i,initial:s.initial,numSteps:o,currentStep:Math.min(r-s.start,o)
    }))
  }
  _refresh(){
    this._request||(this._running=!0,this._request=requestAnimFrame.call(window,()=>{
      this._update(),this._request=null,this._running&&this._refresh()
    }))
  }
  _update(i=Date.now()){
    let s=0;
    this._charts.forEach((r,a)=>{
      if(!r.running||!r.items.length)return;const n=r.items;let o,l=n.length-1,c=!1;for(;l>=0;--l)o=n[l],o._active?(o._total>r.duration&&(r.duration=o._total),o.tick(i),c=!0):(n[l]=n[n.length-1],n.pop());c&&(a.draw(),this._notify(a,r,i,"progress")),n.length||(r.running=!1,this._notify(a,r,i,"complete"),r.initial=!1),s+=n.length
    }),
    this._lastDate=i,
    s===0&&(this._running=!1)
  }
  _getAnims(i){
    const s=this._charts;
    let r=s.get(i);
    return r||(r={
      running:!1,initial:!0,items:[],listeners:{
        complete:[],progress:[]
      }
    },s.set(i,r)),
    r
  }
  listen(i,s,r){
    this._getAnims(i).listeners[s].push(r)
  }
  add(i,s){
    s&&s.length&&this._getAnims(i).items.push(...s)
  }
  has(i){
    return this._getAnims(i).items.length>0
  }
  start(i){
    const s=this._charts.get(i);
    s&&(s.running=!0,s.start=Date.now(),s.duration=s.items.reduce((r,a)=>Math.max(r,a._duration),0),this._refresh())
  }
  running(i){
    if(!this._running)return!1;
    const s=this._charts.get(i);
    return!!(s&&s.running&&s.items.length)
  }
  stop(i){
    const s=this._charts.get(i);
    if(!s||!s.items.length)return;
    const r=s.items;
    let a=r.length-1;
    for(;a>=0;--a)r[a].cancel();
    s.items=[],
    this._notify(i,s,Date.now(),"complete")
  }
  remove(i){
    return this._charts.delete(i)
  }
}
var animator=new Animator;
const transparent="transparent",
interpolators={
  boolean:(e,i,s)=>s>.5?i:e,
  color(e,i,s){
    const r=color(e||transparent),
    a=r.valid&&color(i||transparent);
    return a&&a.valid?a.mix(r,s).hexString():i
  },
  number:(e,i,s)=>e+(i-e)*s
};
class Animation{
  constructor(i,s,r,a){
    const n=s[r];
    a=resolve([i.to,a,n,i.from]);
    const o=resolve([i.from,n,a]);
    this._active=!0,
    this._fn=i.fn||interpolators[i.type||typeof o],
    this._easing=effects[i.easing]||effects.linear,
    this._start=Math.floor(Date.now()+(i.delay||0)),
    this._duration=this._total=Math.floor(i.duration),
    this._loop=!!i.loop,
    this._target=s,
    this._prop=r,
    this._from=o,
    this._to=a,
    this._promises=void 0
  }
  active(){
    return this._active
  }
  update(i,s,r){
    if(this._active){
      this._notify(!1);
      const a=this._target[this._prop],
      n=r-this._start,
      o=this._duration-n;
      this._start=r,
      this._duration=Math.floor(Math.max(o,i.duration)),
      this._total+=n,
      this._loop=!!i.loop,
      this._to=resolve([i.to,s,a,i.from]),
      this._from=resolve([i.from,a,s])
    }
  }
  cancel(){
    this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))
  }
  tick(i){
    const s=i-this._start,
    r=this._duration,
    a=this._prop,
    n=this._from,
    o=this._loop,
    l=this._to;
    let c;
    if(this._active=n!==l&&(o||s<r),!this._active)return this._target[a]=l,
    void this._notify(!0);
    s<0?this._target[a]=n:(c=s/r%2,c=o&&c>1?2-c:c,c=this._easing(Math.min(1,Math.max(0,c))),this._target[a]=this._fn(n,l,c))
  }
  wait(){
    const i=this._promises||(this._promises=[]);
    return new Promise((s,r)=>{
      i.push({
        res:s,rej:r
      })
    })
  }
  _notify(i){
    const s=i?"res":"rej",
    r=this._promises||[];
    for(let a=0;a<r.length;a++)r[a][s]()
  }
}
class Animations{
  constructor(i,s){
    this._chart=i,
    this._properties=new Map,
    this.configure(s)
  }
  configure(i){
    if(!isObject(i))return;
    const s=Object.keys(defaults.animation),
    r=this._properties;
    Object.getOwnPropertyNames(i).forEach(a=>{
      const n=i[a];if(!isObject(n))return;const o={
        
      };for(const l of s)o[l]=n[l];(isArray(n.properties)&&n.properties||[a]).forEach(l=>{
        l!==a&&r.has(l)||r.set(l,o)
      })
    })
  }
  _animateOptions(i,s){
    const r=s.options,
    a=resolveTargetOptions(i,r);
    if(!a)return[];
    const n=this._createAnimations(a,r);
    return r.$shared&&awaitAll(i.options.$animations,r).then(()=>{
      i.options=r
    },()=>{
      
    }),
    n
  }
  _createAnimations(i,s){
    const r=this._properties,
    a=[],
    n=i.$animations||(i.$animations={
      
    }),
    o=Object.keys(s),
    l=Date.now();
    let c;
    for(c=o.length-1;c>=0;--c){
      const p=o[c];
      if(p.charAt(0)==="$")continue;
      if(p==="options"){
        a.push(...this._animateOptions(i,s));
        continue
      }
      const d=s[p];
      let u=n[p];
      const x=r.get(p);
      if(u){
        if(x&&u.active()){
          u.update(x,d,l);
          continue
        }
        u.cancel()
      }
      x&&x.duration?(n[p]=u=new Animation(x,i,p,d),a.push(u)):i[p]=d
    }
    return a
  }
  update(i,s){
    if(this._properties.size===0)return void Object.assign(i,s);
    const r=this._createAnimations(i,s);
    return r.length?(animator.add(this._chart,r),!0):void 0
  }
}
function awaitAll(e,i){
  const s=[],
  r=Object.keys(i);
  for(let a=0;a<r.length;a++){
    const n=e[r[a]];
    n&&n.active()&&s.push(n.wait())
  }
  return Promise.all(s)
}
function resolveTargetOptions(e,i){
  if(!i)return;
  let s=e.options;
  if(s)return s.$shared&&(e.options=s=Object.assign({
    
  },s,{
    $shared:!1,$animations:{
      
    }
  })),
  s;
  e.options=i
}
function scaleClip(e,i){
  const s=e&&e.options||{
    
  },
  r=s.reverse,
  a=s.min===void 0?i:0,
  n=s.max===void 0?i:0;
  return{
    start:r?n:a,
    end:r?a:n
  }
}
function defaultClip(e,i,s){
  if(s===!1)return!1;
  const r=scaleClip(e,s),
  a=scaleClip(i,s);
  return{
    top:a.end,
    right:r.end,
    bottom:a.start,
    left:r.start
  }
}
function toClip(e){
  let i,
  s,
  r,
  a;
  return isObject(e)?(i=e.top,s=e.right,r=e.bottom,a=e.left):i=s=r=a=e,
  {
    top:i,
    right:s,
    bottom:r,
    left:a,
    disabled:e===!1
  }
}
function getSortedDatasetIndices(e,i){
  const s=[],
  r=e._getSortedDatasetMetas(i);
  let a,
  n;
  for(a=0,n=r.length;a<n;++a)s.push(r[a].index);
  return s
}
function applyStack(e,i,s,r={
  
}){
  const a=e.keys,
  n=r.mode==="single";
  let o,
  l,
  c,
  p;
  if(i===null)return;
  let d=!1;
  for(o=0,l=a.length;o<l;++o){
    if(c=+a[o],c===s){
      if(d=!0,r.all)continue;
      break
    }
    p=e.values[c],
    isNumberFinite(p)&&(n||i===0||sign(i)===sign(p))&&(i+=p)
  }
  return d||r.all?i:0
}
function convertObjectDataToArray(e,i){
  const{
    iScale:s,
    vScale:r
  }
  =i,
  a=s.axis==="x"?"x":"y",
  n=r.axis==="x"?"x":"y",
  o=Object.keys(e),
  l=new Array(o.length);
  let c,
  p,
  d;
  for(c=0,p=o.length;c<p;++c)d=o[c],
  l[c]={
    [a]:d,
    [n]:e[d]
  };
  return l
}
function isStacked(e,i){
  const s=e&&e.options.stacked;
  return s||s===void 0&&i.stack!==void 0
}
function getStackKey(e,i,s){
  return`${e.id
  }.${i.id
  }.${s.stack||s.type
  }`
}
function getUserBounds(e){
  const{
    min:i,
    max:s,
    minDefined:r,
    maxDefined:a
  }
  =e.getUserBounds();
  return{
    min:r?i:Number.NEGATIVE_INFINITY,
    max:a?s:Number.POSITIVE_INFINITY
  }
}
function getOrCreateStack(e,i,s){
  const r=e[i]||(e[i]={
    
  });
  return r[s]||(r[s]={
    
  })
}
function getLastIndexInStack(e,i,s,r){
  for(const a of i.getMatchingVisibleMetas(r).reverse()){
    const n=e[a.index];
    if(s&&n>0||!s&&n<0)return a.index
  }
  return null
}
function updateStacks(e,i){
  const{
    chart:s,
    _cachedMeta:r
  }
  =e,
  a=s._stacks||(s._stacks={
    
  }),
  {
    iScale:n,
    vScale:o,
    index:l
  }
  =r,
  c=n.axis,
  p=o.axis,
  d=getStackKey(n,o,r),
  u=i.length;
  let x;
  for(let g=0;g<u;++g){
    const f=i[g],
    {
      [c]:y,
      [p]:m
    }
    =f;
    x=(f._stacks||(f._stacks={
      
    }))[p]=getOrCreateStack(a,d,y),
    x[l]=m,
    x._top=getLastIndexInStack(x,o,!0,r.type),
    x._bottom=getLastIndexInStack(x,o,!1,r.type),
    (x._visualValues||(x._visualValues={
      
    }))[l]=m
  }
}
function getFirstScaleId(e,i){
  const s=e.scales;
  return Object.keys(s).filter(r=>s[r].axis===i).shift()
}
function createDatasetContext(e,i){
  return createContext(e,{
    active:!1,dataset:void 0,datasetIndex:i,index:i,mode:"default",type:"dataset"
  })
}
function createDataContext(e,i,s){
  return createContext(e,{
    active:!1,dataIndex:i,parsed:void 0,raw:void 0,element:s,index:i,mode:"default",type:"data"
  })
}
function clearStacks(e,i){
  const s=e.controller.index,
  r=e.vScale&&e.vScale.axis;
  if(r){
    i=i||e._parsed;
    for(const a of i){
      const n=a._stacks;
      if(!n||n[r]===void 0||n[r][s]===void 0)return;
      delete n[r][s],
      n[r]._visualValues!==void 0&&n[r]._visualValues[s]!==void 0&&delete n[r]._visualValues[s]
    }
  }
}
const isDirectUpdateMode=e=>e==="reset"||e==="none",
cloneIfNotShared=(e,i)=>i?e:Object.assign({
  
},e),
createStack=(e,i,s)=>e&&!i.hidden&&i._stacked&&{
  keys:getSortedDatasetIndices(s,!0),
  values:null
};
class DatasetController{
  static defaults={
    
  };
  static datasetElementType=null;
  static dataElementType=null;
  constructor(i,s){
    this.chart=i,
    this._ctx=i.ctx,
    this.index=s,
    this._cachedDataOpts={
      
    },
    this._cachedMeta=this.getMeta(),
    this._type=this._cachedMeta.type,
    this.options=void 0,
    this._parsing=!1,
    this._data=void 0,
    this._objectData=void 0,
    this._sharedOptions=void 0,
    this._drawStart=void 0,
    this._drawCount=void 0,
    this.enableOptionSharing=!1,
    this.supportsDecimation=!1,
    this.$context=void 0,
    this._syncList=[],
    this.datasetElementType=new.target.datasetElementType,
    this.dataElementType=new.target.dataElementType,
    this.initialize()
  }
  initialize(){
    const i=this._cachedMeta;
    this.configure(),
    this.linkScales(),
    i._stacked=isStacked(i.vScale,i),
    this.addElements(),
    this.options.fill&&this.chart.isPluginEnabled("filler")
  }
  updateIndex(i){
    this.index!==i&&clearStacks(this._cachedMeta),
    this.index=i
  }
  linkScales(){
    const i=this.chart,
    s=this._cachedMeta,
    r=this.getDataset(),
    a=(u,x,g,f)=>u==="x"?x:u==="r"?f:g,
    n=s.xAxisID=valueOrDefault(r.xAxisID,getFirstScaleId(i,"x")),
    o=s.yAxisID=valueOrDefault(r.yAxisID,getFirstScaleId(i,"y")),
    l=s.rAxisID=valueOrDefault(r.rAxisID,getFirstScaleId(i,"r")),
    c=s.indexAxis,
    p=s.iAxisID=a(c,n,o,l),
    d=s.vAxisID=a(c,o,n,l);
    s.xScale=this.getScaleForId(n),
    s.yScale=this.getScaleForId(o),
    s.rScale=this.getScaleForId(l),
    s.iScale=this.getScaleForId(p),
    s.vScale=this.getScaleForId(d)
  }
  getDataset(){
    return this.chart.data.datasets[this.index]
  }
  getMeta(){
    return this.chart.getDatasetMeta(this.index)
  }
  getScaleForId(i){
    return this.chart.scales[i]
  }
  _getOtherScale(i){
    const s=this._cachedMeta;
    return i===s.iScale?s.vScale:s.iScale
  }
  reset(){
    this._update("reset")
  }
  _destroy(){
    const i=this._cachedMeta;
    this._data&&unlistenArrayEvents(this._data,this),
    i._stacked&&clearStacks(i)
  }
  _dataCheck(){
    const i=this.getDataset(),
    s=i.data||(i.data=[]),
    r=this._data;
    if(isObject(s)){
      const a=this._cachedMeta;
      this._data=convertObjectDataToArray(s,a)
    }
    else if(r!==s){
      if(r){
        unlistenArrayEvents(r,this);
        const a=this._cachedMeta;
        clearStacks(a),
        a._parsed=[]
      }
      s&&Object.isExtensible(s)&&listenArrayEvents(s,this),
      this._syncList=[],
      this._data=s
    }
  }
  addElements(){
    const i=this._cachedMeta;
    this._dataCheck(),
    this.datasetElementType&&(i.dataset=new this.datasetElementType)
  }
  buildOrUpdateElements(i){
    const s=this._cachedMeta,
    r=this.getDataset();
    let a=!1;
    this._dataCheck();
    const n=s._stacked;
    s._stacked=isStacked(s.vScale,s),
    s.stack!==r.stack&&(a=!0,clearStacks(s),s.stack=r.stack),
    this._resyncElements(i),
    (a||n!==s._stacked)&&(updateStacks(this,s._parsed),s._stacked=isStacked(s.vScale,s))
  }
  configure(){
    const i=this.chart.config,
    s=i.datasetScopeKeys(this._type),
    r=i.getOptionScopes(this.getDataset(),s,!0);
    this.options=i.createResolver(r,this.getContext()),
    this._parsing=this.options.parsing,
    this._cachedDataOpts={
      
    }
  }
  parse(i,s){
    const{
      _cachedMeta:r,
      _data:a
    }
    =this,
    {
      iScale:n,
      _stacked:o
    }
    =r,
    l=n.axis;
    let c,
    p,
    d,
    u=i===0&&s===a.length||r._sorted,
    x=i>0&&r._parsed[i-1];
    if(this._parsing===!1)r._parsed=a,
    r._sorted=!0,
    d=a;
    else{
      d=isArray(a[i])?this.parseArrayData(r,a,i,s):isObject(a[i])?this.parseObjectData(r,a,i,s):this.parsePrimitiveData(r,a,i,s);
      const g=()=>p[l]===null||x&&p[l]<x[l];
      for(c=0;c<s;++c)r._parsed[c+i]=p=d[c],
      u&&(g()&&(u=!1),x=p);
      r._sorted=u
    }
    o&&updateStacks(this,d)
  }
  parsePrimitiveData(i,s,r,a){
    const{
      iScale:n,
      vScale:o
    }
    =i,
    l=n.axis,
    c=o.axis,
    p=n.getLabels(),
    d=n===o,
    u=new Array(a);
    let x,
    g,
    f;
    for(x=0,g=a;x<g;++x)f=x+r,
    u[x]={
      [l]:d||n.parse(p[f],f),
      [c]:o.parse(s[f],f)
    };
    return u
  }
  parseArrayData(i,s,r,a){
    const{
      xScale:n,
      yScale:o
    }
    =i,
    l=new Array(a);
    let c,
    p,
    d,
    u;
    for(c=0,p=a;c<p;++c)d=c+r,
    u=s[d],
    l[c]={
      x:n.parse(u[0],d),
      y:o.parse(u[1],d)
    };
    return l
  }
  parseObjectData(i,s,r,a){
    const{
      xScale:n,
      yScale:o
    }
    =i,
    {
      xAxisKey:l="x",
      yAxisKey:c="y"
    }
    =this._parsing,
    p=new Array(a);
    let d,
    u,
    x,
    g;
    for(d=0,u=a;d<u;++d)x=d+r,
    g=s[x],
    p[d]={
      x:n.parse(resolveObjectKey(g,l),x),
      y:o.parse(resolveObjectKey(g,c),x)
    };
    return p
  }
  getParsed(i){
    return this._cachedMeta._parsed[i]
  }
  getDataElement(i){
    return this._cachedMeta.data[i]
  }
  applyStack(i,s,r){
    const a=this.chart,
    n=this._cachedMeta,
    o=s[i.axis];
    return applyStack({
      keys:getSortedDatasetIndices(a,!0),values:s._stacks[i.axis]._visualValues
    },o,n.index,{
      mode:r
    })
  }
  updateRangeFromParsed(i,s,r,a){
    const n=r[s.axis];
    let o=n===null?NaN:n;
    const l=a&&r._stacks[s.axis];
    a&&l&&(a.values=l,o=applyStack(a,n,this._cachedMeta.index)),
    i.min=Math.min(i.min,o),
    i.max=Math.max(i.max,o)
  }
  getMinMax(i,s){
    const r=this._cachedMeta,
    a=r._parsed,
    n=r._sorted&&i===r.iScale,
    o=a.length,
    l=this._getOtherScale(i),
    c=createStack(s,r,this.chart),
    p={
      min:Number.POSITIVE_INFINITY,
      max:Number.NEGATIVE_INFINITY
    },
    {
      min:d,
      max:u
    }
    =getUserBounds(l);
    let x,
    g;
    function f(){
      g=a[x];
      const y=g[l.axis];
      return!isNumberFinite(g[i.axis])||d>y||u<y
    }
    for(x=0;x<o&&(f()||(this.updateRangeFromParsed(p,i,g,c),!n));++x);
    if(n){
      for(x=o-1;x>=0;--x)if(!f()){
        this.updateRangeFromParsed(p,i,g,c);
        break
      }
    }
    return p
  }
  getAllParsedValues(i){
    const s=this._cachedMeta._parsed,
    r=[];
    let a,
    n,
    o;
    for(a=0,n=s.length;a<n;++a)o=s[a][i.axis],
    isNumberFinite(o)&&r.push(o);
    return r
  }
  getMaxOverflow(){
    return!1
  }
  getLabelAndValue(i){
    const s=this._cachedMeta,
    r=s.iScale,
    a=s.vScale,
    n=this.getParsed(i);
    return{
      label:r?""+r.getLabelForValue(n[r.axis]):"",
      value:a?""+a.getLabelForValue(n[a.axis]):""
    }
  }
  _update(i){
    const s=this._cachedMeta;
    this.update(i||"default"),
    s._clip=toClip(valueOrDefault(this.options.clip,defaultClip(s.xScale,s.yScale,this.getMaxOverflow())))
  }
  update(i){
    
  }
  draw(){
    const i=this._ctx,
    s=this.chart,
    r=this._cachedMeta,
    a=r.data||[],
    n=s.chartArea,
    o=[],
    l=this._drawStart||0,
    c=this._drawCount||a.length-l,
    p=this.options.drawActiveElementsOnTop;
    let d;
    for(r.dataset&&r.dataset.draw(i,n,l,c),d=l;d<l+c;++d){
      const u=a[d];
      u.hidden||(u.active&&p?o.push(u):u.draw(i,n))
    }
    for(d=0;d<o.length;++d)o[d].draw(i,n)
  }
  getStyle(i,s){
    const r=s?"active":"default";
    return i===void 0&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(r):this.resolveDataElementOptions(i||0,r)
  }
  getContext(i,s,r){
    const a=this.getDataset();
    let n;
    if(i>=0&&i<this._cachedMeta.data.length){
      const o=this._cachedMeta.data[i];
      n=o.$context||(o.$context=createDataContext(this.getContext(),i,o)),
      n.parsed=this.getParsed(i),
      n.raw=a.data[i],
      n.index=n.dataIndex=i
    }
    else n=this.$context||(this.$context=createDatasetContext(this.chart.getContext(),this.index)),
    n.dataset=a,
    n.index=n.datasetIndex=this.index;
    return n.active=!!s,
    n.mode=r,
    n
  }
  resolveDatasetElementOptions(i){
    return this._resolveElementOptions(this.datasetElementType.id,i)
  }
  resolveDataElementOptions(i,s){
    return this._resolveElementOptions(this.dataElementType.id,s,i)
  }
  _resolveElementOptions(i,s="default",r){
    const a=s==="active",
    n=this._cachedDataOpts,
    o=i+"-"+s,
    l=n[o],
    c=this.enableOptionSharing&&defined(r);
    if(l)return cloneIfNotShared(l,c);
    const p=this.chart.config,
    d=p.datasetElementScopeKeys(this._type,i),
    u=a?[`${i
    }Hover`,"hover",i,""]:[i,""],
    x=p.getOptionScopes(this.getDataset(),d),
    g=Object.keys(defaults.elements[i]),
    f=p.resolveNamedOptions(x,g,()=>this.getContext(r,a,s),u);
    return f.$shared&&(f.$shared=c,n[o]=Object.freeze(cloneIfNotShared(f,c))),
    f
  }
  _resolveAnimations(i,s,r){
    const a=this.chart,
    n=this._cachedDataOpts,
    o=`animation-${s
    }`,
    l=n[o];
    if(l)return l;
    let c;
    if(a.options.animation!==!1){
      const d=this.chart.config,
      u=d.datasetAnimationScopeKeys(this._type,s),
      x=d.getOptionScopes(this.getDataset(),u);
      c=d.createResolver(x,this.getContext(i,r,s))
    }
    const p=new Animations(a,c&&c.animations);
    return c&&c._cacheable&&(n[o]=Object.freeze(p)),
    p
  }
  getSharedOptions(i){
    if(i.$shared)return this._sharedOptions||(this._sharedOptions=Object.assign({
      
    },i))
  }
  includeOptions(i,s){
    return!s||isDirectUpdateMode(i)||this.chart._animationsDisabled
  }
  _getSharedOptions(i,s){
    const r=this.resolveDataElementOptions(i,s),
    a=this._sharedOptions,
    n=this.getSharedOptions(r),
    o=this.includeOptions(s,n)||n!==a;
    return this.updateSharedOptions(n,s,r),
    {
      sharedOptions:n,
      includeOptions:o
    }
  }
  updateElement(i,s,r,a){
    isDirectUpdateMode(a)?Object.assign(i,r):this._resolveAnimations(s,a).update(i,r)
  }
  updateSharedOptions(i,s,r){
    i&&!isDirectUpdateMode(s)&&this._resolveAnimations(void 0,s).update(i,r)
  }
  _setStyle(i,s,r,a){
    i.active=a;
    const n=this.getStyle(s,a);
    this._resolveAnimations(s,r,a).update(i,{
      options:!a&&this.getSharedOptions(n)||n
    })
  }
  removeHoverStyle(i,s,r){
    this._setStyle(i,r,"active",!1)
  }
  setHoverStyle(i,s,r){
    this._setStyle(i,r,"active",!0)
  }
  _removeDatasetHoverStyle(){
    const i=this._cachedMeta.dataset;
    i&&this._setStyle(i,void 0,"active",!1)
  }
  _setDatasetHoverStyle(){
    const i=this._cachedMeta.dataset;
    i&&this._setStyle(i,void 0,"active",!0)
  }
  _resyncElements(i){
    const s=this._data,
    r=this._cachedMeta.data;
    for(const[l,c,p]of this._syncList)this[l](c,p);
    this._syncList=[];
    const a=r.length,
    n=s.length,
    o=Math.min(n,a);
    o&&this.parse(0,o),
    n>a?this._insertElements(a,n-a,i):n<a&&this._removeElements(n,a-n)
  }
  _insertElements(i,s,r=!0){
    const a=this._cachedMeta,
    n=a.data,
    o=i+s;
    let l;
    const c=p=>{
      for(p.length+=s,l=p.length-1;l>=o;l--)p[l]=p[l-s]
    };
    for(c(n),l=i;l<o;++l)n[l]=new this.dataElementType;
    this._parsing&&c(a._parsed),
    this.parse(i,s),
    r&&this.updateElements(n,i,s,"reset")
  }
  updateElements(i,s,r,a){
    
  }
  _removeElements(i,s){
    const r=this._cachedMeta;
    if(this._parsing){
      const a=r._parsed.splice(i,s);
      r._stacked&&clearStacks(r,a)
    }
    r.data.splice(i,s)
  }
  _sync(i){
    if(this._parsing)this._syncList.push(i);
    else{
      const[s,r,a]=i;
      this[s](r,a)
    }
    this.chart._dataChanges.push([this.index,...i])
  }
  _onDataPush(){
    const i=arguments.length;
    this._sync(["_insertElements",this.getDataset().data.length-i,i])
  }
  _onDataPop(){
    this._sync(["_removeElements",this._cachedMeta.data.length-1,1])
  }
  _onDataShift(){
    this._sync(["_removeElements",0,1])
  }
  _onDataSplice(i,s){
    s&&this._sync(["_removeElements",i,s]);
    const r=arguments.length-2;
    r&&this._sync(["_insertElements",i,r])
  }
  _onDataUnshift(){
    this._sync(["_insertElements",0,arguments.length])
  }
}
function getAllScaleValues(e,i){
  if(!e._cache.$bar){
    const s=e.getMatchingVisibleMetas(i);
    let r=[];
    for(let a=0,n=s.length;a<n;a++)r=r.concat(s[a].controller.getAllParsedValues(e));
    e._cache.$bar=_arrayUnique(r.sort((a,n)=>a-n))
  }
  return e._cache.$bar
}
function computeMinSampleSize(e){
  const i=e.iScale,
  s=getAllScaleValues(i,e.type);
  let r,
  a,
  n,
  o,
  l=i._length;
  const c=()=>{
    n!==32767&&n!==-32768&&(defined(o)&&(l=Math.min(l,Math.abs(n-o)||l)),o=n)
  };
  for(r=0,a=s.length;r<a;++r)n=i.getPixelForValue(s[r]),
  c();
  for(o=void 0,r=0,a=i.ticks.length;r<a;++r)n=i.getPixelForTick(r),
  c();
  return l
}
function computeFitCategoryTraits(e,i,s,r){
  const a=s.barThickness;
  let n,
  o;
  return isNullOrUndef(a)?(n=i.min*s.categoryPercentage,o=s.barPercentage):(n=a*r,o=1),
  {
    chunk:n/r,
    ratio:o,
    start:i.pixels[e]-n/2
  }
}
function computeFlexCategoryTraits(e,i,s,r){
  const a=i.pixels,
  n=a[e];
  let o=e>0?a[e-1]:null,
  l=e<a.length-1?a[e+1]:null;
  const c=s.categoryPercentage;
  o===null&&(o=n-(l===null?i.end-i.start:l-n)),
  l===null&&(l=n+n-o);
  const p=n-(n-Math.min(o,l))/2*c;
  return{
    chunk:Math.abs(l-o)/2*c/r,
    ratio:s.barPercentage,
    start:p
  }
}
function parseFloatBar(e,i,s,r){
  const a=s.parse(e[0],r),
  n=s.parse(e[1],r),
  o=Math.min(a,n),
  l=Math.max(a,n);
  let c=o,
  p=l;
  Math.abs(o)>Math.abs(l)&&(c=l,p=o),
  i[s.axis]=p,
  i._custom={
    barStart:c,
    barEnd:p,
    start:a,
    end:n,
    min:o,
    max:l
  }
}
function parseValue(e,i,s,r){
  return isArray(e)?parseFloatBar(e,i,s,r):i[s.axis]=s.parse(e,r),
  i
}
function parseArrayOrPrimitive(e,i,s,r){
  const a=e.iScale,
  n=e.vScale,
  o=a.getLabels(),
  l=a===n,
  c=[];
  let p,
  d,
  u,
  x;
  for(p=s,d=s+r;p<d;++p)x=i[p],
  u={
    
  },
  u[a.axis]=l||a.parse(o[p],p),
  c.push(parseValue(x,u,n,p));
  return c
}
function isFloatBar(e){
  return e&&e.barStart!==void 0&&e.barEnd!==void 0
}
function barSign(e,i,s){
  return e!==0?sign(e):(i.isHorizontal()?1:-1)*(i.min>=s?1:-1)
}
function borderProps(e){
  let i,
  s,
  r,
  a,
  n;
  return e.horizontal?(i=e.base>e.x,s="left",r="right"):(i=e.base<e.y,s="bottom",r="top"),
  i?(a="end",n="start"):(a="start",n="end"),
  {
    start:s,
    end:r,
    reverse:i,
    top:a,
    bottom:n
  }
}
function setBorderSkipped(e,i,s,r){
  let a=i.borderSkipped;
  const n={
    
  };
  if(!a)return void(e.borderSkipped=n);
  if(a===!0)return void(e.borderSkipped={
    top:!0,right:!0,bottom:!0,left:!0
  });
  const{
    start:o,
    end:l,
    reverse:c,
    top:p,
    bottom:d
  }
  =borderProps(e);
  a==="middle"&&s&&(e.enableBorderRadius=!0,(s._top||0)===r?a=p:(s._bottom||0)===r?a=d:(n[parseEdge(d,o,l,c)]=!0,a=p)),
  n[parseEdge(a,o,l,c)]=!0,
  e.borderSkipped=n
}
function parseEdge(e,i,s,r){
  return e=r?startEnd(e=swap(e,i,s),s,i):startEnd(e,i,s)
}
function swap(e,i,s){
  return e===i?s:e===s?i:e
}
function startEnd(e,i,s){
  return e==="start"?i:e==="end"?s:e
}
function setInflateAmount(e,{
  inflateAmount:i
},s){
  e.inflateAmount=i==="auto"?s===1?.33:0:i
}
class BarController extends DatasetController{
  static id="bar";
  static defaults={
    datasetElementType:!1,
    dataElementType:"bar",
    categoryPercentage:.8,
    barPercentage:.9,
    grouped:!0,
    animations:{
      numbers:{
        type:"number",
        properties:["x","y","base","width","height"]
      }
    }
  };
  static overrides={
    scales:{
      _index_:{
        type:"category",
        offset:!0,
        grid:{
          offset:!0
        }
      },
      _value_:{
        type:"linear",
        beginAtZero:!0
      }
    }
  };
  parsePrimitiveData(i,s,r,a){
    return parseArrayOrPrimitive(i,s,r,a)
  }
  parseArrayData(i,s,r,a){
    return parseArrayOrPrimitive(i,s,r,a)
  }
  parseObjectData(i,s,r,a){
    const{
      iScale:n,
      vScale:o
    }
    =i,
    {
      xAxisKey:l="x",
      yAxisKey:c="y"
    }
    =this._parsing,
    p=n.axis==="x"?l:c,
    d=o.axis==="x"?l:c,
    u=[];
    let x,
    g,
    f,
    y;
    for(x=r,g=r+a;x<g;++x)y=s[x],
    f={
      
    },
    f[n.axis]=n.parse(resolveObjectKey(y,p),x),
    u.push(parseValue(resolveObjectKey(y,d),f,o,x));
    return u
  }
  updateRangeFromParsed(i,s,r,a){
    super.updateRangeFromParsed(i,s,r,a);
    const n=r._custom;
    n&&s===this._cachedMeta.vScale&&(i.min=Math.min(i.min,n.min),i.max=Math.max(i.max,n.max))
  }
  getMaxOverflow(){
    return 0
  }
  getLabelAndValue(i){
    const s=this._cachedMeta,
    {
      iScale:r,
      vScale:a
    }
    =s,
    n=this.getParsed(i),
    o=n._custom,
    l=isFloatBar(o)?"["+o.start+", "+o.end+"]":""+a.getLabelForValue(n[a.axis]);
    return{
      label:""+r.getLabelForValue(n[r.axis]),
      value:l
    }
  }
  initialize(){
    this.enableOptionSharing=!0,
    super.initialize(),
    this._cachedMeta.stack=this.getDataset().stack
  }
  update(i){
    const s=this._cachedMeta;
    this.updateElements(s.data,0,s.data.length,i)
  }
  updateElements(i,s,r,a){
    const n=a==="reset",
    {
      index:o,
      _cachedMeta:{
        vScale:l
      }
    }
    =this,
    c=l.getBasePixel(),
    p=l.isHorizontal(),
    d=this._getRuler(),
    {
      sharedOptions:u,
      includeOptions:x
    }
    =this._getSharedOptions(s,a);
    for(let g=s;g<s+r;g++){
      const f=this.getParsed(g),
      y=n||isNullOrUndef(f[l.axis])?{
        base:c,
        head:c
      }
      :this._calculateBarValuePixels(g),
      m=this._calculateBarIndexPixels(g,d),
      b=(f._stacks||{
        
      })[l.axis],
      E={
        horizontal:p,
        base:y.base,
        enableBorderRadius:!b||isFloatBar(f._custom)||o===b._top||o===b._bottom,
        x:p?y.head:m.center,
        y:p?m.center:y.head,
        height:p?m.size:Math.abs(y.size),
        width:p?Math.abs(y.size):m.size
      };
      x&&(E.options=u||this.resolveDataElementOptions(g,i[g].active?"active":a));
      const _=E.options||i[g].options;
      setBorderSkipped(E,_,b,o),
      setInflateAmount(E,_,d.ratio),
      this.updateElement(i[g],g,E,a)
    }
  }
  _getStacks(i,s){
    const{
      iScale:r
    }
    =this._cachedMeta,
    a=r.getMatchingVisibleMetas(this._type).filter(d=>d.controller.options.grouped),
    n=r.options.stacked,
    o=[],
    l=this._cachedMeta.controller.getParsed(s),
    c=l&&l[r.axis],
    p=d=>{
      const u=d._parsed.find(g=>g[r.axis]===c),
      x=u&&u[d.vScale.axis];
      if(isNullOrUndef(x)||isNaN(x))return!0
    };
    for(const d of a)if((s===void 0||!p(d))&&((n===!1||o.indexOf(d.stack)===-1||n===void 0&&d.stack===void 0)&&o.push(d.stack),d.index===i))break;
    return o.length||o.push(void 0),
    o
  }
  _getStackCount(i){
    return this._getStacks(void 0,i).length
  }
  _getAxisCount(){
    return this._getAxis().length
  }
  getFirstScaleIdForIndexAxis(){
    const i=this.chart.scales,
    s=this.chart.options.indexAxis;
    return Object.keys(i).filter(r=>i[r].axis===s).shift()
  }
  _getAxis(){
    const i={
      
    },
    s=this.getFirstScaleIdForIndexAxis();
    for(const r of this.chart.data.datasets)i[valueOrDefault(this.chart.options.indexAxis==="x"?r.xAxisID:r.yAxisID,s)]=!0;
    return Object.keys(i)
  }
  _getStackIndex(i,s,r){
    const a=this._getStacks(i,r),
    n=s!==void 0?a.indexOf(s):-1;
    return n===-1?a.length-1:n
  }
  _getRuler(){
    const i=this.options,
    s=this._cachedMeta,
    r=s.iScale,
    a=[];
    let n,
    o;
    for(n=0,o=s.data.length;n<o;++n)a.push(r.getPixelForValue(this.getParsed(n)[r.axis],n));
    const l=i.barThickness;
    return{
      min:l||computeMinSampleSize(s),
      pixels:a,
      start:r._startPixel,
      end:r._endPixel,
      stackCount:this._getStackCount(),
      scale:r,
      grouped:i.grouped,
      ratio:l?1:i.categoryPercentage*i.barPercentage
    }
  }
  _calculateBarValuePixels(i){
    const{
      _cachedMeta:{
        vScale:s,
        _stacked:r,
        index:a
      },
      options:{
        base:n,
        minBarLength:o
      }
    }
    =this,
    l=n||0,
    c=this.getParsed(i),
    p=c._custom,
    d=isFloatBar(p);
    let u,
    x,
    g=c[s.axis],
    f=0,
    y=r?this.applyStack(s,c,r):g;
    y!==g&&(f=y-g,y=g),
    d&&(g=p.barStart,y=p.barEnd-p.barStart,g!==0&&sign(g)!==sign(p.barEnd)&&(f=0),f+=g);
    const m=isNullOrUndef(n)||d?f:n;
    let b=s.getPixelForValue(m);
    if(u=this.chart.getDataVisibility(i)?s.getPixelForValue(f+y):b,x=u-b,Math.abs(x)<o){
      x=barSign(x,s,l)*o,
      g===l&&(b-=x/2);
      const E=s.getPixelForDecimal(0),
      _=s.getPixelForDecimal(1),
      k=Math.min(E,_),
      P=Math.max(E,_);
      b=Math.max(Math.min(b,P),k),
      u=b+x,
      r&&!d&&(c._stacks[s.axis]._visualValues[a]=s.getValueForPixel(u)-s.getValueForPixel(b))
    }
    if(b===s.getPixelForValue(l)){
      const E=sign(x)*s.getLineWidthForValue(l)/2;
      b+=E,
      x-=E
    }
    return{
      size:x,
      base:b,
      head:u,
      center:u+x/2
    }
  }
  _calculateBarIndexPixels(i,s){
    const r=s.scale,
    a=this.options,
    n=a.skipNull,
    o=valueOrDefault(a.maxBarThickness,1/0);
    let l,
    c;
    const p=this._getAxisCount();
    if(s.grouped){
      const d=n?this._getStackCount(i):s.stackCount,
      u=a.barThickness==="flex"?computeFlexCategoryTraits(i,s,a,d*p):computeFitCategoryTraits(i,s,a,d*p),
      x=this.chart.options.indexAxis==="x"?this.getDataset().xAxisID:this.getDataset().yAxisID,
      g=this._getAxis().indexOf(valueOrDefault(x,this.getFirstScaleIdForIndexAxis())),
      f=this._getStackIndex(this.index,this._cachedMeta.stack,n?i:void 0)+g;
      l=u.start+u.chunk*f+u.chunk/2,
      c=Math.min(o,u.chunk*u.ratio)
    }
    else l=r.getPixelForValue(this.getParsed(i)[r.axis],i),
    c=Math.min(o,s.min*s.ratio);
    return{
      base:l-c/2,
      head:l+c/2,
      center:l,
      size:c
    }
  }
  draw(){
    const i=this._cachedMeta,
    s=i.vScale,
    r=i.data,
    a=r.length;
    let n=0;
    for(;n<a;++n)this.getParsed(n)[s.axis]===null||r[n].hidden||r[n].draw(this._ctx)
  }
}
function getRatioAndOffset(e,i,s){
  let r=1,
  a=1,
  n=0,
  o=0;
  if(i<TAU){
    const l=e,
    c=l+i,
    p=Math.cos(l),
    d=Math.sin(l),
    u=Math.cos(c),
    x=Math.sin(c),
    g=(_,k,P)=>_angleBetween(_,l,c,!0)?1:Math.max(k,k*s,P,P*s),
    f=(_,k,P)=>_angleBetween(_,l,c,!0)?-1:Math.min(k,k*s,P,P*s),
    y=g(0,p,u),
    m=g(HALF_PI,d,x),
    b=f(PI,p,u),
    E=f(PI+HALF_PI,d,x);
    r=(y-b)/2,
    a=(m-E)/2,
    n=-(y+b)/2,
    o=-(m+E)/2
  }
  return{
    ratioX:r,
    ratioY:a,
    offsetX:n,
    offsetY:o
  }
}
class DoughnutController extends DatasetController{
  static id="doughnut";
  static defaults={
    datasetElementType:!1,
    dataElementType:"arc",
    animation:{
      animateRotate:!0,
      animateScale:!1
    },
    animations:{
      numbers:{
        type:"number",
        properties:["circumference","endAngle","innerRadius","outerRadius","startAngle","x","y","offset","borderWidth","spacing"]
      }
    },
    cutout:"50%",
    rotation:0,
    circumference:360,
    radius:"100%",
    spacing:0,
    indexAxis:"r"
  };
  static descriptors={
    _scriptable:i=>i!=="spacing",
    _indexable:i=>i!=="spacing"&&!i.startsWith("borderDash")&&!i.startsWith("hoverBorderDash")
  };
  static overrides={
    aspectRatio:1,
    plugins:{
      legend:{
        labels:{
          generateLabels(i){
            const s=i.data;
            if(s.labels.length&&s.datasets.length){
              const{
                labels:{
                  pointStyle:r,
                  color:a
                }
              }
              =i.legend.options;
              return s.labels.map((n,o)=>{
                const l=i.getDatasetMeta(0).controller.getStyle(o);return{
                  text:n,fillStyle:l.backgroundColor,strokeStyle:l.borderColor,fontColor:a,lineWidth:l.borderWidth,pointStyle:r,hidden:!i.getDataVisibility(o),index:o
                }
              })
            }
            return[]
          }
        },
        onClick(i,s,r){
          r.chart.toggleDataVisibility(s.index),
          r.chart.update()
        }
      }
    }
  };
  constructor(i,s){
    super(i,s),
    this.enableOptionSharing=!0,
    this.innerRadius=void 0,
    this.outerRadius=void 0,
    this.offsetX=void 0,
    this.offsetY=void 0
  }
  linkScales(){
    
  }
  parse(i,s){
    const r=this.getDataset().data,
    a=this._cachedMeta;
    if(this._parsing===!1)a._parsed=r;
    else{
      let n,
      o,
      l=c=>+r[c];
      if(isObject(r[i])){
        const{
          key:c="value"
        }
        =this._parsing;
        l=p=>+resolveObjectKey(r[p],c)
      }
      for(n=i,o=i+s;n<o;++n)a._parsed[n]=l(n)
    }
  }
  _getRotation(){
    return toRadians(this.options.rotation-90)
  }
  _getCircumference(){
    return toRadians(this.options.circumference)
  }
  _getRotationExtents(){
    let i=TAU,
    s=-TAU;
    for(let r=0;r<this.chart.data.datasets.length;++r)if(this.chart.isDatasetVisible(r)&&this.chart.getDatasetMeta(r).type===this._type){
      const a=this.chart.getDatasetMeta(r).controller,
      n=a._getRotation(),
      o=a._getCircumference();
      i=Math.min(i,n),
      s=Math.max(s,n+o)
    }
    return{
      rotation:i,
      circumference:s-i
    }
  }
  update(i){
    const s=this.chart,
    {
      chartArea:r
    }
    =s,
    a=this._cachedMeta,
    n=a.data,
    o=this.getMaxBorderWidth()+this.getMaxOffset(n)+this.options.spacing,
    l=Math.max((Math.min(r.width,r.height)-o)/2,0),
    c=Math.min(toPercentage(this.options.cutout,l),1),
    p=this._getRingWeight(this.index),
    {
      circumference:d,
      rotation:u
    }
    =this._getRotationExtents(),
    {
      ratioX:x,
      ratioY:g,
      offsetX:f,
      offsetY:y
    }
    =getRatioAndOffset(u,d,c),
    m=(r.width-o)/x,
    b=(r.height-o)/g,
    E=Math.max(Math.min(m,b)/2,0),
    _=toDimension(this.options.radius,E),
    k=(_-Math.max(_*c,0))/this._getVisibleDatasetWeightTotal();
    this.offsetX=f*_,
    this.offsetY=y*_,
    a.total=this.calculateTotal(),
    this.outerRadius=_-k*this._getRingWeightOffset(this.index),
    this.innerRadius=Math.max(this.outerRadius-k*p,0),
    this.updateElements(n,0,n.length,i)
  }
  _circumference(i,s){
    const r=this.options,
    a=this._cachedMeta,
    n=this._getCircumference();
    return s&&r.animation.animateRotate||!this.chart.getDataVisibility(i)||a._parsed[i]===null||a.data[i].hidden?0:this.calculateCircumference(a._parsed[i]*n/TAU)
  }
  updateElements(i,s,r,a){
    const n=a==="reset",
    o=this.chart,
    l=o.chartArea,
    c=o.options.animation,
    p=(l.left+l.right)/2,
    d=(l.top+l.bottom)/2,
    u=n&&c.animateScale,
    x=u?0:this.innerRadius,
    g=u?0:this.outerRadius,
    {
      sharedOptions:f,
      includeOptions:y
    }
    =this._getSharedOptions(s,a);
    let m,
    b=this._getRotation();
    for(m=0;m<s;++m)b+=this._circumference(m,n);
    for(m=s;m<s+r;++m){
      const E=this._circumference(m,n),
      _=i[m],
      k={
        x:p+this.offsetX,
        y:d+this.offsetY,
        startAngle:b,
        endAngle:b+E,
        circumference:E,
        outerRadius:g,
        innerRadius:x
      };
      y&&(k.options=f||this.resolveDataElementOptions(m,_.active?"active":a)),
      b+=E,
      this.updateElement(_,m,k,a)
    }
  }
  calculateTotal(){
    const i=this._cachedMeta,
    s=i.data;
    let r,
    a=0;
    for(r=0;r<s.length;r++){
      const n=i._parsed[r];
      n===null||isNaN(n)||!this.chart.getDataVisibility(r)||s[r].hidden||(a+=Math.abs(n))
    }
    return a
  }
  calculateCircumference(i){
    const s=this._cachedMeta.total;
    return s>0&&!isNaN(i)?TAU*(Math.abs(i)/s):0
  }
  getLabelAndValue(i){
    const s=this._cachedMeta,
    r=this.chart,
    a=r.data.labels||[],
    n=formatNumber(s._parsed[i],r.options.locale);
    return{
      label:a[i]||"",
      value:n
    }
  }
  getMaxBorderWidth(i){
    let s=0;
    const r=this.chart;
    let a,
    n,
    o,
    l,
    c;
    if(!i){
      for(a=0,n=r.data.datasets.length;a<n;++a)if(r.isDatasetVisible(a)){
        o=r.getDatasetMeta(a),
        i=o.data,
        l=o.controller;
        break
      }
    }
    if(!i)return 0;
    for(a=0,n=i.length;a<n;++a)c=l.resolveDataElementOptions(a),
    c.borderAlign!=="inner"&&(s=Math.max(s,c.borderWidth||0,c.hoverBorderWidth||0));
    return s
  }
  getMaxOffset(i){
    let s=0;
    for(let r=0,a=i.length;r<a;++r){
      const n=this.resolveDataElementOptions(r);
      s=Math.max(s,n.offset||0,n.hoverOffset||0)
    }
    return s
  }
  _getRingWeightOffset(i){
    let s=0;
    for(let r=0;r<i;++r)this.chart.isDatasetVisible(r)&&(s+=this._getRingWeight(r));
    return s
  }
  _getRingWeight(i){
    return Math.max(valueOrDefault(this.chart.data.datasets[i].weight,1),0)
  }
  _getVisibleDatasetWeightTotal(){
    return this._getRingWeightOffset(this.chart.data.datasets.length)||1
  }
}
function abstract(){
  throw new Error("This method is not implemented: Check that a complete date adapter is provided.")
}
class DateAdapterBase{
  static override(i){
    Object.assign(DateAdapterBase.prototype,i)
  }
  options;
  constructor(i){
    this.options=i||{
      
    }
  }
  init(){
    
  }
  formats(){
    return abstract()
  }
  parse(){
    return abstract()
  }
  format(){
    return abstract()
  }
  add(){
    return abstract()
  }
  diff(){
    return abstract()
  }
  startOf(){
    return abstract()
  }
  endOf(){
    return abstract()
  }
}
var adapters={
  _date:DateAdapterBase
};
function binarySearch(e,i,s,r){
  const{
    controller:a,
    data:n,
    _sorted:o
  }
  =e,
  l=a._cachedMeta.iScale,
  c=e.dataset&&e.dataset.options?e.dataset.options.spanGaps:null;
  if(l&&i===l.axis&&i!=="r"&&o&&n.length){
    const p=l._reversePixels?_rlookupByKey:_lookupByKey;
    if(!r){
      const d=p(n,i,s);
      if(c){
        const{
          vScale:u
        }
        =a._cachedMeta,
        {
          _parsed:x
        }
        =e,
        g=x.slice(0,d.lo+1).reverse().findIndex(y=>!isNullOrUndef(y[u.axis]));
        d.lo-=Math.max(0,g);
        const f=x.slice(d.hi).findIndex(y=>!isNullOrUndef(y[u.axis]));
        d.hi+=Math.max(0,f)
      }
      return d
    }
    if(a._sharedOptions){
      const d=n[0],
      u=typeof d.getRange=="function"&&d.getRange(i);
      if(u){
        const x=p(n,i,s-u),
        g=p(n,i,s+u);
        return{
          lo:x.lo,
          hi:g.hi
        }
      }
    }
  }
  return{
    lo:0,
    hi:n.length-1
  }
}
function evaluateInteractionItems(e,i,s,r,a){
  const n=e.getSortedVisibleDatasetMetas(),
  o=s[i];
  for(let l=0,c=n.length;l<c;++l){
    const{
      index:p,
      data:d
    }
    =n[l],
    {
      lo:u,
      hi:x
    }
    =binarySearch(n[l],i,o,a);
    for(let g=u;g<=x;++g){
      const f=d[g];
      f.skip||r(f,p,g)
    }
  }
}
function getDistanceMetricForAxis(e){
  const i=e.indexOf("x")!==-1,
  s=e.indexOf("y")!==-1;
  return function(r,a){
    const n=i?Math.abs(r.x-a.x):0,
    o=s?Math.abs(r.y-a.y):0;
    return Math.sqrt(Math.pow(n,2)+Math.pow(o,2))
  }
}
function getIntersectItems(e,i,s,r,a){
  const n=[];
  return!a&&!e.isPointInArea(i)||evaluateInteractionItems(e,s,i,function(o,l,c){
    (a||_isPointInArea(o,e.chartArea,0))&&o.inRange(i.x,i.y,r)&&n.push({
      element:o,datasetIndex:l,index:c
    })
  },!0),
  n
}
function getNearestRadialItems(e,i,s,r){
  let a=[];
  return evaluateInteractionItems(e,s,i,function(n,o,l){
    const{
      startAngle:c,endAngle:p
    }
    =n.getProps(["startAngle","endAngle"],r),{
      angle:d
    }
    =getAngleFromPoint(n,{
      x:i.x,y:i.y
    });_angleBetween(d,c,p)&&a.push({
      element:n,datasetIndex:o,index:l
    })
  }),
  a
}
function getNearestCartesianItems(e,i,s,r,a,n){
  let o=[];
  const l=getDistanceMetricForAxis(s);
  let c=Number.POSITIVE_INFINITY;
  return evaluateInteractionItems(e,s,i,function(p,d,u){
    const x=p.inRange(i.x,i.y,a);if(r&&!x)return;const g=p.getCenterPoint(a);if(!(n||e.isPointInArea(g))&&!x)return;const f=l(i,g);f<c?(o=[{
      element:p,datasetIndex:d,index:u
    }],c=f):f===c&&o.push({
      element:p,datasetIndex:d,index:u
    })
  }),
  o
}
function getNearestItems(e,i,s,r,a,n){
  return n||e.isPointInArea(i)?s!=="r"||r?getNearestCartesianItems(e,i,s,r,a,n):getNearestRadialItems(e,i,s,a):[]
}
function getAxisItems(e,i,s,r,a){
  const n=[],
  o=s==="x"?"inXRange":"inYRange";
  let l=!1;
  return evaluateInteractionItems(e,s,i,(c,p,d)=>{
    c[o]&&c[o](i[s],a)&&(n.push({
      element:c,datasetIndex:p,index:d
    }),l=l||c.inRange(i.x,i.y,a))
  }),
  r&&!l?[]:n
}
var Interaction={
  modes:{
    index(e,i,s,r){
      const a=getRelativePosition(i,e),
      n=s.axis||"x",
      o=s.includeInvisible||!1,
      l=s.intersect?getIntersectItems(e,a,n,r,o):getNearestItems(e,a,n,!1,r,o),
      c=[];
      return l.length?(e.getSortedVisibleDatasetMetas().forEach(p=>{
        const d=l[0].index,u=p.data[d];u&&!u.skip&&c.push({
          element:u,datasetIndex:p.index,index:d
        })
      }),c):[]
    },
    dataset(e,i,s,r){
      const a=getRelativePosition(i,e),
      n=s.axis||"xy",
      o=s.includeInvisible||!1;
      let l=s.intersect?getIntersectItems(e,a,n,r,o):getNearestItems(e,a,n,!1,r,o);
      if(l.length>0){
        const c=l[0].datasetIndex,
        p=e.getDatasetMeta(c).data;
        l=[];
        for(let d=0;d<p.length;++d)l.push({
          element:p[d],datasetIndex:c,index:d
        })
      }
      return l
    },
    point:(e,i,s,r)=>getIntersectItems(e,getRelativePosition(i,e),s.axis||"xy",r,s.includeInvisible||!1),
    nearest(e,i,s,r){
      const a=getRelativePosition(i,e),
      n=s.axis||"xy",
      o=s.includeInvisible||!1;
      return getNearestItems(e,a,n,s.intersect,r,o)
    },
    x:(e,i,s,r)=>getAxisItems(e,getRelativePosition(i,e),"x",s.intersect,r),
    y:(e,i,s,r)=>getAxisItems(e,getRelativePosition(i,e),"y",s.intersect,r)
  }
};
const STATIC_POSITIONS=["left","top","right","bottom"];
function filterByPosition(e,i){
  return e.filter(s=>s.pos===i)
}
function filterDynamicPositionByAxis(e,i){
  return e.filter(s=>STATIC_POSITIONS.indexOf(s.pos)===-1&&s.box.axis===i)
}
function sortByWeight(e,i){
  return e.sort((s,r)=>{
    const a=i?r:s,n=i?s:r;return a.weight===n.weight?a.index-n.index:a.weight-n.weight
  })
}
function wrapBoxes(e){
  const i=[];
  let s,
  r,
  a,
  n,
  o,
  l;
  for(s=0,r=(e||[]).length;s<r;++s)a=e[s],
  {
    position:n,
    options:{
      stack:o,
      stackWeight:l=1
    }
  }
  =a,
  i.push({
    index:s,box:a,pos:n,horizontal:a.isHorizontal(),weight:a.weight,stack:o&&n+o,stackWeight:l
  });
  return i
}
function buildStacks(e){
  const i={
    
  };
  for(const s of e){
    const{
      stack:r,
      pos:a,
      stackWeight:n
    }
    =s;
    if(!r||!STATIC_POSITIONS.includes(a))continue;
    const o=i[r]||(i[r]={
      count:0,placed:0,weight:0,size:0
    });
    o.count++,
    o.weight+=n
  }
  return i
}
function setLayoutDims(e,i){
  const s=buildStacks(e),
  {
    vBoxMaxWidth:r,
    hBoxMaxHeight:a
  }
  =i;
  let n,
  o,
  l;
  for(n=0,o=e.length;n<o;++n){
    l=e[n];
    const{
      fullSize:c
    }
    =l.box,
    p=s[l.stack],
    d=p&&l.stackWeight/p.weight;
    l.horizontal?(l.width=d?d*r:c&&i.availableWidth,l.height=a):(l.width=r,l.height=d?d*a:c&&i.availableHeight)
  }
  return s
}
function buildLayoutBoxes(e){
  const i=wrapBoxes(e),
  s=sortByWeight(i.filter(p=>p.box.fullSize),!0),
  r=sortByWeight(filterByPosition(i,"left"),!0),
  a=sortByWeight(filterByPosition(i,"right")),
  n=sortByWeight(filterByPosition(i,"top"),!0),
  o=sortByWeight(filterByPosition(i,"bottom")),
  l=filterDynamicPositionByAxis(i,"x"),
  c=filterDynamicPositionByAxis(i,"y");
  return{
    fullSize:s,
    leftAndTop:r.concat(n),
    rightAndBottom:a.concat(c).concat(o).concat(l),
    chartArea:filterByPosition(i,"chartArea"),
    vertical:r.concat(a).concat(c),
    horizontal:n.concat(o).concat(l)
  }
}
function getCombinedMax(e,i,s,r){
  return Math.max(e[s],i[s])+Math.max(e[r],i[r])
}
function updateMaxPadding(e,i){
  e.top=Math.max(e.top,i.top),
  e.left=Math.max(e.left,i.left),
  e.bottom=Math.max(e.bottom,i.bottom),
  e.right=Math.max(e.right,i.right)
}
function updateDims(e,i,s,r){
  const{
    pos:a,
    box:n
  }
  =s,
  o=e.maxPadding;
  if(!isObject(a)){
    s.size&&(e[a]-=s.size);
    const u=r[s.stack]||{
      size:0,
      count:1
    };
    u.size=Math.max(u.size,s.horizontal?n.height:n.width),
    s.size=u.size/u.count,
    e[a]+=s.size
  }
  n.getPadding&&updateMaxPadding(o,n.getPadding());
  const l=Math.max(0,i.outerWidth-getCombinedMax(o,e,"left","right")),
  c=Math.max(0,i.outerHeight-getCombinedMax(o,e,"top","bottom")),
  p=l!==e.w,
  d=c!==e.h;
  return e.w=l,
  e.h=c,
  s.horizontal?{
    same:p,
    other:d
  }
  :{
    same:d,
    other:p
  }
}
function handleMaxPadding(e){
  const i=e.maxPadding;
  function s(r){
    const a=Math.max(i[r]-e[r],0);
    return e[r]+=a,
    a
  }
  e.y+=s("top"),
  e.x+=s("left"),
  s("right"),
  s("bottom")
}
function getMargins(e,i){
  const s=i.maxPadding;
  function r(a){
    const n={
      left:0,
      top:0,
      right:0,
      bottom:0
    };
    return a.forEach(o=>{
      n[o]=Math.max(i[o],s[o])
    }),
    n
  }
  return r(e?["left","right"]:["top","bottom"])
}
function fitBoxes(e,i,s,r){
  const a=[];
  let n,
  o,
  l,
  c,
  p,
  d;
  for(n=0,o=e.length,p=0;n<o;++n){
    l=e[n],
    c=l.box,
    c.update(l.width||i.w,l.height||i.h,getMargins(l.horizontal,i));
    const{
      same:u,
      other:x
    }
    =updateDims(i,s,l,r);
    p|=u&&a.length,
    d=d||x,
    c.fullSize||a.push(l)
  }
  return p&&fitBoxes(a,i,s,r)||d
}
function setBoxDims(e,i,s,r,a){
  e.top=s,
  e.left=i,
  e.right=i+r,
  e.bottom=s+a,
  e.width=r,
  e.height=a
}
function placeBoxes(e,i,s,r){
  const a=s.padding;
  let{
    x:n,
    y:o
  }
  =i;
  for(const l of e){
    const c=l.box,
    p=r[l.stack]||{
      placed:0,
      weight:1
    },
    d=l.stackWeight/p.weight||1;
    if(l.horizontal){
      const u=i.w*d,
      x=p.size||c.height;
      defined(p.start)&&(o=p.start),
      c.fullSize?setBoxDims(c,a.left,o,s.outerWidth-a.right-a.left,x):setBoxDims(c,i.left+p.placed,o,u,x),
      p.start=o,
      p.placed+=u,
      o=c.bottom
    }
    else{
      const u=i.h*d,
      x=p.size||c.width;
      defined(p.start)&&(n=p.start),
      c.fullSize?setBoxDims(c,n,a.top,x,s.outerHeight-a.bottom-a.top):setBoxDims(c,n,i.top+p.placed,x,u),
      p.start=n,
      p.placed+=u,
      n=c.right
    }
  }
  i.x=n,
  i.y=o
}
var layouts={
  addBox(e,i){
    e.boxes||(e.boxes=[]),
    i.fullSize=i.fullSize||!1,
    i.position=i.position||"top",
    i.weight=i.weight||0,
    i._layers=i._layers||function(){
      return[{
        z:0,draw(s){
          i.draw(s)
        }
      }]
    },
    e.boxes.push(i)
  },
  removeBox(e,i){
    const s=e.boxes?e.boxes.indexOf(i):-1;
    s!==-1&&e.boxes.splice(s,1)
  },
  configure(e,i,s){
    i.fullSize=s.fullSize,
    i.position=s.position,
    i.weight=s.weight
  },
  update(e,i,s,r){
    if(!e)return;
    const a=toPadding(e.options.layout.padding),
    n=Math.max(i-a.width,0),
    o=Math.max(s-a.height,0),
    l=buildLayoutBoxes(e.boxes),
    c=l.vertical,
    p=l.horizontal;
    each(e.boxes,y=>{
      typeof y.beforeLayout=="function"&&y.beforeLayout()
    });
    const d=c.reduce((y,m)=>m.box.options&&m.box.options.display===!1?y:y+1,0)||1,
    u=Object.freeze({
      outerWidth:i,outerHeight:s,padding:a,availableWidth:n,availableHeight:o,vBoxMaxWidth:n/2/d,hBoxMaxHeight:o/2
    }),
    x=Object.assign({
      
    },a);
    updateMaxPadding(x,toPadding(r));
    const g=Object.assign({
      maxPadding:x,w:n,h:o,x:a.left,y:a.top
    },a),
    f=setLayoutDims(c.concat(p),u);
    fitBoxes(l.fullSize,g,u,f),
    fitBoxes(c,g,u,f),
    fitBoxes(p,g,u,f)&&fitBoxes(c,g,u,f),
    handleMaxPadding(g),
    placeBoxes(l.leftAndTop,g,u,f),
    g.x+=g.w,
    g.y+=g.h,
    placeBoxes(l.rightAndBottom,g,u,f),
    e.chartArea={
      left:g.left,
      top:g.top,
      right:g.left+g.w,
      bottom:g.top+g.h,
      height:g.h,
      width:g.w
    },
    each(l.chartArea,y=>{
      const m=y.box;Object.assign(m,e.chartArea),m.update(g.w,g.h,{
        left:0,top:0,right:0,bottom:0
      })
    })
  }
};
class BasePlatform{
  acquireContext(i,s){
    
  }
  releaseContext(i){
    return!1
  }
  addEventListener(i,s,r){
    
  }
  removeEventListener(i,s,r){
    
  }
  getDevicePixelRatio(){
    return 1
  }
  getMaximumSize(i,s,r,a){
    return s=Math.max(0,s||i.width),
    r=r||i.height,
    {
      width:s,
      height:Math.max(0,a?Math.floor(s/a):r)
    }
  }
  isAttached(i){
    return!0
  }
  updateConfig(i){
    
  }
}
class BasicPlatform extends BasePlatform{
  acquireContext(i){
    return i&&i.getContext&&i.getContext("2d")||null
  }
  updateConfig(i){
    i.options.animation=!1
  }
}
const EXPANDO_KEY="$chartjs",
EVENT_TYPES={
  touchstart:"mousedown",
  touchmove:"mousemove",
  touchend:"mouseup",
  pointerenter:"mouseenter",
  pointerdown:"mousedown",
  pointermove:"mousemove",
  pointerup:"mouseup",
  pointerleave:"mouseout",
  pointerout:"mouseout"
},
isNullOrEmpty=e=>e===null||e==="";
function initCanvas(e,i){
  const s=e.style,
  r=e.getAttribute("height"),
  a=e.getAttribute("width");
  if(e[EXPANDO_KEY]={
    initial:{
      height:r,width:a,style:{
        display:s.display,height:s.height,width:s.width
      }
    }
  },s.display=s.display||"block",s.boxSizing=s.boxSizing||"border-box",isNullOrEmpty(a)){
    const n=readUsedSize(e,"width");
    n!==void 0&&(e.width=n)
  }
  if(isNullOrEmpty(r))if(e.style.height==="")e.height=e.width/(i||2);
  else{
    const n=readUsedSize(e,"height");
    n!==void 0&&(e.height=n)
  }
  return e
}
const eventListenerOptions=!!supportsEventListenerOptions&&{
  passive:!0
};
function addListener(e,i,s){
  e&&e.addEventListener(i,s,eventListenerOptions)
}
function removeListener(e,i,s){
  e&&e.canvas&&e.canvas.removeEventListener(i,s,eventListenerOptions)
}
function fromNativeEvent(e,i){
  const s=EVENT_TYPES[e.type]||e.type,
  {
    x:r,
    y:a
  }
  =getRelativePosition(e,i);
  return{
    type:s,
    chart:i,
    native:e,
    x:r!==void 0?r:null,
    y:a!==void 0?a:null
  }
}
function nodeListContains(e,i){
  for(const s of e)if(s===i||s.contains(i))return!0
}
function createAttachObserver(e,i,s){
  const r=e.canvas,
  a=new MutationObserver(n=>{
    let o=!1;for(const l of n)o=o||nodeListContains(l.addedNodes,r),o=o&&!nodeListContains(l.removedNodes,r);o&&s()
  });
  return a.observe(document,{
    childList:!0,subtree:!0
  }),
  a
}
function createDetachObserver(e,i,s){
  const r=e.canvas,
  a=new MutationObserver(n=>{
    let o=!1;for(const l of n)o=o||nodeListContains(l.removedNodes,r),o=o&&!nodeListContains(l.addedNodes,r);o&&s()
  });
  return a.observe(document,{
    childList:!0,subtree:!0
  }),
  a
}
const drpListeningCharts=new Map;
let oldDevicePixelRatio=0;
function onWindowResize(){
  const e=window.devicePixelRatio;
  e!==oldDevicePixelRatio&&(oldDevicePixelRatio=e,drpListeningCharts.forEach((i,s)=>{
    s.currentDevicePixelRatio!==e&&i()
  }))
}
function listenDevicePixelRatioChanges(e,i){
  drpListeningCharts.size||window.addEventListener("resize",onWindowResize),
  drpListeningCharts.set(e,i)
}
function unlistenDevicePixelRatioChanges(e){
  drpListeningCharts.delete(e),
  drpListeningCharts.size||window.removeEventListener("resize",onWindowResize)
}
function createResizeObserver(e,i,s){
  const r=e.canvas,
  a=r&&_getParentNode(r);
  if(!a)return;
  const n=throttled((l,c)=>{
    const p=a.clientWidth;s(l,c),p<a.clientWidth&&s()
  },window),
  o=new ResizeObserver(l=>{
    const c=l[0],p=c.contentRect.width,d=c.contentRect.height;p===0&&d===0||n(p,d)
  });
  return o.observe(a),
  listenDevicePixelRatioChanges(e,n),
  o
}
function releaseObserver(e,i,s){
  s&&s.disconnect(),
  i==="resize"&&unlistenDevicePixelRatioChanges(e)
}
function createProxyAndListen(e,i,s){
  const r=e.canvas,
  a=throttled(n=>{
    e.ctx!==null&&s(fromNativeEvent(n,e))
  },e);
  return addListener(r,i,a),
  a
}
class DomPlatform extends BasePlatform{
  acquireContext(i,s){
    const r=i&&i.getContext&&i.getContext("2d");
    return r&&r.canvas===i?(initCanvas(i,s),r):null
  }
  releaseContext(i){
    const s=i.canvas;
    if(!s[EXPANDO_KEY])return!1;
    const r=s[EXPANDO_KEY].initial;
    ["height","width"].forEach(n=>{
      const o=r[n];isNullOrUndef(o)?s.removeAttribute(n):s.setAttribute(n,o)
    });
    const a=r.style||{
      
    };
    return Object.keys(a).forEach(n=>{
      s.style[n]=a[n]
    }),
    s.width=s.width,
    delete s[EXPANDO_KEY],
    !0
  }
  addEventListener(i,s,r){
    this.removeEventListener(i,s);
    const a=i.$proxies||(i.$proxies={
      
    }),
    n={
      attach:createAttachObserver,
      detach:createDetachObserver,
      resize:createResizeObserver
    }
    [s]||createProxyAndListen;
    a[s]=n(i,s,r)
  }
  removeEventListener(i,s){
    const r=i.$proxies||(i.$proxies={
      
    }),
    a=r[s];
    a&&(({
      attach:releaseObserver,detach:releaseObserver,resize:releaseObserver
    }
    [s]||removeListener)(i,s,a),r[s]=void 0)
  }
  getDevicePixelRatio(){
    return window.devicePixelRatio
  }
  getMaximumSize(i,s,r,a){
    return getMaximumSize(i,s,r,a)
  }
  isAttached(i){
    const s=i&&_getParentNode(i);
    return!(!s||!s.isConnected)
  }
}
function _detectPlatform(e){
  return!_isDomSupported()||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas?BasicPlatform:DomPlatform
}
class Element{
  static defaults={
    
  };
  static defaultRoutes=void 0;
  x;
  y;
  active=!1;
  options;
  $animations;
  tooltipPosition(i){
    const{
      x:s,
      y:r
    }
    =this.getProps(["x","y"],i);
    return{
      x:s,
      y:r
    }
  }
  hasValue(){
    return isNumber(this.x)&&isNumber(this.y)
  }
  getProps(i,s){
    const r=this.$animations;
    if(!s||!r)return this;
    const a={
      
    };
    return i.forEach(n=>{
      a[n]=r[n]&&r[n].active()?r[n]._to:this[n]
    }),
    a
  }
}
function autoSkip(e,i){
  const s=e.options.ticks,
  r=determineMaxTicks(e),
  a=Math.min(s.maxTicksLimit||r,r),
  n=s.major.enabled?getMajorIndices(i):[],
  o=n.length,
  l=n[0],
  c=n[o-1],
  p=[];
  if(o>a)return skipMajors(i,p,n,o/a),
  p;
  const d=calculateSpacing(n,i,a);
  if(o>0){
    let u,
    x;
    const g=o>1?Math.round((c-l)/(o-1)):null;
    for(skip(i,p,d,isNullOrUndef(g)?0:l-g,l),u=0,x=o-1;u<x;u++)skip(i,p,d,n[u],n[u+1]);
    return skip(i,p,d,c,isNullOrUndef(g)?i.length:c+g),
    p
  }
  return skip(i,p,d),
  p
}
function determineMaxTicks(e){
  const i=e.options.offset,
  s=e._tickSize(),
  r=e._length/s+(i?0:1),
  a=e._maxLength/s;
  return Math.floor(Math.min(r,a))
}
function calculateSpacing(e,i,s){
  const r=getEvenSpacing(e),
  a=i.length/s;
  if(!r)return Math.max(a,1);
  const n=_factorize(r);
  for(let o=0,l=n.length-1;o<l;o++){
    const c=n[o];
    if(c>a)return c
  }
  return Math.max(a,1)
}
function getMajorIndices(e){
  const i=[];
  let s,
  r;
  for(s=0,r=e.length;s<r;s++)e[s].major&&i.push(s);
  return i
}
function skipMajors(e,i,s,r){
  let a,
  n=0,
  o=s[0];
  for(r=Math.ceil(r),a=0;a<e.length;a++)a===o&&(i.push(e[a]),n++,o=s[n*r])
}
function skip(e,i,s,r,a){
  const n=valueOrDefault(r,0),
  o=Math.min(valueOrDefault(a,e.length),e.length);
  let l,
  c,
  p,
  d=0;
  for(s=Math.ceil(s),a&&(l=a-r,s=l/Math.floor(l/s)),p=n;p<0;)d++,
  p=Math.round(n+d*s);
  for(c=Math.max(n,0);c<o;c++)c===p&&(i.push(e[c]),d++,p=Math.round(n+d*s))
}
function getEvenSpacing(e){
  const i=e.length;
  let s,
  r;
  if(i<2)return!1;
  for(r=e[0],s=1;s<i;++s)if(e[s]-e[s-1]!==r)return!1;
  return r
}
const reverseAlign=e=>e==="left"?"right":e==="right"?"left":e,
offsetFromEdge=(e,i,s)=>i==="top"||i==="left"?e[i]+s:e[i]-s,
getTicksLimit=(e,i)=>Math.min(i||e,e);
function sample(e,i){
  const s=[],
  r=e.length/i,
  a=e.length;
  let n=0;
  for(;n<a;n+=r)s.push(e[Math.floor(n)]);
  return s
}
function getPixelForGridLine(e,i,s){
  const r=e.ticks.length,
  a=Math.min(i,r-1),
  n=e._startPixel,
  o=e._endPixel,
  l=1e-6;
  let c,
  p=e.getPixelForTick(a);
  if(!(s&&(c=r===1?Math.max(p-n,o-p):i===0?(e.getPixelForTick(1)-p)/2:(p-e.getPixelForTick(a-1))/2,p+=a<i?c:-c,p<n-l||p>o+l)))return p
}
function garbageCollect(e,i){
  each(e,s=>{
    const r=s.gc,a=r.length/2;let n;if(a>i){
      for(n=0;n<a;++n)delete s.data[r[n]];r.splice(0,a)
    }
  })
}
function getTickMarkLength(e){
  return e.drawTicks?e.tickLength:0
}
function getTitleHeight(e,i){
  if(!e.display)return 0;
  const s=toFont(e.font,i),
  r=toPadding(e.padding);
  return(isArray(e.text)?e.text.length:1)*s.lineHeight+r.height
}
function createScaleContext(e,i){
  return createContext(e,{
    scale:i,type:"scale"
  })
}
function createTickContext(e,i,s){
  return createContext(e,{
    tick:s,index:i,type:"tick"
  })
}
function titleAlign(e,i,s){
  let r=_toLeftRightCenter(e);
  return(s&&i!=="right"||!s&&i==="right")&&(r=reverseAlign(r)),
  r
}
function titleArgs(e,i,s,r){
  const{
    top:a,
    left:n,
    bottom:o,
    right:l,
    chart:c
  }
  =e,
  {
    chartArea:p,
    scales:d
  }
  =c;
  let u,
  x,
  g,
  f=0;
  const y=o-a,
  m=l-n;
  if(e.isHorizontal()){
    if(x=_alignStartEnd(r,n,l),isObject(s)){
      const b=Object.keys(s)[0],
      E=s[b];
      g=d[b].getPixelForValue(E)+y-i
    }
    else g=s==="center"?(p.bottom+p.top)/2+y-i:offsetFromEdge(e,s,i);
    u=l-n
  }
  else{
    if(isObject(s)){
      const b=Object.keys(s)[0],
      E=s[b];
      x=d[b].getPixelForValue(E)-m+i
    }
    else x=s==="center"?(p.left+p.right)/2-m+i:offsetFromEdge(e,s,i);
    g=_alignStartEnd(r,o,a),
    f=s==="left"?-HALF_PI:HALF_PI
  }
  return{
    titleX:x,
    titleY:g,
    maxWidth:u,
    rotation:f
  }
}
class Scale extends Element{
  constructor(i){
    super(),
    this.id=i.id,
    this.type=i.type,
    this.options=void 0,
    this.ctx=i.ctx,
    this.chart=i.chart,
    this.top=void 0,
    this.bottom=void 0,
    this.left=void 0,
    this.right=void 0,
    this.width=void 0,
    this.height=void 0,
    this._margins={
      left:0,
      right:0,
      top:0,
      bottom:0
    },
    this.maxWidth=void 0,
    this.maxHeight=void 0,
    this.paddingTop=void 0,
    this.paddingBottom=void 0,
    this.paddingLeft=void 0,
    this.paddingRight=void 0,
    this.axis=void 0,
    this.labelRotation=void 0,
    this.min=void 0,
    this.max=void 0,
    this._range=void 0,
    this.ticks=[],
    this._gridLineItems=null,
    this._labelItems=null,
    this._labelSizes=null,
    this._length=0,
    this._maxLength=0,
    this._longestTextCache={
      
    },
    this._startPixel=void 0,
    this._endPixel=void 0,
    this._reversePixels=!1,
    this._userMax=void 0,
    this._userMin=void 0,
    this._suggestedMax=void 0,
    this._suggestedMin=void 0,
    this._ticksLength=0,
    this._borderValue=0,
    this._cache={
      
    },
    this._dataLimitsCached=!1,
    this.$context=void 0
  }
  init(i){
    this.options=i.setContext(this.getContext()),
    this.axis=i.axis,
    this._userMin=this.parse(i.min),
    this._userMax=this.parse(i.max),
    this._suggestedMin=this.parse(i.suggestedMin),
    this._suggestedMax=this.parse(i.suggestedMax)
  }
  parse(i,s){
    return i
  }
  getUserBounds(){
    let{
      _userMin:i,
      _userMax:s,
      _suggestedMin:r,
      _suggestedMax:a
    }
    =this;
    return i=finiteOrDefault(i,Number.POSITIVE_INFINITY),
    s=finiteOrDefault(s,Number.NEGATIVE_INFINITY),
    r=finiteOrDefault(r,Number.POSITIVE_INFINITY),
    a=finiteOrDefault(a,Number.NEGATIVE_INFINITY),
    {
      min:finiteOrDefault(i,r),
      max:finiteOrDefault(s,a),
      minDefined:isNumberFinite(i),
      maxDefined:isNumberFinite(s)
    }
  }
  getMinMax(i){
    let s,
    {
      min:r,
      max:a,
      minDefined:n,
      maxDefined:o
    }
    =this.getUserBounds();
    if(n&&o)return{
      min:r,
      max:a
    };
    const l=this.getMatchingVisibleMetas();
    for(let c=0,p=l.length;c<p;++c)s=l[c].controller.getMinMax(this,i),
    n||(r=Math.min(r,s.min)),
    o||(a=Math.max(a,s.max));
    return r=o&&r>a?a:r,
    a=n&&r>a?r:a,
    {
      min:finiteOrDefault(r,finiteOrDefault(a,r)),
      max:finiteOrDefault(a,finiteOrDefault(r,a))
    }
  }
  getPadding(){
    return{
      left:this.paddingLeft||0,
      top:this.paddingTop||0,
      right:this.paddingRight||0,
      bottom:this.paddingBottom||0
    }
  }
  getTicks(){
    return this.ticks
  }
  getLabels(){
    const i=this.chart.data;
    return this.options.labels||(this.isHorizontal()?i.xLabels:i.yLabels)||i.labels||[]
  }
  getLabelItems(i=this.chart.chartArea){
    return this._labelItems||(this._labelItems=this._computeLabelItems(i))
  }
  beforeLayout(){
    this._cache={
      
    },
    this._dataLimitsCached=!1
  }
  beforeUpdate(){
    callback(this.options.beforeUpdate,[this])
  }
  update(i,s,r){
    const{
      beginAtZero:a,
      grace:n,
      ticks:o
    }
    =this.options,
    l=o.sampleSize;
    this.beforeUpdate(),
    this.maxWidth=i,
    this.maxHeight=s,
    this._margins=r=Object.assign({
      left:0,right:0,top:0,bottom:0
    },r),
    this.ticks=null,
    this._labelSizes=null,
    this._gridLineItems=null,
    this._labelItems=null,
    this.beforeSetDimensions(),
    this.setDimensions(),
    this.afterSetDimensions(),
    this._maxLength=this.isHorizontal()?this.width+r.left+r.right:this.height+r.top+r.bottom,
    this._dataLimitsCached||(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=_addGrace(this,n,a),this._dataLimitsCached=!0),
    this.beforeBuildTicks(),
    this.ticks=this.buildTicks()||[],
    this.afterBuildTicks();
    const c=l<this.ticks.length;
    this._convertTicksToLabels(c?sample(this.ticks,l):this.ticks),
    this.configure(),
    this.beforeCalculateLabelRotation(),
    this.calculateLabelRotation(),
    this.afterCalculateLabelRotation(),
    o.display&&(o.autoSkip||o.source==="auto")&&(this.ticks=autoSkip(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),
    c&&this._convertTicksToLabels(this.ticks),
    this.beforeFit(),
    this.fit(),
    this.afterFit(),
    this.afterUpdate()
  }
  configure(){
    let i,
    s,
    r=this.options.reverse;
    this.isHorizontal()?(i=this.left,s=this.right):(i=this.top,s=this.bottom,r=!r),
    this._startPixel=i,
    this._endPixel=s,
    this._reversePixels=r,
    this._length=s-i,
    this._alignToPixels=this.options.alignToPixels
  }
  afterUpdate(){
    callback(this.options.afterUpdate,[this])
  }
  beforeSetDimensions(){
    callback(this.options.beforeSetDimensions,[this])
  }
  setDimensions(){
    this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),
    this.paddingLeft=0,
    this.paddingTop=0,
    this.paddingRight=0,
    this.paddingBottom=0
  }
  afterSetDimensions(){
    callback(this.options.afterSetDimensions,[this])
  }
  _callHooks(i){
    this.chart.notifyPlugins(i,this.getContext()),
    callback(this.options[i],[this])
  }
  beforeDataLimits(){
    this._callHooks("beforeDataLimits")
  }
  determineDataLimits(){
    
  }
  afterDataLimits(){
    this._callHooks("afterDataLimits")
  }
  beforeBuildTicks(){
    this._callHooks("beforeBuildTicks")
  }
  buildTicks(){
    return[]
  }
  afterBuildTicks(){
    this._callHooks("afterBuildTicks")
  }
  beforeTickToLabelConversion(){
    callback(this.options.beforeTickToLabelConversion,[this])
  }
  generateTickLabels(i){
    const s=this.options.ticks;
    let r,
    a,
    n;
    for(r=0,a=i.length;r<a;r++)n=i[r],
    n.label=callback(s.callback,[n.value,r,i],this)
  }
  afterTickToLabelConversion(){
    callback(this.options.afterTickToLabelConversion,[this])
  }
  beforeCalculateLabelRotation(){
    callback(this.options.beforeCalculateLabelRotation,[this])
  }
  calculateLabelRotation(){
    const i=this.options,
    s=i.ticks,
    r=getTicksLimit(this.ticks.length,i.ticks.maxTicksLimit),
    a=s.minRotation||0,
    n=s.maxRotation;
    let o,
    l,
    c,
    p=a;
    if(!this._isVisible()||!s.display||a>=n||r<=1||!this.isHorizontal())return void(this.labelRotation=a);
    const d=this._getLabelSizes(),
    u=d.widest.width,
    x=d.highest.height,
    g=_limitValue(this.chart.width-u,0,this.maxWidth);
    o=i.offset?this.maxWidth/r:g/(r-1),
    u+6>o&&(o=g/(r-(i.offset?.5:1)),l=this.maxHeight-getTickMarkLength(i.grid)-s.padding-getTitleHeight(i.title,this.chart.options.font),c=Math.sqrt(u*u+x*x),p=toDegrees(Math.min(Math.asin(_limitValue((d.highest.height+6)/o,-1,1)),Math.asin(_limitValue(l/c,-1,1))-Math.asin(_limitValue(x/c,-1,1)))),p=Math.max(a,Math.min(n,p))),
    this.labelRotation=p
  }
  afterCalculateLabelRotation(){
    callback(this.options.afterCalculateLabelRotation,[this])
  }
  afterAutoSkip(){
    
  }
  beforeFit(){
    callback(this.options.beforeFit,[this])
  }
  fit(){
    const i={
      width:0,
      height:0
    },
    {
      chart:s,
      options:{
        ticks:r,
        title:a,
        grid:n
      }
    }
    =this,
    o=this._isVisible(),
    l=this.isHorizontal();
    if(o){
      const c=getTitleHeight(a,s.options.font);
      if(l?(i.width=this.maxWidth,i.height=getTickMarkLength(n)+c):(i.height=this.maxHeight,i.width=getTickMarkLength(n)+c),r.display&&this.ticks.length){
        const{
          first:p,
          last:d,
          widest:u,
          highest:x
        }
        =this._getLabelSizes(),
        g=2*r.padding,
        f=toRadians(this.labelRotation),
        y=Math.cos(f),
        m=Math.sin(f);
        if(l){
          const b=r.mirror?0:m*u.width+y*x.height;
          i.height=Math.min(this.maxHeight,i.height+b+g)
        }
        else{
          const b=r.mirror?0:y*u.width+m*x.height;
          i.width=Math.min(this.maxWidth,i.width+b+g)
        }
        this._calculatePadding(p,d,m,y)
      }
    }
    this._handleMargins(),
    l?(this.width=this._length=s.width-this._margins.left-this._margins.right,this.height=i.height):(this.width=i.width,this.height=this._length=s.height-this._margins.top-this._margins.bottom)
  }
  _calculatePadding(i,s,r,a){
    const{
      ticks:{
        align:n,
        padding:o
      },
      position:l
    }
    =this.options,
    c=this.labelRotation!==0,
    p=l!=="top"&&this.axis==="x";
    if(this.isHorizontal()){
      const d=this.getPixelForTick(0)-this.left,
      u=this.right-this.getPixelForTick(this.ticks.length-1);
      let x=0,
      g=0;
      c?p?(x=a*i.width,g=r*s.height):(x=r*i.height,g=a*s.width):n==="start"?g=s.width:n==="end"?x=i.width:n!=="inner"&&(x=i.width/2,g=s.width/2),
      this.paddingLeft=Math.max((x-d+o)*this.width/(this.width-d),0),
      this.paddingRight=Math.max((g-u+o)*this.width/(this.width-u),0)
    }
    else{
      let d=s.height/2,
      u=i.height/2;
      n==="start"?(d=0,u=i.height):n==="end"&&(d=s.height,u=0),
      this.paddingTop=d+o,
      this.paddingBottom=u+o
    }
  }
  _handleMargins(){
    this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))
  }
  afterFit(){
    callback(this.options.afterFit,[this])
  }
  isHorizontal(){
    const{
      axis:i,
      position:s
    }
    =this.options;
    return s==="top"||s==="bottom"||i==="x"
  }
  isFullSize(){
    return this.options.fullSize
  }
  _convertTicksToLabels(i){
    let s,
    r;
    for(this.beforeTickToLabelConversion(),this.generateTickLabels(i),s=0,r=i.length;s<r;s++)isNullOrUndef(i[s].label)&&(i.splice(s,1),r--,s--);
    this.afterTickToLabelConversion()
  }
  _getLabelSizes(){
    let i=this._labelSizes;
    if(!i){
      const s=this.options.ticks.sampleSize;
      let r=this.ticks;
      s<r.length&&(r=sample(r,s)),
      this._labelSizes=i=this._computeLabelSizes(r,r.length,this.options.ticks.maxTicksLimit)
    }
    return i
  }
  _computeLabelSizes(i,s,r){
    const{
      ctx:a,
      _longestTextCache:n
    }
    =this,
    o=[],
    l=[],
    c=Math.floor(s/getTicksLimit(s,r));
    let p,
    d,
    u,
    x,
    g,
    f,
    y,
    m,
    b,
    E,
    _,
    k=0,
    P=0;
    for(p=0;p<s;p+=c){
      if(x=i[p].label,g=this._resolveTickFontOptions(p),a.font=f=g.string,y=n[f]=n[f]||{
        data:{
          
        },gc:[]
      },m=g.lineHeight,b=E=0,isNullOrUndef(x)||isArray(x)){
        if(isArray(x))for(d=0,u=x.length;d<u;++d)_=x[d],
        isNullOrUndef(_)||isArray(_)||(b=_measureText(a,y.data,y.gc,b,_),E+=m)
      }
      else b=_measureText(a,y.data,y.gc,b,x),
      E=m;
      o.push(b),
      l.push(E),
      k=Math.max(b,k),
      P=Math.max(E,P)
    }
    garbageCollect(n,s);
    const M=o.indexOf(k),
    j=l.indexOf(P),
    C=D=>({
      width:o[D]||0,height:l[D]||0
    });
    return{
      first:C(0),
      last:C(s-1),
      widest:C(M),
      highest:C(j),
      widths:o,
      heights:l
    }
  }
  getLabelForValue(i){
    return i
  }
  getPixelForValue(i,s){
    return NaN
  }
  getValueForPixel(i){
    
  }
  getPixelForTick(i){
    const s=this.ticks;
    return i<0||i>s.length-1?null:this.getPixelForValue(s[i].value)
  }
  getPixelForDecimal(i){
    this._reversePixels&&(i=1-i);
    const s=this._startPixel+i*this._length;
    return _int16Range(this._alignToPixels?_alignPixel(this.chart,s,0):s)
  }
  getDecimalForPixel(i){
    const s=(i-this._startPixel)/this._length;
    return this._reversePixels?1-s:s
  }
  getBasePixel(){
    return this.getPixelForValue(this.getBaseValue())
  }
  getBaseValue(){
    const{
      min:i,
      max:s
    }
    =this;
    return i<0&&s<0?s:i>0&&s>0?i:0
  }
  getContext(i){
    const s=this.ticks||[];
    if(i>=0&&i<s.length){
      const r=s[i];
      return r.$context||(r.$context=createTickContext(this.getContext(),i,r))
    }
    return this.$context||(this.$context=createScaleContext(this.chart.getContext(),this))
  }
  _tickSize(){
    const i=this.options.ticks,
    s=toRadians(this.labelRotation),
    r=Math.abs(Math.cos(s)),
    a=Math.abs(Math.sin(s)),
    n=this._getLabelSizes(),
    o=i.autoSkipPadding||0,
    l=n?n.widest.width+o:0,
    c=n?n.highest.height+o:0;
    return this.isHorizontal()?c*r>l*a?l/r:c/a:c*a<l*r?c/r:l/a
  }
  _isVisible(){
    const i=this.options.display;
    return i!=="auto"?!!i:this.getMatchingVisibleMetas().length>0
  }
  _computeGridLineItems(i){
    const s=this.axis,
    r=this.chart,
    a=this.options,
    {
      grid:n,
      position:o,
      border:l
    }
    =a,
    c=n.offset,
    p=this.isHorizontal(),
    d=this.ticks.length+(c?1:0),
    u=getTickMarkLength(n),
    x=[],
    g=l.setContext(this.getContext()),
    f=g.display?g.width:0,
    y=f/2,
    m=function(L){
      return _alignPixel(r,L,f)
    };
    let b,
    E,
    _,
    k,
    P,
    M,
    j,
    C,
    D,
    R,
    S,
    V;
    if(o==="top")b=m(this.bottom),
    M=this.bottom-u,
    C=b-y,
    R=m(i.top)+y,
    V=i.bottom;
    else if(o==="bottom")b=m(this.top),
    R=i.top,
    V=m(i.bottom)-y,
    M=b+y,
    C=this.top+u;
    else if(o==="left")b=m(this.right),
    P=this.right-u,
    j=b-y,
    D=m(i.left)+y,
    S=i.right;
    else if(o==="right")b=m(this.left),
    D=i.left,
    S=m(i.right)-y,
    P=b+y,
    j=this.left+u;
    else if(s==="x"){
      if(o==="center")b=m((i.top+i.bottom)/2+.5);
      else if(isObject(o)){
        const L=Object.keys(o)[0],
        F=o[L];
        b=m(this.chart.scales[L].getPixelForValue(F))
      }
      R=i.top,
      V=i.bottom,
      M=b+y,
      C=M+u
    }
    else if(s==="y"){
      if(o==="center")b=m((i.left+i.right)/2);
      else if(isObject(o)){
        const L=Object.keys(o)[0],
        F=o[L];
        b=m(this.chart.scales[L].getPixelForValue(F))
      }
      P=b-y,
      j=P-u,
      D=i.left,
      S=i.right
    }
    const N=valueOrDefault(a.ticks.maxTicksLimit,d),
    I=Math.max(1,Math.ceil(d/N));
    for(E=0;E<d;E+=I){
      const L=this.getContext(E),
      F=n.setContext(L),
      at=l.setContext(L),
      A=F.lineWidth,
      T=F.color,
      O=at.dash||[],
      J=at.dashOffset,
      Y=F.tickWidth,
      B=F.tickColor,
      U=F.tickBorderDash||[],
      q=F.tickBorderDashOffset;
      _=getPixelForGridLine(this,E,c),
      _!==void 0&&(k=_alignPixel(r,_,A),p?P=j=D=S=k:M=C=R=V=k,x.push({
        tx1:P,ty1:M,tx2:j,ty2:C,x1:D,y1:R,x2:S,y2:V,width:A,color:T,borderDash:O,borderDashOffset:J,tickWidth:Y,tickColor:B,tickBorderDash:U,tickBorderDashOffset:q
      }))
    }
    return this._ticksLength=d,
    this._borderValue=b,
    x
  }
  _computeLabelItems(i){
    const s=this.axis,
    r=this.options,
    {
      position:a,
      ticks:n
    }
    =r,
    o=this.isHorizontal(),
    l=this.ticks,
    {
      align:c,
      crossAlign:p,
      padding:d,
      mirror:u
    }
    =n,
    x=getTickMarkLength(r.grid),
    g=x+d,
    f=u?-d:g,
    y=-toRadians(this.labelRotation),
    m=[];
    let b,
    E,
    _,
    k,
    P,
    M,
    j,
    C,
    D,
    R,
    S,
    V,
    N="middle";
    if(a==="top")M=this.bottom-f,
    j=this._getXAxisLabelAlignment();
    else if(a==="bottom")M=this.top+f,
    j=this._getXAxisLabelAlignment();
    else if(a==="left"){
      const L=this._getYAxisLabelAlignment(x);
      j=L.textAlign,
      P=L.x
    }
    else if(a==="right"){
      const L=this._getYAxisLabelAlignment(x);
      j=L.textAlign,
      P=L.x
    }
    else if(s==="x"){
      if(a==="center")M=(i.top+i.bottom)/2+g;
      else if(isObject(a)){
        const L=Object.keys(a)[0],
        F=a[L];
        M=this.chart.scales[L].getPixelForValue(F)+g
      }
      j=this._getXAxisLabelAlignment()
    }
    else if(s==="y"){
      if(a==="center")P=(i.left+i.right)/2-g;
      else if(isObject(a)){
        const L=Object.keys(a)[0],
        F=a[L];
        P=this.chart.scales[L].getPixelForValue(F)
      }
      j=this._getYAxisLabelAlignment(x).textAlign
    }
    s==="y"&&(c==="start"?N="top":c==="end"&&(N="bottom"));
    const I=this._getLabelSizes();
    for(b=0,E=l.length;b<E;++b){
      _=l[b],
      k=_.label;
      const L=n.setContext(this.getContext(b));
      C=this.getPixelForTick(b)+n.labelOffset,
      D=this._resolveTickFontOptions(b),
      R=D.lineHeight,
      S=isArray(k)?k.length:1;
      const F=S/2,
      at=L.color,
      A=L.textStrokeColor,
      T=L.textStrokeWidth;
      let O,
      J=j;
      if(o?(P=C,j==="inner"&&(J=b===E-1?this.options.reverse?"left":"right":b===0?this.options.reverse?"right":"left":"center"),V=a==="top"?p==="near"||y!==0?-S*R+R/2:p==="center"?-I.highest.height/2-F*R+R:-I.highest.height+R/2:p==="near"||y!==0?R/2:p==="center"?I.highest.height/2-F*R:I.highest.height-S*R,u&&(V*=-1),y===0||L.showLabelBackdrop||(P+=R/2*Math.sin(y))):(M=C,V=(1-S)*R/2),L.showLabelBackdrop){
        const Y=toPadding(L.backdropPadding),
        B=I.heights[b],
        U=I.widths[b];
        let q=V-Y.top,
        it=0-Y.left;
        switch(N){
          case"middle":q-=B/2;
          break;
          case"bottom":q-=B
        }
        switch(j){
          case"center":it-=U/2;
          break;
          case"right":it-=U;
          break;
          case"inner":b===E-1?it-=U:b>0&&(it-=U/2)
        }
        O={
          left:it,
          top:q,
          width:U+Y.width,
          height:B+Y.height,
          color:L.backdropColor
        }
      }
      m.push({
        label:k,font:D,textOffset:V,options:{
          rotation:y,color:at,strokeColor:A,strokeWidth:T,textAlign:J,textBaseline:N,translation:[P,M],backdrop:O
        }
      })
    }
    return m
  }
  _getXAxisLabelAlignment(){
    const{
      position:i,
      ticks:s
    }
    =this.options;
    if(-toRadians(this.labelRotation))return i==="top"?"left":"right";
    let r="center";
    return s.align==="start"?r="left":s.align==="end"?r="right":s.align==="inner"&&(r="inner"),
    r
  }
  _getYAxisLabelAlignment(i){
    const{
      position:s,
      ticks:{
        crossAlign:r,
        mirror:a,
        padding:n
      }
    }
    =this.options,
    o=i+n,
    l=this._getLabelSizes().widest.width;
    let c,
    p;
    return s==="left"?a?(p=this.right+n,r==="near"?c="left":r==="center"?(c="center",p+=l/2):(c="right",p+=l)):(p=this.right-o,r==="near"?c="right":r==="center"?(c="center",p-=l/2):(c="left",p=this.left)):s==="right"?a?(p=this.left+n,r==="near"?c="right":r==="center"?(c="center",p-=l/2):(c="left",p-=l)):(p=this.left+o,r==="near"?c="left":r==="center"?(c="center",p+=l/2):(c="right",p=this.right)):c="right",
    {
      textAlign:c,
      x:p
    }
  }
  _computeLabelArea(){
    if(this.options.ticks.mirror)return;
    const i=this.chart,
    s=this.options.position;
    return s==="left"||s==="right"?{
      top:0,
      left:this.left,
      bottom:i.height,
      right:this.right
    }
    :s==="top"||s==="bottom"?{
      top:this.top,
      left:0,
      bottom:this.bottom,
      right:i.width
    }
    :void 0
  }
  drawBackground(){
    const{
      ctx:i,
      options:{
        backgroundColor:s
      },
      left:r,
      top:a,
      width:n,
      height:o
    }
    =this;
    s&&(i.save(),i.fillStyle=s,i.fillRect(r,a,n,o),i.restore())
  }
  getLineWidthForValue(i){
    const s=this.options.grid;
    if(!this._isVisible()||!s.display)return 0;
    const r=this.ticks.findIndex(a=>a.value===i);
    return r>=0?s.setContext(this.getContext(r)).lineWidth:0
  }
  drawGrid(i){
    const s=this.options.grid,
    r=this.ctx,
    a=this._gridLineItems||(this._gridLineItems=this._computeGridLineItems(i));
    let n,
    o;
    const l=(c,p,d)=>{
      d.width&&d.color&&(r.save(),r.lineWidth=d.width,r.strokeStyle=d.color,r.setLineDash(d.borderDash||[]),r.lineDashOffset=d.borderDashOffset,r.beginPath(),r.moveTo(c.x,c.y),r.lineTo(p.x,p.y),r.stroke(),r.restore())
    };
    if(s.display)for(n=0,o=a.length;n<o;++n){
      const c=a[n];
      s.drawOnChartArea&&l({
        x:c.x1,y:c.y1
      },{
        x:c.x2,y:c.y2
      },c),
      s.drawTicks&&l({
        x:c.tx1,y:c.ty1
      },{
        x:c.tx2,y:c.ty2
      },{
        color:c.tickColor,width:c.tickWidth,borderDash:c.tickBorderDash,borderDashOffset:c.tickBorderDashOffset
      })
    }
  }
  drawBorder(){
    const{
      chart:i,
      ctx:s,
      options:{
        border:r,
        grid:a
      }
    }
    =this,
    n=r.setContext(this.getContext()),
    o=r.display?n.width:0;
    if(!o)return;
    const l=a.setContext(this.getContext(0)).lineWidth,
    c=this._borderValue;
    let p,
    d,
    u,
    x;
    this.isHorizontal()?(p=_alignPixel(i,this.left,o)-o/2,d=_alignPixel(i,this.right,l)+l/2,u=x=c):(u=_alignPixel(i,this.top,o)-o/2,x=_alignPixel(i,this.bottom,l)+l/2,p=d=c),
    s.save(),
    s.lineWidth=n.width,
    s.strokeStyle=n.color,
    s.beginPath(),
    s.moveTo(p,u),
    s.lineTo(d,x),
    s.stroke(),
    s.restore()
  }
  drawLabels(i){
    if(!this.options.ticks.display)return;
    const s=this.ctx,
    r=this._computeLabelArea();
    r&&clipArea(s,r);
    const a=this.getLabelItems(i);
    for(const n of a){
      const o=n.options,
      l=n.font;
      renderText(s,n.label,0,n.textOffset,l,o)
    }
    r&&unclipArea(s)
  }
  drawTitle(){
    const{
      ctx:i,
      options:{
        position:s,
        title:r,
        reverse:a
      }
    }
    =this;
    if(!r.display)return;
    const n=toFont(r.font),
    o=toPadding(r.padding),
    l=r.align;
    let c=n.lineHeight/2;
    s==="bottom"||s==="center"||isObject(s)?(c+=o.bottom,isArray(r.text)&&(c+=n.lineHeight*(r.text.length-1))):c+=o.top;
    const{
      titleX:p,
      titleY:d,
      maxWidth:u,
      rotation:x
    }
    =titleArgs(this,c,s,l);
    renderText(i,r.text,0,0,n,{
      color:r.color,maxWidth:u,rotation:x,textAlign:titleAlign(l,s,a),textBaseline:"middle",translation:[p,d]
    })
  }
  draw(i){
    this._isVisible()&&(this.drawBackground(),this.drawGrid(i),this.drawBorder(),this.drawTitle(),this.drawLabels(i))
  }
  _layers(){
    const i=this.options,
    s=i.ticks&&i.ticks.z||0,
    r=valueOrDefault(i.grid&&i.grid.z,-1),
    a=valueOrDefault(i.border&&i.border.z,0);
    return this._isVisible()&&this.draw===Scale.prototype.draw?[{
      z:r,draw:n=>{
        this.drawBackground(),this.drawGrid(n),this.drawTitle()
      }
    },{
      z:a,draw:()=>{
        this.drawBorder()
      }
    },{
      z:s,draw:n=>{
        this.drawLabels(n)
      }
    }]:[{
      z:s,draw:n=>{
        this.draw(n)
      }
    }]
  }
  getMatchingVisibleMetas(i){
    const s=this.chart.getSortedVisibleDatasetMetas(),
    r=this.axis+"AxisID",
    a=[];
    let n,
    o;
    for(n=0,o=s.length;n<o;++n){
      const l=s[n];
      l[r]!==this.id||i&&l.type!==i||a.push(l)
    }
    return a
  }
  _resolveTickFontOptions(i){
    return toFont(this.options.ticks.setContext(this.getContext(i)).font)
  }
  _maxDigits(){
    const i=this._resolveTickFontOptions(0).lineHeight;
    return(this.isHorizontal()?this.width:this.height)/i
  }
}
class TypedRegistry{
  constructor(i,s,r){
    this.type=i,
    this.scope=s,
    this.override=r,
    this.items=Object.create(null)
  }
  isForType(i){
    return Object.prototype.isPrototypeOf.call(this.type.prototype,i.prototype)
  }
  register(i){
    const s=Object.getPrototypeOf(i);
    let r;
    isIChartComponent(s)&&(r=this.register(s));
    const a=this.items,
    n=i.id,
    o=this.scope+"."+n;
    if(!n)throw new Error("class does not have id: "+i);
    return n in a||(a[n]=i,registerDefaults(i,o,r),this.override&&defaults.override(i.id,i.overrides)),
    o
  }
  get(i){
    return this.items[i]
  }
  unregister(i){
    const s=this.items,
    r=i.id,
    a=this.scope;
    r in s&&delete s[r],
    a&&r in defaults[a]&&(delete defaults[a][r],this.override&&delete overrides[r])
  }
}
function registerDefaults(e,i,s){
  const r=merge(Object.create(null),[s?defaults.get(s):{
    
  },defaults.get(i),e.defaults]);
  defaults.set(i,r),
  e.defaultRoutes&&routeDefaults(i,e.defaultRoutes),
  e.descriptors&&defaults.describe(i,e.descriptors)
}
function routeDefaults(e,i){
  Object.keys(i).forEach(s=>{
    const r=s.split("."),a=r.pop(),n=[e].concat(r).join("."),o=i[s].split("."),l=o.pop(),c=o.join(".");defaults.route(n,a,c,l)
  })
}
function isIChartComponent(e){
  return"id"in e&&"defaults"in e
}
class Registry{
  constructor(){
    this.controllers=new TypedRegistry(DatasetController,"datasets",!0),
    this.elements=new TypedRegistry(Element,"elements"),
    this.plugins=new TypedRegistry(Object,"plugins"),
    this.scales=new TypedRegistry(Scale,"scales"),
    this._typedRegistries=[this.controllers,this.scales,this.elements]
  }
  add(...i){
    this._each("register",i)
  }
  remove(...i){
    this._each("unregister",i)
  }
  addControllers(...i){
    this._each("register",i,this.controllers)
  }
  addElements(...i){
    this._each("register",i,this.elements)
  }
  addPlugins(...i){
    this._each("register",i,this.plugins)
  }
  addScales(...i){
    this._each("register",i,this.scales)
  }
  getController(i){
    return this._get(i,this.controllers,"controller")
  }
  getElement(i){
    return this._get(i,this.elements,"element")
  }
  getPlugin(i){
    return this._get(i,this.plugins,"plugin")
  }
  getScale(i){
    return this._get(i,this.scales,"scale")
  }
  removeControllers(...i){
    this._each("unregister",i,this.controllers)
  }
  removeElements(...i){
    this._each("unregister",i,this.elements)
  }
  removePlugins(...i){
    this._each("unregister",i,this.plugins)
  }
  removeScales(...i){
    this._each("unregister",i,this.scales)
  }
  _each(i,s,r){
    [...s].forEach(a=>{
      const n=r||this._getRegistryForType(a);r||n.isForType(a)||n===this.plugins&&a.id?this._exec(i,n,a):each(a,o=>{
        const l=r||this._getRegistryForType(o);this._exec(i,l,o)
      })
    })
  }
  _exec(i,s,r){
    const a=_capitalize(i);
    callback(r["before"+a],[],r),
    s[i](r),
    callback(r["after"+a],[],r)
  }
  _getRegistryForType(i){
    for(let s=0;s<this._typedRegistries.length;s++){
      const r=this._typedRegistries[s];
      if(r.isForType(i))return r
    }
    return this.plugins
  }
  _get(i,s,r){
    const a=s.get(i);
    if(a===void 0)throw new Error('"'+i+'" is not a registered '+r+".");
    return a
  }
}
var registry=new Registry;
class PluginService{
  constructor(){
    this._init=[]
  }
  notify(i,s,r,a){
    s==="beforeInit"&&(this._init=this._createDescriptors(i,!0),this._notify(this._init,i,"install"));
    const n=a?this._descriptors(i).filter(a):this._descriptors(i),
    o=this._notify(n,i,s,r);
    return s==="afterDestroy"&&(this._notify(n,i,"stop"),this._notify(this._init,i,"uninstall")),
    o
  }
  _notify(i,s,r,a){
    a=a||{
      
    };
    for(const n of i){
      const o=n.plugin;
      if(callback(o[r],[s,a,n.options],o)===!1&&a.cancelable)return!1
    }
    return!0
  }
  invalidate(){
    isNullOrUndef(this._cache)||(this._oldCache=this._cache,this._cache=void 0)
  }
  _descriptors(i){
    if(this._cache)return this._cache;
    const s=this._cache=this._createDescriptors(i);
    return this._notifyStateChanges(i),
    s
  }
  _createDescriptors(i,s){
    const r=i&&i.config,
    a=valueOrDefault(r.options&&r.options.plugins,{
      
    }),
    n=allPlugins(r);
    return a!==!1||s?createDescriptors(i,n,a,s):[]
  }
  _notifyStateChanges(i){
    const s=this._oldCache||[],
    r=this._cache,
    a=(n,o)=>n.filter(l=>!o.some(c=>l.plugin.id===c.plugin.id));
    this._notify(a(s,r),i,"stop"),
    this._notify(a(r,s),i,"start")
  }
}
function allPlugins(e){
  const i={
    
  },
  s=[],
  r=Object.keys(registry.plugins.items);
  for(let n=0;n<r.length;n++)s.push(registry.getPlugin(r[n]));
  const a=e.plugins||[];
  for(let n=0;n<a.length;n++){
    const o=a[n];
    s.indexOf(o)===-1&&(s.push(o),i[o.id]=!0)
  }
  return{
    plugins:s,
    localIds:i
  }
}
function getOpts(e,i){
  return i||e!==!1?e===!0?{
    
  }
  :e:null
}
function createDescriptors(e,{
  plugins:i,localIds:s
},r,a){
  const n=[],
  o=e.getContext();
  for(const l of i){
    const c=l.id,
    p=getOpts(r[c],a);
    p!==null&&n.push({
      plugin:l,options:pluginOpts(e.config,{
        plugin:l,local:s[c]
      },p,o)
    })
  }
  return n
}
function pluginOpts(e,{
  plugin:i,local:s
},r,a){
  const n=e.pluginScopeKeys(i),
  o=e.getOptionScopes(r,n);
  return s&&i.defaults&&o.push(i.defaults),
  e.createResolver(o,a,[""],{
    scriptable:!1,indexable:!1,allKeys:!0
  })
}
function getIndexAxis(e,i){
  const s=defaults.datasets[e]||{
    
  };
  return((i.datasets||{
    
  })[e]||{
    
  }).indexAxis||i.indexAxis||s.indexAxis||"x"
}
function getAxisFromDefaultScaleID(e,i){
  let s=e;
  return e==="_index_"?s=i:e==="_value_"&&(s=i==="x"?"y":"x"),
  s
}
function getDefaultScaleIDFromAxis(e,i){
  return e===i?"_index_":"_value_"
}
function idMatchesAxis(e){
  if(e==="x"||e==="y"||e==="r")return e
}
function axisFromPosition(e){
  return e==="top"||e==="bottom"?"x":e==="left"||e==="right"?"y":void 0
}
function determineAxis(e,...i){
  if(idMatchesAxis(e))return e;
  for(const s of i){
    const r=s.axis||axisFromPosition(s.position)||e.length>1&&idMatchesAxis(e[0].toLowerCase());
    if(r)return r
  }
  throw new Error(`Cannot determine type of '${e
  }' axis. Please provide 'axis' or 'position' option.`)
}
function getAxisFromDataset(e,i,s){
  if(s[i+"AxisID"]===e)return{
    axis:i
  }
}
function retrieveAxisFromDatasets(e,i){
  if(i.data&&i.data.datasets){
    const s=i.data.datasets.filter(r=>r.xAxisID===e||r.yAxisID===e);
    if(s.length)return getAxisFromDataset(e,"x",s[0])||getAxisFromDataset(e,"y",s[0])
  }
  return{
    
  }
}
function mergeScaleConfig(e,i){
  const s=overrides[e.type]||{
    scales:{
      
    }
  },
  r=i.scales||{
    
  },
  a=getIndexAxis(e.type,i),
  n=Object.create(null);
  return Object.keys(r).forEach(o=>{
    const l=r[o];if(!isObject(l)||l._proxy)return;const c=determineAxis(o,l,retrieveAxisFromDatasets(o,e),defaults.scales[l.type]),p=getDefaultScaleIDFromAxis(c,a),d=s.scales||{
      
    };n[o]=mergeIf(Object.create(null),[{
      axis:c
    },l,d[c],d[p]])
  }),
  e.data.datasets.forEach(o=>{
    const l=o.type||e.type,c=o.indexAxis||getIndexAxis(l,i),p=(overrides[l]||{
      
    }).scales||{
      
    };Object.keys(p).forEach(d=>{
      const u=getAxisFromDefaultScaleID(d,c),x=o[u+"AxisID"]||u;n[x]=n[x]||Object.create(null),mergeIf(n[x],[{
        axis:u
      },r[x],p[d]])
    })
  }),
  Object.keys(n).forEach(o=>{
    const l=n[o];mergeIf(l,[defaults.scales[l.type],defaults.scale])
  }),
  n
}
function initOptions(e){
  const i=e.options||(e.options={
    
  });
  i.plugins=valueOrDefault(i.plugins,{
    
  }),
  i.scales=mergeScaleConfig(e,i)
}
function initData(e){
  return(e=e||{
    
  }).datasets=e.datasets||[],
  e.labels=e.labels||[],
  e
}
function initConfig(e){
  return(e=e||{
    
  }).data=initData(e.data),
  initOptions(e),
  e
}
const keyCache=new Map,
keysCached=new Set;
function cachedKeys(e,i){
  let s=keyCache.get(e);
  return s||(s=i(),keyCache.set(e,s),keysCached.add(s)),
  s
}
const addIfFound=(e,i,s)=>{
  const r=resolveObjectKey(i,s);
  r!==void 0&&e.add(r)
};
class Config{
  constructor(i){
    this._config=initConfig(i),
    this._scopeCache=new Map,
    this._resolverCache=new Map
  }
  get platform(){
    return this._config.platform
  }
  get type(){
    return this._config.type
  }
  set type(i){
    this._config.type=i
  }
  get data(){
    return this._config.data
  }
  set data(i){
    this._config.data=initData(i)
  }
  get options(){
    return this._config.options
  }
  set options(i){
    this._config.options=i
  }
  get plugins(){
    return this._config.plugins
  }
  update(){
    const i=this._config;
    this.clearCache(),
    initOptions(i)
  }
  clearCache(){
    this._scopeCache.clear(),
    this._resolverCache.clear()
  }
  datasetScopeKeys(i){
    return cachedKeys(i,()=>[[`datasets.${i
    }`,""]])
  }
  datasetAnimationScopeKeys(i,s){
    return cachedKeys(`${i
    }.transition.${s
    }`,()=>[[`datasets.${i
    }.transitions.${s
    }`,`transitions.${s
    }`],[`datasets.${i
    }`,""]])
  }
  datasetElementScopeKeys(i,s){
    return cachedKeys(`${i
    }-${s
    }`,()=>[[`datasets.${i
    }.elements.${s
    }`,`datasets.${i
    }`,`elements.${s
    }`,""]])
  }
  pluginScopeKeys(i){
    const s=i.id;
    return cachedKeys(`${this.type
    }-plugin-${s
    }`,()=>[[`plugins.${s
    }`,...i.additionalOptionScopes||[]]])
  }
  _cachedScopes(i,s){
    const r=this._scopeCache;
    let a=r.get(i);
    return a&&!s||(a=new Map,r.set(i,a)),
    a
  }
  getOptionScopes(i,s,r){
    const{
      options:a,
      type:n
    }
    =this,
    o=this._cachedScopes(i,r),
    l=o.get(s);
    if(l)return l;
    const c=new Set;
    s.forEach(d=>{
      i&&(c.add(i),d.forEach(u=>addIfFound(c,i,u))),d.forEach(u=>addIfFound(c,a,u)),d.forEach(u=>addIfFound(c,overrides[n]||{
        
      },u)),d.forEach(u=>addIfFound(c,defaults,u)),d.forEach(u=>addIfFound(c,descriptors,u))
    });
    const p=Array.from(c);
    return p.length===0&&p.push(Object.create(null)),
    keysCached.has(s)&&o.set(s,p),
    p
  }
  chartOptionScopes(){
    const{
      options:i,
      type:s
    }
    =this;
    return[i,overrides[s]||{
      
    },defaults.datasets[s]||{
      
    },{
      type:s
    },defaults,descriptors]
  }
  resolveNamedOptions(i,s,r,a=[""]){
    const n={
      $shared:!0
    },
    {
      resolver:o,
      subPrefixes:l
    }
    =getResolver(this._resolverCache,i,a);
    let c=o;
    needContext(o,s)&&(n.$shared=!1,c=_attachContext(o,r=isFunction(r)?r():r,this.createResolver(i,r,l)));
    for(const p of s)n[p]=c[p];
    return n
  }
  createResolver(i,s,r=[""],a){
    const{
      resolver:n
    }
    =getResolver(this._resolverCache,i,r);
    return isObject(s)?_attachContext(n,s,void 0,a):n
  }
}
function getResolver(e,i,s){
  let r=e.get(i);
  r||(r=new Map,e.set(i,r));
  const a=s.join();
  let n=r.get(a);
  return n||(n={
    resolver:_createResolver(i,s),subPrefixes:s.filter(o=>!o.toLowerCase().includes("hover"))
  },r.set(a,n)),
  n
}
const hasFunction=e=>isObject(e)&&Object.getOwnPropertyNames(e).some(i=>isFunction(e[i]));
function needContext(e,i){
  const{
    isScriptable:s,
    isIndexable:r
  }
  =_descriptors(e);
  for(const a of i){
    const n=s(a),
    o=r(a),
    l=(o||n)&&e[a];
    if(n&&(isFunction(l)||hasFunction(l))||o&&isArray(l))return!0
  }
  return!1
}
var version="4.5.0";
const KNOWN_POSITIONS=["top","bottom","left","right","chartArea"];
function positionIsHorizontal(e,i){
  return e==="top"||e==="bottom"||KNOWN_POSITIONS.indexOf(e)===-1&&i==="x"
}
function compare2Level(e,i){
  return function(s,r){
    return s[e]===r[e]?s[i]-r[i]:s[e]-r[e]
  }
}
function onAnimationsComplete(e){
  const i=e.chart,
  s=i.options.animation;
  i.notifyPlugins("afterRender"),
  callback(s&&s.onComplete,[e],i)
}
function onAnimationProgress(e){
  const i=e.chart,
  s=i.options.animation;
  callback(s&&s.onProgress,[e],i)
}
function getCanvas(e){
  return _isDomSupported()&&typeof e=="string"?e=document.getElementById(e):e&&e.length&&(e=e[0]),
  e&&e.canvas&&(e=e.canvas),
  e
}
const instances={
  
},
getChart=e=>{
  const i=getCanvas(e);
  return Object.values(instances).filter(s=>s.canvas===i).pop()
};
function moveNumericKeys(e,i,s){
  const r=Object.keys(e);
  for(const a of r){
    const n=+a;
    if(n>=i){
      const o=e[a];
      delete e[a],
      (s>0||n>i)&&(e[n+s]=o)
    }
  }
}
function determineLastEvent(e,i,s,r){
  return s&&e.type!=="mouseout"?r?i:e:null
}
let Chart$1=class{
  static defaults=defaults;
  static instances=instances;
  static overrides=overrides;
  static registry=registry;
  static version=version;
  static getChart=getChart;
  static register(...e){
    registry.add(...e),
    invalidatePlugins()
  }
  static unregister(...e){
    registry.remove(...e),
    invalidatePlugins()
  }
  constructor(e,i){
    const s=this.config=new Config(i),
    r=getCanvas(e),
    a=getChart(r);
    if(a)throw new Error("Canvas is already in use. Chart with ID '"+a.id+"' must be destroyed before the canvas with ID '"+a.canvas.id+"' can be reused.");
    const n=s.createResolver(s.chartOptionScopes(),this.getContext());
    this.platform=new(s.platform||_detectPlatform(r)),
    this.platform.updateConfig(s);
    const o=this.platform.acquireContext(r,n.aspectRatio),
    l=o&&o.canvas,
    c=l&&l.height,
    p=l&&l.width;
    this.id=uid(),
    this.ctx=o,
    this.canvas=l,
    this.width=p,
    this.height=c,
    this._options=n,
    this._aspectRatio=this.aspectRatio,
    this._layers=[],
    this._metasets=[],
    this._stacks=void 0,
    this.boxes=[],
    this.currentDevicePixelRatio=void 0,
    this.chartArea=void 0,
    this._active=[],
    this._lastEvent=void 0,
    this._listeners={
      
    },
    this._responsiveListeners=void 0,
    this._sortedMetasets=[],
    this.scales={
      
    },
    this._plugins=new PluginService,
    this.$proxies={
      
    },
    this._hiddenIndices={
      
    },
    this.attached=!1,
    this._animationsDisabled=void 0,
    this.$context=void 0,
    this._doResize=debounce(d=>this.update(d),n.resizeDelay||0),
    this._dataChanges=[],
    instances[this.id]=this,
    o&&l&&(animator.listen(this,"complete",onAnimationsComplete),animator.listen(this,"progress",onAnimationProgress),this._initialize(),this.attached&&this.update())
  }
  get aspectRatio(){
    const{
      options:{
        aspectRatio:e,
        maintainAspectRatio:i
      },
      width:s,
      height:r,
      _aspectRatio:a
    }
    =this;
    return isNullOrUndef(e)?i&&a?a:r?s/r:null:e
  }
  get data(){
    return this.config.data
  }
  set data(e){
    this.config.data=e
  }
  get options(){
    return this._options
  }
  set options(e){
    this.config.options=e
  }
  get registry(){
    return registry
  }
  _initialize(){
    return this.notifyPlugins("beforeInit"),
    this.options.responsive?this.resize():retinaScale(this,this.options.devicePixelRatio),
    this.bindEvents(),
    this.notifyPlugins("afterInit"),
    this
  }
  clear(){
    return clearCanvas(this.canvas,this.ctx),
    this
  }
  stop(){
    return animator.stop(this),
    this
  }
  resize(e,i){
    animator.running(this)?this._resizeBeforeDraw={
      width:e,
      height:i
    }
    :this._resize(e,i)
  }
  _resize(e,i){
    const s=this.options,
    r=this.canvas,
    a=s.maintainAspectRatio&&this.aspectRatio,
    n=this.platform.getMaximumSize(r,e,i,a),
    o=s.devicePixelRatio||this.platform.getDevicePixelRatio(),
    l=this.width?"resize":"attach";
    this.width=n.width,
    this.height=n.height,
    this._aspectRatio=this.aspectRatio,
    retinaScale(this,o,!0)&&(this.notifyPlugins("resize",{
      size:n
    }),callback(s.onResize,[this,n],this),this.attached&&this._doResize(l)&&this.render())
  }
  ensureScalesHaveIDs(){
    each(this.options.scales||{
      
    },(e,i)=>{
      e.id=i
    })
  }
  buildOrUpdateScales(){
    const e=this.options,
    i=e.scales,
    s=this.scales,
    r=Object.keys(s).reduce((n,o)=>(n[o]=!1,n),{
      
    });
    let a=[];
    i&&(a=a.concat(Object.keys(i).map(n=>{
      const o=i[n],l=determineAxis(n,o),c=l==="r",p=l==="x";return{
        options:o,dposition:c?"chartArea":p?"bottom":"left",dtype:c?"radialLinear":p?"category":"linear"
      }
    }))),
    each(a,n=>{
      const o=n.options,l=o.id,c=determineAxis(l,o),p=valueOrDefault(o.type,n.dtype);o.position!==void 0&&positionIsHorizontal(o.position,c)===positionIsHorizontal(n.dposition)||(o.position=n.dposition),r[l]=!0;let d=null;l in s&&s[l].type===p?d=s[l]:(d=new(registry.getScale(p))({
        id:l,type:p,ctx:this.ctx,chart:this
      }),s[d.id]=d),d.init(o,e)
    }),
    each(r,(n,o)=>{
      n||delete s[o]
    }),
    each(s,n=>{
      layouts.configure(this,n,n.options),layouts.addBox(this,n)
    })
  }
  _updateMetasets(){
    const e=this._metasets,
    i=this.data.datasets.length,
    s=e.length;
    if(e.sort((r,a)=>r.index-a.index),s>i){
      for(let r=i;r<s;++r)this._destroyDatasetMeta(r);
      e.splice(i,s-i)
    }
    this._sortedMetasets=e.slice(0).sort(compare2Level("order","index"))
  }
  _removeUnreferencedMetasets(){
    const{
      _metasets:e,
      data:{
        datasets:i
      }
    }
    =this;
    e.length>i.length&&delete this._stacks,
    e.forEach((s,r)=>{
      i.filter(a=>a===s._dataset).length===0&&this._destroyDatasetMeta(r)
    })
  }
  buildOrUpdateControllers(){
    const e=[],
    i=this.data.datasets;
    let s,
    r;
    for(this._removeUnreferencedMetasets(),s=0,r=i.length;s<r;s++){
      const a=i[s];
      let n=this.getDatasetMeta(s);
      const o=a.type||this.config.type;
      if(n.type&&n.type!==o&&(this._destroyDatasetMeta(s),n=this.getDatasetMeta(s)),n.type=o,n.indexAxis=a.indexAxis||getIndexAxis(o,this.options),n.order=a.order||0,n.index=s,n.label=""+a.label,n.visible=this.isDatasetVisible(s),n.controller)n.controller.updateIndex(s),
      n.controller.linkScales();
      else{
        const l=registry.getController(o),
        {
          datasetElementType:c,
          dataElementType:p
        }
        =defaults.datasets[o];
        Object.assign(l,{
          dataElementType:registry.getElement(p),datasetElementType:c&&registry.getElement(c)
        }),
        n.controller=new l(this,s),
        e.push(n.controller)
      }
    }
    return this._updateMetasets(),
    e
  }
  _resetElements(){
    each(this.data.datasets,(e,i)=>{
      this.getDatasetMeta(i).controller.reset()
    },this)
  }
  reset(){
    this._resetElements(),
    this.notifyPlugins("reset")
  }
  update(e){
    const i=this.config;
    i.update();
    const s=this._options=i.createResolver(i.chartOptionScopes(),this.getContext()),
    r=this._animationsDisabled=!s.animation;
    if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),this.notifyPlugins("beforeUpdate",{
      mode:e,cancelable:!0
    })===!1)return;
    const a=this.buildOrUpdateControllers();
    this.notifyPlugins("beforeElementsUpdate");
    let n=0;
    for(let c=0,p=this.data.datasets.length;c<p;c++){
      const{
        controller:d
      }
      =this.getDatasetMeta(c),
      u=!r&&a.indexOf(d)===-1;
      d.buildOrUpdateElements(u),
      n=Math.max(+d.getMaxOverflow(),n)
    }
    n=this._minPadding=s.layout.autoPadding?n:0,
    this._updateLayout(n),
    r||each(a,c=>{
      c.reset()
    }),
    this._updateDatasets(e),
    this.notifyPlugins("afterUpdate",{
      mode:e
    }),
    this._layers.sort(compare2Level("z","_idx"));
    const{
      _active:o,
      _lastEvent:l
    }
    =this;
    l?this._eventHandler(l,!0):o.length&&this._updateHoverStyles(o,o,!0),
    this.render()
  }
  _updateScales(){
    each(this.scales,e=>{
      layouts.removeBox(this,e)
    }),
    this.ensureScalesHaveIDs(),
    this.buildOrUpdateScales()
  }
  _checkEventBindings(){
    const e=this.options,
    i=new Set(Object.keys(this._listeners)),
    s=new Set(e.events);
    setsEqual(i,s)&&!!this._responsiveListeners===e.responsive||(this.unbindEvents(),this.bindEvents())
  }
  _updateHiddenIndices(){
    const{
      _hiddenIndices:e
    }
    =this,
    i=this._getUniformDataChanges()||[];
    for(const{
      method:s,start:r,count:a
    }
    of i)moveNumericKeys(e,r,s==="_removeElements"?-a:a)
  }
  _getUniformDataChanges(){
    const e=this._dataChanges;
    if(!e||!e.length)return;
    this._dataChanges=[];
    const i=this.data.datasets.length,
    s=a=>new Set(e.filter(n=>n[0]===a).map((n,o)=>o+","+n.splice(1).join(","))),
    r=s(0);
    for(let a=1;a<i;a++)if(!setsEqual(r,s(a)))return;
    return Array.from(r).map(a=>a.split(",")).map(a=>({
      method:a[1],start:+a[2],count:+a[3]
    }))
  }
  _updateLayout(e){
    if(this.notifyPlugins("beforeLayout",{
      cancelable:!0
    })===!1)return;
    layouts.update(this,this.width,this.height,e);
    const i=this.chartArea,
    s=i.width<=0||i.height<=0;
    this._layers=[],
    each(this.boxes,r=>{
      s&&r.position==="chartArea"||(r.configure&&r.configure(),this._layers.push(...r._layers()))
    },this),
    this._layers.forEach((r,a)=>{
      r._idx=a
    }),
    this.notifyPlugins("afterLayout")
  }
  _updateDatasets(e){
    if(this.notifyPlugins("beforeDatasetsUpdate",{
      mode:e,cancelable:!0
    })!==!1){
      for(let i=0,s=this.data.datasets.length;i<s;++i)this.getDatasetMeta(i).controller.configure();
      for(let i=0,s=this.data.datasets.length;i<s;++i)this._updateDataset(i,isFunction(e)?e({
        datasetIndex:i
      }):e);
      this.notifyPlugins("afterDatasetsUpdate",{
        mode:e
      })
    }
  }
  _updateDataset(e,i){
    const s=this.getDatasetMeta(e),
    r={
      meta:s,
      index:e,
      mode:i,
      cancelable:!0
    };
    this.notifyPlugins("beforeDatasetUpdate",r)!==!1&&(s.controller._update(i),r.cancelable=!1,this.notifyPlugins("afterDatasetUpdate",r))
  }
  render(){
    this.notifyPlugins("beforeRender",{
      cancelable:!0
    })!==!1&&(animator.has(this)?this.attached&&!animator.running(this)&&animator.start(this):(this.draw(),onAnimationsComplete({
      chart:this
    })))
  }
  draw(){
    let e;
    if(this._resizeBeforeDraw){
      const{
        width:s,
        height:r
      }
      =this._resizeBeforeDraw;
      this._resizeBeforeDraw=null,
      this._resize(s,r)
    }
    if(this.clear(),this.width<=0||this.height<=0||this.notifyPlugins("beforeDraw",{
      cancelable:!0
    })===!1)return;
    const i=this._layers;
    for(e=0;e<i.length&&i[e].z<=0;++e)i[e].draw(this.chartArea);
    for(this._drawDatasets();e<i.length;++e)i[e].draw(this.chartArea);
    this.notifyPlugins("afterDraw")
  }
  _getSortedDatasetMetas(e){
    const i=this._sortedMetasets,
    s=[];
    let r,
    a;
    for(r=0,a=i.length;r<a;++r){
      const n=i[r];
      e&&!n.visible||s.push(n)
    }
    return s
  }
  getSortedVisibleDatasetMetas(){
    return this._getSortedDatasetMetas(!0)
  }
  _drawDatasets(){
    if(this.notifyPlugins("beforeDatasetsDraw",{
      cancelable:!0
    })===!1)return;
    const e=this.getSortedVisibleDatasetMetas();
    for(let i=e.length-1;i>=0;--i)this._drawDataset(e[i]);
    this.notifyPlugins("afterDatasetsDraw")
  }
  _drawDataset(e){
    const i=this.ctx,
    s={
      meta:e,
      index:e.index,
      cancelable:!0
    },
    r=getDatasetClipArea(this,e);
    this.notifyPlugins("beforeDatasetDraw",s)!==!1&&(r&&clipArea(i,r),e.controller.draw(),r&&unclipArea(i),s.cancelable=!1,this.notifyPlugins("afterDatasetDraw",s))
  }
  isPointInArea(e){
    return _isPointInArea(e,this.chartArea,this._minPadding)
  }
  getElementsAtEventForMode(e,i,s,r){
    const a=Interaction.modes[i];
    return typeof a=="function"?a(this,e,s,r):[]
  }
  getDatasetMeta(e){
    const i=this.data.datasets[e],
    s=this._metasets;
    let r=s.filter(a=>a&&a._dataset===i).pop();
    return r||(r={
      type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:i&&i.order||0,index:e,_dataset:i,_parsed:[],_sorted:!1
    },s.push(r)),
    r
  }
  getContext(){
    return this.$context||(this.$context=createContext(null,{
      chart:this,type:"chart"
    }))
  }
  getVisibleDatasetCount(){
    return this.getSortedVisibleDatasetMetas().length
  }
  isDatasetVisible(e){
    const i=this.data.datasets[e];
    if(!i)return!1;
    const s=this.getDatasetMeta(e);
    return typeof s.hidden=="boolean"?!s.hidden:!i.hidden
  }
  setDatasetVisibility(e,i){
    this.getDatasetMeta(e).hidden=!i
  }
  toggleDataVisibility(e){
    this._hiddenIndices[e]=!this._hiddenIndices[e]
  }
  getDataVisibility(e){
    return!this._hiddenIndices[e]
  }
  _updateVisibility(e,i,s){
    const r=s?"show":"hide",
    a=this.getDatasetMeta(e),
    n=a.controller._resolveAnimations(void 0,r);
    defined(i)?(a.data[i].hidden=!s,this.update()):(this.setDatasetVisibility(e,s),n.update(a,{
      visible:s
    }),this.update(o=>o.datasetIndex===e?r:void 0))
  }
  hide(e,i){
    this._updateVisibility(e,i,!1)
  }
  show(e,i){
    this._updateVisibility(e,i,!0)
  }
  _destroyDatasetMeta(e){
    const i=this._metasets[e];
    i&&i.controller&&i.controller._destroy(),
    delete this._metasets[e]
  }
  _stop(){
    let e,
    i;
    for(this.stop(),animator.remove(this),e=0,i=this.data.datasets.length;e<i;++e)this._destroyDatasetMeta(e)
  }
  destroy(){
    this.notifyPlugins("beforeDestroy");
    const{
      canvas:e,
      ctx:i
    }
    =this;
    this._stop(),
    this.config.clearCache(),
    e&&(this.unbindEvents(),clearCanvas(e,i),this.platform.releaseContext(i),this.canvas=null,this.ctx=null),
    delete instances[this.id],
    this.notifyPlugins("afterDestroy")
  }
  toBase64Image(...e){
    return this.canvas.toDataURL(...e)
  }
  bindEvents(){
    this.bindUserEvents(),
    this.options.responsive?this.bindResponsiveEvents():this.attached=!0
  }
  bindUserEvents(){
    const e=this._listeners,
    i=this.platform,
    s=(a,n)=>{
      i.addEventListener(this,a,n),
      e[a]=n
    },
    r=(a,n,o)=>{
      a.offsetX=n,
      a.offsetY=o,
      this._eventHandler(a)
    };
    each(this.options.events,a=>s(a,r))
  }
  bindResponsiveEvents(){
    this._responsiveListeners||(this._responsiveListeners={
      
    });
    const e=this._responsiveListeners,
    i=this.platform,
    s=(l,c)=>{
      i.addEventListener(this,l,c),
      e[l]=c
    },
    r=(l,c)=>{
      e[l]&&(i.removeEventListener(this,l,c),delete e[l])
    },
    a=(l,c)=>{
      this.canvas&&this.resize(l,c)
    };
    let n;
    const o=()=>{
      r("attach",o),
      this.attached=!0,
      this.resize(),
      s("resize",a),
      s("detach",n)
    };
    n=()=>{
      this.attached=!1,
      r("resize",a),
      this._stop(),
      this._resize(0,0),
      s("attach",o)
    },
    i.isAttached(this.canvas)?o():n()
  }
  unbindEvents(){
    each(this._listeners,(e,i)=>{
      this.platform.removeEventListener(this,i,e)
    }),
    this._listeners={
      
    },
    each(this._responsiveListeners,(e,i)=>{
      this.platform.removeEventListener(this,i,e)
    }),
    this._responsiveListeners=void 0
  }
  updateHoverStyle(e,i,s){
    const r=s?"set":"remove";
    let a,
    n,
    o,
    l;
    for(i==="dataset"&&(a=this.getDatasetMeta(e[0].datasetIndex),a.controller["_"+r+"DatasetHoverStyle"]()),o=0,l=e.length;o<l;++o){
      n=e[o];
      const c=n&&this.getDatasetMeta(n.datasetIndex).controller;
      c&&c[r+"HoverStyle"](n.element,n.datasetIndex,n.index)
    }
  }
  getActiveElements(){
    return this._active||[]
  }
  setActiveElements(e){
    const i=this._active||[],
    s=e.map(({
      datasetIndex:r,index:a
    })=>{
      const n=this.getDatasetMeta(r);if(!n)throw new Error("No dataset found at index "+r);return{
        datasetIndex:r,element:n.data[a],index:a
      }
    });
    !_elementsEqual(s,i)&&(this._active=s,this._lastEvent=null,this._updateHoverStyles(s,i))
  }
  notifyPlugins(e,i,s){
    return this._plugins.notify(this,e,i,s)
  }
  isPluginEnabled(e){
    return this._plugins._cache.filter(i=>i.plugin.id===e).length===1
  }
  _updateHoverStyles(e,i,s){
    const r=this.options.hover,
    a=(l,c)=>l.filter(p=>!c.some(d=>p.datasetIndex===d.datasetIndex&&p.index===d.index)),
    n=a(i,e),
    o=s?e:a(e,i);
    n.length&&this.updateHoverStyle(n,r.mode,!1),
    o.length&&r.mode&&this.updateHoverStyle(o,r.mode,!0)
  }
  _eventHandler(e,i){
    const s={
      event:e,
      replay:i,
      cancelable:!0,
      inChartArea:this.isPointInArea(e)
    },
    r=n=>(n.options.events||this.options.events).includes(e.native.type);
    if(this.notifyPlugins("beforeEvent",s,r)===!1)return;
    const a=this._handleEvent(e,i,s.inChartArea);
    return s.cancelable=!1,
    this.notifyPlugins("afterEvent",s,r),
    (a||s.changed)&&this.render(),
    this
  }
  _handleEvent(e,i,s){
    const{
      _active:r=[],
      options:a
    }
    =this,
    n=i,
    o=this._getActiveElements(e,r,s,n),
    l=_isClickEvent(e),
    c=determineLastEvent(e,this._lastEvent,s,l);
    s&&(this._lastEvent=null,callback(a.onHover,[e,o,this],this),l&&callback(a.onClick,[e,o,this],this));
    const p=!_elementsEqual(o,r);
    return(p||i)&&(this._active=o,this._updateHoverStyles(o,r,i)),
    this._lastEvent=c,
    p
  }
  _getActiveElements(e,i,s,r){
    if(e.type==="mouseout")return[];
    if(!s)return i;
    const a=this.options.hover;
    return this.getElementsAtEventForMode(e,a.mode,a,r)
  }
};
function invalidatePlugins(){
  return each(Chart$1.instances,e=>e._plugins.invalidate())
}
function clipSelf(e,i,s){
  const{
    startAngle:r,
    x:a,
    y:n,
    outerRadius:o,
    innerRadius:l,
    options:c
  }
  =i,
  {
    borderWidth:p,
    borderJoinStyle:d
  }
  =c,
  u=Math.min(p/o,_normalizeAngle(r-s));
  if(e.beginPath(),e.arc(a,n,o-p/2,r+u/2,s-u/2),l>0){
    const x=Math.min(p/l,_normalizeAngle(r-s));
    e.arc(a,n,l+p/2,s-x/2,r+x/2,!0)
  }
  else{
    const x=Math.min(p/2,o*_normalizeAngle(r-s));
    if(d==="round")e.arc(a,n,x,s-PI/2,r+PI/2,!0);
    else if(d==="bevel"){
      const g=2*x*x,
      f=-g*Math.cos(s+PI/2)+a,
      y=-g*Math.sin(s+PI/2)+n,
      m=g*Math.cos(r+PI/2)+a,
      b=g*Math.sin(r+PI/2)+n;
      e.lineTo(f,y),
      e.lineTo(m,b)
    }
  }
  e.closePath(),
  e.moveTo(0,0),
  e.rect(0,0,e.canvas.width,e.canvas.height),
  e.clip("evenodd")
}
function clipArc(e,i,s){
  const{
    startAngle:r,
    pixelMargin:a,
    x:n,
    y:o,
    outerRadius:l,
    innerRadius:c
  }
  =i;
  let p=a/l;
  e.beginPath(),
  e.arc(n,o,l,r-p,s+p),
  c>a?(p=a/c,e.arc(n,o,c,s+p,r-p,!0)):e.arc(n,o,a,s+HALF_PI,r-HALF_PI),
  e.closePath(),
  e.clip()
}
function toRadiusCorners(e){
  return _readValueToProps(e,["outerStart","outerEnd","innerStart","innerEnd"])
}
function parseBorderRadius$1(e,i,s,r){
  const a=toRadiusCorners(e.options.borderRadius),
  n=(s-i)/2,
  o=Math.min(n,r*i/2),
  l=c=>{
    const p=(s-Math.min(n,c))*r/2;
    return _limitValue(c,0,Math.min(n,p))
  };
  return{
    outerStart:l(a.outerStart),
    outerEnd:l(a.outerEnd),
    innerStart:_limitValue(a.innerStart,0,o),
    innerEnd:_limitValue(a.innerEnd,0,o)
  }
}
function rThetaToXY(e,i,s,r){
  return{
    x:s+e*Math.cos(i),
    y:r+e*Math.sin(i)
  }
}
function pathArc(e,i,s,r,a,n){
  const{
    x:o,
    y:l,
    startAngle:c,
    pixelMargin:p,
    innerRadius:d
  }
  =i,
  u=Math.max(i.outerRadius+r+s-p,0),
  x=d>0?d+r+s+p:0;
  let g=0;
  const f=a-c;
  if(r){
    const I=((d>0?d-r:0)+(u>0?u-r:0))/2;
    g=(f-(I!==0?f*I/(I+r):f))/2
  }
  const y=(f-Math.max(.001,f*u-s/PI)/u)/2,
  m=c+y+g,
  b=a-y-g,
  {
    outerStart:E,
    outerEnd:_,
    innerStart:k,
    innerEnd:P
  }
  =parseBorderRadius$1(i,x,u,b-m),
  M=u-E,
  j=u-_,
  C=m+E/M,
  D=b-_/j,
  R=x+k,
  S=x+P,
  V=m+k/R,
  N=b-P/S;
  if(e.beginPath(),n){
    const I=(C+D)/2;
    if(e.arc(o,l,u,C,I),e.arc(o,l,u,I,D),_>0){
      const A=rThetaToXY(j,D,o,l);
      e.arc(A.x,A.y,_,D,b+HALF_PI)
    }
    const L=rThetaToXY(S,b,o,l);
    if(e.lineTo(L.x,L.y),P>0){
      const A=rThetaToXY(S,N,o,l);
      e.arc(A.x,A.y,P,b+HALF_PI,N+Math.PI)
    }
    const F=(b-P/x+(m+k/x))/2;
    if(e.arc(o,l,x,b-P/x,F,!0),e.arc(o,l,x,F,m+k/x,!0),k>0){
      const A=rThetaToXY(R,V,o,l);
      e.arc(A.x,A.y,k,V+Math.PI,m-HALF_PI)
    }
    const at=rThetaToXY(M,m,o,l);
    if(e.lineTo(at.x,at.y),E>0){
      const A=rThetaToXY(M,C,o,l);
      e.arc(A.x,A.y,E,m-HALF_PI,C)
    }
  }
  else{
    e.moveTo(o,l);
    const I=Math.cos(C)*u+o,
    L=Math.sin(C)*u+l;
    e.lineTo(I,L);
    const F=Math.cos(D)*u+o,
    at=Math.sin(D)*u+l;
    e.lineTo(F,at)
  }
  e.closePath()
}
function drawArc(e,i,s,r,a){
  const{
    fullCircles:n,
    startAngle:o,
    circumference:l
  }
  =i;
  let c=i.endAngle;
  if(n){
    pathArc(e,i,s,r,c,a);
    for(let p=0;p<n;++p)e.fill();
    isNaN(l)||(c=o+(l%TAU||TAU))
  }
  return pathArc(e,i,s,r,c,a),
  e.fill(),
  c
}
function drawBorder(e,i,s,r,a){
  const{
    fullCircles:n,
    startAngle:o,
    circumference:l,
    options:c
  }
  =i,
  {
    borderWidth:p,
    borderJoinStyle:d,
    borderDash:u,
    borderDashOffset:x,
    borderRadius:g
  }
  =c,
  f=c.borderAlign==="inner";
  if(!p)return;
  e.setLineDash(u||[]),
  e.lineDashOffset=x,
  f?(e.lineWidth=2*p,e.lineJoin=d||"round"):(e.lineWidth=p,e.lineJoin=d||"bevel");
  let y=i.endAngle;
  if(n){
    pathArc(e,i,s,r,y,a);
    for(let m=0;m<n;++m)e.stroke();
    isNaN(l)||(y=o+(l%TAU||TAU))
  }
  f&&clipArc(e,i,y),
  c.selfJoin&&y-o>=PI&&g===0&&d!=="miter"&&clipSelf(e,i,y),
  n||(pathArc(e,i,s,r,y,a),e.stroke())
}
class ArcElement extends Element{
  static id="arc";
  static defaults={
    borderAlign:"center",
    borderColor:"#fff",
    borderDash:[],
    borderDashOffset:0,
    borderJoinStyle:void 0,
    borderRadius:0,
    borderWidth:2,
    offset:0,
    spacing:0,
    angle:void 0,
    circular:!0,
    selfJoin:!1
  };
  static defaultRoutes={
    backgroundColor:"backgroundColor"
  };
  static descriptors={
    _scriptable:!0,
    _indexable:i=>i!=="borderDash"
  };
  circumference;
  endAngle;
  fullCircles;
  innerRadius;
  outerRadius;
  pixelMargin;
  startAngle;
  constructor(i){
    super(),
    this.options=void 0,
    this.circumference=void 0,
    this.startAngle=void 0,
    this.endAngle=void 0,
    this.innerRadius=void 0,
    this.outerRadius=void 0,
    this.pixelMargin=0,
    this.fullCircles=0,
    i&&Object.assign(this,i)
  }
  inRange(i,s,r){
    const a=this.getProps(["x","y"],r),
    {
      angle:n,
      distance:o
    }
    =getAngleFromPoint(a,{
      x:i,y:s
    }),
    {
      startAngle:l,
      endAngle:c,
      innerRadius:p,
      outerRadius:d,
      circumference:u
    }
    =this.getProps(["startAngle","endAngle","innerRadius","outerRadius","circumference"],r),
    x=(this.options.spacing+this.options.borderWidth)/2,
    g=valueOrDefault(u,c-l),
    f=_angleBetween(n,l,c)&&l!==c,
    y=g>=TAU||f,
    m=_isBetween(o,p+x,d+x);
    return y&&m
  }
  getCenterPoint(i){
    const{
      x:s,
      y:r,
      startAngle:a,
      endAngle:n,
      innerRadius:o,
      outerRadius:l
    }
    =this.getProps(["x","y","startAngle","endAngle","innerRadius","outerRadius"],i),
    {
      offset:c,
      spacing:p
    }
    =this.options,
    d=(a+n)/2,
    u=(o+l+p+c)/2;
    return{
      x:s+Math.cos(d)*u,
      y:r+Math.sin(d)*u
    }
  }
  tooltipPosition(i){
    return this.getCenterPoint(i)
  }
  draw(i){
    const{
      options:s,
      circumference:r
    }
    =this,
    a=(s.offset||0)/4,
    n=(s.spacing||0)/2,
    o=s.circular;
    if(this.pixelMargin=s.borderAlign==="inner"?.33:0,this.fullCircles=r>TAU?Math.floor(r/TAU):0,r===0||this.innerRadius<0||this.outerRadius<0)return;
    i.save();
    const l=(this.startAngle+this.endAngle)/2;
    i.translate(Math.cos(l)*a,Math.sin(l)*a);
    const c=a*(1-Math.sin(Math.min(PI,r||0)));
    i.fillStyle=s.backgroundColor,
    i.strokeStyle=s.borderColor,
    drawArc(i,this,c,n,o),
    drawBorder(i,this,c,n,o),
    i.restore()
  }
}
function getBarBounds(e,i){
  const{
    x:s,
    y:r,
    base:a,
    width:n,
    height:o
  }
  =e.getProps(["x","y","base","width","height"],i);
  let l,
  c,
  p,
  d,
  u;
  return e.horizontal?(u=o/2,l=Math.min(s,a),c=Math.max(s,a),p=r-u,d=r+u):(u=n/2,l=s-u,c=s+u,p=Math.min(r,a),d=Math.max(r,a)),
  {
    left:l,
    top:p,
    right:c,
    bottom:d
  }
}
function skipOrLimit(e,i,s,r){
  return e?0:_limitValue(i,s,r)
}
function parseBorderWidth(e,i,s){
  const r=e.options.borderWidth,
  a=e.borderSkipped,
  n=toTRBL(r);
  return{
    t:skipOrLimit(a.top,n.top,0,s),
    r:skipOrLimit(a.right,n.right,0,i),
    b:skipOrLimit(a.bottom,n.bottom,0,s),
    l:skipOrLimit(a.left,n.left,0,i)
  }
}
function parseBorderRadius(e,i,s){
  const{
    enableBorderRadius:r
  }
  =e.getProps(["enableBorderRadius"]),
  a=e.options.borderRadius,
  n=toTRBLCorners(a),
  o=Math.min(i,s),
  l=e.borderSkipped,
  c=r||isObject(a);
  return{
    topLeft:skipOrLimit(!c||l.top||l.left,n.topLeft,0,o),
    topRight:skipOrLimit(!c||l.top||l.right,n.topRight,0,o),
    bottomLeft:skipOrLimit(!c||l.bottom||l.left,n.bottomLeft,0,o),
    bottomRight:skipOrLimit(!c||l.bottom||l.right,n.bottomRight,0,o)
  }
}
function boundingRects(e){
  const i=getBarBounds(e),
  s=i.right-i.left,
  r=i.bottom-i.top,
  a=parseBorderWidth(e,s/2,r/2),
  n=parseBorderRadius(e,s/2,r/2);
  return{
    outer:{
      x:i.left,
      y:i.top,
      w:s,
      h:r,
      radius:n
    },
    inner:{
      x:i.left+a.l,
      y:i.top+a.t,
      w:s-a.l-a.r,
      h:r-a.t-a.b,
      radius:{
        topLeft:Math.max(0,n.topLeft-Math.max(a.t,a.l)),
        topRight:Math.max(0,n.topRight-Math.max(a.t,a.r)),
        bottomLeft:Math.max(0,n.bottomLeft-Math.max(a.b,a.l)),
        bottomRight:Math.max(0,n.bottomRight-Math.max(a.b,a.r))
      }
    }
  }
}
function inRange(e,i,s,r){
  const a=i===null,
  n=s===null,
  o=e&&!(a&&n)&&getBarBounds(e,r);
  return o&&(a||_isBetween(i,o.left,o.right))&&(n||_isBetween(s,o.top,o.bottom))
}
function hasRadius(e){
  return e.topLeft||e.topRight||e.bottomLeft||e.bottomRight
}
function addNormalRectPath(e,i){
  e.rect(i.x,i.y,i.w,i.h)
}
function inflateRect(e,i,s={
  
}){
  const r=e.x!==s.x?-i:0,
  a=e.y!==s.y?-i:0,
  n=(e.x+e.w!==s.x+s.w?i:0)-r,
  o=(e.y+e.h!==s.y+s.h?i:0)-a;
  return{
    x:e.x+r,
    y:e.y+a,
    w:e.w+n,
    h:e.h+o,
    radius:e.radius
  }
}
class BarElement extends Element{
  static id="bar";
  static defaults={
    borderSkipped:"start",
    borderWidth:0,
    borderRadius:0,
    inflateAmount:"auto",
    pointStyle:void 0
  };
  static defaultRoutes={
    backgroundColor:"backgroundColor",
    borderColor:"borderColor"
  };
  constructor(i){
    super(),
    this.options=void 0,
    this.horizontal=void 0,
    this.base=void 0,
    this.width=void 0,
    this.height=void 0,
    this.inflateAmount=void 0,
    i&&Object.assign(this,i)
  }
  draw(i){
    const{
      inflateAmount:s,
      options:{
        borderColor:r,
        backgroundColor:a
      }
    }
    =this,
    {
      inner:n,
      outer:o
    }
    =boundingRects(this),
    l=hasRadius(o.radius)?addRoundedRectPath:addNormalRectPath;
    i.save(),
    o.w===n.w&&o.h===n.h||(i.beginPath(),l(i,inflateRect(o,s,n)),i.clip(),l(i,inflateRect(n,-s,o)),i.fillStyle=r,i.fill("evenodd")),
    i.beginPath(),
    l(i,inflateRect(n,s)),
    i.fillStyle=a,
    i.fill(),
    i.restore()
  }
  inRange(i,s,r){
    return inRange(this,i,s,r)
  }
  inXRange(i,s){
    return inRange(this,i,null,s)
  }
  inYRange(i,s){
    return inRange(this,null,i,s)
  }
  getCenterPoint(i){
    const{
      x:s,
      y:r,
      base:a,
      horizontal:n
    }
    =this.getProps(["x","y","base","horizontal"],i);
    return{
      x:n?(s+a)/2:s,
      y:n?r:(r+a)/2
    }
  }
  getRange(i){
    return i==="x"?this.width/2:this.height/2
  }
}
const getBoxSize=(e,i)=>{
  let{
    boxHeight:s=i,
    boxWidth:r=i
  }
  =e;
  return e.usePointStyle&&(s=Math.min(s,i),r=e.pointStyleWidth||Math.min(r,i)),
  {
    boxWidth:r,
    boxHeight:s,
    itemHeight:Math.max(i,s)
  }
},
itemsEqual=(e,i)=>e!==null&&i!==null&&e.datasetIndex===i.datasetIndex&&e.index===i.index;
class Legend extends Element{
  constructor(i){
    super(),
    this._added=!1,
    this.legendHitBoxes=[],
    this._hoveredItem=null,
    this.doughnutMode=!1,
    this.chart=i.chart,
    this.options=i.options,
    this.ctx=i.ctx,
    this.legendItems=void 0,
    this.columnSizes=void 0,
    this.lineWidths=void 0,
    this.maxHeight=void 0,
    this.maxWidth=void 0,
    this.top=void 0,
    this.bottom=void 0,
    this.left=void 0,
    this.right=void 0,
    this.height=void 0,
    this.width=void 0,
    this._margins=void 0,
    this.position=void 0,
    this.weight=void 0,
    this.fullSize=void 0
  }
  update(i,s,r){
    this.maxWidth=i,
    this.maxHeight=s,
    this._margins=r,
    this.setDimensions(),
    this.buildLabels(),
    this.fit()
  }
  setDimensions(){
    this.isHorizontal()?(this.width=this.maxWidth,this.left=this._margins.left,this.right=this.width):(this.height=this.maxHeight,this.top=this._margins.top,this.bottom=this.height)
  }
  buildLabels(){
    const i=this.options.labels||{
      
    };
    let s=callback(i.generateLabels,[this.chart],this)||[];
    i.filter&&(s=s.filter(r=>i.filter(r,this.chart.data))),
    i.sort&&(s=s.sort((r,a)=>i.sort(r,a,this.chart.data))),
    this.options.reverse&&s.reverse(),
    this.legendItems=s
  }
  fit(){
    const{
      options:i,
      ctx:s
    }
    =this;
    if(!i.display)return void(this.width=this.height=0);
    const r=i.labels,
    a=toFont(r.font),
    n=a.size,
    o=this._computeTitleHeight(),
    {
      boxWidth:l,
      itemHeight:c
    }
    =getBoxSize(r,n);
    let p,
    d;
    s.font=a.string,
    this.isHorizontal()?(p=this.maxWidth,d=this._fitRows(o,n,l,c)+10):(d=this.maxHeight,p=this._fitCols(o,a,l,c)+10),
    this.width=Math.min(p,i.maxWidth||this.maxWidth),
    this.height=Math.min(d,i.maxHeight||this.maxHeight)
  }
  _fitRows(i,s,r,a){
    const{
      ctx:n,
      maxWidth:o,
      options:{
        labels:{
          padding:l
        }
      }
    }
    =this,
    c=this.legendHitBoxes=[],
    p=this.lineWidths=[0],
    d=a+l;
    let u=i;
    n.textAlign="left",
    n.textBaseline="middle";
    let x=-1,
    g=-d;
    return this.legendItems.forEach((f,y)=>{
      const m=r+s/2+n.measureText(f.text).width;(y===0||p[p.length-1]+m+2*l>o)&&(u+=d,p[p.length-(y>0?0:1)]=0,g+=d,x++),c[y]={
        left:0,top:g,row:x,width:m,height:a
      },p[p.length-1]+=m+l
    }),
    u
  }
  _fitCols(i,s,r,a){
    const{
      ctx:n,
      maxHeight:o,
      options:{
        labels:{
          padding:l
        }
      }
    }
    =this,
    c=this.legendHitBoxes=[],
    p=this.columnSizes=[],
    d=o-i;
    let u=l,
    x=0,
    g=0,
    f=0,
    y=0;
    return this.legendItems.forEach((m,b)=>{
      const{
        itemWidth:E,itemHeight:_
      }
      =calculateItemSize(r,s,n,m,a);b>0&&g+_+2*l>d&&(u+=x+l,p.push({
        width:x,height:g
      }),f+=x+l,y++,x=g=0),c[b]={
        left:f,top:g,col:y,width:E,height:_
      },x=Math.max(x,E),g+=_+l
    }),
    u+=x,
    p.push({
      width:x,height:g
    }),
    u
  }
  adjustHitBoxes(){
    if(!this.options.display)return;
    const i=this._computeTitleHeight(),
    {
      legendHitBoxes:s,
      options:{
        align:r,
        labels:{
          padding:a
        },
        rtl:n
      }
    }
    =this,
    o=getRtlAdapter(n,this.left,this.width);
    if(this.isHorizontal()){
      let l=0,
      c=_alignStartEnd(r,this.left+a,this.right-this.lineWidths[l]);
      for(const p of s)l!==p.row&&(l=p.row,c=_alignStartEnd(r,this.left+a,this.right-this.lineWidths[l])),
      p.top+=this.top+i+a,
      p.left=o.leftForLtr(o.x(c),p.width),
      c+=p.width+a
    }
    else{
      let l=0,
      c=_alignStartEnd(r,this.top+i+a,this.bottom-this.columnSizes[l].height);
      for(const p of s)p.col!==l&&(l=p.col,c=_alignStartEnd(r,this.top+i+a,this.bottom-this.columnSizes[l].height)),
      p.top=c,
      p.left+=this.left+a,
      p.left=o.leftForLtr(o.x(p.left),p.width),
      c+=p.height+a
    }
  }
  isHorizontal(){
    return this.options.position==="top"||this.options.position==="bottom"
  }
  draw(){
    if(this.options.display){
      const i=this.ctx;
      clipArea(i,this),
      this._draw(),
      unclipArea(i)
    }
  }
  _draw(){
    const{
      options:i,
      columnSizes:s,
      lineWidths:r,
      ctx:a
    }
    =this,
    {
      align:n,
      labels:o
    }
    =i,
    l=defaults.color,
    c=getRtlAdapter(i.rtl,this.left,this.width),
    p=toFont(o.font),
    {
      padding:d
    }
    =o,
    u=p.size,
    x=u/2;
    let g;
    this.drawTitle(),
    a.textAlign=c.textAlign("left"),
    a.textBaseline="middle",
    a.lineWidth=.5,
    a.font=p.string;
    const{
      boxWidth:f,
      boxHeight:y,
      itemHeight:m
    }
    =getBoxSize(o,u),
    b=this.isHorizontal(),
    E=this._computeTitleHeight();
    g=b?{
      x:_alignStartEnd(n,this.left+d,this.right-r[0]),
      y:this.top+d+E,
      line:0
    }
    :{
      x:this.left+d,
      y:_alignStartEnd(n,this.top+E+d,this.bottom-s[0].height),
      line:0
    },
    overrideTextDirection(this.ctx,i.textDirection);
    const _=m+d;
    this.legendItems.forEach((k,P)=>{
      a.strokeStyle=k.fontColor,a.fillStyle=k.fontColor;const M=a.measureText(k.text).width,j=c.textAlign(k.textAlign||(k.textAlign=o.textAlign)),C=f+x+M;let D=g.x,R=g.y;if(c.setWidth(this.width),b?P>0&&D+C+d>this.right&&(R=g.y+=_,g.line++,D=g.x=_alignStartEnd(n,this.left+d,this.right-r[g.line])):P>0&&R+_>this.bottom&&(D=g.x=D+s[g.line].width+d,g.line++,R=g.y=_alignStartEnd(n,this.top+E+d,this.bottom-s[g.line].height)),(function(S,V,N){
        if(isNaN(f)||f<=0||isNaN(y)||y<0)return;a.save();const I=valueOrDefault(N.lineWidth,1);if(a.fillStyle=valueOrDefault(N.fillStyle,l),a.lineCap=valueOrDefault(N.lineCap,"butt"),a.lineDashOffset=valueOrDefault(N.lineDashOffset,0),a.lineJoin=valueOrDefault(N.lineJoin,"miter"),a.lineWidth=I,a.strokeStyle=valueOrDefault(N.strokeStyle,l),a.setLineDash(valueOrDefault(N.lineDash,[])),o.usePointStyle){
          const L={
            radius:y*Math.SQRT2/2,pointStyle:N.pointStyle,rotation:N.rotation,borderWidth:I
          },F=c.xPlus(S,f/2);drawPointLegend(a,L,F,V+x,o.pointStyleWidth&&f)
        }
        else{
          const L=V+Math.max((u-y)/2,0),F=c.leftForLtr(S,f),at=toTRBLCorners(N.borderRadius);a.beginPath(),Object.values(at).some(A=>A!==0)?addRoundedRectPath(a,{
            x:F,y:L,w:f,h:y,radius:at
          }):a.rect(F,L,f,y),a.fill(),I!==0&&a.stroke()
        }
        a.restore()
      })(c.x(D),R,k),D=_textX(j,D+f+x,b?D+C:this.right,i.rtl),(function(S,V,N){
        renderText(a,N.text,S,V+m/2,p,{
          strikethrough:N.hidden,textAlign:c.textAlign(N.textAlign)
        })
      })(c.x(D),R,k),b)g.x+=C+d;else if(typeof k.text!="string"){
        const S=p.lineHeight;g.y+=calculateLegendItemHeight(k,S)+d
      }
      else g.y+=_
    }),
    restoreTextDirection(this.ctx,i.textDirection)
  }
  drawTitle(){
    const i=this.options,
    s=i.title,
    r=toFont(s.font),
    a=toPadding(s.padding);
    if(!s.display)return;
    const n=getRtlAdapter(i.rtl,this.left,this.width),
    o=this.ctx,
    l=s.position,
    c=r.size/2,
    p=a.top+c;
    let d,
    u=this.left,
    x=this.width;
    if(this.isHorizontal())x=Math.max(...this.lineWidths),
    d=this.top+p,
    u=_alignStartEnd(i.align,u,this.right-x);
    else{
      const f=this.columnSizes.reduce((y,m)=>Math.max(y,m.height),0);
      d=p+_alignStartEnd(i.align,this.top,this.bottom-f-i.labels.padding-this._computeTitleHeight())
    }
    const g=_alignStartEnd(l,u,u+x);
    o.textAlign=n.textAlign(_toLeftRightCenter(l)),
    o.textBaseline="middle",
    o.strokeStyle=s.color,
    o.fillStyle=s.color,
    o.font=r.string,
    renderText(o,s.text,g,d,r)
  }
  _computeTitleHeight(){
    const i=this.options.title,
    s=toFont(i.font),
    r=toPadding(i.padding);
    return i.display?s.lineHeight+r.height:0
  }
  _getLegendItemAt(i,s){
    let r,
    a,
    n;
    if(_isBetween(i,this.left,this.right)&&_isBetween(s,this.top,this.bottom)){
      for(n=this.legendHitBoxes,r=0;r<n.length;++r)if(a=n[r],_isBetween(i,a.left,a.left+a.width)&&_isBetween(s,a.top,a.top+a.height))return this.legendItems[r]
    }
    return null
  }
  handleEvent(i){
    const s=this.options;
    if(!isListened(i.type,s))return;
    const r=this._getLegendItemAt(i.x,i.y);
    if(i.type==="mousemove"||i.type==="mouseout"){
      const a=this._hoveredItem,
      n=itemsEqual(a,r);
      a&&!n&&callback(s.onLeave,[i,a,this],this),
      this._hoveredItem=r,
      r&&!n&&callback(s.onHover,[i,r,this],this)
    }
    else r&&callback(s.onClick,[i,r,this],this)
  }
}
function calculateItemSize(e,i,s,r,a){
  return{
    itemWidth:calculateItemWidth(r,e,i,s),
    itemHeight:calculateItemHeight(a,r,i.lineHeight)
  }
}
function calculateItemWidth(e,i,s,r){
  let a=e.text;
  return a&&typeof a!="string"&&(a=a.reduce((n,o)=>n.length>o.length?n:o)),
  i+s.size/2+r.measureText(a).width
}
function calculateItemHeight(e,i,s){
  let r=e;
  return typeof i.text!="string"&&(r=calculateLegendItemHeight(i,s)),
  r
}
function calculateLegendItemHeight(e,i){
  return i*(e.text?e.text.length:0)
}
function isListened(e,i){
  return!(e!=="mousemove"&&e!=="mouseout"||!i.onHover&&!i.onLeave)||!(!i.onClick||e!=="click"&&e!=="mouseup")
}
var plugin_legend={
  id:"legend",
  _element:Legend,
  start(e,i,s){
    const r=e.legend=new Legend({
      ctx:e.ctx,options:s,chart:e
    });
    layouts.configure(e,r,s),
    layouts.addBox(e,r)
  },
  stop(e){
    layouts.removeBox(e,e.legend),
    delete e.legend
  },
  beforeUpdate(e,i,s){
    const r=e.legend;
    layouts.configure(e,r,s),
    r.options=s
  },
  afterUpdate(e){
    const i=e.legend;
    i.buildLabels(),
    i.adjustHitBoxes()
  },
  afterEvent(e,i){
    i.replay||e.legend.handleEvent(i.event)
  },
  defaults:{
    display:!0,
    position:"top",
    align:"center",
    fullSize:!0,
    reverse:!1,
    weight:1e3,
    onClick(e,i,s){
      const r=i.datasetIndex,
      a=s.chart;
      a.isDatasetVisible(r)?(a.hide(r),i.hidden=!0):(a.show(r),i.hidden=!1)
    },
    onHover:null,
    onLeave:null,
    labels:{
      color:e=>e.chart.options.color,
      boxWidth:40,
      padding:10,
      generateLabels(e){
        const i=e.data.datasets,
        {
          labels:{
            usePointStyle:s,
            pointStyle:r,
            textAlign:a,
            color:n,
            useBorderRadius:o,
            borderRadius:l
          }
        }
        =e.legend.options;
        return e._getSortedDatasetMetas().map(c=>{
          const p=c.controller.getStyle(s?0:void 0),d=toPadding(p.borderWidth);return{
            text:i[c.index].label,fillStyle:p.backgroundColor,fontColor:n,hidden:!c.visible,lineCap:p.borderCapStyle,lineDash:p.borderDash,lineDashOffset:p.borderDashOffset,lineJoin:p.borderJoinStyle,lineWidth:(d.width+d.height)/4,strokeStyle:p.borderColor,pointStyle:r||p.pointStyle,rotation:p.rotation,textAlign:a||p.textAlign,borderRadius:o&&(l||p.borderRadius),datasetIndex:c.index
          }
        },this)
      }
    },
    title:{
      color:e=>e.chart.options.color,
      display:!1,
      position:"center",
      text:""
    }
  },
  descriptors:{
    _scriptable:e=>!e.startsWith("on"),
    labels:{
      _scriptable:e=>!["generateLabels","filter","sort"].includes(e)
    }
  }
};
const positioners={
  average(e){
    if(!e.length)return!1;
    let i,
    s,
    r=new Set,
    a=0,
    n=0;
    for(i=0,s=e.length;i<s;++i){
      const o=e[i].element;
      if(o&&o.hasValue()){
        const l=o.tooltipPosition();
        r.add(l.x),
        a+=l.y,
        ++n
      }
    }
    return n===0||r.size===0?!1:{
      x:[...r].reduce((o,l)=>o+l)/r.size,
      y:a/n
    }
  },
  nearest(e,i){
    if(!e.length)return!1;
    let s,
    r,
    a,
    n=i.x,
    o=i.y,
    l=Number.POSITIVE_INFINITY;
    for(s=0,r=e.length;s<r;++s){
      const c=e[s].element;
      if(c&&c.hasValue()){
        const p=distanceBetweenPoints(i,c.getCenterPoint());
        p<l&&(l=p,a=c)
      }
    }
    if(a){
      const c=a.tooltipPosition();
      n=c.x,
      o=c.y
    }
    return{
      x:n,
      y:o
    }
  }
};
function pushOrConcat(e,i){
  return i&&(isArray(i)?Array.prototype.push.apply(e,i):e.push(i)),
  e
}
function splitNewlines(e){
  return(typeof e=="string"||e instanceof String)&&e.indexOf(`
`)>-1?e.split(`
`):e
}
function createTooltipItem(e,i){
  const{
    element:s,
    datasetIndex:r,
    index:a
  }
  =i,
  n=e.getDatasetMeta(r).controller,
  {
    label:o,
    value:l
  }
  =n.getLabelAndValue(a);
  return{
    chart:e,
    label:o,
    parsed:n.getParsed(a),
    raw:e.data.datasets[r].data[a],
    formattedValue:l,
    dataset:n.getDataset(),
    dataIndex:a,
    datasetIndex:r,
    element:s
  }
}
function getTooltipSize(e,i){
  const s=e.chart.ctx,
  {
    body:r,
    footer:a,
    title:n
  }
  =e,
  {
    boxWidth:o,
    boxHeight:l
  }
  =i,
  c=toFont(i.bodyFont),
  p=toFont(i.titleFont),
  d=toFont(i.footerFont),
  u=n.length,
  x=a.length,
  g=r.length,
  f=toPadding(i.padding);
  let y=f.height,
  m=0,
  b=r.reduce((k,P)=>k+P.before.length+P.lines.length+P.after.length,0);
  b+=e.beforeBody.length+e.afterBody.length,
  u&&(y+=u*p.lineHeight+(u-1)*i.titleSpacing+i.titleMarginBottom),
  b&&(y+=g*(i.displayColors?Math.max(l,c.lineHeight):c.lineHeight)+(b-g)*c.lineHeight+(b-1)*i.bodySpacing),
  x&&(y+=i.footerMarginTop+x*d.lineHeight+(x-1)*i.footerSpacing);
  let E=0;
  const _=function(k){
    m=Math.max(m,s.measureText(k).width+E)
  };
  return s.save(),
  s.font=p.string,
  each(e.title,_),
  s.font=c.string,
  each(e.beforeBody.concat(e.afterBody),_),
  E=i.displayColors?o+2+i.boxPadding:0,
  each(r,k=>{
    each(k.before,_),each(k.lines,_),each(k.after,_)
  }),
  E=0,
  s.font=d.string,
  each(e.footer,_),
  s.restore(),
  m+=f.width,
  {
    width:m,
    height:y
  }
}
function determineYAlign(e,i){
  const{
    y:s,
    height:r
  }
  =i;
  return s<r/2?"top":s>e.height-r/2?"bottom":"center"
}
function doesNotFitWithAlign(e,i,s,r){
  const{
    x:a,
    width:n
  }
  =r,
  o=s.caretSize+s.caretPadding;
  return e==="left"&&a+n+o>i.width||e==="right"&&a-n-o<0||void 0
}
function determineXAlign(e,i,s,r){
  const{
    x:a,
    width:n
  }
  =s,
  {
    width:o,
    chartArea:{
      left:l,
      right:c
    }
  }
  =e;
  let p="center";
  return r==="center"?p=a<=(l+c)/2?"left":"right":a<=n/2?p="left":a>=o-n/2&&(p="right"),
  doesNotFitWithAlign(p,e,i,s)&&(p="center"),
  p
}
function determineAlignment(e,i,s){
  const r=s.yAlign||i.yAlign||determineYAlign(e,s);
  return{
    xAlign:s.xAlign||i.xAlign||determineXAlign(e,i,s,r),
    yAlign:r
  }
}
function alignX(e,i){
  let{
    x:s,
    width:r
  }
  =e;
  return i==="right"?s-=r:i==="center"&&(s-=r/2),
  s
}
function alignY(e,i,s){
  let{
    y:r,
    height:a
  }
  =e;
  return i==="top"?r+=s:r-=i==="bottom"?a+s:a/2,
  r
}
function getBackgroundPoint(e,i,s,r){
  const{
    caretSize:a,
    caretPadding:n,
    cornerRadius:o
  }
  =e,
  {
    xAlign:l,
    yAlign:c
  }
  =s,
  p=a+n,
  {
    topLeft:d,
    topRight:u,
    bottomLeft:x,
    bottomRight:g
  }
  =toTRBLCorners(o);
  let f=alignX(i,l);
  const y=alignY(i,c,p);
  return c==="center"?l==="left"?f+=p:l==="right"&&(f-=p):l==="left"?f-=Math.max(d,x)+a:l==="right"&&(f+=Math.max(u,g)+a),
  {
    x:_limitValue(f,0,r.width-i.width),
    y:_limitValue(y,0,r.height-i.height)
  }
}
function getAlignedX(e,i,s){
  const r=toPadding(s.padding);
  return i==="center"?e.x+e.width/2:i==="right"?e.x+e.width-r.right:e.x+r.left
}
function getBeforeAfterBodyLines(e){
  return pushOrConcat([],splitNewlines(e))
}
function createTooltipContext(e,i,s){
  return createContext(e,{
    tooltip:i,tooltipItems:s,type:"tooltip"
  })
}
function overrideCallbacks(e,i){
  const s=i&&i.dataset&&i.dataset.tooltip&&i.dataset.tooltip.callbacks;
  return s?e.override(s):e
}
const defaultCallbacks={
  beforeTitle:noop,
  title(e){
    if(e.length>0){
      const i=e[0],
      s=i.chart.data.labels,
      r=s?s.length:0;
      if(this&&this.options&&this.options.mode==="dataset")return i.dataset.label||"";
      if(i.label)return i.label;
      if(r>0&&i.dataIndex<r)return s[i.dataIndex]
    }
    return""
  },
  afterTitle:noop,
  beforeBody:noop,
  beforeLabel:noop,
  label(e){
    if(this&&this.options&&this.options.mode==="dataset")return e.label+": "+e.formattedValue||e.formattedValue;
    let i=e.dataset.label||"";
    i&&(i+=": ");
    const s=e.formattedValue;
    return isNullOrUndef(s)||(i+=s),
    i
  },
  labelColor(e){
    const i=e.chart.getDatasetMeta(e.datasetIndex).controller.getStyle(e.dataIndex);
    return{
      borderColor:i.borderColor,
      backgroundColor:i.backgroundColor,
      borderWidth:i.borderWidth,
      borderDash:i.borderDash,
      borderDashOffset:i.borderDashOffset,
      borderRadius:0
    }
  },
  labelTextColor(){
    return this.options.bodyColor
  },
  labelPointStyle(e){
    const i=e.chart.getDatasetMeta(e.datasetIndex).controller.getStyle(e.dataIndex);
    return{
      pointStyle:i.pointStyle,
      rotation:i.rotation
    }
  },
  afterLabel:noop,
  afterBody:noop,
  beforeFooter:noop,
  footer:noop,
  afterFooter:noop
};
function invokeCallbackWithFallback(e,i,s,r){
  const a=e[i].call(s,r);
  return a===void 0?defaultCallbacks[i].call(s,r):a
}
class Tooltip extends Element{
  static positioners=positioners;
  constructor(i){
    super(),
    this.opacity=0,
    this._active=[],
    this._eventPosition=void 0,
    this._size=void 0,
    this._cachedAnimations=void 0,
    this._tooltipItems=[],
    this.$animations=void 0,
    this.$context=void 0,
    this.chart=i.chart,
    this.options=i.options,
    this.dataPoints=void 0,
    this.title=void 0,
    this.beforeBody=void 0,
    this.body=void 0,
    this.afterBody=void 0,
    this.footer=void 0,
    this.xAlign=void 0,
    this.yAlign=void 0,
    this.x=void 0,
    this.y=void 0,
    this.height=void 0,
    this.width=void 0,
    this.caretX=void 0,
    this.caretY=void 0,
    this.labelColors=void 0,
    this.labelPointStyles=void 0,
    this.labelTextColors=void 0
  }
  initialize(i){
    this.options=i,
    this._cachedAnimations=void 0,
    this.$context=void 0
  }
  _resolveAnimations(){
    const i=this._cachedAnimations;
    if(i)return i;
    const s=this.chart,
    r=this.options.setContext(this.getContext()),
    a=r.enabled&&s.options.animation&&r.animations,
    n=new Animations(this.chart,a);
    return a._cacheable&&(this._cachedAnimations=Object.freeze(n)),
    n
  }
  getContext(){
    return this.$context||(this.$context=createTooltipContext(this.chart.getContext(),this,this._tooltipItems))
  }
  getTitle(i,s){
    const{
      callbacks:r
    }
    =s,
    a=invokeCallbackWithFallback(r,"beforeTitle",this,i),
    n=invokeCallbackWithFallback(r,"title",this,i),
    o=invokeCallbackWithFallback(r,"afterTitle",this,i);
    let l=[];
    return l=pushOrConcat(l,splitNewlines(a)),
    l=pushOrConcat(l,splitNewlines(n)),
    l=pushOrConcat(l,splitNewlines(o)),
    l
  }
  getBeforeBody(i,s){
    return getBeforeAfterBodyLines(invokeCallbackWithFallback(s.callbacks,"beforeBody",this,i))
  }
  getBody(i,s){
    const{
      callbacks:r
    }
    =s,
    a=[];
    return each(i,n=>{
      const o={
        before:[],lines:[],after:[]
      },l=overrideCallbacks(r,n);pushOrConcat(o.before,splitNewlines(invokeCallbackWithFallback(l,"beforeLabel",this,n))),pushOrConcat(o.lines,invokeCallbackWithFallback(l,"label",this,n)),pushOrConcat(o.after,splitNewlines(invokeCallbackWithFallback(l,"afterLabel",this,n))),a.push(o)
    }),
    a
  }
  getAfterBody(i,s){
    return getBeforeAfterBodyLines(invokeCallbackWithFallback(s.callbacks,"afterBody",this,i))
  }
  getFooter(i,s){
    const{
      callbacks:r
    }
    =s,
    a=invokeCallbackWithFallback(r,"beforeFooter",this,i),
    n=invokeCallbackWithFallback(r,"footer",this,i),
    o=invokeCallbackWithFallback(r,"afterFooter",this,i);
    let l=[];
    return l=pushOrConcat(l,splitNewlines(a)),
    l=pushOrConcat(l,splitNewlines(n)),
    l=pushOrConcat(l,splitNewlines(o)),
    l
  }
  _createItems(i){
    const s=this._active,
    r=this.chart.data,
    a=[],
    n=[],
    o=[];
    let l,
    c,
    p=[];
    for(l=0,c=s.length;l<c;++l)p.push(createTooltipItem(this.chart,s[l]));
    return i.filter&&(p=p.filter((d,u,x)=>i.filter(d,u,x,r))),
    i.itemSort&&(p=p.sort((d,u)=>i.itemSort(d,u,r))),
    each(p,d=>{
      const u=overrideCallbacks(i.callbacks,d);a.push(invokeCallbackWithFallback(u,"labelColor",this,d)),n.push(invokeCallbackWithFallback(u,"labelPointStyle",this,d)),o.push(invokeCallbackWithFallback(u,"labelTextColor",this,d))
    }),
    this.labelColors=a,
    this.labelPointStyles=n,
    this.labelTextColors=o,
    this.dataPoints=p,
    p
  }
  update(i,s){
    const r=this.options.setContext(this.getContext()),
    a=this._active;
    let n,
    o=[];
    if(a.length){
      const l=positioners[r.position].call(this,a,this._eventPosition);
      o=this._createItems(r),
      this.title=this.getTitle(o,r),
      this.beforeBody=this.getBeforeBody(o,r),
      this.body=this.getBody(o,r),
      this.afterBody=this.getAfterBody(o,r),
      this.footer=this.getFooter(o,r);
      const c=this._size=getTooltipSize(this,r),
      p=Object.assign({
        
      },l,c),
      d=determineAlignment(this.chart,r,p),
      u=getBackgroundPoint(r,p,d,this.chart);
      this.xAlign=d.xAlign,
      this.yAlign=d.yAlign,
      n={
        opacity:1,
        x:u.x,
        y:u.y,
        width:c.width,
        height:c.height,
        caretX:l.x,
        caretY:l.y
      }
    }
    else this.opacity!==0&&(n={
      opacity:0
    });
    this._tooltipItems=o,
    this.$context=void 0,
    n&&this._resolveAnimations().update(this,n),
    i&&r.external&&r.external.call(this,{
      chart:this.chart,tooltip:this,replay:s
    })
  }
  drawCaret(i,s,r,a){
    const n=this.getCaretPosition(i,r,a);
    s.lineTo(n.x1,n.y1),
    s.lineTo(n.x2,n.y2),
    s.lineTo(n.x3,n.y3)
  }
  getCaretPosition(i,s,r){
    const{
      xAlign:a,
      yAlign:n
    }
    =this,
    {
      caretSize:o,
      cornerRadius:l
    }
    =r,
    {
      topLeft:c,
      topRight:p,
      bottomLeft:d,
      bottomRight:u
    }
    =toTRBLCorners(l),
    {
      x,
      y:g
    }
    =i,
    {
      width:f,
      height:y
    }
    =s;
    let m,
    b,
    E,
    _,
    k,
    P;
    return n==="center"?(k=g+y/2,a==="left"?(m=x,b=m-o,_=k+o,P=k-o):(m=x+f,b=m+o,_=k-o,P=k+o),E=m):(b=a==="left"?x+Math.max(c,d)+o:a==="right"?x+f-Math.max(p,u)-o:this.caretX,n==="top"?(_=g,k=_-o,m=b-o,E=b+o):(_=g+y,k=_+o,m=b+o,E=b-o),P=_),
    {
      x1:m,
      x2:b,
      x3:E,
      y1:_,
      y2:k,
      y3:P
    }
  }
  drawTitle(i,s,r){
    const a=this.title,
    n=a.length;
    let o,
    l,
    c;
    if(n){
      const p=getRtlAdapter(r.rtl,this.x,this.width);
      for(i.x=getAlignedX(this,r.titleAlign,r),s.textAlign=p.textAlign(r.titleAlign),s.textBaseline="middle",o=toFont(r.titleFont),l=r.titleSpacing,s.fillStyle=r.titleColor,s.font=o.string,c=0;c<n;++c)s.fillText(a[c],p.x(i.x),i.y+o.lineHeight/2),
      i.y+=o.lineHeight+l,
      c+1===n&&(i.y+=r.titleMarginBottom-l)
    }
  }
  _drawColorBox(i,s,r,a,n){
    const o=this.labelColors[r],
    l=this.labelPointStyles[r],
    {
      boxHeight:c,
      boxWidth:p
    }
    =n,
    d=toFont(n.bodyFont),
    u=getAlignedX(this,"left",n),
    x=a.x(u),
    g=c<d.lineHeight?(d.lineHeight-c)/2:0,
    f=s.y+g;
    if(n.usePointStyle){
      const y={
        radius:Math.min(p,c)/2,
        pointStyle:l.pointStyle,
        rotation:l.rotation,
        borderWidth:1
      },
      m=a.leftForLtr(x,p)+p/2,
      b=f+c/2;
      i.strokeStyle=n.multiKeyBackground,
      i.fillStyle=n.multiKeyBackground,
      drawPoint(i,y,m,b),
      i.strokeStyle=o.borderColor,
      i.fillStyle=o.backgroundColor,
      drawPoint(i,y,m,b)
    }
    else{
      i.lineWidth=isObject(o.borderWidth)?Math.max(...Object.values(o.borderWidth)):o.borderWidth||1,
      i.strokeStyle=o.borderColor,
      i.setLineDash(o.borderDash||[]),
      i.lineDashOffset=o.borderDashOffset||0;
      const y=a.leftForLtr(x,p),
      m=a.leftForLtr(a.xPlus(x,1),p-2),
      b=toTRBLCorners(o.borderRadius);
      Object.values(b).some(E=>E!==0)?(i.beginPath(),i.fillStyle=n.multiKeyBackground,addRoundedRectPath(i,{
        x:y,y:f,w:p,h:c,radius:b
      }),i.fill(),i.stroke(),i.fillStyle=o.backgroundColor,i.beginPath(),addRoundedRectPath(i,{
        x:m,y:f+1,w:p-2,h:c-2,radius:b
      }),i.fill()):(i.fillStyle=n.multiKeyBackground,i.fillRect(y,f,p,c),i.strokeRect(y,f,p,c),i.fillStyle=o.backgroundColor,i.fillRect(m,f+1,p-2,c-2))
    }
    i.fillStyle=this.labelTextColors[r]
  }
  drawBody(i,s,r){
    const{
      body:a
    }
    =this,
    {
      bodySpacing:n,
      bodyAlign:o,
      displayColors:l,
      boxHeight:c,
      boxWidth:p,
      boxPadding:d
    }
    =r,
    u=toFont(r.bodyFont);
    let x=u.lineHeight,
    g=0;
    const f=getRtlAdapter(r.rtl,this.x,this.width),
    y=function(C){
      s.fillText(C,f.x(i.x+g),i.y+x/2),
      i.y+=x+n
    },
    m=f.textAlign(o);
    let b,
    E,
    _,
    k,
    P,
    M,
    j;
    for(s.textAlign=o,s.textBaseline="middle",s.font=u.string,i.x=getAlignedX(this,m,r),s.fillStyle=r.bodyColor,each(this.beforeBody,y),g=l&&m!=="right"?o==="center"?p/2+d:p+2+d:0,k=0,M=a.length;k<M;++k){
      for(b=a[k],E=this.labelTextColors[k],s.fillStyle=E,each(b.before,y),_=b.lines,l&&_.length&&(this._drawColorBox(s,i,k,f,r),x=Math.max(u.lineHeight,c)),P=0,j=_.length;P<j;++P)y(_[P]),
      x=u.lineHeight;
      each(b.after,y)
    }
    g=0,
    x=u.lineHeight,
    each(this.afterBody,y),
    i.y-=n
  }
  drawFooter(i,s,r){
    const a=this.footer,
    n=a.length;
    let o,
    l;
    if(n){
      const c=getRtlAdapter(r.rtl,this.x,this.width);
      for(i.x=getAlignedX(this,r.footerAlign,r),i.y+=r.footerMarginTop,s.textAlign=c.textAlign(r.footerAlign),s.textBaseline="middle",o=toFont(r.footerFont),s.fillStyle=r.footerColor,s.font=o.string,l=0;l<n;++l)s.fillText(a[l],c.x(i.x),i.y+o.lineHeight/2),
      i.y+=o.lineHeight+r.footerSpacing
    }
  }
  drawBackground(i,s,r,a){
    const{
      xAlign:n,
      yAlign:o
    }
    =this,
    {
      x:l,
      y:c
    }
    =i,
    {
      width:p,
      height:d
    }
    =r,
    {
      topLeft:u,
      topRight:x,
      bottomLeft:g,
      bottomRight:f
    }
    =toTRBLCorners(a.cornerRadius);
    s.fillStyle=a.backgroundColor,
    s.strokeStyle=a.borderColor,
    s.lineWidth=a.borderWidth,
    s.beginPath(),
    s.moveTo(l+u,c),
    o==="top"&&this.drawCaret(i,s,r,a),
    s.lineTo(l+p-x,c),
    s.quadraticCurveTo(l+p,c,l+p,c+x),
    o==="center"&&n==="right"&&this.drawCaret(i,s,r,a),
    s.lineTo(l+p,c+d-f),
    s.quadraticCurveTo(l+p,c+d,l+p-f,c+d),
    o==="bottom"&&this.drawCaret(i,s,r,a),
    s.lineTo(l+g,c+d),
    s.quadraticCurveTo(l,c+d,l,c+d-g),
    o==="center"&&n==="left"&&this.drawCaret(i,s,r,a),
    s.lineTo(l,c+u),
    s.quadraticCurveTo(l,c,l+u,c),
    s.closePath(),
    s.fill(),
    a.borderWidth>0&&s.stroke()
  }
  _updateAnimationTarget(i){
    const s=this.chart,
    r=this.$animations,
    a=r&&r.x,
    n=r&&r.y;
    if(a||n){
      const o=positioners[i.position].call(this,this._active,this._eventPosition);
      if(!o)return;
      const l=this._size=getTooltipSize(this,i),
      c=Object.assign({
        
      },o,this._size),
      p=determineAlignment(s,i,c),
      d=getBackgroundPoint(i,c,p,s);
      a._to===d.x&&n._to===d.y||(this.xAlign=p.xAlign,this.yAlign=p.yAlign,this.width=l.width,this.height=l.height,this.caretX=o.x,this.caretY=o.y,this._resolveAnimations().update(this,d))
    }
  }
  _willRender(){
    return!!this.opacity
  }
  draw(i){
    const s=this.options.setContext(this.getContext());
    let r=this.opacity;
    if(!r)return;
    this._updateAnimationTarget(s);
    const a={
      width:this.width,
      height:this.height
    },
    n={
      x:this.x,
      y:this.y
    };
    r=Math.abs(r)<.001?0:r;
    const o=toPadding(s.padding),
    l=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;
    s.enabled&&l&&(i.save(),i.globalAlpha=r,this.drawBackground(n,i,a,s),overrideTextDirection(i,s.textDirection),n.y+=o.top,this.drawTitle(n,i,s),this.drawBody(n,i,s),this.drawFooter(n,i,s),restoreTextDirection(i,s.textDirection),i.restore())
  }
  getActiveElements(){
    return this._active||[]
  }
  setActiveElements(i,s){
    const r=this._active,
    a=i.map(({
      datasetIndex:l,index:c
    })=>{
      const p=this.chart.getDatasetMeta(l);if(!p)throw new Error("Cannot find a dataset at index "+l);return{
        datasetIndex:l,element:p.data[c],index:c
      }
    }),
    n=!_elementsEqual(r,a),
    o=this._positionChanged(a,s);
    (n||o)&&(this._active=a,this._eventPosition=s,this._ignoreReplayEvents=!0,this.update(!0))
  }
  handleEvent(i,s,r=!0){
    if(s&&this._ignoreReplayEvents)return!1;
    this._ignoreReplayEvents=!1;
    const a=this.options,
    n=this._active||[],
    o=this._getActiveElements(i,n,s,r),
    l=this._positionChanged(o,i),
    c=s||!_elementsEqual(o,n)||l;
    return c&&(this._active=o,(a.enabled||a.external)&&(this._eventPosition={
      x:i.x,y:i.y
    },this.update(!0,s))),
    c
  }
  _getActiveElements(i,s,r,a){
    const n=this.options;
    if(i.type==="mouseout")return[];
    if(!a)return s.filter(l=>this.chart.data.datasets[l.datasetIndex]&&this.chart.getDatasetMeta(l.datasetIndex).controller.getParsed(l.index)!==void 0);
    const o=this.chart.getElementsAtEventForMode(i,n.mode,n,r);
    return n.reverse&&o.reverse(),
    o
  }
  _positionChanged(i,s){
    const{
      caretX:r,
      caretY:a,
      options:n
    }
    =this,
    o=positioners[n.position].call(this,i,s);
    return o!==!1&&(r!==o.x||a!==o.y)
  }
}
var plugin_tooltip={
  id:"tooltip",
  _element:Tooltip,
  positioners,
  afterInit(e,i,s){
    s&&(e.tooltip=new Tooltip({
      chart:e,options:s
    }))
  },
  beforeUpdate(e,i,s){
    e.tooltip&&e.tooltip.initialize(s)
  },
  reset(e,i,s){
    e.tooltip&&e.tooltip.initialize(s)
  },
  afterDraw(e){
    const i=e.tooltip;
    if(i&&i._willRender()){
      const s={
        tooltip:i
      };
      if(e.notifyPlugins("beforeTooltipDraw",{
        ...s,cancelable:!0
      })===!1)return;
      i.draw(e.ctx),
      e.notifyPlugins("afterTooltipDraw",s)
    }
  },
  afterEvent(e,i){
    if(e.tooltip){
      const s=i.replay;
      e.tooltip.handleEvent(i.event,s,i.inChartArea)&&(i.changed=!0)
    }
  },
  defaults:{
    enabled:!0,
    external:null,
    position:"average",
    backgroundColor:"rgba(0,0,0,0.8)",
    titleColor:"#fff",
    titleFont:{
      weight:"bold"
    },
    titleSpacing:2,
    titleMarginBottom:6,
    titleAlign:"left",
    bodyColor:"#fff",
    bodySpacing:2,
    bodyFont:{
      
    },
    bodyAlign:"left",
    footerColor:"#fff",
    footerSpacing:2,
    footerMarginTop:6,
    footerFont:{
      weight:"bold"
    },
    footerAlign:"left",
    padding:6,
    caretPadding:2,
    caretSize:5,
    cornerRadius:6,
    boxHeight:(e,i)=>i.bodyFont.size,
    boxWidth:(e,i)=>i.bodyFont.size,
    multiKeyBackground:"#fff",
    displayColors:!0,
    boxPadding:0,
    borderColor:"rgba(0,0,0,0)",
    borderWidth:0,
    animation:{
      duration:400,
      easing:"easeOutQuart"
    },
    animations:{
      numbers:{
        type:"number",
        properties:["x","y","width","height","caretX","caretY"]
      },
      opacity:{
        easing:"linear",
        duration:200
      }
    },
    callbacks:defaultCallbacks
  },
  defaultRoutes:{
    bodyFont:"font",
    footerFont:"font",
    titleFont:"font"
  },
  descriptors:{
    _scriptable:e=>e!=="filter"&&e!=="itemSort"&&e!=="external",
    _indexable:!1,
    callbacks:{
      _scriptable:!1,
      _indexable:!1
    },
    animation:{
      _fallback:!1
    },
    animations:{
      _fallback:"animation"
    }
  },
  additionalOptionScopes:["interaction"]
};
const addIfString=(e,i,s,r)=>(typeof i=="string"?(s=e.push(i)-1,r.unshift({
  index:s,label:i
})):isNaN(i)&&(s=null),s);
function findOrAddLabel(e,i,s,r){
  const a=e.indexOf(i);
  return a===-1?addIfString(e,i,s,r):a!==e.lastIndexOf(i)?s:a
}
const validIndex=(e,i)=>e===null?null:_limitValue(Math.round(e),0,i);
function _getLabelForValue(e){
  const i=this.getLabels();
  return e>=0&&e<i.length?i[e]:e
}
class CategoryScale extends Scale{
  static id="category";
  static defaults={
    ticks:{
      callback:_getLabelForValue
    }
  };
  constructor(i){
    super(i),
    this._startValue=void 0,
    this._valueRange=0,
    this._addedLabels=[]
  }
  init(i){
    const s=this._addedLabels;
    if(s.length){
      const r=this.getLabels();
      for(const{
        index:a,label:n
      }
      of s)r[a]===n&&r.splice(a,1);
      this._addedLabels=[]
    }
    super.init(i)
  }
  parse(i,s){
    if(isNullOrUndef(i))return null;
    const r=this.getLabels();
    return s=isFinite(s)&&r[s]===i?s:findOrAddLabel(r,i,valueOrDefault(s,i),this._addedLabels),
    validIndex(s,r.length-1)
  }
  determineDataLimits(){
    const{
      minDefined:i,
      maxDefined:s
    }
    =this.getUserBounds();
    let{
      min:r,
      max:a
    }
    =this.getMinMax(!0);
    this.options.bounds==="ticks"&&(i||(r=0),s||(a=this.getLabels().length-1)),
    this.min=r,
    this.max=a
  }
  buildTicks(){
    const i=this.min,
    s=this.max,
    r=this.options.offset,
    a=[];
    let n=this.getLabels();
    n=i===0&&s===n.length-1?n:n.slice(i,s+1),
    this._valueRange=Math.max(n.length-(r?0:1),1),
    this._startValue=this.min-(r?.5:0);
    for(let o=i;o<=s;o++)a.push({
      value:o
    });
    return a
  }
  getLabelForValue(i){
    return _getLabelForValue.call(this,i)
  }
  configure(){
    super.configure(),
    this.isHorizontal()||(this._reversePixels=!this._reversePixels)
  }
  getPixelForValue(i){
    return typeof i!="number"&&(i=this.parse(i)),
    i===null?NaN:this.getPixelForDecimal((i-this._startValue)/this._valueRange)
  }
  getPixelForTick(i){
    const s=this.ticks;
    return i<0||i>s.length-1?null:this.getPixelForValue(s[i].value)
  }
  getValueForPixel(i){
    return Math.round(this._startValue+this.getDecimalForPixel(i)*this._valueRange)
  }
  getBasePixel(){
    return this.bottom
  }
}
function generateTicks$1(e,i){
  const s=[],
  {
    bounds:r,
    step:a,
    min:n,
    max:o,
    precision:l,
    count:c,
    maxTicks:p,
    maxDigits:d,
    includeBounds:u
  }
  =e,
  x=a||1,
  g=p-1,
  {
    min:f,
    max:y
  }
  =i,
  m=!isNullOrUndef(n),
  b=!isNullOrUndef(o),
  E=!isNullOrUndef(c),
  _=(y-f)/(d+1);
  let k,
  P,
  M,
  j,
  C=niceNum((y-f)/g/x)*x;
  if(C<1e-14&&!m&&!b)return[{
    value:f
  },{
    value:y
  }];
  j=Math.ceil(y/C)-Math.floor(f/C),
  j>g&&(C=niceNum(j*C/g/x)*x),
  isNullOrUndef(l)||(k=Math.pow(10,l),C=Math.ceil(C*k)/k),
  r==="ticks"?(P=Math.floor(f/C)*C,M=Math.ceil(y/C)*C):(P=f,M=y),
  m&&b&&a&&almostWhole((o-n)/a,C/1e3)?(j=Math.round(Math.min((o-n)/C,p)),C=(o-n)/j,P=n,M=o):E?(P=m?n:P,M=b?o:M,j=c-1,C=(M-P)/j):(j=(M-P)/C,j=almostEquals(j,Math.round(j),C/1e3)?Math.round(j):Math.ceil(j));
  const D=Math.max(_decimalPlaces(C),_decimalPlaces(P));
  k=Math.pow(10,isNullOrUndef(l)?D:l),
  P=Math.round(P*k)/k,
  M=Math.round(M*k)/k;
  let R=0;
  for(m&&(u&&P!==n?(s.push({
    value:n
  }),P<n&&R++,almostEquals(Math.round((P+R*C)*k)/k,n,relativeLabelSize(n,_,e))&&R++):P<n&&R++);R<j;++R){
    const S=Math.round((P+R*C)*k)/k;
    if(b&&S>o)break;
    s.push({
      value:S
    })
  }
  return b&&u&&M!==o?s.length&&almostEquals(s[s.length-1].value,o,relativeLabelSize(o,_,e))?s[s.length-1].value=o:s.push({
    value:o
  }):b&&M!==o||s.push({
    value:M
  }),
  s
}
function relativeLabelSize(e,i,{
  horizontal:s,minRotation:r
}){
  const a=toRadians(r),
  n=(s?Math.sin(a):Math.cos(a))||.001,
  o=.75*i*(""+e).length;
  return Math.min(i/n,o)
}
class LinearScaleBase extends Scale{
  constructor(i){
    super(i),
    this.start=void 0,
    this.end=void 0,
    this._startValue=void 0,
    this._endValue=void 0,
    this._valueRange=0
  }
  parse(i,s){
    return isNullOrUndef(i)||(typeof i=="number"||i instanceof Number)&&!isFinite(+i)?null:+i
  }
  handleTickRangeOptions(){
    const{
      beginAtZero:i
    }
    =this.options,
    {
      minDefined:s,
      maxDefined:r
    }
    =this.getUserBounds();
    let{
      min:a,
      max:n
    }
    =this;
    const o=c=>a=s?a:c,
    l=c=>n=r?n:c;
    if(i){
      const c=sign(a),
      p=sign(n);
      c<0&&p<0?l(0):c>0&&p>0&&o(0)
    }
    if(a===n){
      let c=n===0?1:Math.abs(.05*n);
      l(n+c),
      i||o(a-c)
    }
    this.min=a,
    this.max=n
  }
  getTickLimit(){
    const i=this.options.ticks;
    let s,
    {
      maxTicksLimit:r,
      stepSize:a
    }
    =i;
    return a?(s=Math.ceil(this.max/a)-Math.floor(this.min/a)+1,s>1e3&&(s=1e3)):(s=this.computeTickLimit(),r=r||11),
    r&&(s=Math.min(r,s)),
    s
  }
  computeTickLimit(){
    return Number.POSITIVE_INFINITY
  }
  buildTicks(){
    const i=this.options,
    s=i.ticks;
    let r=this.getTickLimit();
    r=Math.max(2,r);
    const a=generateTicks$1({
      maxTicks:r,bounds:i.bounds,min:i.min,max:i.max,precision:s.precision,step:s.stepSize,count:s.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:s.minRotation||0,includeBounds:s.includeBounds!==!1
    },this._range||this);
    return i.bounds==="ticks"&&_setMinAndMaxByKey(a,this,"value"),
    i.reverse?(a.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),
    a
  }
  configure(){
    const i=this.ticks;
    let s=this.min,
    r=this.max;
    if(super.configure(),this.options.offset&&i.length){
      const a=(r-s)/Math.max(i.length-1,1)/2;
      s-=a,
      r+=a
    }
    this._startValue=s,
    this._endValue=r,
    this._valueRange=r-s
  }
  getLabelForValue(i){
    return formatNumber(i,this.chart.options.locale,this.options.ticks.format)
  }
}
class LinearScale extends LinearScaleBase{
  static id="linear";
  static defaults={
    ticks:{
      callback:Ticks.formatters.numeric
    }
  };
  determineDataLimits(){
    const{
      min:i,
      max:s
    }
    =this.getMinMax(!0);
    this.min=isNumberFinite(i)?i:0,
    this.max=isNumberFinite(s)?s:1,
    this.handleTickRangeOptions()
  }
  computeTickLimit(){
    const i=this.isHorizontal(),
    s=i?this.width:this.height,
    r=toRadians(this.options.ticks.minRotation),
    a=(i?Math.sin(r):Math.cos(r))||.001,
    n=this._resolveTickFontOptions(0);
    return Math.ceil(s/Math.min(40,n.lineHeight/a))
  }
  getPixelForValue(i){
    return i===null?NaN:this.getPixelForDecimal((i-this._startValue)/this._valueRange)
  }
  getValueForPixel(i){
    return this._startValue+this.getDecimalForPixel(i)*this._valueRange
  }
}
const INTERVALS={
  millisecond:{
    common:!0,
    size:1,
    steps:1e3
  },
  second:{
    common:!0,
    size:1e3,
    steps:60
  },
  minute:{
    common:!0,
    size:6e4,
    steps:60
  },
  hour:{
    common:!0,
    size:36e5,
    steps:24
  },
  day:{
    common:!0,
    size:864e5,
    steps:30
  },
  week:{
    common:!1,
    size:6048e5,
    steps:4
  },
  month:{
    common:!0,
    size:2628e6,
    steps:12
  },
  quarter:{
    common:!1,
    size:7884e6,
    steps:4
  },
  year:{
    common:!0,
    size:3154e7
  }
},
UNITS=Object.keys(INTERVALS);
function sorter(e,i){
  return e-i
}
function parse(e,i){
  if(isNullOrUndef(i))return null;
  const s=e._adapter,
  {
    parser:r,
    round:a,
    isoWeekday:n
  }
  =e._parseOpts;
  let o=i;
  return typeof r=="function"&&(o=r(o)),
  isNumberFinite(o)||(o=typeof r=="string"?s.parse(o,r):s.parse(o)),
  o===null?null:(a&&(o=a!=="week"||!isNumber(n)&&n!==!0?s.startOf(o,a):s.startOf(o,"isoWeek",n)),+o)
}
function determineUnitForAutoTicks(e,i,s,r){
  const a=UNITS.length;
  for(let n=UNITS.indexOf(e);n<a-1;++n){
    const o=INTERVALS[UNITS[n]],
    l=o.steps?o.steps:Number.MAX_SAFE_INTEGER;
    if(o.common&&Math.ceil((s-i)/(l*o.size))<=r)return UNITS[n]
  }
  return UNITS[a-1]
}
function determineUnitForFormatting(e,i,s,r,a){
  for(let n=UNITS.length-1;n>=UNITS.indexOf(s);n--){
    const o=UNITS[n];
    if(INTERVALS[o].common&&e._adapter.diff(a,r,o)>=i-1)return o
  }
  return UNITS[s?UNITS.indexOf(s):0]
}
function determineMajorUnit(e){
  for(let i=UNITS.indexOf(e)+1,s=UNITS.length;i<s;++i)if(INTERVALS[UNITS[i]].common)return UNITS[i]
}
function addTick(e,i,s){
  if(s){
    if(s.length){
      const{
        lo:r,
        hi:a
      }
      =_lookup(s,i);
      e[s[r]>=i?s[r]:s[a]]=!0
    }
  }
  else e[i]=!0
}
function setMajorTicks(e,i,s,r){
  const a=e._adapter,
  n=+a.startOf(i[0].value,r),
  o=i[i.length-1].value;
  let l,
  c;
  for(l=n;l<=o;l=+a.add(l,1,r))c=s[l],
  c>=0&&(i[c].major=!0);
  return i
}
function ticksFromTimestamps(e,i,s){
  const r=[],
  a={
    
  },
  n=i.length;
  let o,
  l;
  for(o=0;o<n;++o)l=i[o],
  a[l]=o,
  r.push({
    value:l,major:!1
  });
  return n!==0&&s?setMajorTicks(e,r,a,s):r
}
class TimeScale extends Scale{
  static id="time";
  static defaults={
    bounds:"data",
    adapters:{
      
    },
    time:{
      parser:!1,
      unit:!1,
      round:!1,
      isoWeekday:!1,
      minUnit:"millisecond",
      displayFormats:{
        
      }
    },
    ticks:{
      source:"auto",
      callback:!1,
      major:{
        enabled:!1
      }
    }
  };
  constructor(i){
    super(i),
    this._cache={
      data:[],
      labels:[],
      all:[]
    },
    this._unit="day",
    this._majorUnit=void 0,
    this._offsets={
      
    },
    this._normalized=!1,
    this._parseOpts=void 0
  }
  init(i,s={
    
  }){
    const r=i.time||(i.time={
      
    }),
    a=this._adapter=new adapters._date(i.adapters.date);
    a.init(s),
    mergeIf(r.displayFormats,a.formats()),
    this._parseOpts={
      parser:r.parser,
      round:r.round,
      isoWeekday:r.isoWeekday
    },
    super.init(i),
    this._normalized=s.normalized
  }
  parse(i,s){
    return i===void 0?null:parse(this,i)
  }
  beforeLayout(){
    super.beforeLayout(),
    this._cache={
      data:[],
      labels:[],
      all:[]
    }
  }
  determineDataLimits(){
    const i=this.options,
    s=this._adapter,
    r=i.time.unit||"day";
    let{
      min:a,
      max:n,
      minDefined:o,
      maxDefined:l
    }
    =this.getUserBounds();
    function c(p){
      o||isNaN(p.min)||(a=Math.min(a,p.min)),
      l||isNaN(p.max)||(n=Math.max(n,p.max))
    }
    o&&l||(c(this._getLabelBounds()),i.bounds==="ticks"&&i.ticks.source==="labels"||c(this.getMinMax(!1))),
    a=isNumberFinite(a)&&!isNaN(a)?a:+s.startOf(Date.now(),r),
    n=isNumberFinite(n)&&!isNaN(n)?n:+s.endOf(Date.now(),r)+1,
    this.min=Math.min(a,n-1),
    this.max=Math.max(a+1,n)
  }
  _getLabelBounds(){
    const i=this.getLabelTimestamps();
    let s=Number.POSITIVE_INFINITY,
    r=Number.NEGATIVE_INFINITY;
    return i.length&&(s=i[0],r=i[i.length-1]),
    {
      min:s,
      max:r
    }
  }
  buildTicks(){
    const i=this.options,
    s=i.time,
    r=i.ticks,
    a=r.source==="labels"?this.getLabelTimestamps():this._generate();
    i.bounds==="ticks"&&a.length&&(this.min=this._userMin||a[0],this.max=this._userMax||a[a.length-1]);
    const n=this.min,
    o=_filterBetween(a,n,this.max);
    return this._unit=s.unit||(r.autoSkip?determineUnitForAutoTicks(s.minUnit,this.min,this.max,this._getLabelCapacity(n)):determineUnitForFormatting(this,o.length,s.minUnit,this.min,this.max)),
    this._majorUnit=r.major.enabled&&this._unit!=="year"?determineMajorUnit(this._unit):void 0,
    this.initOffsets(a),
    i.reverse&&o.reverse(),
    ticksFromTimestamps(this,o,this._majorUnit)
  }
  afterAutoSkip(){
    this.options.offsetAfterAutoskip&&this.initOffsets(this.ticks.map(i=>+i.value))
  }
  initOffsets(i=[]){
    let s,
    r,
    a=0,
    n=0;
    this.options.offset&&i.length&&(s=this.getDecimalForValue(i[0]),a=i.length===1?1-s:(this.getDecimalForValue(i[1])-s)/2,r=this.getDecimalForValue(i[i.length-1]),n=i.length===1?r:(r-this.getDecimalForValue(i[i.length-2]))/2);
    const o=i.length<3?.5:.25;
    a=_limitValue(a,0,o),
    n=_limitValue(n,0,o),
    this._offsets={
      start:a,
      end:n,
      factor:1/(a+1+n)
    }
  }
  _generate(){
    const i=this._adapter,
    s=this.min,
    r=this.max,
    a=this.options,
    n=a.time,
    o=n.unit||determineUnitForAutoTicks(n.minUnit,s,r,this._getLabelCapacity(s)),
    l=valueOrDefault(a.ticks.stepSize,1),
    c=o==="week"&&n.isoWeekday,
    p=isNumber(c)||c===!0,
    d={
      
    };
    let u,
    x,
    g=s;
    if(p&&(g=+i.startOf(g,"isoWeek",c)),g=+i.startOf(g,p?"day":o),i.diff(r,s,o)>1e5*l)throw new Error(s+" and "+r+" are too far apart with stepSize of "+l+" "+o);
    const f=a.ticks.source==="data"&&this.getDataTimestamps();
    for(u=g,x=0;u<r;u=+i.add(u,l,o),x++)addTick(d,u,f);
    return u!==r&&a.bounds!=="ticks"&&x!==1||addTick(d,u,f),
    Object.keys(d).sort(sorter).map(y=>+y)
  }
  getLabelForValue(i){
    const s=this._adapter,
    r=this.options.time;
    return r.tooltipFormat?s.format(i,r.tooltipFormat):s.format(i,r.displayFormats.datetime)
  }
  format(i,s){
    const r=this.options.time.displayFormats,
    a=this._unit,
    n=s||r[a];
    return this._adapter.format(i,n)
  }
  _tickFormatFunction(i,s,r,a){
    const n=this.options,
    o=n.ticks.callback;
    if(o)return callback(o,[i,s,r],this);
    const l=n.time.displayFormats,
    c=this._unit,
    p=this._majorUnit,
    d=c&&l[c],
    u=p&&l[p],
    x=r[s],
    g=p&&u&&x&&x.major;
    return this._adapter.format(i,a||(g?u:d))
  }
  generateTickLabels(i){
    let s,
    r,
    a;
    for(s=0,r=i.length;s<r;++s)a=i[s],
    a.label=this._tickFormatFunction(a.value,s,i)
  }
  getDecimalForValue(i){
    return i===null?NaN:(i-this.min)/(this.max-this.min)
  }
  getPixelForValue(i){
    const s=this._offsets,
    r=this.getDecimalForValue(i);
    return this.getPixelForDecimal((s.start+r)*s.factor)
  }
  getValueForPixel(i){
    const s=this._offsets,
    r=this.getDecimalForPixel(i)/s.factor-s.end;
    return this.min+r*(this.max-this.min)
  }
  _getLabelSize(i){
    const s=this.options.ticks,
    r=this.ctx.measureText(i).width,
    a=toRadians(this.isHorizontal()?s.maxRotation:s.minRotation),
    n=Math.cos(a),
    o=Math.sin(a),
    l=this._resolveTickFontOptions(0).size;
    return{
      w:r*n+l*o,
      h:r*o+l*n
    }
  }
  _getLabelCapacity(i){
    const s=this.options.time,
    r=s.displayFormats,
    a=r[s.unit]||r.millisecond,
    n=this._tickFormatFunction(i,0,ticksFromTimestamps(this,[i],this._majorUnit),a),
    o=this._getLabelSize(n),
    l=Math.floor(this.isHorizontal()?this.width/o.w:this.height/o.h)-1;
    return l>0?l:1
  }
  getDataTimestamps(){
    let i,
    s,
    r=this._cache.data||[];
    if(r.length)return r;
    const a=this.getMatchingVisibleMetas();
    if(this._normalized&&a.length)return this._cache.data=a[0].controller.getAllParsedValues(this);
    for(i=0,s=a.length;i<s;++i)r=r.concat(a[i].controller.getAllParsedValues(this));
    return this._cache.data=this.normalize(r)
  }
  getLabelTimestamps(){
    const i=this._cache.labels||[];
    let s,
    r;
    if(i.length)return i;
    const a=this.getLabels();
    for(s=0,r=a.length;s<r;++s)i.push(parse(this,a[s]));
    return this._cache.labels=this._normalized?i:this.normalize(i)
  }
  normalize(i){
    return _arrayUnique(i.sort(sorter))
  }
}
function interpolate(e,i,s){
  let r,
  a,
  n,
  o,
  l=0,
  c=e.length-1;
  s?(i>=e[l].pos&&i<=e[c].pos&&({
    lo:l,hi:c
  }
  =_lookupByKey(e,"pos",i)),{
    pos:r,time:n
  }
  =e[l],{
    pos:a,time:o
  }
  =e[c]):(i>=e[l].time&&i<=e[c].time&&({
    lo:l,hi:c
  }
  =_lookupByKey(e,"time",i)),{
    time:r,pos:n
  }
  =e[l],{
    time:a,pos:o
  }
  =e[c]);
  const p=a-r;
  return p?n+(o-n)*(i-r)/p:n
}
class TimeSeriesScale extends TimeScale{
  static id="timeseries";
  static defaults=TimeScale.defaults;
  constructor(i){
    super(i),
    this._table=[],
    this._minPos=void 0,
    this._tableRange=void 0
  }
  initOffsets(){
    const i=this._getTimestampsForTable(),
    s=this._table=this.buildLookupTable(i);
    this._minPos=interpolate(s,this.min),
    this._tableRange=interpolate(s,this.max)-this._minPos,
    super.initOffsets(i)
  }
  buildLookupTable(i){
    const{
      min:s,
      max:r
    }
    =this,
    a=[],
    n=[];
    let o,
    l,
    c,
    p,
    d;
    for(o=0,l=i.length;o<l;++o)p=i[o],
    p>=s&&p<=r&&a.push(p);
    if(a.length<2)return[{
      time:s,pos:0
    },{
      time:r,pos:1
    }];
    for(o=0,l=a.length;o<l;++o)d=a[o+1],
    c=a[o-1],
    p=a[o],
    Math.round((d+c)/2)!==p&&n.push({
      time:p,pos:o/(l-1)
    });
    return n
  }
  _generate(){
    const i=this.min,
    s=this.max;
    let r=super.getDataTimestamps();
    return r.includes(i)&&r.length||r.splice(0,0,i),
    r.includes(s)&&r.length!==1||r.push(s),
    r.sort((a,n)=>a-n)
  }
  _getTimestampsForTable(){
    let i=this._cache.all||[];
    if(i.length)return i;
    const s=this.getDataTimestamps(),
    r=this.getLabelTimestamps();
    return i=s.length&&r.length?this.normalize(s.concat(r)):s.length?s:r,
    i=this._cache.all=i,
    i
  }
  getDecimalForValue(i){
    return(interpolate(this._table,i)-this._minPos)/this._tableRange
  }
  getValueForPixel(i){
    const s=this._offsets,
    r=this.getDecimalForPixel(i)/s.factor-s.end;
    return interpolate(this._table,r*this._tableRange+this._minPos,!0)
  }
}
const defaultDatasetIdKey="label";
function reforwardRef(e,i){
  typeof e=="function"?e(i):e&&(e.current=i)
}
function setOptions(e,i){
  const s=e.options;
  s&&i&&Object.assign(s,i)
}
function setLabels(e,i){
  e.labels=i
}
function setDatasets(e,i){
  let s=arguments.length>2&&arguments[2]!==void 0?arguments[2]:defaultDatasetIdKey;
  const r=[];
  e.datasets=i.map(a=>{
    const n=e.datasets.find(o=>o[s]===a[s]);return n&&a.data&&!r.includes(n)?(r.push(n),Object.assign(n,a),n):{
      ...a
    }
  })
}
function cloneData(e){
  let i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:defaultDatasetIdKey;
  const s={
    labels:[],
    datasets:[]
  };
  return setLabels(s,e.labels),
  setDatasets(s,e.datasets,i),
  s
}
function ChartComponent(e,i){
  const{
    height:s=150,
    width:r=300,
    redraw:a=!1,
    datasetIdKey:n,
    type:o,
    data:l,
    options:c,
    plugins:p=[],
    fallbackContent:d,
    updateMode:u,
    ...x
  }
  =e,
  g=reactExports.useRef(null),
  f=reactExports.useRef(null),
  y=()=>{
    g.current&&(f.current=new Chart$1(g.current,{
      type:o,data:cloneData(l,n),options:c&&{
        ...c
      },plugins:p
    }),reforwardRef(i,f.current))
  },
  m=()=>{
    reforwardRef(i,null),
    f.current&&(f.current.destroy(),f.current=null)
  };
  return reactExports.useEffect(()=>{
    !a&&f.current&&c&&setOptions(f.current,c)
  },[a,c]),
  reactExports.useEffect(()=>{
    !a&&f.current&&setLabels(f.current.config.data,l.labels)
  },[a,l.labels]),
  reactExports.useEffect(()=>{
    !a&&f.current&&l.datasets&&setDatasets(f.current.config.data,l.datasets,n)
  },[a,l.datasets]),
  reactExports.useEffect(()=>{
    f.current&&(a?(m(),setTimeout(y)):f.current.update(u))
  },[a,c,l.labels,l.datasets,u]),
  reactExports.useEffect(()=>{
    f.current&&(m(),setTimeout(y))
  },[o]),
  reactExports.useEffect(()=>(y(),()=>m()),[]),
  React.createElement("canvas",{
    ref:g,role:"img",height:s,width:r,...x
  },d)
}
const Chart=reactExports.forwardRef(ChartComponent);
function createTypedChart(e,i){
  return Chart$1.register(i),
  reactExports.forwardRef((s,r)=>React.createElement(Chart,{
    ...s,ref:r,type:e
  }))
}
const Bar=createTypedChart("bar",BarController),
Doughnut=createTypedChart("doughnut",DoughnutController);
Chart$1.register(ArcElement,plugin_tooltip,plugin_legend);
const ProjectOwnerBox=({
  isAllowedToBid:e,isProjectOwnerLoading:i,projectOwnerLoadErr:s,projectOwnerInfo:r,browserEncryptKey:a,freelancerAPI:n,selfBidScore:o,projectDetails:l,isProjectLoading:c,projectLoadErr:p
})=>{
  const d=useUserStore(W=>W.user),
  [u,x]=reactExports.useState(null),
  [g,f]=reactExports.useState(null),
  [y,m]=reactExports.useState(!1),
  [b,E]=reactExports.useState({
    hasErr:!1,errMsg:""
  }),
  [_,k]=reactExports.useState(!1),
  [P,M]=reactExports.useState(!1),
  [j,C]=reactExports.useState(!1),
  [D,R]=reactExports.useState(null),
  [S,V]=reactExports.useState(!1),
  [N,I]=reactExports.useState({
    hasErr:!1,errMsg:""
  }),
  [L,F]=reactExports.useState(null),
  [at,A]=reactExports.useState(!1),
  [T,O]=reactExports.useState(null),
  [J,Y]=reactExports.useState(null),
  [B,U]=reactExports.useState(null);
  reactExports.useEffect(()=>{
    if(e&&!i&&!s.hasErr&&r&&n.key!==""&&n.status<300&&a.key&&a.tab_id&&n.key!==freelancerDefaultAPIKey){
      if(!u&&!y&&!b.hasErr){
        const W=generateUserProjectsUrl("freelancer",r.username);getFreelancerProjectData(a.key,a.tab_id,n,W,m,E,x)
      }
      if(!y&&u&&!D&&!S&&!N.hasErr){
        const W=generateListThreadsUrl([r.id]);getFreelancerProjectData(a.key,a.tab_id,n,W,V,I,R)
      }
    }
  },[e,i,s,r,u,y]),
  reactExports.useEffect(()=>{
    if(D?.threads?.length>0){
      const W=D.threads.filter(G=>!G.is_blocked&&(G.thread.write_privacy==="members"||G.thread.write_privacy==="all"));if(W.length>0){
        const G=W.reduce((X,Z)=>Z.time_updated>X.time_updated?Z:X,W[0]);F(G)
      }
      else F(null)
    }
    else F(null)
  },[D]),
  reactExports.useEffect(()=>{
    if(u)if(u?.total_count>0){
      m(!0);const W={
        projects:{
          projects:u.projects.projects.filter(G=>G.owner_id===r.id),total_count:u.projects.projects.filter(G=>G.owner_id===r.id).length
        },contests:{
          contests:u.contests.contests.filter(G=>G.owner_id===r.id),total_count:u.contests.contests.filter(G=>G.owner_id===r.id).length
        },total_count:u.projects.projects.filter(G=>G.owner_id===r.id).length+u.contests.contests.filter(G=>G.owner_id===r.id).length
      };m(!1),f(W)
    }
    else f(u)
  },[u]),
  reactExports.useEffect(()=>{
    if(!y&&!b.hasErr&&g?.total_count>0){
      const W=setInterval(()=>{
        M(G=>!G)
      },3e3);return()=>clearInterval(W)
    }
  },[y,b,g]),
  reactExports.useEffect(()=>{
    if(n.key===freelancerDefaultAPIKey){
      const W=setInterval(()=>{
        k(G=>!G)
      },5e3);return()=>clearInterval(W)
    }
  },[e,i,s,r,n]);
  const q={
    initial:{
      opacity:0,
      y:10
    },
    animate:{
      opacity:1,
      y:0,
      transition:{
        duration:.3
      }
    },
    exit:{
      opacity:0,
      y:-10,
      transition:{
        duration:.3
      }
    }
  };
  reactExports.useEffect(()=>{
    if(l&&l?.owner_info&&!T){
      const W=calculateEmployerMetrics(l);O(W);const G=W?.totalHireProbability>75?"#058430":W?.totalHireProbability>50?"#fc8c14":"#e60278";Y({
        labels:["Hire Probability","Remaining"],datasets:[{
          data:[W.totalHireProbability,100-W.totalHireProbability],backgroundColor:[G,"#e5e7eb"],borderWidth:0
        }]
      })
    }
  },[l,T]),
  reactExports.useEffect(()=>{
    if(o&&o.bidder_id===d?.freelancer_details?.id&&o.project_id===l?.id){
      const W=100*o.score>75?"#058430":100*o.score>50?"#fc8c14":"#e60278";U({
        labels:["Hire Probability","Remaining"],datasets:[{
          data:[100*o.score,100-100*o.score],backgroundColor:[W,"#e5e7eb"],borderWidth:0
        }]
      })
    }
  },[o,l,d]);
  const it={
    rotation:-90,
    circumference:180,
    cutout:"80%",
    plugins:{
      legend:{
        display:!1
      },
      tooltip:{
        enabled:!1
      }
    }
  };
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment,{
    children:e&&jsxRuntimeExports.jsxs(AnimatePresence,{
      children:[jsxRuntimeExports.jsx("div",{
        className:"project-owner-wrapper",style:{
          marginTop:"-10px"
        },children:jsxRuntimeExports.jsxs("div",{
          className:"inner",children:[!i&&!s.hasErr&&!p.hasErr&&r&&jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment,{
            children:jsxRuntimeExports.jsxs("div",{
              className:"heading-wrapper",children:[jsxRuntimeExports.jsx("div",{
                className:"bloopi-icon-wrapper",children:jsxRuntimeExports.jsx(BloopiIcon,{
                  
                })
              }),jsxRuntimeExports.jsx("div",{
                className:"img-wrapper",style:{
                  flexShrink:0
                },children:jsxRuntimeExports.jsx("img",{
                  src:"https:"+r?.avatar_cdn,alt:r.public_name
                })
              }),jsxRuntimeExports.jsxs("div",{
                className:"heading",style:{
                  flex:1
                },children:[jsxRuntimeExports.jsx("h4",{
                  className:"name",children:r.public_name
                }),jsxRuntimeExports.jsx("a",{
                  href:`${freelancerUrl
                  }/u/${r.username
                  }`,target:"_blank",children:`@${r.username
                  }`
                })]
              }),jsxRuntimeExports.jsxs("div",{
                className:"lottie-wrapper",children:[n.key===freelancerDefaultAPIKey&&jsxRuntimeExports.jsxs("button",{
                  className:"btn-bloopi",type:"button",style:{
                    width:"75px"
                  },onClick:W=>gotoOptions(a.tab_id,W,"freelancerapihelp"),children:[jsxRuntimeExports.jsx(Lottie,{
                    className:"bloopi-owner-icon",animationData:APIIcon,loop:!0
                  }),jsxRuntimeExports.jsx(AnimatePresence,{
                    mode:"wait",children:jsxRuntimeExports.jsx(motion.span,{
                      className:"btn-text",variants:q,initial:"initial",animate:"animate",exit:"exit",children:_?jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
                        children:["Personal Token",jsxRuntimeExports.jsx("br",{
                          
                        }),"Not Connected"]
                      }):jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
                        children:["Unlock Your",jsxRuntimeExports.jsx("br",{
                          
                        }),"Bid History"]
                      })
                    },_?"view-api":"view-advice")
                  })]
                }),n.key!==freelancerDefaultAPIKey&&jsxRuntimeExports.jsxs("button",{
                  className:"btn-bloopi "+(!y&&!b.hasErr&&g?.total_count>0?"bloopi-flash-loading":""),disabled:y||!y&&g&&Number(g?.total_count)<1,type:"button",onClick:()=>{
                    g?.total_count>0&&C(!0)
                  },children:[jsxRuntimeExports.jsx(Lottie,{
                    className:"bloopi-owner-icon",animationData:!y&&b.hasErr?Reload:y?FaceScan:g?.total_count>0?historyIcon:noHistoryIcon,loop:!0
                  }),jsxRuntimeExports.jsx(AnimatePresence,{
                    mode:"wait",children:!y&&b.hasErr?jsxRuntimeExports.jsx(motion.span,{
                      className:"btn-text",variants:q,initial:"initial",animate:"animate",exit:"exit",children:"Refresh"
                    },"refresh"):y?jsxRuntimeExports.jsx(motion.span,{
                      className:"text-info",variants:q,initial:"initial",animate:"animate",exit:"exit",children:"Checking..."
                    },"checking"):g?.total_count>0?jsxRuntimeExports.jsx(motion.span,{
                      className:"btn-text",variants:q,initial:"initial",animate:"animate",exit:"exit",children:P?jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
                        children:["View",jsxRuntimeExports.jsx("br",{
                          
                        }),"Details"]
                      }):jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
                        children:["Bid",jsxRuntimeExports.jsx("br",{
                          
                        }),"History"]
                      })
                    },P?"view-history":"former-employer"):jsxRuntimeExports.jsxs(motion.span,{
                      className:"btn-text",variants:q,initial:"initial",animate:"animate",exit:"exit",children:["No Bid",jsxRuntimeExports.jsx("br",{
                        
                      }),"History"]
                    },"prospective")
                  })]
                })]
              })]
            })
          }),L&&jsxRuntimeExports.jsx("div",{
            className:"bloopi-send-message-wrapper mg-tp-10",children:jsxRuntimeExports.jsxs("button",{
              type:"button",className:"btn-bloopi btn-border xsmall",title:"Send Message",style:{
                paddingBlock:0,fontWeight:"bold"
              },onClick:()=>{
                A(!0)
              },children:[jsxRuntimeExports.jsx(Lottie,{
                className:"btn-icon",animationData:chatIcon,loop:!0,style:{
                  height:"30px"
                }
              }),jsxRuntimeExports.jsx("span",{
                className:"btn-text",children:"Send Message"
              })]
            })
          }),!i&&!s.hasErr&&!c&&l&&!p.hasErr&&!l?.owner_info&&!r&&jsxRuntimeExports.jsx("div",{
            className:"text-info",children:"No employer details."
          }),!i&&!r&&s.hasErr&&!c&&!p.hasErr&&jsxRuntimeExports.jsx("div",{
            className:"text-error",children:s.errMsg
          }),!i&&!s.hasErr&&!c&&!p.hasErr&&!y&&b.hasErr&&jsxRuntimeExports.jsx("div",{
            className:"text-error",children:b.errMsg
          }),!i&&!s.hasErr&&!c&&!p.hasErr&&!S&&N.hasErr&&jsxRuntimeExports.jsx("div",{
            className:"text-error",children:N.errMsg
          }),!c&&p.hasErr&&jsxRuntimeExports.jsx("div",{
            className:"text-error",children:p.errMsg
          }),i&&jsxRuntimeExports.jsx("div",{
            className:"text-info",children:"Loading employer details..."
          }),c&&jsxRuntimeExports.jsx("div",{
            className:"text-info",children:"Loading project details..."
          }),T&&J&&jsxRuntimeExports.jsxs("div",{
            className:"project-owner-stats mg-tp-10",children:[jsxRuntimeExports.jsxs("ul",{
              className:"ownerStats-statistics",children:[jsxRuntimeExports.jsxs("li",{
                className:"ownerStats-statistics-item",title:"Project Completion Score",children:[jsxRuntimeExports.jsx("span",{
                  className:"font-title font-smx flex-0",children:"Completion:"
                }),jsxRuntimeExports.jsxs("span",{
                  className:"font-bold font-smx "+(T.completionScore>75?"color-success":T.completionScore>50?"color-warning":"color-freelancer-pink"),children:[T.completionScore===0||T.completionScore===100?T.completionScore.toFixed(0):T.completionScore.toFixed(1),"%"]
                })]
              }),jsxRuntimeExports.jsxs("li",{
                className:"ownerStats-statistics-item",title:"Review Rating Score",children:[jsxRuntimeExports.jsx("span",{
                  className:"font-title font-smx flex-0",children:"Rating:"
                }),jsxRuntimeExports.jsxs("span",{
                  className:"font-bold font-smx "+(T.ratingScore>75?"color-success":T.ratingScore>50?"color-warning":"color-freelancer-pink"),children:[T.ratingScore===0||T.ratingScore===100?T.ratingScore.toFixed(0):T.ratingScore.toFixed(1),"%"]
                })]
              }),jsxRuntimeExports.jsxs("li",{
                className:"ownerStats-statistics-item",title:"Verification Score",children:[jsxRuntimeExports.jsx("span",{
                  className:"font-title font-smx flex-0",children:"Verification:"
                }),jsxRuntimeExports.jsxs("span",{
                  className:"font-bold font-smx "+(T.paymentVerificationScore>75?"color-success":T.paymentVerificationScore>50?"color-warning":"color-freelancer-pink"),children:[T.paymentVerificationScore===0||T.paymentVerificationScore===100?T.paymentVerificationScore.toFixed(0):T.paymentVerificationScore.toFixed(1),"%"]
                })]
              }),jsxRuntimeExports.jsxs("li",{
                className:"ownerStats-statistics-item",title:"Last Quarter Projects Score",children:[jsxRuntimeExports.jsx("span",{
                  className:"font-title font-smx flex-0",children:"QTP:"
                }),jsxRuntimeExports.jsxs("span",{
                  className:"font-bold font-smx "+(T.recentActivityScore>75?"color-success":T.recentActivityScore>50?"color-warning":"color-freelancer-pink"),children:[T.recentActivityScore===0||T.recentActivityScore===100?T.recentActivityScore.toFixed(0):T.recentActivityScore.toFixed(1),"%"]
                })]
              }),jsxRuntimeExports.jsxs("li",{
                className:"ownerStats-statistics-item",title:"Project Assignment Score",children:[jsxRuntimeExports.jsx("span",{
                  className:"font-title font-smx flex-0",children:"Assignment:"
                }),jsxRuntimeExports.jsxs("span",{
                  className:"font-bold font-smx "+(T.engagementScore>75?"color-success":T.engagementScore>50?"color-warning":"color-freelancer-pink"),children:[T.engagementScore===0||T.engagementScore===100?T.engagementScore.toFixed(0):T.engagementScore.toFixed(1),"%"]
                })]
              }),jsxRuntimeExports.jsxs("li",{
                className:"ownerStats-statistics-item",title:"Projects Category Diversity Score",children:[jsxRuntimeExports.jsx("span",{
                  className:"font-title font-smx flex-0",children:"Diversity:"
                }),jsxRuntimeExports.jsxs("span",{
                  className:"font-bold font-smx "+(T.diversityScore>75?"color-success":T.diversityScore>50?"color-warning":"color-freelancer-pink"),children:[T.diversityScore===0||T.diversityScore===100?T.diversityScore.toFixed(0):T.diversityScore.toFixed(1),"%"]
                })]
              }),jsxRuntimeExports.jsxs("li",{
                className:"ownerStats-statistics-item",title:"Projects Investment Score",children:[jsxRuntimeExports.jsx("span",{
                  className:"font-title font-smx flex-0",children:"Expenditure:"
                }),jsxRuntimeExports.jsxs("span",{
                  className:"font-bold font-smx "+(T.earningsScore>75?"color-success":T.earningsScore>50?"color-warning":"color-freelancer-pink"),children:[T.earningsScore===0||T.earningsScore===100?T.earningsScore.toFixed(0):T.earningsScore.toFixed(1),"%"]
                })]
              }),jsxRuntimeExports.jsxs("li",{
                className:"ownerStats-statistics-item",title:"Account Longevity Score",children:[jsxRuntimeExports.jsx("span",{
                  className:"font-title font-smx flex-0",children:"Longevity:"
                }),jsxRuntimeExports.jsxs("span",{
                  className:"font-bold font-smx "+(T.accountAgeScore>75?"color-success":T.accountAgeScore>50?"color-warning":"color-freelancer-pink"),children:[T.accountAgeScore===0||T.accountAgeScore===100?T.accountAgeScore.toFixed(0):T.accountAgeScore.toFixed(1),"%"]
                })]
              })]
            }),jsxRuntimeExports.jsxs("div",{
              className:"project-owner-chartsWrapper",children:[jsxRuntimeExports.jsxs("div",{
                className:"ownerStatsChart",children:[jsxRuntimeExports.jsx(Doughnut,{
                  data:J,options:it
                }),jsxRuntimeExports.jsxs("div",{
                  className:"ownerStatsChart-label-indicator",children:[T.totalHireProbability.toFixed(1),"%"]
                }),jsxRuntimeExports.jsx("div",{
                  className:"ownerStatsChart-label font-title font-sm font-bold",children:"Project Feasibility"
                })]
              }),B&&jsxRuntimeExports.jsxs("div",{
                className:"ownerStatsChart",children:[jsxRuntimeExports.jsx(Doughnut,{
                  data:B,options:it
                }),jsxRuntimeExports.jsxs("div",{
                  className:"ownerStatsChart-label-indicator",children:[jsxRuntimeExports.jsx("span",{
                    className:"main-indicator",children:(100*o.score).toFixed(1)
                  }),jsxRuntimeExports.jsx("span",{
                    className:"second-indicator",children:"/100"
                  })]
                }),jsxRuntimeExports.jsx("div",{
                  className:"ownerStatsChart-label font-title font-sm font-bold",style:{
                    marginBottom:"-10px"
                  },children:"Your Bid Score For This Project"
                })]
              })]
            })]
          })]
        })
      }),j&&jsxRuntimeExports.jsx(SharedProjectsPopup,{
        browserEncryptKey:a,freelancerAPI:n,setShowSharedProjectsPopup:C,sharedProjects:g,projectOwnerInfo:r
      }),L&&at&&jsxRuntimeExports.jsx(SendMessagePopup,{
        browserEncryptKey:a,freelancerAPI:n,setShowSendMessagePopup:A,latestThread:L
      })]
    })
  })
},
ActionBox=({
  isAllowedToBid:e,isMainSidePanelOpen:i,animateSidePanelSections:s,sectionVariants:r,autoBidDailyLimit:a,notificationSetting:n
})=>{
  const o=useStartBidStore(g=>g.startBid),
  l=useBrowserEncryptKeyStore(g=>g.browserEncryptKey),
  [c,p]=reactExports.useState(!1),
  [d,u]=reactExports.useState({
    hasErr:!1,errMsg:""
  });
  if(!e)return null;
  const x=(n?.bid==="autoBidOnly"||n?.bid==="autoBid&OpenTab")&&a?.daily_limit&&a?.dailyAutoBidCount&&a?.dailyAutoBidCount>=a?.daily_limit;
  return jsxRuntimeExports.jsxs(motion.div,{
    initial:"hidden",animate:s?"visible":"hidden",exit:"hidden",custom:5,variants:r,className:"action-btn-wrapper",children:[jsxRuntimeExports.jsxs("button",{
      disabled:x,className:"btn-bloopi border-rotate bidStart btn-gradient "+(x?"disabled":""),onClick:async()=>{
        p(!0),u({
          hasErr:!1,errMsg:""
        }),await setStorage(l.key,l.tab_id,"startBid",!o)!=="ok"&&u({
          hasErr:!0,errMsg:"Cannot toggle bidding. There is an issue."
        }),p(!1),window.parent.postMessage({
          tabID:l.tab_id,type:"playSound",soundType:o?"stopBid":"startBid"
        },"*"),window.addEventListener("message",function g(f){
          f.origin===window.location.origin&&f.data&&f.data.tabID&&f.data.tabID===l.tab_id&&f.data.type==="playSoundResponse"&&window.removeEventListener("message",g)
        })
      },type:"button",children:[x?jsxRuntimeExports.jsx(MdTimelapse,{
        className:"btn-icon"
      }):o?jsxRuntimeExports.jsx(FaPause,{
        className:"btn-icon"
      }):jsxRuntimeExports.jsx(FaPlay,{
        className:"btn-icon"
      }),i&&jsxRuntimeExports.jsx("span",{
        className:"btn-text",children:x?"Daily Limit Reached":c?"Starting...":o?"Stop Bidding":"Start Bidding"
      }),jsxRuntimeExports.jsx(Ripple,{
        
      })]
    }),jsxRuntimeExports.jsx("span",{
      className:"btn-shadow"
    }),d.hasErr&&(i?jsxRuntimeExports.jsx("p",{
      className:"full-error mg-tp-5",children:d.errMsg
    }):jsxRuntimeExports.jsx(TiWarning,{
      className:"warning"
    }))]
  })
},
AIGenerateBtnBox=({
  isAllowedToBid:e,isProjectLoading:i,projectLoadErr:s,projectDetails:r,setProjectBidAIText:a,projectBidAITextErr:n,setProjectBidAITextErr:o,projectBidAITextLoading:l,setProjectBidAITextLoading:c,autoBidConfig:p
})=>{
  const d=useAIModelStore(x=>x.AIModel),
  u=useBrowserEncryptKeyStore(x=>x.browserEncryptKey);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment,{
    children:e&&jsxRuntimeExports.jsx(AnimatePresence,{
      children:jsxRuntimeExports.jsxs("div",{
        className:"ai-generate-wrapper",children:[n.hasErr&&jsxRuntimeExports.jsxs("p",{
          className:"error-note",children:[n.errMsg,jsxRuntimeExports.jsx("button",{
            onClick:()=>{
              o({
                hasErr:!1,errMsg:""
              })
            },className:"btn-close",children:jsxRuntimeExports.jsx(RiCloseLargeFill,{
              
            })
          })]
        }),!i&&!s.hasErr&&r&&jsxRuntimeExports.jsxs("div",{
          className:"relative",children:[jsxRuntimeExports.jsxs("button",{
            className:"btn-bloopi border-rotate btn-gradient",onClick:()=>{
              if(p&&r&&d&&d.key!==""&&!l&&u)if(document.querySelector("app-bid-form fl-textarea textarea")){
                c(!0),o({
                  hasErr:!1,errMsg:""
                });const x=isPornographicProject(r);if(x.result)return void a(x.reason);const g=generateBidPrompt(autoBidConfigDefaults.bid_initial_instruction,p.bid_prompt,autoBidConfigDefaults.bid_middle_instruction,r);getAIBidText(u.key,u.tab_id,{
                  AIModel:d,promptTxt:g
                }).then(f=>{
                  f.hasErr?o({
                    hasErr:!0,errMsg:f.msg
                  }):(o({
                    hasErr:!1,errMsg:""
                  }),a(removePlaceholders(f.msg)))
                }).finally(()=>{
                  c(!1)
                })
              }
              else o({
                hasErr:!0,errMsg:"Biding form is not available."
              });else o({
                hasErr:!0,errMsg:"Error loading config. please try in a minute."
              })
            },disabled:l,type:"button",children:[jsxRuntimeExports.jsx(BloopiIcon,{
              className:"btn-icon"
            }),jsxRuntimeExports.jsx("span",{
              className:"btn-text",children:l?"Generating...":"AI Proposal"
            }),jsxRuntimeExports.jsx(Ripple,{
              
            })]
          }),jsxRuntimeExports.jsx("span",{
            className:"btn-shadow"
          })]
        })]
      })
    })
  })
},
BidsListBtn=({
  setShowBidslistPopup:e
})=>jsxRuntimeExports.jsxs("button",{
  className:"bidBtn",onClick:()=>{
    e(!0)
  },children:[jsxRuntimeExports.jsx(BloopiIcon,{
    className:"btn-icon"
  }),jsxRuntimeExports.jsx("span",{
    className:"btn-text",children:"Bid's"
  })]
}),
BidTipsDisplay=({
  tips:e
})=>{
  const i=e;
  return jsxRuntimeExports.jsxs("div",{
    className:"bid-tips-container",children:[jsxRuntimeExports.jsx("h4",{
      className:"font-title font-md font-bold",children:"Tips to Improve Your Bid"
    }),i.length===0?jsxRuntimeExports.jsx("p",{
      className:"font-description font-sm color-success mg-tp-10 mg-bm-10",children:"Great job! Your bid is in top shape."
    }):jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
      children:[jsxRuntimeExports.jsx("p",{
        className:"font-description font-sm mg-bm-10",children:"Enhancing your bid can significantly increase your chances of success."
      }),jsxRuntimeExports.jsx("ul",{
        className:"tips-list",children:i.map((s,r)=>{
          const{
            icon:a
          }
          =(n=>{
            switch(n){
              case"High":return{
                icon:jsxRuntimeExports.jsx(TbUrgent,{
                  
                })
              };case"Medium":return{
                icon:jsxRuntimeExports.jsx(FaExclamation,{
                  
                })
              };case"Low":return{
                icon:jsxRuntimeExports.jsx(MdOutlineTipsAndUpdates,{
                  
                })
              };default:return{
                icon:""
              }
            }
          })(s.priority);return jsxRuntimeExports.jsxs("li",{
            className:`tip-item priority-${s.priority
            }`,children:[jsxRuntimeExports.jsx("span",{
              className:"tip-icon",children:a
            }),jsxRuntimeExports.jsx("div",{
              className:"tip-content",children:jsxRuntimeExports.jsx("span",{
                className:"tip-message font-description font-md",children:s.message
              })
            })]
          },r)
        })
      })]
    })]
  })
};
Chart$1.register(BarElement,CategoryScale,LinearScale,plugin_tooltip,plugin_legend);
const BidStatsView=({
  chartData:e,bidStats:i,userRank:s,selectedBidId:r,tips:a,projectDetails:n
})=>{
  const o=s!==null&&s!==-1&&r!==null;
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment,{
    children:i&&jsxRuntimeExports.jsxs("div",{
      className:"stats-wrapper",children:[jsxRuntimeExports.jsxs("div",{
        className:"lw-row",children:[jsxRuntimeExports.jsxs("div",{
          className:"stats-grid mg-tp-20 pd-bm-20 lw-col lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:[jsxRuntimeExports.jsx("h4",{
            className:"rr-title-heading font-title font-md font-bold",children:"Bid Competitiveness Stats"
          }),jsxRuntimeExports.jsx("p",{
            className:"rr-title-description font-description font-sm mg-bm-5 mg-tp-10-negative",children:"Compare your bid to others and top 10% bidders to improve your chances."
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Average Bid Amount"
            }),jsxRuntimeExports.jsxs("span",{
              className:"stat-value font-description font-md",children:[jsxRuntimeExports.jsxs("em",{
                className:"color-verified",children:[n.currency.sign,i.averageBidAmount," "]
              })," (Median: ",jsxRuntimeExports.jsxs("em",{
                className:"color-verified",children:[n.currency.sign,i.medianBidAmount]
              }),")"]
            }),i.userBidAmount&&jsxRuntimeExports.jsxs("span",{
              className:"stat-comparison font-description font-md",children:["Your bid: ",jsxRuntimeExports.jsxs("em",{
                className:"color-freelancer-pink",children:[n.currency.sign,i.userBidAmount," (Top ",i.bidAmountPercentile,"%)"]
              })]
            })]
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Response Time"
            }),jsxRuntimeExports.jsxs("span",{
              className:"stat-value font-description font-md",children:[jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.bidsUnderTwoMinutes
              })," bid(s) in < 2 minutes (",jsxRuntimeExports.jsxs("em",{
                className:"color-verified",children:[i.fastBidderPercentage,"%"]
              })," Fast Bidders)"]
            }),i.userResponseTime&&jsxRuntimeExports.jsxs("span",{
              className:"stat-comparison font-description font-md",children:["Your response: ",jsxRuntimeExports.jsx("em",{
                className:"color-freelancer-pink",children:i.userResponseTime
              })]
            })]
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Bid Status"
            }),jsxRuntimeExports.jsxs("span",{
              className:"stat-value font-description font-md",children:["Awarded: ",jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.awardedCount
              }),", Rejected: ",jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.rejectedCount
              }),", Canceled: ",jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.canceledCount
              })]
            })]
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Average Milestone Percentage"
            }),jsxRuntimeExports.jsx("span",{
              className:"stat-value font-description font-md",children:jsxRuntimeExports.jsxs("em",{
                className:"color-verified",children:[i.averageMilestonePercentage,"%"]
              })
            }),i.userMilestonePercentage!==null&&jsxRuntimeExports.jsxs("span",{
              className:"stat-comparison font-description font-md",children:["Your milestone: ",jsxRuntimeExports.jsxs("em",{
                className:"color-freelancer-pink",children:[i.userMilestonePercentage,"%"]
              })]
            })]
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Average Earnings Score"
            }),jsxRuntimeExports.jsx("span",{
              className:"stat-value font-description font-md",children:jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.averageEarningsScore
              })
            }),i.userEarningsScore&&jsxRuntimeExports.jsxs("span",{
              className:"stat-comparison font-description font-md",children:["Your score: ",jsxRuntimeExports.jsxs("em",{
                className:"color-freelancer-pink",children:[i.userEarningsScore," (Top ",i.earningsScorePercentile,"%)"]
              })]
            })]
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Upgrades Used"
            }),jsxRuntimeExports.jsxs("span",{
              className:"stat-value font-description font-md",children:[jsxRuntimeExports.jsxs("em",{
                className:"color-verified",children:[i.highlightedPercentage,"%"]
              })," Highlighted, ",jsxRuntimeExports.jsxs("em",{
                className:"color-verified",children:[i.sealedPercentage,"%"]
              })," Sealed, ",jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.sponsored
              })," Sponsored"]
            }),i.userUpgrades&&jsxRuntimeExports.jsxs("span",{
              className:"stat-comparison font-description font-md",children:["Your bid: ",jsxRuntimeExports.jsxs("em",{
                className:"color-freelancer-pink",children:[i.userUpgrades.highlighted?"Highlighted ":"",i.userUpgrades.sealed?"Sealed ":"",i.userUpgrades.sponsored?"Sponsored":"",!i.userUpgrades.highlighted&&!i.userUpgrades.sealed&&!i.userUpgrades.sponsored&&"Not Upgraded"]
              })]
            })]
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Average Portfolio Items"
            }),jsxRuntimeExports.jsx("span",{
              className:"stat-value font-description font-md",children:jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.averagePortfolioCount
              })
            }),i.userPortfolioCount!==null&&jsxRuntimeExports.jsxs("span",{
              className:"stat-comparison font-description font-md",children:["Your portfolio: ",jsxRuntimeExports.jsxs("em",{
                className:"color-freelancer-pink",children:[i.userPortfolioCount," (Top ",i.portfolioCountPercentile,"%)"]
              })]
            })]
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Relevant Qualifications"
            }),jsxRuntimeExports.jsxs("span",{
              className:"stat-value font-description font-md",children:[jsxRuntimeExports.jsxs("em",{
                className:"color-verified",children:[i.relevantQualPercentage,"%"]
              })," have relevant quals"]
            }),i.userHasRelevantQual!==null&&jsxRuntimeExports.jsxs("span",{
              className:"stat-comparison font-description font-md",children:["You: ",jsxRuntimeExports.jsx("em",{
                className:"color-freelancer-pink",children:i.userHasRelevantQual?"Have relevant qual":"No relevant qual"
              })]
            })]
          }),jsxRuntimeExports.jsxs("div",{
            className:"stat-item",children:[jsxRuntimeExports.jsx("span",{
              className:"stat-label font-title font-sm",children:"Top 10% Bidders"
            }),jsxRuntimeExports.jsxs("span",{
              className:"stat-value font-description font-md",children:["Portfolio: ",jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.top10Percent.averagePortfolioCount
              }),", Badges: ",jsxRuntimeExports.jsx("em",{
                className:"color-verified",children:i.top10Percent.averageBadgeCount
              }),", Sealed: ",jsxRuntimeExports.jsxs("em",{
                className:"color-verified",children:[i.top10Percent.sealedPercentage,"%"]
              })]
            })]
          })]
        }),o&&jsxRuntimeExports.jsx("div",{
          className:"tips-wrapper mg-tp-20 pd-bm-20 lw-col lw-col-md-12 lw-col-sm-12 lw-col-xs-12",children:jsxRuntimeExports.jsx(BidTipsDisplay,{
            tips:a
          })
        })]
      }),jsxRuntimeExports.jsxs("div",{
        className:"lw-row no-wrap-desktop mg-tp-10",style:{
          gap:"20px"
        },children:[e&&jsxRuntimeExports.jsxs("div",{
          className:"chart-wrapper mg-tp-20 lw-col lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:[jsxRuntimeExports.jsxs("div",{
            style:{
              width:"100%"
            },children:[jsxRuntimeExports.jsx("h4",{
              className:"font-title font-md font-bold",children:"Bid Score Distribution"
            }),jsxRuntimeExports.jsxs("p",{
              className:"font-description font-sm mg-bm-5",children:["Higher scores indicate stronger bids. ",o?" Your bid score is highlighted in red.":""]
            })]
          }),jsxRuntimeExports.jsx(Bar,{
            data:e,options:{
              responsive:!0,scales:{
                x:{
                  title:{
                    display:!0,text:"Bid Score Range",font:{
                      weight:"bold"
                    }
                  },beginAtZero:!0
                },y:{
                  title:{
                    display:!0,text:"Number of Bids"
                  },beginAtZero:!0
                }
              },plugins:{
                legend:{
                  display:!1
                },tooltip:{
                  callbacks:{
                    label:function(l){
                      return`Bids: ${l.raw
                      }`
                    }
                  }
                }
              }
            }
          })]
        }),i.responseTimeChartData&&jsxRuntimeExports.jsxs("div",{
          className:"chart-wrapper mg-tp-20 lw-col lw-col-md-6 lw-col-sm-12 lw-col-xs-12",children:[jsxRuntimeExports.jsxs("div",{
            style:{
              width:"100%"
            },children:[jsxRuntimeExports.jsx("h4",{
              className:"font-title font-md font-bold",children:"Response Time Distribution"
            }),jsxRuntimeExports.jsxs("p",{
              className:"font-description font-sm mg-bm-5",children:["Analysis of how quickly bids are generated. ",o?" Your response time is in red.":""]
            })]
          }),jsxRuntimeExports.jsx(Bar,{
            data:i.responseTimeChartData,options:{
              responsive:!0,scales:{
                x:{
                  title:{
                    display:!0,text:"Response Time",font:{
                      weight:"bold"
                    }
                  }
                },y:{
                  title:{
                    display:!0,text:"Number of Bids"
                  },beginAtZero:!0
                }
              },plugins:{
                legend:{
                  display:!1
                }
              }
            }
          })]
        })]
      }),i.bidAmountChartData&&jsxRuntimeExports.jsxs("div",{
        className:"chart-wrapper mg-tp-20",children:[jsxRuntimeExports.jsxs("div",{
          style:{
            width:"100%"
          },children:[jsxRuntimeExports.jsx("h4",{
            className:"font-title font-md font-bold",children:"Bid Amount Distribution"
          }),jsxRuntimeExports.jsxs("p",{
            className:"font-description font-sm mg-bm-5",children:["Visualize the range and frequency of bid values. ",o?" Your bid amount is in red.":""]
          })]
        }),jsxRuntimeExports.jsx(Bar,{
          data:i.bidAmountChartData,options:{
            responsive:!0,scales:{
              x:{
                title:{
                  display:!0,text:`Bid Amount (${n.currency?.code||"USD"
                  })`,font:{
                    weight:"bold"
                  }
                }
              },y:{
                title:{
                  display:!0,text:"Number of Bids"
                },beginAtZero:!0
              }
            },plugins:{
              legend:{
                display:!1
              }
            }
          }
        })]
      }),i.countryChartData&&jsxRuntimeExports.jsxs("div",{
        className:"chart-wrapper mg-tp-20",children:[jsxRuntimeExports.jsxs("div",{
          style:{
            width:"100%"
          },children:[jsxRuntimeExports.jsx("h4",{
            className:"font-title font-md font-bold",children:"Country Distribution"
          }),jsxRuntimeExports.jsxs("p",{
            className:"font-description font-sm mg-bm-5",children:["Geographic diversity of bidders. ",o?" Your country is in red.":""]
          })]
        }),jsxRuntimeExports.jsx(Bar,{
          data:i.countryChartData,options:{
            responsive:!0,scales:{
              x:{
                title:{
                  display:!0,text:"Countries",font:{
                    weight:"bold"
                  }
                }
              },y:{
                title:{
                  display:!0,text:"Number of Bids"
                },beginAtZero:!0
              }
            },plugins:{
              legend:{
                display:!1
              }
            }
          }
        })]
      })]
    })
  })
},
BidsListPopup=({
  setShowBidslistPopup:e,projectDetails:i
})=>{
  const s=useUserStore(B=>B.user),
  r=useFreelancerAPIStore(B=>B.freelancerAPI),
  a=useBrowserEncryptKeyStore(B=>B.browserEncryptKey),
  [n,o]=reactExports.useState(null),
  [l,c]=reactExports.useState(null),
  [p,d]=reactExports.useState(null),
  [u,x]=reactExports.useState(!0),
  [g,f]=reactExports.useState(!1),
  [y,m]=reactExports.useState({
    hasErr:!1,errMsg:""
  }),
  [b,E]=reactExports.useState([]),
  [_,k]=reactExports.useState(null),
  [P,M]=reactExports.useState("bids"),
  [j,C]=reactExports.useState("submitdate"),
  [D,R]=reactExports.useState("asc"),
  [S,V]=reactExports.useState({
    
  }),
  [N,I]=reactExports.useState(new Set),
  [L,F]=reactExports.useState(null);
  function at(B,U){
    const q=Math.abs(B-U),
    it=[{
      max:3e5,score:5
    },{
      max:6e5,score:4
    },{
      max:18e5,score:3
    },{
      max:36e5,score:2
    },{
      max:864e5,score:1
    },{
      max:1/0,score:0
    }];
    let W=0;
    for(const G of it)if(q<=G.max){
      if(G.score>0){
        const X=G.max;
        W=G.score-q/X*G.score,
        W=Math.max(0,W)
      }
      else W=0;
      break
    }
    return W
  }
  const A=B=>{
    if(!B||!B.bids||!B.users)return;
    const U=[37,48,51,45,38,41,42,44],
    q=i.qualifications?.map(G=>G.id)||[389],
    it=[...B.bids].sort((G,X)=>G.submitdate-X.submitdate),
    W=it.length>0?it[0].submitdate:null;
    return B.bids.map(G=>{
      const X=B.users[G.bidder_id];let Z=0;G.highlighted&&(Z+=1),G.sealed&&(Z+=1),G.award_status_possibilities.includes("pending")&&(Z+=.5),G.milestone_percentage&&(Z+=G.milestone_percentage/20*.1);const st=at(1e3*G.submitdate,1e3*B.projectDetails?.submitdate||Date.now());Z+=st;let rt="";if(W!==null){
        const K=G.submitdate-W;rt=K===0?"First bid":K<0?"Error: Negative time from first":`${formatTimeDifference(W,G.submitdate)
        } after first`
      }
      else rt="No bids available";if(X){
        const K=(X.badges||[]).filter(Et=>U.includes(Et.id)).length;Z+=1*Math.min(K,5),X?.corporate?.status&&X?.corporate?.status==="active"&&(Z+=1),Z+=.5*(X.membership_package?.membership_level||1);const yt=X.portfolio_count||0;Z+=3*Math.min(yt/50,1),X.preferred_freelancer&&(Z+=2);const ct=(X.qualifications||[]).filter(Et=>q.includes(Et.id)).length;Z+=.5*Math.min(ct,4);const bt=X.recommendations||0;Z+=.2*Math.min(bt,10),X.registration_completed||(Z-=.5);const vt=X.reputation?.last3months?.reviews>0?X.reputation.last3months:X.reputation.entire_history;Z+=2*(vt.overall||0),Z+=3*(vt.completion_rate||0),Z+=.1*Math.min(vt.reviews||0,20),Z+=.5*Math.min(X.reputation?.earnings_score||0,10),Z+=.5*(X.responsiveness||0),X.status?.freelancer_verified_user&&(Z+=1),Z+=.25*[X.status?.payment_verified,X.status?.email_verified,X.status?.phone_verified,X.status?.identity_verified].filter(Boolean).length
      }
      let ot=Math.min(Z/41.5*10,10);return["awarded","rejected","canceled"].includes(G.award_status)?ot=10:G.sponsored&&(ot=Math.max(9.5,2*st)),{
        ...G,b_score:ot,bidsubmit_score:rt
      }
    }).sort((G,X)=>{
      const Z=["awarded","rejected","canceled"];return Z.includes(G.award_status)&&!Z.includes(X.award_status)?-1:Z.includes(X.award_status)&&!Z.includes(G.award_status)?1:G.sponsored&&!X.sponsored?-1:X.sponsored&&!G.sponsored?1:G.highlighted&&!X.highlighted?-1:X.highlighted&&!G.highlighted?1:X.b_score-G.b_score
    })
  },
  T=reactExports.useMemo(()=>{
    if(!p||p.length===0||!l||!i)return null;const B=p.find(H=>H.bidder_id===s.freelancer_details.id),U=p.filter(H=>!H.sealed&&Number(H.amount)>0),q=U.map(H=>Number(H.amount)),it=p.map(H=>!H.submitdate||!i.submitdate||isNaN(H.submitdate)||isNaN(i.submitdate)?null:H.submitdate-i.submitdate).filter(H=>H!==null),W=p.map(H=>H.representations?.milestone_percentage||H?.milestone_percentage||0),G=p.map(H=>H.reputation?.earnings_score||0),X=p.map(H=>l.users[H.bidder_id]?.portfolio_count||0),Z=p.map(H=>l.users[H.bidder_id]?.badges?.length||0),st=p.map(H=>(l.users[H.bidder_id]?.qualifications||[]).some(Q=>i.qualifications?.map(tt=>tt.id).includes(Q.id))?1:0),rt=p.filter(H=>H.sealed).length,ot=p.filter(H=>H.highlighted).length||0,K=p.filter(H=>H.sponsored).length,yt=it.filter(H=>H>0&&H<120).length,ct=it.filter(H=>H<=0).length,bt=p.filter(H=>H.award_status==="awarded").length,vt=p.filter(H=>H.award_status==="rejected").length,Et=p.filter(H=>H.award_status==="canceled").length,dt={
      
    };p.forEach(H=>{
      const Q=l.users[H.bidder_id]?.location?.country?.name||"Unknown";dt[Q]=(dt[Q]||0)+1
    });const jt=B?l.users[B.bidder_id]?.location?.country?.name||"Unknown":null,xt=H=>H.reduce((Q,tt)=>Q+tt,0)/H.length||0,kt=(H,Q)=>H.filter(tt=>tt<=Q).length/H.length*100,St=Math.max(1,Math.floor(.1*p.length)),gt=p.slice(0,St),At=gt.map(H=>l.users[H.bidder_id]?.portfolio_count||0),Dt=gt.map(H=>l.users[H.bidder_id]?.badges?.length||0),Tt=gt.filter(H=>H.sealed).length,Ft=gt.filter(H=>H.highlighted).length,wt=q.length>0?[...q].sort((H,Q)=>H-Q):[];let lt=[0],_t=[];if(wt.length>0){
      const H=[...new Set(wt)];if(H.length>=10){
        let tt=Array.from({
          length:11
        },(Ct,Bt)=>{
          const ut=Math.floor(Bt/10*(wt.length-1));return wt[ut]
        }),ht=[...new Set(tt)];if(ht.length<11){
          const Ct=H[0],Bt=(H[H.length-1]-Ct)/(11-ht.length+1)||.01;for(;ht.length<11;)ht.push(ht[ht.length-1]+Bt);ht=ht.slice(0,11).sort((ut,$t)=>ut-$t)
        }
        lt=ht
      }
      else if(H.length>1){
        lt=[...H];const tt=H[0],ht=(H[H.length-1]-tt)/(11-H.length+1)||.01;for(;lt.length<11;)lt.push(lt[lt.length-1]+ht);lt=lt.slice(0,11).sort((Ct,Bt)=>Ct-Bt)
      }
      else{
        const tt=H[0]||0;lt=[tt,tt+.1]
      }
      lt=lt.map((tt,ht)=>ht>0&&tt<=lt[ht-1]?lt[ht-1]+.01:tt),_t.length=lt.length-1,_t.fill(0),q.forEach(tt=>{
        for(let ht=0;ht<lt.length-1;ht++)if(tt>=lt[ht]&&tt<lt[ht+1]){
          _t[ht]++;break
        }
        tt>=lt[lt.length-2]&&_t[_t.length-1]++
      });const Q=_t.map((tt,ht)=>tt>0?ht:-1).filter(tt=>tt!==-1);Q.length>0?(_t=Q.map(tt=>_t[tt]),lt=[lt[Q[0]],...Q.slice(0,-1).map(tt=>lt[tt+1]),lt[Q[Q.length-1]+1]]):(lt=[0,1],_t=[0])
    }
    else lt=[0,1],_t=[0];const Gt=B&&!B.sealed&&Number(B.amount)>0?lt.findIndex((H,Q)=>{
      const tt=Number(B.amount);return tt>=H&&(tt<lt[Q+1]||tt>=lt[lt.length-2]&&Q===lt.length-2)
    }):-1,Mt=i.currency?.code||"USD",Xt={
      labels:lt.slice(0,-1).map((H,Q)=>{
        const tt=lt[Q+1];return`${Mt
        } ${H.toFixed(0)
        }-${tt.toFixed(0)
        }`
      }),datasets:[{
        label:"Number of Bids",data:_t,backgroundColor:_t.map((H,Q)=>Q===Gt?"#FF6B6B":"#4ECDC4"),borderColor:_t.map((H,Q)=>Q===Gt?"#FF6B6B":"#4ECDC4"),borderWidth:1
      }]
    },Rt=[-1/0,0,120,600,3600,86400,1/0],Vt=new Array(Rt.length-1).fill(0);it.forEach((H,Q)=>{
      for(let tt=0;tt<Rt.length-1;tt++){
        const ht=Rt[tt],Ct=Rt[tt+1];if(H>ht&&H<=Ct){
          Vt[tt]++;break
        }
      }
    });const Zt=B?Rt.findIndex((H,Q)=>{
      if(!B.submitdate||!i.submitdate||isNaN(B.submitdate)||isNaN(i.submitdate))return!1;const tt=B.submitdate-i.submitdate,ht=Rt[Q],Ct=Rt[Q+1];return tt>ht&&tt<=Ct
    }):-1,se={
      labels:["Before Repost","0-2m","2m-10m","10m-1h","1h-1d","1d+"],datasets:[{
        label:"Number of Bids",data:Vt,backgroundColor:Vt.map((H,Q)=>Q===Zt?"#FF6B6B":"#4ECDC4"),borderColor:Vt.map((H,Q)=>Q===Zt?"#FF6B6B":"#4ECDC4"),borderWidth:1
      }]
    },It=Object.keys(dt).sort(),Jt=It.map(H=>dt[H]),Ht=jt?It.indexOf(jt):-1,Qt={
      labels:It,datasets:[{
        label:"Number of Bids",data:Jt,backgroundColor:It.map((H,Q)=>Q===Ht?"#FF6B6B":"#4ECDC4"),borderColor:It.map((H,Q)=>Q===Ht?"#FF6B6B":"#4ECDC4"),borderWidth:1
      }]
    };return{
      averageBidAmount:i?.bid_stats?.bid_avg?i?.bid_stats?.bid_avg.toFixed(2):"0.00",medianBidAmount:U.length>0?(H=>{
        const Q=[...H].sort((ht,Ct)=>ht-Ct),tt=Math.floor(Q.length/2);return Q.length%2!=0?Q[tt]:(Q[tt-1]+Q[tt])/2
      })(q).toFixed(2):"0.00",bidAmountStdDev:U.length>0?(H=>{
        const Q=xt(H);return Math.sqrt(H.reduce((tt,ht)=>tt+(ht-Q)**2,0)/H.length)||0
      })(q).toFixed(2):"0.00",userBidAmount:B&&!B.sealed&&Number(B.amount)>0?Number(B.amount).toFixed(2):null,bidAmountPercentile:B&&!B.sealed&&Number(B.amount)>0?kt(q,Number(B.amount)).toFixed(0):null,bidAmountChartData:Xt,bidsUnderTwoMinutes:yt,bidsBeforeProject:ct,fastBidderPercentage:p.length-ct>0?(yt/(p.length-ct)*100).toFixed(1):"0.0",awardedCount:bt,rejectedCount:vt,canceledCount:Et,userResponseTime:B?formatTimeDifference(i.submitdate,B.submitdate):null,responseTimeChartData:se,averageMilestonePercentage:xt(W).toFixed(0),userMilestonePercentage:B?.representations?.milestone_percentage||B?.milestone_percentage||null,userOverallRating:B&&(l.users[B.bidder_id]?.reputation?.last3months?.reviews>0?l.users[B.bidder_id]?.reputation?.last3months?.overall:l.users[B.bidder_id]?.reputation?.entire_history?.overall)?.toFixed(1)||null,userCompletionRate:B&&(100*(l.users[B.bidder_id]?.reputation?.last3months?.reviews>0?l.users[B.bidder_id]?.reputation?.last3months?.completion_rate:l.users[B.bidder_id]?.reputation?.entire_history?.completion_rate)).toFixed(0)||null,averageEarningsScore:xt(G).toFixed(1),userEarningsScore:B?.reputation?.earnings_score?.toFixed(1)||null,earningsScorePercentile:B?kt(G,B.reputation.earnings_score).toFixed(0):null,highlightedPercentage:(ot/p.length*100).toFixed(1),sealedPercentage:(rt/p.length*100).toFixed(1),sponsored:K,userUpgrades:B?{
        highlighted:B.highlighted,sealed:B.sealed,sponsored:B.sponsored
      }
      :null,averagePortfolioCount:xt(X).toFixed(1),userPortfolioCount:B?l.users[B.bidder_id]?.portfolio_count:null,portfolioCountPercentile:B?kt(X,l.users[B.bidder_id]?.portfolio_count).toFixed(0):null,averageBadgeCount:xt(Z).toFixed(1),userBadgeCount:B?l.users[B.bidder_id]?.badges?.length:null,relevantQualPercentage:(100*xt(st)).toFixed(0),userHasRelevantQual:B?l.users[B.bidder_id]?.qualifications?.some(H=>i.qualifications?.map(Q=>Q.id).includes(H.id)):null,countryDistribution:dt,userCountry:jt,countryChartData:Qt,top10Percent:{
        averagePortfolioCount:xt(At).toFixed(1),averageBadgeCount:xt(Dt).toFixed(1),sealedPercentage:(Tt/gt.length*100).toFixed(0),highlightedPercentage:(Ft/gt.length*100).toFixed(0)
      }
    }
  },[l,p,s.freelancer_details.id,i]),
  O=B=>{
    const U={
      ...B,
      bids:A(B)
    };
    c(U)
  };
  reactExports.useEffect(()=>{
    !g&&u&&(F(null),c(null),o(null),x(!1),E([]),k(null),(()=>{
      const B=generateProjectBidsUrlByID(i.id);getFreelancerProjectData(a.key,a.tab_id,r,B,f,m,O)
    })())
  },[u,g]),
  reactExports.useEffect(()=>{
    if(l&&l.bids&&l.users){
      const B={
        
      };l.bids.forEach(U=>{
        const q=l.users[U.bidder_id];B[U.id]=q?.location?.country?.name||"Unknown"
      }),V(B)
    }
  },[l]),
  reactExports.useEffect(()=>{
    l&&l?.bids&&d(l?.bids.slice().sort((B,U)=>{
      let q=0;switch(j){
        case"submitdate":q=B.submitdate-U.submitdate;break;case"amount":q=B.amount-U.amount;break;case"earnscore":q=B.reputation.earnings_score-U.reputation.earnings_score;break;case"b_score":q=B.b_score-U.b_score;break;case"country":const it=S[B.id]||"Unknown",W=S[U.id]||"Unknown";q=it.localeCompare(W)
      }
      return D==="asc"?q:-q
    }))
  },[j,D,l,S]),
  reactExports.useEffect(()=>{
    if(p){
      const B=p.find(q=>q.bidder_id===s.freelancer_details.id);if(B){
        const q=p.findIndex(W=>W.bidder_id===s.freelancer_details.id)+1;o(q),k(B.id);const it=((W,G,X)=>{
          if(!G||!G.bids||!G.users)return[];const Z=G.bids.find(ct=>ct.id===X);if(!Z)return[];const st=G.users[Z.bidder_id],rt=[],ot=Z.submitdate-W.submitdate;at(1e3*Z.submitdate,1e3*W?.submitdate||Date.now())<3&&rt.push({
            priority:"High",message:"Your bid was submitted later than others. Submit bids earlier to improve visibility."
          }),ot>0&&ot<120&&rt.push({
            priority:"High",message:"Your bid was submitted in under 2 minutes. This may suggest automation. Take time to write personalized bids to show genuine interest."
          }),st?.registration_completed||rt.push({
            priority:"High",message:"Your profile is incomplete. Complete registration to build trust and improve your bid ranking."
          }),st?.reputation?.last3months?.reviews>0&&(st.reputation.last3months.overall<3||st.reputation.last3months.completion_rate<.7)&&rt.push({
            priority:"High",message:`Your recent reputation (Rating: ${st.reputation.last3months.overall
            }/5, Completion: ${100*st.reputation.last3months.completion_rate
            }%) is below average. Focus on delivering high-quality work to boost ratings.`
          }),Z.highlighted||rt.push({
            priority:"Medium",message:"Consider highlighting your bid to make it stand out and rank higher."
          }),Z.sealed||rt.push({
            priority:"Medium",message:"Seal your bid to keep it private from competitors, slightly improving your ranking."
          }),Number(Z.milestone_percentage)<50&&rt.push({
            priority:"Medium",message:`Your milestone percentage (${Z.milestone_percentage
            }%) is below average. Offer a higher percentage (e.g., 50–80%) to show commitment.`
          }),W.qualifications&&W.qualifications.length>0&&!st?.qualifications?.some(ct=>W.qualifications?.map(bt=>bt.id).includes(ct.id))&&rt.push({
            priority:"Medium",message:"Consider completing a relevant qualification for this project to strengthen your bid."
          }),(!st?.portfolio_count||Number(st?.portfolio_count)<6)&&rt.push({
            priority:"Medium",message:`Your portfolio (${st?.portfolio_count||0
            } items) is below average. Add more projects to showcase your expertise.`
          }),st?.preferred_freelancer||rt.push({
            priority:"Medium",message:"Become a Preferred Freelancer to gain a ranking boost and increase client confidence."
          });const K=ct=>{
            switch(ct){
              case 5:return"Replies within a few minutes";case 4:return"Replies within an hour";case 3:return"Replies within a few hours";case 2:return"Replies within a day";case 1:return"Replies within a few days";default:return""
            }
          };(!st?.responsiveness||Number(st?.responsiveness)<4)&&rt.push({
            priority:"Low",message:`Your responsiveness score (${K(Number(st?.responsiveness))
            }) could be improved. Respond promptly to client messages to enhance your ranking.`
          }),st?.status?.payment_verified&&st?.status?.email_verified&&st?.status?.phone_verified&&st?.status?.identity_verified&&st?.status?.freelancer_verified_user||rt.push({
            priority:"Low",message:"Complete additional verifications to boost client trust and improve your bid score."
          }),(!st?.membership_package?.membership_level||Number(st?.membership_package?.membership_level)<3)&&rt.push({
            priority:"Low",message:`Consider upgrading your membership (current: ${st?.membership_package?.name
            }) to a higher tier to enhance your ranking.`
          }),(!st?.recommendations||Number(st?.recommendations)<3)&&rt.push({
            priority:"Low",message:`You have ${st?.recommendations||0
            } recommendations. Request recommendation from clients to increase endorsements.`
          });const yt={
            High:1,Medium:2,Low:3
          };return rt.sort((ct,bt)=>yt[ct.priority]-yt[bt.priority])
        })(i,l,B.id);E(it)
      }
      else o(-1),E([]),k(null);const U=((q,it)=>{
        if(!q||q.length===0)return null;const W=[0,2,4,6,8,10],G=new Array(W.length-1).fill(0);q.forEach(rt=>{
          const ot=rt.b_score;for(let K=0;K<W.length-1;K++)if(ot>=W[K]&&ot<W[K+1]){
            G[K]++;break
          }
        });let X=-1;if(it){
          const rt=it.b_score;for(let ot=0;ot<W.length-1;ot++)if(rt>=W[ot]&&rt<W[ot+1]){
            X=ot;break
          }
        }
        const Z=W.slice(0,-1).map((rt,ot)=>`${rt
        }-${W[ot+1]
        }`),st=G.map((rt,ot)=>ot===X?"#FF6B6B":"#4ECDC4");return{
          labels:Z,datasets:[{
            label:"Number of Bids",data:G,backgroundColor:st,borderColor:st,borderWidth:1
          }]
        }
      })(p,B);F(U)
    }
    else o(null),F(null),E([]),k(null)
  },[p,s.freelancer_details.id]);
  const J=()=>{
    e(!1)
  },
  Y=B=>{
    I(U=>{
      const q=new Set(U);return q.has(B)?q.delete(B):q.add(B),q
    })
  };
  return jsxRuntimeExports.jsx("div",{
    className:"popup-wrapper",children:jsxRuntimeExports.jsxs("div",{
      className:"popup-inner",children:[jsxRuntimeExports.jsx("button",{
        onClick:J,className:"popup-overlay",type:"button"
      }),jsxRuntimeExports.jsx("div",{
        className:"popup-box",children:jsxRuntimeExports.jsxs("div",{
          className:"popup-box-wrapper",children:[jsxRuntimeExports.jsx("button",{
            onClick:J,className:"popup-close",type:"button",children:jsxRuntimeExports.jsx(IoClose,{
              
            })
          }),jsxRuntimeExports.jsxs("div",{
            className:"content-wrapper",style:{
              maxWidth:"700px"
            },children:[jsxRuntimeExports.jsxs("h3",{
              className:"font-title font-bold font-xlg",children:[g||y.hasErr||p?.length===void 0||p===null?jsxRuntimeExports.jsx("span",{
                children:"Bids List"
              }):jsxRuntimeExports.jsx("span",{
                children:`${p?.length
                } Bid(s) | `
              }),n!==null&&n!==-1&&jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
                children:[jsxRuntimeExports.jsx("span",{
                  children:"Your Filter Rank: "
                }),jsxRuntimeExports.jsx("span",{
                  className:"color-freelancer-pink",children:`${n
                  }`
                })," ",jsxRuntimeExports.jsxs("span",{
                  className:"font-description font-normal font-lg",children:[" (",formatTimeDifference(i.submitdate,p[n-1].submitdate),")"]
                })]
              }),n!==null&&n===-1&&jsxRuntimeExports.jsx("span",{
                className:"font-description font-normal font-lg",children:"Your Bid Not Submitted"
              })]
            }),jsxRuntimeExports.jsx("p",{
              className:"font-description font-md mg-tp-10",children:"You can view and sort the list of all bids for this project by submission date, bidders' earning scores, bid amount and bid score which is a mixed score that combines all other scores based on some factors such as bidders' reputations, earning scores, and submission dates."
            }),jsxRuntimeExports.jsxs("div",{
              className:"heading-flex mg-tp-20 pd-bm-10 border-bm-light",children:[jsxRuntimeExports.jsxs("div",{
                className:"bidlist-btn-group",children:[jsxRuntimeExports.jsxs("button",{
                  onClick:()=>{
                    c(null),x(!0)
                  },disabled:g,type:"button",className:"btn-bloopi btn-border xsmall",title:"Reload",children:[jsxRuntimeExports.jsx(TfiReload,{
                    className:"btn-icon"
                  }),jsxRuntimeExports.jsx("span",{
                    className:"btn-text",children:"Reload Bids"
                  })]
                }),!g&&!y.hasErr&&jsxRuntimeExports.jsxs("button",{
                  onClick:()=>M(P==="bids"?"stats":"bids"),type:"button",className:"btn-bloopi xsmall border-rotate btn-gradient",title:P==="bids"?"View Stats":"View Bids",children:[P==="bids"&&jsxRuntimeExports.jsx(FaChartSimple,{
                    className:"btn-icon"
                  }),P!=="bids"&&jsxRuntimeExports.jsx(FaList,{
                    className:"btn-icon"
                  }),jsxRuntimeExports.jsx("span",{
                    className:"btn-text",children:P==="bids"?"View Stats":"View Bids"
                  })]
                })]
              }),!g&&!y.hasErr&&P==="bids"&&jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
                children:[jsxRuntimeExports.jsx("div",{
                  className:"inputWrapper inline-label",children:jsxRuntimeExports.jsxs("div",{
                    className:"input-box",children:[jsxRuntimeExports.jsx("label",{
                      htmlFor:"sortBy",children:"Sort By"
                    }),jsxRuntimeExports.jsxs("select",{
                      id:"sortBy",onChange:B=>C(B.target.value),value:j,children:[jsxRuntimeExports.jsx("option",{
                        value:"submitdate",children:"Submit Date"
                      }),jsxRuntimeExports.jsx("option",{
                        value:"b_score",children:"Bid Score"
                      }),jsxRuntimeExports.jsx("option",{
                        value:"amount",children:"Bid Amount"
                      }),jsxRuntimeExports.jsx("option",{
                        value:"earnscore",children:"Earning Score"
                      }),jsxRuntimeExports.jsx("option",{
                        value:"country",children:"Country"
                      })]
                    })]
                  })
                }),jsxRuntimeExports.jsx("div",{
                  children:jsxRuntimeExports.jsxs("button",{
                    onClick:()=>{
                      R(B=>B==="asc"?"desc":"asc")
                    },type:"button",className:"btn-bloopi btn-sort",title:"Order By",children:[jsxRuntimeExports.jsx("span",{
                      className:"btn-text",children:"Order By"
                    }),D==="asc"?jsxRuntimeExports.jsx(BsSortUp,{
                      className:"btn-icon"
                    }):jsxRuntimeExports.jsx(BsSortDown,{
                      className:"btn-icon"
                    })]
                  })
                })]
              })]
            }),!y.hasErr&&(g||!g&&p===null)&&jsxRuntimeExports.jsx("div",{
              className:"loading-box mg-tp-20",children:jsxRuntimeExports.jsxs("p",{
                className:"loading-box-text",children:[jsxRuntimeExports.jsx("svg",{
                  className:"loader",fill:"currentColor",stroke:"currentColor",viewBox:"25 25 50 50",children:jsxRuntimeExports.jsx("circle",{
                    cx:"50",cy:"50",r:"20"
                  })
                }),jsxRuntimeExports.jsx("span",{
                  children:g?"Loading bids...":"Something went wrong. Reload bids?..."
                })]
              })
            }),!g&&y.hasErr&&jsxRuntimeExports.jsx("p",{
              className:"errorMsgBox mg-tp-20",children:y.errMsg
            }),p?.length===0&&jsxRuntimeExports.jsx("div",{
              className:"mg-tp-20 mg-bm-10",children:jsxRuntimeExports.jsx("p",{
                children:"No bid submitted yet or bids on this project are not visible"
              })
            }),P==="stats"?jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment,{
              children:!g&&!y.hasErr&&jsxRuntimeExports.jsx(BidStatsView,{
                chartData:L,bidStats:T,userRank:n,selectedBidId:_,tips:b,projectDetails:i
              })
            }):jsxRuntimeExports.jsx("div",{
              className:"bids-wrapper mg-tp-20",children:!g&&!y.hasErr&&jsxRuntimeExports.jsx("ul",{
                className:"bid-items-wrapper",children:p?.length>0&&p?.map(B=>{
                  const U=l?.users[B.bidder_id],q=N.has(B.id),it=B.description?.length>90?`${B.description.substring(0,90)
                  }`:B.description,W=`responsiveness-${Math.round(U?.responsiveness||0)
                  }`;let G=U?.public_name||U?.display_name?.trim();return U?.corporate?.status&&U?.corporate?.status==="active"&&U?.company?.trim()!==""&&(G=U?.company?.trim()),jsxRuntimeExports.jsxs("li",{
                    className:`single-bid-item ${B.award_status
                    } ${W
                    }`,children:[jsxRuntimeExports.jsxs("div",{
                      className:"bid-heading-wrapper",children:[jsxRuntimeExports.jsx("div",{
                        className:"bid-img-wrapper",children:jsxRuntimeExports.jsx("img",{
                          src:`https:${U?.avatar_large_cdn
                          }`,alt:`${U?.display_name
                          }'s avatar`
                        })
                      }),jsxRuntimeExports.jsxs("div",{
                        className:"bid-content-wrapper",children:[jsxRuntimeExports.jsxs("div",{
                          className:"bidder-title-wrapper",children:[jsxRuntimeExports.jsx("span",{
                            className:"bidder-title",children:G
                          }),jsxRuntimeExports.jsxs("a",{
                            className:"bidder-username",href:`${freelancerUrl
                            }/u/${U?.username
                            }`,target:"_blank",children:["@",U?.username]
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"bidder-badges-wrapper",children:[U?.status.freelancer_verified_user&&jsxRuntimeExports.jsx(HiBadgeCheck,{
                              title:"Verified Freelancer",className:"badge-icon color-verified"
                            }),U?.preferred_freelancer&&jsxRuntimeExports.jsx(SiFreelancer,{
                              title:"Preferred Freelancer",className:"badge-icon color-preferred-freelancer"
                            }),U?.corporate?.status&&U?.corporate?.status==="active"&&jsxRuntimeExports.jsx(PiBuildingsFill,{
                              title:"Corporate Freelancer",className:"badge-icon color-company"
                            })]
                          })]
                        }),jsxRuntimeExports.jsxs("div",{
                          className:"bidder-reputation-wrapper",children:[jsxRuntimeExports.jsxs("div",{
                            className:"bidder-overall-wrapper",children:[jsxRuntimeExports.jsxs("div",{
                              title:"Overall Rating",className:"icon-overall",children:[jsxRuntimeExports.jsx(StarRatingSingle,{
                                rating:U?.reputation.entire_history.overall.toFixed(1),className:"icon"
                              }),jsxRuntimeExports.jsx("span",{
                                className:"font-description font-lg",children:U?.reputation.entire_history.overall.toFixed(1)
                              })]
                            }),jsxRuntimeExports.jsxs("div",{
                              title:"Number of reviews",className:"icon-overall",children:[jsxRuntimeExports.jsx(IoChatbox,{
                                className:"icon color-warning"
                              }),jsxRuntimeExports.jsx("span",{
                                className:"font-description font-lg",children:U?.reputation.entire_history.reviews
                              })]
                            }),jsxRuntimeExports.jsxs("div",{
                              title:"General Earning Score",className:"icon-overall",children:[jsxRuntimeExports.jsx(HiCurrencyDollar,{
                                className:"icon color-success"
                              }),jsxRuntimeExports.jsx("span",{
                                className:"font-description font-lg",children:roundToFixed(U?.reputation?.earnings_score,1)
                              })]
                            }),jsxRuntimeExports.jsxs("div",{
                              title:"Recent Earning Score",className:"icon-overall",children:[jsxRuntimeExports.jsx(FaSackDollar,{
                                className:"icon color-preferred-freelancer"
                              }),jsxRuntimeExports.jsx("span",{
                                className:"font-description font-lg",children:roundToFixed(B?.reputation?.earnings_score,1)
                              })]
                            }),jsxRuntimeExports.jsxs("div",{
                              title:"Percentage of successfully completed jobs",className:"icon-overall",children:[jsxRuntimeExports.jsx(RiDonutChartLine,{
                                className:"icon color-verified"
                              }),jsxRuntimeExports.jsxs("span",{
                                className:"font-description font-lg",children:[(100*U?.reputation.entire_history.completion_rate).toFixed(0),"%"]
                              })]
                            }),jsxRuntimeExports.jsxs("div",{
                              title:"Bid Score",className:"icon-overall",children:[jsxRuntimeExports.jsx(MdLeaderboard,{
                                className:"icon color-primary"
                              }),jsxRuntimeExports.jsx("span",{
                                className:"font-description font-lg",children:roundToFixed(B.b_score,2)
                              })]
                            })]
                          }),jsxRuntimeExports.jsx("div",{
                            className:"bidder-location-wrapper",children:U?.location?.country?.name&&jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
                              children:[jsxRuntimeExports.jsx("div",{
                                className:"font-title font-lg",children:U?.location?.country?.name
                              }),jsxRuntimeExports.jsx("img",{
                                className:"flag",src:`https:${U?.location?.country?.flag_url_cdn
                                }`,alt:U?.location?.country?.name
                              })]
                            })
                          })]
                        }),jsxRuntimeExports.jsx("div",{
                          className:"bidder-tagline-wrapper",children:jsxRuntimeExports.jsx("p",{
                            className:"font-title font-sm",children:U?.tagline
                          })
                        })]
                      }),jsxRuntimeExports.jsxs("div",{
                        className:"bid-summary-wrapper",children:[jsxRuntimeExports.jsx("p",{
                          className:"font-description font-sm",children:formatTimeDifference(i.submitdate,B.submitdate)
                        }),jsxRuntimeExports.jsx("p",{
                          className:"font-description font-xs",children:B.bidsubmit_score
                        }),!B.sealed&&jsxRuntimeExports.jsxs("p",{
                          className:"mg-tp-5",children:[jsxRuntimeExports.jsx("span",{
                            className:"font-title font-lg font-bold",children:B.amount
                          })," ",jsxRuntimeExports.jsx("span",{
                            className:"font-title font-md",children:i.currency.code
                          })]
                        }),B.sponsored&&jsxRuntimeExports.jsx("p",{
                          className:"mg-tp-5",children:jsxRuntimeExports.jsx("span",{
                            className:"bid-upgrade-tagline sponsored",children:"Sponsored"
                          })
                        }),B.highlighted&&jsxRuntimeExports.jsx("p",{
                          className:"mg-tp-5",children:jsxRuntimeExports.jsx("span",{
                            className:"bid-upgrade-tagline highlighted",children:"Highlighted"
                          })
                        }),B.sealed&&jsxRuntimeExports.jsx("p",{
                          className:"mg-tp-5",children:jsxRuntimeExports.jsx("span",{
                            className:"bid-upgrade-tagline sealed",children:"Sealed"
                          })
                        })]
                      }),(B.award_status==="awarded"||B.award_status==="rejected"||B.award_status==="canceled")&&jsxRuntimeExports.jsx("span",{
                        className:"award-status-tag",children:B.award_status
                      })]
                    }),B.description?.trim()!==""&&jsxRuntimeExports.jsx("div",{
                      className:"bidder-description",children:jsxRuntimeExports.jsxs("p",{
                        className:"font-description font-md",children:[q?B.description:it,B.description.length>100&&!q&&jsxRuntimeExports.jsx("button",{
                          onClick:()=>Y(B.id),className:"more-button",children:"more..."
                        }),q&&jsxRuntimeExports.jsx("button",{
                          onClick:()=>Y(B.id),className:"more-button",children:"less"
                        })]
                      })
                    })]
                  },B.id)
                })
              })
            })]
          })]
        })
      })]
    })
  })
},
BloopiIconWhite=({
  className:e
})=>jsxRuntimeExports.jsx("svg",{
  className:`bloopi-icon-white ${e||""
  }`,viewBox:"0 0 36 36",xmlnsXlink:"http://www.w3.org/1999/xlink",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
    d:"M32.33 18.026c2.258 1.797 3.67 4.673 3.67 7.96C36 31.532 31.906 36 26.824 36H0V15.971h10.965v8.012h15.859c.988.051 1.74.924 1.74 2.003 0 1.078-.752 1.951-1.74 2.003H7.34v-8.012h-3.67v12.017h23.2c3.011 0 5.458-2.67 5.458-6.008 0-3.133-2.305-5.803-5.176-5.957H14.635v-4.006h12.377c2.964-.154 5.317-2.722 5.317-6.009 0-3.338-2.447-6.008-5.458-6.008H3.67V8.01h23.153c.988.052 1.74.925 1.74 2.003 0 1.079-.752 1.952-1.74 2.003H0V0h26.824C31.906 0 36 4.468 36 10.014c0 3.287-1.412 6.163-3.67 8.012z",style:{
      fill:"#fff"
    }
  })
}),
RecentProjectsBox=({
  recentProjects:e,showRecentProjectsDropdown:i,setShowRecentProjectsDropdown:s,browserEncryptKey:r,unseenCountRecentProjects:a,setUnseenCountRecentProjects:n,unseenIdsRefRecentProjects:o,prevProjectsRefRecentProjects:l
})=>{
  const c=useStartBidStore(f=>f.startBid),
  [p,d]=reactExports.useState(!1),
  [u,x]=reactExports.useState(!1);
  reactExports.useEffect(()=>{
    if(!e||e.length===0)return;const f=l.current,y=[];e.forEach(m=>{
      const b=m.projectId;f.find(E=>E.projectId===b)||y.push(b)
    }),y.length>0&&(o.current.clear(),y.forEach(m=>o.current.add(m)),n(o.current.size)),l.current=e
  },[e]),
  reactExports.useEffect(()=>{
    if(a>0){
      d(!0);const f=setTimeout(()=>d(!1),400);return()=>clearTimeout(f)
    }
  },[a]),
  reactExports.useEffect(()=>{
    if(i){
      x(!0);const f=setTimeout(()=>x(!1),400);return()=>clearTimeout(f)
    }
  },[i]);
  const g=()=>{
    window.parent.postMessage({
      tabID:r.tab_id,type:"OPEN_SIDE_PANEL",page:"LiveBidList"
    },"*")
  };
  return jsxRuntimeExports.jsxs("div",{
    className:"recentProjectsLiveBox-parent",onMouseEnter:()=>{
      s(!0)
    },onMouseLeave:()=>{
      o.current.clear(),n(0),s(!1)
    },children:[jsxRuntimeExports.jsxs("button",{
      onClick:g,className:"recentProjectsLiveBox-Navicon",children:[a>0&&jsxRuntimeExports.jsx(motion.span,{
        animate:p?{
          scale:[1,1.3,1]
        }
        :{
          
        },transition:{
          duration:.4
        },className:"seen-updates",children:jsxRuntimeExports.jsx(TbBellRingingFilled,{
          
        })
      }),jsxRuntimeExports.jsx(BloopiIconWhite,{
        
      }),jsxRuntimeExports.jsx("div",{
        className:"rr-live-icon "+(c?"is-live":""),children:jsxRuntimeExports.jsx("div",{
          className:"rr-rec-container",children:jsxRuntimeExports.jsx("svg",{
            height:"10",width:"10",className:"rr-blinking",children:jsxRuntimeExports.jsx("circle",{
              cx:"5",cy:"5",r:"3",className:"rr-record-circle"
            })
          })
        })
      })]
    }),i&&jsxRuntimeExports.jsx("div",{
      className:"recentProjects-dropdown",children:jsxRuntimeExports.jsxs(motion.div,{
        animate:u?{
          scale:[.95,1]
        }
        :{
          
        },transition:{
          duration:.1
        },className:"recentProjects-dropdown-wrapper",children:[jsxRuntimeExports.jsx("div",{
          className:"recentProjects-dropdown-header",children:jsxRuntimeExports.jsxs("div",{
            className:"header-titleWrapper",children:[jsxRuntimeExports.jsxs("div",{
              style:{
                display:"flex",justifyContent:"space-between",width:"100%",gap:"10px"
              },children:[jsxRuntimeExports.jsx("h4",{
                className:"header-title font-title font-lg font-bold",children:"Live Bidding Status"
              }),jsxRuntimeExports.jsxs("button",{
                className:"btn-bloopi-texticon header-title font-title font-lg font-bold",onClick:g,children:[jsxRuntimeExports.jsx("span",{
                  children:"Show Side Panel"
                }),jsxRuntimeExports.jsx(TbLayoutSidebarRightExpandFilled,{
                  fill:"#1772eb",style:{
                    width:"18px",height:"auto"
                  }
                })]
              })]
            }),jsxRuntimeExports.jsx("p",{
              className:"font-description font-sm mg-tp-5",children:"View the latest bid activity in real-time. See up to 20 recent bids as they come in."
            })]
          })
        }),jsxRuntimeExports.jsx("ul",{
          className:"recentProjects-list",children:e&&e.length>0?[...e].map((f,y)=>jsxRuntimeExports.jsxs("li",{
            className:"recentProjects-listitem",children:[jsxRuntimeExports.jsxs("div",{
              className:"listImg",children:[jsxRuntimeExports.jsx("svg",{
                className:"eye-icon "+(o.current.has(f.projectId)?"not-seen":""),viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:jsxRuntimeExports.jsx("path",{
                  d:"M4 12C4 12 5.6 7 12 7M12 7C18.4 7 20 12 20 12M12 7V4M18 5L16 7.5M6 5L8 7.5M15 13C15 14.6569 13.6569 16 12 16C10.3431 16 9 14.6569 9 13C9 11.3431 10.3431 10 12 10C13.6569 10 15 11.3431 15 13Z",stroke:"inherit","stroke-linecap":"round","stroke-linejoin":"round"
                })
              }),!o.current.has(f.projectId)&&jsxRuntimeExports.jsx(IoCheckmarkDone,{
                className:"eyeChecked-icon"
              }),f.details?.upgrades?.recruiter?jsxRuntimeExports.jsxs("svg",{
                className:"rr-project-icon",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 128 128",fill:"none",children:[jsxRuntimeExports.jsx("path",{
                  fill:"#fff",d:"M26 33.964v27.89a45.235 45.235 0 0 0 8.337 25.667 44.597 44.597 0 0 0 21.408 16.214l4.057 1.512a12.08 12.08 0 0 0 8.396 0l4.057-1.512a44.596 44.596 0 0 0 21.408-16.214A45.232 45.232 0 0 0 102 61.854v-27.89a5.637 5.637 0 0 0-.927-3.079 5.56 5.56 0 0 0-2.453-2.056A87.028 87.028 0 0 0 64 22.005a87.028 87.028 0 0 0-34.62 6.825 5.56 5.56 0 0 0-2.453 2.056 5.634 5.634 0 0 0-.927 3.08Z"
                }),jsxRuntimeExports.jsx("path",{
                  stroke:"#1772EB","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"3.54",d:"M26 33.964v27.89a45.235 45.235 0 0 0 8.337 25.667 44.597 44.597 0 0 0 21.408 16.214l4.057 1.512a12.08 12.08 0 0 0 8.396 0l4.057-1.512a44.597 44.597 0 0 0 21.408-16.214A45.233 45.233 0 0 0 102 61.854v-27.89a5.637 5.637 0 0 0-.927-3.079 5.56 5.56 0 0 0-2.453-2.056A87.028 87.028 0 0 0 64 22.005a87.028 87.028 0 0 0-34.62 6.825 5.56 5.56 0 0 0-2.453 2.056 5.634 5.634 0 0 0-.927 3.08Z"
                }),jsxRuntimeExports.jsx("path",{
                  stroke:"#1772EB","stroke-miterlimit":"10","stroke-width":"4",d:"M49 40h16.507a8.763 8.763 0 1 1 0 17.526H49m6.64-17.5v32.872m-6.559 0h13.28"
                }),jsxRuntimeExports.jsx("path",{
                  stroke:"#1772EB","stroke-width":"4",d:"M57.457 57.677h5.912a4 4 0 0 1 3.737 2.573l3.806 9.966a4.001 4.001 0 0 0 3.737 2.573h4.105"
                })]
              }):jsxRuntimeExports.jsxs("svg",{
                className:"rr-project-icon",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 128 128",fill:"none",children:[jsxRuntimeExports.jsx("path",{
                  fill:"#fff",d:"M44.832 30h44.124s3.394 0 3.394 3.394v39.522s0 3.394-3.394 3.394H44.832s-3.395 0-3.395-3.394V33.394s0-3.394 3.395-3.394Z"
                }),jsxRuntimeExports.jsx("path",{
                  fill:"#ACCCF8",d:"M102.468 64.179a3.385 3.385 0 0 0-.697-2.827 3.4 3.4 0 0 0-2.632-1.246H57.39a3.394 3.394 0 0 1-3.33-2.715l-.944-4.752a3.394 3.394 0 0 0-3.33-2.716H27.862a3.394 3.394 0 0 0-3.33 4.073l8.825 44.125a3.394 3.394 0 0 0 3.33 2.715H92.35a3.394 3.394 0 0 0 3.327-2.715l6.791-33.942Z"
                }),jsxRuntimeExports.jsx("path",{
                  stroke:"#1772EB","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"3.54",d:"M41.438 53.336V34.394A3.395 3.395 0 0 1 44.832 31h44.124a3.394 3.394 0 0 1 3.394 3.394V60M51.621 40h28.85M65.197 50.183h15.274"
                }),jsxRuntimeExports.jsx("path",{
                  fill:"#fff",d:"M57.39 60.106a3.394 3.394 0 0 1-3.33-2.715l-.943-4.752a3.394 3.394 0 0 0-3.33-2.716H27.862a3.394 3.394 0 0 0-3.326 4.073l8.825 44.125a3.394 3.394 0 0 0 3.326 2.715h4.48l40.73-40.73H57.391Z"
                }),jsxRuntimeExports.jsx("path",{
                  stroke:"#1772EB","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"3.54",d:"M102.468 64.179a3.385 3.385 0 0 0-.697-2.827 3.4 3.4 0 0 0-2.632-1.246H57.39a3.394 3.394 0 0 1-3.33-2.715l-.944-4.752a3.394 3.394 0 0 0-3.33-2.716H27.862a3.394 3.394 0 0 0-3.33 4.073l8.825 44.125a3.394 3.394 0 0 0 3.33 2.715H92.35a3.394 3.394 0 0 0 3.327-2.715l6.791-33.942Z"
                })]
              }),jsxRuntimeExports.jsxs("div",{
                className:"list-priceTag",children:[jsxRuntimeExports.jsxs("span",{
                  className:"font-description font-xs",children:[f.details?.budget?.minimum,"-",f.details?.budget?.maximum," ",f.details?.currency?.code]
                }),f.details?.type==="hourly"&&jsxRuntimeExports.jsx("span",{
                  className:"font-description font-xss",children:"Hourly"
                })]
              })]
            }),jsxRuntimeExports.jsxs("div",{
              className:"listContent",children:[jsxRuntimeExports.jsxs("div",{
                className:"listContentHeading",children:[jsxRuntimeExports.jsx("div",{
                  className:"listTitleWrapper",children:jsxRuntimeExports.jsx("h3",{
                    className:"ListTitle font-title font-md font-bold",children:jsxRuntimeExports.jsx("a",{
                      href:freelancerUrl+"/projects/"+f.details?.seo_url,target:"_blank",rel:"noopener noreferrer",children:f.details?.title||"N/A"
                    })
                  })
                }),jsxRuntimeExports.jsxs("div",{
                  className:"ListDateWrapper mg-tp-5",children:[jsxRuntimeExports.jsxs("div",{
                    className:"projectDate font-description font-xs",children:[jsxRuntimeExports.jsx("em",{
                      className:"font-italic",children:"Project: "
                    }),jsxRuntimeExports.jsxs("span",{
                      children:[" ",f.details?.submitdate?new Date(1e3*f.details.submitdate).toLocaleString():"N/A"]
                    })]
                  }),jsxRuntimeExports.jsxs("div",{
                    className:"bidDate font-description font-xs",children:[jsxRuntimeExports.jsx("em",{
                      className:"font-italic",children:f.status==="filtered"||f.status==="error"?"Dif:":"Bid:"
                    }),jsxRuntimeExports.jsxs("span",{
                      children:[" ",f.details?.submitdate?formatTimeDifference(f.details.submitdate,Math.floor(f.timestamp/1e3)):"N/A"]
                    })]
                  })]
                })]
              }),jsxRuntimeExports.jsxs("div",{
                className:"bidStatusWrapper mg-tp-5",children:[jsxRuntimeExports.jsx("div",{
                  className:`bidStatusTag listTag tagStatus-${f.status
                  }`,children:f.status==="tabOpened"?"Tab opened":f.status
                }),(f.status==="filtered"||f.status==="error"||f.status==="processed"||f.status==="waiting")&&jsxRuntimeExports.jsx("div",{
                  className:`statusReason bid-status-${f.status
                  }`,children:f.reason||"N/A"
                }),f?.details?.aiStatus&&f?.details?.aiStatus==="fallback"&&jsxRuntimeExports.jsx("div",{
                  className:`bidStatusTag listTag tagStatus-${f?.details?.aiStatus
                  }`,children:"Fallback Bid"
                })]
              })]
            })]
          },y)):jsxRuntimeExports.jsx("li",{
            className:"recentProjects-listitem border-tp-light",style:{
              paddingInline:"10px"
            },children:jsxRuntimeExports.jsx("p",{
              className:"font-description font-md",children:"Biding not started yet."
            })
          })
        })]
      })
    })]
  })
},
sectionVariants={
  hidden:{
    opacity:0,
    x:-20
  },
  visible:e=>({
    opacity:1,x:0,transition:{
      duration:.5,ease:[.42,0,.58,1],delay:.1*e
    }
  })
},
BodyComponent=()=>{
  const[e,i]=reactExports.useState(!1),
  [s,r]=reactExports.useState("auto"),
  [a,n]=reactExports.useState(!1),
  o=reactExports.useRef(null),
  l=reactExports.useRef(null);
  reactExports.useEffect(()=>{
    const $=setTimeout(()=>{
      const pt=l?.current?.scrollHeight;pt&&r(pt),n(!0)
    },400),et=setTimeout(()=>{
      r("auto")
    },800);return()=>{
      clearTimeout($),clearTimeout(et)
    }
  },[e]);
  const[c,p]=reactExports.useState(window.location.href),
  [d,u]=reactExports.useState(!1),
  [x,g]=reactExports.useState(!1),
  [f,y]=reactExports.useState(!1),
  [m,b]=reactExports.useState(null),
  [E,_]=reactExports.useState(null),
  [k,P]=reactExports.useState(null),
  [M,j]=reactExports.useState(null),
  [C,D]=reactExports.useState(null),
  [R,S]=reactExports.useState(""),
  [V,N]=reactExports.useState(!1),
  [I,L]=reactExports.useState({
    hasErr:!1,errMsg:""
  }),
  {
    browserEncryptKey:F,
    setBrowserEncryptKey:at
  }
  =useBrowserEncryptKeyStore(),
  {
    freelancerAPI:A,
    setFreelancerAPI:T
  }
  =useFreelancerAPIStore(),
  {
    AIModel:O,
    setAIModel:J
  }
  =useAIModelStore(),
  {
    user:Y,
    setUser:B
  }
  =useUserStore(),
  [U,q]=reactExports.useState(""),
  {
    startBid:it,
    setStartBid:W
  }
  =useStartBidStore(),
  [G,X]=reactExports.useState(!1),
  [Z,st]=reactExports.useState({
    hasErr:!1,errMsg:""
  }),
  [rt,ot]=reactExports.useState(!1),
  [K,yt]=reactExports.useState({
    hasErr:!1,errMsg:""
  }),
  [ct,bt]=reactExports.useState(!1),
  [vt,Et]=reactExports.useState(!1),
  [dt,jt]=reactExports.useState(!1),
  [xt,kt]=reactExports.useState(!1),
  [St,gt]=reactExports.useState(!1),
  [At,Dt]=reactExports.useState(!1),
  [Tt,Ft]=reactExports.useState(!1),
  [wt,lt]=reactExports.useState(!1),
  [_t,Gt]=reactExports.useState(!1),
  [Mt,Xt]=reactExports.useState(null),
  [Rt,Vt]=reactExports.useState(!1),
  [Zt,se]=reactExports.useState(!1),
  [It,Jt]=reactExports.useState(0),
  Ht=reactExports.useRef(new Set),
  Qt=reactExports.useRef([]),
  [H,Q]=reactExports.useState(null),
  [tt,ht]=reactExports.useState(!1),
  [Ct,Bt]=reactExports.useState(!1),
  [ut,$t]=reactExports.useState(null),
  [je,ue]=reactExports.useState(!1),
  [Ce,Ae]=reactExports.useState(!1),
  [Ot,re]=reactExports.useState(null),
  [we,fe]=reactExports.useState(!1),
  [Me,Re]=reactExports.useState(!1),
  [Nt,ae]=reactExports.useState(null),
  [De,ge]=reactExports.useState(!1),
  [Te,Fe]=reactExports.useState(!1),
  [te,xe]=reactExports.useState(!1),
  [Ie,Be]=reactExports.useState(!1),
  [Ne,Le]=reactExports.useState(!1),
  [Wt,ne]=reactExports.useState(null),
  [Ve,Oe]=reactExports.useState(!1),
  [ze,Ge]=reactExports.useState(!1),
  ye=new Date,
  ee=Y?.subscriptionExpireDate&&parseDate(Y?.subscriptionExpireDate.toString());
  reactExports.useEffect(()=>{
    U!==""&&Y.userSig&&((async $=>{
      await setStorage(F.key,F.tab_id,"user",JSON.stringify($))
    })({
      ...Y,username_current:U
    }),isUserSigValid(Y).then($=>{
      U===Y.username_account&&U===Y.username_api&&Y?.subscriptionStatus!==""&&$&&ee&&ee>=ye?y(!0):y(!1)
    }))
  },[U,f,Y,c,U]),
  reactExports.useEffect(()=>{
    const $=document.getElementById("encrypt_key_div");if($){
      const et=$.getAttribute("data-key"),pt=$.getAttribute("data-tab-id");et&&pt&&at({
        key:base64ToUint8Array(et),tab_id:Number(pt)
      });const ft=$.getAttribute("data-project-details");if(ft){
        const Pt=JSON.parse(ft);b(Pt.id),_(Pt)
      }
      const mt=$.getAttribute("data-should-bid");if(mt){
        const Pt=JSON.parse(mt);D(Pt)
      }
      const nt=$.getAttribute("data-project-owner");if(nt){
        const Pt=JSON.parse(nt);j(Pt)
      }
      $.remove()
    }
  },[F]),
  reactExports.useEffect(()=>{
    H||Q(autoBidConfigDefaults),ut||$t(AutoBidDailyLimitDefault),Ot||re(notificationSettingDefaults),Nt||ae(initialAutoBidHistory),Wt||ne(aiChatAgent_UserConfigDefault),F.key&&(!vt&&!ct&&initialGetLocalStorageData("freelancerAPI",A,T,Et,bt,F.key,F.tab_id),!xt&&!dt&&initialGetLocalStorageData("aiModellocalStorage",O,J,kt,jt,F.key,F.tab_id),!At&&!St&&initialGetLocalStorageData("user",Y,B,Dt,gt,F.key,F.tab_id),!wt&&!Tt&&initialGetLocalStorageData("startBid",it,W,lt,Ft,F.key,F.tab_id),!Ct&&!tt&&initialGetLocalStorageData("autoBidConfig",H,Q,Bt,ht,F.key,F.tab_id).then(()=>{
      ht(!0)
    }),!Ce&&!je&&initialGetLocalStorageData("autoBidDailyLimit",ut,$t,Ae,ue,F.key,F.tab_id).then(()=>{
      ue(!0)
    }),!Me&&!we&&initialGetLocalStorageData("notificationSetting",Ot,re,Re,fe,F.key,F.tab_id).then(()=>{
      fe(!0)
    }),!Te&&!De&&initialGetLocalStorageData("autoBidHistory",Nt,ae,Fe,ge,F.key,F.tab_id).then(()=>{
      ge(!0)
    }),!Zt&&!Rt&&initialGetLocalStorageData("recentProjects",Mt,Xt,se,Vt,F.key,F.tab_id),!Ne&&!Ie&&initialGetLocalStorageData("isAiChatAgentActive",te,xe,Le,Be,F.key,F.tab_id),!ze&&!Ve&&initialGetLocalStorageData("aiChatAgent_UserConfig",Wt,ne,Ge,Oe,F.key,F.tab_id))
  },[F,O,A,Y,it,H,Ot,Nt,Mt,Wt,te]),
  reactExports.useEffect(()=>{
    const $=async et=>{
      if(et.origin===window.location.origin&&et.data&&et.data.tabID&&et.data.tabID===F.tab_id&&et.data.storage&&et.data.type==="storageChange"){
        const{
          key:pt,data:ft
        }
        =et.data,mt=await decryptMessage(F.key,ft.data,ft.iv);let nt=null;if(mt!=null)try{
          nt=JSON.parse(mt)
        }
        catch{
          nt=mt
        }
        switch(pt){
          case"freelancerAPI":areObjectsEqual(nt,A)||T(nt||freelancerAPIInitial);break;case"aiModellocalStorage":areObjectsEqual(nt,O)||J(nt||AIModelInitial);break;case"user":areObjectsEqual(nt,Y)||B(nt||userInitial);break;case"startBid":nt!==it&&W(nt||!1);break;case"autoBidConfig":areObjectsEqual(nt,H)||Q(nt||autoBidConfigDefaults);break;case"autoBidDailyLimit":areObjectsEqual(nt,ut)||$t(nt||AutoBidDailyLimitDefault);break;case"notificationSetting":re(nt||notificationSettingDefaults);break;case"autoBidHistory":ae(nt||initialAutoBidHistory);break;case"recentProjects":areObjectsEqual(nt,Mt)||Xt(nt||[]);break;case"isAiChatAgentActive":areObjectsEqual(nt,te)||xe(nt!=null&&nt);break;case"aiChatAgent_UserConfig":areObjectsEqual(nt,Wt)||ne(nt||aiChatAgent_UserConfigDefault)
        }
      }
    };return F.key&&window.addEventListener("message",$),()=>{
      F.key&&window.removeEventListener("message",$)
    }
  },[F,A,O,Y,it,Mt,Wt,te]),
  reactExports.useEffect(()=>{
    F?.tab_id&&window.postMessage({
      type:"BODYCOMPONENT_READY",tabID:F.tab_id
    },"*")
  },[F]),
  reactExports.useEffect(()=>{
    const $=async et=>{
      if(et.origin===window.location.origin&&et.data&&et.data.tabID&&et.data.tabID===F.tab_id&&et.data.type==="INTER_SELF_BIDSCORE"){
        const{
          data:pt
        }
        =et.data;P(pt.bidScore.result)
      }
    };return F.key&&window.addEventListener("message",$),()=>{
      F.key&&window.removeEventListener("message",$)
    }
  },[F,k]);
  const[He,oe]=reactExports.useState(!1);
  reactExports.useEffect(()=>{
    let $=document.querySelector(".rr_recentProjectsLiveBox");f?$?(ReactDOM.createRoot($).render(jsxRuntimeExports.jsx(RecentProjectsBox,{
      recentProjects:Mt,showRecentProjectsDropdown:_t,setShowRecentProjectsDropdown:Gt,browserEncryptKey:F,unseenCountRecentProjects:It,setUnseenCountRecentProjects:Jt,unseenIdsRefRecentProjects:Ht,prevProjectsRefRecentProjects:Qt
    })),oe(!1)):He||(oe(!0),waitForElement("app-navigation-primary .NavigationItem.NavigationItem--secondary fl-highlight").then(et=>{
      $=document.createElement("div"),$.className="rr_recentProjectsLiveBox",et?.before($),ReactDOM.createRoot($).render(jsxRuntimeExports.jsx(RecentProjectsBox,{
        recentProjects:Mt,showRecentProjectsDropdown:_t,setShowRecentProjectsDropdown:Gt,browserEncryptKey:F,unseenCountRecentProjects:It,setUnseenCountRecentProjects:Jt,unseenIdsRefRecentProjects:Ht,prevProjectsRefRecentProjects:Qt
      })),oe(!1)
    })):$&&$.remove()
  },[f,Mt,_t,F]),
  reactExports.useEffect(()=>{
    let $;if(F.key&&Y&&St&&Y.username_account!==""&&Y.username_api!==""&&Y.secretKeyID!==""&&U===""){
      Y.lastFDR!==""&&isFDROldEnough(Y.lastFDR)&&(async()=>await setStorage(F.key,F.tab_id,"userNeedUpdate","true"))();const et="app-user-card fl-username .Username-userId";$=new MutationObserver((ft,mt)=>{
        const nt=document.querySelector(et);if(nt){
          mt.disconnect();const Pt=getMostDecentChildText(nt);q(Pt?.replace("@",""))
        }
      }),$.observe(document.body,{
        childList:!0,subtree:!0
      });const pt=document.querySelector(et);if(pt){
        $.disconnect();const ft=getMostDecentChildText(pt);q(ft?.replace("@",""))
      }
    }
    else q("");return()=>{
      $&&$.disconnect()
    }
  },[F,Y,St,c]),
  reactExports.useEffect(()=>{
    const $=new MutationObserver(()=>{
      const et=window.location.href;et!==c&&(p(et),ie(!1),S(""),D(null))
    });return $.observe(document.body,{
      childList:!0,subtree:!0
    }),isFreelancerProjectPage(c)?(u(!0),isFreelancerProjectDetailsPage(c)?g(!0):g(!1)):u(!1),()=>{
      $.disconnect(),b(null),_(null),j(null)
    }
  },[c]),
  reactExports.useEffect(()=>{
    let $;if(d){
      if(!m){
        const et=extractProjectUrl(c);if(et){
          if(f&&!E&&!G&&ct&&A.key!==""&&A.status<300){
            const pt=mt=>{
              if(mt?.projects.length===1){
                let nt=mt.projects[0];_(nt),b(nt.id)
              }
              else if(x){
                X(!0);const nt="app-project-view-details .ProjectDetailsFooter-left p";$=new MutationObserver((zt,Kt)=>{
                  const Se=document.querySelector(nt);if(Se){
                    Kt.disconnect();const Pe=getMostDecentChildText(Se);if(Pe){
                      const Ue=extractProjectId(Pe.trim());b(Ue)
                    }
                    X(!1)
                  }
                }),$.observe(document.body,{
                  childList:!0,subtree:!0
                });const Pt=document.querySelector(nt);if(Pt){
                  $.disconnect();const zt=getMostDecentChildText(Pt);if(zt){
                    const Kt=extractProjectId(zt.trim());b(Kt)
                  }
                }
              }
            },ft=generateProjectUrlByUrl(et);getFreelancerProjectData(F.key,F.tab_id,A,ft,X,st,pt).then(mt=>{
              mt||yt({
                hasErr:!0,errMsg:"Failed to load project owner data"
              })
            })
          }
        }
        else if(x){
          const pt="app-project-view-details app-project-details-card .ProjectDetailsFooter-left p";$=new MutationObserver((mt,nt)=>{
            const Pt=document.querySelector(pt);if(Pt){
              nt.disconnect();const zt=getMostDecentChildText(Pt);if(zt){
                const Kt=extractProjectId(zt.trim());b(Kt)
              }
            }
          }),$.observe(document.body,{
            childList:!0,subtree:!0
          });const ft=document.querySelector(pt);if(ft){
            $.disconnect();const mt=getMostDecentChildText(ft);if(mt){
              const nt=extractProjectId(mt.trim());b(nt)
            }
          }
        }
      }
      if(f&&C&&C==="openTabAutoFill"&&R===""&&H&&E&&O&&dt&&O.key!==""&&!V&&x){
        N(!0);const et=generateBidPrompt(autoBidConfigDefaults.bid_initial_instruction,H.bid_prompt,autoBidConfigDefaults.bid_middle_instruction,E);getAIBidText(F.key,F.tab_id,{
          AIModel:O,promptTxt:et
        }).then(pt=>{
          pt.hasErr?L({
            hasErr:!0,errMsg:pt.msg
          }):(L({
            hasErr:!1,errMsg:""
          }),S(removePlaceholders(pt.msg)),D(null)),N(!1)
        })
      }
    }
    return()=>{
      $&&$.disconnect()
    }
  },[d,f,c,C,E,O,dt,H,F,x]),
  reactExports.useEffect(()=>{
    f&&R&&R.trim()!==""&&x&&waitForElement("app-bid-form fl-textarea textarea",3e5).then($=>{
      $&&typeContentToInput($,R)
    })
  },[R,f,x]);
  const[ve,be]=reactExports.useState(!1),
  [$e,le]=reactExports.useState(!1),
  [We,ie]=reactExports.useState(!1);
  reactExports.useEffect(()=>{
    if(d){
      let $=document.querySelector(".bidlist-btn-box");m&&E&&f&&ct&&ct&&A.key!==""&&A.status<300?$?(ReactDOM.createRoot($).render(jsxRuntimeExports.jsx(BidsListBtn,{
        setShowBidslistPopup:ie
      })),le(!1)):$e||(le(!0),waitForElement("app-project-view-header app-project-summary .Container").then(et=>{
        $=document.createElement("div"),$.className="bidlist-btn-box",et?.prepend($),ReactDOM.createRoot($).render(jsxRuntimeExports.jsx(BidsListBtn,{
          setShowBidslistPopup:ie
        })),le(!1)
      })):$&&$.remove()
    }
    if(x){
      let $=document.querySelector(".ai-generate-box");if(m){
        if(f&&!E&&!G&&ct&&A.key!==""&&A.status<300){
          const et=ft=>{
            if(ft?.projects.length===1){
              let mt=ft.projects[0];_(mt),b(mt.id)
            }
          },pt=generateProjectUrlByID(m);getFreelancerProjectData(F.key,F.tab_id,A,pt,X,st,et).then(ft=>{
            ft||yt({
              hasErr:!0,errMsg:"Failed to load project owner data"
            })
          })
        }
        $?ReactDOM.createRoot($).render(jsxRuntimeExports.jsx(AIGenerateBtnBox,{
          isAllowedToBid:f,isProjectLoading:G,projectLoadErr:Z,projectDetails:E,setProjectBidAIText:S,projectBidAITextErr:I,setProjectBidAITextErr:L,projectBidAITextLoading:V,setProjectBidAITextLoading:N,autoBidConfig:H
        })):ve||(waitForElement("app-project-details-freelancer app-bid-form .BidHeader",3e5).then(et=>{
          $=document.createElement("div"),$.className="ai-generate-box",et?.appendChild($),ReactDOM.createRoot($).render(jsxRuntimeExports.jsx(AIGenerateBtnBox,{
            isAllowedToBid:f,isProjectLoading:G,projectLoadErr:Z,projectDetails:E,setProjectBidAIText:S,projectBidAITextErr:I,setProjectBidAITextErr:L,projectBidAITextLoading:V,setProjectBidAITextLoading:N,autoBidConfig:H
          })),be(!1)
        }),be(!0))
      }
      else $&&$.remove()
    }
  },[f,m,A,ct,E,G,Z,M,I,V,H,ve,x]);
  const[Ee,ke]=reactExports.useState(!1);
  reactExports.useEffect(()=>{
    if(x){
      let $=document.querySelector(".project-owner-box");if($?ReactDOM.createRoot($).render(jsxRuntimeExports.jsx(ProjectOwnerBox,{
        isAllowedToBid:f,isProjectOwnerLoading:rt,projectOwnerLoadErr:K,projectOwnerInfo:M,browserEncryptKey:F,freelancerAPI:A,selfBidScore:k,projectDetails:E,isProjectLoading:G,projectLoadErr:Z
      })):Ee||(waitForElement("app-employer-info fl-list",3e5).then(et=>{
        $=document.createElement("div"),$.className="project-owner-box",et?.prepend($),ReactDOM.createRoot($).render(jsxRuntimeExports.jsx(ProjectOwnerBox,{
          isAllowedToBid:f,isProjectOwnerLoading:rt,projectOwnerLoadErr:K,projectOwnerInfo:M,browserEncryptKey:F,freelancerAPI:A,selfBidScore:k,projectDetails:E,isProjectLoading:G,projectLoadErr:Z
        })),ke(!1)
      }),ke(!0)),f&&E?.owner_id&&!M&&!rt&&ct&&A.key!==""&&A.status<300){
        const et=generateProjectOwnerUrlByID(E.owner_id);getFreelancerProjectData(F.key,F.tab_id,A,et,ot,yt,j)
      }
    }
  },[f,E,M,A,ct,rt,K,Ee,x,k]),
  reactExports.useEffect(()=>{
    const $=new Map,et=document.createElement("div"),pt=ft=>{
      if(ft.target instanceof HTMLTextAreaElement){
        const mt=ft.target.closest("app-messaging-chat-box app-messaging-thread-view .Content");if(mt&&!mt.querySelector(".ai-assistant-box")){
          et.className="ai-assistant-box",mt.appendChild(et);const nt=ReactDOM.createRoot(et);nt.render(jsxRuntimeExports.jsx(AIMessaginBox,{
            isAllowedToBid:f,textareaInput:ft.target,parent:mt
          })),$.set(et,nt)
        }
      }
    };return f&&document.addEventListener("focusin",pt),()=>{
      f&&document.removeEventListener("focusin",pt),$.delete(et)
    }
  },[f,c]);
  let Ut={
    hasErr:!1,
    errMsg:""
  };
  A&&(A.status>299||A.errMsg!=="")&&(Ut={
    hasErr:!0,errMsg:A.errMsg!==""?A.errMsg:"Freelancer API Key missing."
  });
  let qt={
    hasErr:!1,
    errMsg:""
  };
  O&&(O.status>299||O.errMsg!=="")&&(qt={
    hasErr:!0,errMsg:O.errMsg!==""?O.errMsg:"AI API Key missing."
  });
  let Yt,
  Lt={
    hasErr:!1,
    errMsg:""
  };
  !St||!Y||Y.username_account!==""&&Y.clientKeyID!==""&&Y.username_account===Y.username_api&&Y.username_account===Y.username_current&&Y.username_api===Y.username_current&&Y.subscriptionStatus?St&&Y&&Y?.subscriptionStatus!==""&&ee&&ee<ye&&(Lt={
    hasErr:!0,errMsg:"Subscription Expired."
  }):Lt={
    hasErr:!0,
    errMsg:"You are not logged in to BLOOPI account."
  },
  Y&&Y.subscriptionExpireDate&&Y.subscriptionExpireDate?.toString().trim()!==""&&(Yt=subsDaysDifference(Y.subscriptionExpireDate.toString()));
  let he="profile",
  ce="aimodels",
  pe="membership",
  de="setting",
  me="autobidhistory";
  A&&A?.key!==""&&O&&O?.key!==""&&Y&&Y?.username_account&&Y?.clientKeyID&&Y?.secretKeyID&&Y.username_account===Y.username_api&&Y.username_account===Y.username_current&&Y.username_api===Y.username_current&&Y.subscriptionStatus||(he=ce=pe=de=me="");
  const _e=new Date().getFullYear();
  return jsxRuntimeExports.jsxs(AnimatePresence,{
    children:[jsxRuntimeExports.jsx("div",{
      className:"page-sidePanel "+(e?"open":""),children:jsxRuntimeExports.jsxs("div",{
        className:"sidePanel-inner",children:[jsxRuntimeExports.jsxs("button",{
          className:"sidePanel-toggle",type:"button",onClick:()=>{
            const $=o?.current?.scrollHeight;$&&r($),i(et=>!et),n(!1)
          },children:[!e&&jsxRuntimeExports.jsx(RiArrowRightWideFill,{
            
          }),e&&jsxRuntimeExports.jsx(RiArrowLeftWideFill,{
            
          })]
        }),jsxRuntimeExports.jsx("div",{
          style:{
            height:s==="auto"?"auto":`${s
            }px`,overflow:"hidden",transition:"height 0.4s ease"
          },ref:o,className:"sidePanel-mainContent",children:jsxRuntimeExports.jsx("div",{
            ref:l,className:"sidePanel-content-wrapper",children:jsxRuntimeExports.jsx("div",{
              className:"sidePanel-content",children:jsxRuntimeExports.jsxs("div",{
                className:"sidePanel-content-inner",children:[jsxRuntimeExports.jsxs("div",{
                  className:"sidePanel-header",children:[!e&&jsxRuntimeExports.jsx(motion.div,{
                    initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:0,variants:sectionVariants,className:"sidePanel-icon",children:jsxRuntimeExports.jsx(BloopiIcon,{
                      
                    })
                  }),e&&jsxRuntimeExports.jsxs(motion.div,{
                    initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:0,variants:sectionVariants,className:"sidePanel-full",children:[jsxRuntimeExports.jsx(BloopiLogoLight,{
                      
                    }),jsxRuntimeExports.jsx(BloopiLogoDark,{
                      
                    })]
                  })]
                }),jsxRuntimeExports.jsxs("div",{
                  className:"sidePanel-body",children:[jsxRuntimeExports.jsx("div",{
                    className:"sidePanel-section",children:jsxRuntimeExports.jsxs("div",{
                      className:"inner",children:[!e&&jsxRuntimeExports.jsxs(motion.button,{
                        onClick:$=>gotoOptions(F.tab_id,$,he),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:1,variants:sectionVariants,className:"sidePanel-icon",children:[jsxRuntimeExports.jsx(SiFreelancer,{
                          className:"icon"
                        }),Ut.hasErr?jsxRuntimeExports.jsx(TiWarning,{
                          className:"warning"
                        }):jsxRuntimeExports.jsx(FaCheckCircle,{
                          className:"ok"
                        })]
                      }),e&&jsxRuntimeExports.jsxs(motion.button,{
                        onClick:$=>gotoOptions(F.tab_id,$,he),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:1,variants:sectionVariants,className:"sidePanel-full",children:[jsxRuntimeExports.jsx("div",{
                          className:"full-icon",children:jsxRuntimeExports.jsx(SiFreelancer,{
                            className:"icon"
                          })
                        }),jsxRuntimeExports.jsxs("div",{
                          className:"full-content",children:[jsxRuntimeExports.jsx("h3",{
                            className:"full-heading",children:"Freelancer API"
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"full-details",children:[Y&&Y.username_api&&jsxRuntimeExports.jsxs("p",{
                              className:"description mg-tp-5",children:["@",Y.username_api," ",Ut.hasErr?jsxRuntimeExports.jsx(TiWarning,{
                                className:"warning"
                              }):jsxRuntimeExports.jsx(FaCheckCircle,{
                                className:"ok"
                              })]
                            }),Ut.hasErr&&jsxRuntimeExports.jsx("p",{
                              className:"full-error mg-tp-5",children:Ut.errMsg
                            })]
                          })]
                        })]
                      })]
                    })
                  }),jsxRuntimeExports.jsx("div",{
                    className:"sidePanel-section",children:jsxRuntimeExports.jsxs("div",{
                      className:"inner",children:[!e&&jsxRuntimeExports.jsxs(motion.button,{
                        onClick:$=>gotoOptions(F.tab_id,$,ce),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:2,variants:sectionVariants,className:"sidePanel-icon",children:[jsxRuntimeExports.jsx(MdOutlineAutoAwesome,{
                          className:"icon"
                        }),qt.hasErr?jsxRuntimeExports.jsx(TiWarning,{
                          className:"warning"
                        }):jsxRuntimeExports.jsx(FaCheckCircle,{
                          className:"ok"
                        })]
                      }),e&&jsxRuntimeExports.jsxs(motion.button,{
                        onClick:$=>gotoOptions(F.tab_id,$,ce),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:2,variants:sectionVariants,className:"sidePanel-full",children:[jsxRuntimeExports.jsx("div",{
                          className:"full-icon",children:jsxRuntimeExports.jsx(MdOutlineAutoAwesome,{
                            className:"icon"
                          })
                        }),jsxRuntimeExports.jsxs("div",{
                          className:"full-content",children:[jsxRuntimeExports.jsx("h3",{
                            className:"full-heading",children:"AI API"
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"full-details",children:[O&&O.model&&jsxRuntimeExports.jsxs("p",{
                              className:"description mg-tp-5",children:[O.provider," - ",O.model," ",qt.hasErr?jsxRuntimeExports.jsx(TiWarning,{
                                className:"warning"
                              }):jsxRuntimeExports.jsx(FaCheckCircle,{
                                className:"ok"
                              })]
                            }),qt.hasErr&&jsxRuntimeExports.jsx("p",{
                              className:"full-error mg-tp-5",children:qt.errMsg
                            })]
                          })]
                        })]
                      })]
                    })
                  }),jsxRuntimeExports.jsx("div",{
                    className:"sidePanel-section",children:jsxRuntimeExports.jsxs("div",{
                      className:"inner",children:[!e&&jsxRuntimeExports.jsxs(motion.button,{
                        onClick:$=>gotoOptions(F.tab_id,$,pe),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:3,variants:sectionVariants,className:"sidePanel-icon",children:[jsxRuntimeExports.jsx(MdCardMembership,{
                          className:"icon"
                        }),Lt.hasErr?jsxRuntimeExports.jsx(TiWarning,{
                          className:"warning"
                        }):jsxRuntimeExports.jsx(FaCheckCircle,{
                          className:"ok"
                        })]
                      }),e&&jsxRuntimeExports.jsxs(motion.button,{
                        onClick:$=>gotoOptions(F.tab_id,$,pe),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:3,variants:sectionVariants,className:"sidePanel-full",children:[jsxRuntimeExports.jsx("div",{
                          className:"full-icon",children:jsxRuntimeExports.jsx(MdCardMembership,{
                            className:"icon"
                          })
                        }),jsxRuntimeExports.jsxs("div",{
                          className:"full-content",children:[jsxRuntimeExports.jsx("h3",{
                            className:"full-heading",children:"Subscription"
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"full-details",children:[!Lt.hasErr&&Yt&&jsxRuntimeExports.jsxs("p",{
                              className:`description mg-tp-5 ${Yt&&"color-"+Yt.status
                              }`,children:[Yt.msg," ",Lt.hasErr?jsxRuntimeExports.jsx(TiWarning,{
                                className:"warning"
                              }):jsxRuntimeExports.jsx(FaCheckCircle,{
                                className:"ok"
                              })]
                            }),Lt.hasErr&&jsxRuntimeExports.jsx("p",{
                              className:"full-error mg-tp-5",children:Lt.errMsg
                            })]
                          })]
                        })]
                      })]
                    })
                  }),f&&(Ot?.bid==="autoBidOnly"||Ot?.bid==="autoBid&OpenTab")&&jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment,{
                    children:jsxRuntimeExports.jsx("div",{
                      className:"sidePanel-section",children:jsxRuntimeExports.jsxs("div",{
                        className:"inner",children:[!e&&jsxRuntimeExports.jsxs(motion.button,{
                          onClick:$=>gotoOptions(F.tab_id,$,me),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:4,variants:sectionVariants,className:"sidePanel-icon",style:{
                            flexDirection:"column",gap:0,paddingBlock:0
                          },children:[jsxRuntimeExports.jsx(TbReportMoney,{
                            className:"icon icon-stroke"
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"sidePanel-vertical-icon-box",children:[jsxRuntimeExports.jsxs("span",{
                              className:"sidePanel-desc-icon sidePanel-desc-success",children:[Nt?.totalSuccessAutoBids," ",jsxRuntimeExports.jsx(FaCheckCircle,{
                                className:"bid-success-icon"
                              })]
                            }),jsxRuntimeExports.jsxs("span",{
                              className:"sidePanel-desc-icon sidePanel-desc-failed",children:[Nt?.totalFailedAutoBids," ",jsxRuntimeExports.jsx(TiWarning,{
                                className:"bid-failed-icon"
                              })]
                            })]
                          })]
                        }),e&&jsxRuntimeExports.jsxs(motion.button,{
                          onClick:$=>gotoOptions(F.tab_id,$,me),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:4,variants:sectionVariants,className:"sidePanel-full",children:[jsxRuntimeExports.jsx("div",{
                            className:"full-icon",children:jsxRuntimeExports.jsx(TbReportMoney,{
                              className:"icon icon-stroke"
                            })
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"full-content",children:[jsxRuntimeExports.jsxs("h3",{
                              className:"full-heading",children:["Auto Bids ",jsxRuntimeExports.jsx("small",{
                                style:{
                                  fontSize:"0.8em",fontWeight:"normal",opacity:.8,color:"inherit"
                                },children:"(Last 2 Days)"
                              })]
                            }),jsxRuntimeExports.jsx("div",{
                              className:"full-details mg-tp-5",children:jsxRuntimeExports.jsxs("div",{
                                className:"sidePanel-vertical-icon-box",children:[jsxRuntimeExports.jsxs("span",{
                                  className:"sidePanel-desc-icon sidePanel-desc-success",children:[jsxRuntimeExports.jsx(FaCheckCircle,{
                                    className:"bid-success-icon"
                                  })," Success Bids: ",Nt?.totalSuccessAutoBids]
                                }),jsxRuntimeExports.jsxs("span",{
                                  className:"sidePanel-desc-icon sidePanel-desc-failed",children:[jsxRuntimeExports.jsx(TiWarning,{
                                    className:"bid-failed-icon"
                                  })," Failed Bids: ",Nt?.totalFailedAutoBids]
                                })]
                              })
                            })]
                          })]
                        }),!e&&ut?.daily_limit&&jsxRuntimeExports.jsxs(motion.div,{
                          initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:5,variants:sectionVariants,className:"sidePanel-icon mg-tp-5",style:{
                            flexDirection:"column",gap:0,paddingBlock:0
                          },children:[jsxRuntimeExports.jsx(BsFillStoplightsFill,{
                            className:"icon"
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"sidePanel-vertical-icon-box",style:{
                              marginTop:"-4px"
                            },children:[jsxRuntimeExports.jsx("span",{
                              className:"sidePanel-desc-icon sidePanel-desc-success font-bold color-blue",children:ut?.daily_limit
                            }),jsxRuntimeExports.jsx("span",{
                              className:"sidePanel-desc-icon sidePanel-desc-failed "+(ut?.dailyAutoBidCount&&ut?.dailyAutoBidCount>=ut?.daily_limit?"color-freelancer-pink2":"color-success"),children:ut?.dailyAutoBidCount||0
                            })]
                          })]
                        }),e&&ut?.daily_limit&&jsxRuntimeExports.jsxs(motion.div,{
                          initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:5,variants:sectionVariants,className:"sidePanel-full",children:[jsxRuntimeExports.jsx("div",{
                            className:"full-icon",children:jsxRuntimeExports.jsx(BsFillStoplightsFill,{
                              className:"icon"
                            })
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"full-content",children:[jsxRuntimeExports.jsx("h3",{
                              className:"full-heading",children:"Auto Bids Daily Limit"
                            }),jsxRuntimeExports.jsxs("div",{
                              className:"full-details mg-tp-5",style:{
                                display:"flex",justifyContent:"space-between",gap:"10px",width:"100%"
                              },children:[jsxRuntimeExports.jsxs("div",{
                                className:"sidePanel-vertical-icon-box",style:{
                                  flex:1
                                },children:[jsxRuntimeExports.jsxs("span",{
                                  className:"sidePanel-desc-icon sidePanel-desc-success font-bold color-blue",children:["Limit: ",ut?.daily_limit]
                                }),jsxRuntimeExports.jsxs("span",{
                                  className:"sidePanel-desc-icon sidePanel-desc-failed "+(ut?.dailyAutoBidCount&&ut?.dailyAutoBidCount>=ut?.daily_limit?"color-freelancer-pink2":"color-success"),children:["Used: ",ut?.dailyAutoBidCount||0]
                                })]
                              }),jsxRuntimeExports.jsxs("button",{
                                onClick:async()=>{
                                  if(ut&&F){
                                    const $={
                                      ...ut,dailyAutoBidCount:0
                                    };await setStorage(F.key,F.tab_id,"autoBidDailyLimit",JSON.stringify($))
                                  }
                                },className:"btn-bloopi btn-border xsmall",style:{
                                  padding:"5px 10px",fontSize:"10px",width:"auto"
                                },type:"button",children:[jsxRuntimeExports.jsx(TfiReload,{
                                  style:{
                                    height:"inherit",width:"auto"
                                  },className:"btn-icon"
                                }),jsxRuntimeExports.jsx("span",{
                                  className:"btn-text",children:"Reset Today"
                                })]
                              })]
                            })]
                          })]
                        })]
                      })
                    })
                  }),f&&A&&ct&&A.key!==""&&A.status<300&&O&&dt&&O.key!==""&&jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment,{
                    children:[jsxRuntimeExports.jsx("div",{
                      className:"sidePanel-section",children:jsxRuntimeExports.jsxs("div",{
                        className:"inner",children:[!e&&jsxRuntimeExports.jsx(motion.button,{
                          onClick:$=>gotoOptions(F.tab_id,$,de),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:5,variants:sectionVariants,className:"sidePanel-icon",children:jsxRuntimeExports.jsx(MdOutlineSettingsSuggest,{
                            className:"icon"
                          })
                        }),e&&jsxRuntimeExports.jsxs(motion.button,{
                          onClick:$=>gotoOptions(F.tab_id,$,de),initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:5,variants:sectionVariants,className:"sidePanel-full",children:[jsxRuntimeExports.jsx("div",{
                            className:"full-icon",children:jsxRuntimeExports.jsx(MdOutlineSettingsSuggest,{
                              className:"icon"
                            })
                          }),jsxRuntimeExports.jsxs("div",{
                            className:"full-content",children:[jsxRuntimeExports.jsx("h3",{
                              className:"full-heading",children:"Bid Setting"
                            }),jsxRuntimeExports.jsx("div",{
                              className:"full-details",children:jsxRuntimeExports.jsx("p",{
                                className:"description mg-tp-5",children:"Modify your bid setting"
                              })
                            })]
                          })]
                        })]
                      })
                    }),jsxRuntimeExports.jsx("div",{
                      className:"sidePanel-section",children:jsxRuntimeExports.jsx("div",{
                        className:"inner",children:jsxRuntimeExports.jsx(ActionBox,{
                          isAllowedToBid:f,isMainSidePanelOpen:e,animateSidePanelSections:a,sectionVariants,autoBidDailyLimit:ut,notificationSetting:Ot
                        })
                      })
                    })]
                  })]
                }),jsxRuntimeExports.jsxs("div",{
                  className:"sidePanel-footer",children:[e&&jsxRuntimeExports.jsxs(motion.p,{
                    initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:6,variants:sectionVariants,className:"footerNote",children:["© ",_e," ",jsxRuntimeExports.jsx("a",{
                      className:"btn-link",href:blerpifyUrl,target:"_blank",children:"BLERPIFY"
                    }),". All rights reserved."]
                  }),!e&&jsxRuntimeExports.jsxs(motion.p,{
                    initial:"hidden",animate:a?"visible":"hidden",exit:"hidden",custom:6,variants:sectionVariants,className:"footerNote",children:["© ",_e,jsxRuntimeExports.jsx("br",{
                      
                    }),jsxRuntimeExports.jsx("a",{
                      className:"btn-link",href:blerpifyUrl,target:"_blank",children:"BLERPIFY"
                    })]
                  })]
                })]
              })
            })
          })
        })]
      })
    }),We&&m&&E&&d&&f&&ct&&ct&&A.key!==""&&jsxRuntimeExports.jsx(BidsListPopup,{
      setShowBidslistPopup:ie,projectDetails:E
    })]
  })
},
componentContainer=document.createElement("div");
document.body.appendChild(componentContainer);
const root=ReactDOM.createRoot(componentContainer);
root.render(jsxRuntimeExports.jsx(BodyComponent,{
  
}));
