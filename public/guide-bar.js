// The guide as a course: which pages were read to their end, kept in this browser only.
(() => {
  const KEY = 'daftr-guide-read';
  const course = document.querySelector('.course');
  const rail = '[data-testid="user-guide-rail"]';

  if (!course) return;

  const read = new Set(stored());

  function stored() {
    try {
      const pages = JSON.parse(localStorage.getItem(KEY) ?? '[]');

      return Array.isArray(pages) ? pages : [];
    } catch {
      return [];
    }
  }

  function show() {
    const lessons = [...course.querySelectorAll('[data-page]')];
    const done = lessons.filter(({ dataset }) => read.has(dataset.page));
    const line = course.querySelector('.course-read');

    for (const lesson of done) {
      lesson.dataset.read = '';
      lesson.querySelector('i').title = course.dataset.done;
    }

    for (const chapter of course.querySelectorAll('details')) {
      const pages = [...chapter.querySelectorAll('[data-page]')];

      chapter.toggleAttribute('data-read', pages.every(({ dataset }) => read.has(dataset.page)));
    }

    line.hidden = false;
    line.querySelector('span').textContent = line.dataset.read.replace('{n}', done.length).replace('{all}', lessons.length);
    line.querySelector('progress').value = done.length;
  }

  function look() {
    const page = document.querySelector(`${rail} + div`);

    // Under the open list on a phone it has no height, and is not being read.
    if (!page?.clientHeight) return;

    const sections = [...course.querySelectorAll('[aria-current="page"] + ul a')];
    const top = page.getBoundingClientRect().top;
    const passed = sections.filter(({ hash }) => {
      const section = document.getElementById(decodeURIComponent(hash.slice(1)));

      return section && section.getBoundingClientRect().top - top < 120;
    });

    for (const link of sections) link.toggleAttribute('data-here', link === passed.at(-1));

    if (read.has(course.dataset.open) || page.scrollTop + page.clientHeight < page.scrollHeight - 80) return;

    read.add(course.dataset.open);

    try {
      localStorage.setItem(KEY, JSON.stringify([...read]));
    } catch {
      // A browser that keeps nothing still shows the guide.
    }

    show();
  }

  // On a phone the list covers the page: a section's link has to uncover it.
  course.addEventListener('click', (event) => {
    if (event.target.closest('ul a') && document.querySelector(`${rail}[data-open="true"]`)) {
      document.querySelector('[data-testid="user-guide-contents-button"]')?.click();
    }
  });

  show();
  course.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'center' });
  document.addEventListener('scroll', look, { capture: true, passive: true });
  addEventListener('load', () => setTimeout(look, 1500));
})();
