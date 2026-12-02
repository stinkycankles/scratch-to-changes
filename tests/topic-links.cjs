// Link audit: node tests/topic-links.cjs. Lessons list the topics that name them (views.js derives the reverse link), so only topics with no lessons/drills/tunes and bad ids are reported.
global.window = global; global.PP = {};
['music.js', 'data-lessons.js', 'data-guitar-lessons.js', 'data-theory.js', 'data-theory-deeper.js', 'data-theory-new.js', 'data-drills.js', 'data-guitar-drills.js', 'data-guitar-drills-2.js', 'data-guitar-drills-3.js', 'data-analysis-drills.js', 'data-standards.js'].forEach(function (f) { try { require('../' + f); } catch (e) { console.log('load', f, e.message); } });
if (PP.applyTheoryPatches) PP.applyTheoryPatches();
const lessons = [];
(PP.STAGES || []).concat(PP.GSTAGES || []).forEach(function (s) { (s.lessons || []).forEach(function (l) { lessons.push(l); }); });
const out = { noLessonTopics: [], noDrillTopics: [], noTuneTopics: [], lessonToTopicMissing: [], badLessonRef: [], badTheoryId: [] };
const ids = {}; PP.THEORY.forEach(function (t) { ids[t.id] = t; });
PP.THEORY.forEach(function (t) {
  const L = (t.links && t.links.lessons) || [], D = (t.links && t.links.drills) || [];
  const dr = PP.DRILLS.filter(function (d) { return D.indexOf(d.id) >= 0 || (d.link && d.link.href === '#theory-' + t.id); });
  const tunes = PP.STANDARDS.filter(function (x) { return x.theory.indexOf(t.id) >= 0; });
  const ls = lessons.filter(function (l) { return L.indexOf(String(l.id)) >= 0; });
  if (!ls.length) out.noLessonTopics.push(t.id);
  if (!dr.length) out.noDrillTopics.push(t.id);
  if (!tunes.length) out.noTuneTopics.push(t.id);
  L.forEach(function (id) {
    const l = lessons.filter(function (x) { return String(x.id) === id; })[0];
    if (!l) out.badLessonRef.push(t.id + '->' + id);
  });
});
lessons.forEach(function (l) { const th = l.links && l.links.theory; if (th && !ids[th]) out.badTheoryId.push(l.id + ':' + th); });
PP.DRILLS.forEach(function (d) { const m = d.link && /^#theory-(.+)$/.exec(d.link.href); if (m && !ids[m[1]]) out.badTheoryId.push('drill ' + d.id + ':' + m[1]); });
console.log('topics', PP.THEORY.length, 'lessons', lessons.length, 'drills', PP.DRILLS.length);
Object.keys(out).forEach(function (k) { console.log(k, out[k].length, out[k].join(', ')); });
