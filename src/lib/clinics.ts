import type { Localized } from './blind-spot';

// Contact and service details were copied from official websites on this date.
// Map place IDs were matched to those addresses through Google Maps on the same date.
// Nobody from Blind Spot has phoned or visited these places.
export const clinicsCheckedOn: Localized = ['13 December 2026', '13 December 2026', '۱۳ دسمبر ۲۰۲۶'];
export const clinicsCity: Localized = ['Karachi', 'Karachi', 'کراچی'];

export type ClinicNeed = 'child' | 'eyes' | 'hearing' | 'movement' | 'development';
export const clinicNeeds: { id: ClinicNeed; label: Localized }[] = [
  { id: 'child', label: ['General child health', 'Bachon ki aam sehat', 'بچوں کی عام صحت'] },
  { id: 'eyes', label: ['Eyes and seeing', 'Aankhein aur nazar', 'آنکھیں اور نظر'] },
  { id: 'hearing', label: ['Hearing and speech', 'Sunna aur bolna', 'سننا اور بولنا'] },
  { id: 'movement', label: ['Movement and therapy', 'Harkat aur therapy', 'حرکت اور تھراپی'] },
  { id: 'development', label: ['Development and learning', 'Nashonuma aur seekhna', 'نشوونما اور سیکھنا'] },
];

export type Clinic = {
  id: string;
  name: Localized;
  kind: Localized;
  services: Localized;
  needs: ClinicNeed[];
  address: string;
  hours?: Localized;
  phones: { label: Localized; display: string; href: string }[];
  email?: string;
  fax?: string;
  sourceUrl: string;
  locationSourceUrl?: string;
  locationNote?: Localized;
  mapQuery: string;
  mapPlaceId: string;
  coordinates: { latitude: number; longitude: number };
};

const mainLine: Localized = ['Main line', 'Main number', 'مرکزی نمبر'];

