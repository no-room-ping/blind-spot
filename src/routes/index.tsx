import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, LockKeyhole, Heart, PenLine, MapPin, BookOpen, Eye, Ear, PersonStanding, Brain, HandHeart, MessagesSquare, Globe2, Baby, Dna, Database } from 'lucide-react';
import { useBlindSpot } from '@/components/blind-spot/shell';
import { useDealDeck } from '@/components/blind-spot/use-deal-deck';
import { useCountUp } from '@/components/blind-spot/use-enter-view';
import { sourceUrl, headlineSourceUrl, whoRareUrl, eurordisRareUrl, dawnRegistryUrl } from '@/lib/blind-spot';
import coverPhoto from '@/assets/home-cover.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({meta: [
    {title: 'Blind Spot | A clearer conversation with your child’s doctor'},
    {name: 'description', content: 'Organize what you notice about your child in Roman Urdu, Urdu or English, make a prep card for the doctor, and find a clinic in Karachi.'},
    {property: 'og:title', content: 'Blind Spot | A clearer conversation with your child’s doctor'},
    {property: 'og:description', content: 'A private, non-diagnostic caregiver observation organizer for Pakistan.'},
    {property: 'og:type', content: 'website'},
    {name: 'twitter:card', content: 'summary'},
  ]}),
  component: Home,
});

