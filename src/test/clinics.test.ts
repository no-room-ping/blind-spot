import { describe, expect, it } from 'vitest';
import { clinics, clinicNeeds, filterClinics, mapsUrl } from '@/lib/clinics';

describe('clinic directory', () => {
  it('gives every place a source page, a phone that dials, and all three languages', () => {
    for (const clinic of clinics) {
      expect(clinic.sourceUrl).toMatch(/^https:\/\//);
      expect(clinic.phones.length).toBeGreaterThan(0);
      for (const phone of clinic.phones) expect(phone.href).toMatch(/^tel:\+?\d+$/);
      for (const text of [clinic.name, clinic.kind, clinic.services]) expect(text.every(part => part.trim().length > 0)).toBe(true);
      expect(clinic.needs.length).toBeGreaterThan(0);
    }
  });
  it('shows only matching places for a chosen need', () => {
    expect(filterClinics('eyes').map(clinic => clinic.id)).toEqual(['lrbt-korangi']);
    for (const need of clinicNeeds) expect(filterClinics(need.id).length).toBeGreaterThan(0);
  });
  it('shows the whole list when no need or an unknown need is chosen', () => {
    expect(filterClinics(undefined)).toHaveLength(clinics.length);
    expect(filterClinics('anything')).toHaveLength(clinics.length);
  });
  it('opens the exact NICH place pin and keeps the full campus query', () => {
    const first = clinics[0];
    if (!first) throw new Error('no clinics');
    expect(mapsUrl(first)).toBe('https://www.google.com/maps/search/?api=1&query=National%20Institute%20of%20Child%20Health%20Rafiqui%20H.J.%20Shaheed%20Road%20Karachi&query_place_id=ChIJd-TcSPk9sz4RbTPNJ9KVuwo');
  });
  it('gives all six places a distinct map pin, coordinates and an official medical source', () => {
    expect(clinics).toHaveLength(6);
    expect(new Set(clinics.map(clinic => clinic.mapPlaceId)).size).toBe(6);
    for (const clinic of clinics) {
      expect(clinic.mapPlaceId).toMatch(/^ChIJ/);
      expect(clinic.coordinates.latitude).toBeGreaterThan(24);
      expect(clinic.coordinates.latitude).toBeLessThan(26);
      expect(clinic.coordinates.longitude).toBeGreaterThan(66);
      expect(clinic.coordinates.longitude).toBeLessThan(68);
      expect(clinic.sourceUrl).not.toMatch(/admission|apply/i);
    }
  });
  it('uses the exact Clifton pin instead of a generic Ziauddin search', () => {
    const ziauddin = clinics.find(clinic => clinic.id === 'ziauddin-slt');
    expect(ziauddin?.mapPlaceId).toBe('ChIJfQxLQok9sz4RuFoPoDQlYFg');
    expect(ziauddin?.address).toContain('Clifton Campus');
    expect(ziauddin?.locationSourceUrl).toBe('https://www.ziauddinhospital.com/campuses/clifton/');
  });
});
