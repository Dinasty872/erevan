
const PHONE = "79000889919";

const translations = {
  ru: {
    navAbout:"О ресторане", navMenu:"Меню", navBanquet:"Банкеты",
    navGallery:"Галерея", navContacts:"Контакты", book:"Забронировать",
    heroTitle:"ВКУС<br>НАСТОЯЩЕЙ<br><em>АРМЕНИИ</em>",
    heroText:"Традиции гостеприимства, блюда с характером и атмосфера, в которую хочется возвращаться.",
    heroMenu:"Открыть меню", heroBook:"Забронировать столик",
    aboutLabel:"НАША ФИЛОСОФИЯ",
    aboutTitle:"Место,<br>где вкус<br><em>становится</em><br>воспоминанием.",
    aboutText:"Мы объединяем культуру армянского гостеприимства, любовь к хорошей кухне и атмосферу настоящего отдыха. Здесь важна каждая деталь — от первого приветствия до последнего блюда.",
    discover:"ОТКРЫТЬ МЕНЮ ↗",
    menuLabel:"НАША КУХНЯ", menuTitle:"Вкус, который<br><em>говорит сам за себя.</em>",
    menuSub:"Выберите то, что создаст ваш вечер.",
    menuNote:"Демонстрационное меню. Актуальные блюда и цены будут добавлены перед публикацией.",
    quote:"Гостеприимство —<br>это искусство,<br><em>которое мы любим.</em>",
    banquetLabel:"ВАШИ ОСОБЕННЫЕ ДНИ",
    banquetTitle:"Поводы<br>собираться<br><em>вместе.</em>",
    banquetText:"Свадьбы, дни рождения, семейные торжества и корпоративные вечера. Создайте событие, которое останется в памяти.",
    event1:"Свадебные торжества",event2:"Дни рождения",event3:"Корпоративные мероприятия",event4:"Семейные встречи",
    banquetButton:"Обсудить мероприятие ↗",
    galleryLabel:"АТМОСФЕРА",galleryTitle:"В деталях <em>нашего мира.</em>",
    bookingTitle:"Ваш столик<br><em>уже ждёт.</em>",
    bookingText:"Оставьте детали вашего визита. Мы подготовим сообщение для подтверждения бронирования.",
    phoneLabel:"ПОЗВОНИТЬ НАМ",nameLabel:"Ваше имя",phoneFormLabel:"Номер телефона",
    dateLabel:"Дата",timeLabel:"Время",peopleLabel:"Количество гостей",
    commentLabel:"Пожелания",submitBooking:"Отправить в WhatsApp ↗",
    formHint:"Отправка откроет WhatsApp с готовой заявкой. Бронирование подтверждается рестораном.",
    contactsLabel:"МЫ ЖДЁМ ВАС",contactsTitle:"До встречи<br><em>в Ереване.</em>",
    addressLabel:"АДРЕС",hoursLabel:"ВРЕМЯ РАБОТЫ",contactPhone:"ТЕЛЕФОН",
    route:"Построить маршрут ↗",mapLink:"Открыть карту ↗"
  },
  hy: {
    navAbout:"Մեր մասին",navMenu:"Ճաշացանկ",navBanquet:"Բանկետներ",
    navGallery:"Պատկերասրահ",navContacts:"Կապ",book:"Ամրագրել",
    heroTitle:"ԻՐԱԿԱՆ<br><em>ՀԱՅԱՍՏԱՆԻ</em><br>ՀԱՄԸ",
    heroText:"Հյուրընկալության ավանդույթներ, յուրահատուկ ուտեստներ և ջերմ մթնոլորտ։",
    heroMenu:"Դիտել ճաշացանկը",heroBook:"Ամրագրել սեղան",
    aboutLabel:"ՄԵՐ ՓԻԼԻՍՈՓԱՅՈՒԹՅՈՒՆԸ",
    aboutTitle:"Մի վայր,<br>որտեղ համը<br><em>դառնում է</em><br>հիշողություն։",
    aboutText:"Մենք համատեղում ենք հայկական հյուրընկալությունը, համեղ խոհանոցն ու իսկական հանգստի մթնոլորտը։",
    discover:"ԴԻՏԵԼ ՃԱՇԱՑԱՆԿԸ ↗",
    menuLabel:"ՄԵՐ ԽՈՀԱՆՈՑԸ",menuTitle:"Համ, որն<br><em>ինքն է խոսում։</em>",
    menuSub:"Ընտրեք ձեր երեկոյի համը։",
    menuNote:"Ցուցադրական ճաշացանկ։ Իրական ուտեստներն ու գները կավելացվեն հրապարակումից առաջ։",
    quote:"Հյուրընկալությունը՝<br>արվեստ է,<br><em>որը մենք սիրում ենք։</em>",
    banquetLabel:"ՁԵՐ ՀԱՏՈՒԿ ՕՐԵՐԸ",
    banquetTitle:"Առիթներ՝<br>միասին<br><em>հավաքվելու։</em>",
    banquetText:"Հարսանիքներ, ծննդյան օրեր, ընտանեկան տոնակատարություններ և կորպորատիվ երեկոներ։",
    event1:"Հարսանեկան տոնակատարություններ",event2:"Ծննդյան օրեր",
    event3:"Կորպորատիվ միջոցառումներ",event4:"Ընտանեկան հանդիպումներ",
    banquetButton:"Քննարկել միջոցառումը ↗",
    galleryLabel:"ՄԹՆՈԼՈՐՏ",galleryTitle:"Մեր աշխարհի <em>մանրամասները։</em>",
    bookingTitle:"Ձեր սեղանը<br><em>սպասում է։</em>",
    bookingText:"Լրացրեք ձեր այցի տվյալները։",
    phoneLabel:"ԶԱՆԳԱՀԱՐԵՔ ՄԵԶ",nameLabel:"Ձեր անունը",
    phoneFormLabel:"Հեռախոսահամար",dateLabel:"Ամսաթիվ",
    timeLabel:"Ժամ",peopleLabel:"Հյուրերի քանակ",
    commentLabel:"Ցանկություններ",submitBooking:"Ուղարկել WhatsApp-ով ↗",
    formHint:"WhatsApp-ը կբացվի պատրաստ հաղորդագրությամբ։ Ամրագրումը հաստատում է ռեստորանը։",
    contactsLabel:"ՍՊԱՍՈՒՄ ԵՆՔ ՁԵԶ",contactsTitle:"Կհանդիպենք<br><em>Երևանում։</em>",
    addressLabel:"ՀԱՍՑԵ",hoursLabel:"ԱՇԽԱՏԱՆՔԱՅԻՆ ԺԱՄԵՐ",
    contactPhone:"ՀԵՌԱԽՈՍ",route:"Ինչպես հասնել ↗",mapLink:"Բացել քարտեզը ↗"
  }
};

