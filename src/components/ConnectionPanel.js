// ConnectionPanel.js — Sidebar panel suggesting fan connections
import { fans, getFansByTeam } from '../data/fans.js';
import { getState } from '../state.js';
import { renderFanCard } from './FanCard.js';

export function renderConnectionPanel(matchId, homeTeamId, awayTeamId) {
  const state = getState();
  const userTeams = state.selectedTeams || [];

  // Fans watching this match (fans who support either team)
  const watchingFans = fans.filter(f =>
    f.teams.includes(homeTeamId) || f.teams.includes(awayTeamId)
  ).slice(0, 4);

  // Fans with shared loyalty
  const sharedFans = userTeams.length > 0
    ? fans.filter(f => f.teams.some(t => userTeams.includes(t))).slice(0, 4)
    : fans.filter(f => f.online).slice(0, 4);

  return `
    <aside class="connection-panel" id="connection-panel">
      <div class="connection-panel__section">
        <h4 class="connection-panel__title">
          <span>👀</span> Fans Watching
        </h4>
        <div class="connection-panel__list">
          ${watchingFans.map(fan => renderFanCard(fan, { compact: true })).join('')}
        </div>
      </div>

      <div class="connection-panel__section">
        <h4 class="connection-panel__title">
          <span>🤝</span> ${userTeams.length > 0 ? 'Shared Loyalty' : 'Online Now'}
        </h4>
        <div class="connection-panel__list">
          ${sharedFans.map(fan => renderFanCard(fan, { compact: true })).join('')}
        </div>
      </div>

      <a href="#/community" class="connection-panel__see-all" id="panel-see-all">
        See All Fans →
      </a>
    </aside>
  `;
}
