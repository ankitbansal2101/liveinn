"use client";

import Script from "next/script";

declare global {
  interface Window {
    chatbase?: ((...args: unknown[]) => unknown) & {
      q?: unknown[];
    };
  }
}

const CHATBASE_ID = "FUP5V8C7jB_qnBhXoaofq";

export function ChatbaseWidget() {
  return (
    <Script
      id="chatbase-init"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
(function(){
  if(!window.chatbase||window.chatbase("getState")!=="initialized"){
    window.chatbase=(...arguments)=>{
      if(!window.chatbase.q){window.chatbase.q=[]}
      window.chatbase.q.push(arguments)
    };
    window.chatbase=new Proxy(window.chatbase,{
      get(target,prop){
        if(prop==="q"){return target.q}
        return(...args)=>target(prop,...args)
      }
    })
  }
  const onLoad=function(){
    const script=document.createElement("script");
    script.src="https://www.chatbase.co/embed.min.js";
    script.id="${CHATBASE_ID}";
    script.domain="www.chatbase.co";
    document.body.appendChild(script)
  };
  if(document.readyState==="complete"){onLoad()}
  else{window.addEventListener("load",onLoad)}
})();
        `.trim(),
      }}
    />
  );
}
