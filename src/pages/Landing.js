// Landing.js — Hero landing page with team selector
import { teams } from '../data/teams.js';
import { getState, setSelectedTeams } from '../state.js';
import { getLiveMatches } from '../data/matches.js';
import { renderNavbar, initNavbar } from '../components/Navbar.js';
import { navigate } from '../router.js';

export function renderLanding() {
  const state = getState();
  const liveCount = getLiveMatches().length;
  const app = document.getElementById('app');

  app.innerHTML = `
    ${renderNavbar()}

    <main class="landing" id="landing-page">
      <!-- Hero Section -->
      <section class="hero" id="hero-section">
        <div class="hero__bg">
          <div class="hero__gradient"></div>
          <div class="hero__particles" id="hero-particles"></div>
        </div>

        <div class="hero__content container">
          <div class="hero__badge animate-fade-in">
            <span class="live-dot"></span>
            ${liveCount} matches live now
          </div>

          <h1 class="hero__title animate-fade-in stagger-1">
            Unite Through<br/>
            <span class="hero__title-accent">T20 Cricket</span>
          </h1>

          <p class="hero__subtitle animate-fade-in stagger-2">
            Connect with fans who share your passion. React to live match events, 
            discuss epic plays, and build your cricket community.
          </p>

          <div class="hero__actions animate-fade-in stagger-3">
            <a href="#/matches" class="btn btn--primary" id="hero-cta-matches">
              <span class="btn__pulse"></span>
              🏏 View Live Matches
            </a>
            <a href="#/community" class="btn btn--outline" id="hero-cta-community">
              👥 Explore Community
            </a>
          </div>
        </div>
      </section>

      <!-- Team Selector Section -->
      <section class="team-select" id="team-select-section">
        <div class="container">
          <h2 class="team-select__title animate-fade-in">Choose Your Teams</h2>
          <p class="team-select__subtitle animate-fade-in stagger-1">
            Select the teams you support to get personalized match feeds and fan connections
          </p>

          <div class="team-select__grid" id="team-select-grid">
            ${teams.map((team, i) => `
              <button class="team-select__item ${state.selectedTeams.includes(team.id) ? 'team-select__item--selected' : ''} animate-fade-in stagger-${Math.min(i + 1, 6)}"
                      data-team-id="${team.id}"
                      id="team-select-${team.id}"
                      style="--team-color: ${team.primaryColor}">
                <span class="team-select__badge">${team.badge}</span>
                <span class="team-select__name">${team.name}</span>
                <span class="team-select__league">${team.league}</span>
                <div class="team-select__check">✓</div>
              </button>
            `).join('')}
          </div>

          ${state.selectedTeams.length > 0 ? `
            <div class="team-select__confirm animate-fade-in">
              <button class="btn btn--primary btn--lg" id="team-confirm-btn">
                Continue with ${state.selectedTeams.length} team${state.selectedTeams.length > 1 ? 's' : ''} →
              </button>
            </div>
          ` : ''}
        </div>
      </section>

      <!-- Features Section -->
      <section class="features" id="features-section">
        <div class="container">
          <div class="features__grid">
            <div class="feature-card glass animate-fade-in stagger-1">
              <span class="feature-card__icon">⚡</span>
              <h3 class="feature-card__title">Live Reactions</h3>
              <p class="feature-card__desc">React to every goal, card, and dramatic moment as it happens. Share the emotion with thousands of fans.</p>
            </div>
            <div class="feature-card glass animate-fade-in stagger-2">
              <span class="feature-card__icon">💬</span>
              <h3 class="feature-card__title">Match Chat</h3>
              <p class="feature-card__desc">Discuss tactics, celebrate goals, and debate decisions in real-time match threads.</p>
            </div>
            <div class="feature-card glass animate-fade-in stagger-3">
              <span class="feature-card__icon">🤝</span>
              <h3 class="feature-card__title">Fan Connections</h3>
              <p class="feature-card__desc">Find fans who share your team loyalty. Build lasting connections through shared match experiences.</p>
            </div>
            <div class="feature-card glass animate-fade-in stagger-4">
              <span class="feature-card__icon">📊</span>
              <h3 class="feature-card__title">Match Timeline</h3>
              <p class="feature-card__desc">Follow every event with our interactive timeline. Never miss a key moment, even if you tuned in late.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="landing-footer">
        <div class="container">
          <p>🏏 FanConnect — Unite Through T20 Cricket</p>
        </div>
      </footer>
    </main>
  `;

  initNavbar();
  initTeamSelector();
  initParticles();
}

function initTeamSelector() {
  const grid = document.getElementById('team-select-grid');
  if (!grid) return;

  grid.addEventListener('click', (e) => {
    const item = e.target.closest('.team-select__item');
    if (!item) return;

    const teamId = item.dataset.teamId;
    const state = getState();
    let selected = [...state.selectedTeams];

    if (selected.includes(teamId)) {
      selected = selected.filter(id => id !== teamId);
    } else {
      selected.push(teamId);
    }

    setSelectedTeams(selected);

    // Toggle visual state
    item.classList.toggle('team-select__item--selected');

    // Update confirm button
    const section = document.getElementById('team-select-section');
    const existingConfirm = section.querySelector('.team-select__confirm');
    if (selected.length > 0) {
      if (existingConfirm) {
        existingConfirm.querySelector('button').textContent =
          `Continue with ${selected.length} team${selected.length > 1 ? 's' : ''} →`;
      } else {
        const confirmDiv = document.createElement('div');
        confirmDiv.className = 'team-select__confirm animate-fade-in';
        confirmDiv.innerHTML = `
          <button class="btn btn--primary btn--lg" id="team-confirm-btn">
            Continue with ${selected.length} team${selected.length > 1 ? 's' : ''} →
          </button>
        `;
        section.querySelector('.container').appendChild(confirmDiv);
      }
    } else if (existingConfirm) {
      existingConfirm.remove();
    }
  });

  // Confirm button
  document.addEventListener('click', (e) => {
    if (e.target.id === 'team-confirm-btn') {
      navigate('/matches');
    }
  });
}

function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero__particle';
    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation-delay: ${Math.random() * 5}s;
      animation-duration: ${3 + Math.random() * 4}s;
      opacity: ${0.1 + Math.random() * 0.3};
      width: ${2 + Math.random() * 4}px;
      height: ${2 + Math.random() * 4}px;
    `;
    container.appendChild(particle);
  }
}
