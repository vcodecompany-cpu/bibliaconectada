'use strict';

/* Flash promotion ends at midnight Jan 2, 2027 in São Paulo (Jan 1 inclusive). */
if (Date.now() >= Date.parse('2027-01-02T00:00:00-03:00')) {
  const flashTitle = document.querySelector('.offer-copy strong');
  if (flashTitle) flashTitle.textContent = 'GUIA DIGITAL A PARTIR DE R$ 9,90';
}

const slides = document.querySelector('.slides');
const pages = Array.from(slides.children);
const controls = document.querySelector('.controls');
const count = document.querySelector('#gallery-count');
const [previous, next] = controls.querySelectorAll('button');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let visiblePages = 1;

function updateControls() {
  visiblePages = Number(getComputedStyle(slides).getPropertyValue('--visible-pages'));
  const left = slides.getBoundingClientRect().left;
  current = pages.reduce((closest, page, index) =>
    Math.abs(page.getBoundingClientRect().left - left) <
    Math.abs(pages[closest].getBoundingClientRect().left - left) ? index : closest, 0);
  const end = Math.min(current + visiblePages, pages.length);
  const range = visiblePages === 1 ? current + 1 : `${current + 1}–${end}`;
  const label = `${range} de ${pages.length}`;
  if (count.textContent !== label) count.textContent = label;
  previous.setAttribute('aria-disabled', String(current === 0));
  next.setAttribute('aria-disabled', String(end === pages.length));
}

function moveTo(index) {
  if (index < 0 || index > pages.length - visiblePages) return;
  const offset = pages[index].getBoundingClientRect().left - slides.getBoundingClientRect().left;
  slides.scrollBy({ left: offset, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
}

previous.addEventListener('click', () => moveTo(current - 1));
next.addEventListener('click', () => moveTo(current + 1));
slides.addEventListener('scroll', updateControls, { passive: true });
window.addEventListener('resize', updateControls);
slides.addEventListener('keydown', (event) => {
  if (event.target !== slides || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const targets = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: pages.length - visiblePages };
  moveTo(targets[event.key]);
});
controls.hidden = false;
updateControls();

const dialog = document.querySelector('.sample-dialog');
const enlargedImage = dialog.querySelector('img');
const enlargedTitle = dialog.querySelector('h3');
const zoomButton = dialog.querySelector('[data-sample-zoom]');
const imageScroll = dialog.querySelector('.sample-scroll');
let openedFrom;

slides.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || typeof dialog.showModal !== 'function') return;
  event.preventDefault();
  openedFrom = link;
  enlargedImage.alt = link.querySelector('img').alt;
  enlargedImage.src = link.href;
  enlargedTitle.textContent = enlargedImage.alt;
  dialog.showModal();
  imageScroll.scrollTo(0, 0);
});

zoomButton.addEventListener('click', () => {
  const zoomed = dialog.toggleAttribute('data-zoomed');
  zoomButton.setAttribute('aria-pressed', String(zoomed));
  zoomButton.textContent = zoomed ? 'Ajustar à tela' : 'Ampliar';
  imageScroll.scrollTo(0, 0);
  if (zoomed) imageScroll.focus({ preventScroll: true });
});

dialog.addEventListener('close', () => {
  dialog.removeAttribute('data-zoomed');
  zoomButton.setAttribute('aria-pressed', 'false');
  zoomButton.textContent = 'Ampliar';
  openedFrom?.focus({ preventScroll: true });
});
