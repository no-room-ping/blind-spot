export type Language = 'roman' | 'ur' | 'en';
export type Localized = readonly [string, string, string];
export type Category = 'auto' | 'motor' | 'speech' | 'vision' | 'hearing' | 'cognitive' | 'selfcare';
export const localize = (text: Localized, lang: Language) => text[lang === 'en' ? 0 : lang === 'roman' ? 1 : 2];
// Key Findings Report, p. 22: 12.7% of children aged 24–59 months have a functional disability in one of six domains.
export const sourceUrl = 'https://www.unicef.org/pakistan/reports/national-nutrition-survey-2018-full-report-3-volumes-key-findings-report';
// Launch-day press release: stunting was the headline; functional disability was one line.
export const headlineSourceUrl = 'https://www.unicef.org/pakistan/press-releases/4-out-10-under-5-children-are-stunted-says-national-nutrition-survey-2018';
// Listed in this government directory; coverage is not verified by Blind Spot.
export const emergencyContactsSource = 'https://commissionerkarachi.gos.pk/emergency-services';
export const emergencyContacts: {number: string; href: string; name: Localized}[] = [
  {number: '1122', href: 'tel:1122', name: ['Rescue', 'Rescue', 'ریسکیو']},
  {number: '115', href: 'tel:115', name: ['Edhi Ambulance', 'Edhi Ambulance', 'ایدھی ایمبولینس']},
  {number: '1020', href: 'tel:1020', name: ['Chhipa Ambulance', 'Chhipa Ambulance', 'چھیپا ایمبولینس']},
];
export const safety: Localized = ['Non-diagnostic prototype only. Blind Spot does not diagnose conditions, give medical advice, or verify clinical availability. For urgent symptoms, seek immediate in-person or emergency care.', 'Yeh sirf aik non-diagnostic prototype hai. Blind Spot na tashkhees karta hai, na tibbi mashwara deta hai, na clinical availability ki tasdeeq karta hai. Fori alamat par foran in-person ya emergency care hasil karein.', 'صرف غیر تشخیصی نمونہ۔ بلائنڈ اسپاٹ بیماری کی تشخیص، طبی مشورہ یا طبی سہولیات کی دستیابی کی تصدیق نہیں کرتا۔ فوری علامات پر فوراً بالمشافہ یا ہنگامی طبی مدد حاصل کریں۔'];
export const emergency: Localized = ['Urgent words detected — seek immediate in-person emergency medical evaluation. Do not wait for this card or an appointment. This keyword check is not a clinical assessment and may miss urgent symptoms.', 'Fori tawajjoh ke alfaaz mile — foran in-person emergency medical evaluation hasil karein. Is card ya appointment ka intezar na karein. Yeh sirf alfaaz ki jaanch hai, clinical assessment nahi; fori alamat miss ho sakti hain.', 'فوری توجہ کے الفاظ ملے — فوراً بالمشافہ ہنگامی طبی معائنہ کروائیں۔ اس کارڈ یا ملاقات کا انتظار نہ کریں۔ یہ صرف الفاظ کی جانچ ہے، طبی معائنہ نہیں؛ فوری علامات چھوٹ سکتی ہیں۔'];
export const historyOptions: Localized[] = [['Yes', 'Haan', 'ہاں'], ['No', 'Nahi', 'نہیں'], ['Unsure', 'Maloom nahi', 'معلوم نہیں']];
// Whole years only: an age band helps the doctor without identifying the child.
export const ageOptions: Localized[] = [['Under 1 year', '1 saal se kam', '۱ سال سے کم'], ['1 year', '1 saal', '۱ سال'], ['2 years', '2 saal', '۲ سال'], ['3 years', '3 saal', '۳ سال'], ['4 years', '4 saal', '۴ سال'], ['5 years or older', '5 saal ya is se zyada', '۵ سال یا اس سے زیادہ']];
export const timelineOptions: Localized[] = [['Recently', 'Hal hi mein', 'حال ہی میں'], ['Weeks ago', 'Kuch haftay pehle', 'کچھ ہفتے پہلے'], ['Months ago', 'Kuch mahine pehle', 'کچھ مہینے پہلے']];
// Asked after every topic's own questions: what happens next, when to worry and when to return.
export const followUpQuestions: Localized[] = [
  ['Does my child need any test, or to see a specialist? Which one, and where can we go?', 'Kya mere bachay ko kisi test ya specialist doctor ki zaroorat hai? Kaun sa, aur hum kahan jayein?', 'کیا میرے بچے کو کسی ٹیسٹ یا ماہر ڈاکٹر کی ضرورت ہے؟ کون سا، اور ہم کہاں جائیں؟'],
  ['Which signs mean we should come back sooner or go to an emergency room?', 'Kaun si alamaat par humein jaldi wapas aana chahiye ya emergency jana chahiye?', 'کن علامات پر ہمیں جلدی واپس آنا چاہیے یا ایمرجنسی جانا چاہیے؟'],
  ['When should we come again, and what should I write down until then?', 'Hum dobara kab aayein, aur tab tak main kya likh kar rakhun?', 'ہم دوبارہ کب آئیں، اور تب تک میں کیا لکھ کر رکھوں؟'],
];
// Added only when the caregiver chose "Yes" for "could do this before".
export const lostSkillQuestion: Localized = ['My child could do this before. Does that change how soon this should be checked?', 'Mera bacha pehle yeh kar sakta tha. Kya is wajah se iska muaina jaldi hona chahiye?', 'میرا بچہ پہلے یہ کر سکتا تھا۔ کیا اس وجہ سے اس کا معائنہ جلدی ہونا چاہیے؟'];
export const topics: {id: Exclude<Category, 'auto'>; exampleId: string; title: Localized; description: Localized; sample?: Localized; keywords: string[]; questions: Localized[]}[] = [
  {id: 'motor', exampleId: 'sitting_difficulty_example', title: ['Motor & Sitting', 'Harkat aur baithna', 'حرکت اور بیٹھنا'], description: ['Sitting, movement, or strength', 'Baithna, harkat, ya taqat', 'بیٹھنا، حرکت یا طاقت'], sample: ['My child cannot sit without support.', 'Mera bacha saharay ke baghair baith nahi pata.', 'میرا بچہ سہارے کے بغیر بیٹھ نہیں پاتا۔'], keywords: ['baith', 'bath', 'beth', 'bait', 'sitting', 'sit', 'kamzori', 'kamzor', 'weakness', 'بیٹھ', 'کمزور'], questions: [
    ['What should be checked to understand why sitting or moving is difficult for my child?', 'Yeh samajhnay ke liye kya check hona chahiye ke mere bachay ko baithnay ya harkat karne mein mushkil kyun hai?', 'یہ سمجھنے کے لیے کیا دیکھا جانا چاہیے کہ میرے بچے کو بیٹھنے یا حرکت کرنے میں مشکل کیوں ہے؟'],
    ['How should we hold, seat or carry our child safely at home until then?', 'Tab tak ghar par hum bachay ko mehfooz tareeqay se kaise pakrein, bithayein ya uthayein?', 'تب تک گھر پر ہم بچے کو محفوظ طریقے سے کیسے پکڑیں، بٹھائیں یا اٹھائیں؟'],
    ...followUpQuestions]},
  {id: 'speech', exampleId: 'speech_or_feeding_delay_example', title: ['Speech, Swallowing & Feeding', 'Bolna, nigalna aur khana', 'بولنا، نگلنا اور کھانا'], description: ['Communication and mealtimes', 'Baat cheet aur khanay ka waqt', 'بات چیت اور کھانے کا وقت'], sample: ['My child finds it difficult to speak and to eat food.', 'Mere bachay ko bolnay aur khana khanay mein mushkil hoti hai.', 'میرے بچے کو بولنے اور کھانا کھانے میں مشکل ہوتی ہے۔'], keywords: ['bol', 'bhol', 'speech', 'talk', 'nigal', 'feed', 'feeding', 'khana', 'choking', 'بول', 'نگل', 'کھانا'], questions: [
    ['What should be checked to understand why speaking, swallowing or eating is difficult for my child?', 'Yeh samajhnay ke liye kya check hona chahiye ke mere bachay ko bolnay, nigalnay ya khanay mein mushkil kyun hai?', 'یہ سمجھنے کے لیے کیا دیکھا جانا چاہیے کہ میرے بچے کو بولنے، نگلنے یا کھانے میں مشکل کیوں ہے؟'],
    ['How can we feed our child safely at home, and what should we avoid until then?', 'Tab tak ghar par hum bachay ko mehfooz tareeqay se kaise khilayein, aur kis cheez se bachein?', 'تب تک گھر پر ہم بچے کو محفوظ طریقے سے کیسے کھلائیں، اور کس چیز سے بچیں؟'],
    ...followUpQuestions]},
  {id: 'vision', exampleId: 'vision_or_eye_tracking_example', title: ['Vision & Eye Tracking', 'Nazar aur aankhon ki harkat', 'نظر اور آنکھوں کی حرکت'], description: ['Seeing and following objects', 'Dekhna aur harkat karti cheezon par nazar rakhna', 'دیکھنا اور حرکت کرتی چیزوں پر نظر رکھنا'], sample: ['My child has difficulty following moving objects with their eyes.', 'Mere bachay ko hilti hui cheezon par nazar rakhne mein mushkil hoti hai.', 'میرے بچے کو ہلتی ہوئی چیزوں پر نظر رکھنے میں مشکل ہوتی ہے۔'], keywords: ['nazar', 'nazr', 'dekh', 'dakh', 'eye', 'eyes', 'vision', 'seeing', 'sight', 'cannot see', 'not see', 'see well', 'see properly', 'see clearly', 'blind', 'نظر', 'دیکھ'], questions: [
    ['What should be checked to understand how well my child sees and follows things with the eyes?', 'Yeh samajhnay ke liye kya check hona chahiye ke mera bacha kitna theek dekhta hai aur cheezon par nazar rakh pata hai?', 'یہ سمجھنے کے لیے کیا دیکھا جانا چاہیے کہ میرا بچہ کتنا ٹھیک دیکھتا ہے اور چیزوں پر نظر رکھ پاتا ہے؟'],
    ['Is there anything at home we should change or avoid until then, such as lighting or how close things are held?', 'Kya tab tak ghar par humein kuch badalna ya kisi cheez se bachna chahiye, jaise roshni ya cheezon ko kitna qareeb rakhna?', 'کیا تب تک گھر پر ہمیں کچھ بدلنا یا کسی چیز سے بچنا چاہیے، جیسے روشنی یا چیزوں کو کتنا قریب رکھنا؟'],
    ...followUpQuestions]},
  {id: 'hearing', exampleId: 'hearing_observation_example', title: ['Hearing', 'Sunna', 'سننا'], description: ['Responses to sounds and voices', 'Awazon aur bolnay par rad-e-amal', 'آوازوں اور بولنے پر ردعمل'], sample: ['My child sometimes does not respond when I call their name.', 'Jab main apne bachay ka naam pukarti hoon to woh kabhi kabhi koi jawab nahi deta.', 'جب میں اپنے بچے کا نام پکارتی ہوں تو وہ کبھی کبھی کوئی جواب نہیں دیتا۔'], keywords: ['hearing', 'hear', 'sound', 'sunna', 'sunta', 'sunti', 'awaz', 'سن', 'آواز'], questions: [
    ['What should be checked to understand how well my child hears voices and sounds?', 'Yeh samajhnay ke liye kya check hona chahiye ke mera bacha awazein aur baatein kitni theek sunta hai?', 'یہ سمجھنے کے لیے کیا دیکھا جانا چاہیے کہ میرا بچہ آوازیں اور باتیں کتنی ٹھیک سنتا ہے؟'],
    ['How should we talk to and call our child at home until then?', 'Tab tak ghar par hum bachay se kaise baat karein aur usay kaise bulayein?', 'تب تک گھر پر ہم بچے سے کیسے بات کریں اور اسے کیسے بلائیں؟'],
    ...followUpQuestions]},
  {id: 'cognitive', exampleId: 'remembering_observation_example', title: ['Remembering & Learning', 'Yaad rakhna aur seekhna', 'یاد رکھنا اور سیکھنا'], description: ['Remembering routines and instructions', 'Roz ke kaam aur hidayaat yaad rakhna', 'روزمرہ کام اور ہدایات یاد رکھنا'], sample: ['My child finds it difficult to remember familiar daily routines.', 'Mere bachay ko roz ke jaanay pehchanay mamoolat yaad rakhnay mein mushkil hoti hai.', 'میرے بچے کو روزمرہ کے جانے پہچانے معمولات یاد رکھنے میں مشکل ہوتی ہے۔'], keywords: ['remember', 'memory', 'learning', 'learn', 'yaad', 'yad', 'seekh', 'یاد', 'سیکھ'], questions: [
    ['What should be checked to understand why remembering or learning is difficult for my child?', 'Yeh samajhnay ke liye kya check hona chahiye ke mere bachay ko yaad rakhnay ya seekhnay mein mushkil kyun hai?', 'یہ سمجھنے کے لیے کیا دیکھا جانا چاہیے کہ میرے بچے کو یاد رکھنے یا سیکھنے میں مشکل کیوں ہے؟'],
    ['How can we help our child with daily routines at home and at school until then?', 'Tab tak ghar aur school mein roz ke kaamon mein hum bachay ki madad kaise karein?', 'تب تک گھر اور اسکول میں روزمرہ کاموں میں ہم بچے کی مدد کیسے کریں؟'],
    ...followUpQuestions]},
  {id: 'selfcare', exampleId: 'self_care_observation_example', title: ['Daily Self-Care', 'Apni dekh bhaal', 'اپنی دیکھ بھال'], description: ['Dressing, washing and daily activities', 'Kapray pehnna, dhona aur roz ke kaam', 'کپڑے پہننا، دھونا اور روزمرہ کام'], sample: ['My child needs more help with dressing than before.', 'Mere bachay ko kapray pehnne mein pehle se zyada madad chahiye.', 'میرے بچے کو کپڑے پہننے میں پہلے سے زیادہ مدد چاہیے۔'], keywords: ['selfcare', 'self care', 'dressing', 'dress', 'washing', 'wash', 'kapray', 'kapre', 'nahana', 'کپڑ', 'نہان'], questions: [
    ['What should be checked to understand why dressing, washing or other daily tasks are difficult for my child?', 'Yeh samajhnay ke liye kya check hona chahiye ke mere bachay ko kapray pehnnay, nahanay ya roz ke doosray kaamon mein mushkil kyun hai?', 'یہ سمجھنے کے لیے کیا دیکھا جانا چاہیے کہ میرے بچے کو کپڑے پہننے، نہانے یا روزمرہ کے دوسرے کاموں میں مشکل کیوں ہے؟'],
    ['How much should we help with these tasks, and what should we let our child try alone?', 'In kaamon mein hum kitni madad karein, aur bachay ko kya khud karne dein?', 'ان کاموں میں ہم کتنی مدد کریں، اور بچے کو کیا خود کرنے دیں؟'],
    ...followUpQuestions]},
];
export const shortNotice: Localized = ['Caregiver’s own notes, organised with Blind Spot. Not a diagnosis or clinical assessment.', 'Yeh caregiver ke apne notes hain, jo Blind Spot se tarteeb diye gaye hain. Yeh tashkhees ya clinical assessment nahi hai.', 'نگہداشت کرنے والے کے اپنے نوٹس، بلائنڈ اسپاٹ سے ترتیب دیے گئے۔ تشخیص یا طبی معائنہ نہیں۔'];
export const shortUrgent: Localized = ['Urgent words were noticed in this note — seek emergency care without delay.', 'Is note mein fori tawajjoh ke alfaaz hain — baghair dair emergency care lein.', 'اس نوٹ میں فوری توجہ کے الفاظ ہیں — بلا تاخیر ہنگامی طبی مدد لیں۔'];
export const generalTitle: Localized = ['General observation', 'Aam observation', 'عام مشاہدہ'];
export const generalQuestions: Localized[] = [['From what I have described, what should be checked first?', 'Jo main ne bataya hai, us mein sab se pehle kya check hona chahiye?', 'جو میں نے بتایا ہے، اس میں سب سے پہلے کیا دیکھا جانا چاہیے؟'], ['Is there anything we should do or avoid at home until then?', 'Kya tab tak ghar par humein kuch karna ya kisi cheez se bachna chahiye?', 'کیا تب تک گھر پر ہمیں کچھ کرنا یا کسی چیز سے بچنا چاہیے؟'], ...followUpQuestions];
export const sourceNote: Localized = ['Topic and discussion questions are illustrative, locally authored prototype content, not clinical guidance. Public background: Pakistan National Nutrition Survey 2018, via UNICEF Pakistan. The survey does not validate this matching tool.', 'Topic aur sawalat maqami tor par likhi hui prototype misaalein hain, yeh clinical rehnumai nahi hain. Awami pas-e-manzar: Pakistan National Nutrition Survey 2018, UNICEF Pakistan ke zariye. Survey is matching tool ki tasdeeq nahi karta.', 'موضوع اور سوالات مقامی طور پر لکھی گئی نمونے کی مثالیں ہیں، طبی رہنمائی نہیں۔ عوامی پس منظر: پاکستان قومی غذائی سروے ۲۰۱۸، یونیسف پاکستان کے ذریعے۔ سروے اس مماثلت کے آلے کی توثیق نہیں کرتا۔'];
export function normalizeText(text: string): string {
  return text.toLowerCase().normalize('NFKC').replace(/aa+/g, 'a').replace(/ee+/g, 'i').replace(/oo+/g, 'u').replace(/ey\b/g, 'e').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}
