// MatchCard.js — Glassmorphism match card component
import { getTeam } from '../data/teams.js';

export function renderMatchCard(match) {
  const home = getTeam(match.homeTeam);
  const away = getTeam(match.awayTeam);
  const isLive = match.status === 'LIVE';

  return `
    <a href="#/match/${match.id}" class="match-card glass ${isLive ? 'match-card--live' : ''}" id="match-card-${match.id}">
      <div class="match-card__header">
        <span class="match-card__competition">${match.competition}</span>
        ${isLive ? `
          <span class="match-card__live-badge" id="live-badge-${match.id}">
            <span class="live-dot"></span>
            LIVE Ovr ${match.minute}
          </span>
        ` : `
          <span class="match-card__status-badge match-card__status-badge--ft">FT</span>
        `}
      </div>

      <div class="match-card__body">
        <div class="match-card__team">
          <span class="match-card__badge" style="background:${home.primaryColor}">${home.badge}</span>
          <span class="match-card__team-name">${home.shortName}</span>
        </div>

        <div class="match-card__score">
          <span class="match-card__score-num">${match.homeScore}</span>
          <span class="match-card__score-sep">—</span>
          <span class="match-card__score-num">${match.awayScore}</span>
        </div>

        <div class="match-card__team">
          <span class="match-card__badge" style="background:${away.primaryColor}">${away.badge}</span>
          <span class="match-card__team-name">${away.shortName}</span>
        </div>
      </div>

      <div class="match-card__footer">
        <span class="match-card__venue">📍 ${match.venue}</span>
        <span class="match-card__events">${match.events.length} events</span>
      </div>

      ${isLive ? `<div class="match-card__glow"></div>` : ''}
    </a>
  `;
}
