import { useEffect } from 'react';

const CARD_SELECTOR = '[data-magic-card], article, section, div, aside, li, a, button, [role="button"]';

function isCardSurface(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  if (rect.width < 96 || rect.height < 64) return false;

  const style = window.getComputedStyle(element);
  const hasSurface =
    (style.backgroundColor !== 'transparent' && style.backgroundColor !== 'rgba(0, 0, 0, 0)') ||
    style.backgroundImage !== 'none';
  const hasBorder = Number.parseFloat(style.borderTopWidth) > 0 && style.borderTopStyle !== 'none';
  const hasShadow = style.boxShadow !== 'none';

  return Number.parseFloat(style.borderTopLeftRadius) >= 8 && (hasSurface || hasBorder || hasShadow);
}

function findCard(target: EventTarget | null, root: HTMLElement): HTMLElement | null {
  let element = target instanceof Element ? target : null;
  if (!element || !root.contains(element)) return null;

  while (element && element !== root) {
    if (element instanceof HTMLElement && element.matches(CARD_SELECTOR) && isCardSurface(element)) {
      return element;
    }
    element = element.parentElement;
  }

  return null;
}

export function MagicBentoEffects() {
  useEffect(() => {
    const root = document.getElementById('root');
    if (!root) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)');
    let activeCard: HTMLElement | null = null;
    let pointerFrame = 0;
    let touchReleaseTimer = 0;
    let latestPointer: { target: EventTarget | null; x: number; y: number } | null = null;

    const prepareCard = (card: HTMLElement) => {
      if (card.dataset.magicBentoReady) return;

      card.dataset.magicBentoReady = 'true';
      card.classList.add('magic-bento-card');
      if (window.getComputedStyle(card).position === 'static') {
        card.dataset.magicBentoPosition = 'relative';
      }

      const cardRect = card.getBoundingClientRect();
      for (const image of card.querySelectorAll('img')) {
        const imageRect = image.getBoundingClientRect();
        if (
          imageRect.width >= 96 &&
          imageRect.height >= 64 &&
          imageRect.width * imageRect.height >= cardRect.width * cardRect.height * 0.08
        ) {
          image.dataset.magicBentoImage = 'true';
          card.dataset.magicBentoImage = 'true';
        }
      }

      const spotlight = document.createElement('span');
      spotlight.className = 'magic-bento-card__spotlight';
      spotlight.setAttribute('aria-hidden', 'true');

      const pixels = document.createElement('span');
      pixels.className = 'magic-bento-card__pixels';
      pixels.setAttribute('aria-hidden', 'true');

      const reflection = document.createElement('span');
      reflection.className = 'magic-bento-card__reflection';
      reflection.setAttribute('aria-hidden', 'true');

      const border = document.createElement('span');
      border.className = 'magic-bento-card__border';
      border.setAttribute('aria-hidden', 'true');

      const glow = document.createElement('span');
      glow.className = 'magic-bento-card__glow';
      glow.setAttribute('aria-hidden', 'true');

      card.append(spotlight, pixels, reflection, border, glow);
    };

    const setActiveCard = (card: HTMLElement | null, x?: number, y?: number) => {
      if (activeCard !== card) {
        if (activeCard) {
          delete activeCard.dataset.magicBentoActive;
          delete activeCard.dataset.magicBentoPosition;
        }
        activeCard = card;
      }

      if (!card || motionPreference.matches) return;
      prepareCard(card);
      card.dataset.magicBentoActive = 'true';

      const rect = card.getBoundingClientRect();
      const localX = (x ?? rect.left + rect.width / 2) - rect.left;
      const localY = (y ?? rect.top + rect.height / 2) - rect.top;
      card.style.setProperty('--magic-x', `${localX}px`);
      card.style.setProperty('--magic-y', `${localY}px`);
      const maxTilt = Math.min(4, Math.max(1.5, rect.width * 0.012));
      card.style.setProperty(
        '--magic-tilt-x',
        `${((localX / rect.width - 0.5) * maxTilt * 2).toFixed(2)}deg`
      );
      card.style.setProperty(
        '--magic-tilt-y',
        `${((0.5 - localY / rect.height) * maxTilt * 2).toFixed(2)}deg`
      );
      const angle = (Math.atan2(localY - rect.height / 2, localX - rect.width / 2) * 180) / Math.PI + 125;
      card.style.setProperty('--magic-angle', `${angle}deg`);
    };

    const clearActiveCard = () => {
      window.clearTimeout(touchReleaseTimer);
      touchReleaseTimer = 0;
      setActiveCard(null);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (motionPreference.matches || event.pointerType === 'touch') return;

      latestPointer = { target: event.target, x: event.clientX, y: event.clientY };
      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        if (!latestPointer) return;
        const card = findCard(latestPointer.target, root);
        setActiveCard(card, latestPointer.x, latestPointer.y);
      });
    };

    const onFocusIn = (event: FocusEvent) => {
      const card = findCard(event.target, root);
      if (card) setActiveCard(card);
    };

    const onFocusOut = (event: FocusEvent) => {
      if (activeCard && event.relatedTarget instanceof Node && activeCard.contains(event.relatedTarget)) return;
      clearActiveCard();
    };

    const onClick = (event: MouseEvent) => {
      if (motionPreference.matches || event.button !== 0) return;

      const card = findCard(event.target, root);
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = event.detail === 0 ? rect.width / 2 : event.clientX - rect.left;
      const y = event.detail === 0 ? rect.height / 2 : event.clientY - rect.top;
      setActiveCard(card, rect.left + x, rect.top + y);
      const diameter = Math.ceil(Math.hypot(rect.width, rect.height) * 2);
      const ripple = document.createElement('span');

      ripple.className = 'magic-bento-card__ripple';
      ripple.setAttribute('aria-hidden', 'true');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.width = `${diameter}px`;
      ripple.style.height = `${diameter}px`;
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
      card.appendChild(ripple);

      if (coarsePointer.matches) {
        window.clearTimeout(touchReleaseTimer);
        touchReleaseTimer = window.setTimeout(clearActiveCard, 760);
      }
    };

    const onMotionPreferenceChange = () => {
      if (motionPreference.matches) clearActiveCard();
    };

    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', clearActiveCard);
    root.addEventListener('focusin', onFocusIn);
    root.addEventListener('focusout', onFocusOut);
    root.addEventListener('click', onClick);
    motionPreference.addEventListener('change', onMotionPreferenceChange);

    return () => {
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      clearActiveCard();
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', clearActiveCard);
      root.removeEventListener('focusin', onFocusIn);
      root.removeEventListener('focusout', onFocusOut);
      root.removeEventListener('click', onClick);
      motionPreference.removeEventListener('change', onMotionPreferenceChange);
    };
  }, []);

  return null;
}
