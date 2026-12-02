/* sources.js: the "Sources and credits" page (#sources), reachable from Settings and the Theory tab. */
window.PP = window.PP || {};
(function (PP) {
  const SOURCES = [
    {
      name: 'Open Music Theory', url: 'https://viva.pressbooks.pub/openmusictheory/', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      use: 'Checked against: scale and key spelling, intervals, cadences, phrase structure, voice leading and counterpoint basics.'
    },
    {
      name: 'Jazz Theory (MTC130), Maricopa Community Colleges', url: 'https://open.maricopa.edu/mtc130/', licence: 'CC BY', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      use: 'Checked against: chord symbols, ii–V–I and the minor ii–V–i, chord-scale choices, substitutions, forms and the blues.'
    }
  ];
  PP.SOURCES = SOURCES;

  function view(el) {
    const h = PP.h;
    el.appendChild(h('header', { class: 'page-head' }, h('a', { class: 'crumb', href: '#theory', text: 'Theory' }), h('h1', { text: 'Sources and credits' }),
      h('p', { class: 'lead', text: 'Every lesson, theory topic and exercise in this app is written in our own words. These are the open textbooks the content was compared with.' })));
    el.appendChild(h('section', { class: 'panel prose' }, h('h2', { text: 'Checked against' }),
      h('ul', { class: 'related-list' }, SOURCES.map(function (s) {
        return h('li', {}, h('a', { href: s.url, target: '_blank', rel: 'noopener', text: s.name }), ' (', h('a', { href: s.licenceUrl, target: '_blank', rel: 'noopener', text: s.licence }), '). ' + s.use);
      })),
      h('p', { text: 'The links open in your browser and need a connection. The app itself works fully offline and loads nothing from these sites.' })));
    el.appendChild(h('section', { class: 'panel prose' }, h('h2', { text: 'What was and was not copied' }),
      h('p', { text: 'No passage, example or exercise was copied or adapted from either book, so no attribution is owed under their licences. Where a topic follows a convention that the books state, it is the common convention of music theory, written here from scratch.' }),
      h('p', { text: 'There are no copyrighted melodies or lyrics anywhere in the app. Jazz standards appear only as chord progressions, which are not protected, and exercises are original.' })));
    el.appendChild(h('section', { class: 'panel prose' }, h('h2', { text: 'Where teachers disagree' }),
      h('p', {}, 'Where two standard sources disagree, for example on the best scale for a minor ii–V–i or on how a chord is written, the topic says so ("some teachers prefer..."). The full list is kept in the project file ', h('code', { text: 'CONTENT-REVIEW.md' }), ' so a teacher can check it.'),
      h('p', { class: 'small muted', text: 'The two books above could not be opened automatically while this content was written, so the comparison was made against their standard treatment of each topic, not line by line.' })));
    el.appendChild(h('section', { class: 'panel prose' }, h('h2', { text: 'Built with' }),
      h('p', { text: 'Plain JavaScript, no libraries. Fonts and icons are bundled with the app. The Inter typeface is used under the SIL Open Font Licence.' })));
  }
  PP.sources = { view: view };
})(window.PP);
