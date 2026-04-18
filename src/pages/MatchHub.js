// MatchHub.js — Grid of live + recent matches
import { getLiveMatches, getRecentMatches } from '../data/matches.js';
import { renderNavbar, initNavbar } from '../components/Navbar.js';
import { renderMatchCard } from '../components/MatchCard.js';
import { getState } from '../state.js';
import { teams } from '../data/teams.js';

export function renderMatchHub() {
  const state = getState();
  const liveMatches = getLiveMatches();
  const recentMatches = getRecentMatches();
  const app = document.getElementById('app');

  app.innerHTML = `
    ${renderNavbar()}

    <main class="match-hub" id="match-hub-page">
      <div class="container">
        <header class="match-hub__header animate-fade-in">
          <div>
            <h1 class="match-hub__title">Match Center</h1>
            <p class="match-hub__subtitle">Follow live matches and catch up on recent results</p>
          </div>
          <div class="match-hub__filters" id="match-hub-filters">
            <button class="filter-btn filter-btn--active" data-filter="all" id="filter-all">All</button>
            <button class="filter-btn" data-filter="live" id="filter-live">
              <span class="live-dot"></span> Live
            </button>
            <button class="filter-btn" data-filter="ft" id="filter-ft">Finished</button>
          </div>
        </header>

        <!-- Live Matches -->
        <section class="match-hub__section" id="live-matches-section">
          <div class="match-hub__section-header">
            <h2 class="match-hub__section-title">
              <span class="live-dot live-dot--lg"></span>
              Live Now
            </h2>
            <span class="match-hub__section-count">${liveMatches.length} matches</span>
          </div>
          <div class="match-hub__grid" id="live-matches-grid">
            ${liveMatches.map(m => renderMatchCard(m)).join('')}
          </div>
        </section>

        <!-- Recent Matches -->
        <section class="match-hub__section" id="recent-matches-section">
          <div class="match-hub__section-header">
            <h2 class="match-hub__section-title">📋 Recent Results</h2>
            <span class="match-hub__section-count">${recentMatches.length} matches</span>
          </div>
          <div class="match-hub__grid" id="recent-matches-grid">
            ${recentMatches.map(m => renderMatchCard(m)).join('')}
          </div>
        </section>
      </div>
    </main>
  `;

  initNavbar();
  initFilters();

  const handleUpdate = () => {
    const liveGrid = document.getElementById('live-matches-grid');
    if (liveGrid) {
      liveGrid.innerHTML = getLiveMatches().map(m => renderMatchCard(m)).join('');
    }
  };
  window.addEventListener('matches-updated', handleUpdate);

  return () => {
    window.removeEventListener('matches-updated', handleUpdate);
  };
}

function initFilters() {
  const filters = document.getElementById('match-hub-filters');
  if (!filters) return;

  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    // Update active state
    filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('filter-btn--active'));
    btn.classList.add('filter-btn--active');

    const filter = btn.dataset.filter;
    const liveSection = document.getElementById('live-matches-section');
    const recentSection = document.getElementById('recent-matches-section');

    if (filter === 'all') {
      liveSection.style.display = '';
      recentSection.style.display = '';
    } else if (filter === 'live') {
      liveSection.style.display = '';
      recentSection.style.display = 'none';
    } else if (filter === 'ft') {
      liveSection.style.display = 'none';
      recentSection.style.display = '';
    }
  });
}