function startsWithKeyword(text: string, keyword: string): boolean {
  const words = normalizeText(text).split(' ');
  const key = normalizeText(keyword);
  return key.includes(' ') ? ` ${normalizeText(text)}`.includes(` ${key}`) : words.some(word => word.startsWith(key));
}
export function matchTopic(text: string, category: Category) {
  if (category !== 'auto') return topics.find(topic => topic.id === category);
  if (!text.trim()) return undefined;
  const plain = withoutAmbiguous(text);
  return topics.map(topic => ({topic, score: topic.keywords.filter(keyword => startsWithKeyword(plain, keyword)).length})).sort((a,b) => b.score-a.score).find(item => item.score > 0)?.topic;
}
// Danger signs as word beginnings; an entry with a space must match consecutive words. A fixed list can miss things, so the page says so.
export const urgentKeywords = [
  'saans', 'sans', 'breathing', 'breath', 'choking', 'dam ghut', 'سانس',
  'seizure', 'convulsion', 'fits', 'daura', 'dora', 'mirgi', 'دورہ', 'دورے', 'مرگی',
  'unconscious', 'unresponsive', 'not responding', 'not waking', 'behosh', 'faint', 'collapse', 'hosh nahi', 'jaag nahi', 'بے ہوش', 'بیہوش',
  'bleeding', 'blood', 'khoon', 'deep cut', 'gehra zakham', 'خون',
  'blue', 'neela', 'neeli', 'نیلا', 'نیلی',
  'broken', 'fracture', 'toot g', 'tut g', 'tute g', 'toota', 'tooti', 'haddi toot', 'ٹوٹ', 'فریکچر',
  'heartbeat', 'heart', 'pulse', 'dharkan', 'dhadkan', 'nabz', 'chest pain', 'seenay mein dard', 'seene mein dard', 'دھڑکن', 'نبض',
  'head injury', 'sar par chot', 'sir par chot', 'accident', 'hadsa', 'حادثہ',
  'burn', 'jal g', 'jhulas', 'جل گ', 'poison', 'zeher', 'zehar', 'zahar', 'زہر', 'swallowed', 'nigal l', 'drown', 'doob g', 'doob rah', 'ڈوب',
];
const urgentParts = urgentKeywords.map(word => normalizeText(word).split(' '));
// A body sign together with a change word ("dharkan … slow", "bukhar … bohat tez"). `alone` signs already stop the flow by themselves; the others only with a change word.
const urgentPairs: {signs: string[]; changes: string[]; alone: boolean}[] = [
  {alone: true, signs: ['heartbeat', 'heart', 'pulse', 'dharkan', 'dhadkan', 'nabz', 'saans', 'sans', 'breath', 'دھڑکن', 'نبض', 'سانس'], changes: ['slow', 'fast', 'faster', 'slower', 'rapid', 'irregular', 'weak', 'stopped', 'tez', 'ahista', 'aahista', 'dheem', 'kam', 'ruk', 'band', 'zyada', 'kamzor', 'تیز', 'آہستہ', 'سست', 'کم', 'رک', 'بند']},
  {alone: false, signs: ['fever', 'bukhar', 'temperature', 'بخار'], changes: ['very high', 'bohat tez', 'bohot tez', 'bahut tez', 'bhot tez', 'bohat zyada', 'bahut zyada', 'bhot zyada', '104', '105', '106', '107', 'بہت تیز', 'بہت زیادہ']},
  {alone: false, signs: ['hil', 'harkat', 'moving', 'movement', 'responding', 'jawab', 'ہل', 'حرکت'], changes: ['bilkul nahi', 'not at all', 'stopped', 'band', 'بالکل نہیں']},
];
function matchAt(keys: string[], i: number, entry: string): number {
  const parts = normalizeText(entry).split(' ');
  return parts.every((part, j) => keys[i + j]?.startsWith(part) ?? false) ? parts.length : 0;
}
// The caregiver's own words that set off the urgent stop, exactly as typed, so the warning can show what it reacted to.
export function findUrgentWords(text: string): string[] {
  const words = text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const keys = words.map(word => normalizeText(word));
  const found: string[] = [];
  keys.forEach((_, i) => {
    const parts = urgentParts.filter(p => p.every((part, j) => keys[i + j]?.startsWith(part) ?? false)).sort((x, y) => y.length - x.length)[0];
    if (parts) found.push(words.slice(i, i + parts.length).join(' '));
  });
  const typed = (entries: string[]) => keys.flatMap((_, i) => { const n = Math.max(0, ...entries.map(entry => matchAt(keys, i, entry))); return n ? [words.slice(i, i + n).join(' ')] : []; });
  for (const pair of urgentPairs) {
    const signs = typed(pair.signs); const changes = typed(pair.changes);
    if (signs.length && changes.length) found.push(...(pair.alone ? [] : signs), ...changes);
  }
  return [...new Set(found)];
}
export function hasUrgentWords(text: string): boolean { return findUrgentWords(text).length > 0; }
export const urgentStopTitle: Localized = ['Stop. This may be an emergency.', 'Rukiye. Yeh emergency ho sakti hai.', 'رکیے۔ یہ ہنگامی صورتحال ہو سکتی ہے۔'];
export const urgentStopPaused: Localized = ['The prep card is paused. Getting help comes first.', 'Tayyari card roka gaya hai. Pehle madad hasil karein.', 'تیاری کارڈ روک دیا گیا ہے۔ پہلے مدد حاصل کریں۔'];
export function canCreatePrep(note: string): boolean { return note.trim().length > 0; }

