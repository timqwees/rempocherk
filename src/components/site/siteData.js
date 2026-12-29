export const IMAGES = {
  living:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/9978aa398cc2c08c043b9f3fcf9e52b1_generated_image.png",
  office:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/6272da18862cc914de24898b760352ca_generated_image.png",
  kitchen:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/734cb75d4bbf71bdd098c812a53d2130_generated_image.png",
  bathroom:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/d581337ef5f97dddd4bb470cd2169462_generated_image.png",
  house:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/d15a678698d01af0d065641689d5522e_generated_image.png",
  newbuild:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/32c723e298c09e540ee9df5a81626187_generated_image.png",
  boutique:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/2e0b69587e1f1c5d358a8f2567603293_generated_image.png",
  restaurant:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/5799dcbc3771a4b7e14c10d354318ea3_generated_image.png",
  blueprint:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/fdbd7748b81b9f0ff8e8fd2d40699935_generated_image.png",
  bedroom:
    "https://media.base44.com/images/public/6b1d843e0aa79a5d85488239/d3a368019b751deaef94d1ee98aba036_generated_image.png",
};

export const LOGOS = {
  markSvg: "https://base44.app/api/apps/6b1d843e0aa79a5d85488239/files/mp/public/6b1d843e0aa79a5d85488239/8b8d84b0873efc0303bdcd2db85d37d8_pocherk-mark.svg",
  logoSvg: "https://base44.app/api/apps/6b1d843e0aa79a5d85488239/files/mp/public/6b1d843e0aa79a5d85488239/3c4dc56cf4504128950472761e167b72_pocherk-logo.svg",
  mark: "https://base44.app/api/apps/6b1d843e0aa79a5d85488239/files/mp/public/6b1d843e0aa79a5d85488239/1635c806700b2dcbdadb74bc0fb5455b_logo-mark.jpg",
  wordmark: "https://base44.app/api/apps/6b1d843e0aa79a5d85488239/files/mp/public/6b1d843e0aa79a5d85488239/39736460a39f5c6e55e6e848981e0b00_logo-word.jpg",
  full: "https://base44.app/api/apps/6b1d843e0aa79a5d85488239/files/mp/public/6b1d843e0aa79a5d85488239/4083ca3f013e4a023874a9623a97cc01_logo-full.jpg",
};

export const NAV_LINKS = [
  { label: "Услуги", href: "/uslugi" },
  { label: "Проекты", href: "/proekty" },
  { label: "Цены", href: "/ceny" },
  { label: "О студии", href: "/o-studii" },
  { label: "Статьи", href: "/stati" },
  { label: "Контакты", href: "/kontakty" },
];

export const STATS = [
  { value: "92", suffix: "", label: "отзыва на 6 независимых площадках" },
  { value: "5,0", suffix: "", label: "средняя оценка заказчиков" },
  { value: "3", suffix: " года", label: "гарантии на работы по договору" },
  { value: "24", suffix: " ч", label: "на смету в трёх вариантах после замера" },
];

export const DIRECTIONS = [
  {
    number: "01",
    title: "Квартиры и дома",
    text: "Частные интерьеры от 60 до 400 м²: перепланировка, инженерия, авторский надзор и ремонт под ключ. Работаем с проектами в новостройках и с реконструкцией старого фонда.",
    points: ["Дизайн-проект", "Ремонт под ключ", "Комплектация"],
    image: IMAGES.living,
    alt: "Гостиная с панорамными окнами и видом на Москву",
  },
  {
    number: "02",
    title: "Коммерческие пространства",
    text: "Офисы, шоурумы, бутики и рестораны: концепция, планировочные решения и рабочая документация, которую без правок принимают подрядчики и надзорные органы.",
    points: ["Офисы и коворкинги", "Ритейл и шоурумы", "Рестораны и бары"],
    image: IMAGES.office,
    alt: "Опенспейс с панорамным остеклением и бетонным потолком",
  },
];

