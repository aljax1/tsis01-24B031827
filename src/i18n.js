(function(){
"use strict";
var T={
kk:{title:"Қайрбек Әбілхайыр — жеке сайт",desc:"Қайрбек Әбілхайырдың жеке сайты, ҚБТУ «Ақпараттық жүйелер» студенті.",
skip:"Мазмұнға өту",menu:"Мәзір",avatar_alt:"Қайрбек Әбілхайырдың инициалдары бар аватар",
n_intro:"Таныстыру",n_education:"Білім",n_subjects:"Пәндер",n_activities:"Белсенділік",n_projects:"Жобалар",n_plans:"Жоспарлар",n_contact:"Байланыс",n_privacy:"Құпиялылық",
h1:"Қайрбек Әбілхайыр",tagline:"Ақпараттық жүйелер студенті · Алматы",
intro:"Сәлем! Мен ҚБТУ-да оқитын студентпін. Бағдарламалық жасақтама, желілер және деректер туралы ғылыммен айналысамын, топтық жобаларда жиі команда жетекшісі боламын.",
edu1:"Қазақстан-Британ техникалық университеті (ҚБТУ), «Ақпараттық жүйелер» мамандығы, 3-курс.",
edu2:"Бұрынғы мектеп: КММ «№ 117 жалпы білім беретін мектеп».",
sub1:"Бағдарламалық жасақтама инженериясы",sub2:"Жасанды интеллект негіздері (анық емес логика, NLP)",sub3:"Деректер туралы ғылым және машиналық оқыту",sub4:"Бизнес ақпараттық жүйелері",
act1:"Топтық университеттік жобаларда команда жетекшісі.",act2:"Бағдарламалық жасақтама, желілер және деректер саласындағы практикалық жұмыс.",
p1:"Django REST және Angular негізіндегі толық стекті веб-жоба.",p2:"Топтық жоба (Team 45): рөлдер және қолжетімділікті бақылау (backend).",p3:"Денсаулық деректері бойынша машиналық оқыту жобасы (Team 42).",
plans:"Бағдарламалық жасақтама, желілер және деректер туралы ғылым бағыттарында тәжірибе жинап, кәсіби дамуды жалғастыру.",
contact_txt:"Байланыс үшін GitHub профиліме жазыңыз, телефон мен мекенжай жарияланбайды.",nav_aria:"Негізгі мәзір",lang_aria:"Тіл",form_note:"Төмендегі нысан — демо: хабарлама серверге жіберілмейді.",c_label:"Хабарламаңыз",c_send:"Жіберу",c_empty:"Хабарлама мәтінін енгізіңіз.",c_ok:"Рахмет! Хабарлама дайын (демо-нысан: сервер жоқ).",
privacy_txt:"Бұл сайтта тек жариялауға дайын мәліметтер бар. Телефон, мекенжай, бағалар және құжаттар жарияланбайды. Сайт cookie-файлдарды пайдаланмайды; тілді таңдау тек браузерде сақталады."},
ru:{title:"Кайрбек Абулхаир — личный сайт",desc:"Личный сайт Кайрбека Абулхаира, студента KBTU по специальности «Информационные системы».",
skip:"Перейти к содержимому",menu:"Меню",avatar_alt:"Аватар с инициалами Кайрбека Абулхаира",
n_intro:"Обо мне",n_education:"Образование",n_subjects:"Предметы",n_activities:"Активности",n_projects:"Проекты",n_plans:"Планы",n_contact:"Контакты",n_privacy:"Конфиденциальность",
h1:"Кайрбек Абулхаир",tagline:"Студент по информационным системам · Алматы",
intro:"Привет! Я студент KBTU. Занимаюсь разработкой ПО, сетями и наукой о данных, в групповых проектах часто беру роль тимлида.",
edu1:"Казахстанско-Британский технический университет (KBTU), специальность «Информационные системы», 3 курс.",
edu2:"Предыдущая школа: КГУ «Общеобразовательная школа № 117».",
sub1:"Программная инженерия",sub2:"Основы ИИ (нечёткая логика, NLP)",sub3:"Наука о данных и машинное обучение",sub4:"Бизнес-информационные системы",
act1:"Тимлид в групповых университетских проектах.",act2:"Практическая работа в области разработки ПО, сетей и данных.",
p1:"Full-stack веб-проект на Django REST и Angular.",p2:"Групповой проект (Team 45): роли и контроль доступа (backend).",p3:"Проект по машинному обучению на медицинских данных (Team 42).",
plans:"Продолжить развитие в разработке ПО, сетях и науке о данных и набраться практического опыта.",
contact_txt:"Для связи пишите в мой профиль GitHub: телефон и адрес не публикуются.",nav_aria:"Главное меню",lang_aria:"Язык",form_note:"Форма ниже — демо: сообщение никуда не отправляется.",c_label:"Ваше сообщение",c_send:"Отправить",c_empty:"Введите текст сообщения.",c_ok:"Спасибо! Сообщение готово (демо-форма: сервера нет).",
privacy_txt:"На сайте только та информация, которой я готов делиться. Телефон, адрес, оценки и документы не публикуются. Сайт не использует cookie; выбранный язык хранится только в браузере."},
en:{title:"Kairbek Abulkhair — Personal website",desc:"Personal website of Kairbek Abulkhair, KBTU Information Systems student.",
skip:"Skip to content",menu:"Menu",avatar_alt:"Avatar with the initials of Kairbek Abulkhair",
n_intro:"About",n_education:"Education",n_subjects:"Subjects",n_activities:"Activities",n_projects:"Projects",n_plans:"Plans",n_contact:"Contact",n_privacy:"Privacy",
h1:"Kairbek Abulkhair",tagline:"Information Systems student · Almaty",
intro:"Hi! I am a KBTU student working across software development, networking and data science, and I often take the team lead role in group projects.",
edu1:"Kazakh-British Technical University (KBTU), major in Information Systems, 3rd year.",
edu2:"Previous high school: Municipal State Institution \"General Education School No. 117\".",
sub1:"Software Engineering",sub2:"AI Fundamentals (fuzzy logic, NLP)",sub3:"Data Science and Machine Learning",sub4:"Business Information Systems",
act1:"Team lead in group university projects.",act2:"Hands-on work in software development, networking and data.",
p1:"Full-stack web project built with Django REST and Angular.",p2:"Group project (Team 45): roles and access control (backend).",p3:"Machine learning project on health data (Team 42).",
plans:"Keep growing in software development, networking and data science and gain practical experience.",
contact_txt:"To reach me, write via my GitHub profile; phone and address are not published.",nav_aria:"Main menu",lang_aria:"Language",form_note:"The form below is a demo: the message is not sent anywhere.",c_label:"Your message",c_send:"Send",c_empty:"Please enter a message.",c_ok:"Thanks! Message prepared (demo form: no server).",
privacy_txt:"This site contains only information I am comfortable sharing. No phone number, address, grades or documents are published. The site uses no cookies; the chosen language is stored only in your browser."}
};
var cur="en";
function $all(s){return Array.prototype.slice.call(document.querySelectorAll(s));}
function apply(l){
  if(!T[l]){l="en";}
  cur=l;var d=T[l];
  document.documentElement.lang=l;
  document.title=d.title;
  var m=document.querySelector('meta[name="description"]');if(m){m.setAttribute("content",d.desc);}
  $all("[data-i18n]").forEach(function(e){e.textContent=d[e.getAttribute("data-i18n")]||"";});
  $all("[data-i18n-alt]").forEach(function(e){e.setAttribute("alt",d[e.getAttribute("data-i18n-alt")]);});
  $all("[data-i18n-aria]").forEach(function(e){e.setAttribute("aria-label",d[e.getAttribute("data-i18n-aria")]);});
  $all("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-lang")===l?"true":"false");});
  try{localStorage.setItem("lang",l);}catch(e){}
}
function initial(){
  var h=location.hash.slice(1);if(T[h]){return h;}
  try{var s=localStorage.getItem("lang");if(T[s]){return s;}}catch(e){}
  var n=(navigator.language||"en").slice(0,2);return T[n]?n:"en";
}
$all("[data-lang]").forEach(function(b){b.addEventListener("click",function(){apply(b.getAttribute("data-lang"));});});
var burger=document.querySelector(".burger"),nav=document.getElementById("nav");
burger.addEventListener("click",function(){var o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o?"true":"false");});
nav.addEventListener("click",function(){nav.classList.remove("open");burger.setAttribute("aria-expanded","false");});
document.getElementById("cform").addEventListener("submit",function(ev){
  ev.preventDefault();
  var v=document.getElementById("cmsg").value.trim(),er=document.getElementById("cerr");
  er.hidden=false;
  if(!v){er.textContent=T[cur].c_empty;er.className="err";return;}
  er.textContent=T[cur].c_ok;er.className="";
});
apply(initial());
})();
