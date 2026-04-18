// ReactionBar.js — Emoji reaction row per event
import { getReactions, addReaction } from '../state.js';

const reactionEmojis = [
  { emoji: '🔥', label: 'Fire' },
  { emoji: '🎉', label: 'Celebrate' },
  { emoji: '😱', label: 'Shocked' },
  { emoji: '😡', label: 'Angry' },
  { emoji: '💯', label: 'Perfect' },
];

export function renderReactionBar(eventId) {
  const reactions = getReactions(eventId);

  return `
    <div class="reaction-bar" id="reaction-bar-${eventId}" data-event-id="${eventId}">
      ${reactionEmojis.map(({ emoji, label }) => {
        const count = reactions[emoji] || 0;
        return `
          <button class="reaction-btn ${count > 0 ? 'reaction-btn--active' : ''}"
                  data-emoji="${emoji}"
                  data-event-id="${eventId}"
                  aria-label="React with ${label}"
                  id="reaction-${eventId}-${label.toLowerCase()}">
            <span class="reaction-btn__emoji">${emoji}</span>
            ${count > 0 ? `<span class="reaction-btn__count">${count}</span>` : ''}
          </button>
        `;
      }).join('')}
    </div>
  `;
}

export function initReactionBars() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.reaction-btn');
    if (!btn) return;

    const emoji = btn.dataset.emoji;
    const eventId = btn.dataset.eventId;

    addReaction(eventId, emoji);

    // Animate the count
    btn.classList.add('reaction-btn--active');
    const countEl = btn.querySelector('.reaction-btn__count');
    if (countEl) {
      countEl.style.animation = 'countPop 0.3s var(--ease-bounce)';
      const newCount = getReactions(eventId)[emoji] || 0;
      countEl.textContent = newCount;
      setTimeout(() => { countEl.style.animation = ''; }, 300);
    } else {
      const span = document.createElement('span');
      span.className = 'reaction-btn__count';
      span.textContent = '1';
      span.style.animation = 'countPop 0.3s var(--ease-bounce)';
      btn.appendChild(span);
    }

    // Burst effect
    btn.classList.add('reaction-btn--burst');
    setTimeout(() => btn.classList.remove('reaction-btn--burst'), 400);
  });
}