// ---------- Rare-disease background (each figure links to the page it was read from) ----------
// A web page rather than the resolution PDF: PDFs do not open from the editor preview.
export const whoRareUrl = 'https://www.who.int/news/item/24-05-2025-seventy-eighth-world-health-assembly---daily-update--24-may-2025';
export const eurordisRareUrl = 'https://www.eurordis.org/publications/article-estimating-cumulative-point-prevalence-of-rare-diseases-analysis-of-the-orphanet-database/';
export const dawnRegistryUrl = 'https://www.dawn.com/news/2022927';

// ---------- Follow-up answers: every question can be answered, marked unknown, or skipped ----------
export type Answer = {kind: 'text'; text: string} | {kind: 'choice'; index: number} | {kind: 'unknown'} | {kind: 'skip'};
export type Answers = Record<string, Answer>;
export type FollowUp = {id: string; label: Localized; question: Localized; hint?: Localized; placeholder?: Localized; options?: Localized[]; phrase?: string; english?: string};
export const ANSWER_MAX = 200;
export const unknownAnswer: Localized = ['Caregiver does not know', 'Caregiver ko maloom nahi', 'نگہداشت کرنے والے کو معلوم نہیں'];
export const notAnswered: Localized = ['Not answered', 'Jawab nahi diya', 'جواب نہیں دیا'];
export const reportedHeading: Localized = ['Reported by the caregiver', 'Caregiver ne bataya', 'نگہداشت کرنے والے نے بتایا'];
export const unknownsHeading: Localized = ['Unknown or not answered', 'Maloom nahi ya jawab nahi diya', 'معلوم نہیں یا جواب نہیں دیا'];