export const SERVICES = [
  {
    title: "Дизайн-проект",
    price: "от 4 900 ₽ / м²",
    text: "Полный комплект: обмеры, 3–4 варианта планировки, визуализации всех помещений, рабочая документация и ведомости отделки.",
    term: "от 5 недель",
    image: IMAGES.blueprint,
    path: "/uslugi/dizajn-interera",
  },
  {
    title: "Ремонт под ключ",
    price: "от 13 000 ₽ / м²",
    text: "Черновые и чистовые работы, электрика и сантехника, гидроизоляция, закупка материалов и ежедневные фотоотчёты со стройки.",
    term: "от 45 дней",
    image: IMAGES.kitchen,
    path: "/uslugi/remont-pod-klyuch",
  },
  {
    title: "Комплектация и декор",
    price: "8–12% от бюджета",
    text: "Подбор мебели, света и текстиля, закупка, логистика, приёмка поставок и финальный стайлинг объекта перед передачей.",
    term: "параллельно с ремонтом",
    image: IMAGES.living,
    path: "/uslugi/komplektaciya",
  },
  {
    title: "Коммерческий интерьер",
    price: "от 6 500 ₽ / м²",
    text: "Аудит пространства и бренда, сценарии потоков, концепция, документация и сопровождение подрядчиков до открытия.",
    term: "от 6 недель",
    image: IMAGES.boutique,
    path: "/uslugi/kommercheskij-interer",
  },
];

export const PROCESS = [
  {
    number: "01",
    title: "Учитываем ваши пожелания",
    text: "Обсуждаем образ жизни, предпочтения и бюджет, чтобы создать интерьер, в котором вам будет комфортно.",
  },
  {
    number: "02",
    title: "Продумываем пространство под вас",
    text: "Предлагаем до трех вариантов планировки с учётом ваших привычек, состава семьи и потребностей.",
  },
  {
    number: "03",
    title: "Показываем результат до начала ремонта",
    text: "Создаём реалистичные 3D-визуализации и рассчитываем подробную смету, чтобы вы заранее понимали, за что платите.",
  },
  {
    number: "04",
    title: "Берём организацию ремонта на себя",
    text: "Закупаем материалы, координируем подрядчиков и контролируем качество. Отправляем фотоотчёт каждого этапа.",
  },
  {
    number: "05",
    title: "Передаём готовый к жизни интерьер",
    text: "Проверяем качество работ, устраняем замечания, объясняем, как пользоваться инженерными системами, и предоставляем гарантию на 3 года.",
  },
];

export const PROJECTS = [
  {
    title: "Квартира на Патриарших",
    slug: "kvartira-patriarshie",
    type: "Квартира",
    meta: "124 м² · современная классика",
    image: IMAGES.living,
    alt: "Интерьер гостиной квартиры на Патриарших",
  },
  {
    title: "Кухня-гостиная в Хамовниках",
    slug: "kuhnya-gostinaya-hamovniki",
    type: "Квартира",
    meta: "87 м² · минимализм",
    image: IMAGES.kitchen,
    alt: "Кухня с мраморным островом и дубовыми фасадами",
  },
  {
    title: "Пентхаус на Ленинградском",
    slug: "penthaus-leningradskij",
    type: "Квартира",
    meta: "210 м² · тихий люкс",
    image: IMAGES.bedroom,
    alt: "Спальня пентхауса с дубовой стеной и льняным текстилем",
  },
  {
    title: "Офис в «Москва-Сити»",
    slug: "ofis-moskva-siti",
    type: "Офис",
    meta: "420 м² · штаб-квартира IT-компании",
    image: IMAGES.office,
    alt: "Офисное пространство с видом на башни Москва-Сити",
  },
  {
    title: "Бутик на Столешниковом",
    slug: "butik-stoleshnikov",
    type: "Ритейл",
    meta: "96 м² · микроцемент и сталь",
    image: IMAGES.boutique,
    alt: "Интерьер бутика с металлическими рейлами и точечным светом",
  },
  {
    title: "Ресторан на Никитской",
    slug: "restoran-nikitskaya",
    type: "HoReCa",
    meta: "260 м² · 90 посадочных мест",
    image: IMAGES.restaurant,
    alt: "Ресторанный зал с бархатными диванами и латунными деталями",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Больше всего переживала за закупку материалов и контроль рабочих. В итоге поставки взяли на себя, Владимир постоянно был на связи с фотоотчётами по каждому этапу. Приняли квартиру с первого раза.",
    name: "hyyjs",
    project: "Ремонт под ключ · 28.10.2026",
    source: "Яндекс Карты",
    url: "https://yandex.ru/maps/org/proyekt_kvartira/90420725359/reviews",
  },
  {
    quote:
      "Весь процесс контролировали через приложение: прораб ежедневно присылал фото и видео. Сдали точно в срок, смета к финалу не выросла ни на рубль, мелкие замечания устранили на следующий день.",
    name: "NataGrichc",
    project: "Отделка квартиры под ключ · 09.09.2026",
    source: "Отзовик",
    url: "https://otzovik.com/review_18653219.html",
  },
  {
    quote:
      "Был недочёт с выводом под микроволновку. Прораб приехал, признал ошибку и переделали за свой счёт. Плитку в ванной положили очень красиво, квартиру сдали чистую.",
    name: "Богдан Шафеев",
    project: "Трёхкомнатная под ключ · 12.10.2026",
    source: "Отзовик",
    url: "https://otzovik.com/review_18733287.html",
  },
  {
    quote:
      "Материалы сами подобрали и доставили, ездить никуда не пришлось. Смету не завышали, сделали аккуратно и в срок. Огромное спасибо за сэкономленные нервы и время!",
    name: "Галина Голубева",
    project: "Ремонт квартиры · 06.08.2026",
    source: "2ГИС",
    url: "https://2gis.ru/moscow/firm/70000001114907613/tab/reviews",
  },
];

