// script.js - interactions: nav toggle, fake download actions, contact form
document.addEventListener('DOMContentLoaded', ()=> {
  // year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle (mobile)
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', ()=> {
    const nav = document.querySelector('.nav');
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', (!expanded).toString());
    nav.style.display = expanded ? 'none' : 'flex';
  });

  // Mock links - replace hrefs in HTML with real links
  const apkLink = document.getElementById('apkLink');
  apkLink.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Remplacez ce lien par l'URL réelle de votre APK ou du stockage (ex: Google Drive, Firebase Storage).');
  });

  // contact form - mock submit
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e)=> {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      alert('Merci de remplir tous les champs.');
      return;
    }
    // simulate sending
    document.getElementById('sendContact').textContent = 'Envoi...';
    setTimeout(()=> {
      document.getElementById('sendContact').textContent = 'Envoyer';
      alert('Merci '+name+' — votre message a bien été envoyé (simulation).');
      contactForm.reset();
    }, 900);
  });

  // accessibility: focus outlines for keyboard users
  document.body.addEventListener('keyup', (e) => {
    if(e.key === 'Tab') document.body.classList.add('show-focus');
  });
});
