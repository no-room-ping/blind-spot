import { useState } from 'react';
import { SpellCheck } from 'lucide-react';
import { useBlindSpot } from '@/components/blind-spot/shell';
import { applyCorrection, findSpellingSuggestions } from '@/lib/blind-spot';

// Offers a correction for a word close to a known name. The text changes only when the caregiver accepts.
export function SpellSuggest({text, onChange}: {text: string; onChange: (value: string) => void}) {
  const {t} = useBlindSpot();
  const [kept, setKept] = useState<string[]>([]);
  return <>{findSpellingSuggestions(text).filter(item => !kept.includes(item.typed)).map(item => (
    <div className="spell-suggest" role="status" key={item.typed}>
      <SpellCheck size={20}/>
      <p>{t('You wrote', 'Aap ne likha', 'آپ نے لکھا')} <bdi>“{item.typed}”</bdi>. {t('Did you mean', 'Kya aap ka matlab tha', 'کیا آپ کا مطلب تھا')} <strong><bdi>“{item.suggestion}”</bdi></strong>?</p>
      <div>
        <button type="button" className="primary-button" onClick={() => onChange(applyCorrection(text, item.typed, item.suggestion))}>{t('Yes, change it', 'Haan, badal dein', 'ہاں، بدل دیں')}</button>
        <button type="button" className="secondary-button" onClick={() => setKept(all => [...all, item.typed])}>{t('No, keep my word', 'Nahi, mera lafz rehne dein', 'نہیں، میرا لفظ رہنے دیں')}</button>
      </div>
    </div>
  ))}</>;
}
