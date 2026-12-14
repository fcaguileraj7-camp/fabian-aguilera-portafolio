document.documentElement.classList.remove("no-js");
const $ = selector => document.querySelector(selector);
const page = $("#page");
const layouts = { es: page.innerHTML, en: $("#english").innerHTML };
$("#english").remove();
let lang = "es", dark = false;
try {
  lang = localStorage.getItem("fa-language") === "en" ? "en" : "es";
  dark = localStorage.getItem("fa-dark") === "true";
} catch {}
function theme() {
  document.documentElement.classList.toggle("dark", dark);
  $("#theme").setAttribute("aria-pressed", dark);
  try { localStorage.setItem("fa-dark", dark); } catch {}
}
function highlight() {
  const links = [...document.querySelectorAll(".navbar__link")];
  let index = 0;
  links.forEach((link,i) => {
    if ($(link.hash).getBoundingClientRect().top <= innerHeight * .35) index=i;
    link.removeAttribute("aria-current");
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) index=links.length-1;
  links[index].setAttribute("aria-current","location");
}
function menu(open) {
  $(".navbar__toggle").setAttribute("aria-expanded",open);
  $("#primary-menu").classList.toggle("is-open",open);
}
function updateDemo(){
  let count=0, finished=0;
  const term=$("#sample input").value.toLowerCase().trim();
  document.querySelectorAll("tbody tr").forEach(row=>{
    row.hidden=!row.cells[0].textContent.toLowerCase().includes(term);
    if(row.hidden) return;
    const qty=Number(row.cells[1].textContent);
    count+=qty;
    if(row.querySelector("select").selectedIndex===3) finished+=qty;
  });
  $("#total").textContent = lang==="es" ? count+" unidades visibles · "+finished+" terminadas" : count+" units shown · "+finished+" finished";
}
function render() {
  document.documentElement.lang=lang;
  document.title="Fabián Aguilera | "+(lang==="es"?"Portafolio":"Portfolio");
  page.innerHTML=layouts[lang];
  theme();
  highlight();
  $("#sample").oninput=updateDemo;
  $("#reset").onclick=()=>{
    $("#sample input").value="";
    document.querySelectorAll("select").forEach((s,i)=>s.selectedIndex=i);
    updateDemo();
  };
}
render();
window.addEventListener("scroll",highlight,{passive:true});
window.addEventListener("resize",()=>{if(innerWidth>=1024)menu(false);highlight()});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && $("#primary-menu").classList.contains("is-open")){
    menu(false);$(".navbar__toggle").focus();
  }
});
document.addEventListener("click",e=>{
  if(e.target.closest(".navbar__toggle")) return menu(!$("#primary-menu").classList.contains("is-open"));
  menu(false);
  if(e.target.closest("#theme")) {dark=!dark;theme()}
  if(e.target.closest("#lang")){
    const section=$(".navbar__link[aria-current]").hash;
    lang=lang==="es"?"en":"es";
    try {localStorage.setItem("fa-language",lang)} catch {}
    render();
    $(section).scrollIntoView({behavior:"instant"});
    $("#lang").focus({preventScroll:true});
  }
  const btn=e.target.closest("[data-view]");
  if(btn){
    const photo=btn.dataset.view==="photo";
    $("#preview").hidden=!photo;
    $("#sample").hidden=photo;
    $("#dialog-title").textContent=btn.closest("article").querySelector("h3").textContent;
    if(photo) {
      const img=btn.querySelector("img");
      $("#preview").src=img.src;
      $("#preview").alt=img.alt;
      if(btn.closest(".shots")) $("#dialog-title").textContent+=" · "+img.alt;
    }
    else updateDemo();
    $("dialog").showModal();
  }
  if(e.target===$("dialog") && e.target.getBoundingClientRect().top>e.clientY) e.target.close();
});
