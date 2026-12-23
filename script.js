
document.addEventListener("DOMContentLoaded", function() {

  // PAGE NAVIGATION
  function nextPage(number) {
    document.querySelectorAll(".page").forEach(function(page) {
      page.classList.remove("active");
    });

    var target = number === "finalPage"
      ? "finalPage"
      : "page" + number;

    var selectedPage = document.getElementById(target);

    if (selectedPage) {
      selectedPage.classList.add("active");
    }
  }

  // Make nextPage available to HTML buttons
  window.nextPage = nextPage;

  // FLOATING HEARTS
  function createHeart() {
    var container = document.getElementById("hearts");
    if (!container) return;

    var heart = document.createElement("span");
    heart.className = "heart";

    var emojis = ["❤️", "💕", "💗", "💖"];
    heart.textContent = emojis[
      Math.floor(Math.random() * emojis.length)
    ];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    container.appendChild(heart);

    setTimeout(function() {
      heart.remove();
    }, 6500);
  }

  setInterval(createHeart, 500);

  // PLAYFUL NO BUTTON
  var noBtn = document.getElementById("noBtn");
  var arena = document.getElementById("arena");

  function moveNo() {
    var maxX = Math.max(0, arena.clientWidth - noBtn.offsetWidth);
    var maxY = Math.max(0, arena.clientHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
  }

  noBtn.addEventListener("pointerenter", moveNo);
  noBtn.addEventListener("click", moveNo);

  // YES BUTTON
  var yesBtn = document.getElementById("yesBtn");

  yesBtn.addEventListener("click", function() {
    nextPage("finalPage");

    for (var i = 0; i < 35; i++) {
      setTimeout(createHeart, i * 100);
    }
  });

});
