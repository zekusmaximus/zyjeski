// Native disclosures keep collapsed menus out of the tab order, even without JS.
const disclosures = document.querySelectorAll('.masthead details');
for (const disclosure of disclosures) {
  const closeIfOutside = event => {
    if (disclosure.open && !disclosure.contains(event.target)) disclosure.open = false;
  };
  document.addEventListener('click', closeIfOutside);
  document.addEventListener('focusin', closeIfOutside);
  disclosure.addEventListener('keydown', event => {
    if (event.key === 'Escape' && disclosure.open) {
      disclosure.open = false;
      disclosure.querySelector('summary').focus();
    }
  });
}

function preference(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {
    // Controls still work for this page if storage is disabled.
  }
}

const preferences = document.querySelector('.display-options');
preferences.hidden = false;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
for (const checkbox of preferences.querySelectorAll('[data-setting]')) {
  const setting = checkbox.dataset.setting;
  const key = 'accessibility-' + setting;
  const apply = () => document.body.classList.toggle(setting, checkbox.checked);
  checkbox.checked = preference(key) === 'true';
  if (setting === 'reduced-motion') {
    const sync = () => {
      checkbox.disabled = motion.matches;
      checkbox.checked = motion.matches || preference(key) === 'true';
      apply();
    };
    motion.addEventListener('change', sync);
    sync();
  }
  apply();
  checkbox.addEventListener('change', () => {
    preference(key, checkbox.checked);
    apply();
  });
}
const size = document.querySelector('#reading-size');
size.value = preference('reading-size') || 'normal';
document.body.dataset.size = size.value;
size.addEventListener('change', () => {
  document.body.dataset.size = size.value;
  preference('reading-size', size.value);
});

const copy = document.querySelector('#copy-link');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      copy.textContent = 'Copied!';
    } catch {
      copy.textContent = 'Select the address to copy';
    }
    setTimeout(() => { copy.textContent = 'Copy link'; }, 3000);
  });
}

const signup = document.querySelector('#fiction-signup');
if (signup) {
  signup.hidden = false;
  const status = document.querySelector('#signup-status');
  const submit = signup.querySelector('button');
  signup.addEventListener('submit', async event => {
    event.preventDefault();
    submit.disabled = true;
    status.textContent = 'Subscribing…';
    try {
      const response = await fetch(signup.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: signup.elements.email.value, groups: ['138542836936083268'] })
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      signup.hidden = true;
      status.textContent = 'Thank you! Check your inbox for a confirmation email.';
    } catch {
      status.textContent = 'We couldn’t complete your signup. Please try again later.';
      submit.disabled = false;
    }
  });
}
