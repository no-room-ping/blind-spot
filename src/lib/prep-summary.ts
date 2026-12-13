import { familyRoles } from './visit-kit';
import { lostSkillQuestion, type Localized, translatorNote, conditionLabel, conditionNote, findConditionNames, ageOptions, answerText, ambiguousLabel, emergency, findAmbiguous, intakeQuestions, isOutOfScope, meaningLabel, notAnswered, notClarified, outOfScopeNotice, outOfScopeTitle, reportedHeading, unknownsHeading, type Answers, generalQuestions, generalTitle, hasUrgentWords, historyOptions, localize, matchTopic, safety, shortNotice, shortUrgent, sourceNote, sourceUrl, timelineOptions, type Category, type Language } from './blind-spot';

// No observation is ever included in an external URL.
export const whatsappUrl = 'https://wa.me/';

export type PrepInput = {language: Language; note: string; category: Category; history: number | null; timeline: number | null; age?: number | null; answers?: Answers; observedBy?: number | null; broughtBy?: number | null; visitNotes?: string};
// The fixed label for the caregiver's own after-visit reminders. They are never a record of what the clinic decided.
export const visitNotesLabel: Localized = ['Caregiver’s own notes after visit (not an official medical record or diagnosis)', 'Mulaqat ke baad caregiver ke apne notes (yeh baqaida medical record ya tashkhees nahi)', 'ملاقات کے بعد نگہداشت کرنے والے کے اپنے نوٹس (یہ باضابطہ طبی ریکارڈ یا تشخیص نہیں)'];
export const VISIT_NOTES_MAX = 1000;
// A QR above this size is too dense to scan from a phone screen.
export const QR_MAX_BYTES = 1800;
// Card text for the on-device QR: the same card in compact form, or null when it cannot fit.
export function createQrText(input: PrepInput): string | null {
  const text = createPrepSummary(input, {compact: true});
  return new TextEncoder().encode(text).length > QR_MAX_BYTES ? null : text;
}