// Asked one at a time before the card is made. Nothing is filled in for the caregiver.
export const intakeQuestions: FollowUp[] = [
  {id: 'allergies', label: ['Allergies', 'Allergies', 'الرجی'], question: ['Does your child have any allergy that you know of — to a food, a medicine or anything else?', 'Kya aapke bachay ko kisi cheez se allergy hai jo aap ko maloom ho — khanay, dawa ya kisi aur cheez se?', 'کیا آپ کے بچے کو کسی چیز سے الرجی ہے جو آپ کو معلوم ہو — کھانے، دوا یا کسی اور چیز سے؟'], placeholder: ['For example: none that we know of', 'Misal: hamaray ilm mein koi nahi', 'مثال: ہمارے علم میں کوئی نہیں']},
  {id: 'medicines', label: ['Current medicines', 'Maujooda dawaiyan', 'موجودہ دوائیں'], question: ['Is your child taking any medicine, drops, supplements or home remedies right now?', 'Kya aapka bacha is waqt koi dawa, drops, supplements ya gharelu totkay le raha hai?', 'کیا آپ کا بچہ اس وقت کوئی دوا، قطرے، سپلیمنٹ یا گھریلو ٹوٹکے لے رہا ہے؟'], hint: ['Write the name as it appears on the packet, if you have it.', 'Agar packet paas ho to naam waisa hi likhein jaisa us par likha hai.', 'اگر پیکٹ پاس ہو تو نام ویسا ہی لکھیں جیسا اس پر لکھا ہے۔'], placeholder: ['For example: no medicines', 'Misal: koi dawa nahi', 'مثال: کوئی دوا نہیں']},
  {id: 'checkups', label: ['Earlier check-ups or tests', 'Pehle ke check-up ya tests', 'پہلے کے معائنے یا ٹیسٹ'], question: ['Has your child had any check-up, test or doctor visit for this before?', 'Kya is baat ke liye aapke bachay ka pehle koi check-up, test ya doctor visit hua hai?', 'کیا اس بات کے لیے آپ کے بچے کا پہلے کوئی معائنہ، ٹیسٹ یا ڈاکٹر سے ملاقات ہوئی ہے؟'], hint: ['Do not write names or report numbers. Bring the papers with you instead.', 'Naam ya report number na likhein. Kaghzaat apne saath le jayein.', 'نام یا رپورٹ نمبر نہ لکھیں۔ کاغذات اپنے ساتھ لے جائیں۔'], placeholder: ['For example: one visit to a general doctor last month', 'Misal: pichhlay mahine aik baar general doctor ko dikhaya', 'مثال: پچھلے مہینے ایک بار جنرل ڈاکٹر کو دکھایا']},
  {id: 'weight', label: ['Weight', 'Wazan', 'وزن'], question: ['What is your child’s weight, if you know it?', 'Agar aap ko maloom ho to aapke bachay ka wazan kitna hai?', 'اگر آپ کو معلوم ہو تو آپ کے بچے کا وزن کتنا ہے؟'], hint: ['A recent weight from a clinic or vaccination card is fine. Do not guess.', 'Clinic ya vaccination card par likha haaliya wazan theek hai. Andaza na lagayein.', 'کلینک یا ویکسین کارڈ پر لکھا حالیہ وزن ٹھیک ہے۔ اندازہ نہ لگائیں۔'], placeholder: ['For example: 11 kg', 'Misal: 11 kg', 'مثال: ۱۱ کلو']},
  {id: 'sleep', label: ['Sleep', 'Neend', 'نیند'], question: ['How is your child’s sleep these days?', 'Aaj kal aapke bachay ki neend kaisi hai?', 'آج کل آپ کے بچے کی نیند کیسی ہے؟'], options: [['Sleeps as usual', 'Mamool ke mutabiq sota hai', 'معمول کے مطابق سوتا ہے'], ['Sleeps less than usual', 'Mamool se kam sota hai', 'معمول سے کم سوتا ہے'], ['Sleeps more than usual', 'Mamool se zyada sota hai', 'معمول سے زیادہ سوتا ہے'], ['Wakes up often at night', 'Raat ko baar baar jaagta hai', 'رات کو بار بار جاگتا ہے']]},
];

