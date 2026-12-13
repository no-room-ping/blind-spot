import { useEffect, useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Mic, Square, LoaderCircle } from 'lucide-react';
import { useBlindSpot } from '@/components/blind-spot/shell';
import { transcribeVoiceNote } from '@/lib/voice.functions';
import { appendDictation, voiceSizeProblem, VOICE_MAX_SECONDS } from '@/lib/voice';

type Status = 'idle' | 'recording' | 'sending';
type Problem = 'unsupported' | 'denied' | 'short' | 'long' | 'unavailable' | 'silent' | null;

export function VoiceNote() {
  const { t, language, note, setNote } = useBlindSpot();
  const transcribe = useServerFn(transcribeVoiceNote);
  const [status, setStatus] = useState<Status>('idle');
  const [problem, setProblem] = useState<Problem>(null);
  const [seconds, setSeconds] = useState(0);
  const recorder = useRef<MediaRecorder | null>(null);
  const noteRef = useRef(note); noteRef.current = note;
  const languageRef = useRef(language); languageRef.current = language;

  useEffect(() => {
    if (status !== 'recording') return;
    const timer = window.setInterval(() => setSeconds(s => { if (s + 1 >= VOICE_MAX_SECONDS) recorder.current?.stop(); return s + 1; }), 1000);
    return () => window.clearInterval(timer);
  }, [status]);
  useEffect(() => () => { if (recorder.current?.state === 'recording') { recorder.current.ondataavailable = null; recorder.current.onstop = null; recorder.current.stream.getTracks().forEach(track => track.stop()); } }, []);

  async function start() {
    setProblem(null);
    if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices?.getUserMedia) { setProblem('unsupported'); setStatus('idle'); return; }
    let stream: MediaStream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }); } catch { setProblem('denied'); setStatus('idle'); return; }
    const chunks: Blob[] = [];
    const next = new MediaRecorder(stream);
    next.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    next.onstop = () => { stream.getTracks().forEach(track => track.stop()); void send(new Blob(chunks, { type: (next.mimeType || 'audio/webm').split(';')[0] ?? 'audio/webm' })); };
    recorder.current = next; setSeconds(0); setStatus('recording'); next.start();
  }
  async function send(audio: Blob) {
    const size = voiceSizeProblem(audio.size);
    if (size) { setProblem(size); setStatus('idle'); return; }
    setStatus('sending');
    try {
      const form = new FormData(); form.append('audio', audio); form.append('language', languageRef.current);
      const result = await transcribe({ data: form });
      if (result.error) setProblem('unavailable'); else if (!result.text) setProblem('silent'); else setNote(appendDictation(noteRef.current, result.text));
    } catch { setProblem('unavailable'); }
    setStatus('idle');
  }
  const problemText = problem === null ? '' : {
    unsupported: t('This browser cannot record. Please type, or use your keyboard’s microphone.', 'Yeh browser recording nahi kar sakta. Type karein ya keyboard ka microphone istemal karein.', 'یہ براؤزر ریکارڈنگ نہیں کر سکتا۔ ٹائپ کریں یا کی بورڈ کا مائیکروفون استعمال کریں۔'),
    denied: t('Microphone access was not allowed. You can type instead.', 'Microphone ki ijazat nahi mili. Aap type kar saktay hain.', 'مائیکروفون کی اجازت نہیں ملی۔ آپ ٹائپ کر سکتے ہیں۔'),
    short: t('That recording was too short. Please try again.', 'Recording bohat mukhtasar thi. Dobara koshish karein.', 'ریکارڈنگ بہت مختصر تھی۔ دوبارہ کوشش کریں۔'),
    long: t('That recording was too long. Please record a shorter note.', 'Recording bohat lambi thi. Mukhtasar note record karein.', 'ریکارڈنگ بہت لمبی تھی۔ مختصر نوٹ ریکارڈ کریں۔'),
    unavailable: t('Voice typing is not available right now. Your note is unchanged — please type instead.', 'Voice typing is waqt dastiyab nahi. Aapka note waisa hi hai — type karein.', 'آواز سے لکھنا اس وقت دستیاب نہیں۔ آپ کا نوٹ ویسا ہی ہے — ٹائپ کریں۔'),
    silent: t('No words were heard. Please try again closer to the phone.', 'Koi alfaaz sunai nahi diye. Phone ke qareeb dobara bolein.', 'کوئی الفاظ سنائی نہیں دیے۔ فون کے قریب دوبارہ بولیں۔'),
  }[problem];

  return <div className="voice-note">
    {status === 'idle' && <button type="button" className="voice-button" onClick={() => void start()}><Mic size={16}/>{t('Speak instead of typing', 'Type karne ke bajaye bol kar likhein', 'ٹائپ کرنے کے بجائے بول کر لکھیں')}</button>}
    {status === 'idle' && language === 'roman' && <p className="voice-hint">Aap jo Urdu mein bolein ge, woh Urdu huroof (اردو) mein likha jaye ga. Aap isay baad mein badal saktay hain.</p>}
    {status === 'recording' && <div className="voice-live"><span className="voice-dot" aria-hidden="true"/><span role="status">{t('Recording', 'Recording jari hai', 'ریکارڈنگ جاری ہے')} · <bdi dir="ltr">{seconds}s / {VOICE_MAX_SECONDS}s</bdi></span><button type="button" className="voice-button primary" onClick={() => recorder.current?.stop()}><Square size={14}/>{t('Stop and add to my note', 'Rokein aur note mein shamil karein', 'روکیں اور نوٹ میں شامل کریں')}</button></div>}
    {status === 'sending' && <div className="voice-live" role="status"><LoaderCircle size={17} className="voice-spin"/><span>{t('Turning your words into text…', 'Aapke alfaaz text mein badal rahe hain…', 'آپ کے الفاظ متن میں بدل رہے ہیں…')}</span></div>}
    {problemText && <p className="voice-problem" role="alert">{problemText}</p>}
  </div>;
}