export function createPrepSummary(input: PrepInput, options: {compact?: boolean} = {}): string {
  const {language, note, category, history, timeline, age = null, answers = {}} = input;
  const t = (en: string, roman: string, ur: string) => localize([en, roman, ur], language);
  const topic = matchTopic(note, category);
  const unknown = t('Not specified', 'Nahi bataya', 'نہیں بتایا');
  const prior = history !== null ? historyOptions[history] : undefined;
  const years = age !== null ? ageOptions[age] : undefined;
  const first = timeline !== null ? timelineOptions[timeline] : undefined;
  const outside = isOutOfScope(note, category);
  const phrases = findAmbiguous(note).map(item => `${localize(ambiguousLabel, language)}: “${item.phrase ?? ''}” — ${localize(meaningLabel, language)}: ${answers[item.id]?.kind === 'choice' ? answerText(item, answers[item.id], language) ?? localize(notClarified, language) : localize(notClarified, language)}${options.compact || !item.english ? '' : `\nFor the specialist (English): ${item.english} ${translatorNote}`}`);
  const facts = intakeQuestions.map(item => ({label: localize(item.label, language), kind: answers[item.id]?.kind, text: answerText(item, answers[item.id], language)}));
  const reported = facts.filter(fact => fact.text && fact.kind !== 'unknown').map(fact => `• ${fact.label}: ${fact.text}`);
  const unknowns = facts.filter(fact => !fact.text || fact.kind === 'unknown').map(fact => `• ${fact.label}: ${fact.text ?? localize(notAnswered, language)}`);
  // The QR has little room, so it leaves out questions the caregiver never answered.
  const shortUnknowns = facts.filter(fact => fact.kind === 'unknown').map(fact => `• ${fact.label}: ${fact.text ?? ''}`);
  return [
    `Blind Spot — ${t('Doctor Visit Prep Card', 'Doctor visit ki tayyari', 'ڈاکٹر سے ملاقات کی تیاری')}`,
    `${t('Language', 'Zaban', 'زبان')}: ${language === 'ur' ? 'اردو' : language === 'roman' ? 'Roman Urdu' : 'English'}`,
    ...(createHandoffLine(input, language) ? [createHandoffLine(input, language) ?? ''] : []),
    `${t('Observation', 'Observation', 'مشاہدہ')}: ${note}`,
    `${t('Child’s age', 'Bachay ki umar', 'بچے کی عمر')}: ${years ? localize(years, language) : unknown}`,
    `${t('First noticed', 'Pehli baar notice kiya', 'پہلی بار محسوس کیا')}: ${first ? localize(first, language) : unknown}`,
    `${t('Prior skill', 'Pehle ki salahiyat', 'پہلے کی صلاحیت')}: ${prior ? localize(prior, language) : unknown}`,
    ...phrases,
    ...findConditionNames(note).map(name => `${localize(conditionLabel, language)}: “${name}” — ${localize(conditionNote, language)}`),
    ...(reported.length ? [[localize(reportedHeading, language), ...reported].join('\n')] : []),
    ...(options.compact ? shortUnknowns : [[localize(unknownsHeading, language), ...unknowns].join('\n')]).filter(line => line.length > 0),
    `${t('Topic', 'Topic', 'موضوع')}: ${localize(outside ? outOfScopeTitle : topic?.title ?? generalTitle, language)}`,
    ...(outside ? [localize(outOfScopeNotice, language)] : []),
    t('Pending clinical review', 'Clinical review baqi hai', 'طبی جائزہ باقی ہے'),
    ...(options.compact ? [] : [[localize(openingHeading, language), ...createOpeningWords(input)].join('\n'), ...(createClinicEnglish(input) ? [`For the clinic (English): ${createClinicEnglish(input)}`] : [])]),
    ...createDoctorQuestions(input).map(q => `• ${localize(q, language)}`),
    // After-visit reminders stay out of the QR: that code is for the doctor before and during the visit.
    ...(!options.compact && input.visitNotes?.trim() ? [`${localize(visitNotesLabel, language)}:\n${input.visitNotes.trim()}\n${t('Pending clinical review', 'Clinical review baqi hai', 'طبی جائزہ باقی ہے')}`] : []),
    ...(options.compact ? [localize(shortNotice, language)] : [localize(sourceNote, language), sourceUrl, localize(safety, language)]),
    ...(hasUrgentWords(note) ? [localize(options.compact ? shortUrgent : emergency, language)] : []),
  ].join(options.compact ? '\n' : '\n\n');
}
export const openingHeading: readonly [string, string, string] = ['Words to start with', 'Baat shuru karne ke alfaaz', 'بات شروع کرنے کے الفاظ'];
// Sentences the caregiver can read out or show. Built only from their own note and choices.
export function createOpeningWords(input: PrepInput): string[] {
  const {language, note, category, history, timeline, age = null} = input;
  const t = (en: string, roman: string, ur: string) => localize([en, roman, ur], language);
  const topic = isOutOfScope(note, category) ? undefined : matchTopic(note, category);
  const years = age !== null ? ageOptions[age] : undefined;
  const first = timeline !== null ? timelineOptions[timeline] : undefined;
  const prior = history !== null ? historyOptions[history] : undefined;
  return [
    `${t('I have noticed something about my child and wrote it down in my own words', 'Main ne apne bachay mein kuch notice kiya hai aur usay apne alfaaz mein likha hai', 'میں نے اپنے بچے میں کچھ محسوس کیا ہے اور اسے اپنے الفاظ میں لکھا ہے')}: “${note.trim()}”`,
    ...(years ? [`${t('My child’s age', 'Mere bachay ki umar', 'میرے بچے کی عمر')}: ${localize(years, language)}`] : []),
    ...(first ? [`${t('I first noticed this', 'Yeh pehli baar notice kiya', 'یہ پہلی بار محسوس کیا')}: ${localize(first, language)}`] : []),
    ...(prior ? [`${t('Could my child do this before', 'Kya mera bacha pehle yeh kar sakta tha', 'کیا میرا بچہ پہلے یہ کر سکتا تھا')}: ${localize(prior, language)}`] : []),
    ...(topic ? [`${t('I would like to talk about', 'Main is bare mein baat karna chahta/chahti hoon', 'میں اس بارے میں بات کرنا چاہتا/چاہتی ہوں')}: ${localize(topic.title, language)}`] : []),
    t('Please look at this card with me. My questions are written on it.', 'Meherbani kar ke yeh card mere saath dekhein. Is par mere sawalat likhay hain.', 'براہ کرم یہ کارڈ میرے ساتھ دیکھیں۔ اس پر میرے سوالات لکھے ہیں۔'),
  ];
}
// The same fixed choices in English, so clinic staff can read them whatever language the card is in.
export function createClinicEnglish(input: PrepInput): string | null {
  if (input.language === 'en') return null;
  const {note, category, history, timeline, age = null} = input;
  const topic = isOutOfScope(note, category) ? outOfScopeTitle : matchTopic(note, category)?.title ?? generalTitle;
  const pick = (list: readonly (readonly [string, string, string])[], index: number | null) => (index !== null ? list[index]?.[0] : undefined) ?? 'Not specified';
  return `Topic: ${topic[0]} · Child’s age: ${pick(ageOptions, age)} · First noticed: ${pick(timelineOptions, timeline)} · Could do this before: ${pick(historyOptions, history)}`;
}

