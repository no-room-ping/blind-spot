import { useEffect, useState } from 'react';
import { Users, Volume2, Square, Download } from 'lucide-react';
import { readAloudText } from '@/lib/read-aloud';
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
  const [clip, setClip] = useState<{key: string; url: string} | null>(null);
  const [making, setMaking] = useState(false);
  const [failed, setFailed] = useState(false);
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
  // The realistic voice: made online once, then kept in this tab's memory so it replays with no internet.
  const text = readAloudText(lines);
  const clipKey = `${cardLanguage}|${text ?? ''}`;
  const ready = clip?.key === clipKey;
  useEffect(() => () => { if (clip) URL.revokeObjectURL(clip.url); }, [clip]);
  async function makeVoice() {
    if (!text || making) return;
    setMaking(true); setFailed(false);
    try {
      const response = await fetch('/api/read-aloud', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({language: cardLanguage, text})});
      if (!response.ok) throw new Error('unavailable');
      const url = URL.createObjectURL(await response.blob());
      setClip({key: clipKey, url});
    } catch { setFailed(true); }
    setMaking(false);
  }
  function readOnDevice() {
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
          <div className="handoff-voice">
            {ready && clip ? <>
              <audio controls autoPlay src={clip.url} aria-label={t('Card read aloud','Card ki awaz','کارڈ کی آواز')}/>
              <a className="secondary-button" href={clip.url} download="blind-spot-handoff.wav"><Download size={17}/>{t('Save audio to this device','Awaz is device par save karein','آواز اس آلے پر محفوظ کریں')}</a>
            </> : <button type="button" className="secondary-button" onClick={makeVoice} disabled={!text || making}><Volume2 size={17}/>{making ? t('Making the voice…','Awaz ban rahi hai…','آواز بن رہی ہے…') : t('Read aloud in a calm voice','Narm awaz mein parh kar sunayein','نرم آواز میں پڑھ کر سنائیں')}</button>}
            {!ready && voice && <button type="button" className="text-link" onClick={readOnDevice}>{speaking ? <Square size={15}/> : null}{speaking ? t('Stop reading','Parhna rokein','پڑھنا روکیں') : t('Use this device’s own voice instead (nothing is sent)','Is device ki apni awaz istemal karein (kuch nahi bheja jata)','اس آلے کی اپنی آواز استعمال کریں (کچھ نہیں بھیجا جاتا)')}</button>}
            {failed && <small role="status">{t('The voice could not be made. Check your internet and try again, or read the short lines out yourself.','Awaz nahi ban saki. Internet check kar ke dobara koshish karein, ya chhoti lines khud parh kar sunayein.','آواز نہیں بن سکی۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں، یا چھوٹی سطریں خود پڑھ کر سنائیں۔')}</small>}
            {!text && <small role="status">{t('This card is too long for the voice. Please read the lines out yourself.','Yeh card awaz ke liye bohat lamba hai. Lines khud parh kar sunayein.','یہ کارڈ آواز کے لیے بہت لمبا ہے۔ سطریں خود پڑھ کر سنائیں۔')}</small>}
            <small>{ready ? t('This audio is kept only while this page is open and now plays with no internet. Save it to keep it.','Yeh awaz sirf is page ke khulay rehne tak rehti hai aur ab internet ke baghair chalti hai. Rakhne ke liye save kar lein.','یہ آواز صرف اس صفحے کے کھلے رہنے تک رہتی ہے اور اب انٹرنیٹ کے بغیر چلتی ہے۔ رکھنے کے لیے محفوظ کر لیں۔') : t('The calm voice needs internet once: the words on this card leave your device to be turned into speech. They are not stored.','Narm awaz ke liye aik baar internet chahiye: is card ke alfaaz awaz mein badalnay ke liye device se bahar jatay hain. Woh store nahi hotay.','نرم آواز کے لیے ایک بار انٹرنیٹ چاہیے: اس کارڈ کے الفاظ آواز میں بدلنے کے لیے آلے سے باہر جاتے ہیں۔ وہ محفوظ نہیں ہوتے۔')}</small>
          </div>
        </div>
        <div className="handoff-lines" dir={cardLanguage === 'ur' ? 'rtl' : 'ltr'} lang={cardLanguage === 'en' ? 'en' : 'ur'}>
          {lines.map((line, i) => i === 0 ? <p key={i} className="handoff-who">{line}</p> : <p key={i} dir="auto">{line}</p>)}
        </div>
        <span className="handoff-tag"><span className="status-dot"/>{localize(['Pending clinical review','Clinical review baqi hai','طبی جائزہ باقی ہے'], cardLanguage)}</span>
      </div>}
    </section>
  );
}
