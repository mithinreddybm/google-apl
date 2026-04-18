// FanProfile.js — Fan profile page
import { getFan } from '../data/fans.js';
import { getTeam } from '../data/teams.js';
import { getState, isConnected, toggleConnection } from '../state.js';
import { renderNavbar, initNavbar } from '../components/Navbar.js';
import { matches } from '../data/matches.js';

export function renderFanProfile(params) {
  const app = document.getElementById('app');
  let fan;

  if (params.id === 'user1') {
    fan = getState().currentUser;
  } else {
    fan = getFan(params.id);
  }

  if (!fan) {
    app.innerHTML = `
      ${renderNavbar()}
      <div class="container" style="padding-top:120px;text-align:center;">
        <h1>Fan not found</h1>
        <a href="#/community" style="color:var(--accent)">← Back to Community</a>
      </div>
    `;
    initNavbar();
    return;
  }

  const isUser = params.id === 'user1';
  const connected = isConnected(fan.id);

  // Get matches this fan watched (teams they support)
  const fanMatches = matches.filter(m =>
    fan.teams.includes(m.homeTeam) || fan.teams.includes(m.awayTeam)
  ).slice(0, 4);

  app.innerHTML = `
    ${renderNavbar()}

    <main class="fan-profile" id="fan-profile-page">
      <div class="container">
        <!-- Profile Header -->
        <div class="fan-profile__header glass animate-fade-in" id="fan-profile-header">
          <div class="fan-profile__avatar-section">
            <div class="fan-profile__avatar-wrap">
              <span class="fan-profile__avatar">${fan.avatar}</span>
              ${fan.online ? '<span class="fan-profile__online-dot"></span>' : ''}
            </div>
            <div class="fan-profile__identity">
              <h1 class="fan-profile__name">${fan.name}</h1>
              <p class="fan-profile__bio">${fan.bio}</p>
              <div class="fan-profile__teams">
                ${fan.teams.map(tid => {
                  const team = getTeam(tid);
                  return team ? `
                    <span class="fan-profile__team-pill" style="--team-color:${team.primaryColor}">
                      ${team.badge} ${team.name}
                    </span>
                  ` : '';
                }).join('')}
              </div>
            </div>
          </div>

          ${!isUser ? `
            <button class="btn ${connected ? 'btn--outline' : 'btn--primary'}"
                    id="profile-connect-btn"
                    data-fan-id="${fan.id}">
              ${connected ? '✓ Connected' : '+ Connect'}
            </button>
          ` : `
            <span class="fan-profile__you-badge">Your Profile</span>
          `}
        </div>

        <!-- Stats Row -->
        <div class="fan-profile__stats animate-fade-in stagger-1">
          <div class="fan-profile__stat glass">
            <span class="fan-profile__stat-icon">🏏</span>
            <span class="fan-profile__stat-num">${fan.matchesWatched}</span>
            <span class="fan-profile__stat-label">Matches Watched</span>
          </div>
          <div class="fan-profile__stat glass">
            <span class="fan-profile__stat-icon">🤝</span>
            <span class="fan-profile__stat-num">${fan.connections}</span>
            <span class="fan-profile__stat-label">Connections</span>
          </div>
          <div class="fan-profile__stat glass">
            <span class="fan-profile__stat-icon">🔥</span>
            <span class="fan-profile__stat-num">${fan.recentReactions}</span>
            <span class="fan-profile__stat-label">Reactions</span>
          </div>
          <div class="fan-profile__stat glass">
            <span class="fan-profile__stat-icon">📅</span>
            <span class="fan-profile__stat-num">${fan.joined || '2024'}</span>
            <span class="fan-profile__stat-label">Joined</span>
          </div>
        </div>

        <!-- Recent Matches -->
        <section class="fan-profile__section animate-fade-in stagger-2">
          <h2 class="fan-profile__section-title">Recent Matches</h2>
          <div class="fan-profile__matches">
            ${fanMatches.length > 0 ? fanMatches.map(m => {
              const home = getTeam(m.homeTeam);
              const away = getTeam(m.awayTeam);
              return `
                <a href="#/match/${m.id}" class="fan-profile__match-item glass">
                  <div class="fan-profile__match-teams">
                    <span>${home.badge} ${home.shortName}</span>
                    <span class="fan-profile__match-score">${m.homeScore} - ${m.awayScore}</span>
                    <span>${away.shortName} ${away.badge}</span>
                  </div>
                  <span class="fan-profile__match-status ${m.status === 'LIVE' ? 'fan-profile__match-status--live' : ''}">
                    ${m.status === 'LIVE' ? `🔴 LIVE ${m.minute}'` : 'FT'}
                  </span>
                </a>
              `;
            }).join('') : '<p class="text-muted">No recent matches</p>'}
          </div>
        </section>
      </div>
    </main>
  `;

  initNavbar();
  initProfileActions();
}

function initProfileActions() {
  const connectBtn = document.getElementById('profile-connect-btn');
  if (!connectBtn) return;

  connectBtn.addEventListener('click', () => {
    const fanId = connectBtn.dataset.fanId;
    toggleConnection(fanId);
    const nowConnected = isConnected(fanId);
    connectBtn.className = `btn ${nowConnected ? 'btn--outline' : 'btn--primary'}`;
    connectBtn.textContent = nowConnected ? '✓ Connected' : '+ Connect';
  });
}
