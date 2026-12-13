import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Check, Clock, Globe2, Info, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { ReadinessChecklist } from '@/components/blind-spot/readiness';
import { useBlindSpot } from '@/components/blind-spot/shell';
import { localize } from '@/lib/blind-spot';
import { clinicNeeds, clinicsCheckedOn, filterClinics, mapEmbedUrl, mapsUrl } from '@/lib/clinics';
import clinicPhoto from '@/assets/clinic-reception.asset.json';

export const Route = createFileRoute('/clinics')({
  validateSearch: (search: Record<string, unknown>): { need?: string } => {
    const need = search['need'];
    return typeof need === 'string' && need ? { need } : {};
  },
  head: () => ({meta: [
    {title: 'Clinic Directory, Karachi | Blind Spot'},
    {name: 'description', content: 'Karachi hospitals and clinics that see children, with official contact details and exact campus maps.'},
    {property: 'og:title', content: 'Clinic Directory, Karachi | Blind Spot'},
    {property: 'og:description', content: 'Check official contacts and open the exact hospital campus in Google Maps.'},
    {property: 'og:type', content: 'website'},
    {name: 'twitter:card', content: 'summary'},
  ]}),
  component: Clinics,
});

function Clinics() {
  const {t, language} = useBlindSpot();
  const {need} = Route.useSearch();
  const active = clinicNeeds.find(item => item.id === need)?.id;
  const shown = filterClinics(need);
  const mapsBrowserKey = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'] as string | undefined;
  return (
    <main className="clinics-main">
      <section className="page-banner">
        <img src={clinicPhoto.url} alt="" width={1600} height={900} fetchPriority="high"/>
        <div className="wrap">
          <span className="eyebrow">{t('CLINIC DIRECTORY · KARACHI','CLINICS KI FEHRIST · KARACHI','کلینکس کی فہرست · کراچی')}</span>
          <h1>{t('Find a place to take your prep card','Apna tayyari card le janay ki jagah dhoondein','اپنا تیاری کارڈ لے جانے کی جگہ تلاش کریں')}</h1>
          <p>{t('Hospitals and clinics in Karachi that see children. Check the exact campus map, then phone before you go to confirm timings, fees and the right department.','Karachi ke hospitals aur clinics jo bachon ko dekhte hain. Sahi campus ka map dekhein, phir janay se pehle phone kar ke auqaat, fees aur sahi department ki tasdeeq karein.','کراچی کے ہسپتال اور کلینکس جو بچوں کو دیکھتے ہیں۔ صحیح کیمپس کا نقشہ دیکھیں، پھر جانے سے پہلے فون کر کے اوقات، فیس اور صحیح شعبے کی تصدیق کریں۔')}</p>
        </div>
      </section>
      <div className="wrap clinics-body">
        <section className="directory-notice" aria-labelledby="directory-check-heading">
          <Info size={21}/>
          <div className="directory-notice-content">
            <div>
              <strong id="directory-check-heading">{t('What we checked — and what still needs a phone call','Hum ne kya check kiya — aur kis cheez ke liye phone zaroori hai','ہم نے کیا جانچا — اور کس چیز کے لیے فون ضروری ہے')}</strong>
              <p>{t('Official websites and Google Maps place pins were checked on','Official websites aur Google Maps ke place pins check kiye gaye:','سرکاری ویب سائٹس اور گوگل میپس کے مقامات جانچے گئے:')} {localize(clinicsCheckedOn, language)}.</p>
            </div>
            <ul>
              <li><Globe2 size={17}/><span>{t('Contact details come from each hospital or institute’s own website — not an unrelated university or admissions portal.','Har hospital ya idaray ki maloomat usi ki apni website se li gayi hai — kisi ghair mutalliqa university ya admissions portal se nahi.','ہر ہسپتال یا ادارے کی معلومات اسی کی اپنی ویب سائٹ سے لی گئی ہے — کسی غیر متعلق یونیورسٹی یا داخلے کے پورٹل سے نہیں۔')}</span></li>
              <li><MapPin size={17}/><span>{t('Map buttons use the exact campus place pin. Ziauddin’s card explains what still needs confirming.','Map buttons mein sahi campus ka place pin hai. Ziauddin ke card par woh baat bhi likhi hai jo abhi confirm karni hai.','نقشے کے بٹن میں صحیح کیمپس کا مقام ہے۔ ضیاء الدین کے کارڈ پر وہ بات بھی لکھی ہے جو ابھی تصدیق کرنی ہے۔')}</span></li>
              <li><Phone size={17}/><span>{t('No one from Blind Spot has phoned or visited. Please confirm active lines, department availability, fees and OPD timings yourself.','Blind Spot ki taraf se kisi ko phone ya visit nahi kiya gaya. Numbers, department, fees aur OPD auqaat khud confirm karein.','بلائنڈ اسپاٹ کی طرف سے کسی کو فون یا دورہ نہیں کیا گیا۔ نمبر، شعبہ، فیس اور او پی ڈی کے اوقات خود تصدیق کریں۔')}</span></li>
            </ul>
          </div>
        </section>
        <div className="filter-row">
          <h2 id="filter-heading">{t('Show places for','In ke liye jagahein dikhayein','ان کے لیے جگہیں دکھائیں')}</h2>
          <nav className="filter-chips" aria-labelledby="filter-heading">
            <Link to="/clinics" search={{}} activeProps={{className: ''}} className={active ? undefined : 'current'}>{t('All places','Tamam jagahein','تمام جگہیں')}</Link>
            {clinicNeeds.map(item => <Link key={item.id} to="/clinics" search={{need: item.id}} activeProps={{className: ''}} className={active === item.id ? 'current' : undefined}>{localize(item.label, language)}</Link>)}
          </nav>
        </div>
        <p className="result-count" role="status">{t('Places shown:','Dikhayi gayi jagahein:','دکھائی گئی جگہیں:')} {shown.length}</p>
        <div className="clinic-grid">
          {shown.map(clinic => (
            <article className="clinic-card" key={clinic.id} data-testid={`clinic-${clinic.id}`}>
              <span className="clinic-kind">{localize(clinic.kind, language)}</span>
              <h3 id={`clinic-name-${clinic.id}`}>{localize(clinic.name, language)}</h3>
              <p>{localize(clinic.services, language)}</p>
              <div className="clinic-tags">{clinic.needs.map(id => <span key={id}><Check size={12}/>{localize(clinicNeeds.find(item => item.id === id)?.label ?? ['', '', ''], language)}</span>)}</div>
              <div className="clinic-facts">
                <div><MapPin size={17}/><bdi dir="ltr">{clinic.address}</bdi></div>
                {clinic.hours && <div><Clock size={17}/><span>{localize(clinic.hours, language)}</span></div>}
              </div>
              {clinic.locationNote && <p className="clinic-location-note"><Info size={16}/><span>{localize(clinic.locationNote, language)}</span></p>}
              <div className="clinic-contact-list" aria-label={t('Contact details','Rabtay ki maloomat','رابطے کی معلومات')}>
                {clinic.phones.map(phone => <a key={phone.href} href={phone.href} className="clinic-contact phone"><Phone size={17}/><span><small>{localize(phone.label, language)}</small><bdi dir="ltr">{phone.display}</bdi></span></a>)}
                {clinic.email && <a href={`mailto:${clinic.email}`} className="clinic-contact"><Mail size={17}/><span><small>{t('Email','Email','ای میل')}</small><bdi dir="ltr">{clinic.email}</bdi></span></a>}
                {clinic.fax && <div className="clinic-contact"><Printer size={17}/><span><small>{t('Fax','Fax','فیکس')}</small><bdi dir="ltr">{clinic.fax}</bdi></span></div>}
              </div>
              <div className="clinic-links">
                <a href={mapsUrl(clinic)} target="_blank" rel="noreferrer"><MapPin size={14}/>{t('Open exact campus in Google Maps','Google Maps mein sahi campus kholein','گوگل میپس میں صحیح کیمپس کھولیں')}<ArrowUpRight size={13}/></a>
                <a href={clinic.sourceUrl} target="_blank" rel="noreferrer">{t('Official service / contact page','Official service / contact page','سرکاری سروس / رابطہ صفحہ')}<ArrowUpRight size={14}/></a>
                {clinic.locationSourceUrl && <a href={clinic.locationSourceUrl} target="_blank" rel="noreferrer">{t('Official campus page','Official campus page','سرکاری کیمپس صفحہ')}<ArrowUpRight size={14}/></a>}
              </div>
              {mapsBrowserKey && <details className="clinic-map">
                <summary><MapPin size={16}/>{t('View the map here','Map yahin dekhein','نقشہ یہیں دیکھیں')}</summary>
                <iframe src={mapEmbedUrl(clinic, mapsBrowserKey)} title={`${localize(clinic.name, language)} — Google Maps`} aria-labelledby={`clinic-name-${clinic.id}`} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"/>
              </details>}
            </article>
          ))}
        </div>
        <ReadinessChecklist/>
        <div className="directory-cta">
          <div>
            <h2>{t('Take your own words with you.','Apne alfaaz apne saath le kar jayein.','اپنے الفاظ اپنے ساتھ لے کر جائیں۔')}</h2>
            <p>{t('Write what you have noticed and make a prep card before your visit.','Jo aap ne notice kiya woh likhein aur mulaqat se pehle tayyari card bana lein.','جو آپ نے محسوس کیا وہ لکھیں اور ملاقات سے پہلے تیاری کارڈ بنا لیں۔')}</p>
          </div>
          <Link to="/observation" className="accent-button">{t('Write an observation','Observation likhein','مشاہدہ لکھیں')}<ArrowRight size={18} className="flip-rtl"/></Link>
        </div>
      </div>
    </main>
  );
}
