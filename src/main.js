// main.js — FanConnect entry point
import './styles/index.css';
import './styles/components.css';
import './styles/pages.css';

import { registerRoute, initRouter } from './router.js';
import { renderLanding } from './pages/Landing.js';
import { renderMatchHub } from './pages/MatchHub.js';
import { renderMatchDetail } from './pages/MatchDetail.js';
import { renderFanProfile } from './pages/FanProfile.js';
import { renderCommunity } from './pages/Community.js';
import { startSimulation } from './data/liveSimulator.js';

// Register routes
registerRoute('/', () => { return renderLanding(); });
registerRoute('/matches', () => { return renderMatchHub(); });
registerRoute('/match/:id', (params) => { return renderMatchDetail(params); });
registerRoute('/fan/:id', (params) => { return renderFanProfile(params); });
registerRoute('/community', () => { return renderCommunity(); });

// Initialize data simulation
startSimulation();

// Initialize router
initRouter();

// Log startup
console.log('🏏 FanConnect initialized');