export const clinics: Clinic[] = [
  {
    id: 'nich',
    name: ['National Institute of Child Health (NICH)', 'National Institute of Child Health (NICH)', 'قومی ادارہ برائے صحتِ اطفال (این آئی سی ایچ)'],
    kind: ['Government children’s hospital', 'Sarkari bachon ka hospital', 'سرکاری بچوں کا ہسپتال'],
    services: [
      'A 553-bed children’s hospital run by the Sindh health department. A general children’s doctor here can be a first stop.',
      'Yeh 553 bistaron ka bachon ka hospital hai jo Sindh ke mehkma-e-sehat ke tehat chalta hai. Yahan bachon ke aam doctor se pehli mulaqat ki ja sakti hai.',
      'یہ ۵۵۳ بستروں کا بچوں کا ہسپتال ہے جو سندھ کے محکمۂ صحت کے تحت چلتا ہے۔ یہاں بچوں کے عام ڈاکٹر سے پہلی ملاقات کی جا سکتی ہے۔',
    ],
    needs: ['child'],
    address: 'Rafiqui H.J. Shaheed Road, Karachi-75510',
    phones: [{ label: mainLine, display: '021-99201261', href: 'tel:+922199201261' }],
    email: 'help.desk@nich.edu.pk',
    fax: '021-99205389',
    sourceUrl: 'https://nich.edu.pk/contact-us/',
    mapQuery: 'National Institute of Child Health Rafiqui H.J. Shaheed Road Karachi',
    mapPlaceId: 'ChIJd-TcSPk9sz4RbTPNJ9KVuwo',
    coordinates: { latitude: 24.8534378, longitude: 67.0417874 },
  },
  {
    id: 'indus-korangi',
    name: ['Indus Hospital, Korangi Campus', 'Indus Hospital, Korangi Campus', 'انڈس ہسپتال، کورنگی کیمپس'],
    kind: ['Charity hospital · free of cost', 'Khairati hospital · bilkul muft', 'خیراتی ہسپتال · بالکل مفت'],
    services: [
      'A large hospital that says all its care is free. It has a children’s medicine department and a paediatric emergency.',
      'Yeh aik bara hospital hai jo kehta hai ke is ka saara ilaaj muft hai. Yahan bachon ke ilaaj ka shoba aur bachon ki emergency mojood hai.',
      'یہ ایک بڑا ہسپتال ہے جو کہتا ہے کہ اس کا سارا علاج مفت ہے۔ یہاں بچوں کے علاج کا شعبہ اور بچوں کی ایمرجنسی موجود ہے۔',
    ],
    needs: ['child'],
    address: 'Plot C-76, Sector 31/5, Opposite Darussalam Society, Korangi Crossing, Karachi-75190',
    phones: [{ label: ['Main helpline', 'Main helpline', 'مرکزی ہیلپ لائن'], display: '021-111-111-880', href: 'tel:+9221111111880' }],
    email: 'crd@tih.org.pk',
    fax: '+92 21 35112718',
    sourceUrl: 'https://indushospital.org.pk/korangi-campus/',
    mapQuery: 'Indus Hospital Korangi Campus Plot C-76 Sector 31/5 Karachi',
    mapPlaceId: 'ChIJG0CucnY7sz4RhiUGVls62H0',
    coordinates: { latitude: 24.8173888, longitude: 67.1112949 },
  },
  {
    id: 'lrbt-korangi',
    name: ['LRBT Eye Hospital, Korangi', 'LRBT Eye Hospital, Korangi', 'ایل آر بی ٹی آئی ہسپتال، کورنگی'],
    kind: ['Charity eye hospital · free for those who cannot pay', 'Khairati aankhon ka hospital · jo fees na de sakein un ke liye muft', 'خیراتی آنکھوں کا ہسپتال · جو فیس نہ دے سکیں ان کے لیے مفت'],
    services: [
      'An eye hospital for the whole range of eye problems, with 24-hour emergency eye care.',
      'Yeh aankhon ka hospital hai jahan aankhon ke har qisam ke masail dekhe jatay hain, aur aankhon ki emergency 24 ghantay khuli rehti hai.',
      'یہ آنکھوں کا ہسپتال ہے جہاں آنکھوں کے ہر قسم کے مسائل دیکھے جاتے ہیں، اور آنکھوں کی ایمرجنسی ۲۴ گھنٹے کھلی رہتی ہے۔',
    ],
    needs: ['eyes'],
    address: 'Plot No. ST-2, Sector 41-B, Street No. 2, Korangi No. 2½, Karachi-74900',
    hours: ['24-hour emergency eye care · call to confirm OPD timings', 'Aankhon ki emergency 24 ghantay · OPD auqaat phone par tasdeeq karein', 'آنکھوں کی ایمرجنسی ۲۴ گھنٹے · او پی ڈی کے اوقات فون پر تصدیق کریں'],
    phones: [
      { label: ['Hospital', 'Hospital', 'ہسپتال'], display: '021-35065556', href: 'tel:+922135065556' },
      { label: ['Free helpline', 'Muft helpline', 'مفت ہیلپ لائن'], display: '0800-44441', href: 'tel:080044441' },
    ],
    email: 'korangi@lrbt.org.pk',
    sourceUrl: 'https://lrbt.org.pk/about/lrbt-locations/',
    mapQuery: 'LRBT Tertiary Teaching Eye Hospital ST-2 Sector 41-B Korangi Karachi',
    mapPlaceId: 'ChIJmViAav86sz4R_CcvuQfxJhA',
    coordinates: { latitude: 24.8225491, longitude: 67.1462869 },
  },
  {
    id: 'aku-cdrc',
    name: ['Aga Khan University Hospital — Child Development & Rehabilitation Centre', 'Aga Khan University Hospital — Child Development & Rehabilitation Centre', 'آغا خان یونیورسٹی ہسپتال — چائلڈ ڈیولپمنٹ اینڈ ری ہیبلیٹیشن سینٹر'],
    kind: ['Private hospital · fees apply', 'Private hospital · fees lagti hai', 'نجی ہسپتال · فیس لگتی ہے'],
    services: [
      'A centre for children with developmental, behaviour, movement and speech difficulties, with children’s doctors, psychologists, speech therapists and occupational therapists.',
      'Yeh un bachon ka markaz hai jinhein nashonuma, rawaiye, harkat ya bolnay mein mushkil ho. Yahan bachon ke doctor, psychologist, speech therapist aur occupational therapist hotay hain.',
      'یہ ان بچوں کا مرکز ہے جنہیں نشوونما، رویے، حرکت یا بولنے میں مشکل ہو۔ یہاں بچوں کے ڈاکٹر، ماہرِ نفسیات، اسپیچ تھراپسٹ اور آکیوپیشنل تھراپسٹ ہوتے ہیں۔',
    ],
    needs: ['development', 'hearing', 'movement'],
    address: 'Women & Child Health (WCH) building, first floor, Aga Khan University, Stadium Road, Karachi',
    hours: ['CDRC hotline: Monday–Saturday 9:00 am–6:00 pm', 'CDRC hotline: Peer se Hafta subah 9:00 se shaam 6:00', 'سی ڈی آر سی ہیلپ لائن: پیر تا ہفتہ صبح ۹:۰۰ تا شام ۶:۰۰'],
    phones: [
      { label: ['CDRC hotline', 'CDRC hotline', 'سی ڈی آر سی ہیلپ لائن'], display: '0301-8242611', href: 'tel:+923018242611' },
      { label: mainLine, display: '021-111-911-911', href: 'tel:+9221111911911' },
    ],
    email: 'cdrc@aku.edu',
    sourceUrl: 'https://www.aku.edu/mcpk/paeds/Pages/CDRC.aspx',
    mapQuery: 'Aga Khan University Hospital Women and Child Health building Stadium Road Karachi',
    mapPlaceId: 'ChIJ9eTXAOk_sz4Rh_IfA7lNxtQ',
    coordinates: { latitude: 24.8912665, longitude: 67.0764655 },
  },
  {
    id: 'dow-dipmr',
    name: ['Dow Institute of Physical Medicine & Rehabilitation', 'Dow Institute of Physical Medicine & Rehabilitation', 'ڈاؤ انسٹی ٹیوٹ آف فزیکل میڈیسن اینڈ ری ہیبلیٹیشن'],
    kind: ['Public rehabilitation institute', 'Sarkari rehabilitation idara', 'سرکاری بحالی کا ادارہ'],
    services: [
      'Community rehabilitation services including physiotherapy, occupational therapy, audiology, speech and language therapy, and special education.',
      'Yahan logon ke liye physiotherapy, occupational therapy, audiology, speech aur language therapy, aur special education ki rehabilitation sahoolatein hain.',
      'یہاں لوگوں کے لیے فزیوتھراپی، آکیوپیشنل تھراپی، آڈیالوجی، اسپیچ اینڈ لینگویج تھراپی اور خصوصی تعلیم کی بحالی کی سہولتیں ہیں۔',
    ],
    needs: ['movement', 'hearing', 'development'],
    address: 'Dow University of Health Sciences, Ojha Campus, University Road, near SUPARCO Chowk, Karachi',
    phones: [
      { label: ['DIPMR direct · extension 2818', 'DIPMR direct · extension 2818', 'ڈی آئی پی ایم آر ڈائرکٹ · ایکسٹینشن ۲۸۱۸'], display: '021-38771111', href: 'tel:+922138771111' },
      { label: ['Ojha OPD', 'Ojha OPD', 'اوجھا او پی ڈی'], display: '021-111-362-273', href: 'tel:+9221111362273' },
    ],
    email: 'dipmr@duhs.edu.pk',
    sourceUrl: 'https://www.duhs.edu.pk/dow-institute-of-physical-medicine-rehabilitation/',
    mapQuery: 'Dow Institute of Physical Medicine and Rehabilitation Ojha Campus University Road Karachi',
    mapPlaceId: 'ChIJgZgxeVI5sz4RxV1E5dQiC7Y',
    coordinates: { latitude: 24.9436125, longitude: 67.1392031 },
  },
  {
    id: 'ziauddin-slt',
    name: ['Dr. Ziauddin Hospital — Speech Language Therapy & Audiology', 'Dr. Ziauddin Hospital — Speech Language Therapy & Audiology', 'ڈاکٹر ضیاء الدین ہسپتال — اسپیچ لینگویج تھراپی اور آڈیالوجی'],
    kind: ['Private hospital · fees apply', 'Private hospital · fees lagti hai', 'نجی ہسپتال · فیس لگتی ہے'],
    services: [
      'Checks and therapy for speech, language, voice, hearing and swallowing in children and adults, including hearing tests for infants.',
      'Yahan bachon aur baron ke bolnay, zaban, awaz, sunne aur nigalnay ka muaina aur therapy hoti hai, aur chhotay bachon ke sunne ke test bhi hotay hain.',
      'یہاں بچوں اور بڑوں کے بولنے، زبان، آواز، سننے اور نگلنے کا معائنہ اور تھراپی ہوتی ہے، اور چھوٹے بچوں کے سننے کے ٹیسٹ بھی ہوتے ہیں۔',
    ],
    needs: ['hearing'],
    address: 'Clifton Campus: ST-4/B, Shahrah-e-Ghalib, Block 6, Scheme 5, Clifton, Karachi 75600',
    hours: ['Clifton hospital: 24/7 · call to confirm clinic timings', 'Clifton hospital: 24/7 · clinic auqaat phone par tasdeeq karein', 'کلفٹن ہسپتال: ۲۴/۷ · کلینک کے اوقات فون پر تصدیق کریں'],
    phones: [{ label: ['UAN / WhatsApp', 'UAN / WhatsApp', 'یو اے این / واٹس ایپ'], display: '021-111-942-942', href: 'tel:+9221111942942' }],
    email: 'info@ziauddinhospital.com',
    sourceUrl: 'https://www.ziauddinhospital.com/services/speech-language-therapy/',
    locationSourceUrl: 'https://www.ziauddinhospital.com/campuses/clifton/',
    locationNote: [
      'Clifton campus lists Audiology. Call before travelling to confirm where your Speech Language Therapy appointment will take place.',
      'Clifton campus par Audiology mojood hai. Janay se pehle call kar ke tasdeeq karein ke Speech Language Therapy ki appointment kis campus par hogi.',
      'کلفٹن کیمپس میں آڈیالوجی موجود ہے۔ جانے سے پہلے فون پر تصدیق کریں کہ اسپیچ لینگویج تھراپی کی ملاقات کس کیمپس میں ہوگی۔',
    ],
    mapQuery: 'Dr Ziauddin Hospital Clifton ST-4/B Shahrah-e-Ghalib Karachi',
    mapPlaceId: 'ChIJfQxLQok9sz4RuFoPoDQlYFg',
    coordinates: { latitude: 24.8172531, longitude: 67.0073942 },
  },
];

// An unknown or missing filter shows the whole list rather than an empty page.
export function filterClinics(need: string | undefined): Clinic[] {
  const known = clinicNeeds.find(item => item.id === need);
  return known ? clinics.filter(clinic => clinic.needs.includes(known.id)) : clinics;
}
export const mapsUrl = (clinic: Clinic) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapQuery)}&query_place_id=${encodeURIComponent(clinic.mapPlaceId)}`;
export const mapEmbedUrl = (clinic: Clinic, browserKey: string) => `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(browserKey)}&q=${encodeURIComponent(`place_id:${clinic.mapPlaceId}`)}&zoom=15`;
