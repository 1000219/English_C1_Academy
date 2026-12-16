"use strict";
/* Scoping ONLY the two current course units. Original task IDs and stored progress never change. */
window.C1UnitScope = Object.freeze({
  apply(unit) {
    const data = unit === 2 ? UNIT2_DATA : COURSE_DATA;
    if (!data || data.__scopeApplied) return;
    const exclude = unit === 2
      ? new Set(['intro','collaborative','writing','mediation'])
      : new Set(['speaking','longturn','writing','mediation']);
    const extra = unit === 2
      ? new Set(['u2-sb-25-reading-3','u2-sb-27-past-4','u2-sb-27-past-5','u2-sb-29-changes-1','u2-sb-29-changes-4','u2-sb-30-formal-5','u2-sb-35-review-pronunciation-5','u2-sb-35-review-pronunciation-8'])
      : new Set(['sb-10-2','sb-10-6','sb-12-3','sb-14-2','sb-15-7','sb-20-Informal-email','sb-21-Pronunciation-3','sb-21-Pronunciation-6']);
    data.lessons = data.lessons.filter(l => !exclude.has(l.id));
    data.tasks = data.tasks.filter(t => !exclude.has(t.lesson) && !extra.has(t.id));
    Object.defineProperty(data,'__scopeApplied',{value:true});
  }
});
