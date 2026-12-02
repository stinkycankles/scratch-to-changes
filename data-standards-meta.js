/* data-standards-meta.js: style tags and a reference link for each standard.
   Tags use the category names of learnjazzstandards.com (reference only; no charts or text taken).
   ref is the real page address from that site's list; a standard with no matching page has none. */
window.PP = window.PP || {};
(function (PP) {
  const U = 'https://www.learnjazzstandards.com/jazz-standards/';
  const META = {
    'f-blues': { tags: ['Blues'], ref: 'f-blues/' },
    'c-minor-blues': { tags: ['Blues'] },
    'summertime': { tags: ['Great American Songbook'], ref: 'summertime/' },
    'autumn-leaves': { tags: ['Great American Songbook'], ref: 'autumn-leaves-g-minor/' },
    'blue-bossa': { tags: ['Jazz Originals', 'Latin Jazz'], ref: 'blue-bossa/' },
    'all-of-me': { tags: ['Great American Songbook'] },
    'a-train': { tags: ['Jazz Originals', 'Swing Era & Early Jazz'], ref: 'take-the-a-train-2/' },
    'fly-me': { tags: ['Great American Songbook'], ref: 'fly-me-to-the-moon/' },
    'satin-doll': { tags: ['Jazz Originals', 'Swing Era & Early Jazz'], ref: 'satin-doll/' },
    'tune-up': { tags: ['Jazz Originals'], ref: 'tune-up/' },
    'another-you': { tags: ['Great American Songbook'] },
    'solar': { tags: ['Jazz Originals'], ref: 'solar/' },
    'rhythm-changes': { tags: ['Rhythm Changes'], ref: 'bb-rhythm-changes/' },
    'stella': { tags: ['Great American Songbook'], ref: 'stella-by-starlight/' },
    'body-and-soul': { tags: ['Great American Songbook', 'Jazz Ballads'], ref: 'body-and-sou/' },
    'all-the-things': { tags: ['Great American Songbook'] },
    'cherokee': { tags: ['Jazz Originals'], ref: 'cherokee/' },
    'giant-steps': { tags: ['Jazz Originals'], ref: 'giant-steps/' }
  };
  PP.STANDARDS.forEach(function (s) {
    const m = META[s.id] || { tags: [] };
    s.tags = m.tags;
    if (m.ref) s.ref = U + m.ref;
  });
  PP.STANDARD_TAGS = ['Blues', 'Rhythm Changes', 'Great American Songbook', 'Jazz Ballads', 'Latin Jazz', 'Swing Era & Early Jazz', 'Jazz Originals'];
}(window.PP));
