(function () {
  var writeLocal = save;
  var observer = StudyDrafts.observe({
    id: '1-history-history3-1' + (window.HIS_D ? '-' + window.HIS_D : ''),
    read: function () { return state; },
    apply: function (saved) {
      state = saved;
      if (!state.picks) state.picks = {};
      writeLocal();
      renderAll();
    },
    canApply: function () { return !PenPad.active() && !document.querySelector('input.ans:focus'); },
    progress: function () {
      var done = ITEMS.filter(function (item) {
        return !!(state.answers[item.no] || (state.picks[item.no] && state.picks[item.no].given));
      }).length;
      return { done: done, total: ITEMS.length, submitted: !!state.sentAt };
    }
  });
  if (observer) save = function () { writeLocal(); observer.changed(); };
})();