// "Observed by: Mother | Brought by: Uncle or aunt" — shown only once the family has chosen at least one of the two.
export function createHandoffLine(input: PrepInput, language: Language): string | null {
  const {observedBy = null, broughtBy = null} = input;
  if (observedBy === null && broughtBy === null) return null;
  const t = (en: string, roman: string, ur: string) => localize([en, roman, ur], language);
  const role = (index: number | null) => { const found = index !== null ? familyRoles[index] : undefined; return found ? localize(found, language) : t('Not specified', 'Nahi bataya', 'نہیں بتایا'); };
  return `${t('Observed by', 'Notice kiya', 'مشاہدہ کرنے والے')}: ${role(observedBy)} | ${t('Brought by', 'Clinic laye', 'کلینک لانے والے')}: ${role(broughtBy)}`;
}
// Large-print lines for the person in the clinic room. They say plainly who saw the difficulty, so nobody has to guess an answer.
export function createHandoffCard(input: PrepInput, language: Language): string[] {
  const {note, history, timeline, age = null, observedBy = null, broughtBy = null} = input;
  const t = (en: string, roman: string, ur: string) => localize([en, roman, ur], language);
  const same = observedBy !== null && observedBy === broughtBy;
  const pick = (list: readonly Localized3[], index: number | null) => { const found = index !== null ? list[index] : undefined; return found ? localize(found, language) : null; };
  const years = pick(ageOptions, age); const first = pick(timelineOptions, timeline); const prior = pick(historyOptions, history);
  return [
    createHandoffLine(input, language) ?? t('Observed by: Not specified | Brought by: Not specified', 'Notice kiya: Nahi bataya | Clinic laye: Nahi bataya', 'مشاہدہ کرنے والے: نہیں بتایا | کلینک لانے والے: نہیں بتایا'),
    same ? t('I noticed this myself and wrote these words:', 'Main ne yeh khud notice kiya aur yeh alfaaz likhay:', 'میں نے یہ خود محسوس کیا اور یہ الفاظ لکھے:') : t('I did not see this myself. The person who noticed it wrote these words:', 'Main ne yeh khud nahi dekha. Jis ne notice kiya, us ne yeh alfaaz likhay:', 'میں نے یہ خود نہیں دیکھا۔ جس نے محسوس کیا، اس نے یہ الفاظ لکھے:'),
    `“${note.trim()}”`,
    ...(years ? [`${t('Child’s age', 'Bachay ki umar', 'بچے کی عمر')}: ${years}`] : []),
    ...(first ? [`${t('First noticed', 'Pehli baar notice kiya', 'پہلی بار محسوس کیا')}: ${first}`] : []),
    ...(prior ? [`${t('Could do this before', 'Pehle kar sakta tha', 'پہلے کر سکتا تھا')}: ${prior}`] : []),
    ...(same ? [] : [t('If something is not written on this card, I may not know it. Please do not take my guess as an answer. I can phone the person who noticed it.', 'Jo baat is card par nahi likhi, woh shayad mujhe maloom na ho. Meherbani kar ke mere andazay ko jawab na samjhein. Main us shakhs ko phone kar sakta/sakti hoon jis ne yeh notice kiya.', 'جو بات اس کارڈ پر نہیں لکھی، وہ شاید مجھے معلوم نہ ہو۔ براہ کرم میرے اندازے کو جواب نہ سمجھیں۔ میں اس شخص کو فون کر سکتا/سکتی ہوں جس نے یہ محسوس کیا۔')]),
    t('Please look at the prep card with me. The questions are written on it.', 'Meherbani kar ke tayyari card mere saath dekhein. Sawalat us par likhay hain.', 'براہ کرم تیاری کارڈ میرے ساتھ دیکھیں۔ سوالات اس پر لکھے ہیں۔'),
  ];
}
type Localized3 = readonly [string, string, string];
// The 30-second doctor view: only what was written or chosen, what is still unknown, plus the first three questions.
export function createQuickView(input: PrepInput) {
  const {language, note, history, timeline, age = null, answers = {}} = input;
  const unknowns = intakeQuestions.map(item => ({label: localize(item.label, language), kind: answers[item.id]?.kind, text: answerText(item, answers[item.id], language)})).filter(fact => !fact.text || fact.kind === 'unknown').map(fact => `${fact.label}: ${fact.text ?? localize(notAnswered, language)}`);
  const unknown = localize(['Not specified', 'Nahi bataya', 'نہیں بتایا'], language);
  const pick = (list: readonly Localized3[], index: number | null) => { const found = index !== null ? list[index] : undefined; return found ? localize(found, language) : unknown; };
  return {observation: note, age: pick(ageOptions, age), duration: pick(timelineOptions, timeline), prior: pick(historyOptions, history), handoff: createHandoffLine(input, language), unknowns, questions: createDoctorQuestions(input).slice(0, 3).map(q => localize(q, language))};
}
// Questions for the doctor: the topic's own, then what happens next. A lost-skill question is added only when the caregiver said the child could do this before.
export function createDoctorQuestions(input: PrepInput): Localized[] {
  const topic = isOutOfScope(input.note, input.category) ? undefined : matchTopic(input.note, input.category);
  const list = topic?.questions ?? generalQuestions;
  return input.history === 0 ? [...list.slice(0, 1), lostSkillQuestion, ...list.slice(1)] : [...list];
}
