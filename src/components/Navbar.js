// Navbar.js — Top navigation component
import { getState } from '../state.js';
import { navigate, getCurrentRoute } from '../router.js';
import { getLiveMatches } from '../data/matches.js';

export function renderNavbar() {
  const state = getState();
  const liveCount = getLiveMatches().length;
  const currentPath = getCurrentRoute();

  const navLinks = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/matches', label: 'Matches', icon: '🏏' },
    { path: '/community', label: 'Community', icon: '👥' },
  ];

  return `
    <nav class="navbar" id="navbar">
      <div class="navbar-inner container">
        <a href="#/" class="navbar-brand" id="nav-brand">
          <span class="navbar-logo">🏏</span>
          <span class="navbar-title">FanConnect</span>
        </a>

        <div class="navbar-links" id="nav-links">
          ${navLinks.map(link => `
            <a href="#${link.path}"
               class="navbar-link ${currentPath === link.path ? 'active' : ''}"
               id="nav-link-${link.label.toLowerCase()}">
              <span class="navbar-link-icon">${link.icon}</span>
              <span class="navbar-link-label">${link.label}</span>
              ${link.path === '/matches' && liveCount > 0 ? `
                <span class="navbar-live-badge" id="nav-live-badge">
                  <span class="live-dot"></span>
                  ${liveCount} LIVE
                </span>
              ` : ''}
            </a>
          `).join('')}
        </div>

        <div class="navbar-user" id="nav-user">
          ${state.onboarded ? `
            <a href="#/fan/user1" class="navbar-avatar" id="nav-avatar">
              <span>${state.currentUser.avatar}</span>
            </a>
          ` : `
            <a href="#/" class="navbar-cta" id="nav-join-cta">Join</a>
          `}
        </div>

        <button class="navbar-hamburger" id="nav-hamburger" aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  `;
}

export function initNavbar() {
  const hamburger = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');

  if (hamburger && links) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      links.classList.toggle('open');
    });
  }
}
