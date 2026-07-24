const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.classList.toggle('active');
  mobileNav.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.classList.remove('active');
    mobileNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      window.setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const codeTabs = document.querySelectorAll('.code-tab');
const codePanels = document.querySelectorAll('.code-block');

codeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.code;
    codeTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
    });
    codePanels.forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === target));
  });
});

const copyButton = document.querySelector('.copy-button');
copyButton?.addEventListener('click', async () => {
  const activeCode = document.querySelector('.code-block.active code')?.textContent ?? '';
  try {
    await navigator.clipboard.writeText(activeCode);
    const label = copyButton.querySelector('span');
    label.textContent = 'Copied';
    window.setTimeout(() => (label.textContent = 'Copy'), 1600);
  } catch {
    // Clipboard access may be unavailable when opened directly from the file system.
    copyButton.querySelector('span').textContent = 'Select code';
  }
});
