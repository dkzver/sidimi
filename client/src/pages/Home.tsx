import {
  ArrowDownRight,
  ArrowRight,
  Camera,
  Compass,
  Instagram,
  Menu,
  MapPin,
  Phone,
  Play,
  Sparkles,
  Waves,
  X,
} from "lucide-react";
import { useState } from "react";

const images = {
  hero: "https://sidimi.ru/wp-content/uploads/2019/04/MG_8230-2500x1150.jpg",
  sea: "https://sidimi.ru/wp-content/uploads/2019/04/MG_4832-1-2000x920.jpg",
  overview: "https://sidimi.ru/wp-content/uploads/2019/04/обзорная.jpg",
  home: "https://sidimi.ru/wp-content/uploads/2023/08/0-1200x900.jpeg",
  room: "https://sidimi.ru/wp-content/uploads/2023/04/1-3.jpeg",
  hotel: "https://sidimi.ru/wp-content/uploads/2016/06/IMG_1398-1-1200x800.jpg",
  hotelTwo: "https://sidimi.ru/wp-content/uploads/2016/06/IMG_1442-1200x800.jpg",
  news: "https://sidimi.ru/wp-content/uploads/2025/02/ZDcunDj2bGk.jpg",
};

const stays = [
  {
    title: "Дома VIP",
    type: "первый и второй ряд",
    description: "Просторные дома с улучшенной отделкой, своей террасой и морем буквально за порогом.",
    details: "до 6 гостей · 2 спальни",
    price: "от 12 000 ₽",
    image: images.home,
    featured: true,
  },
  {
    title: "Ёлочка",
    type: "комфорт и комфорт +",
    description: "Светлые номера среди сосен — с большой площадью остекления и видом на воду.",
    details: "до 4 гостей · 20–24 м²",
    price: "от 5 000 ₽",
    image: images.room,
  },
  {
    title: "Гостиница",
    type: "стандарт, студия, люкс",
    description: "Уютные номера с кондиционером, Wi-Fi и всем необходимым для спокойного отдыха.",
    details: "2–4 гостя · 14–32 м²",
    price: "от 5 500 ₽",
    image: images.hotel,
  },
];