// ---------- Local phrases with more than one meaning: kept as written, asked about, never guessed ----------
const ambiguousPhrases: {id: string; english: string; sequences: string[][]; options: Localized[]}[] = [
  {id: 'karaka', english: 'Literally “a crack came out”. Families use it for a cracking sound, an injury, or a change in how a body part looks or moves.', sequences: [['karak', 'nikal', 'g'], ['karak', 'nikal'], ['karak'], ['کڑاک', 'نکل', 'گ'], ['کڑاک', 'نکل'], ['کڑاک']], options: [['I heard a cracking or popping sound', 'Mujhe karak ya chatakh ki awaz aayi', 'مجھے کڑک یا چٹخ کی آواز آئی'], ['My child was hurt or had a fall', 'Mere bachay ko chot lagi ya woh gira', 'میرے بچے کو چوٹ لگی یا وہ گرا'], ['A part of the body looks or moves differently than before', 'Jism ka koi hissa pehle se mukhtalif dikhta ya hilta hai', 'جسم کا کوئی حصہ پہلے سے مختلف دکھتا یا ہلتا ہے'], ['Something else', 'Kuch aur', 'کچھ اور']]},
  {id: 'nazar_lag', english: 'Literally “the eye struck”. Families usually use it for the evil eye, and sometimes for a difficulty with eyesight.', sequences: [['nazar', 'lag', 'g'], ['nazr', 'lag', 'g'], ['nazar', 'lag'], ['nazr', 'lag'], ['نظر', 'لگ', 'گ'], ['نظر', 'لگ']], options: [['I mean the evil eye (buri nazar)', 'Mera matlab buri nazar hai', 'میرا مطلب بری نظر ہے'], ['I mean a difficulty with eyesight', 'Mera matlab dekhne mein mushkil hai', 'میرا مطلب دیکھنے میں مشکل ہے'], ['Something else', 'Kuch aur', 'کچھ اور']]},
  {id: 'jhatka', english: 'Literally “a jolt”. Families use it for a sudden jerk of the body, being startled, or a fall or bump.', sequences: [['jhatk'], ['jhatak'], ['جھٹک']], options: [['A sudden jerk or shaking of the body', 'Jism ka achanak jhatka ya kaanpna', 'جسم کا اچانک جھٹکا یا کانپنا'], ['My child startles or gets frightened easily', 'Mera bacha jaldi chaunk ya dar jata hai', 'میرا بچہ جلدی چونک یا ڈر جاتا ہے'], ['A fall, bump or push', 'Girna, takkar ya dhakka', 'گرنا، ٹکر یا دھکا'], ['Something else', 'Kuch aur', 'کچھ اور']]},
  {id: 'akar', english: 'Literally “went stiff”. Families use it for a body part that goes stiff or tight, a cramp, or a child being stubborn.', sequences: [['akar', 'g'], ['akar', 'ja'], ['akr'], ['اکڑ', 'گ'], ['اکڑ', 'جا'], ['اکڑ']], options: [['A part of the body goes stiff or tight', 'Jism ka koi hissa sakht ya tight ho jata hai', 'جسم کا کوئی حصہ سخت یا تنگ ہو جاتا ہے'], ['A cramp that comes and goes', 'Khichao jo aata jata rehta hai', 'کھچاؤ جو آتا جاتا رہتا ہے'], ['My child is being stubborn or refusing', 'Mera bacha zid kar raha hai ya inkar karta hai', 'میرا بچہ ضد کر رہا ہے یا انکار کرتا ہے'], ['Something else', 'Kuch aur', 'کچھ اور']]},
  {id: 'peeche', english: 'Literally “stayed behind”. Families use it for doing things later than other children, falling behind at school, or being smaller than other children.', sequences: [['pich', 'reh', 'g'], ['pech', 'reh', 'g'], ['pich', 'reh'], ['pech', 'reh'], ['پیچھے', 'رہ', 'گ'], ['پیچھے', 'رہ']], options: [['Does things like sitting, walking or talking later than other children', 'Baithna, chalna ya bolna doosray bachon se dair mein karta hai', 'بیٹھنا، چلنا یا بولنا دوسرے بچوں سے دیر میں کرتا ہے'], ['Is behind in school or learning', 'School ya parhai mein peechay hai', 'اسکول یا پڑھائی میں پیچھے ہے'], ['Is smaller in height or weight than other children', 'Qad ya wazan mein doosray bachon se chhota hai', 'قد یا وزن میں دوسرے بچوں سے چھوٹا ہے'], ['Something else', 'Kuch aur', 'کچھ اور']]},
  {id: 'dheela', english: 'Literally “loose”. Families use it for a body or limb that seems floppy, a child who seems slow or low on energy, or a loose grip.', sequences: [['dhil'], ['ڈھیل']], options: [['The body, an arm or a leg seems loose or floppy', 'Jism, bazu ya taang dheeli si lagti hai', 'جسم، بازو یا ٹانگ ڈھیلی سی لگتی ہے'], ['My child seems slow or low on energy', 'Mera bacha sust ya thaka hua lagta hai', 'میرا بچہ سست یا تھکا ہوا لگتا ہے'], ['My child does not hold things firmly', 'Mera bacha cheezein mazbooti se nahi pakarta', 'میرا بچہ چیزیں مضبوطی سے نہیں پکڑتا'], ['Something else', 'Kuch aur', 'کچھ اور']]},
  {id: 'tiktiki', english: 'Literally “a fixed stare”. Families use it for staring at one thing for a long time, not looking at faces, or looking at things very closely.', sequences: [['tiktik'], ['ٹکٹکی']], options: [['Stares at one thing for a long time', 'Aik hi cheez ko dair tak dekhta rehta hai', 'ایک ہی چیز کو دیر تک دیکھتا رہتا ہے'], ['Does not look at faces when someone speaks', 'Jab koi baat kare to chehre ki taraf nahi dekhta', 'جب کوئی بات کرے تو چہرے کی طرف نہیں دیکھتا'], ['Looks at things from very close', 'Cheezon ko bohat qareeb se dekhta hai', 'چیزوں کو بہت قریب سے دیکھتا ہے'], ['Something else', 'Kuch aur', 'کچھ اور']]},
];
export const translatorBadge: Localized = ['Local phrase translator', 'Maqami jumlay ka tarjuma', 'مقامی جملے کا ترجمہ'];
export const translatorNote = 'Meaning not established by Blind Spot.';
export const ambiguousLabel: Localized = ['Phrase kept as written', 'Jumla jaisa likha gaya waisa hi rakha', 'جملہ جیسا لکھا گیا ویسا ہی رکھا'];
export const meaningLabel: Localized = ['Caregiver’s meaning', 'Caregiver ka matlab', 'نگہداشت کرنے والے کا مطلب'];
export const notClarified: Localized = ['Not clarified — please ask the caregiver', 'Wazahat nahi hui — caregiver se poochhein', 'وضاحت نہیں ہوئی — نگہداشت کرنے والے سے پوچھیں'];
export const noTestingNote: Localized = ['You do not need to touch, test or move your child to answer. Only tell us what you meant.', 'Jawab dene ke liye bachay ko chhoonay, azmanay ya hilanay ki zaroorat nahi. Sirf batayein ke aap ka matlab kya tha.', 'جواب دینے کے لیے بچے کو چھونے، آزمانے یا ہلانے کی ضرورت نہیں۔ صرف بتائیں کہ آپ کا مطلب کیا تھا۔'];

