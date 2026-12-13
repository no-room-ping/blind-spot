import { createContext, useContext, useState, useEffect, useRef, type ReactNode, type TouchEvent } from 'react';
import { Link, useRouterState, useHydrated } from '@tanstack/react-router';
import { ShieldCheck, TriangleAlert, ArrowUpRight, Globe, LockKeyhole, Check, Phone, ChevronUp, ChevronDown } from 'lucide-react';
import { registerOffline } from '@/lib/pwa-register';
import { listenForButtonClicks } from '@/lib/click-sound';
import { BrandLogo } from '@/components/blind-spot/brand-logo';
import { RetroPhone } from '@/components/blind-spot/retro-phone';
import { sourceUrl, headlineSourceUrl, whoRareUrl, eurordisRareUrl, dawnRegistryUrl, localize, safety, emergency, emergencyContacts, emergencyContactsSource, hasUrgentWords, type Language, type Category, type Answer, type Answers } from '@/lib/blind-spot';

type State = {language: Language; setLanguage: (v: Language) => void; note: string; setNote: (v: string) => void; category: Category; setCategory: (v: Category) => void; history: number | null; setHistory: (v: number) => void; timeline: number | null; setTimeline: (v: number) => void; age: number | null; setAge: (v: number) => void; answers: Answers; setAnswer: (id: string, answer: Answer) => void; urgentSeen: boolean; setUrgentSeen: (v: boolean) => void; observedBy: number | null; setObservedBy: (v: number) => void; broughtBy: number | null; setBroughtBy: (v: number) => void; visitNotes: string; setVisitNotes: (v: string) => void};
// One context for the life of the page: a live edit re-runs this file, and a fresh context would not match the provider already on screen.
const contextStore = globalThis as typeof globalThis & {__blindSpotContext?: ReturnType<typeof createContext<State | null>>};
const Context = (contextStore.__blindSpotContext ??= createContext<State | null>(null));
export function BlindSpotProvider({children}: {children: ReactNode}) {
  const [language,setLanguage] = useState<Language>('roman');
  const [note,setNoteText] = useState(''); const [urgentSeen,setUrgentSeen] = useState(false);
  // A note without urgent words clears the acknowledgement, so the stop appears again if such words return.
  const setNote = (v: string) => { setNoteText(v); if (!hasUrgentWords(v)) setUrgentSeen(false); }; const [category,setCategory] = useState<Category>('auto');
  const [history,setHistory] = useState<number | null>(null); const [timeline,setTimeline] = useState<number | null>(null); const [age,setAge] = useState<number | null>(null);
  const [observedBy,setObservedBy] = useState<number | null>(null); const [broughtBy,setBroughtBy] = useState<number | null>(null);
  // The caregiver's own reminders after a visit; kept in memory only, like the observation.
  const [visitNotes,setVisitNotes] = useState('');
  const [answers,setAnswers] = useState<Answers>({}); const setAnswer = (id: string, answer: Answer) => setAnswers(all => ({...all, [id]: answer}));
  useEffect(() => { void registerOffline(); },[]);
  useEffect(() => listenForButtonClicks(),[]);
  useEffect(() => {document.documentElement.lang = language === 'roman' ? 'ur-Latn' : language; document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';},[language]);
  return <Context.Provider value={{language,setLanguage,note,setNote,category,setCategory,history,setHistory,timeline,setTimeline,age,setAge,answers,setAnswer,urgentSeen,setUrgentSeen,observedBy,setObservedBy,broughtBy,setBroughtBy,visitNotes,setVisitNotes}}>{children}</Context.Provider>;
}
export function useBlindSpot() { const ctx = useContext(Context); if (!ctx) throw new Error('Blind Spot provider missing'); return {...ctx, t: (en: string, roman: string, ur: string) => localize([en,roman,ur],ctx.language)}; }

function SafetyNotice() {
  const {language, t} = useBlindSpot();
  const [open, setOpen] = useState(true);
  const touchY = useRef<number | null>(null);
  const label = t('Safety and privacy notice', 'Safety aur privacy notice', 'حفاظت اور رازداری کا نوٹس');
  function finishSwipe(event: TouchEvent<HTMLElement>) {
    const start = touchY.current;
    const end = event.changedTouches[0]?.clientY;
    touchY.current = null;
    if (start !== null && end !== undefined && start - end > 42) setOpen(false);
  }
  return (
    <section className={`safety-strip${open ? '' : ' collapsed'}`} aria-label={label} onTouchStart={event => {touchY.current = event.touches[0]?.clientY ?? null;}} onTouchEnd={finishSwipe}>
      <div className="wrap">
        <ShieldCheck size={20}/>
        {open ? <p id="safety-message">{localize(safety, language)}</p> : <p id="safety-message" className="safety-collapsed-label">{label}</p>}
        <button type="button" className="safety-toggle" aria-expanded={open} aria-controls="safety-message" aria-label={open ? t('Hide safety notice', 'Safety notice chhupayein', 'حفاظتی نوٹس چھپائیں') : t('Show safety notice', 'Safety notice dikhayein', 'حفاظتی نوٹس دکھائیں')} onClick={() => setOpen(value => !value)}>
          {open ? <ChevronUp size={17}/> : <ChevronDown size={17}/>}
        </button>
      </div>
    </section>
  );
}

export function BlindSpotShell({children}: {children: ReactNode}) {
  const {language, setLanguage, note, urgentSeen, t} = useBlindSpot();
  const path = useRouterState({select: s => s.location.pathname});
  const hydrated = useHydrated();
  const pages = [
    {to: '/' as const, label: t('Home', 'Main safha', 'مرکزی صفحہ')},
    {to: '/observation' as const, label: t('Write an observation', 'Observation likhein', 'مشاہدہ لکھیں')},
    {to: '/prep' as const, label: t('Prep card', 'Tayyari card', 'تیاری کارڈ')},
    {to: '/clinics' as const, label: t('Find a clinic', 'Clinic dhoondein', 'کلینک تلاش کریں')},
    {to: '/about' as const, label: t('How it works', 'Yeh kaise kaam karta hai', 'یہ کیسے کام کرتا ہے')},
  ];
  const menu = pages.filter(page => page.to !== '/prep');
  const steps = [
    {to: '/observation' as const, label: t('Write your observation', 'Apni observation likhein', 'اپنا مشاہدہ لکھیں')},
    {to: '/prep' as const, label: t('Doctor visit prep card', 'Doctor visit ka tayyari card', 'ڈاکٹر سے ملاقات کا تیاری کارڈ')},
  ];
  const stepIndex = steps.findIndex(step => step.to === path);
  const languages = [{id: 'roman', label: 'Roman Urdu'}, {id: 'ur', label: 'اردو'}, {id: 'en', label: 'English'}] as const;
  return (
    <div className="app-shell" dir={language === 'ur' ? 'rtl' : 'ltr'}>
      <header className="site-header no-print">
        <div className="wrap header-inner">
          <Link to="/" className="brand" aria-label={t('Blind Spot home', 'Blind Spot main safha', 'بلائنڈ اسپاٹ مرکزی صفحہ')}><BrandLogo/></Link>
          <nav className="main-nav" aria-label={t('Main menu', 'Main menu', 'مرکزی مینو')}>
            {menu.map(page => <Link key={page.to} to={page.to} activeOptions={{exact: true}}>{page.label}</Link>)}
          </nav>
          <div className="language-switch" role="group" aria-label={t('Choose language', 'Zaban chunein', 'زبان منتخب کریں')}>
            <Globe size={17}/>
            {languages.map(l => <button key={l.id} type="button" onClick={() => setLanguage(l.id)} aria-pressed={language === l.id} disabled={!hydrated}>{l.label}</button>)}
          </div>
        </div>
      </header>
      <SafetyNotice/>
      {hasUrgentWords(note) && (urgentSeen || (path !== '/observation' && path !== '/prep')) && (
        <div role="alert" className="emergency-alert">
          <TriangleAlert size={25}/>
          <div className="emergency-content">
            <p>{localize(emergency, language)}</p>
            <div className="emergency-calls no-print">
              {emergencyContacts.map(contact => (
                <a key={contact.number} href={contact.href} className="emergency-call"><Phone size={17}/><span>{t('Call', 'Call karein', 'کال کریں')} {localize(contact.name, language)} · <bdi dir="ltr">{contact.number}</bdi></span></a>
              ))}
            </div>
            <p className="emergency-call-help">{t('Tap to open your phone’s dialer. Coverage varies by area; Blind Spot cannot confirm availability or connect a call. If a number does not connect, seek the nearest emergency department without delay.', 'Phone ka dialer kholnay ke liye tap karein. Service har ilaqay mein mukhtalif ho sakti hai; Blind Spot availability ki tasdeeq ya call connect nahi kar sakta. Number na milay to baghair dair qareebi emergency department jayein.', 'فون کا ڈائلر کھولنے کے لیے دبائیں۔ خدمت علاقے کے لحاظ سے مختلف ہو سکتی ہے؛ بلائنڈ اسپاٹ دستیابی کی تصدیق یا کال ملانے کی ضمانت نہیں دیتا۔ نمبر نہ ملے تو بلا تاخیر قریب ترین ہنگامی شعبے جائیں۔')}</p>
            <a className="emergency-source no-print" href={emergencyContactsSource} target="_blank" rel="noreferrer">{t('Number source: Commissioner Karachi', 'Numbers ka source: Commissioner Karachi', 'نمبروں کا ماخذ: کمشنر کراچی')}<ArrowUpRight size={13}/></a>
          </div>
        </div>
      )}
      {stepIndex >= 0 && (
        <nav className="step-nav no-print" aria-label={t('Your preparation steps', 'Tayyari ke marahil', 'تیاری کے مراحل')}>
          <div className="wrap">
            {steps.map((step, i) => (
              <Link key={step.to} to={step.to} className={i === stepIndex ? 'step-link active' : 'step-link'} aria-current={i === stepIndex ? 'step' : undefined}>
                <span className="step-number">{stepIndex > i ? <Check size={14}/> : i + 1}</span><span>{step.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
      {children}
      <footer className="site-footer no-print">
        <section className="emergency-band" aria-labelledby="emergency-heading">
          <div className="wrap">
            <div className="emergency-intro">
              <RetroPhone/>
              <h2 id="emergency-heading">{t('Emergency numbers', 'Emergency numbers', 'ایمرجنسی نمبر')}</h2>
              <p>{t('Non-diagnostic prototype. Emergency coverage varies by area.', 'Yeh non-diagnostic prototype hai. Emergency service har ilaqay mein mukhtalif ho sakti hai.', 'یہ غیر تشخیصی نمونہ ہے۔ ایمرجنسی خدمت ہر علاقے میں مختلف ہو سکتی ہے۔')}</p>
              <a href={emergencyContactsSource} target="_blank" rel="noreferrer">{t('Number source: Commissioner Karachi', 'Numbers ka source: Commissioner Karachi', 'نمبروں کا ماخذ: کمشنر کراچی')}<ArrowUpRight size={13}/></a>
            </div>
            <div className="emergency-numbers">
              {emergencyContacts.map(contact => (
                <a key={contact.number} href={contact.href} className="emergency-number">
                  <small>{localize(contact.name, language)}</small>
                  <strong><bdi dir="ltr">{contact.number}</bdi><span><Phone size={16}/></span></strong>
                </a>
              ))}
            </div>
          </div>
        </section>
        <div className="footer-main">
          <div className="wrap footer-grid">
            <div className="footer-about">
              <Link to="/" className="footer-brand" aria-label={t('Blind Spot home', 'Blind Spot main safha', 'بلائنڈ اسپاٹ مرکزی صفحہ')}><BrandLogo compact/></Link>
              <p>{t('Made for caregivers. Built for clearer conversations.', 'Caregivers ke liye banaya gaya, behtar baat cheet ke liye.', 'نگہداشت کرنے والوں کے لیے بنایا گیا، واضح گفتگو کے لیے۔')}</p>
              <p className="footer-privacy"><LockKeyhole size={15}/><span>{t('Private by design · No login · Typed notes are never uploaded', 'Raazdari sab se pehle · Login ki zaroorat nahi · Type kiye hue notes upload nahi hotay', 'رازداری سب سے پہلے · لاگ اِن کی ضرورت نہیں · ٹائپ کیے ہوئے نوٹس اپ لوڈ نہیں ہوتے')}</span></p>
            </div>
            <div>
              <h3>{t('Pages', 'Safhaat', 'صفحات')}</h3>
              <div className="footer-links">{pages.map(page => <Link key={page.to} to={page.to}>{page.label}</Link>)}</div>
            </div>
            <div>
              <h3>{t('Public sources', 'Awami sources', 'عوامی ذرائع')}</h3>
              <div className="footer-links">
                <a href={sourceUrl} target="_blank" rel="noreferrer">{t('National Nutrition Survey 2018, Key Findings Report', 'National Nutrition Survey 2018, Key Findings Report', 'قومی غذائی سروے ۲۰۱۸، کلیدی نتائج رپورٹ')}<ArrowUpRight size={13}/></a>
                <a href={headlineSourceUrl} target="_blank" rel="noreferrer">{t('UNICEF Pakistan press release, 10 June 2019', 'UNICEF Pakistan press release, 10 June 2019', 'یونیسف پاکستان پریس ریلیز، ۱۰ جون ۲۰۱۹')}<ArrowUpRight size={13}/></a>
                <a href={whoRareUrl} target="_blank" rel="noreferrer">{t('World Health Organization on the rare diseases resolution, 24 May 2025', 'World Health Organization, nayaab bimariyon ki qarardad par, 24 May 2025', 'عالمی ادارۂ صحت، نایاب بیماریوں کی قرارداد پر، ۲۴ مئی ۲۰۲۵')}<ArrowUpRight size={13}/></a>
                <a href={eurordisRareUrl} target="_blank" rel="noreferrer">{t('EURORDIS and Orphanet rare-disease figures, 2019', 'EURORDIS aur Orphanet ke adad o shumar, 2019', 'یورورڈس اور آرفانیٹ کے اعداد و شمار، ۲۰۱۹')}<ArrowUpRight size={13}/></a>
                <a href={dawnRegistryUrl} target="_blank" rel="noreferrer">{t('Dawn, “Diseases with no name”, 16 August 2026', 'Dawn, “Diseases with no name”, 16 August 2026', 'ڈان، ”Diseases with no name“، ۱۶ اگست ۲۰۲۶')}<ArrowUpRight size={13}/></a>
              </div>
            </div>
          </div>
          <div className="wrap footer-bottom">
            <span>{t('Photos are illustrations made for this app, not real patients.', 'Tasaveer is app ke liye banayi gayi misaalein hain, asal mareez nahi.', 'تصاویر اس ایپ کے لیے بنائی گئی مثالیں ہیں، اصل مریض نہیں۔')}</span>
          </div>
          <div className="footer-legal">
            <div className="wrap footer-legal-inner">
              <Link to="/privacy">{t('Privacy Policy', 'Privacy Policy', 'رازداری کی پالیسی')}</Link>
              <Link to="/" className="footer-brand" aria-label={t('Blind Spot home', 'Blind Spot main safha', 'بلائنڈ اسپاٹ مرکزی صفحہ')}><BrandLogo compact/></Link>
              <span>{t('Copyright © 2026 Blind Spot. All rights reserved.', 'Copyright © 2026 Blind Spot. Tamam huqooq mehfooz hain.', 'کاپی رائٹ © ۲۰۲۶ بلائنڈ اسپاٹ۔ جملہ حقوق محفوظ ہیں۔')}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
