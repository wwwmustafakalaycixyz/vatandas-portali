const $=id=>document.getElementById(id);
const fmt=n=>Number(n||0).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})+" TL";
const num=(n,d=2)=>Number(n||0).toLocaleString("tr-TR",{minimumFractionDigits:d,maximumFractionDigits:d});
let summary="";
function calc(){
 const area=Number($("area").value||0)*Math.max(1,Number($("floors").value||1));
 const cVol=area*(Number($("cCoef").value)||0),sKg=area*(Number($("sCoef").value)||0);
 const cCost=cVol*(Number($("cPrice").value)||0),sCost=sKg*(Number($("sPrice").value)||0),total=cCost+sCost;
 $("kpis").innerHTML=`<div class="kpi"><span>Toplam alan</span><strong>${num(area,0)} m²</strong></div><div class="kpi"><span>Beton (${num(cVol,1)} m³)</span><strong>${fmt(cCost)}</strong></div><div class="kpi"><span>Demir (${num(sKg/1000,2)} ton)</span><strong>${fmt(sCost)}</strong></div><div class="kpi"><span>Genel toplam</span><strong>${fmt(total)}</strong></div>`;
 const pct=Math.min(100,Math.max(0,Number($("downPct").value)||0)),count=Math.max(1,parseInt($("count").value)||1);
 const down=total*pct/100,remaining=total-down;
 $("installments").innerHTML=`<div class="kpi"><span>Peşinat (%${pct})</span><strong>${fmt(down)}</strong></div><div class="kpi"><span>Kalan tutar</span><strong>${fmt(remaining)}</strong></div><div class="kpi"><span>${count} eşit taksit</span><strong>${fmt(remaining/count)} / ay</strong></div>`;
 summary=`Beton ve Demir Metraj Ön Hesabı\nToplam alan: ${num(area,0)} m²\nBeton: ${num(cVol,1)} m³ - ${fmt(cCost)}\nDemir: ${num(sKg/1000,2)} ton - ${fmt(sCost)}\nToplam: ${fmt(total)}\nPeşinat: ${fmt(down)}\n${count} taksit: ${fmt(remaining/count)}`;
}
["area","floors","cCoef","cPrice","sCoef","sPrice","downPct","count"].forEach(id=>$(id).addEventListener("input",calc));
$("calcBtn").addEventListener("click",calc);
$("share").addEventListener("click",()=>{calc();open("https://wa.me/?text="+encodeURIComponent(summary),"_blank","noopener,noreferrer")});
calc();
