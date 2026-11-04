import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { generateWhatsAppUrl, formatPhoneNumber } from '../src/utils/whatsapp.ts';

describe('WhatsApp Link Utilities', () => {
  test('formats phone number into international clean format', () => {
    assert.equal(formatPhoneNumber('0760887418'), '27760887418');
    assert.equal(formatPhoneNumber('+27 76 088 7418'), '27760887418');
  });

  test('generates valid WhatsApp chat URL with customized pre-filled message', () => {
    const url = generateWhatsAppUrl({
      phone: '27760887418',
      clientName: 'Sarah Jenkins',
      service: 'Residential Home Build',
      location: 'Burgundy Estate',
      hasPlans: true,
    });

    assert.ok(url.startsWith('https://wa.me/27760887418?text='));
    assert.ok(url.includes(encodeURIComponent('Sarah Jenkins')));
    assert.ok(url.includes(encodeURIComponent('Residential Home Build')));
    assert.ok(url.includes(encodeURIComponent('Burgundy Estate')));
  });

  test('generates default fast inquiry link if no params provided', () => {
    const defaultUrl = generateWhatsAppUrl({ phone: '27760887418' });
    assert.ok(defaultUrl.startsWith('https://wa.me/27760887418?text='));
    assert.ok(defaultUrl.includes(encodeURIComponent('Yathin')));
  });
});