// Finds each ambiguous phrase and returns it exactly as the caregiver typed it.
export function findAmbiguous(note: string): FollowUp[] {
  const words = note.split(/\s+/).filter(Boolean);
  const keys = words.map(word => normalizeText(word));
  const found: FollowUp[] = [];
  for (const entry of ambiguousPhrases) {
    let phrase: string | undefined;
    for (const sequence of entry.sequences) {
      const at = keys.findIndex((_, i) => sequence.every((prefix, j) => keys[i + j]?.startsWith(normalizeText(prefix)) ?? false));
      if (at >= 0) { phrase = words.slice(at, at + sequence.length).join(' ').replace(/[.,!?؟،۔]+$/u, ''); break; }
    }
    if (!phrase) continue;
    found.push({id: `phrase:${entry.id}`, phrase, english: entry.english, label: ambiguousLabel, options: entry.options, question: [`You wrote “${phrase}”. People use these words in more than one way. What did you mean?`, `Aap ne likha “${phrase}”. Log yeh alfaaz aik se zyada matlab mein istemal kartay hain. Aap ka matlab kya tha?`, `آپ نے لکھا ”${phrase}“۔ لوگ یہ الفاظ ایک سے زیادہ معنی میں استعمال کرتے ہیں۔ آپ کا مطلب کیا تھا؟`], hint: noTestingNote});
  }
  return found;
}
// Ambiguous phrases are left out of keyword matching so a topic is never guessed from them.
function withoutAmbiguous(note: string): string {
  return findAmbiguous(note).reduce((text, item) => item.phrase ? text.replace(item.phrase, ' ') : text, note);
}
export function answerText(item: FollowUp, answer: Answer | undefined, language: Language): string | null {
  if (!answer || answer.kind === 'skip') return null;
  if (answer.kind === 'unknown') return localize(unknownAnswer, language);
  if (answer.kind === 'text') return answer.text.trim() || null;
  const option = item.options?.[answer.index];
  return option ? localize(option, language) : null;
}

