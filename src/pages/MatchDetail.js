// MatchDetail.js — Full match view with timeline, chat, connections
import { getMatch } from '../data/matches.js';
import { getTeam } from '../data/teams.js';
import { renderNavbar, initNavbar } from '../components/Navbar.js';
import { renderMatchTimeline } from '../components/MatchTimeline.js';
import { renderChatThread, initChatThread } from '../components/ChatThread.js';
import { renderConnectionPanel } from '../components/ConnectionPanel.js';
import { initReactionBars } from '../components/ReactionBar.js';
import { initFanCards } from '../components/FanCard.js';

export function renderMatchDetail(params) {
  const match = getMatch(params.id);
  const app = document.getElementById('app');

  if (!match) {
    app.innerHTML = `
      ${renderNavbar()}
      <div class="container" style="padding-top:120px;text-align:center;">
        <h1>Match not found</h1>
        <a href="#/matches" style="color:var(--accent)">← Back to Matches</a>
      </div>
    `;
    initNavbar();
    return;
  }

  const home = getTeam(match.homeTeam);
  const away = getTeam(match.awayTeam);
  const isLive = match.status === 'LIVE';

  app.innerHTML = `
    ${renderNavbar()}

    <main class="match-detail" id="match-detail-page">
      <!-- Scoreboard Header -->
      <section class="scoreboard ${isLive ? 'scoreboard--live' : ''}" id="scoreboard">
        <div class="container">
          <div class="scoreboard__meta">
            <span class="scoreboard__competition">${match.competition} · ${match.matchday}</span>
            <span class="scoreboard__venue">📍 ${match.venue} · ${match.attendance}</span>
          </div>

          <div class="scoreboard__main animate-fade-in">
            <div class="scoreboard__team scoreboard__team--home">
              <span class="scoreboard__badge" style="background:${home.primaryColor}">${home.badge}</span>
              <span class="scoreboard__team-name">${home.name}</span>
            </div>

            <div class="scoreboard__score-wrap">
              <div class="scoreboard__score">
                <span class="scoreboard__score-num" id="home-score">${match.homeScore}</span>
                <span class="scoreboard__score-sep">:</span>
                <span class="scoreboard__score-num" id="away-score">${match.awayScore}</span>
              </div>
              ${isLive ? `
                <div class="scoreboard__live-indicator">
                  <span class="live-dot"></span>
                  <span>Ovr ${match.minute}</span>
                </div>
              ` : `
                <div class="scoreboard__status">Full Time</div>
              `}
            </div>

            <div class="scoreboard__team scoreboard__team--away">
              <span class="scoreboard__badge" style="background:${away.primaryColor}">${away.badge}</span>
              <span class="scoreboard__team-name">${away.name}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Content -->
      <div class="match-detail__content container">
        <div class="match-detail__main">
          <!-- Tabs -->
          <div class="match-detail__tabs" id="match-detail-tabs">
            <button class="tab-btn tab-btn--active" data-tab="timeline" id="tab-timeline">
              📋 Timeline
            </button>
            <button class="tab-btn" data-tab="chat" id="tab-chat">
              💬 Discussion
            </button>
          </div>

          <!-- Tab Content -->
          <div class="match-detail__tab-content" id="tab-content">
            <div class="tab-panel tab-panel--active" id="panel-timeline">
              ${renderMatchTimeline(match)}
            </div>
            <div class="tab-panel" id="panel-chat">
              ${renderChatThread(match.id)}
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="match-detail__sidebar">
          ${renderConnectionPanel(match.id, match.homeTeam, match.awayTeam)}
        </div>
      </div>
    </main>
  `;

  initNavbar();
  initReactionBars();
  initFanCards();
  initChatThread(match.id);
  initTabs();

  const handleUpdate = (e) => {
    if (e.detail !== match.id) return;
    const updated = getMatch(match.id);
    if (!updated) return;
    
    // Update Score
    const homeScoreEl = document.getElementById('home-score');
    if (homeScoreEl) {
      // Split the updated score (e.g., "185/4") to render correctly depending on how you structure MatchDetail
      // But in MatchDetail, homeScore is a single element with the whole text for that team, wait..
      // Target textContent
      homeScoreEl.textContent = updated.homeScore;
    }
    const awayScoreEl = document.getElementById('away-score');
    if (awayScoreEl) {
      awayScoreEl.textContent = updated.awayScore;
    }
    
    // Update Overs
    const liveIndicator = document.querySelector('.scoreboard__live-indicator span:last-child');
    if (liveIndicator) liveIndicator.textContent = 'Ovr ' + updated.minute;
    
    // Update Timeline Panel
    const timelinePanel = document.getElementById('panel-timeline');
    if (timelinePanel) timelinePanel.innerHTML = renderMatchTimeline(updated);
  };
  
  window.addEventListener('match-updated', handleUpdate);

  return () => {
    window.removeEventListener('match-updated', handleUpdate);
  };
}

function initTabs() {
  const tabContainer = document.getElementById('match-detail-tabs');
  if (!tabContainer) return;

  tabContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;

    const tab = btn.dataset.tab;

    // Update active tab button
    tabContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('tab-btn--active'));
    btn.classList.add('tab-btn--active');

    // Update panels
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('tab-panel--active'));
    const panel = document.getElementById(`panel-${tab}`);
    if (panel) panel.classList.add('tab-panel--active');

    // Init chat if switching to chat tab
    if (tab === 'chat') {
      const matchId = window.location.hash.split('/').pop();
      initChatThreadLazy(matchId);
    }
  });
}

function initChatThreadLazy(matchId) {
  const container = document.getElementById(`chat-messages-${matchId}`);
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
}