function Home() {
  const {t} = useBlindSpot();
  const deck = useDealDeck<HTMLDivElement>();
  const stat = useCountUp<HTMLDivElement>(12.7, 1);
  const domains = [{kind:'seeing',icon:Eye,label:t('Seeing','Dekhna','دیکھنا')},{kind:'hearing',icon:Ear,label:t('Hearing','Sunna','سننا')},{kind:'walking',icon:PersonStanding,label:t('Walking','Chalna','چلنا')},{kind:'remembering',icon:Brain,label:t('Remembering','Yaad rakhna','یاد رکھنا')},{kind:'selfcare',icon:HandHeart,label:t('Self-care','Apni dekh bhaal','اپنی دیکھ بھال')},{kind:'talking',icon:MessagesSquare,label:t('Communication','Baat cheet','بات چیت')}];
  return (
    <main className="cover">
      <section className="wrap cover-hero">
        <div className="cover-copy">
          <span className="eyebrow">{t('A LITTLE CLARITY BEFORE YOUR VISIT','DOCTOR SE MILNAY SE PEHLE, THORI WAZAHAT','ڈاکٹر سے ملنے سے پہلے، کچھ وضاحت')}</span>
          <h1>{t('You know your child.','Aap apne bachay ko jaantay hain.','آپ اپنے بچے کو جانتے ہیں۔')}<span>{t('Let’s put it into words.','Aaiye, is baat ko alfaaz dein.','آئیے، اس بات کو الفاظ دیں۔')}</span></h1>
          <p className="cover-description">{t('What you notice matters. Blind Spot helps you organize everyday observations in your own language — so you feel more prepared for a conversation with your doctor.','Jo aap notice kartay hain, woh aham hai. Blind Spot rozmarrah ki observations ko aapki apni zaban mein tarteeb deta hai — taake doctor se baat karna aasaan ho.','آپ جو محسوس کرتے ہیں وہ اہم ہے۔ بلائنڈ اسپاٹ روزمرہ کے مشاہدات کو آپ کی اپنی زبان میں ترتیب دیتا ہے تاکہ ڈاکٹر سے گفتگو کی تیاری آسان ہو۔')}</p>
          <div className="cover-actions">
            <Link to="/observation" className="primary-button">{t('Organize an observation','Apni observation likhein','اپنا مشاہدہ لکھیں')}<ArrowRight size={18} className="flip-rtl"/></Link>
            <Link to="/about" className="text-link">{t('How it works','Yeh kaise kaam karta hai','یہ کیسے کام کرتا ہے')}</Link>
          </div>
          <p className="cover-reassurance"><LockKeyhole size={16}/>{t('No login. Typed notes never leave this device.','Login ki zaroorat nahi. Aapke type kiye hue notes is device se bahar nahi jatay.','لاگ اِن کی ضرورت نہیں۔ ٹائپ کیے ہوئے نوٹس اس آلے سے باہر نہیں جاتے۔')}</p>
        </div>
        <figure className="cover-photo">
          <img src={coverPhoto.url} alt={t('A mother holds her young son on her lap by a window and looks at him closely.','Aik maa khirki ke paas apne chotay betay ko god mein liye usay ghaur se dekh rahi hai.','ایک ماں کھڑکی کے پاس اپنے چھوٹے بیٹے کو گود میں لیے اسے غور سے دیکھ رہی ہے۔')} width={1152} height={1440} fetchPriority="high"/>
          <figcaption><Heart size={18}/>{t('Your words. Your pace.','Aapke apne alfaaz, aapki apni raftaar.','آپ کے اپنے الفاظ، آپ کی اپنی رفتار۔')}</figcaption>
        </figure>
      </section>

      <nav className="cover-links" aria-label={t('Quick links','Fori links','فوری روابط')}>
        <div className="wrap">
          <Link to="/observation" className="cover-link"><PenLine size={22}/><span><strong>{t('Write an observation','Observation likhein','مشاہدہ لکھیں')}</strong><small>{t('Type or speak what you have noticed.','Jo aap ne notice kiya, woh likhein ya bol kar batayein.','جو آپ نے محسوس کیا، وہ لکھیں یا بول کر بتائیں۔')}</small></span><ArrowRight size={18} className="flip-rtl"/></Link>
          <Link to="/clinics" className="cover-link"><MapPin size={22}/><span><strong>{t('Clinic directory','Clinics ki fehrist','کلینکس کی فہرست')}</strong><small>{t('Karachi hospitals with phone numbers.','Karachi ke hospitals aur un ke phone number.','کراچی کے ہسپتال اور ان کے فون نمبر۔')}</small></span><ArrowRight size={18} className="flip-rtl"/></Link>
          <Link to="/about" className="cover-link"><BookOpen size={22}/><span><strong>{t('How it works','Yeh kaise kaam karta hai','یہ کیسے کام کرتا ہے')}</strong><small>{t('See an example card and why this matters.','Card ki misaal aur is ki ahmiyat dekhein.','کارڈ کی مثال اور اس کی اہمیت دیکھیں۔')}</small></span><ArrowRight size={18} className="flip-rtl"/></Link>
        </div>
      </nav>

      <section className="section rare-section" aria-labelledby="rare-heading">
        <div className="wrap">
          <div className="rare-intro">
            <span className="eyebrow">{t('WHY BLIND SPOT EXISTS','BLIND SPOT KYUN BANA','بلائنڈ اسپاٹ کیوں بنا')}</span>
            <h2 id="rare-heading">{t('Rare conditions are hard to name. The first visit should not be.','Nayaab bimariyon ka naam mushkil se milta hai. Pehli mulaqat mushkil nahi honi chahiye.','نایاب بیماریوں کا نام مشکل سے ملتا ہے۔ پہلی ملاقات مشکل نہیں ہونی چاہیے۔')}</h2>
            <p>{t('Parents describe what they see at home in everyday Urdu or Roman Urdu. Hospital departments and rare-disease papers use formal clinical terms. Blind Spot keeps your own words and arranges them into a plain summary of what you reported and what is still unknown, ready for a first specialist visit. It does not diagnose, predict a disease or replace a doctor.','Walidain ghar mein jo dekhtay hain usay rozmarrah ki Urdu ya Roman Urdu mein batatay hain. Hospital ke shobay aur nayaab bimariyon ki tehreerein rasmi tibbi alfaaz istemal karti hain. Blind Spot aapke apne alfaaz mehfooz rakhta hai aur unhein aik saada khulasay mein tarteeb deta hai: aap ne kya bataya aur kya abhi maloom nahi — pehli specialist mulaqat ke liye. Yeh na tashkhees karta hai, na kisi bimari ki peshgoi, na doctor ki jagah leta hai.','والدین گھر میں جو دیکھتے ہیں اسے روزمرہ کی اردو یا رومن اردو میں بتاتے ہیں۔ ہسپتال کے شعبے اور نایاب بیماریوں کی تحریریں رسمی طبی اصطلاحات استعمال کرتی ہیں۔ بلائنڈ اسپاٹ آپ کے اپنے الفاظ محفوظ رکھتا ہے اور انہیں ایک سادہ خلاصے میں ترتیب دیتا ہے: آپ نے کیا بتایا اور کیا ابھی معلوم نہیں — پہلی ماہرانہ ملاقات کے لیے۔ یہ نہ تشخیص کرتا ہے، نہ کسی بیماری کی پیش گوئی، نہ ڈاکٹر کی جگہ لیتا ہے۔')}</p>
          </div>
          <div className="rare-grid" ref={deck}>
            <a className="rare-stat" href={whoRareUrl} target="_blank" rel="noreferrer"><Globe2 size={22}/><strong><bdi dir="ltr">300M+</bdi></strong><p>{t('people worldwide live with a rare disease.','log duniya bhar mein kisi nayaab bimari ke saath jee rahe hain.','لوگ دنیا بھر میں کسی نایاب بیماری کے ساتھ جی رہے ہیں۔')}</p><small>{t('World Health Organization, 24 May 2025','World Health Organization, 24 May 2025','عالمی ادارۂ صحت، ۲۴ مئی ۲۰۲۵')}<ArrowUpRight size={13}/></small></a>
            <a className="rare-stat" href={whoRareUrl} target="_blank" rel="noreferrer"><Baby size={22}/><strong><bdi dir="ltr">7,000+</bdi></strong><p>{t('rare diseases are known, and most of them begin in childhood.','nayaab bimariyan maloom hain, aur in mein se zyada tar bachpan mein shuru hoti hain.','نایاب بیماریاں معلوم ہیں، اور ان میں سے زیادہ تر بچپن میں شروع ہوتی ہیں۔')}</p><small>{t('World Health Organization, 24 May 2025','World Health Organization, 24 May 2025','عالمی ادارۂ صحت، ۲۴ مئی ۲۰۲۵')}<ArrowUpRight size={13}/></small></a>
            <a className="rare-stat" href={eurordisRareUrl} target="_blank" rel="noreferrer"><Dna size={22}/><strong><bdi dir="ltr">72%</bdi></strong><p>{t('of rare diseases are genetic.','nayaab bimariyan genetic hoti hain.','نایاب بیماریاں جینیاتی ہوتی ہیں۔')}</p><small>{t('EURORDIS and Orphanet, 2019','EURORDIS aur Orphanet, 2019','یورورڈس اور آرفانیٹ، ۲۰۱۹')}<ArrowUpRight size={13}/></small></a>
            <a className="rare-stat accent" href={dawnRegistryUrl} target="_blank" rel="noreferrer"><Database size={22}/><strong>{t('No registry','Koi registry nahi','کوئی رجسٹری نہیں')}</strong><p>{t('Pakistan has no national registry of genetic disorders, and genetic testing is limited.','Pakistan mein genetic bimariyon ki koi qaumi registry nahi, aur genetic testing mehdood hai.','پاکستان میں جینیاتی بیماریوں کی کوئی قومی رجسٹری نہیں، اور جینیاتی ٹیسٹنگ محدود ہے۔')}</p><small>{t('Dawn, 16 August 2026','Dawn, 16 August 2026','ڈان، ۱۶ اگست ۲۰۲۶')}<ArrowUpRight size={13}/></small></a>
          </div>
          <p className="rare-note">{t('World and national background only. None of these figures says anything about your child.','Yeh sirf aalmi aur qaumi pas-e-manzar hai. In mein se koi adad aapke bachay ke bare mein kuch nahi batata.','یہ صرف عالمی اور قومی پس منظر ہے۔ ان میں سے کوئی عدد آپ کے بچے کے بارے میں کچھ نہیں بتاتا۔')}</p>
        </div>
      </section>

      <section className="headline-section" aria-labelledby="after-headlines">
        <div className="wrap">
          <div className="headline-grid">
            <div>
              <span className="headline-eyebrow">{t('AFTER THE HEADLINES','SURKHIYON KE BAAD','سرخیوں کے بعد')}</span>
              <h2 id="after-headlines">{t('The headline was stunting.','Surkhi sirf qad ki kami ki bani.','سرخی صرف قد کی کمی کی بنی۔')}</h2>
              <p>{t('On 10 June 2019, Pakistan’s National Nutrition Survey 2018 made the news: four in ten children under five were stunted. The same survey found that 12.7% of children aged two to five have a functional difficulty in seeing, hearing, walking, remembering, self-care or communication. That finding was not the headline, and a parent who notices one of these difficulties still has to find the words for it in front of a doctor. Blind Spot is built for that moment.','10 June 2019 ko Pakistan ka National Nutrition Survey 2018 khabron mein aaya: paanch saal se kam umar ke har das mein se chaar bachon ka qad umar ke hisaab se kam tha. Isi survey ne yeh bhi bataya ke do se paanch saal ke 12.7% bachon ko dekhne, sunne, chalne, yaad rakhne, apni dekh bhaal ya baat cheet mein se kisi aik mein functional mushkil hai. Yeh baat surkhi nahi bani, aur jo walidain aisi mushkil notice kartay hain unhein aaj bhi doctor ke samnay isay bayan karne ke liye alfaaz dhoondne partay hain. Blind Spot isi lamhay ke liye banaya gaya hai.','۱۰ جون ۲۰۱۹ کو پاکستان کا قومی غذائی سروے ۲۰۱۸ خبروں میں آیا: پانچ سال سے کم عمر کے ہر دس میں سے چار بچوں کا قد عمر کے لحاظ سے کم تھا۔ اسی سروے نے یہ بھی بتایا کہ دو سے پانچ سال کے ۱۲٫۷ فیصد بچوں کو دیکھنے، سننے، چلنے، یاد رکھنے، اپنی دیکھ بھال یا بات چیت میں سے کسی ایک میں عملی مشکل ہے۔ یہ بات سرخی نہیں بنی، اور جو والدین ایسی مشکل محسوس کرتے ہیں انہیں آج بھی ڈاکٹر کے سامنے اسے بیان کرنے کے لیے الفاظ ڈھونڈنے پڑتے ہیں۔ بلائنڈ اسپاٹ اسی لمحے کے لیے بنایا گیا ہے۔')}</p>
              <p className="headline-sources">{t('Sources:','Sources:','ذرائع:')} <a href={headlineSourceUrl} target="_blank" rel="noreferrer">{t('UNICEF Pakistan press release, 10 June 2019','UNICEF Pakistan press release, 10 June 2019','یونیسف پاکستان پریس ریلیز، ۱۰ جون ۲۰۱۹')}</a> · <a href={sourceUrl} target="_blank" rel="noreferrer">{t('National Nutrition Survey 2018, Key Findings Report, p. 22','National Nutrition Survey 2018, Key Findings Report, safha 22','قومی غذائی سروے ۲۰۱۸، کلیدی نتائج رپورٹ، صفحہ ۲۲')}</a></p>
            </div>
            <div className="stat-card"><div className="stat-number" ref={stat.ref}><span className="sr-only">{stat.final}%</span><bdi dir="ltr" aria-hidden="true">{stat.text}</bdi><span className="stat-percent" aria-hidden="true">%</span></div><p>{t('of children aged 24–59 months have a functional difficulty in at least one of six areas.','24–59 mahinay ke bachon mein se itnay bachon mein kam az kam aik functional mushkil report hui.','۲۴–۵۹ ماہ کے بچوں میں سے اتنے بچوں میں کم از کم ایک عملی مشکل رپورٹ ہوئی۔')}</p><a href={sourceUrl} target="_blank" rel="noreferrer">{t('National Nutrition Survey 2018 · Key Findings Report','National Nutrition Survey 2018 · Key Findings Report','قومی غذائی سروے ۲۰۱۸ · کلیدی نتائج رپورٹ')}<ArrowUpRight size={14}/></a></div>
          </div>
          <div className="headline-domains">{domains.map(d => <span key={d.kind} className={`domain-${d.kind}`}>{d.kind === 'hearing' && <i className="sound-lines" aria-hidden="true"><b/><b/><b/></i>}<d.icon size={18}/>{d.label}</span>)}</div>
          <p className="headline-note">{t('Population-level context, not a prediction about your child.','Yeh abaadi ka pas-e-manzar hai, aapke bachay ke bare mein peshgoi nahi.','یہ آبادی کا پس منظر ہے، آپ کے بچے کے بارے میں پیش گوئی نہیں۔')}</p>
        </div>
      </section>
    </main>
  );
}
