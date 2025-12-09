const nav = document.querySelector('.navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const revealItems = document.querySelectorAll('.reveal');
const contactForm = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');
const formStatus = document.getElementById('formStatus');

const TELEGRAM_TOKEN = '7815419498:AAG_zOKrL2Wu3o_RQjPdbgrXu9efQYNlRmo';
const TELEGRAM_CHAT_ID = '5824855928';

// Sticky nav + shadow
const onScroll = () => {
  if (window.scrollY > 8) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
};

// Mobile menu toggle
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click (mobile)
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));

// Smooth scroll (for older browsers)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

window.addEventListener('scroll', onScroll);
onScroll();

// Telegramga yuborish
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name').toString().trim();
    const email = formData.get('email').toString().trim();
    const message = formData.get('message').toString().trim();

    if (!name || !email || !message) return;

    const text = `🆕 Yangi xabar\n👤 Ism: ${name}\n📧 Email: ${email}\n💬 Xabar: ${message}`;

    sendBtn.disabled = true;
    sendBtn.textContent = 'Yuborilmoqda...';
    formStatus.textContent = 'Xabar yuborilmoqda...';

    try {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text,
          parse_mode: 'HTML',
        }),
      });

      if (!res.ok) throw new Error('Telegram xatosi');

      formStatus.textContent = 'Xabar yuborildi! Tez orada javob beraman.';
      contactForm.reset();
    } catch (err) {
      console.error(err);
      formStatus.textContent = 'Xato yuz berdi. Iltimos, qayta urinib ko‘ring.';
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Yuborish';
    }
  });
}

