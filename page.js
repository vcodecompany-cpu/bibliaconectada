'use strict';

const promotionStart = Date.parse('2026-12-03T00:00:00-03:00');
const promotionEnd = Date.parse('2026-12-04T00:00:00-03:00');
const offerCopy = document.querySelector('[data-promo-copy]');
const regularCopy = offerCopy.textContent;

function updateOfferCopy() {
  const now = Date.now();
  const active = now >= promotionStart && now < promotionEnd;
  offerCopy.textContent = active
    ? 'OFERTA ESPECIAL SOMENTE HOJE — A PARTIR DE R$ 9,90'
    : regularCopy;
  const nextChange = now < promotionStart ? promotionStart : promotionEnd;
  if (now < nextChange) window.setTimeout(updateOfferCopy, Math.min(nextChange - now, 2147483647));
}

updateOfferCopy();

const slides = document.querySelector('.slides');
const pages = Array.from(slides.children);
const controls = document.querySelector('.controls');
const count = document.querySelector('#gallery-count');
const [previous, next] = controls.querySelectorAll('button');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;

function updateControls() {
  const left = slides.getBoundingClientRect().left;
  current = pages.reduce((closest, page, index) =>
    Math.abs(page.getBoundingClientRect().left - left) <
    Math.abs(pages[closest].getBoundingClientRect().left - left) ? index : closest, 0);
  const label = `${current + 1} de ${pages.length}`;
  if (count.textContent !== label) count.textContent = label;
  previous.setAttribute('aria-disabled', String(current === 0));
  next.setAttribute('aria-disabled', String(current === pages.length - 1));
}

function moveTo(index) {
  if (index < 0 || index >= pages.length) return;
  const offset = pages[index].getBoundingClientRect().left - slides.getBoundingClientRect().left;
  slides.scrollBy({ left: offset, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
}

previous.addEventListener('click', () => moveTo(current - 1));
next.addEventListener('click', () => moveTo(current + 1));
slides.addEventListener('scroll', updateControls, { passive: true });
slides.addEventListener('keydown', (event) => {
  if (event.target !== slides || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const targets = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: pages.length - 1 };
  moveTo(targets[event.key]);
});
controls.hidden = false;
updateControls();
