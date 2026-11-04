import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { inyatiCompanyInfo, inyatiServices, inyatiTransformations } from '../src/data/inyatiContent.ts';

describe('Inyati Company Data Integrity', () => {
  test('contains correct legal entity and contact info', () => {
    assert.equal(inyatiCompanyInfo.legalName, 'Inyati Turnkey Construction and Maintenance (Pty) Ltd');
    assert.equal(inyatiCompanyInfo.founder, 'Yathin Maharaj');
    assert.equal(inyatiCompanyInfo.phone, '0760887418');
    assert.equal(inyatiCompanyInfo.whatsappNumber, '27760887418');
    assert.equal(inyatiCompanyInfo.establishedYear, 2008);
  });

  test('has core services with turnkey foundation-to-roof scope', () => {
    assert.ok(inyatiServices.length >= 5);
    const hasTurnkey = inyatiServices.some(s => s.id === 'turnkey-residential');
    const hasRoofing = inyatiServices.some(s => s.id === 'roofing-waterproofing');
    assert.ok(hasTurnkey, 'must have turnkey residential service');
    assert.ok(hasRoofing, 'must have heritage roofing/waterproofing service');
  });

  test('has before-and-after transformation projects with valid spec data', () => {
    assert.ok(inyatiTransformations.length >= 3);
    for (const t of inyatiTransformations) {
      assert.ok(t.title && t.beforeImage && t.afterImage);
      assert.ok(t.location && t.timeline);
    }
  });
});
