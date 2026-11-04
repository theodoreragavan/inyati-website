import { describe, it } from 'node:test';
import assert from 'node:assert';
import { inyatiCompanyInfo } from '../src/data/inyatiContent.ts';

describe('Trust Credentials Verification', () => {
  it('includes PIRB registration and OUTsurance public liability', () => {
    assert.strictEqual(inyatiCompanyInfo.licensing.pirbRegistered, true);
    assert.strictEqual(inyatiCompanyInfo.licensing.outsuranceCover, true);
  });

  it('contains the genuine Durban and Johannesburg founder heritage', () => {
    assert.ok(inyatiCompanyInfo.founderStory.experienceYears >= 16);
    assert.ok(inyatiCompanyInfo.founderStory.roots.includes('Durban'));
    assert.ok(inyatiCompanyInfo.founderStory.roots.includes('Johannesburg'));
  });

  it('provides verified direct contact channels', () => {
    assert.strictEqual(inyatiCompanyInfo.phone, '0760887418');
    assert.strictEqual(inyatiCompanyInfo.email, 'inyatiprojects06@gmail.com');
    assert.ok(inyatiCompanyInfo.physicalAddress.estate.includes('Burgundy Estate'));
  });
});
