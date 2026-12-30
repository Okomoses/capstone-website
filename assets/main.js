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

// Part containers stay hidden until clicked.
// Clicking a contents or part-nav link changes the hash,
// and only then does the matching part open.
function openPartFromHash() {
  const id = window.location.hash.slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (target && target.tagName === "DETAILS") {
    document.querySelectorAll("details.part-card, details.build-card").forEach(function (card) {
      card.open = card === target;
    });
  }
}

window.addEventListener("hashchange", openPartFromHash);
// Deliberately NOT called on page load:
// content must remain hidden until the reader clicks.
// One build card open at a time, same discipline as parts.
document.querySelectorAll("details.build-card").forEach(function (card) {
  card.addEventListener("toggle", function () {
    if (card.open) {
      document.querySelectorAll("details.build-card").forEach(function (other) {
        if (other !== card) other.open = false;
      });
    }
  });
});
