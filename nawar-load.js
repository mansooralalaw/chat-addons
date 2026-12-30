// قائمة الإضافات اللي تتحمّل بالموقع — لإضافة أو إيقاف إضافة عدّل هالقائمة بس
(function () {
  var b = 'https://mansooralalaw.github.io/chat-addons/', v = Math.floor(Date.now() / 6e5);
  ['nawar-newyear.min.js', 'nawar-chess.min.js', 'nawar-sumer.min.js', 'nawar-snakes.min.js', 'nawar-prayer.min.js', 'nawar-tv.min.js', 'nawar-reels.min.js', 'nawar-status.min.js', 'nawar-vip.min.js', 'nawar-quiz.min.js', 'nawar-yt.min.js', 'nawar-matches.min.js', 'nawar-ludo.min.js', 'nawar-sahra.min.js'].forEach(function (f) {
    var s = document.createElement('script');
    s.src = b + f + '?v=' + v;
    s.async = false;
    document.head.appendChild(s);
  });
})();
