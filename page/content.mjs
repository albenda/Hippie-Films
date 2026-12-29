// כל הטקסטים והעבודות. משנים כאן ומריצים node build.mjs
export const contact = { phone: '058-69-22222', tel: '+972586922222', wa: '972586922222', mail: 'Hippiefilmspro@gmail.com',
  social: [['Instagram', 'https://www.instagram.com/hippiefilms/'], ['Sanpaku', 'https://www.instagram.com/wearesanpaku/'], ['TikTok', 'https://www.tiktok.com/@hippiefilmsxsanpaku'], ['YouTube', 'https://www.youtube.com/@talbendavid9931'], ['Facebook', 'https://www.facebook.com/hippiefilmspro']] };
const ig = c => `https://www.instagram.com/reel/${c}/`;
// id, קישור, שם עברית, שם אנגלית, שורה שנייה עברית, אנגלית
export const film = [
  ['rose', ig('DMf-F_loJNv'), 'Rose de Paris', 'Rose de Paris', 'מותג ורדים, 2025', 'Rose brand, 2025'],
  ['show', ig('DM8TKIvonCE'), 'Somewhere between Atlit and Palmachim', 'Somewhere between Atlit and Palmachim', 'Shabi Avidan, סטופ מושן, 2025', 'Shabi Avidan, stop motion, 2025'],
  ['last', ig('DR2ijNcDLFE'), 'Last for the season', 'Last for the season', 'Tal Asayag, 2025', 'Tal Asayag, 2025']
];
export const ash = ['ash', ig('CnKR3lEr3XH'), 'אשר ויוסף', 'Asher & Yosef', 'סטופ מושן למסעדה, 2023', 'Stop motion for a restaurant, 2023'];
export const pav = ['pav', ig('CIQ5IbZHOaW'), 'Pavela × Red Bull', 'Pavela × Red Bull', 'מכוניות ומדבר, 2020. צילום ועריכה: Hippie Films עם צוות צלמים', 'Cars and desert, 2020. Video and edit: Hippie Films with a camera crew'];
// אוכל: קובץ, עברית, אנגלית
export const food = [
  ['ziona', 'קוקטייל אדום ופוקאצ׳ה על שולחן חגיגי', 'A red cocktail and focaccia on a festive table'],
  ['goda', 'קוקטייל אננס על דלפק משובץ', 'A pineapple cocktail on a checkered bar'],
  ['fruit', 'מגש פירות צבעוני על רקע כהה', 'A bright fruit platter on a dark background'],
  ['para', 'צלחות מזה ובקבוק אוזו על שולחן כחול', 'Meze plates and a bottle of ouzo on a blue table']
];
export const more = [ // קובץ, עברית, אנגלית, יחס רוחב לגובה
  ['spritz', 'כוס קוקטייל כתום עם פלח תפוז', 'An orange cocktail with a slice of orange', 1.5],
  ['burger', 'המבורגר עם חציל ותפוחי אדמה', 'A burger with aubergine and potatoes', 1],
  ['ziona', 'קוקטייל אדום ופוקאצ׳ה על שולחן חגיגי', 'A red cocktail and focaccia on a festive table', 1.5],
  ['goda', 'קוקטייל אננס על דלפק משובץ', 'A pineapple cocktail on a checkered bar', .8],
  ['fish', 'פילה דג על תבשיל דגנים במחבת שחורה', 'Fish fillet over grains in a black pan', 1],
  ['kube', 'מרק קובה עם דלעת', 'Kubbeh soup with pumpkin', 1.2],
  ['para', 'צלחות מזה ובקבוק אוזו על שולחן כחול', 'Meze plates and a bottle of ouzo on a blue table', 1],
  ['box', 'קופסת פירות חתוכים על רקע כהה', 'A box of cut fruit on a dark background', 1]
];
export const plate = [
  ['curry', 'תבשיל קארי, דגנים וכוסברה בקערה שחורה', 'Curry, grains and coriander in a black bowl'],
  ['pot', 'תפוחי אדמה ועגבניות צלויים בצלחת לבנה', 'Roast potatoes and tomatoes on a white plate'],
  ['dal', 'תבשיל ירקות ואורז בקערה שחורה', 'Vegetable stew and rice in a black bowl']
];
export const shevet = ['shevet', ig('DZDDazciq2s'), 'שבט', 'Shevet', 'מתחם אירועים, רחובות, 2026', 'Event venue, Rehovot, 2026'];
export const wide = ['bobr', ig('DhdekKig4ns'), 'Bob × Rastovich', 'Bob × Rastovich', 'בוב מארלי על גל, דצמבר 2026. הגלישה במקור: Dave Rastovich, מתוך סרט של Taylor Steele', 'Bob Marley on a wave, December 2026. Original surfing: Dave Rastovich, from a Taylor Steele film'];
export const anim = [
  ['kurt', ig('DUHEmTEiKuC'), 'feel like..?', 'feel like..?', 'קורט קוביין, 2026', 'Kurt Cobain, 2026'],
  ['morrison', ig('DVb0hL7iN9v'), 'The king of the night', 'The king of the night', 'ג׳ים מוריסון, 2026', 'Jim Morrison, 2026'],
  ['zohar', ig('DPJjfmcCONM'), 'סוד המזלות', 'Sod Hamazalot', 'זוהר ארגוב, 2025', 'Zohar Argov, 2025'],
  ['bob', ig('DWFOBagiDxt'), 'You never know how strong you are', 'You never know how strong you are', 'בוב מארלי, 2026', 'Bob Marley, 2026'],
  ['elvis', ig('DUq-NSdiFuS'), 'A dream with a V8 engine', 'A dream with a V8 engine', 'אלביס, 2026', 'Elvis, 2026']
];
// סטילס: קובץ, רוחב, גובה, תיאור
export const still = [
  ['Dd4fDamiMaj', 'ירח כתום ענק מעל אורות העיר', 'A huge orange moon over city lights'],
  ['DcjFIYRCLad', 'אישה בשמלה אדומה מול קיר תכלת', 'A woman in a red dress against a pale blue wall'],
  ['CkMHkxdIgK2', 'מיניבוס פולקסווגן אדום ליד בניין ורוד', 'A red Volkswagen bus by a pink building'],
  ['DFGMsSagkCE', 'ורדים אדומים בקופסה לבנה', 'Red roses in a white box'],
  ['CHIq3zIHpRe', 'סקייטרים באוויר מול השמש', 'Skaters in the air against the sun'],
  ['CkeAAyZIq-7', 'פורשה צהובה ליד שורת דקלים', 'A yellow Porsche by a row of palms']
];
export const t = {
  he: { lang: 'he', dir: 'rtl', title: 'Hippie Films | צילום, עריכה ואנימציה', desc: 'צילום, עריכה ואנימציה למסעדות, למותגים ולאירועים. Hippie Films, טל בן דוד.',
    skip: 'דלגו לתוכן', nav: 'ראשי', verbs: ['צילום', 'עריכה', 'אנימציות'], h1: 'Hippie Films: צילום, עריכה ואנימציה', other: 'Read in English', otherS: 'English', pause: 'לעצור את הסרטונים', play: 'להפעיל את הסרטונים', cta: 'ליצירת קשר',
    say: 'צילום, עריכה ואנימציה למסעדות, למותגים ולאירועים.', say2: 'מאחורי Hippie Films עומד טל בן דוד. האנימציות יוצאות בשם Sanpaku.',
    fd: 'אוכל ומסעדות', fdP: 'צילומי מנות, קוקטיילים ואווירה, וסרטונים קצרים לרשתות.', fdW: ['ציונה', 'Goda Bar', 'Parakalo'], cmp: 'אותה מנה, בצילום ובאיור', cmpP: 'צילום וגרפיקה עבור אשר ויוסף. גררו כדי לעבור ביניהם.', cmpA: ['ירקות עפים אל תוך סיר על רקע שחור', 'אותה תמונה כאיור'], cmpL: 'מעבר בין הצילום לאיור',
    cam: 'סרטים', camP: 'מותגים, אנשים וסיפורים.', prev: 'הקודם', next: 'הבא', want: 'להזמין פרויקט דומה', full: 'לסרט המלא', nav2: 'חלקי האתר', nv: ['אוכל', 'סרטים', 'עריכה', 'אנימציות', 'קשר'], zoom: 'להגדלת התמונה', viewer: 'תצוגה במסך מלא', close: 'לסגור', snd: 'עם סאונד באינסטגרם', fTitle: 'צילום אוכל למסעדות | Hippie Films', fDesc: 'צילומי מנות, קוקטיילים ואווירה, וסרטונים קצרים לרשתות. טל בן דוד, Hippie Films.', fH: 'צילום אוכל למסעדות', fGo: 'לדבר עם טל על הצילומים', fWall: 'מנות, בר ואווירה', fdP2: 'אשר ויוסף, ציונה, Goda Bar, Parakalo', fMore: 'לכל צילומי האוכל', newTab: 'נפתח בחלון חדש', stills: 'צילומים',
    cut: 'עריכה', cutH: 'יותר מ־50 שוטים ב־51 שניות', cutP: 'הסרט ״שבט״, מההתחלה ועד הסוף. כל פס הוא שוט אחד, והרוחב שלו הוא הזמן שהשוט נשאר על המסך. גררו כדי לראות איך הסרט בנוי.', scrub: 'מיקום בסרט', shot: 'שוט',
    san: 'האנימציה של Hippie Films', sanP: 'סרטי אנימציה קצרים: דמויות, מוזיקה ומכוניות.', draw: 'מציור לאנימציה', drawP: 'אותה דמות בשתי גרסאות: הציור מ־2024 וסרט האנימציה שבא אחריו.', d1: 'ציור, 2024', d2: 'סרט', zohar: 'זוהר ארגוב', bob: 'בוב מארלי',
    brief: 'יש לכם פרויקט?', briefP: 'ענו על שתי שאלות וההודעה לטל תהיה מוכנה לשליחה בוואטסאפ.', opt: 'לא חובה',
    q: { what: ['מה הפרויקט?', ['מסעדה או אוכל', 'סרט למותג', 'אירוע', 'קליפ', 'צילומי סטילס', 'אנימציה']], when: ['מתי?', ['בקרוב', 'בחודשיים הקרובים', 'יש תאריך', 'גמיש']], budget: ['תקציב?', ['יש לי תקציב', 'אשמח להצעה']] },
    where: 'איפה מצלמים?', whereH: 'עיר, מסעדה, אולפן', date: 'איזה תאריך?', sum: 'בערך כמה?', sumH: 'סכום בשקלים', ref: 'יש סרטון לדוגמה?', refH: 'הדביקו קישור', name: 'השם שלכם', tel: 'טלפון לחזרה', like: 'פרויקט דומה ל', drop: 'להסיר',
    m: { hi: 'היי טל', me: 'כאן', like: 'ראיתי באתר את ״%״ ואשמח לפרויקט דומה.', from: 'הגעתי מהאתר ואשמח לדבר על פרויקט.', what: 'מה', when: 'מתי', where: 'איפה', budget: 'תקציב', ref: 'סרטון לדוגמה', tel: 'טלפון' },
    send: 'להמשיך לוואטסאפ', yours: 'ההודעה שלכם', more: 'להוסיף מקום, תקציב או סרטון לדוגמה', follow: 'עוד עבודות', acc: 'נגישות', a11y: 'הצהרת נגישות', filmsL: 'סרטים', animL: 'אנימציות' },
  en: { lang: 'en', dir: 'ltr', title: 'Hippie Films | Film, editing and animation', desc: 'Film, photography, editing and animation for restaurants, brands and events. Hippie Films, by Tal Ben David.',
    skip: 'Skip to content', nav: 'Main', verbs: ['Filming', 'Editing', 'Animation'], h1: 'Hippie Films: filming, editing and animation', other: 'לעברית', otherS: 'עברית', pause: 'Pause all video', play: 'Play all video', cta: 'Get in touch',
    say: 'Filming, editing and animation for restaurants, brands and events.', say2: 'Hippie Films is Tal Ben David. The animation work is released as Sanpaku.',
    fd: 'Food and restaurants', fdP: 'Dishes, cocktails and atmosphere in stills, plus short films for social.', fdW: ['Ziona', 'Goda Bar', 'Parakalo'], cmp: 'One dish, photographed and drawn', cmpP: 'Photography and graphics for Asher & Yosef. Drag to move between them.', cmpA: ['Vegetables flying into a pot on a black background', 'The same picture as an illustration'], cmpL: 'Move between photo and illustration',
    cam: 'Films', camP: 'Brands, people and stories.', prev: 'Previous', next: 'Next', want: 'Ask for a similar project', full: 'Full film', nav2: 'Sections', nv: ['Food', 'Films', 'Editing', 'Animation', 'Contact'], zoom: 'Enlarge photo', viewer: 'Full screen view', close: 'Close', snd: 'With sound on Instagram', fTitle: 'Food photography for restaurants | Hippie Films', fDesc: 'Dishes, cocktails and atmosphere in stills, plus short films for social. Tal Ben David, Hippie Films.', fH: 'Food photography for restaurants', fGo: 'Talk to Tal about a shoot', fWall: 'Dishes, bar and atmosphere', fdP2: 'Asher & Yosef, Ziona, Goda Bar, Parakalo', fMore: 'See all the food photography', newTab: 'opens in a new window', stills: 'Photography',
    cut: 'Editing', cutH: 'Over 50 shots in 51 seconds', cutP: 'This is the Shevet film, start to finish. Every bar is one shot, as wide as the time it holds the screen. Drag along it to see how the film is built.', scrub: 'Position in the film', shot: 'Shot',
    san: 'The animation side of Hippie Films', sanP: 'Short animated films: characters, music and cars.', draw: 'From drawing to animation', drawP: 'The same character twice: the 2024 drawing, and the animated film that followed.', d1: 'Drawing, 2024', d2: 'Film', zohar: 'Zohar Argov', bob: 'Bob Marley',
    brief: 'Have a project?', briefP: 'Answer two questions and your message to Tal is ready to send in WhatsApp.', opt: 'optional',
    q: { what: ['What do you need?', ['Restaurant or food', 'Brand film', 'Event', 'Music video', 'Photography', 'Animation']], when: ['When?', ['Soon', 'In the next two months', 'I have a date', 'Flexible']], budget: ['Budget?', ['I have a figure', 'Send me a quote']] },
    where: 'Where do we shoot?', whereH: 'City, restaurant, studio', date: 'Which date?', sum: 'Roughly how much?', sumH: 'Amount and currency', ref: 'Have a reference video?', refH: 'Paste a link', name: 'Your name', tel: 'Your phone number', like: 'A project like', drop: 'Remove',
    m: { hi: 'Hi Tal', me: 'this is', like: 'I saw “%” on your site and would love a similar project.', from: 'I came from your site and would love to talk about a project.', what: 'What', when: 'When', where: 'Where', budget: 'Budget', ref: 'Reference video', tel: 'Phone' },
    send: 'Continue to WhatsApp', yours: 'Your message', more: 'Add a place, a budget or a reference video', follow: 'More work', acc: 'Accessibility', a11y: 'Accessibility statement', filmsL: 'Films', animL: 'Animations' }
};
