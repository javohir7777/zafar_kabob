console.log("Home frontend javascript file");

(function () {
  const sphereEl = document.querySelector(".sphere-animation");
  if (!sphereEl || typeof anime === "undefined") return;

  const spherePathEls = sphereEl.querySelectorAll(".sphere path");
  const pathLength = spherePathEls.length;
  const animations = [];

  // Harakatni kamaytirishni so'ragan foydalanuvchilar uchun animatsiyasiz
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // "Nafas olish": chiziqlar to'lqinsimon yorishib-xiralashadi
  const breathAnimation = anime({
    begin: function () {
      for (let i = 0; i < pathLength; i++) {
        animations.push(
          anime({
            targets: spherePathEls[i],
            stroke: {
              value: ["rgba(34,211,238,1)", "rgba(99,102,241,.45)"],
              duration: 500,
            },
            translateX: [2, -4],
            translateY: [2, -4],
            easing: "easeOutQuad",
            autoplay: false,
          }),
        );
      }
    },
    update: function (ins) {
      animations.forEach(function (animation, i) {
        let percent = (1 - Math.sin(i * 0.35 + 0.0022 * ins.currentTime)) / 2;
        animation.seek(animation.duration * percent);
      });
    },
    duration: Infinity,
    autoplay: false,
  });

  // Boshlanishda chiziqlar birin-ketin chizilib chiqadi
  const introAnimation = anime
    .timeline({
      autoplay: false,
    })
    .add(
      {
        targets: spherePathEls,
        strokeDashoffset: {
          value: [anime.setDashoffset, 0],
          duration: 3900,
          easing: "easeInOutCirc",
          delay: anime.stagger(190, { direction: "reverse" }),
        },
        duration: 2000,
        delay: anime.stagger(60, { direction: "reverse" }),
        easing: "linear",
      },
      0,
    );

  // Sfera soyasi sekin siljiydi
  const shadowAnimation = anime({
    targets: "#sphereFill",
    x1: "25%",
    x2: "25%",
    y1: "0%",
    y2: "75%",
    duration: 30000,
    easing: "easeOutQuint",
    autoplay: false,
  });

  function init() {
    introAnimation.play();
    breathAnimation.play();
    shadowAnimation.play();
  }

  init();
})();
