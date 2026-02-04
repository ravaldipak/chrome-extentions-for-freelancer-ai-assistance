let i,
y=!1;
const u=[],
l=[];
function _(a,t){
  y?window.parent.postMessage(t,"*"):a==="projectIds"?u.push(t):a==="chatData"&&l.push(t)
}
window.addEventListener("message",a=>{
  a.origin===window.location.origin&&a.data&&a.data.type==="BODYCOMPONENT_READY"&&(y=!0,u.forEach(t=>window.parent.postMessage(t,"*")),u.length=0,l.forEach(t=>window.parent.postMessage(t,"*")),l.length=0)
});
const c=new Map;
setInterval(function(){
  const a=Date.now();for(const[t,p]of c.entries())a-p>3e5&&c.delete(t)
},12e4),
(()=>{
  window.addEventListener("message",function(e){
    e.origin===window.location.origin&&e.data&&e.data.tabID&&(e.data.type==="CONTENTSCRIPT_TAB_ID"&&(i=e.data.tabID),e.data.tabID)
  });const a=window.WebSocket;class t extends a{
    constructor(s,n){
      super(s,n),this.addEventListener("message",d=>{
        if(d.data.trim().startsWith('a["{')){
          const h=d.data.replace(/^[a-zA-Z]\[/,"").replace(/\]$/,"");try{
            const w=JSON.parse(h),o=JSON.parse(w);if((o?.body?.type?.toLowerCase()??"")?.includes("project")&&o?.body?.data?.id){
              const r=o?.body.data.id;c.has(r)||(c.set(r,Date.now()),window.parent.postMessage({
                tabID:i,type:"INTER_NOTIFICATION",data:{
                  wsProjectData:o?.body.data
                }
              },"*"))
            }
            else if(o?.channel==="user"&&o?.body?.type==="private"&&o?.body?.data?.thread_details.thread_type==="private_chat"){
              const r=o?.body?.data;_("chatData",{
                tabID:i,type:"CHAT_DATA",data:{
                  chatData:r
                }
              })
            }
          }
          catch{
            return null
          }
        }
      })
    }
  }
  t.CONNECTING=a.CONNECTING,t.OPEN=a.OPEN,t.CLOSING=a.CLOSING,t.CLOSED=a.CLOSED,t.prototype=a.prototype,window.WebSocket=t;const p=window.XMLHttpRequest;window.XMLHttpRequest=class extends p{
    _url="";_method="";_headers={
      
    };_body=null;open(e,s,n,d,h){
      return this._url=s.toString(),this._method=e,super.open(e,s,n??!0,d??null,h??null)
    }
    setRequestHeader(e,s){
      return this._headers[e]=s,super.setRequestHeader(e,s)
    }
    send(e){
      return this._body=e,this.addEventListener("load",()=>{
        try{
          const s=this._url;if(this._method,this._headers,this._body,s.includes("freelancer")&&this.status,s.includes("freelancer")&&this.status,s.includes("/projects/0.1/projects/")&&s.includes("bid_score?")&&this.status===200){
            const n=JSON.parse(this.responseText);_("projectIds",{
              tabID:i,type:"INTER_SELF_BIDSCORE",data:{
                bidScore:n
              }
            })
          }
        }
        catch{
          
        }
      }),super.send(e)
    }
  }
})();