// ---------- Out of scope: common short-term illness is named as such, never matched to a topic ----------
export const commonIllnessKeywords = ['fever', 'bukhar', 'cough', 'khansi', 'zukam', 'nazla', 'بخار', 'کھانسی', 'زکام', 'نزلہ'];
export const outOfScopeTitle: Localized = ['Outside what Blind Spot covers', 'Blind Spot ke dairay se bahar', 'بلائنڈ اسپاٹ کے دائرے سے باہر'];
export const outOfScopeNotice: Localized = ['This note mentions a common short-term illness, such as fever or cough. Blind Spot is built for longer-lasting developmental or physical difficulties, so it has not matched your note to any topic. Your words are still kept exactly as written for your doctor.', 'Is note mein aam aur thoray arsay ki bimari ka zikr hai, jaise bukhar ya khansi. Blind Spot der tak rehne wali nashonuma ya jismani mushkilaat ke liye bana hai, is liye is ne aapke note ko kisi topic se match nahi kiya. Aapke alfaaz doctor ke liye bilkul waisay hi rakhe gaye hain.', 'اس نوٹ میں عام اور تھوڑے عرصے کی بیماری کا ذکر ہے، جیسے بخار یا کھانسی۔ بلائنڈ اسپاٹ دیر تک رہنے والی نشوونما یا جسمانی مشکلات کے لیے بنا ہے، اس لیے اس نے آپ کے نوٹ کو کسی موضوع سے نہیں ملایا۔ آپ کے الفاظ ڈاکٹر کے لیے بالکل ویسے ہی رکھے گئے ہیں۔'];
export const outOfScopeNext: Localized = ['For a short illness like this, a general doctor or your nearest clinic is the usual place to ask. Blind Spot cannot judge how serious it is.', 'Aisi thoray arsay ki bimari ke liye aam doctor ya qareebi clinic se poochhna mamool hai. Blind Spot yeh nahi bata sakta ke yeh kitni sanjeeda hai.', 'ایسی تھوڑے عرصے کی بیماری کے لیے عام ڈاکٹر یا قریبی کلینک سے پوچھنا معمول ہے۔ بلائنڈ اسپاٹ یہ نہیں بتا سکتا کہ یہ کتنی سنجیدہ ہے۔'];
export function isOutOfScope(note: string, category: Category): boolean {
  // A chosen area does not turn a short common illness into a match: only words in the note itself can do that.
  if (matchTopic(note, 'auto')) return false;
  return commonIllnessKeywords.some(keyword => startsWithKeyword(note, keyword));
}

