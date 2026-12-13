import { useEffect, useState } from 'react';
import { Users, Volume2, Square } from 'lucide-react';
import { useBlindSpot } from '@/components/blind-spot/shell';
import { localize, type Language } from '@/lib/blind-spot';
import { familyRoles } from '@/lib/visit-kit';
import { createHandoffCard, type PrepInput } from '@/lib/prep-summary';

const languages: {id: Language; name: string; voice: string | null}[] = [{id: 'roman', name: 'Roman Urdu', voice: null}, {id: 'ur', name: 'اردو', voice: 'ur'}, {id: 'en', name: 'English', voice: 'en'}];

// Who noticed the difficulty and who is going to the clinic, and a large-print card for that person to show or read out.
export function HandoffPanel({input}: {input: PrepInput}) {
  const {t, language, observedBy, setObservedBy, broughtBy, setBroughtBy} = useBlindSpot();
  const [open, setOpen] = useState(false);
  const [cardLanguage, setCardLanguage] = useState<Language>(language);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => { setCardLanguage(language); }, [language]);
  // Only voices that live on this device are used, so the words are never sent away to be read.
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const load = () => setVoices(window.speechSynthesis.getVoices().filter(voice => voice.localService));
    load(); window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => { window.speechSynthesis.removeEventListener('voiceschanged', load); window.speechSynthesis.cancel(); };
  }, []);
  const lines = createHandoffCard({...input, observedBy, broughtBy}, cardLanguage);
  const code = languages.find(item => item.id === cardLanguage)?.voice ?? null;
  const voice = code ? voices.find(item => item.lang.toLowerCase().startsWith(code)) : undefined;
  function readAloud() {
    if (!voice) return;
    if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); return; }
    const speech = new SpeechSynthesisUtterance(lines.join('. '));
    speech.voice = voice; speech.lang = voice.lang; speech.rate = 0.85;
    speech.onend = () => setSpeaking(false); speech.onerror = () => setSpeaking(false);
    setSpeaking(true); window.speechSynthesis.speak(speech);
  }
  const chips = (value: number | null, set: (v: number) => void) => <div className="choice-chips">{familyRoles.map((role, i) => <button key={i} type="button" aria-pressed={value === i} className={value === i ? 'selected' : ''} onClick={() => set(i)}>{localize(role, language)}</button>)}</div>;
  return (
    <section className="handoff" aria-labelledby="handoff-title">
      <div className="handoff-pick no-print">
        <div className="handoff-head"><Users size={24} aria-hidden="true"/><div><h2 id="handoff-title">{t('Who noticed it, and who is going to the clinic?','Kis ne notice kiya, aur clinic kaun ja raha hai?','کس نے محسوس کیا، اور کلینک کون جا رہا ہے؟')}</h2><p>{t('The person in the clinic room is often not the one who noticed the difficulty. Choose both, so nobody has to guess an answer.','Clinic ke kamray mein aksar woh shakhs nahi hota jis ne mushkil notice ki. Dono chunein, taake kisi ko jawab ka andaza na lagana pare.','کلینک کے کمرے میں اکثر وہ شخص نہیں ہوتا جس نے مشکل محسوس کی۔ دونوں چنیں، تاکہ کسی کو جواب کا اندازہ نہ لگانا پڑے۔')}</p></div></div>
        <div className="handoff-fields"><fieldset><legend>{t('Who first noticed the child’s difficulty?','Bachay ki mushkil sab se pehle kis ne notice ki?','بچے کی مشکل سب سے پہلے کس نے محسوس کی؟')}</legend>{chips(observedBy, setObservedBy)}</fieldset>
        <fieldset><legend>{t('Who will take the child to the clinic?','Bachay ko clinic kaun le kar jayega?','بچے کو کلینک کون لے کر جائے گا؟')}</legend>{chips(broughtBy, setBroughtBy)}</fieldset></div>
        <button type="button" className="primary-button" aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? t('Hide handoff card','Handoff card chhupayein','ہینڈ آف کارڈ چھپائیں') : t('Show large-print handoff card','Baray huroof wala handoff card dikhayein','بڑے حروف والا ہینڈ آف کارڈ دکھائیں')}</button>
      </div>
      {open && <div className="handoff-card">
        <div className="handoff-tools no-print">
          <div className="handoff-languages" role="group" aria-label={t('Handoff card language','Handoff card ki zaban','ہینڈ آف کارڈ کی زبان')}>{languages.map(item => <button key={item.id} type="button" aria-pressed={cardLanguage === item.id} onClick={() => { window.speechSynthesis?.cancel(); setSpeaking(false); setCardLanguage(item.id); }}>{item.name}</button>)}</div>
          {voice ? <button type="button" className="secondary-button" onClick={readAloud}>{speaking ? <Square size={17}/> : <Volume2 size={17}/>}{speaking ? t('Stop reading','Parhna rokein','پڑھنا روکیں') : t('Read aloud','Parh kar sunayein','پڑھ کر سنائیں')}</button> : <small>{t('This device has no built-in voice for this language, so the card is written in short lines to read out yourself.','Is device mein is zaban ki apni awaz nahi hai, is liye card chhoti lines mein likha hai taake aap khud parh kar suna sakein.','اس آلے میں اس زبان کی اپنی آواز نہیں ہے، اس لیے کارڈ چھوٹی سطروں میں لکھا ہے تاکہ آپ خود پڑھ کر سنا سکیں۔')}</small>}
        </div>
        <div className="handoff-lines" dir={cardLanguage === 'ur' ? 'rtl' : 'ltr'} lang={cardLanguage === 'en' ? 'en' : 'ur'}>
          {lines.map((line, i) => i === 0 ? <p key={i} className="handoff-who">{line}</p> : <p key={i} dir="auto">{line}</p>)}
        </div>
        <span className="handoff-tag"><span className="status-dot"/>{localize(['Pending clinical review','Clinical review baqi hai','طبی جائزہ باقی ہے'], cardLanguage)}</span>
      </div>}
    </section>
  );
}
