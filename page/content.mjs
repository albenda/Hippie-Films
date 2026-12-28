// כל הטקסטים והעבודות. משנים כאן ומריצים node build.mjs
export const contact = { phone: '058-69-22222', tel: '+972586922222', wa: '972586922222', mail: 'Hippiefilmspro@gmail.com',
  social: [['Instagram', 'https://www.instagram.com/hippiefilms/'], ['Sanpaku', 'https://www.instagram.com/wearesanpaku/'], ['TikTok', 'https://www.tiktok.com/@hippiefilmsxsanpaku'], ['YouTube', 'https://www.youtube.com/@talbendavid9931'], ['Facebook', 'https://www.facebook.com/hippiefilmspro']] };
const ig = c => `https://www.instagram.com/reel/${c}/`;
// id, קישור, שם עברית, שם אנגלית, שורה שנייה עברית, אנגלית
export const film = [
  ['rose', ig('DMf-F_loJNv'), 'Rose de Paris', 'Rose de Paris', 'מותג ורדים, 2025', 'Rose brand, 2025'],
  ['last', ig('DR2ijNcDLFE'), 'Last for the season', 'Last for the season', 'Tal Asayag, גלישה, 2025', 'Tal Asayag, surf, 2025'],
  ['show', ig('DM8TKIvonCE'), 'Somewhere between Atlit and Palmachim', 'Somewhere between Atlit and Palmachim', 'Shabi Avidan, סטופ מושן, 2025', 'Shabi Avidan, stop motion, 2025'],
  ['para', ig('DOBlD19iGeK'), 'It’s paradise', 'It’s paradise', 'Shabi Avidan ו־Tal Asayag, גלישה, 2025', 'Shabi Avidan and Tal Asayag, surf, 2025'],
  ['sale', ig('Dgf0YQuIGjU'), 'Summer sale', 'Summer sale', 'גלישה, דצמבר 2026', 'Surf, December 2026']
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
  ['DdHa9cOiDTv', 'צלליות של אנשים על גבעה בשקיעה', 'Silhouettes on a hill at sunset'],
  ['CkMHkxdIgK2', 'מיניבוס פולקסווגן אדום ליד בניין ורוד', 'A red Volkswagen bus by a pink building'],
  ['DFGMsSagkCE', 'ורדים אדומים בקופסה לבנה', 'Red roses in a white box'],
  ['DePOmgfIxKz', 'ירח חסר קרוב מאוד', 'A crescent moon, very close'],
  ['CHIq3zIHpRe', 'סקייטרים באוויר מול השמש', 'Skaters in the air against the sun'],
  ['CkeAAyZIq-7', 'פורשה צהובה ליד שורת דקלים', 'A yellow Porsche by a row of palms']
];
export const t = {
  he: { lang: 'he', dir: 'rtl', title: 'Hippie Films | טל בן דוד, צילום, עריכה ואנימציה', desc: 'טל בן דוד מצלם, עורך ומנפיש. סרטי מותג, אירועים וגלישה, ואנימציה של Sanpaku.',
    skip: 'דלגו לתוכן', nav: 'ראשי', verbs: ['מצלם', 'עורך', 'מנפיש'], h1: 'טל בן דוד מצלם, עורך ומנפיש', other: 'Read in English', otherS: 'English', soundOn: 'להפעיל סאונד', soundOff: 'להשתיק', pause: 'לעצור את הסרטונים', play: 'להפעיל את הסרטונים', cta: 'דברו עם טל',
    say: 'טל בן דוד מספר סיפורים שלא צריכים מילים.', say2: 'צילום ועריכה בשם Hippie Films. אנימציה בשם Sanpaku.',
    cam: 'צילום', camP: 'מותגים, גלישה ואנשים.', prev: 'הקודם', next: 'הבא', want: 'רוצים סרט כזה', full: 'לסרט המלא', newTab: 'נפתח בחלון חדש', stills: 'סטילס',
    cut: 'עריכה', cutH: 'יותר מ־50 שוטים ב־51 שניות', cutP: 'זה הסרט ״שבט״ מההתחלה ועד הסוף. כל פס הוא שוט, והרוחב שלו הוא הזמן שהוא נשאר על המסך. גררו לאורך הסרט, או תנו לו לרוץ.', scrub: 'מיקום בסרט', shot: 'שוט',
    san: 'האנימציה של Hippie Films', sanP: 'זמרים, מכוניות, ירח מלא. כל סרט הוא עולם שלם.', draw: 'קודם מציירים. אחר כך מנפישים.', drawP: 'אותה דמות, פעמיים: הציור מ־2024, והסרט שבא אחריו.', d1: 'ציור, 2024', d2: 'סרט', zohar: 'זוהר ארגוב', bob: 'בוב מארלי',
    brief: 'מה עושים יחד?', briefP: 'עונים על שתי שאלות וההודעה לטל מוכנה. שולחים אותה בוואטסאפ.', opt: 'לא חובה',
    q: { what: ['מה הפרויקט?', ['סרט למותג', 'קליפ', 'אירוע', 'גלישה', 'סטילס', 'אנימציה']], when: ['מתי?', ['בקרוב', 'בחודשיים הקרובים', 'יש תאריך', 'גמיש']], budget: ['תקציב?', ['יש לי תקציב', 'אשמח להצעה']] },
    where: 'איפה מצלמים?', whereH: 'עיר, חוף, אולפן', date: 'איזה תאריך?', sum: 'בערך כמה?', sumH: 'סכום בשקלים', ref: 'ראיתם סרטון שאהבתם?', refH: 'הדביקו קישור', name: 'השם שלכם', tel: 'טלפון לחזרה', like: 'משהו כמו', drop: 'להסיר',
    m: { hi: 'היי טל', me: 'כאן', like: 'ראיתי באתר את ״%״ ואני רוצה משהו כזה.', from: 'הגעתי מהאתר ואשמח לדבר על פרויקט.', what: 'מה', when: 'מתי', where: 'איפה', budget: 'תקציב', ref: 'סרטון שאהבתי', tel: 'טלפון' },
    send: 'להמשיך לוואטסאפ', yours: 'ההודעה שלכם', more: 'להוסיף מקום, תקציב או סרטון שאהבתם', follow: 'עוד עבודות', acc: 'נגישות', a11y: 'הצהרת נגישות', seaCredit: 'הקלטת הים: Adam Johnson, נחלת הכלל', filmsL: 'סרטים', animL: 'אנימציות' },
  en: { lang: 'en', dir: 'ltr', title: 'Hippie Films | Tal Ben David, film, edit and animation', desc: 'Tal Ben David shoots, edits and animates. Brand films, events and surf, plus animation by Sanpaku.',
    skip: 'Skip to content', nav: 'Main', verbs: ['Shoots', 'Edits', 'Animates'], h1: 'Tal Ben David shoots, edits and animates', other: 'לעברית', otherS: 'עברית', soundOn: 'Turn sound on', soundOff: 'Mute', pause: 'Pause all video', play: 'Play all video', cta: 'Talk to Tal',
    say: 'Tal Ben David tells stories that don’t need words.', say2: 'Film and edit as Hippie Films. Animation as Sanpaku.',
    cam: 'Camera', camP: 'Brands, surf and people.', prev: 'Previous', next: 'Next', want: 'I want one like this', full: 'Full film', newTab: 'opens in a new window', stills: 'Stills',
    cut: 'Edit', cutH: 'Over 50 shots in 51 seconds', cutP: 'This is the Shevet film, start to finish. Every bar is one shot, as wide as the time it holds the screen. Drag along it, or just let it run.', scrub: 'Position in the film', shot: 'Shot',
    san: 'The animation side of Hippie Films', sanP: 'Singers, cars, a full moon. Each film is a world of its own.', draw: 'First it’s drawn. Then it moves.', drawP: 'The same character twice: the 2024 drawing, and the film that came after.', d1: 'Drawing, 2024', d2: 'Film', zohar: 'Zohar Argov', bob: 'Bob Marley',
    brief: 'What are we making?', briefP: 'Answer two questions and your message to Tal is ready. You send it in WhatsApp.', opt: 'optional',
    q: { what: ['What do you need?', ['Brand film', 'Music video', 'Event', 'Surf', 'Stills', 'Animation']], when: ['When?', ['Soon', 'In the next two months', 'I have a date', 'Flexible']], budget: ['Budget?', ['I have a figure', 'Send me a quote']] },
    where: 'Where do we shoot?', whereH: 'City, beach, studio', date: 'Which date?', sum: 'Roughly how much?', sumH: 'Amount and currency', ref: 'Seen a video you love?', refH: 'Paste a link', name: 'Your name', tel: 'Your phone number', like: 'Something like', drop: 'Remove',
    m: { hi: 'Hi Tal', me: 'this is', like: 'I saw “%” on your site and want something like it.', from: 'I came from your site and would love to talk about a project.', what: 'What', when: 'When', where: 'Where', budget: 'Budget', ref: 'A video I love', tel: 'Phone' },
    send: 'Continue to WhatsApp', yours: 'Your message', more: 'Add a place, a budget or a video you love', follow: 'More work', acc: 'Accessibility', a11y: 'Accessibility statement', seaCredit: 'Sea recording: Adam Johnson, public domain', filmsL: 'Films', animL: 'Animations' }
};
