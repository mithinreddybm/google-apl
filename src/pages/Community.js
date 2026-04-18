// Community.js — Browse and connect with fans
import { fans } from '../data/fans.js';
import { teams } from '../data/teams.js';
import { getState } from '../state.js';
import { renderNavbar, initNavbar } from '../components/Navbar.js';
import { renderFanCard, initFanCards } from '../components/FanCard.js';
import { getLiveMatches } from '../data/matches.js';
import { getTeam } from '../data/teams.js';

export function renderCommunity() {
  const state = getState();
  const liveMatches = getLiveMatches();
  const app = document.getElementById('app');

  // Sort: online first, then by connections
  const sortedFans = [...fans].sort((a, b) => {
    if (a.online !== b.online) return b.online ? 1 : -1;
    return b.connections - a.connections;
  });

  app.innerHTML = `
    ${renderNavbar()}

    <main class="community" id="community-page">
      <div class="container">
        <header class="community__header animate-fade-in">
          <div>
            <h1 class="community__title">Fan Community</h1>
            <p class="community__subtitle">Connect with passionate fans, find your tribe</p>
          </div>
        </header>

        <!-- Trending Discussions -->
        ${liveMatches.length > 0 ? `
          <section class="community__trending animate-fade-in stagger-1" id="trending-section">
            <h2 class="community__section-title">🔥 Trending Discussions</h2>
            <div class="trending-grid">
              ${liveMatches.map(m => {
                const home = getTeam(m.homeTeam);
                const away = getTeam(m.awayTeam);
                return `
                  <a href="#/match/${m.id}" class="trending-card glass" id="trending-${m.id}">
                    <div class="trending-card__header">
                      <span class="live-dot"></span>
                      <span>LIVE · ${m.minute}'</span>
                    </div>
                    <div class="trending-card__match">
                      ${home.badge} ${home.shortName} ${m.homeScore} — ${m.awayScore} ${away.shortName} ${away.badge}
                    </div>
                    <div class="trending-card__meta">
                      💬 ${Math.floor(Math.random() * 200 + 50)} discussing · 🔥 ${Math.floor(Math.random() * 500 + 100)} reactions
                    </div>
                  </a>
                `;
              }).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Team Filter -->
        <section class="community__filters animate-fade-in stagger-2" id="community-filters">
          <h2 class="community__section-title">Filter by Team</h2>
          <div class="community__team-filters" id="team-filter-bar">
            <button class="filter-chip filter-chip--active" data-team="all" id="chip-all">All Fans</button>
            ${teams.map(team => `
              <button class="filter-chip" data-team="${team.id}" id="chip-${team.id}"
                      style="--chip-color:${team.primaryColor}">
                ${team.badge} ${team.shortName}
              </button>
            `).join('')}
          </div>
        </section>

        <!-- Fan Grid -->
        <section class="community__fans animate-fade-in stagger-3" id="fans-section">
          <div class="community__fan-grid" id="fan-grid">
            ${sortedFans.map(fan => renderFanCard(fan)).join('')}
          </div>
        </section>
      </div>
    </main>
  `;

  initNavbar();
  initFanCards();
  initTeamFilter();
}

function initTeamFilter() {
  const filterBar = document.getElementById('team-filter-bar');
  if (!filterBar) return;

  filterBar.addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;

    // Update active
    filterBar.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('filter-chip--active'));
    chip.classList.add('filter-chip--active');

    const teamId = chip.dataset.team;
    const fanGrid = document.getElementById('fan-grid');

    if (teamId === 'all') {
      const sorted = [...fans].sort((a, b) => {
        if (a.online !== b.online) return b.online ? 1 : -1;
        return b.connections - a.connections;
      });
      fanGrid.innerHTML = sorted.map(fan => renderFanCard(fan)).join('');
    } else {
      const filtered = fans.filter(f => f.teams.includes(teamId));
      fanGrid.innerHTML = filtered.length > 0
        ? filtered.map(fan => renderFanCard(fan)).join('')
        : '<p class="community__empty">No fans found for this team. Be the first!</p>';
    }

    initFanCards();
  });
}
