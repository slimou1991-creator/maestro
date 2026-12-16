const menu = document.getElementById('menu'), nav = document.getElementById('nav');
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('ouvert'));
nav.onclick = () => { nav.classList.remove('ouvert'); menu.setAttribute('aria-expanded', false); };

// Ouvert / Fermé, à l'heure d'Algérie
function majStatut() {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Algiers', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  const val = t => p.find(x => x.type === t).value;
  const debut = val('weekday') === 'Fri' ? 18 : 11;
  const ouvert = Number(val('hour')) >= debut;
  const s = document.getElementById('statut');
  s.textContent = ouvert ? 'Ouvert maintenant, jusqu’à 00h00' : `Fermé, ouverture à ${debut}h`;
  s.classList.toggle('on', ouvert);
  s.hidden = false;
}
majStatut();
setInterval(majStatut, 60000);

const zoom = document.getElementById('zoom'), grande = zoom.querySelector('img');
document.querySelectorAll('.galerie button').forEach(b => b.onclick = () => {
  const i = b.querySelector('img');
  grande.src = i.src;
  grande.alt = i.alt;
  zoom.showModal();
});
zoom.onclick = e => { if (e.target === zoom) zoom.close(); };

if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entrees => entrees.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  }));
  document.querySelectorAll('section:not(#accueil) h2').forEach(el => { el.classList.add('js-apparait'); obs.observe(el); });
}
