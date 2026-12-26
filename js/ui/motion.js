/* Chuyển động giao diện tùy chọn qua GSAP, không ảnh hưởng khả năng sử dụng khi CDN vắng mặt */
(function () {
  const MC = window.MamCode;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function splitHeroTitle(title) {
    const lines = [[]];
    Array.prototype.slice.call(title.childNodes).forEach(function (node) {
      if (node.nodeName === 'BR') lines.push([]);
      else lines[lines.length - 1].push(node);
    });

    while (title.firstChild) title.removeChild(title.firstChild);
    lines.forEach(function (nodes) {
      const line = document.createElement('span');
      line.className = 'hero__title-line';
      line.style.display = 'block';
      nodes.forEach(function (node) { line.appendChild(node); });
      title.appendChild(line);
    });

    return title.querySelectorAll('.hero__title-line');
  }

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

  function animateProgress(root) {
    if (window.gsap && !reducedMotion.matches) {
      root.querySelectorAll('.progress-bar__fill').forEach(function (fill) {
        window.gsap.fromTo(fill, { scaleX: 0 }, {
          scaleX: 1,
          duration: 0.7,
          ease: 'elastic.out(1, 0.72)',
          clearProps: 'transform'
        });
      });
    }
  }

  function animateReveal(root) {
    if (window.gsap && window.ScrollTrigger && !reducedMotion.matches) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      root.querySelectorAll('.card-grid, .stats-grid, .glossary-list').forEach(function (group) {
        const items = Array.prototype.slice.call(group.children);
        if (!items.length) return;
        window.gsap.fromTo(items, { opacity: 0, y: 20 }, {
          opacity: 1,
          y: 0,
          duration: 0.46,
          stagger: 0.075,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 88%',
            once: true
          }
        });
      });

      root.querySelectorAll('.section-title, .section-sub').forEach(function (item) {
        window.gsap.fromTo(item, { opacity: 0, y: 18 }, {
          opacity: 1,
          y: 0,
          duration: 0.42,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            once: true
          }
        });
      });
    }
  }

  function bindMagneticCta(root) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    root.querySelectorAll('.hero__actions .btn-primary').forEach(function (button) {
      button.addEventListener('pointermove', function (event) {
        if (window.gsap && !reducedMotion.matches) {
          const bounds = button.getBoundingClientRect();
          const offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
          const offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;
          const distance = Math.sqrt(offsetX * offsetX + offsetY * offsetY);
          const scale = distance > 6 ? 6 / distance : 1;
          const x = offsetX * scale;
          const y = offsetY * scale;
          window.gsap.to(button, { x: x, y: y, duration: 0.22, ease: 'power2.out', overwrite: 'auto' });
        }
      });
      button.addEventListener('pointerleave', function () {
        if (window.gsap && !reducedMotion.matches) {
          window.gsap.to(button, { x: 0, y: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto' });
        }
      });
    });
  }

  function bindCardHover(root) {
    root.querySelectorAll('.card:not([data-motion-hover-bound])').forEach(function (card) {
      card.setAttribute('data-motion-hover-bound', 'true');
      card.addEventListener('pointerenter', function () {
        if (window.gsap && !reducedMotion.matches) {
          window.gsap.to(card, { y: -3, scale: 1.008, duration: 0.24, ease: 'back.out(1.5)', overwrite: 'auto' });
        }
      });
      card.addEventListener('pointerleave', function () {
        if (window.gsap && !reducedMotion.matches) {
          window.gsap.to(card, { y: 0, scale: 1, duration: 0.28, ease: 'power2.out', overwrite: 'auto' });
        }
      });
    });
  }

  MC.motion = {
    beforeRouteChange: function () {
      const root = document.getElementById('app-main');
      if (window.gsap) {
        if (root) {
          window.gsap.killTweensOf(root);
          window.gsap.killTweensOf(root.querySelectorAll('*'));
        }
        if (window.ScrollTrigger) {
          window.ScrollTrigger.getAll().forEach(function (trigger) { trigger.kill(); });
        }
      }
    },

    routeChanged: function (root, routeName) {
      bindSpotlight(root);
      bindCardHover(root);
      if (window.gsap && !reducedMotion.matches) {
        if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
        window.gsap.fromTo(root, { opacity: 0, y: 8 }, {
          opacity: 1,
          y: 0,
          duration: 0.24,
          ease: 'power2.out',
          clearProps: 'transform'
        });

        if (routeName === 'home') {
          const title = root.querySelector('.hero__title');
          const lines = title ? splitHeroTitle(title) : [];
          if (lines.length) {
            window.gsap.fromTo(lines, { opacity: 0, y: 20 }, {
              opacity: 1,
              y: 0,
              duration: 0.46,
              stagger: 0.085,
              ease: 'power2.out',
              delay: 0.04,
              clearProps: 'transform'
            });
          }
          const canvas = document.getElementById('universe-canvas');
          if (canvas && canvas.style.display !== 'none') {
            const opacity = Number(canvas.style.opacity);
            window.gsap.fromTo(canvas, { opacity: 0 }, {
              opacity: Number.isFinite(opacity) ? opacity : 1,
              duration: 0.62,
              ease: 'power1.out'
            });
          }
          bindMagneticCta(root);
        }

        if (routeName !== 'lesson') animateReveal(root);
        animateProgress(root);
      }
    },

    lessonResult: function (root, gradeBox, passed) {
      if (reducedMotion.matches) return;

      const result = gradeBox.querySelector('.grade-result--' + (passed ? 'pass' : 'fail'));
      if (passed) {
        const progress = root.querySelector('.lesson-topbar__progress');
        const fill = progress && progress.querySelector('.progress-bar__fill');
        if (progress && fill) {
          progress.classList.remove('is-grade-pass');
          void progress.offsetWidth;
          progress.classList.add('is-grade-pass');
        }

        const button = root.querySelector('[data-btn-submit]');
        if (button && window.MamCode.universe && typeof window.MamCode.universe.burst === 'function') {
          const bounds = button.getBoundingClientRect();
          window.MamCode.universe.burst(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
        }
      }

      if (window.gsap && result) {
        if (passed) {
          window.gsap.fromTo(result, { opacity: 0, y: 8 }, {
            opacity: 1,
            y: 0,
            duration: 0.22,
            ease: 'power2.out',
            clearProps: 'transform'
          });
        } else {
          window.gsap.fromTo(result, { x: 0 }, {
            keyframes: [
              { x: -2.5, duration: 0.045 },
              { x: 2.5, duration: 0.09 },
              { x: -2.5, duration: 0.09 },
              { x: 0, duration: 0.045 }
            ],
            ease: 'none',
            clearProps: 'transform',
            overwrite: 'auto'
          });
        }
      }
    }
  };
})();