const categories = [
  {id:"all",ru:"Все",hy:"Բոլորը"},
  {id:"hot",ru:"Горячее",hy:"Տաք ուտեստներ"},
  {id:"grill",ru:"Мангал",hy:"Մանղալ"},
  {id:"salad",ru:"Салаты",hy:"Աղցաններ"},
  {id:"other",ru:"Другое",hy:"Այլ"}
];

// ВРЕМЕННЫЕ ПРИМЕРЫ. Замени названия, описания и цены на реальные данные ресторана.
const dishes = [
  {cat:"grill",name:"Шашлык",desc:"Блюдо на мангале",price:"Уточнить",img:"dish-1.jpg"},
  {cat:"grill",name:"Люля-кебаб",desc:"Традиционное блюдо",price:"Уточнить",img:"dish-2.jpg"},
  {cat:"hot",name:"Горячее блюдо",desc:"Фирменная подача",price:"Уточнить",img:"dish-3.jpg"},
  {cat:"salad",name:"Свежий салат",desc:"Свежие ингредиенты",price:"Уточнить",img:"dish-1.jpg"},
  {cat:"other",name:"Закуски",desc:"К столу",price:"Уточнить",img:"dish-2.jpg"},
  {cat:"hot",name:"Фирменное блюдо",desc:"Вкус армянской кухни",price:"Уточнить",img:"dish-3.jpg"}
];

let language = "ru";
let activeCategory = "all";

const menuTabs = document.getElementById("menuTabs");
const menuGrid = document.getElementById("menuGrid");

function renderMenu() {
  menuTabs.innerHTML = categories.map(c => `
    <button class="menu-tab ${activeCategory === c.id ? "active" : ""}"
      data-category="${c.id}">${c[language]}</button>
  `).join("");

  const visible = dishes.filter(d => activeCategory === "all" || d.cat === activeCategory);

  menuGrid.innerHTML = visible.map(d => `
    <article class="menu-card">
      <div class="menu-card-photo">
        <img src="images/${d.img}" alt="${d.name}" loading="lazy"
          onerror="this.style.display='none'">
        <span class="photo-placeholder">ФОТО БЛЮДА</span>
      </div>
      <div class="menu-card-info">
        <h3>${d.name}</h3>
        <p>${d.desc}</p>
        <div class="menu-card-bottom">
          <span>${d.price === "Уточнить" ? (language === "ru" ? "Цена уточняется" : "Գինը ճշտվում է") : d.price}</span>
          <span>✳</span>
        </div>
      </div>
    </article>
  `).join("");
}

menuTabs.addEventListener("click", e => {
  const button = e.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderMenu();
});

function setLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang === "ru" ? "ru" : "hy";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  document.getElementById("langBtn").textContent = lang === "ru" ? "HY" : "RU";
  renderMenu();
}

document.getElementById("langBtn").addEventListener("click", () => {
  setLanguage(language === "ru" ? "hy" : "ru");
});

const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  burger.classList.remove("active");
  nav.classList.remove("open");
}));

