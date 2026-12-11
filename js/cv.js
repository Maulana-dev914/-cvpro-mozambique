(() => {
const $ = id => document.getElementById(id);
const fields = ["fullName","profession","location","email","phone","website","summary","skills","languages"];
let photoData = "";
const expList = $("experienceList"), eduList = $("educationList");
const t = key => window.I18N[window.currentLang || "pt"][key] || key;
function addEntry(type, data={}) {
  const isExp = type === "experience", container = isExp ? expList : eduList;
  const card = document.createElement("div"); card.className = "repeat-card";
  const items = isExp
    ? [["role",data.role||"",t("rolePlaceholder")],["org",data.org||"",t("orgPlaceholder")],["period",data.period||"",t("periodPlaceholder")],["desc",data.desc||"",t("descPlaceholder"),true]]
    : [["degree",data.degree||"",t("degreePlaceholder")],["school",data.school||"",t("schoolPlaceholder")],["period",data.period||"",t("periodPlaceholder")]];
  card.innerHTML = '<button class="remove-entry" type="button" aria-label="Remove">×</button><div class="field-grid"></div>';
  const grid = card.querySelector(".field-grid");
  items.forEach(([id,val,placeholder,full]) => {
    const label=document.createElement("label"); label.className="field"+(full?" full":"");
    const input=full?document.createElement("textarea"):document.createElement("input");
    if(full) input.rows=2;
    input.placeholder=placeholder; input.value=val; input.dataset.entry=id;
    label.append(input); grid.append(label);
  });
  card.querySelector(".remove-entry").addEventListener("click",()=>{card.remove(); renderCv(); saveCv();});
  card.addEventListener("input",()=>{renderCv();saveCv();});
  container.append(card); renderCv();
}
function entries(container){return [...container.querySelectorAll(".repeat-card")].map(card=>Object.fromEntries([...card.querySelectorAll("[data-entry]")].map(el=>[el.dataset.entry,el.value])))}
function getData(){const d={};fields.forEach(id=>d[id]=$(id).value);d.experience=entries(expList);d.education=entries(eduList);d.template=document.querySelector('input[name="template"]:checked')?.value||"classic";d.cvPurpose=$("cvPurpose").value;d.deliveryMode=$("deliveryMode").value;d.photoData=photoData;d.exportVersion=$("exportVersion").value;return d}
function setText(id,value,placeholder){$(id).textContent=value||placeholder||"";$(id).classList.toggle("placeholder",!value)}
function renderCv(){
 const d=getData(); setText("pName",d.fullName,t("fullName"));setText("pProfession",d.profession,t("profession"));
 const contact=[d.location,d.email,d.phone,d.website].filter(Boolean).join(" · ");setText("pContact",contact,"Cidade · email · telefone");
 setText("pSummary",d.summary,"O teu perfil profissional aparecerá aqui.");
 $("pExperience").innerHTML=""; if(!d.experience.length)$("pExperience").innerHTML='<p class="placeholder">'+t("experiencePlaceholder")+'</p>';
 d.experience.forEach(e=>{if(!Object.values(e).some(Boolean))return;const div=document.createElement("div");div.className="entry-preview";const top=document.createElement("div");top.className="entry-top";const role=document.createElement("span");role.textContent=e.role||"";const period=document.createElement("span");period.textContent=e.period||"";top.append(role,period);const sub=document.createElement("div");sub.className="entry-sub";sub.textContent=e.org||"";const desc=document.createElement("div");desc.className="entry-desc";desc.textContent=e.desc||"";div.append(top,sub,desc);$("pExperience").append(div)});
 $("pEducation").innerHTML=""; if(!d.education.length)$("pEducation").innerHTML='<p class="placeholder">'+t("educationPlaceholder")+'</p>';
 d.education.forEach(e=>{if(!Object.values(e).some(Boolean))return;const div=document.createElement("div");div.className="entry-preview";const top=document.createElement("div");top.className="entry-top";const degree=document.createElement("span");degree.textContent=e.degree||"";const period=document.createElement("span");period.textContent=e.period||"";top.append(degree,period);const school=document.createElement("div");school.className="entry-sub";school.textContent=e.school||"";div.append(top,school);$("pEducation").append(div)});
 const skills=d.skills.split(",").map(s=>s.trim()).filter(Boolean);$("pSkills").innerHTML="";skills.forEach(s=>{const li=document.createElement("li");li.textContent=s;$("pSkills").append(li)});
 setText("pLanguages",d.languages,"");
 $("pSkillsSection").style.display=skills.length?"":"none";$("pLanguagesSection").style.display=d.languages.trim()?"":"none";
 $("cvPreview").className="paper "+d.template;$("cvPreview").dataset.purpose=d.cvPurpose||"general";
 const photo=$("pPhoto");photo.src=photoData||"";photo.classList.toggle("hidden",!photoData||d.template==="ats"||d.deliveryMode==="platform"||(d.deliveryMode==="hybrid"&&d.exportVersion==="ats"));
 updateDeliveryAdvice();
}
function saveCv(){try{localStorage.setItem("cvpro_cv",JSON.stringify(getData()));$("saveStatus").textContent=t("autosaved")}catch(e){$("saveStatus").textContent=t("storageFull")}}
function loadCv(){try{const d=JSON.parse(localStorage.getItem("cvpro_cv")||"{}");fields.forEach(id=>$(id).value=d[id]||"");(d.experience||[]).forEach(e=>addEntry("experience",e));(d.education||[]).forEach(e=>addEntry("education",e));if(d.template){const radio=document.querySelector(`input[name="template"][value="${d.template}"]`);if(radio)radio.checked=true}photoData=d.photoData||"";if(d.cvPurpose)$("cvPurpose").value=d.cvPurpose;if(d.deliveryMode)$("deliveryMode").value=d.deliveryMode;if(d.exportVersion)$("exportVersion").value=d.exportVersion}catch(e){}renderCv();updateDeliveryAdvice()}
fields.forEach(id=>$(id).addEventListener("input",()=>{renderCv();saveCv()}));
function bindPicker(selectId,inputId){
 const picker=$(selectId), input=$(inputId);
 picker.addEventListener("change",()=>{
  const choice=picker.value.trim(); if(!choice)return;
  const values=input.value.split(",").map(v=>v.trim()).filter(Boolean);
  if(!values.some(v=>v.toLocaleLowerCase()===choice.toLocaleLowerCase())) values.push(choice);
  input.value=values.join(", ");
  picker.value="";
  input.dispatchEvent(new Event("input",{bubbles:true}));
 });
}
bindPicker("skillPicker","skills");
bindPicker("languagePicker","languages");
$("addExperience").addEventListener("click",()=>{addEntry("experience");saveCv()});$("addEducation").addEventListener("click",()=>{addEntry("education");saveCv()});
function updateDeliveryAdvice(){
 const mode=$("deliveryMode").value, hybrid=mode==="hybrid", physical=mode==="physical"||hybrid;
 const purpose=$("cvPurpose").value;
 const purposeMessages={general:t("purposeGeneralHelp"),first:t("purposeFirstHelp"),technical:t("purposeTechnicalHelp"),academic:t("purposeAcademicHelp"),creative:t("purposeCreativeHelp")};
 $("purposeAdvice").textContent=purposeMessages[purpose]||purposeMessages.general;
 $("photoControls").classList.toggle("hidden",!physical);
 $("physicalGuide").classList.toggle("hidden",!physical);
 $("hybridControls").classList.toggle("hidden",!hybrid);
 let recommendation=mode==="platform"?"ats":mode==="physical"?"modern":mode==="hybrid"?$("exportVersion").value==="ats"?"ats":"modern":"classic";
 const current=document.querySelector('input[name="template"]:checked')?.value;
 if(!window.templateManuallyChosen||!current||((mode==="platform"||hybrid&&$("exportVersion").value==="ats")&&current!=="ats")){
   const target=document.querySelector(`input[name="template"][value="${recommendation}"]`);
   if(target){target.checked=true;$("cvPreview").className="paper "+recommendation;$("cvPreview").dataset.purpose=purpose}
 }
 const advice=mode==="platform"?t("advicePlatform"):mode==="physical"?t("advicePhysical"):mode==="hybrid"?t("adviceHybrid"):t("adviceEmail");
 $("deliveryAdvice").textContent=advice;
 renderPhotoVisibility();
}
function renderPhotoVisibility(){
 const mode=$("deliveryMode").value, template=document.querySelector('input[name="template"]:checked')?.value;
 const visible=!!photoData&&(mode==="physical"||mode==="hybrid")&&template!=="ats"&&!(mode==="hybrid"&&$("exportVersion").value==="ats");
 $("pPhoto").classList.toggle("hidden",!visible);
 if(visible)$("pPhoto").src=photoData;
}
$("deliveryMode").addEventListener("change",()=>{window.templateManuallyChosen=false;updateDeliveryAdvice();renderCv();saveCv()});
$("cvPurpose").addEventListener("change",()=>{renderCv();saveCv()});
$("exportVersion").addEventListener("change",()=>{window.templateManuallyChosen=false;updateDeliveryAdvice();renderCv();saveCv()});
document.querySelectorAll('input[name="template"]').forEach(r=>r.addEventListener("change",()=>{window.templateManuallyChosen=true;renderCv();saveCv()}));
$("photoInput").addEventListener("change",event=>{
 const file=event.target.files&&event.target.files[0];if(!file)return;
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)){alert(t("photoInvalid"));event.target.value="";return}
 const reader=new FileReader();reader.onload=()=>{
  const img=new Image();img.onload=()=>{
   const max=560,scale=Math.min(1,max/Math.max(img.width,img.height)),canvas=document.createElement("canvas");
   canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
   canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
   photoData=canvas.toDataURL("image/jpeg",.76);renderCv();saveCv();
  };img.src=reader.result;
 };reader.readAsDataURL(file);
});
$("removePhoto").addEventListener("click",()=>{photoData="";$("photoInput").value="";renderCv();saveCv()});
$("clearCv").addEventListener("click",()=>{if(!confirm(window.currentLang==="en"?"Clear all resume information?":"Queres apagar todos os dados do CV?"))return;fields.forEach(id=>$(id).value="");expList.innerHTML="";eduList.innerHTML="";photoData="";$("photoInput").value="";$("cvPurpose").value="general";$("deliveryMode").value="platform";$("exportVersion").value="ats";window.templateManuallyChosen=false;renderCv();saveCv()});
$("printCv").addEventListener("click",()=>{document.body.classList.remove("printing-letter");document.body.classList.add("printing-cv");const mode=$("deliveryMode").value;if(mode==="platform"||mode==="hybrid"&&$("exportVersion").value==="ats"){const ats=document.querySelector('input[name="template"][value="ats"]');ats.checked=true;window.templateManuallyChosen=false;renderCv()}window.print()});

