window.WALK_CONFIG = {
  // 1. Ліміти (змінюються з коду)
  limits: {
    bannerMedia: 3, // Макс. кількість файлів у головному банері та Walkflow
    bannerFadeInterval: 10000, // 10 секунд
    bannerDescWords: 15, // Ліміт слів під банером
    weeklyFeatured: 5, // Ліміт каруселі «Головні тексти тижня»
    relatedArticles: 5, // Ліміт «ТАКОЖ на WALK»
    articleChunkWords: 70, // Розбиття тіла статті по 70 слів (мобільна версія)
    articleChunkWordsDesktop: 110, // Розбиття тіла статті по 110 слів (десктопна версія)
    maxTags: 6, // Ліміт тегів на статтю
    sourceShortLimit: 15, // Якщо > 15 символів -> обрізається до 10 + "..."
    sourceTruncateTo: 10
  },

  // 2. Головні розділи (синхронізуються між головною, меню та селектором у статтях)
  sections: [
    { id: 'institutions', uk: 'Інституції', en: 'Institutions' },
    { id: 'technologies', uk: 'Технології', en: 'Technologies' },
    { id: 'fashion-design', uk: 'Мода та Дизайн', en: 'Fashion & Design' },
    { id: 'beauty', uk: 'Краса', en: 'Beauty' }
  ],

  // 3. Посилання на Telegram (Walkflow) та соцмережі
  links: {
    walkflowTelegram: 'https://t.me/+MSw_fClsdudmNzgy/+ВАШ_ЗАКРИТИЙ_КАНАЛ',
    socials: [
      { name: 'YouTube', url: 'https://www.youtube.com/@walknoir', icon: 'youtube' },
      { name: 'X', url: 'https://x.com/Walknoir', icon: 'x' },
      { name: 'Instagram', url: 'https://www.instagram.com/walknoir?jplx=MTZjOGoycG5sYjZrNw==', icon: 'instagram' },
      { name: 'TikTok', url: 'https://tiktok.com/@walk.magazine', icon: 'tiktok' }
    ]
  },

  // 4. Контакти (редагується з коду)
  contacts: {
    phone: '+380 99 694 38 85',
    mainEmail: 'main.walknoir@gmail.com',
    adsEmail: 'ads.walknoir@gmail.com',
    proposalSubject: 'Пропозиція для покращення матеріалу'
  },

  // 5. Тексти інтерфейсу (УК / EN)
  i18n: {
    uk: {
      tagline: 'про структуру та дизайн майбутнього',
      menuBtn: 'МЕНЮ',
      searchPlaceholder: 'Пошук...',
      weeklyTitle: 'Головні тексти тижня',
      walkflowText: 'Простір закритих матеріалів, кураторських добірок та камерних подій Walknoir. Доступ лише за членством.',
      walkflowBtn: 'Отримати членство',
      relatedTitle: 'ТАКОЖ на WALK',
      contactsPageTitle: 'Контакти та Редакція',
      officeTitle: 'Офіс редакції',
      proposalTitle: 'Пропозиції щодо покращення матеріалів',
      proposalPlaceholder: 'Введіть текст вашої пропозиції...',
      sendBtn: 'Надіслати',
      helpBtn: 'ДОВІДКА',
      helpModalText: 'За бажанням вкажіть у листі власне ім’я та прізвище. Якщо ваша ідея втілиться у виданні, ми із вдячністю відзначимо ваш внесок :)',
      adsTitle: 'Реклама',
      adsDesc: 'Пропозиції щодо інтеграції й реклами приймаються на ads.walknoir@gmail.com',
      teamTitle: 'Команда',
      teamFooterNote: 'Будемо раді бачити нові обличчя у нас в команді...',
      navContacts: 'Контакти',
      navAds: 'Реклама',
      navTeam: 'Команда',
      navProposals: 'Пропозиції',
      navSafety: 'Безпека',
      navPrivacy: 'Політика конфіденційності',
      navTerms: 'Умови використання',
      legalPageTitle: 'Безпека й Умови',
      footerCopy: '© 2026 Walknoir\nУсі права захищено. Повне або часткове відтворення матеріалів можливе лише з письмового дозволу редакції та за наявності активного гіперпосилання.\nКонтент видання призначений для осіб старше 18 років (18+)',
      sourceLabel: 'Джерело',
      emptySection: 'Поки що в цьому розділі немає матеріалів.',
      noSearchResults: 'За вашим запитом нічого не знайдено.'
    },
    en: {
      tagline: 'on the structure and design of the future',
      menuBtn: 'MENU',
      searchPlaceholder: 'Search...',
      weeklyTitle: 'Featured Stories of the Week',
      walkflowText: 'A space for private essays, curated selections, and intimate Walknoir events. Members only.',
      walkflowBtn: 'Get Membership',
      relatedTitle: 'ALSO on WALK',
      contactsPageTitle: 'Contacts & Editorial',
      officeTitle: 'Editorial Office',
      proposalTitle: 'Suggestions to improve our materials',
      proposalPlaceholder: 'Write your suggestion here...',
      sendBtn: 'Send',
      helpBtn: 'NOTE',
      helpModalText: 'Optionally include your full name in the email. If your idea shapes a future piece, we would love to credit your contribution :)',
      adsTitle: 'Advertising',
      adsDesc: 'For integrations and advertising inquiries, please contact ads.walknoir@gmail.com',
      teamTitle: 'Team',
      teamFooterNote: 'We are always happy to welcome new faces to our team...',
      navContacts: 'Contacts',
      navAds: 'Advertising',
      navTeam: 'Team',
      navProposals: 'Suggestions',
      navSafety: 'Safety',
      navPrivacy: 'Privacy Policy',
      navTerms: 'Terms of Use',
      legalPageTitle: 'Safety & Terms',
      footerCopy: '© 2026 Walknoir\nAll rights reserved. Full or partial reproduction is permitted only with written editorial consent and an active hyperlink.\nContent is intended for audiences aged 18+.',
      sourceLabel: 'Source',
      emptySection: 'No articles in this section yet.',
      noSearchResults: 'No matching results found.'
    }
  },

  // 6. Юридичні тексти (редагується з коду)
  legalContent: {
    uk: {
      terms: `Останнє оновлення: 19 грудня 2026 року\n\nЦі Умови використання регулюють доступ до вебсайту видання Walknoir (далі – «Сайт», «Видання») та порядок його використання. Переглядаючи матеріали Сайту або надсилаючи звернення через доступні канали зв’язку, ви погоджуєтеся з цими Умовами.\n\n1. Призначення Сайту\nWalknoir.
Користуючись вебсайтом Walknoir, ви погоджуєтеся з цими Умовами використання.
Якщо ви не погоджуєтеся з ними, будь ласка, утримайтеся від використання сайту.

1. Інтелектуальна власність
Усі редакційні матеріали, тексти, графіка, логотипи та візуальні елементи, опубліковані на Walknoir, належать виданню або використовуються на законних підставах. Будь-яке копіювання, передрук чи комерційне використання без попередньої письмової згоди редакції заборонені.
Цитування дозволяється лише за умови активного прямого посилання на джерело.

2. Зміст матеріалів
Усі матеріали публікуються з інформаційною та редакційною метою. Ми прагнемо до точності, але не гарантуємо, що вся інформація на сайті є вичерпною або залишатиметься актуальною в майбутньому.

3. Допустиме використання
Ви зобов’язуєтеся не втручатися в роботу сайту, не намагатися отримати несанкціонований доступ до його коду, адміністративних панелей чи серверної інфраструктури.

4. Зміни в Умовах та контакти
Ми можемо оновлювати ці Умови без попереднього індивідуального повідомлення; актуальна версія завжди доступна на цій сторінці. З усіх питань пишіть на main.walknoir@gmail.com.`,
      privacy: `Ми не збираємо персональні дані автоматично й не використовуємо приховані розсилки. Звернення, надіслані через поштовий конструктор, передаються напряму через ваш поштовий клієнт. Ім'я та прізвище, вказані за вашим бажанням, використовуються лише для зворотного зв'язку або згадки вашого внеску за вашою згодою.


Політика конфіденційності Walknoir

Останне оновлення: 19 грудня 2026 року

Walknoir поважає вашу приватність. Ця Політика пояснює, яку інформацію ми можемо отримувати під час користування нашим вебсайтом та як ми її використовуємо.

1. Які дані ми збираємо
Ми не вимагаємо реєстрації для перегляду матеріалів. Ми можемо отримувати лише:

Дані, які ви надсилаєте добровільно:
вашу електронну адресу, ім’я та зміст повідомлення, коли ви пишете нам на пошту.

Технічну інформацію: базові знеособлені дані браузера чи пристрою (тип пристрою, мова інтерфейсу, приблизний регіон), необхідні для коректного відображення сайту та роботи налаштувань (наприклад, вибору мови).

2. Файли cookie та локальне сховище
Сайт може використовувати локальне сховище браузера (localStorage) або технічні файли cookie виключно для збереження ваших налаштувань (зокрема обраної мови інтерфейсу).

Ми не продаємо ваші дані третім сторонам.

3. Зовнішні посилання
Наші матеріали та футер містять посилання на зовнішні платформи (YouTube, Instagram, TikTok, X (Twitter), Telegram). Ми не контролюємо політики конфіденційності цих сервісів і радимо ознайомлюватися з ними окремо.

4. Контакти
З питань щодо цієї Політики або видалення ваших звернень пишіть на main.walknoir@gmail.com
— (загальні питання)
або

ads.walknoir@gmail.com (партнерство та реклама).`
    },
    en: {
      terms: `Last updated: December 19, 2026\n\nThese Terms of Use govern access to the Walknoir website. By browsing the Site or reaching out through available channels, you agree to these Terms.\n\n1. Purpose\nWalknoir Walknoir Terms of Use


By accessing or using the Walknoir website, you agree to these Terms of Use. If you do not agree with them, please discontinue using the website.

1. Intellectual Property
All editorial content, texts, graphics, logos, and visual assets published on Walknoir are owned by the publication or used with proper authorization. Unauthorized copying, republication, or commercial use without prior written consent is prohibited. Quoting is permitted only with an active, direct link back to the original source.

2. Content Disclaimer
All materials are provided for informational and editorial purposes only. While we strive for accuracy, we make no warranties that the content is complete, error-free, or continuously up to date.

3. Acceptable Use
You agree not to disrupt the operation of the website or attempt to gain unauthorized access to its source code, admin interfaces, or hosting infrastructure.

4. Updates and Contact
We may revise these Terms at any time; the current version will always be published on this page. For any inquiries, please contact main.walknoir@gmail.com.


Walknoir Privacy Policy

Effective Date: December 19, 2026

Walknoir respects your privacy. This Policy explains what information may be collected when you use our website and how we use it.

1. Information We Collect
No account registration is required to read our content. We may collect only:

Information you provide voluntarily: your email address, name, and message content when you contact us via email.
Technical information: basic anonymized browser or device data (device type, interface language, approximate region) needed to display the website properly and keep your preferences working.

2. Cookies and Local Storage
This website may use browser local storage (localStorage) or essential technical cookies solely to remember your preferences (such as your selected language). We do not sell your personal data to third parties.

3. External Links
Our articles and footer include links to third-party platforms (YouTube, Instagram, TikTok, X, Telegram). We are not responsible for the privacy practices of those services and encourage you to review their respective policies.

4. Contact Us
If you have questions about this Policy or wish to request deletion of your correspondence, contact us at main.walknoir@gmail.com (general inquiries)
or
ads.walknoir@gmail.com (partnerships and advertising).`
    }
  }
};
