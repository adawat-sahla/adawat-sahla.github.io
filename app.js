const $=i=>document.getElementById(i);
const n=(v,d=0)=>Number(v).toLocaleString('ar-EG',{maximumFractionDigits:d});
const today=()=>new Date().toISOString().slice(0,10);
function show(o,h){o.innerHTML=h;o.className='res on'}
