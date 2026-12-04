const ASSET = "assets/";
const projects = [
  {id:"midterm",title:"ميد ترم",english:"Midterm",year:"2025",type:"series",role:"نعومي",poster:"بوستر ميد ترم.jpg",ratio:"1 / 1",gallery:["جلا هشام_ميد ترم.jpg"],source:"https://elcinema.com/person/2110221/",trailer:"https://www.youtube.com/watch?v=DUPjmuK4FBY"},
  {id:"iqama",title:"إقامة جبرية",english:"Iqama Gabriya",year:"2025",type:"series",role:"كنزي",poster:"بوستر اقامة جبرية.jpg",ratio:"3 / 4",gallery:["جلا هشام- اقامة جبرية.jpg"],source:"https://elcinema.com/person/2110221/"},
  {id:"aala",title:"أعلى نسبة مشاهدة",english:"A'la Nesbet Moshahada",year:"2024",type:"series",role:"سحر",poster:"بوستر_أعلى_نسبة_مشاهدة.jpg",ratio:"3 / 4",gallery:["جلا هشام_اعلي نسبة مشاهدة.jpg"],source:"https://elcinema.com/person/2110221/"},
  {id:"dawai",title:"دواعي سفر",english:"Dawa'i Al-Safar",year:"2024",type:"series",role:"شيرين",poster:"بوستر دواعي سفر.jpg",ratio:"1 / 1",gallery:["جلا هشام_دواعي سفر.jpg"],source:"https://elcinema.com/person/2110221/"},
  {id:"monataf",title:"منعطف خطر",english:"Monataf Khatir",year:"2022",type:"series",role:"جيكا",poster:"جلا هشام_ منعطف خطر.jpg",ratio:"4 / 3",gallery:["جلا هشام_ منعطف خطر.jpg"],source:"https://elcinema.com/person/2110221/"},
  {id:"sharaf",title:"شرف",english:"Sharaf",year:"2023",type:"film",role:"هدى",poster:"فيلم شرف.jpg",ratio:"3 / 4",gallery:[],source:"https://elcinema.com/person/2110221/"},
  {id:"kan",title:"كان يا مكان",english:"Kan Ya Ma Kan",year:"2026",type:"series",role:"نورا",poster:"بوستر كان يا مكان.jpg",ratio:"16 / 10",gallery:[],source:"https://elcinema.com/person/2110221/"},
  {id:"ras",title:"رأس الأفعى",english:"Ras El Afaa",year:"2026",type:"series",role:"سلمى",poster:"بوستر رأس الافعي.jpg",ratio:"3 / 4",gallery:[],source:"https://elcinema.com/person/2110221/"}
];
const timelineProjects = [projects[4],projects[5],projects[2],projects[3],projects[0]];
const q = (selector, parent=document) => parent.querySelector(selector);
const posterStage = q("#posterStage");
const asset = file => ASSET + encodeURIComponent(file);
function posterMarkup(p) {
  return "<button class=\"poster\" data-project=\"" + p.id + "\" style=\"--ratio:" + p.ratio + "\" aria-label=\"فتح تفاصيل " + p.title + "\">" +
    "<span class=\"poster-image\"><img src=\"" + asset(p.poster) + "\" alt=\"الملصق الرسمي المتاح لعمل " + p.title + "\" loading=\"lazy\"></span>" +
    "<span class=\"poster-meta\"><span>" + p.year + "</span><span>" + p.type.toUpperCase() + "</span></span>" +
    "<strong class=\"poster-title\">" + p.title + "</strong><span class=\"poster-explore\">EXPLORE ↗</span></button>";
}
function renderProjects(filter="all") {
  posterStage.innerHTML = projects.filter(p => filter === "all" || p.type === filter).map(posterMarkup).join("");
}
function renderTimeline() {
  q("#timeline").innerHTML = timelineProjects.map(p => "<article class=\"timeline-item\"><span class=\"timeline-year\">" + p.year + "</span><h3>" + p.title + "</h3><p>" + (p.type === "film" ? "فيلم" : "مسلسل") + " · بدور " + p.role + "</p></article>").join("");
}
function openProject(id) {
  const p = projects.find(project => project.id === id);
  if (!p) return;
  const gallery = p.gallery.length ? "<section class=\"modal-gallery\"><h3>Visual archive</h3><div class=\"gallery-strip\">" + p.gallery.map(file => "<button data-lightbox=\"" + file + "\" aria-label=\"تكبير الصورة\"><img src=\"" + asset(file) + "\" alt=\"لقطة متاحة من " + p.title + "\" loading=\"lazy\"></button>").join("") + "</div></section>" : "";
  const trailer = p.trailer ? "<div class=\"trailer-block\"><a href=\"" + p.trailer + "\" target=\"_blank\" rel=\"noopener\">WATCH OFFICIAL TRAILER ↗</a></div>" : "";
  q("#modalContent").innerHTML = "<div class=\"modal-hero\"><img class=\"modal-poster\" src=\"" + asset(p.poster) + "\" alt=\"ملصق " + p.title + "\"><div class=\"modal-info\"><p class=\"modal-index\">" + p.year + " / " + p.type.toUpperCase() + "</p><h2 id=\"modalTitle\">" + p.title + "<small>" + p.english + "</small></h2><p>ملفّ عمل مختصر مبني على المواد المتاحة في الأرشيف. لا تُعرض تفاصيل إضافية غير موثقة.</p><div class=\"project-facts\"><div><span>JALA'S ROLE</span>" + p.role + "</div><div><span>FORMAT</span>" + (p.type === "film" ? "فيلم" : "مسلسل") + "</div></div>" + trailer + "<a class=\"source-link\" href=\"" + p.source + "\" target=\"_blank\" rel=\"noopener\">VIEW VERIFIED LISTING ↗</a></div></div>" + gallery;
  q("#projectModal").showModal();
}
renderProjects();
renderTimeline();
posterStage.addEventListener("click", event => { const card = event.target.closest("[data-project]"); if (card) openProject(card.dataset.project); });
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("is-active"));
  button.classList.add("is-active");
  renderProjects(button.dataset.filter);
}));
q("#modalClose").addEventListener("click", () => q("#projectModal").close());
q("#projectModal").addEventListener("click", event => {
  if (event.target === q("#projectModal")) q("#projectModal").close();
  const image = event.target.closest("[data-lightbox]");
  if (image) {
    q("#lightboxImage").src = asset(image.dataset.lightbox);
    q("#lightboxImage").alt = image.querySelector("img").alt;
    q("#lightbox").showModal();
  }
});
q("#lightboxClose").addEventListener("click", () => q("#lightbox").close());
q("#lightbox").addEventListener("click", event => { if (event.target === q("#lightbox")) q("#lightbox").close(); });
const menu = q("#menuToggle");
const mobileNav = q("#mobileNav");
menu.addEventListener("click", () => { const open = mobileNav.classList.toggle("is-open"); menu.setAttribute("aria-expanded", open); });
mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { mobileNav.classList.remove("is-open"); menu.setAttribute("aria-expanded","false"); }));
