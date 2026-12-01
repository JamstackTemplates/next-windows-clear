import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business, validateBusiness } from '../content/business.ts';
import { heightBands, validateHeights, weatherLimits } from '../content/heights.ts';
import { plans, storeySurcharges, validatePlans } from '../content/plans.ts';
import { serviceGroups, services, validateServices } from '../content/services.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

test('business content has actionable required fields', () => {
  assert.doesNotThrow(() => validateBusiness(business));
  assert.throws(
    () => validateBusiness({ ...business, email: 'not-an-email' }),
    /business\.email/,
  );
  assert.doesNotThrow(() => validateBusiness({ ...business, phone: '', areaServed: [], hours: [] }));
});

test('services validate unique IDs, valid groups, integer prices and item-specific errors', () => {
  assert.doesNotThrow(() => validateServices(serviceGroups, services));

  assert.throws(
    () => validateServices(serviceGroups, [...services, { ...services[0] }]),
    new RegExp(services[0].id),
  );
  assert.throws(
    () => validateServices(serviceGroups, services.map(s => (s.id === 'gutter-clear' ? { ...s, groupId: 'roofing' as never } : s))),
    /gutter-clear/,
  );
  assert.throws(
    () => validateServices(serviceGroups, services.map(s => (s.id === 'skylights' ? { ...s, fromPrice: 0 } : s))),
    /skylights/,
  );
  assert.throws(
    () => validateServices(serviceGroups, services.map(s => (s.id === 'skylights' ? { ...s, fromPrice: 2001 } : s))),
    /skylights/,
  );
  assert.throws(
    () => validateServices(serviceGroups, services.map(s => (s.id === 'skylights' ? { ...s, fromPrice: 35.5 } : s))),
    /skylights/,
  );
});

test('plans validate unique IDs, service references, featured uniqueness, prices and visitsPerYear', () => {
  assert.doesNotThrow(() => validatePlans(plans, services));

  assert.throws(
    () => validatePlans([...plans, { ...plans[0], featured: false }], services),
    new RegExp(plans[0].id),
  );
  assert.throws(
    () =>
      validatePlans(
        plans.map(p => (p.id === 'two-seasons' ? { ...p, includes: ['non-existent-service'] } : p)),
        services,
      ),
    /two-seasons.*non-existent-service/,
  );
  assert.throws(
    () =>
      validatePlans(
        plans.map(p => (p.id === 'one-off-sparkle' ? { ...p, featured: true } : p)),
        services,
      ),
    /residential.*featured/,
  );
  assert.throws(
    () =>
      validatePlans(
        plans.map(p => (p.id === 'four-seasons' ? { ...p, visitsPerYear: 53 } : p)),
        services,
      ),
    /four-seasons/,
  );
  assert.throws(
    () =>
      validatePlans(
        plans.map(p => (p.id === 'low-rise-quarterly' ? { ...p, fromPrice: 5001 } : p)),
        services,
      ),
    /low-rise-quarterly/,
  );
  assert.equal(storeySurcharges.secondStoreyAdd, 60);
  assert.equal(storeySurcharges.thirdStoreyAdd, 90);
});

test('height bands validate ascending order and exactly one not-offered band at the end', () => {
  assert.doesNotThrow(() => validateHeights(heightBands));
  assert.equal(weatherLimits.maxReachFeet, 35);
  assert.equal(weatherLimits.maxWindMph, 25);
  assert.equal(weatherLimits.minTempF, 25);

  assert.throws(
    () =>
      validateHeights(
        heightBands.map(b => (b.id === 'third-storey' ? { ...b, maxFeet: 20 } : b)),
      ),
    /third-storey/,
  );
  assert.throws(
    () =>
      validateHeights(
        heightBands.map(b => (b.id === 'above-third' ? { ...b, offered: true, maxFeet: 50 } : b)),
      ),
    /not-offered/,
  );
  assert.throws(
    () =>
      validateHeights([heightBands[3], heightBands[0], heightBands[1], heightBands[2]]),
    /above-third/,
  );
});

test('structured data outputs HomeAndConstructionBusiness with areaServed and available offers', () => {
  const schema = businessStructuredData(plans, services);
  assert.equal(schema['@type'], 'HomeAndConstructionBusiness');
  assert.equal(schema.email, business.email);
  if (business.phone) {
    assert.equal(schema.telephone, business.phone);
  }
  if (business.areaServed.length > 0) {
    assert.deepEqual(
      schema.areaServed?.map(place => place.name),
      business.areaServed,
    );
  }
  if (business.hours.length > 0) {
    assert.equal(
      schema.openingHoursSpecification?.length,
      business.hours.filter(h => h.opens && h.closes).length,
    );
  }
  assert.equal(schema.hasOfferCatalog.itemListElement.length, plans.filter(p => p.available).length);
  assert.equal(schema.makesOffer.length, services.filter(s => s.available).length);

  // Common owner edit: pause gutter-clear and raise two-seasons to $219
  const editedServices = services.map(s => (s.id === 'gutter-clear' ? { ...s, available: false } : s));
  const editedPlans = plans.map(p => (p.id === 'two-seasons' ? { ...p, fromPrice: 219 } : p));
  assert.doesNotThrow(() => validateServices(serviceGroups, editedServices));
  assert.doesNotThrow(() => validatePlans(editedPlans, editedServices));

  const editedSchema = businessStructuredData(editedPlans, editedServices);
  const twoSeasonsOffer = editedSchema.hasOfferCatalog.itemListElement.find(item => item.itemOffered.name === 'Two Seasons');
  assert.equal(twoSeasonsOffer?.price, 219);
  assert.equal(
    editedSchema.makesOffer.some(item => item.name.includes('Gutter clear-out')),
    false,
    'unavailable service must be omitted from schema offers',
  );
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
