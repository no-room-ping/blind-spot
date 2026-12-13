import { describe, expect, it } from 'vitest';
import { createPrepSummary, whatsappUrl } from '@/lib/prep-summary';
import { emergency, localize, safety, topics, type Language } from '@/lib/blind-spot';

describe('Private prep exports', () => {
  it('preserves the caregiver’s exact observation, timeline and prior skill', () => {
    const note = '  My child needs help dressing.\nMy own words!  ';
    const text = createPrepSummary({language:'en',note,category:'selfcare',history:0,timeline:1});
    expect(text).toContain(`Observation: ${note}\n\n`);
    expect(text).toContain('First noticed: Weeks ago');
    expect(text).toContain('Prior skill: Yes');
    expect(text).toContain('Topic: Daily Self-Care');
  });
  it.each<Language>(['en','roman','ur'])('keeps safety notices and urgent warning in %s exports', language => {
    const text = createPrepSummary({language,note:'breathing',category:'auto',history:null,timeline:null});
    expect(text).toContain(localize(safety,language));
    expect(text).toContain(localize(emergency,language));
  });
  it.each<[Language,string]>([['en','Child’s age: 3 years'],['roman','Bachay ki umar: 3 saal'],['ur','بچے کی عمر: ۳ سال']])('puts the chosen age on the card in %s', (language, line) => {
    expect(createPrepSummary({language,note:'My words',category:'auto',history:null,timeline:null,age:3})).toContain(line);
    expect(createQrText({language,note:'My words',category:'auto',history:null,timeline:null,age:3})).toContain(line);
  });
  it('marks the age as not specified when the caregiver skips it', () => {
    expect(createPrepSummary({language:'en',note:'My words',category:'auto',history:null,timeline:null})).toContain('Child’s age: Not specified');
  });
  it('uses unspecified history and general questions for unmatched notes', () => {
    const text = createPrepSummary({language:'en',note:'Something changed.',category:'auto',history:null,timeline:null});
    expect(text).toContain('Prior skill: Not specified');
    expect(text).toContain('Topic: General observation');
    expect(text).toContain('Pending clinical review');
  });
  it('opens WhatsApp without private data or a message query', () => {
    const url = new URL(whatsappUrl);
    expect(url.href).toBe('https://wa.me/');
    expect(url.search).toBe('');
  });
  it.each(topics.filter(topic=>topic.sample))('exports the selected $id questions without clinical inference', topic => {
    const text = createPrepSummary({language:'ur',note:'My exact observation',category:topic.id,history:null,timeline:null});
    expect(text).toContain(topic.title[2]);
    for (const question of topic.questions) expect(text).toContain(question[2]);
  });
});
import { createQrText, QR_MAX_BYTES } from '@/lib/prep-summary';
describe('QR handoff', () => {
  it.each<Language>(['en','roman','ur'])('carries the exact observation and the topic questions as plain text in %s', language => {
    const note = 'Mera bacha bathney mein mushkil mehsoos karta hai.';
    const text = createQrText({language,note,category:'motor',history:0,timeline:1});
    expect(text).toContain(note);
    for (const question of topics[0]!.questions) expect(text).toContain(localize(question,language));
    expect(text).not.toMatch(/https?:\/\//);
    expect(new TextEncoder().encode(text ?? '').length).toBeLessThanOrEqual(QR_MAX_BYTES);
  });
  it('keeps an urgent warning in the QR text', () => {
    expect(createQrText({language:'en',note:'breathing',category:'auto',history:null,timeline:null})).toContain('seek emergency care');
  });
  it('refuses a note too long to scan instead of cutting it', () => {
    expect(createQrText({language:'ur',note:'میرا بچہ '.repeat(300),category:'auto',history:null,timeline:null})).toBeNull();
  });
});
import { findAmbiguous, isOutOfScope, matchTopic, intakeQuestions } from '@/lib/blind-spot';
describe('Doctor questions on the prep card', () => {
  const base = {language:'en' as const, note:'My words', category:'auto' as const, history:null, timeline:null};
  it('asks about allergies, medicines, earlier check-ups, weight and sleep', () => {
    expect(intakeQuestions.map(item => item.id)).toEqual(['allergies','medicines','checkups','weight','sleep']);
  });
  it('lists answers as reported and everything else as unknown, inventing nothing', () => {
    const text = createPrepSummary({...base, answers:{allergies:{kind:'text',text:'Peanuts'}, weight:{kind:'unknown'}, sleep:{kind:'choice',index:3}, medicines:{kind:'skip'}}});
    expect(text).toContain('Reported by the caregiver\n• Allergies: Peanuts\n• Sleep: Wakes up often at night');
    expect(text).toContain('Unknown or not answered\n• Current medicines: Not answered\n• Earlier check-ups or tests: Not answered\n• Weight: Caregiver does not know');
  });
  it('keeps an unclear phrase as written and never guesses a topic from it', () => {
    const note = 'Bachay ki gardan ka karaka nikal gaya';
    expect(findAmbiguous(note)[0]?.phrase).toBe('karaka nikal gaya');
    const open = createPrepSummary({...base, note});
    expect(open).toContain('Phrase kept as written: “karaka nikal gaya” — Caregiver’s meaning: Not clarified');
    expect(findAmbiguous(note)[0]?.question[0]).not.toMatch(/neck|press|bend|try/i);
    expect(createPrepSummary({...base, note, answers:{'phrase:karaka':{kind:'choice',index:0}}})).toContain('Caregiver’s meaning: I heard a cracking or popping sound');
    expect(matchTopic('Bachay ko nazar lag gayi', 'auto')).toBeUndefined();
  });
  it('returns an out-of-scope notice for a short common illness instead of a topic', () => {
    const note = '3 days of fever and cough';
    expect(isOutOfScope(note, 'auto')).toBe(true);
    expect(matchTopic(note, 'auto')).toBeUndefined();
    expect(createPrepSummary({...base, note})).toContain('Topic: Outside what Blind Spot covers');
    expect(isOutOfScope('Teen din se bukhar aur khansi hai', 'auto')).toBe(true);
    expect(isOutOfScope('My child cannot sit without support', 'auto')).toBe(false);
  });
});
import { createOpeningWords, createClinicEnglish } from '@/lib/prep-summary';
describe('Words for the doctor', () => {
  it('builds opening words only from the caregiver’s note and choices', () => {
    const lines = createOpeningWords({language:'en',note:'My child cannot sit without support.',category:'motor',history:0,timeline:1,age:2});
    expect(lines[0]).toContain('“My child cannot sit without support.”');
    expect(lines).toContain('My child’s age: 2 years');
    expect(lines).toContain('I first noticed this: Weeks ago');
    expect(lines).toContain('I would like to talk about: Motor & Sitting');
    expect(createOpeningWords({language:'en',note:'Something',category:'auto',history:null,timeline:null})).toHaveLength(2);
  });
  it('gives the clinic the fixed choices in English when the card is in Urdu', () => {
    expect(createClinicEnglish({language:'ur',note:'x',category:'vision',history:null,timeline:2,age:3})).toBe('Topic: Vision & Eye Tracking · Child’s age: 3 years · First noticed: Months ago · Could do this before: Not specified');
    expect(createClinicEnglish({language:'en',note:'x',category:'vision',history:null,timeline:2})).toBeNull();
  });
});
import { createHandoffCard, createHandoffLine, createQuickView } from '@/lib/prep-summary';
import { familyRoles, readinessItems } from '@/lib/visit-kit';
describe('Handoff, doctor view and visit checklist', () => {
  const base = {language:'en' as const, note:'My child cannot sit without support.', category:'motor' as const, history:0, timeline:1, age:2};
  it('states who observed and who brought the child, on the card and in every export', () => {
    expect(createHandoffLine({...base, observedBy:0, broughtBy:3}, 'en')).toBe('Observed by: Mother | Brought by: Uncle or aunt');
    expect(createPrepSummary({...base, observedBy:0, broughtBy:3})).toContain('Observed by: Mother | Brought by: Uncle or aunt');
    expect(createQrText({...base, observedBy:0, broughtBy:3})).toContain('Observed by: Mother | Brought by: Uncle or aunt');
    expect(createHandoffLine(base, 'en')).toBeNull();
    expect(createPrepSummary(base)).not.toContain('Observed by');
  });
  it.each<Language>(['roman','ur'])('gives the handoff card in %s with the note unchanged and a warning not to guess', language => {
    const lines = createHandoffCard({...base, observedBy:0, broughtBy:3}, language);
    expect(lines[0]).toContain(familyRoles[0]![language === 'roman' ? 1 : 2]);
    expect(lines[0]).toContain(familyRoles[3]![language === 'roman' ? 1 : 2]);
    expect(lines).toContain('“My child cannot sit without support.”');
    expect(lines.join(' ')).toMatch(language === 'roman' ? /andazay ko jawab na samjhein/ : /اندازے کو جواب نہ سمجھیں/);
  });
  it('drops the do-not-guess line when the observer is the one in the room', () => {
    expect(createHandoffCard({...base, observedBy:0, broughtBy:0}, 'en').join(' ')).not.toContain('guess');
    expect(createHandoffCard({...base, observedBy:0, broughtBy:3}, 'en').join(' ')).toContain('do not take my guess as an answer');
  });
  it('limits the 30-second view to the observation, duration, prior skill and three questions', () => {
    const view = createQuickView(base);
    expect(view.observation).toBe(base.note);
    expect(view.duration).toBe('Weeks ago');
    expect(view.prior).toBe('Yes');
    expect(view.questions).toHaveLength(3);
    expect(view.questions[1]).toBe(lostSkillQuestion[0]);
    expect(createQuickView({...base, history:1}).questions).toEqual(topics[0]!.questions.slice(0, 3).map(q => q[0]));
    expect(createQuickView({...base, history:null, timeline:null}).prior).toBe('Not specified');
  });
  it.each([['Uska bazu akar gaya hai','akar gaya'],['Woh doosray bachon se peechay reh gaya','peechay reh gaya'],['Taangein dheeli si hain','dheeli'],['Woh tiktiki bandh leta hai','tiktiki'],['اس کا بازو اکڑ گیا','اکڑ گیا']])('keeps the local phrase in "%s" as written, gives neutral English and guesses no topic', (note, phrase) => {
    const found = findAmbiguous(note)[0];
    expect(found?.phrase).toBe(phrase);
    expect(found?.english).toMatch(/^Literally “/);
    expect(found?.english).not.toMatch(/diagnos|disease|disorder|syndrome|palsy|autism|seizure/i);
    expect(matchTopic(note, 'auto')).toBeUndefined();
    expect(createPrepSummary({...base, note, category:'auto'})).toContain(`“${phrase}” — Caregiver’s meaning: Not clarified`);
    expect(createPrepSummary({...base, note, category:'auto'})).toContain('For the specialist (English): Literally “');
  });
  it('does not treat "school se aakar" as a stiffness phrase', () => expect(findAmbiguous('Woh school se aakar so jata hai')).toEqual([]));
  it('lists the vaccination card, discharge note and short video, and never asks to make the child repeat anything', () => {
    expect(readinessItems.map(item => item.id)).toEqual(expect.arrayContaining(['epi','birth','video']));
    expect(readinessItems.find(item => item.id === 'video')?.detail[0]).toContain('Never make your child do it for the camera');
    for (const item of readinessItems) for (const text of [...item.title, ...item.detail]) expect(text.trim().length).toBeGreaterThan(0);
  });
});

import { createDoctorQuestions } from '@/lib/prep-summary';
import { followUpQuestions, generalQuestions, lostSkillQuestion, notAnswered } from '@/lib/blind-spot';
describe('Questions for the doctor', () => {
  const q = {language:'en' as const, note:'My child cannot sit without support.', category:'auto' as const, timeline:null};
  it('ends every topic with what happens next, when to worry and when to return', () => {
    for (const topic of topics) expect(topic.questions.slice(-3)).toEqual(followUpQuestions);
    expect(generalQuestions.slice(-3)).toEqual(followUpQuestions);
  });
  it('asks about a lost skill only when the caregiver said the child could do this before', () => {
    expect(createDoctorQuestions({...q, history:0})).toContain(lostSkillQuestion);
    expect(createDoctorQuestions({...q, history:1})).not.toContain(lostSkillQuestion);
    expect(createDoctorQuestions({...q, history:null})).not.toContain(lostSkillQuestion);
  });
  it('gives general questions, not a topic\'s, for a short common illness', () => {
    expect(createDoctorQuestions({...q, note:'2-3 din se bukhar aur khansi', category:'motor', history:null})).toEqual(generalQuestions);
  });
});

describe('Caregiver notes after the visit and unknowns in the 30-second view', () => {
  const base = {language:'en' as const, note:'My child cannot sit without support.', category:'motor' as const, history:0, timeline:1, age:2};
  const label = 'Caregiver’s own notes after visit (not an official medical record or diagnosis)';
  it('adds the notes to the card text under the fixed label, exactly as written, with Pending clinical review', () => {
    const text = createPrepSummary({...base, visitNotes:'Bring the vaccination card next time.'});
    expect(text).toContain(`${label}:\nBring the vaccination card next time.\nPending clinical review`);
  });
  it('leaves the notes section out when nothing was written, and never puts the notes in the QR', () => {
    expect(createPrepSummary(base)).not.toContain(label);
    expect(createPrepSummary({...base, visitNotes:'   '})).not.toContain(label);
    expect(createQrText({...base, visitNotes:'Bring the vaccination card next time.'})).not.toContain('vaccination card next time');
  });
  it('lists unanswered and unknown health details in the 30-second view, and drops the ones that were answered', () => {
    const first = intakeQuestions[0]!;
    expect(createQuickView(base).unknowns).toHaveLength(intakeQuestions.length);
    expect(createQuickView(base).unknowns[0]).toBe(`${first.label[0]}: ${notAnswered[0]}`);
    expect(createQuickView({...base, answers:{[first.id]:{kind:'unknown'}}}).unknowns).toHaveLength(intakeQuestions.length);
    const answered = createQuickView({...base, answers:{[first.id]:{kind:'text', text:'Penicillin'}}}).unknowns;
    expect(answered).toHaveLength(intakeQuestions.length - 1);
    expect(answered.join(' ')).not.toContain('Penicillin');
  });
});
