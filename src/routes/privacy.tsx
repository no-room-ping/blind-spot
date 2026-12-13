import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ShieldCheck, PenLine, Mic, ClipboardList, MapPin, LockKeyhole, Volume2 } from 'lucide-react';
import { useBlindSpot } from '@/components/blind-spot/shell';

export const Route = createFileRoute('/privacy')({
  head: () => ({meta: [
    {title: 'Privacy Policy | Blind Spot'},
    {name: 'description', content: 'How Blind Spot handles typed observations, optional voice typing, prep cards and external clinic links.'},
    {property: 'og:title', content: 'Privacy Policy | Blind Spot'},
    {property: 'og:description', content: 'Understand what stays on your device and what leaves it when you choose voice typing or external services.'},
    {property: 'og:type', content: 'website'},
    {name: 'twitter:card', content: 'summary'},
  ]}),
  component: Privacy,
});

function Privacy() {
  const {t} = useBlindSpot();
  const sections = [
    {
      kind: 'pen',
      icon: PenLine,
      title: t('Your typed observations', 'Aapki type ki hui observations', 'آپ کے ٹائپ کیے ہوئے مشاہدات'),
      text: t('Stays on this device unless you choose the read-aloud voice below. Never saved, and cleared when you close the app. No account needed.', 'Sirf isi device par rehti hain. Na upload hoti hain na save, aur app band karne par mit jati hain. Account ki zaroorat nahi.', 'صرف اسی آلے پر رہتے ہیں۔ نہ اپ لوڈ ہوتے ہیں نہ محفوظ، اور ایپ بند کرنے پر مٹ جاتے ہیں۔ اکاؤنٹ کی ضرورت نہیں۔'),
    },
    {
      kind: 'mic',
      icon: Mic,
      title: t('Optional voice typing', 'Marzi se voice typing', 'اختیاری صوتی ٹائپنگ'),
      text: t('Your recording leaves your device to be turned into text. It is not stored or logged. Type instead if you prefer not to send it.', 'Recording text mein badalnay ke liye device se bahar jati hai. Woh store ya log nahi hoti. Bhejna na chahein to type karein.', 'ریکارڈنگ متن میں بدلنے کے لیے آلے سے باہر جاتی ہے۔ وہ محفوظ یا لاگ نہیں ہوتی۔ بھیجنا نہ چاہیں تو ٹائپ کریں۔'),
    },
    {
      kind: 'voice',
      icon: Volume2,
      title: t('Optional read-aloud voice', 'Marzi se parh kar sunanay wali awaz', 'اختیاری پڑھ کر سنانے والی آواز'),
      text: t('If you press “Read aloud in a calm voice”, the words on the handoff card leave your device to be turned into speech. They are not stored or logged. The audio stays in the open page until you save it yourself.', 'Agar aap “Narm awaz mein parh kar sunayein” dabayein to handoff card ke alfaaz awaz mein badalnay ke liye device se bahar jatay hain. Woh store ya log nahi hotay. Awaz khulay page mein rehti hai jab tak aap khud save na karein.', 'اگر آپ ”نرم آواز میں پڑھ کر سنائیں“ دبائیں تو ہینڈ آف کارڈ کے الفاظ آواز میں بدلنے کے لیے آلے سے باہر جاتے ہیں۔ وہ محفوظ یا لاگ نہیں ہوتے۔ آواز کھلے صفحے میں رہتی ہے جب تک آپ خود محفوظ نہ کریں۔'),
    },
    {
      kind: 'card',
      icon: ClipboardList,
      title: t('Your prep card', 'Aapka tayyari card', 'آپ کا تیاری کارڈ'),
      text: t('Copying, downloading, printing or sharing makes a copy outside the app, and you choose who sees it. The QR code is made on your device.', 'Copy, download, print ya share karne se app ke bahar aik copy banti hai, aur aap faisla kartay hain ke kaun dekhe. QR code aapke device par banta hai.', 'نقل، ڈاؤن لوڈ، پرنٹ یا شیئر کرنے سے ایپ سے باہر ایک نقل بنتی ہے، اور آپ فیصلہ کرتے ہیں کہ کون دیکھے۔ کیو آر کوڈ آپ کے آلے پر بنتا ہے۔'),
    },
    {
      kind: 'pin',
      icon: MapPin,
      title: t('Maps and other websites', 'Maps aur doosri websites', 'نقشے اور دوسری ویب سائٹس'),
      text: t('Google Maps and hospital websites have their own privacy rules and can see your IP address. Your notes are never put in those links.', 'Google Maps aur hospital websites ki apni privacy policies hain aur woh aapka IP address dekh sakti hain. Aapke notes in links mein kabhi shamil nahi hotay.', 'گوگل نقشوں اور ہسپتالوں کی ویب سائٹس کی اپنی رازداری کی پالیسیاں ہیں اور وہ آپ کا آئی پی ایڈریس دیکھ سکتی ہیں۔ آپ کے نوٹس ان روابط میں کبھی شامل نہیں ہوتے۔'),
    },
    {
      kind: 'lock',
      icon: LockKeyhole,
      title: t('Offline use and safety', 'Offline istemal aur safety', 'آف لائن استعمال اور حفاظت'),
      text: t('Offline mode saves the app’s files, never your notes. Blind Spot is not medical advice. Leave out names and phone numbers you do not need.', 'Offline mode app ki files save karta hai, aapke notes kabhi nahi. Blind Spot tibbi mashwara nahi. Ghair zaroori naam aur phone number na likhein.', 'آف لائن سہولت ایپ کی فائلیں محفوظ کرتی ہے، آپ کے نوٹس کبھی نہیں۔ بلائنڈ اسپاٹ طبی مشورہ نہیں۔ غیر ضروری نام اور فون نمبر نہ لکھیں۔'),
    },
  ];
  const glance = [
    t('No account and no login.', 'Na account, na login.', 'نہ اکاؤنٹ، نہ لاگ اِن۔'),
    t('What you type stays on this device and is cleared when you close the app.', 'Jo aap type kartay hain woh isi device par rehta hai aur app band karne par mit jata hai.', 'جو آپ ٹائپ کرتے ہیں وہ اسی آلے پر رہتا ہے اور ایپ بند کرنے پر مٹ جاتا ہے۔'),
    t('Only optional voice typing and the optional read-aloud voice send anything out, and nothing is stored.', 'Sirf marzi ki voice typing aur marzi ki parhnay wali awaz kuch bahar bhejti hain, aur kuch store nahi hota.', 'صرف اختیاری صوتی ٹائپنگ اور اختیاری پڑھنے والی آواز کچھ باہر بھیجتی ہیں، اور کچھ محفوظ نہیں ہوتا۔'),
  ];
  return <main>
    <header className="policy-banner"><div className="wrap">
      <div><span className="headline-eyebrow">{t('YOUR INFORMATION', 'AAPKI MALOOMAT', 'آپ کی معلومات')}</span><h1>{t('Privacy Policy', 'Privacy Policy', 'رازداری کی پالیسی')}</h1>
      <p>{t('A plain-language guide to what stays on your device and what leaves it.', 'Aasaan alfaaz mein rehnumai: kya aapke device par rehta hai aur kya bahar jata hai.', 'آسان الفاظ میں رہنمائی: کیا آپ کے آلے پر رہتا ہے اور کیا باہر جاتا ہے۔')}</p>
      <span className="policy-updated">{t('Updated 13 December 2026', 'Update: 13 December 2026', 'تازہ کاری: ۱۳ دسمبر ۲۰۲۶')}</span></div>
      <aside className="policy-glance"><h2>{t('AT A GLANCE', 'AIK NAZAR MEIN', 'ایک نظر میں')}</h2><ul>{glance.map(line => <li key={line}><ShieldCheck size={18}/><span>{line}</span></li>)}</ul></aside>
    </div></header>
    <div className="wrap policy-body">
      <div className="policy-grid">{sections.map(section => <section className="policy-card" key={section.title}><div className="policy-card-head"><span className={`policy-icon-${section.kind}`}><section.icon size={20}/></span><h2>{section.title}</h2></div><p>{section.text}</p></section>)}</div>
      <Link to="/" className="text-link">{t('Back to home', 'Main safhay par wapas', 'مرکزی صفحے پر واپس')}<ArrowRight size={17} className="flip-rtl"/></Link>
    </div>
  </main>;
}
