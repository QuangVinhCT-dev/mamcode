/* Devicon marks are decorative course identifiers; their original SVG artwork is used unchanged. */
(function () {
  const MC = window.MamCode;
  const icons = {
    html: 'html5-original.svg',
    css: 'css3-original.svg',
    js: 'javascript-original.svg',
    python: 'python-original.svg',
    career: 'git-original.svg'
  };

  MC.courseIcon = function (courseId, extraClass) {
    const file = icons[courseId];
    if (!file) return '';
    const className = extraClass ? 'course-icon__image ' + extraClass : 'course-icon__image';
    return '<img class="' + className + '" src="assets/icons/' + file + '" alt="" />';
  };
})();