export const FAQ = [
  {
    q: "Сколько стоит дизайн-проект?",
    a: "От 4 900 ₽ за м² в зависимости от площади и сложности. Точную стоимость называем после брифа и обмеров — фиксируем её в договоре и не меняем по ходу проекта.",
  },
  {
    q: "Можно ли сделать только ремонт, без дизайн-проекта?",
    a: "Да, если у вас есть полный комплект рабочей документации. Мы проведём аудит чертежей, составим смету и возьмём объект на реализацию с авторским надзором.",
  },
  {
    q: "Сколько времени занимает работа?",
    a: "Дизайн-проект квартиры — от 5 недель, коммерческого пространства — от 6 недель. Ремонт квартиры 80–120 м² обычно занимает 4–6 месяцев, включая комплектацию и финальную приёмку.",
  },
  {
    q: "Кто контролирует стройку, если мы живём в другом городе?",
    a: "За объектом закреплён автор проекта и технический надзор: еженедельные фото- и видеоотчёты, проверка скрытых работ и приёмка этапов по чек-листу.",
  },
  {
    q: "Работаете ли вы с подрядчиками заказчика?",
    a: "Да. Мы предоставляем рабочую документацию, смету и надзор, а ваша бригада работает по нашим чертежам. Если бригады нет — соберём команду под проект.",
  },
  {
    q: "Как устроена оплата?",
    a: "Поэтапно: аванс за проектирование, затем платежи по закрытым этапам работ и поставок. Все суммы и сроки фиксируются в договоре, скрытых доплат нет.",
  },
];

export const CONTACTS = {
  phone: "+7 (495) 473-17-37",
  phoneHref: "tel:+74954731737",
  email: "info@rempocherk.ru",
  emailHref: "mailto:info@rempocherk.ru",
  city: "Москва",
  address: "Варшавское ш., д. 28А",
  metro: "м. «Нагатинская» / «Варшавская», парковка на территории",
  mapHref: "https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%92%D0%B0%D1%80%D1%88%D0%B0%D0%B2%D1%81%D0%BA%D0%BE%D0%B5%20%D1%88.%2C%2028%D0%90",
  telegram: "https://t.me/pkvartira",
  whatsapp: "https://wa.me/74954731737",
  hours: "Ежедневно, 9:00–22:00",
  note: "Выезд инженера на замер по Москве и области — бесплатно",
};

export const LEGAL = {
  name: "ООО «ПРОЕКТ КВАРТИРА»",
  ogrn: "1217700135058",
  inn: "9719013990",
  director: "Сучков Николай Олегович",
};

// Public review profiles (checked 27.11.2026)
export const REVIEW_PROFILES = [
  { name: "2ГИС", count: 37, url: "https://2gis.ru/moscow/firm/70000001114907613/tab/reviews" },
  { name: "Яндекс Карты", count: 18, url: "https://yandex.ru/profile/90420725359" },
  { name: "Профи.ру", count: 16, url: "https://profi.ru/profile/SuchkovNO2/" },
  { name: "YouDo", count: 11, url: "https://youdo.com/u14181521" },
  { name: "Отзовик", count: 6, url: "https://otzovik.com/reviews/kompaniya_po_remontu_kvartir_proekt_kvartira_russia_moscow/" },
  { name: "Авито", count: 4, url: "https://www.avito.ru/brands/d903aeeb161754cab1f9b4e77a072e60" },
];

export const OBJECT_TYPES = ["Квартира", "Дом", "Офис", "Ритейл", "Ресторан"];

export const SLIDES = [
  {
    eyebrow: "Квартира на Патриарших · 124 м²",
    lines: ["Готовый интерьер", "без погружения", "в строительные заботы"],
    note: "Вы выбираете, как хотите жить. Мы организуем всё остальное.",
    cta: "Получить смету",
    image: IMAGES.living,
    alt: "Гостиная квартиры на Патриарших с панорамными окнами и видом на вечернюю Москву",
  },
];