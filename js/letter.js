(() => {
const $=id=>document.getElementById(id);
const ids=["lName","lEmail","lPhone","lLocation","company","role","recipientName","opening","strengths","closing"];
const t=k=>window.I18N[window.currentLang||"pt"][k]||k;
function render(){
 const v=id=>$(id).value.trim();
 $("plName").textContent=v("lName")||t("fullName");
 $("plContact").textContent=[v("lEmail"),v("lPhone")].filter(Boolean).join(" · ")||"email@example.com · +258";
 $("plLocation").textContent=v("lLocation");
 $("plDate").textContent=new Intl.DateTimeFormat(window.currentLang==="en"?"en-GB":"pt-PT",{day:"numeric",month:"long",year:"numeric"}).format(new Date());
 $("plRecipient").textContent=v("recipientName")||"Departamento de Recursos Humanos";
 $("plSubject").textContent=(window.currentLang==="en"?"Subject: Application for ":"Assunto: Candidatura à vaga de ")+(v("role")||"...");
 $("plGreeting").textContent=window.currentLang==="en"?"Dear Hiring Manager,":"Exmos. Senhores,";
 [["plOpening","opening","O teu parágrafo de apresentação aparecerá aqui."],["plStrengths","strengths","Descreve aqui a tua experiência e os teus pontos fortes."],["plClosing","closing","O teu parágrafo final aparecerá aqui."]].forEach(([target,source,placeholder])=>{const el=$(target);el.textContent=v(source)||placeholder;el.classList.toggle("placeholder",!v(source))});
 $("plSignoff").textContent=t("signoff");$("plSignature").textContent=v("lName")||t("fullName");
}
function save(){const d={};ids.forEach(id=>d[id]=$(id).value);localStorage.setItem("cvpro_letter",JSON.stringify(d))}
function load(){try{const d=JSON.parse(localStorage.getItem("cvpro_letter")||"{}");ids.forEach(id=>$(id).value=d[id]||"")}catch(e){}render()}
ids.forEach(id=>$(id).addEventListener("input",()=>{render();save()}));
$("clearLetter").addEventListener("click",()=>{if(!confirm(window.currentLang==="en"?"Clear all letter information?":"Queres apagar todos os dados da carta?"))return;ids.forEach(id=>$(id).value="");render();save()});
$("printLetter").addEventListener("click",()=>{document.body.classList.remove("printing-cv");document.body.classList.add("printing-letter");window.print()});
window.addEventListener("afterprint",()=>document.body.classList.remove("printing-cv","printing-letter"));
window.renderLetter=render;window.loadLetter=load;
})();