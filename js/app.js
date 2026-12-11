(() => {
window.currentLang="pt";
const $=id=>document.getElementById(id);
function setLanguage(lang){window.currentLang=lang;document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(window.I18N[lang][key])el.textContent=window.I18N[lang][key]});$("languageBtn").textContent=lang==="pt"?"EN":"PT";window.renderCv();window.renderLetter()}
$("languageBtn").addEventListener("click",()=>setLanguage(window.currentLang==="pt"?"en":"pt"));
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===tab));$("cvPanel").classList.toggle("hidden",tab.dataset.tab!=="cv");$("letterPanel").classList.toggle("hidden",tab.dataset.tab!=="letter")}));
window.loadCv();window.loadLetter();
})();