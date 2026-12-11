import assert from 'node:assert/strict';
import test from 'node:test';
import { mockLeadRepository, submitLead, validateLead } from '../src/index.ts';

const contact = Object.freeze({ intent: 'contact', email: 'persona@example.invalid', consent: true });

test('normaliza ambos motivos y descarta campos extra antes de entregar', async () => {
  for (const intent of ['contact', 'visit']) {
    const input = Object.freeze({ ...contact, intent, email: ' persona@example.invalid ', extra: 'prueba' });
    const received = [];
    const result = await submitLead(input, {
      async deliver(request) {
        received.push(request);
        return { status: 'mock', extra: input.email };
      },
    });
    assert.deepEqual(received, [{ ...contact, intent }]);
    assert.deepEqual(result, { status: 'mock' });
  }
});

test('rechaza entradas inválidas antes de llamar al puerto', async () => {
  let calls = 0;
  const repository = { async deliver() { calls++; return { status: 'mock' }; } };
  for (const [input, field] of [
    ...[null, [], 'contact', 1].map(value => [value, 'request']),
    [Object.create(contact), 'intent'],
    [{ ...contact, intent: 'reserve' }, 'intent'],
    ...[undefined, false, 1, 'true', 'on'].map(consent => [{ ...contact, consent }, 'consent']),
    ...[undefined, 12, '', 'a@', 'a@@example.invalid', 'a b@example.invalid', 'a\0@example.invalid']
      .map(email => [{ ...contact, email }, 'email']),
    [{ ...contact, get email() { throw new Error('getter invocado'); } }, 'email'],
  ]) {
    assert.deepEqual(await submitLead(input, repository), { status: 'invalid', field });
  }
  assert.equal(calls, 0);
});

test('aplica el límite antes de recortar espacios', () => {
  const email = 'x@' + 'a'.repeat(62) + '.' + 'b'.repeat(62) + '.' + 'c'.repeat(62) + '.' + 'd'.repeat(63);
  assert.equal(email.length, 254);
  assert.equal(validateLead({ ...contact, email }).status, 'valid');
  assert.deepEqual(validateLead({ ...contact, email: email + ' ' }), { status: 'invalid', field: 'email' });
});

test('distingue ausencia de configuración y simulación incluso al repetir la solicitud', async () => {
  assert.deepEqual(await submitLead(contact), { status: 'unconfigured' });
  assert.deepEqual(await Promise.all([submitLead(contact, mockLeadRepository), submitLead(contact, mockLeadRepository)]),
    [{ status: 'mock' }, { status: 'mock' }]);
});

test('devuelve errores seguros ante excepciones y respuestas inesperadas del puerto', async () => {
  for (const deliver of [
    async () => { throw new Error(contact.email); },
    async () => ({ status: contact.email }),
  ]) {
    assert.deepEqual(await submitLead(contact, { deliver }), { status: 'delivery_failed' });
  }
});