const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
}, {passive:true});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.12});

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 650);
});

document.getElementById("year").textContent = new Date().getFullYear();

const dateInput = document.getElementById("guestDate");
const localToday = new Date();
const offset = localToday.getTimezoneOffset();
const today = new Date(localToday.getTime() - offset * 60000).toISOString().slice(0,10);
dateInput.min = today;
dateInput.value = today;

document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const phone = document.getElementById("guestPhone").value.trim();
  const date = dateInput.value;
  const time = document.getElementById("guestTime").value;
  const count = document.getElementById("guestCount").value;
  const comment = document.getElementById("guestComment").value.trim();

  if (!name || !phone || !date || !time) {
    alert(language === "ru" ? "Заполните обязательные поля." : "Լրացրեք պարտադիր դաշտերը։");
    return;
  }

  if (date < today) {
    alert(language === "ru" ? "Выберите сегодняшнюю или будущую дату." : "Ընտրեք այսօրվա կամ ապագա ամսաթիվ։");
    return;
  }

  const message = language === "ru"
    ? `Здравствуйте! Хочу забронировать столик в ресторане Ереван.\n\nИмя: ${name}\nТелефон: ${phone}\nДата: ${date}\nВремя: ${time}\nГостей: ${count}\nПожелания: ${comment || "Нет"}`
    : `Բարև ձեզ։ Ցանկանում եմ սեղան ամրագրել Երևան ռեստորանում։\n\nԱնուն: ${name}\nՀեռախոս: ${phone}\nԱմսաթիվ: ${date}\nԺամ: ${time}\nՀյուրեր: ${count}\nՑանկություններ: ${comment || "Չկան"}`;

  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

renderMenu();

/* ANIMATED GALLERY */

const slider = document.getElementById("gallerySlider");
const track = document.getElementById("galleryTrack");
const slides = [...track.querySelectorAll(".gallery-slide")];

const currentLabel = document.getElementById("galleryCurrent");
const progress = document.getElementById("galleryProgress");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

let galleryIndex = 0;
let startX = 0;
let dragging = false;
let autoPlay;

function galleryVisible() {
  return window.innerWidth <= 760 ? 1 : 1;
}

function galleryMax() {
  return Math.max(0, slides.length - galleryVisible());
}

function updateGallery() {
  galleryIndex = Math.min(Math.max(0, galleryIndex), galleryMax());

  const slideWidth = slides[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(track).gap) || 0;

  track.style.transform =
    `translateX(-${galleryIndex * (slideWidth + gap)}px)`;

  currentLabel.textContent =
    String(galleryIndex + 1).padStart(2, "0");

  progress.style.width =
    `${((galleryIndex + 1) / slides.length) * 100}%`;
}

function nextGallery() {
  galleryIndex = galleryIndex >= galleryMax() ? 0 : galleryIndex + 1;
  updateGallery();
}

function prevGallery() {
  galleryIndex = galleryIndex <= 0 ? galleryMax() : galleryIndex - 1;
  updateGallery();
}

document.getElementById("galleryNext").addEventListener("click", () => {
  nextGallery();
  restartAutoplay();
});

document.getElementById("galleryPrev").addEventListener("click", () => {
  prevGallery();
  restartAutoplay();
});

function stopAutoplay() {
  clearInterval(autoPlay);
}

function startAutoplay() {
  stopAutoplay();
  if (!lightbox.classList.contains("open")) {
    autoPlay = setInterval(nextGallery, 5000);
  }
}

function restartAutoplay() {
  startAutoplay();
}

slider.addEventListener("mouseenter", stopAutoplay);
slider.addEventListener("mouseleave", startAutoplay);

slider.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
  dragging = true;
  stopAutoplay();
}, {passive:true});

slider.addEventListener("touchend", e => {
  if (!dragging) return;

  const difference = startX - e.changedTouches[0].clientX;

  if (Math.abs(difference) > 45) {
    difference > 0 ? nextGallery() : prevGallery();
  }

  dragging = false;
  startAutoplay();
}, {passive:true});

slider.addEventListener("click", e => {
  if (e.target.closest("img")) {
    const slide = e.target.closest(".gallery-slide");
    const index = slides.indexOf(slide);
    openLightbox(index);
  }
});

let lightboxIndex = 0;

function openLightbox(index) {
  lightboxIndex = index;
  lightboxImage.src = slides[index].querySelector("img").src;
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
  stopAutoplay();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
  startAutoplay();
}

function changeLightbox(direction) {
  lightboxIndex = (lightboxIndex + direction + slides.length) % slides.length;
  lightboxImage.src = slides[lightboxIndex].querySelector("img").src;
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxNext").addEventListener("click", () => changeLightbox(1));
document.getElementById("lightboxPrev").addEventListener("click", () => changeLightbox(-1));

lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") changeLightbox(1);
  if (e.key === "ArrowLeft") changeLightbox(-1);
});

window.addEventListener("resize", updateGallery);

updateGallery();
startAutoplay();