// Job matching: local, keyword-based assistance. It never creates qualifications.
const jobTerms = ["html","css","javascript","python","excel","word","powerpoint","contabilidade","gestão","projectos","projetos","comunicação","liderança","atendimento ao cliente","vendas","marketing","redes","informática","suporte técnico","programação","análise de dados","logística","recursos humanos","administração","inglês","português","trabalho em equipa","resolução de problemas","organização","planeamento","contabilidade","finanças","desenvolvimento web","base de dados","sql","design","negociação","pesquisa","relatórios","segurança informática","manutenção","gestão de tempo"];
function analyzeJob(){
 const title=document.getElementById("jobTitle").value.trim();
 const description=document.getElementById("jobDescription").value.trim();
 const company=document.getElementById("jobCompany").value.trim();
 if(!description){alert(window.currentLang==="en"?"Paste the job description first.":"Cola primeiro a descrição da vaga.");return}
 const d=getData();
 const cvText=[d.profession,d.summary,d.skills,d.languages,...d.experience.flatMap(x=>Object.values(x)),...d.education.flatMap(x=>Object.values(x))].join(" ").toLocaleLowerCase();
 const jobText=(title+" "+description).toLocaleLowerCase();
 const found=jobTerms.filter(term=>jobText.includes(term));
 const unique=[...new Set(found)];
 const matched=unique.filter(term=>cvText.includes(term));
 const missing=unique.filter(term=>!cvText.includes(term));
 const score=unique.length?Math.round(matched.length/unique.length*100):0;
 document.getElementById("matchScore").textContent=score+"%";
 document.getElementById("matchBar").style.width=score+"%";
 const renderTags=(id,items,missingFlag)=>{const el=document.getElementById(id);el.innerHTML="";if(!items.length){const span=document.createElement("span");span.className="save-status";span.textContent=window.currentLang==="en"?"No matching terms found.":"Nenhuma palavra-chave identificada.";el.append(span);return}items.forEach(term=>{const span=document.createElement("span");span.className="keyword"+(missingFlag?" missing":"");span.textContent=term;el.append(span)})};
 renderTags("matchedKeywords",matched,false);renderTags("missingKeywords",missing,true);
 const suggestions=[];
 if(!d.summary.trim())suggestions.push(window.currentLang==="en"?"Add a concise professional summary that reflects your real experience.":"Acrescenta um perfil profissional breve que represente a tua experiência real.");
 if(!d.experience.length)suggestions.push(window.currentLang==="en"?"Add relevant work, internship, volunteer or project experience, if applicable.":"Acrescenta experiência profissional, estágio, voluntariado ou projectos relevantes, se aplicável.");
 if(missing.length)suggestions.push((window.currentLang==="en"?"Review these requirements and, only if you genuinely have them, reflect them in your resume: ":"Revê estes requisitos e, apenas se realmente os possuíres, reflecte-os no CV: ")+missing.slice(0,8).join(", ")+".");
 if(matched.length)suggestions.push((window.currentLang==="en"?"Bring your demonstrated matching skills closer to the top: ":"Destaca as competências correspondentes que já demonstraste: ")+matched.slice(0,8).join(", ")+".");
 suggestions.push(window.currentLang==="en"?"Use concrete examples and measurable results where truthful; do not copy requirements as if they were your experience.":"Usa exemplos concretos e resultados mensuráveis quando forem verdadeiros; não copies requisitos como se fossem experiência tua.");
 const list=document.getElementById("jobSuggestions");list.innerHTML="";suggestions.forEach(s=>{const li=document.createElement("li");li.textContent=s;list.append(li)});
 document.getElementById("jobResults").classList.remove("hidden");
 window.lastJob={title,company,description};
}
document.getElementById("analyzeJob").addEventListener("click",analyzeJob);
document.getElementById("useJobInLetter").addEventListener("click",()=>{
 const j=window.lastJob||{};document.getElementById("role").value=j.title||"";document.getElementById("company").value=j.company||"";
 document.querySelector('[data-tab="letter"]').click();
 document.getElementById("opening").focus();
});

window.renderCv=renderCv;window.loadCv=loadCv;window.getCvData=getData;
})();