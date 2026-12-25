// Capstone Website behaviour.
// Small, dependency-free, and honest: every feature degrades gracefully.

(function () {
  "use strict";

  var STORAGE_KEY = "capstone-audience";

  function rememberAudience(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      // Storage unavailable (private mode, file restrictions).
      // The site must keep working without memory.
    }
  }

  function recallAudience() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  var doors = document.querySelectorAll("[data-audience]");
  doors.forEach(function (door) {
    door.addEventListener("click", function () {
      rememberAudience(door.dataset.audience);
    });
  });

  var note = document.getElementById("path-note");
  var saved = recallAudience();
  if (note && saved) {
    var labels = {
      learner: "the learner path",
      marker: "the marker path",
      explorer: "the explorer path"
    };
    if (labels[saved]) {
      note.textContent = "Welcome back. Last time you chose " + labels[saved] + ".";
      note.hidden = false;
    }
  }
})();