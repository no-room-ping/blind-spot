import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ClipboardList, MessageCircle, FileCheck2, MessagesSquare, Quote, CircleHelp, ShieldAlert, BadgeInfo, Stethoscope, Compass } from 'lucide-react';
import { useBlindSpot } from '@/components/blind-spot/shell';
import watchingPhoto from '@/assets/mother-watching.asset.json';

export const Route = createFileRoute('/about')({
  head: () => ({meta: [
    {title: 'How Blind Spot works | Blind Spot'},
    {name: 'description', content: 'Three simple steps from a worry to a doctor visit prep card, with a complete example card.'},
    {property: 'og:title', content: 'How Blind Spot works'},
    {property: 'og:description', content: 'See how a caregiver’s own words become a clear card a doctor can read.'},
    {property: 'og:type', content: 'website'},
    {name: 'twitter:card', content: 'summary'},
  ]}),
  component: About,
});

function About() {
  const {t} = useBlindSpot();
  return (
    <main className="about">
      <section className="about-intro">
        <div className="wrap">
          <span className="eyebrow">{t('SIMPLE, THOUGHTFUL, AND IN YOUR LANGUAGE','AASAAN, SOCH SAMAJH KAR, AAPKI ZABAN MEIN','آسان، سوچ سمجھ کر، آپ کی زبان میں')}</span>
          <h1>{t('A clearer conversation in three steps','Teen marahil mein behtar baat cheet','تین مراحل میں واضح گفتگو')}</h1>
          <p>{t('A few minutes. At your own pace.','Sirf chand minute, aapki apni raftaar se.','صرف چند منٹ، آپ کی اپنی رفتار سے۔')}</p>
        </div>
      </section>

      <section className="section about-steps">
        <div className="wrap">
          <div className="how-grid">{[{kind:'chat',icon:MessageCircle,title:t('Tell us what you notice','Jo aap ne notice kiya, woh likhein','جو محسوس کیا، وہ لکھیں'),description:t('Use Roman Urdu, Urdu, or English. There is no “right” spelling.','Roman Urdu, Urdu, ya English mein likhein. Spelling ki fikr na karein.','رومن اردو، اردو یا انگریزی میں لکھیں۔ ہجوں کی فکر نہ کریں۔')},{kind:'list',icon:ClipboardList,title:t('Add a little context','Thora pas-e-manzar dein','کچھ پس منظر دیں'),description:t('Note when you first noticed it and whether this is a change in a prior skill.','Batayein ke aap ne yeh pehli baar kab notice kiya aur kya bacha pehle yeh kaam kar leta tha.','بتائیں کب محسوس کیا اور کیا پہلے یہ صلاحیت موجود تھی۔')},{kind:'card',icon:FileCheck2,title:t('Take your words to your doctor','Apne alfaaz doctor tak le jayein','اپنے الفاظ ڈاکٹر تک لے جائیں'),description:t('Copy, print or show a simple prep card with questions to discuss together.','Sawalat ke saath aik aasaan tayyari card copy ya print karein, ya doctor ko dikhayein.','سوالات کے ساتھ آسان تیاری کارڈ نقل یا پرنٹ کریں، یا ڈاکٹر کو دکھائیں۔')}].map((item,i)=><div className="how-card" key={i}><div className="how-icon"><i className={`icon-badge icon-badge-${item.kind}`}><item.icon size={23}/></i><span>0{i+1}</span></div><h3>{item.title}</h3><p>{item.description}</p></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <figure className="photo-frame">
            <img src={watchingPhoto.url} alt={t('A mother moves a wooden toy in front of her young daughter and watches her eyes.','Aik maa apni choti beti ke samnay lakri ka khilona hila rahi hai aur us ki aankhon ko ghaur se dekh rahi hai.','ایک ماں اپنی چھوٹی بیٹی کے سامنے لکڑی کا کھلونا ہلا رہی ہے اور اس کی آنکھوں کو غور سے دیکھ رہی ہے۔')} width={1380} height={1035} loading="lazy"/>
          </figure>
          <div className="example-intro">
            <span className="eyebrow">{t('FROM A WORRY TO A CONVERSATION','FIKR SE BEHTAR BAAT CHEET TAK','فکر سے واضح گفتگو تک')}</span>
            <h2>{t('What you write becomes a card your doctor can read.','Jo aap likhtay hain, woh aik card ban jata hai jo doctor parh sakta hai.','جو آپ لکھتے ہیں، وہ ایک کارڈ بن جاتا ہے جو ڈاکٹر پڑھ سکتا ہے۔')}</h2>
            <p>{t('Here is an example of a finished card.','Yeh aik mukammal card ki misaal hai.','یہ ایک مکمل کارڈ کی مثال ہے۔')}</p>
            <div className="example-card" role="group" aria-label={t('Example visit preparation card','Visit tayyari card ki misaal','ملاقات کی تیاری کے کارڈ کی مثال')}>
              <div className="example-card-head"><span className="document-icon"><ClipboardList size={23}/></span><div><strong>{t('Doctor Visit Prep Card','Doctor visit ka tayyari card','ڈاکٹر سے ملاقات کا تیاری کارڈ')}</strong><small>{t('A little more prepared.','Thori si aur tayyari.','کچھ بہتر تیاری۔')}</small></div></div>
              <div className="example-note"><span>{t('YOUR OBSERVATION','AAPKI OBSERVATION','آپ کا مشاہدہ')}</span><p>{t('“My son used to watch a toy as it moved. For the last three weeks, when I move a toy in front of him, he does not look at it.”','“Mera beta pehle hiltay hue khilonay ko dekhta rehta tha. Pichhlay teen hafton se jab main us ke samnay khilona hilati hoon to woh usay nahi dekhta.”','”میرا بیٹا پہلے ہلتے ہوئے کھلونے کو دیکھتا رہتا تھا۔ پچھلے تین ہفتوں سے جب میں اس کے سامنے کھلونا ہلاتی ہوں تو وہ اسے نہیں دیکھتا۔“')}</p></div><div className="example-details"><span><small>{t('CHILD’S AGE','BACHAY KI UMAR','بچے کی عمر')}</small>{t('2 years','2 saal','۲ سال')}</span><span><small>{t('FIRST NOTICED','PEHLI BAAR NOTICE KIYA','پہلی بار محسوس کیا')}</small>{t('Weeks ago','Kuch haftay pehle','کچھ ہفتے پہلے')}</span><span><small>{t('COULD DO THIS BEFORE?','KYA PEHLE KAR SAKTA THA?','کیا پہلے کر سکتا تھا؟')}</small>{t('Yes','Haan','ہاں')}</span><span><small>{t('TOPIC TO DISCUSS','BAAT KARNE KA TOPIC','گفتگو کا موضوع')}</small>{t('Vision & Eye Tracking','Nazar aur aankhon ki harkat','نظر اور آنکھوں کی حرکت')}</span><span><small>{t('ALLERGIES','ALLERGIES','الرجی')}</small>{t('None that we know of','Hamaray ilm mein koi nahi','ہمارے علم میں کوئی نہیں')}</span><span><small>{t('CURRENT MEDICINES','MAUJOODA DAWAIYAN','موجودہ دوائیں')}</small>{t('No medicines','Koi dawa nahi','کوئی دوا نہیں')}</span><span><small>{t('SLEEP','NEEND','نیند')}</small>{t('Sleeps as usual','Mamool ke mutabiq sota hai','معمول کے مطابق سوتا ہے')}</span><span><small>{t('WEIGHT','WAZAN','وزن')}</small>{t('Caregiver does not know','Caregiver ko maloom nahi','نگہداشت کرنے والے کو معلوم نہیں')}</span></div>
              <div className="example-questions"><span>{t('QUESTIONS FOR YOUR DOCTOR','DOCTOR KE LIYE SAWALAT','ڈاکٹر کے لیے سوالات')}</span><ol><li>{t('Which examples of seeing or following objects should I share?','Dekhne ya harkat karti cheezon par nazar rakhne ki kaun si misaalein bataun?','دیکھنے یا حرکت کرتی چیزوں پر نظر رکھنے کی کون سی مثالیں بتاؤں؟')}</li><li>{t('Would an eye or vision assessment be appropriate?','Kya aankhon ya nazar ka jaiza munasib hoga?','کیا آنکھوں یا نظر کا معائنہ مناسب ہوگا؟')}</li><li>{t('What changes should I record for a follow-up?','Agli mulaqat ke liye kaun si tabdeeliyan note karun?','اگلی ملاقات کے لیے کون سی تبدیلیاں نوٹ کروں؟')}</li></ol></div>
              <div className="example-source"><span>{t('Source note','Source note','ماخذ کا نوٹ')}</span><p>{t('The topic and questions are illustrative, locally authored examples — not clinical guidance.','Topic aur sawalat maqami tor par likhi hui misaalein hain — clinical rehnumai nahi.','موضوع اور سوالات مقامی طور پر لکھی گئی مثالیں ہیں — طبی رہنمائی نہیں۔')}</p></div>
              <div className="example-bottom"><span><span className="status-dot"/>{t('Pending clinical review','Clinical review baqi hai','طبی جائزہ باقی ہے')}</span><span>{t('Language: English','Zaban: Roman Urdu','زبان: اردو')}</span><FileCheck2 size={18}/></div>
            </div>
            <span className="example-disclaimer">{t('Illustrative example · not a diagnosis or a clinical assessment','Yeh sirf misaal hai · tashkhees ya clinical assessment nahi','صرف مثال · تشخیص یا طبی معائنہ نہیں')}</span>
          </div>
        </div>
      </section>

      <section className="section tinted" aria-labelledby="careful-heading">
        <div className="wrap">
          <div className="rare-intro">
            <span className="eyebrow">{t('HOW BLIND SPOT STAYS CAREFUL','BLIND SPOT EHTIYAT KAISE KARTA HAI','بلائنڈ اسپاٹ احتیاط کیسے کرتا ہے')}</span>
            <h2 id="careful-heading">{t('Fixed rules, not guesses.','Tay shuda usool, andazay nahi.','طے شدہ اصول، اندازے نہیں۔')}</h2>
          </div>
          <div className="principles-grid">{[
            {kind:'quote',icon:Quote,title:t('Your words stay your words','Aapke alfaaz aapke hi rehtay hain','آپ کے الفاظ آپ ہی کے رہتے ہیں'),text:t('The card carries your note exactly as written, then a plain list of what you reported and what is still unknown.','Card par aapka note bilkul waisa hi hota hai jaisa aap ne likha, phir saada fehrist: aap ne kya bataya aur kya abhi maloom nahi.','کارڈ پر آپ کا نوٹ بالکل ویسا ہی ہوتا ہے جیسا آپ نے لکھا، پھر سادہ فہرست: آپ نے کیا بتایا اور کیا ابھی معلوم نہیں۔')},
            {kind:'ask',icon:CircleHelp,title:t('Unclear phrases are asked about','Ghair wazeh jumlon ke bare mein poochha jata hai','غیر واضح جملوں کے بارے میں پوچھا جاتا ہے'),text:t('A phrase such as “karaka nikal gaya” can mean several things. Blind Spot keeps it as written, marks it as unclear and asks what you meant — one question at a time, with “I don’t know” and “Skip”.','“Karaka nikal gaya” jaise jumlay ke kai matlab ho saktay hain. Blind Spot usay waisa hi rakhta hai, ghair wazeh ka nishan lagata hai aur poochhta hai ke aap ka matlab kya tha — aik waqt mein aik sawal, “Mujhe maloom nahi” aur “Chhor dein” ke saath.','”کڑاکا نکل گیا“ جیسے جملے کے کئی معنی ہو سکتے ہیں۔ بلائنڈ اسپاٹ اسے ویسا ہی رکھتا ہے، غیر واضح کا نشان لگاتا ہے اور پوچھتا ہے کہ آپ کا مطلب کیا تھا — ایک وقت میں ایک سوال، ”مجھے معلوم نہیں“ اور ”چھوڑ دیں“ کے ساتھ۔')},
            {kind:'shield',icon:ShieldAlert,title:t('Safety comes first','Hifazat sab se pehle','حفاظت سب سے پہلے'),text:t('A word check for urgent symptoms runs before anything else and stops you with emergency numbers before a card is made. It can miss things, so seek care whenever you are worried.','Fori alamat ke alfaaz ki jaanch sab se pehle chalti hai aur card bannay se pehle emergency numbers ke saath aap ko rokti hai. Yeh kuch miss kar sakti hai, is liye jab bhi fikr ho madad lein.','فوری علامات کے الفاظ کی جانچ سب سے پہلے چلتی ہے اور کارڈ بننے سے پہلے ہنگامی نمبروں کے ساتھ آپ کو روکتی ہے۔ یہ کچھ چھوڑ سکتی ہے، اس لیے جب بھی فکر ہو مدد لیں۔')},
            {kind:'badge',icon:BadgeInfo,title:t('Sources and labels you can see','Sources aur labels jo aap dekh saktay hain','ذرائع اور لیبل جو آپ دیکھ سکتے ہیں'),text:t('Topics, questions and clinic entries are written by hand from named sources. Each one shows “Pending clinical review” or “not verified”. No AI writes or chooses them.','Topics, sawalat aur clinics ki maloomat naamzad sources se haath se likhi gayi hain. Har aik par “Clinical review baqi hai” ya “tasdeeq shuda nahi” likha hota hai. Koi AI inhein likhta ya chunta nahi.','موضوعات، سوالات اور کلینک کی معلومات نامزد ذرائع سے ہاتھ سے لکھی گئی ہیں۔ ہر ایک پر ”طبی جائزہ باقی ہے“ یا ”تصدیق شدہ نہیں“ لکھا ہوتا ہے۔ کوئی اے آئی انہیں لکھتا یا چنتا نہیں۔')},
            {kind:'compass',icon:Compass,title:t('It says when something is not its job','Jo is ka kaam nahi, woh bata deta hai','جو اس کا کام نہیں، وہ بتا دیتا ہے'),text:t('A note about a few days of fever or cough gets an “outside what Blind Spot covers” notice instead of being matched to a topic.','Chand din ke bukhar ya khansi ke note par “Blind Spot ke dairay se bahar” ka notice aata hai, usay kisi topic se match nahi kiya jata.','چند دن کے بخار یا کھانسی کے نوٹ پر ”بلائنڈ اسپاٹ کے دائرے سے باہر“ کا نوٹس آتا ہے، اسے کسی موضوع سے نہیں ملایا جاتا۔')},
            {kind:'steth',icon:Stethoscope,title:t('A step before the clinic, nothing more','Clinic se pehle ka aik qadam, is se zyada nahi','کلینک سے پہلے کا ایک قدم، اس سے زیادہ نہیں'),text:t('Pakistan has no national registry of genetic disorders. Blind Spot only helps a family arrive at a first visit with an organised account. It never diagnoses, predicts a disease or replaces a clinician.','Pakistan mein genetic bimariyon ki koi qaumi registry nahi. Blind Spot sirf yeh madad karta hai ke khandan pehli mulaqat par tarteeb shuda baat le kar pohanchay. Yeh kabhi tashkhees ya peshgoi nahi karta aur doctor ki jagah nahi leta.','پاکستان میں جینیاتی بیماریوں کی کوئی قومی رجسٹری نہیں۔ بلائنڈ اسپاٹ صرف یہ مدد کرتا ہے کہ خاندان پہلی ملاقات پر ترتیب شدہ بات لے کر پہنچے۔ یہ کبھی تشخیص یا پیش گوئی نہیں کرتا اور ڈاکٹر کی جگہ نہیں لیتا۔')},
          ].map((item,i)=><div className="principle-card" key={i}><i className={`icon-badge icon-badge-${item.kind}`}><item.icon size={22}/></i><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <aside className="closing-note">
            <div className="closing-icon"><MessagesSquare size={30}/></div>
            <div><h3>{t('Better communication, not medical conclusions.','Maqsad behtar baat cheet hai, tibbi nataij nikalna nahi.','مقصد بہتر گفتگو ہے، طبی نتائج نکالنا نہیں۔')}</h3><p>{t('We bridge the language gap between English-speaking clinics and Urdu-speaking homes. Your doctor makes the clinical decisions.','Hum English bolnay walay clinics aur Urdu bolnay walay gharon ke darmiyan zaban ka faasla kam karte hain. Clinical faislay aapka doctor karta hai.','ہم انگریزی بولنے والے کلینک اور اردو بولنے والے گھروں کے درمیان زبان کا فاصلہ کم کرتے ہیں۔ طبی فیصلے آپ کا ڈاکٹر کرتا ہے۔')}</p></div>
            <Link to="/observation" className="text-link">{t('Let’s get started','Aaiye shuru karein','آئیے شروع کریں')}<ArrowRight size={16} className="flip-rtl"/></Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
