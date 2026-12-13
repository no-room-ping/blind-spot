import { useState } from 'react';
import { Backpack } from 'lucide-react';
import { useBlindSpot } from '@/components/blind-spot/shell';
import { localize } from '@/lib/blind-spot';
import { readinessItems, readinessNote, readinessTitle } from '@/lib/visit-kit';

// A packing list for the visit. Ticks live only on this screen and are never saved.
export function ReadinessChecklist() {
  const {language, t} = useBlindSpot();
  const [done, setDone] = useState<Record<string, boolean>>({});
  const count = readinessItems.filter(item => done[item.id]).length;
  return (
    <section className="readiness no-print" aria-labelledby="readiness-title">
      <div className="readiness-head">
        <Backpack size={26} aria-hidden="true"/>
        <div>
          <span className="eyebrow">{t('NOT MEDICAL ADVICE · THINGS TO CARRY','TIBBI MASHWARA NAHI · SAATH LE JANAY KI CHEEZEIN','طبی مشورہ نہیں · ساتھ لے جانے کی چیزیں')}</span>
          <h2 id="readiness-title">{localize(readinessTitle, language)}</h2>
          <p>{localize(readinessNote, language)}</p>
        </div>
        <strong className="readiness-count" role="status">{t(`${count} of ${readinessItems.length} ready`,`${readinessItems.length} mein se ${count} tayyar`,`${readinessItems.length} میں سے ${count} تیار`)}</strong>
      </div>
      <ul>
        {readinessItems.map(item => (
          <li key={item.id}>
            <label>
              <input type="checkbox" checked={done[item.id] ?? false} onChange={event => setDone(all => ({...all, [item.id]: event.target.checked}))}/>
              <span><strong>{localize(item.title, language)}</strong><small>{localize(item.detail, language)}</small></span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
