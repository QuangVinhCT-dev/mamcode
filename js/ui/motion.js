/* Chuyển động giao diện tùy chọn qua GSAP, không ảnh hưởng khả năng sử dụng khi CDN vắng mặt */
(function () {
  const MC = window.MamCode;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function bindSpotlight(root) {
    root.querySelectorAll('.card:not([data-spotlight-bound])').forEach(function (card) {
      card.setAttribute('data-spotlight-bound', 'true');
      let frame = 0;
      let x = 0;
      let y = 0;

      card.addEventListener('pointermove', function (event) {
        const bounds = card.getBoundingClientRect();
        x = event.clientX - bounds.left;
        y = event.clientY - bounds.top;
        if (frame) return;
        frame = window.requestAnimationFrame(function () {
          card.style.setProperty('--mx', x + 'px');
          card.style.setProperty('--my', y + 'px');
          frame = 0;
        });
      }, { passive: true });
    });
  }

  function animateProgress(root, gsap) {
    root.querySelectorAll('.progress-bar__fill').forEach(function (fill) {
      gsap.fromTo(fill, { scaleX: 0 }, {
        scaleX: 1,
        duration: 0.7,
        ease: 'elastic.out(1, 0.72)',
        clearProps: 'transform'
      });
    });
  }

  MC.motion = {
    routeChanged: function (root, routeName) {
      bindSpotlight(root);
      const gsap = window.gsap;
      if (!gsap || reducedMotion.matches || routeName === 'lesson') return;

      gsap.fromTo(root, { opacity: 0, y: 5 }, {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: 'power2.out',
        clearProps: 'transform'
      });

      if (routeName === 'home') {
        const entrance = root.querySelectorAll('.hero > *');
        gsap.fromTo(entrance, { opacity: 0, y: 10 }, {
          opacity: 1,
          y: 0,
          duration: 0.46,
          stagger: 0.08,
          ease: 'power2.out',
          delay: 0.06
        });
      }

      animateProgress(root, gsap);
      root.querySelectorAll('.card').forEach(function (card) {
        card.addEventListener('pointerenter', function () {
          gsap.to(card, { y: -3, scale: 1.008, duration: 0.24, ease: 'back.out(1.5)', overwrite: 'auto' });
        });
        card.addEventListener('pointerleave', function () {
          gsap.to(card, { y: 0, scale: 1, duration: 0.28, ease: 'power2.out', overwrite: 'auto' });
        });
      });
    }
  };
})();
