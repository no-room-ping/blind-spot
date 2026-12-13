import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CircleHelp, MessageCircleQuestion, SkipForward } from 'lucide-react';
import { SpellSuggest } from '@/components/blind-spot/spell-suggest';
import { useBlindSpot } from '@/components/blind-spot/shell';
import { ANSWER_MAX, answerText, localize, notAnswered, type FollowUp } from '@/lib/blind-spot';

// One neutral question at a time. Every question can be answered, marked "I don't know" or skipped.
export function FollowUps({questions}: {questions: FollowUp[]}) {
  const {t, language, answers, setAnswer} = useBlindSpot();
  const [position, setPosition] = useState(0);
  const [draft, setDraft] = useState('');
  const index = Math.min(position, questions.length);
  const current = questions[index];
  function go(to: number) {
    const next = questions[to];
    const saved = next ? answers[next.id] : undefined;
    setDraft(saved?.kind === 'text' ? saved.text : '');
    setPosition(to);
  }
  if (!current) {
    return (
      <div className="followup">
        <p className="followup-progress"><Check size={16}/>{t('All questions done. You can change any answer.', 'Tamam sawalat mukammal. Aap koi bhi jawab badal saktay hain.', 'تمام سوالات مکمل۔ آپ کوئی بھی جواب بدل سکتے ہیں۔')}</p>
        <ul className="followup-review">
          {questions.map((item, i) => (
            <li key={item.id}>
              <span><small>{item.phrase ? `“${item.phrase}”` : localize(item.label, language)}</small><strong>{answerText(item, answers[item.id], language) ?? localize(notAnswered, language)}</strong></span>
              <button type="button" onClick={() => go(i)}>{t('Change', 'Badlein', 'بدلیں')}</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  const saved = answers[current.id];
  const next = () => go(index + 1);
  return (
    <div className="followup">
      <p className="followup-progress"><MessageCircleQuestion size={16}/>{t('Question', 'Sawal', 'سوال')} <bdi>{index + 1}</bdi> {t('of', 'mein se', 'میں سے')} <bdi>{questions.length}</bdi></p>
      <div className="followup-track" aria-hidden="true">{questions.map((item, i) => <span key={item.id} className={i < index ? 'done' : i === index ? 'now' : ''}/>)}</div>
      {current.phrase && <span className="ambiguous-flag">{t('Unclear phrase · kept exactly as you wrote it', 'Ghair wazeh jumla · bilkul waisa hi rakha jaisa aap ne likha', 'غیر واضح جملہ · بالکل ویسا ہی رکھا جیسا آپ نے لکھا')}</span>}
      <h3 id={`followup-${current.id}`}>{localize(current.question, language)}</h3>
      {current.hint && <p className="followup-hint">{localize(current.hint, language)}</p>}
      {current.options ? (
        <div className="choice-chips" role="group" aria-labelledby={`followup-${current.id}`}>
          {current.options.map((option, i) => {
            const chosen = saved?.kind === 'choice' && saved.index === i;
            return <button key={i} type="button" aria-pressed={chosen} className={chosen ? 'selected' : ''} onClick={() => { setAnswer(current.id, {kind: 'choice', index: i}); next(); }}>{localize(option, language)}</button>;
          })}
        </div>
      ) : (
        <div className="followup-input">
          <input type="text" aria-labelledby={`followup-${current.id}`} value={draft} maxLength={ANSWER_MAX} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); if (draft.trim()) { setAnswer(current.id, {kind: 'text', text: draft.trim()}); next(); } } }} placeholder={current.placeholder ? localize(current.placeholder, language) : undefined} dir="auto"/>
          <button type="button" className="secondary-button" disabled={!draft.trim()} onClick={() => { setAnswer(current.id, {kind: 'text', text: draft.trim()}); next(); }}>{t('Save answer', 'Jawab save karein', 'جواب محفوظ کریں')}<ArrowRight size={16} className="flip-rtl"/></button>
        </div>
      )}
      {!current.options && <SpellSuggest text={draft} onChange={setDraft}/>}
      <div className="followup-actions">
        {index > 0 && <button type="button" onClick={() => go(index - 1)}><ArrowLeft size={15} className="flip-rtl"/>{t('Back', 'Peechay', 'پیچھے')}</button>}
        <button type="button" className={saved?.kind === 'unknown' ? 'selected' : ''} aria-pressed={saved?.kind === 'unknown'} onClick={() => { setAnswer(current.id, {kind: 'unknown'}); next(); }}><CircleHelp size={15}/>{t('I don’t know', 'Mujhe maloom nahi', 'مجھے معلوم نہیں')}</button>
        <button type="button" onClick={() => { setAnswer(current.id, {kind: 'skip'}); next(); }}><SkipForward size={15} className="flip-rtl"/>{t('Skip', 'Chhor dein', 'چھوڑ دیں')}</button>
      </div>
    </div>
  );
}
