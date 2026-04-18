// FanCard.js — Fan profile card component
import { getTeam } from '../data/teams.js';
import { isConnected, toggleConnection } from '../state.js';

export function renderFanCard(fan, options = {}) {
  const { compact = false } = options;
  const connected = isConnected(fan.id);

  return `
    <div class="fan-card glass ${compact ? 'fan-card--compact' : ''} animate-fade-in"
         id="fan-card-${fan.id}">
      <div class="fan-card__header">
        <div class="fan-card__avatar-wrap">
          <span class="fan-card__avatar">${fan.avatar}</span>
          ${fan.online ? '<span class="fan-card__online-dot"></span>' : ''}
        </div>
        <div class="fan-card__info">
          <a href="#/fan/${fan.id}" class="fan-card__name">${fan.name}</a>
          <div class="fan-card__teams">
            ${fan.teams.map(tid => {
              const team = getTeam(tid);
              return team ? `<span class="fan-card__team-badge" style="background:${team.primaryColor}" title="${team.name}">${team.badge}</span>` : '';
            }).join('')}
          </div>
        </div>
      </div>

      ${!compact ? `
        <p class="fan-card__bio">${fan.bio}</p>
        <div class="fan-card__stats">
          <div class="fan-card__stat">
            <span class="fan-card__stat-num">${fan.matchesWatched}</span>
            <span class="fan-card__stat-label">Matches</span>
          </div>
          <div class="fan-card__stat">
            <span class="fan-card__stat-num">${fan.connections}</span>
            <span class="fan-card__stat-label">Connections</span>
          </div>
          <div class="fan-card__stat">
            <span class="fan-card__stat-num">${fan.recentReactions}</span>
            <span class="fan-card__stat-label">Reactions</span>
          </div>
        </div>
      ` : ''}

      <button class="fan-card__connect-btn ${connected ? 'fan-card__connect-btn--connected' : ''}"
              data-fan-id="${fan.id}"
              id="connect-btn-${fan.id}">
        ${connected ? '✓ Connected' : '+ Connect'}
      </button>
    </div>
  `;
}

export function initFanCards() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.fan-card__connect-btn');
    if (!btn) return;

    const fanId = btn.dataset.fanId;
    toggleConnection(fanId);

    const nowConnected = isConnected(fanId);
    btn.className = `fan-card__connect-btn ${nowConnected ? 'fan-card__connect-btn--connected' : ''}`;
    btn.textContent = nowConnected ? '✓ Connected' : '+ Connect';

    // Ripple effect
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => { btn.style.transform = ''; }, 150);
  });
}
