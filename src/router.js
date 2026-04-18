// router.js — Hash-based SPA router

const routes = {};
let currentCleanup = null;

export function registerRoute(path, handler) {
  routes[path] = handler;
}

export function navigate(path) {
  window.location.hash = path;
}

export function getCurrentRoute() {
  return window.location.hash.slice(1) || '/';
}

export function getRouteParams(pattern, path) {
  const patternParts = pattern.split('/');
  const pathParts = path.split('/');
  const params = {};

  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(':')) {
      params[patternParts[i].slice(1)] = pathParts[i];
    }
  }
  return params;
}

function matchRoute(path) {
  // Exact match first
  if (routes[path]) return { handler: routes[path], params: {} };

  // Pattern match
  for (const pattern of Object.keys(routes)) {
    const patternParts = pattern.split('/');
    const pathParts = path.split('/');

    if (patternParts.length !== pathParts.length) continue;

    let match = true;
    const params = {};

    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) {
        params[patternParts[i].slice(1)] = pathParts[i];
      } else if (patternParts[i] !== pathParts[i]) {
        match = false;
        break;
      }
    }

    if (match) return { handler: routes[pattern], params };
  }

  return null;
}

async function handleRoute() {
  const path = getCurrentRoute();
  const app = document.getElementById('app');

  // Enforce onboarding: if not onboarded and trying to access internal pages, redirect to home
  const { getState } = await import('./state.js');
  const state = getState();
  if (!state.onboarded && path !== '' && path !== '/') {
    window.location.hash = '/';
    return;
  }

  // Cleanup previous page
  if (currentCleanup) {
    currentCleanup();
    currentCleanup = null;
  }

  const matched = matchRoute(path);

  if (matched) {
    // Fade transition
    app.style.opacity = '0';
    app.style.transform = 'translateY(8px)';

    await new Promise(r => setTimeout(r, 150));

    const result = matched.handler(matched.params);
    if (typeof result === 'function') {
      currentCleanup = result;
    }

    requestAnimationFrame(() => {
      app.style.transition = 'opacity 0.3s var(--ease-out), transform 0.3s var(--ease-out)';
      app.style.opacity = '1';
      app.style.transform = 'translateY(0)';
      
      // Auto-scroll to team select if forced to home
      if (path === '' || path === '/') {
        if (!state.onboarded) {
          const teamSect = document.getElementById('team-select-section');
          if (teamSect) {
            setTimeout(() => {
               teamSect.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 500);
          }
        }
      }
    });
  } else {
    // 404
    app.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:80vh;gap:16px;">
        <span style="font-size:64px;">😵</span>
        <h1 style="font-family:var(--font-heading);font-size:2rem;">Page Not Found</h1>
        <a href="#/" style="color:var(--accent);font-weight:600;">← Back to Home</a>
      </div>
    `;
  }
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}
