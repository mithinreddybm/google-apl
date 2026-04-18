// MatchTimeline.js — Vertical event timeline
import { getTeam } from '../data/teams.js';
import { renderReactionBar } from './ReactionBar.js';

const eventIcons = {
  six: '💥',
  four: '🏏',
  wicket: '☝️',
  fifty: '👏',
  review: '📺',
};

const eventLabels = {
  six: 'SIX',
  four: 'FOUR',
  wicket: 'WICKET',
  fifty: 'HALF-CENTURY',
  review: 'REVIEW',
};

function renderEventDetail(event) {
  switch (event.type) {
    case 'six':
    case 'four':
    case 'wicket':
    case 'fifty':
      return `
        <div class="timeline-event__detail">
          <span class="timeline-event__player">${event.player}</span>
          ${event.detail ? `<span class="timeline-event__assist">${event.detail}</span>` : ''}
        </div>
      `;
    case 'review':
      return `
        <div class="timeline-event__detail">
          <span class="timeline-event__var-detail">${event.detail}</span>
        </div>
      `;
    default:
      return '';
  }
}

export function renderMatchTimeline(match) {
  const sortedEvents = [...match.events].sort((a, b) => a.minute - b.minute);

  return `
    <div class="match-timeline" id="match-timeline-${match.id}">
      <h3 class="match-timeline__title">Match Events</h3>
      <div class="match-timeline__list">
        ${sortedEvents.map((event, i) => {
          const team = event.team ? getTeam(event.team) : null;
          return `
            <div class="timeline-event animate-fade-in stagger-${Math.min(i + 1, 6)}"
                 id="timeline-event-${event.id}"
                 data-type="${event.type}">
              <div class="timeline-event__time">
                <span class="timeline-event__minute">${event.minute}'</span>
              </div>
              <div class="timeline-event__connector">
                <div class="timeline-event__dot" style="${team ? `border-color:${team.primaryColor}` : ''}">
                  ${eventIcons[event.type] || '•'}
                </div>
                <div class="timeline-event__line"></div>
              </div>
              <div class="timeline-event__content glass">
                <div class="timeline-event__header">
                  <span class="timeline-event__label">${eventLabels[event.type]}</span>
                  ${team ? `<span class="timeline-event__team-badge" style="background:${team.primaryColor}">${team.badge}</span>` : ''}
                </div>
                ${renderEventDetail(event)}
                ${renderReactionBar(event.id)}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
