'use strict';

// Fill only after the launch condition and an ISO timestamp with time zone are approved.
const promotion = Object.freeze({ launch: false, endsAt: '' });
const promotionEnd = Date.parse(promotion.endsAt);
if (promotion.launch && Number.isFinite(promotionEnd) && promotionEnd > Date.now()) {
  const copy = document.querySelector('[data-promo-copy]');
  const deadline = document.querySelector('[data-promo-end]');
  const date = new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo',
  }).format(promotionEnd);
  deadline.dateTime = new Date(promotionEnd).toISOString();
  deadline.textContent = 'Até ' + date + ' (horário de Brasília)';
  deadline.hidden = false;
  const launchCopy = copy.textContent;
  const dayInBrasilia = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const finalDay = dayInBrasilia.format(promotionEnd);
  function checkDeadline() {
    const now = Date.now();
    const remaining = promotionEnd - now;
    if (remaining > 0) {
      copy.textContent = dayInBrasilia.format(now) === finalDay
        ? 'OFERTA VÁLIDA SOMENTE HOJE — A PARTIR DE R$ 9,90'
        : launchCopy;
      window.setTimeout(checkDeadline, Math.min(remaining, 60000));
      return;
    }
    copy.textContent = 'COMECE SEUS ESTUDOS POR APENAS R$ 9,90';
    deadline.hidden = true;
  }
  checkDeadline();
}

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
