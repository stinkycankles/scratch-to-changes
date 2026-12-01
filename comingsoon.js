/* comingsoon.js: friendly "Coming soon" pages for the parts of each instrument that are not built yet.
   PP.soon.page(instrument, view) returns the plan line, or null when the page is ready. */
window.PP = window.PP || {};
(function (PP) {
  const h = PP.h;
  const PLAN = {
    guitar: {
      path: ['Guitar course', 'A step-by-step guitar course, from first chords and strumming to jazz comping and soloing.', 'route'],
      lesson: ['Guitar course', 'A step-by-step guitar course, from first chords and strumming to jazz comping and soloing.', 'route'],
      drills: ['Guitar drills', 'Short daily drills for chord changes, scales across the neck and picking, with tempo tracking.', 'barbell'],
      jazz: ['Guitar Jazz lab', 'Shell voicings, drop 2 chords and improvising over changes, with a backing band.', 'music'],
      keys: ['Fretboard', 'An interactive fretboard that shows notes, scales and chord shapes, and plays what you tap.', 'grid']
    },
    piano: {
      drills: ['Piano drills', 'A library of short daily drills for technique, reading and voicings, picked for you on Today.', 'barbell']
    }
  };
  function page(inst, v) { return (PLAN[inst] && PLAN[inst][v]) || null; }
  function view(el, p) {
    const box = h('section', { class: 'card soon' });
    box.appendChild(PP.iconEl(p[2], 32));
    box.append(h('p', { class: 'card-cap', text: 'Coming soon' }), h('h1', { class: 't-title', text: p[0] }),
      h('p', { class: 'lead', text: p[1] }),
      h('p', { class: 'caption', text: 'Theory and Ear training already work for every instrument.' }),
      h('div', { class: 'controls' }, h('a', { class: 'btn primary', href: '#theory', text: 'Open Theory' }), h('a', { class: 'btn', href: '#ear', text: 'Ear training' })));
    el.appendChild(box);
  }
  PP.soon = { page: page, view: view, PLAN: PLAN };
})(window.PP);