const news = [
  { date: "16.01.2026", title: "Бронирование на сезон 2026", text: "Открыли продажи — выбирайте даты для летнего отдыха у моря." },
  { date: "31.07.2024", title: "Подарок для новых гостей", text: "Знакомство с Сидими: приятный бонус для тех, кто приезжает впервые." },
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="section-label">
      <span className="section-number">{number}</span>
      <span>{children}</span>
    </div>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Сидими — на главную">
          <span className="brand-mark" />
          <span>
            <strong>Сидими</strong>
            <small>база отдыха у моря</small>
          </span>
        </a>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Основная навигация">
          <a href="#stays" onClick={closeMenu}>Размещение</a>
          <a href="#about" onClick={closeMenu}>О Сидими</a>
          <a href="#news" onClick={closeMenu}>Новости</a>
          <a href="#cameras" onClick={closeMenu}>Камеры</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
        </nav>

        <div className="header-actions">
          <a className="phone-link" href="tel:+74234292000"><Phone size={15} /> +7 (423) 429-20-00</a>
          <button className="button button-small button-dark" onClick={() => setShowBooking(true)}>Забронировать <ArrowRight size={15} /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" style={{ backgroundImage: `url(${images.hero})` }}>
          <div className="hero-overlay" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Приморский край · бухта Сидими</div>
              <h1>Море.<br /><em>Сосны.</em><br />Ваше лето.</h1>
              <p>База отдыха на первой береговой линии — место, где день начинается с шума волн, а заканчивается закатом над бухтой.</p>
              <div className="hero-buttons">
                <button className="button button-accent" onClick={() => setShowBooking(true)}>Выбрать размещение <ArrowRight size={17} /></button>
                <a className="text-link light-link" href="#about">Узнать больше <ArrowDownRight size={17} /></a>
              </div>
            </div>
            <div className="hero-note">
              <span className="hero-note-line" />
              <span>Тихий отдых<br />на берегу Японского моря</span>
            </div>
          </div>
          <div className="hero-bottom page-width">
            <div className="hero-stats">
              <div><strong>30 м</strong><span>до моря</span></div>
              <div><strong>с 1998</strong><span>принимаем гостей</span></div>
              <div><strong>4,9</strong><span>средняя оценка</span></div>
            </div>
            <a className="scroll-cue" href="#stays"><span>Листайте ниже</span><ArrowDownRight size={18} /></a>
          </div>
        </section>

        <section className="intro-section page-width" id="stays">
          <div className="intro-heading">
            <SectionLabel number="01" >Выберите свой ритм</SectionLabel>
            <h2>Домой хочется<br /><em>уже сейчас.</em></h2>
          </div>
          <div className="intro-copy">
            <p className="lead">В Сидими легко замедлиться. Можно выбрать дом у самой воды, светлую «Ёлочку» среди сосен или номер в гостинице — и каждый день всё равно начинать с моря.</p>
            <a className="text-link dark-link" href="#about">Почему Сидими <ArrowRight size={17} /></a>
          </div>
        </section>

        <section className="stays-section page-width">
          <div className="stays-grid">
            {stays.map((stay, index) => (
              <article className={stay.featured ? "stay-card stay-card-featured" : "stay-card"} key={stay.title}>
                <div className="stay-image-wrap">
                  <img src={stay.image} alt={stay.title} className="stay-image" />
                  {stay.featured && <span className="card-badge">Больше всего любят</span>}
                  <span className="card-index">0{index + 1}</span>
                </div>
                <div className="stay-body">
                  <div className="stay-topline"><span>{stay.type}</span><span className="stay-price">{stay.price}<small>/сутки</small></span></div>
                  <h3>{stay.title}</h3>
                  <p>{stay.description}</p>
                  <div className="stay-footer"><span>{stay.details}</span><a href="#contacts" aria-label={`Подробнее о варианте ${stay.title}`}><ArrowUpRightIcon /></a></div>
                </div>
              </article>
            ))}
          </div>
          <div className="center-link"><a className="button button-outline" href="#contacts">Посмотреть все варианты <ArrowRight size={16} /></a></div>
        </section>

        <section className="benefits-section">
          <div className="page-width benefits-layout">
            <div className="benefits-intro">
              <SectionLabel number="02">Всё рядом</SectionLabel>
              <h2>У моря<br /><em>по-настоящему.</em></h2>
              <p>Сидими — это не просто место для ночёвки. Это территория, на которой каждый метр работает на ваш отдых.</p>
              <div className="benefits-image"><img src={images.sea} alt="Берег и море рядом с базой отдыха" /></div>
            </div>
            <div className="benefits-list">
              <div className="benefit-item"><span className="benefit-icon"><Waves size={22} /></span><div><h3>Первая береговая линия</h3><p>До пляжа — несколько шагов. Можно услышать море ещё из дома.</p></div><span className="benefit-number">01</span></div>
              <div className="benefit-item"><span className="benefit-icon"><Compass size={22} /></span><div><h3>Вид из каждого окна</h3><p>Большие окна, открытые террасы и горизонт, который не хочется закрывать.</p></div><span className="benefit-number">02</span></div>
              <div className="benefit-item"><span className="benefit-icon"><Sparkles size={22} /></span><div><h3>Всё для комфортного дня</h3><p>Мангал, парковка, Wi-Fi, детская зона и пространство для неспешных вечеров.</p></div><span className="benefit-number">03</span></div>
              <div className="benefit-item"><span className="benefit-icon"><MapPin size={22} /></span><div><h3>Дикая природа рядом</h3><p>Сосны, бухта и маршруты для прогулок — без долгих переездов и суеты.</p></div><span className="benefit-number">04</span></div>
            </div>
          </div>
        </section>

        <section className="about-section page-width" id="about">
          <div className="about-image"><img src={images.overview} alt="Панорама базы отдыха Сидими" /><span className="image-caption">Сидими, Хасанский район</span></div>
          <div className="about-copy">
            <SectionLabel number="03">О месте</SectionLabel>
            <h2>Приезжайте за<br /><em>простыми вещами.</em></h2>
            <p className="lead">За тем, чтобы проснуться и сразу пойти к воде. Чтобы дети весь день были на воздухе. Чтобы вечером говорить тише, потому что вокруг — только сосны, свет и бухта.</p>
            <p>Сидими находится на берегу бухты в Приморском крае. Здесь достаточно инфраструктуры для удобного отдыха и достаточно природы, чтобы почувствовать себя далеко от города.</p>
            <div className="about-sign"><span className="sign-line" /><span>До встречи<br />на берегу</span></div>
          </div>
        </section>

        <section className="news-section page-width" id="news">
          <div className="section-heading-row"><div><SectionLabel number="04">Сейчас в Сидими</SectionLabel><h2>Новости и <em>планы.</em></h2></div><a className="text-link dark-link desktop-only" href="#contacts">Все новости <ArrowRight size={17} /></a></div>
          <div className="news-layout">
            <article className="featured-news"><img src={images.news} alt="Сезон 2026 в Сидими" /><div className="featured-news-content"><span>Сезон 2026</span><h3>Бронирование уже открыто</h3><p>Планируйте лето заранее — лучшие даты у моря разбирают первыми.</p><a className="button button-light" href="#contacts">Забронировать даты <ArrowRight size={16} /></a></div></article>
            <div className="news-list">{news.map((item) => <article className="news-item" key={item.title}><span className="news-date">{item.date}</span><div><h3>{item.title}</h3><p>{item.text}</p><a href="#contacts" aria-label={`Подробнее: ${item.title}`}><ArrowRight size={18} /></a></div></article>)}</div>
          </div>
        </section>

        <section className="cameras-section" id="cameras">
          <div className="page-width">
            <div className="section-heading-row camera-heading"><div><SectionLabel number="05">Посмотрите прямо сейчас</SectionLabel><h2>Проверьте,<br /><em>как там море.</em></h2></div><p>Онлайн-камеры помогают поймать настроение бухты ещё до поездки.</p></div>
            <div className="camera-grid">
              <a className="camera-card camera-card-large" href="#contacts"><img src={images.sea} alt="Онлайн-камера: берег Сидими" /><span className="live-pill"><i /> Live</span><div className="camera-card-footer"><span>Берег и пляж</span><Play size={18} fill="currentColor" /></div></a>
              <a className="camera-card" href="#contacts"><img src={images.hotelTwo} alt="Онлайн-камера: территория Сидими" /><span className="live-pill"><i /> Live</span><div className="camera-card-footer"><span>Территория базы</span><Play size={18} fill="currentColor" /></div></a>
            </div>
          </div>
        </section>

        <section className="contact-section page-width" id="contacts">
          <div className="contact-card">
            <div className="contact-copy"><SectionLabel number="06">До встречи у моря</SectionLabel><h2>Собирайте<br /><em>своё лето.</em></h2><p>Оставьте заявку или позвоните нам — поможем подобрать дом и ответим на все вопросы.</p><button className="button button-accent" onClick={() => setShowBooking(true)}>Забронировать отдых <ArrowRight size={17} /></button></div>
            <div className="contact-details"><a href="tel:+74234292000"><span>Бронирование</span><strong>+7 (423) 429-20-00</strong></a><a href="mailto:info@sidimi.ru"><span>Написать нам</span><strong>info@sidimi.ru</strong></a><div className="contact-address"><MapPin size={18} /><span>Приморский край,<br />Хасанский район, бухта Сидими</span></div></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-top"><a className="brand brand-footer" href="#top"><span className="brand-mark" /><span><strong>Сидими</strong><small>база отдыха у моря</small></span></a><div className="footer-note">Место, куда<br /><em>возвращаются.</em></div><div className="footer-social"><a href="#contacts" aria-label="Instagram"><Instagram size={18} /></a><a href="#contacts" aria-label="Камеры"><Camera size={18} /></a></div></div>
        <div className="page-width footer-bottom"><span>© 2026 Сидими</span><span>Отдых на берегу Японского моря</span><a href="#top">Наверх <ArrowRight size={14} /></a></div>
      </footer>

      {showBooking && <div className="booking-backdrop" role="presentation" onClick={() => setShowBooking(false)}><div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setShowBooking(false)} aria-label="Закрыть"><X size={20} /></button><span className="eyebrow"><span className="eyebrow-dot" /> Бронирование</span><h2 id="booking-title">Ваше лето<br /><em>начинается здесь.</em></h2><p>Оставьте контакты, и администратор свяжется с вами, чтобы подобрать размещение и даты.</p><form onSubmit={(event) => { event.preventDefault(); setShowBooking(false); }}><label>Имя<input required placeholder="Как к вам обращаться" /></label><label>Телефон<input required type="tel" placeholder="+7 (___) ___-__-__" /></label><div className="form-row"><label>Заезд<input type="date" /></label><label>Гостей<select defaultValue="2"><option value="2">2 гостя</option><option value="3">3 гостя</option><option value="4">4 гостя</option><option value="5">5+ гостей</option></select></label></div><button className="button button-accent button-full" type="submit">Отправить заявку <ArrowRight size={17} /></button></form><small>Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</small></div></div>}
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowUpRight size={19} />;
}

function ArrowUpRight({ size }: { size: number }) {
  return <ArrowRight size={size} className="arrow-up-right" />;
}

export default Home;
