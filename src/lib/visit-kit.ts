import type { Localized } from './blind-spot';

// Who noticed the difficulty and who is in the clinic room. Fixed choices only; no names are collected.
export const familyRoles: Localized[] = [
  ['Mother', 'Walida', 'والدہ'],
  ['Father', 'Walid', 'والد'],
  ['Grandparent', 'Dada, dadi, nana ya nani', 'دادا، دادی، نانا یا نانی'],
  ['Uncle or aunt', 'Chacha, mamu, phuppo ya khala', 'چچا، ماموں، پھوپھی یا خالہ'],
  ['Other relative or carer', 'Koi aur rishtedar ya dekh bhaal karne wala', 'کوئی اور رشتہ دار یا دیکھ بھال کرنے والا'],
];

// Things to carry to a first specialist visit. Logistics only: nothing here says what a clinician will do or need.
export const readinessTitle: Localized = ['First specialist visit: what to carry', 'Specialist ki pehli mulaqat: saath kya le jayein', 'ماہر ڈاکٹر سے پہلی ملاقات: ساتھ کیا لے جائیں'];
export const readinessNote: Localized = ['These are things to carry, not medical advice. Each hospital has its own rules, so phone before you go and ask which papers and fees they need.', 'Yeh saath le janay ki cheezein hain, tibbi mashwara nahi. Har hospital ke apne qawaid hain, is liye janay se pehle phone kar ke poochhein ke kaun se kaghzaat aur fees chahiye.', 'یہ ساتھ لے جانے کی چیزیں ہیں، طبی مشورہ نہیں۔ ہر ہسپتال کے اپنے قواعد ہیں، اس لیے جانے سے پہلے فون کر کے پوچھیں کہ کون سے کاغذات اور فیس درکار ہیں۔'];
export const readinessItems: {id: string; title: Localized; detail: Localized}[] = [
  {id: 'card', title: ['This prep card', 'Yeh tayyari card', 'یہ تیاری کارڈ'], detail: ['Printed, or open on your phone.', 'Print kiya hua, ya phone par khula hua.', 'پرنٹ شدہ، یا فون پر کھلا ہوا۔']},
  {id: 'epi', title: ['EPI vaccination card', 'EPI vaccination card', 'ای پی آئی ویکسین کارڈ'], detail: ['The card on which your child’s vaccines are written.', 'Woh card jis par aapke bachay ke teekay likhay hain.', 'وہ کارڈ جس پر آپ کے بچے کے ٹیکے لکھے ہیں۔']},
  {id: 'birth', title: ['Birth or hospital discharge note', 'Paidaish ya hospital se chhutti ka parcha', 'پیدائش یا ہسپتال سے چھٹی کا پرچہ'], detail: ['Any paper the hospital gave when your child was born or sent home.', 'Koi bhi kaghaz jo hospital ne bachay ki paidaish ya ghar bhejte waqt diya.', 'کوئی بھی کاغذ جو ہسپتال نے بچے کی پیدائش یا گھر بھیجتے وقت دیا۔']},
  {id: 'papers', title: ['Earlier prescriptions, test reports and medicine packets', 'Pehle ke nuskhay, test reports aur dawa ke packet', 'پہلے کے نسخے، ٹیسٹ رپورٹیں اور دوا کے پیکٹ'], detail: ['Bring the papers and packets themselves instead of describing them.', 'Bayan karne ke bajaye kaghzaat aur packet khud le jayein.', 'بیان کرنے کے بجائے کاغذات اور پیکٹ خود لے جائیں۔']},
  {id: 'video', title: ['A phone video of about 10 seconds', 'Taqreeban 10 second ki phone video', 'تقریباً ۱۰ سیکنڈ کی فون ویڈیو'], detail: ['Only if it happens at home and may not happen in the clinic. Film it only when it happens on its own. Never make your child do it for the camera, and in an emergency get help first.', 'Sirf tab jab yeh ghar par hota ho aur clinic mein shayad na ho. Sirf tab film karein jab yeh khud ho. Camera ke liye bachay se kabhi yeh na karwayein, aur emergency mein pehle madad lein.', 'صرف تب جب یہ گھر پر ہوتا ہو اور کلینک میں شاید نہ ہو۔ صرف تب فلم کریں جب یہ خود ہو۔ کیمرے کے لیے بچے سے کبھی یہ نہ کروائیں، اور ہنگامی حالت میں پہلے مدد لیں۔']},
  {id: 'observer', title: ['The person who noticed it, or their phone number', 'Jis ne yeh notice kiya woh khud, ya un ka phone number', 'جس نے یہ محسوس کیا وہ خود، یا ان کا فون نمبر'], detail: ['Useful when someone else is taking the child.', 'Jab koi aur bachay ko le ja raha ho to kaam aata hai.', 'جب کوئی اور بچے کو لے جا رہا ہو تو کام آتا ہے۔']},
  {id: 'identity', title: ['Identity papers and any referral slip', 'Shanakhti kaghzaat aur referral parchi agar ho', 'شناختی کاغذات اور ریفرل پرچی اگر ہو'], detail: ['Ask the hospital by phone which ones they want to see.', 'Hospital se phone par poochhein ke woh kaun se dekhna chahte hain.', 'ہسپتال سے فون پر پوچھیں کہ وہ کون سے دیکھنا چاہتے ہیں۔']},
];
