(()=>{
const installed=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const guide=document.createElement('dialog');
guide.id='iosGuide';
guide.setAttribute('aria-label','Install Digital Tasbih');
guide.innerHTML=`<strong>Digital Tasbih · iPhone</strong><p>১. এই পেজটি Safari-তে খুলুন।</p><p>২. Share থেকে <b>Add to Home Screen</b> বেছে নিন।</p><p>৩. <b>Open as Web App</b> দেখালে চালু করে Add চাপুন।</p><p>হোম স্ক্রিনের আইকন থেকে প্রথমবার ইন্টারনেট চালু রেখে খুলুন। ডেটা এই ডিভাইসেই থাকে। গুরুত্বপূর্ণ তথ্যের ব্যাকআপ রাখুন।</p><small role="status">Preparing offline access…</small><button>অ্যাপে যান · Continue</button>`;
document.body.append(guide);
guide.querySelector('button').onclick=()=>guide.close();
if(!installed && (new URLSearchParams(location.search).has('install')||/iPhone|iPad|iPod/.test(navigator.userAgent)))guide.showModal();
const report=text=>{
guide.querySelector('small').textContent=text;
if(installed){
 const a=document.createElement('aside');a.role='status';a.textContent=text;a.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99999;background:#06382e;color:white;padding:7px 15px;border-radius:14px;font:13px system-ui;pointer-events:none;white-space:nowrap';document.body.append(a);setTimeout(()=>a.remove(),3200);
}};
(async()=>{
try{
const sw=navigator.serviceWorker;
const reg=await sw.register('./sw.js');
await Promise.race([sw.ready,new Promise((_,fail)=>setTimeout(fail,90000))]);
const ch=new MessageChannel();
ch.port1.onmessage=e=>report(e.data?'Offline ready · অফলাইনে প্রস্তুত':'Offline unavailable');
reg.active?.postMessage('status',[ch.port2]);
}catch{report('Offline not confirmed · ইন্টারনেট চালু রাখুন')}
})();
})();