// ---------- Condition names and spelling: recognised as names only, never explained, confirmed or matched to a topic ----------
// Each entry is the one distinctive word of an uncommon condition's name. Blind Spot only notes that the caregiver wrote it.
export const conditionWords = ['thalassemia', 'thalassaemia', 'hemophilia', 'haemophilia', 'dystrophy', 'duchenne', 'atrophy', 'fibrosis', 'phenylketonuria', 'gaucher', 'pompe', 'mucopolysaccharidosis', 'albinism', 'marfan', 'neurofibromatosis', 'huntington', 'fabry', 'hydrocephalus', 'microcephaly', 'bifida', 'osteogenesis', 'epidermolysis', 'xeroderma', 'sickle', 'epilepsy', 'autism', 'palsy', 'syndrome', 'تھیلیسیمیا', 'ہیموفیلیا', 'مرگی'];
export const conditionLabel: Localized = ['Condition name the caregiver wrote', 'Bimari ka naam jo caregiver ne likha', 'بیماری کا نام جو نگہداشت کرنے والے نے لکھا'];
export const conditionNote: Localized = ['Written by the caregiver. Blind Spot has not confirmed, identified or explained it.', 'Caregiver ne likha hai. Blind Spot ne is ki tasdeeq, pehchan ya wazahat nahi ki.', 'نگہداشت کرنے والے نے لکھا ہے۔ بلائنڈ اسپاٹ نے اس کی تصدیق، شناخت یا وضاحت نہیں کی۔'];
function noteWords(note: string): string[] { return note.split(/[^\p{L}\p{N}]+/u).filter(Boolean); }
export function findConditionNames(note: string): string[] {
  return [...new Set(noteWords(note).filter(word => conditionWords.some(name => word.toLowerCase().startsWith(name))))];
}
// English words worth a spelling check: condition names and the longer danger words. Roman Urdu spelling varies too much to correct.
const spellTargets = [...conditionWords.filter(word => /^[a-z]+$/.test(word)), 'fracture', 'seizure', 'convulsion', 'unconscious', 'bleeding', 'breathing', 'heartbeat', 'choking', 'poison', 'unresponsive'];
function editDistance(a: string, b: string): number {
  const rows: number[][] = Array.from({length: a.length + 1}, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) (rows[0] as number[])[j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
    let best = Math.min((rows[i - 1]?.[j] ?? 0) + 1, (rows[i]?.[j - 1] ?? 0) + 1, (rows[i - 1]?.[j - 1] ?? 0) + cost);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) best = Math.min(best, (rows[i - 2]?.[j - 2] ?? 0) + 1);
    (rows[i] as number[])[j] = best;
  }
  return rows[a.length]?.[b.length] ?? 0;
}
// A word that is close to, but not, a known name. Only ever offered to the caregiver; the note changes only if they accept.
export function findSpellingSuggestions(note: string): {typed: string; suggestion: string}[] {
  const out: {typed: string; suggestion: string}[] = [];
  for (const typed of new Set(noteWords(note))) {
    const word = typed.toLowerCase();
    if (!/^[a-z]{5,}$/.test(word) || spellTargets.some(target => word.startsWith(target))) continue;
    const close = spellTargets.map(target => ({target, d: editDistance(word, target)})).filter(({target, d}) => target[0] === word[0] && Math.abs(target.length - word.length) <= 1 && d <= (target.length >= 8 ? 2 : 1)).sort((x, y) => x.d - y.d)[0];
    if (close) out.push({typed, suggestion: close.target});
  }
  return out;
}
export function applyCorrection(note: string, typed: string, suggestion: string): string {
  return note.split(/([^\p{L}\p{N}]+)/u).map(part => part === typed ? suggestion : part).join('');
}
