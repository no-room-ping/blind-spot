import { ArrowRight, Phone, TriangleAlert } from 'lucide-react';
import { useBlindSpot } from '@/components/blind-spot/shell';
import { emergency, emergencyContacts, findUrgentWords, localize, urgentStopPaused, urgentStopTitle } from '@/lib/blind-spot';

// Shown in place of the normal steps the moment urgent words appear. It only reacts to words; it never assesses the child.
export function UrgentStop({onContinue, continueLabel}: {onContinue: () => void; continueLabel: string}) {
  const {t, language, note} = useBlindSpot();
  const words = findUrgentWords(note);
  return (
    <section className="urgent-stop" role="alert" aria-labelledby="urgent-stop-title">
      <header><TriangleAlert size={30}/><div><h2 id="urgent-stop-title">{localize(urgentStopTitle, language)}</h2><p>{localize(urgentStopPaused, language)}</p></div></header>
      <div className="urgent-stop-body">
        <p className="urgent-stop-lead">{localize(emergency, language)}</p>
        {words.length > 0 && <p className="urgent-stop-words"><span>{t('Words in your note that caused this stop:', 'Aapke note ke woh alfaaz jin ki wajah se yeh roka gaya:', 'آپ کے نوٹ کے وہ الفاظ جن کی وجہ سے یہ روکا گیا:')}</span>{words.map(word => <bdi key={word}>{word}</bdi>)}</p>}
        <div className="emergency-calls">
          {emergencyContacts.map(contact => <a key={contact.number} href={contact.href} className="emergency-call"><Phone size={17}/><span>{t('Call', 'Call karein', 'کال کریں')} {localize(contact.name, language)} · <bdi dir="ltr">{contact.number}</bdi></span></a>)}
        </div>
        <p className="urgent-stop-help">{t('If a number does not connect, go to the nearest emergency department without delay. Blind Spot cannot confirm that a service is available or tell how serious this is.', 'Number na milay to baghair dair qareebi emergency department jayein. Blind Spot yeh tasdeeq nahi kar sakta ke service dastiyab hai, na yeh bata sakta hai ke yeh kitna sanjeeda hai.', 'نمبر نہ ملے تو بلا تاخیر قریبی ایمرجنسی ڈیپارٹمنٹ جائیں۔ بلائنڈ اسپاٹ یہ تصدیق نہیں کر سکتا کہ خدمت دستیاب ہے، نہ یہ بتا سکتا ہے کہ یہ کتنا سنجیدہ ہے۔')}</p>
        <div className="urgent-stop-continue">
          <p>{t('Only if your child is safe right now and this is not an emergency:', 'Sirf us soorat mein agar aapka bacha is waqt mehfooz hai aur yeh emergency nahi:', 'صرف اس صورت میں اگر آپ کا بچہ اس وقت محفوظ ہے اور یہ ہنگامی صورتحال نہیں:')}</p>
          <button type="button" className="secondary-button" onClick={onContinue}>{continueLabel}<ArrowRight size={16} className="flip-rtl"/></button>
        </div>
      </div>
    </section>
  );
}
