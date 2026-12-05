const test = require('node:test');
const assert = require('node:assert/strict');
const { buildCourseNotes, validateLessonNotes } = require('../build.js');

test('notes follow teaching numbers, including a known gap after the latest available lesson', () => {
  const course = {
    lessons: [{ id: 'L32', num: 'Lezione 33' }, { id: 'L34', num: 'Lezione 36' }],
    lessonNotes: [
      { number: 37, title: 'Esercitazione in aula', text: 'Nessuna registrazione disponibile.' },
      { number: 32, text: 'Appunti non disponibili.' },
    ],
  };
  const rendered = buildCourseNotes(course);
  assert.ok(rendered.indexOf('Lezione 32') < rendered.indexOf('Lezione 37'));
  assert.match(rendered, /Esercitazione in aula/);
  assert.doesNotMatch(rendered, /href=|fn-card|lezioni\/L37/);
  assert.deepEqual(course.lessonNotes.map(n => n.number), [37, 32]);
});

test('a note disappears when the lesson with that teaching number becomes available', () => {
  const course = {
    lessons: [{ id: 'L35', num: 'Lezione 37' }],
    lessonNotes: [{ number: 37, text: 'Appunti non disponibili.' }],
  };
  assert.equal(buildCourseNotes(course), '');
  assert.equal(buildCourseNotes({ lessons: [] }), '');
});

test('note titles and explanations render as plain text', () => {
  const rendered = buildCourseNotes({ lessons: [], lessonNotes: [
    { number: 7, title: '<script>bad()</script>', text: '<img src=x onerror=bad()> & "testo"' },
  ] });
  assert.doesNotMatch(rendered, /<script>|<img/);
  assert.match(rendered, /&lt;script&gt;/);
  assert.match(rendered, /&amp; &quot;testo&quot;/);
});

test('invalid, duplicate or empty course notes stop a build', () => {
  assert.deepEqual(validateLessonNotes({ a: { lessonNotes: [{ number: 37, text: 'Esercizi.' }] }, b: {} }), []);
  assert.equal(validateLessonNotes({ a: { lessonNotes: {} } }).length, 1);
  assert.equal(validateLessonNotes({ a: { lessonNotes: [null, { number: 0, text: 'x' }, { number: 2.5, text: 'x' }] } }).length, 3);
  const errors = validateLessonNotes({ a: { lessonNotes: [{ number: 7, text: 'x' }, { number: 7, text: ' ', title: 12 }] } });
  assert.equal(errors.length, 3);
});
