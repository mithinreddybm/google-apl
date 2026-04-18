// state.js — Simple reactive state management with localStorage persistence

const STATE_KEY = 'fanconnect_state';

const defaultState = {
  currentUser: {
    id: 'user1',
    name: 'You',
    avatar: '😎',
    teams: [],
    bio: 'Cricket fan',
    matchesWatched: 0,
    connections: 0,
    recentReactions: 0,
    online: true,
    joined: '2026-04',
  },
  selectedTeams: [],
  reactions: {},
  chatMessages: {},
  connections: [],
  onboarded: false,
};

let state = loadState();
const listeners = new Map();

function loadState() {
  try {
    const saved = localStorage.getItem(STATE_KEY);
    if (saved) {
      return { ...defaultState, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn('Failed to load state:', e);
  }
  return { ...defaultState };
}

function saveState() {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save state:', e);
  }
}

export function getState() {
  return state;
}

export function setState(updates) {
  state = { ...state, ...updates };
  saveState();
  notifyListeners();
}

export function subscribe(key, callback) {
  if (!listeners.has(key)) {
    listeners.set(key, new Set());
  }
  listeners.get(key).add(callback);
  return () => listeners.get(key).delete(callback);
}

export function subscribeAll(callback) {
  if (!listeners.has('*')) {
    listeners.set('*', new Set());
  }
  listeners.get('*').add(callback);
  return () => listeners.get('*').delete(callback);
}

function notifyListeners() {
  listeners.forEach((callbacks) => {
    callbacks.forEach(cb => cb(state));
  });
}

// Reaction helpers
export function addReaction(eventId, emoji) {
  const reactions = { ...state.reactions };
  if (!reactions[eventId]) reactions[eventId] = {};
  if (!reactions[eventId][emoji]) reactions[eventId][emoji] = 0;
  reactions[eventId][emoji]++;
  setState({ reactions });
}

export function getReactions(eventId) {
  return state.reactions[eventId] || {};
}

// Chat helpers
export function addChatMessage(matchId, message) {
  const chatMessages = { ...state.chatMessages };
  if (!chatMessages[matchId]) chatMessages[matchId] = [];
  chatMessages[matchId] = [
    ...chatMessages[matchId],
    {
      id: Date.now().toString(),
      ...message,
      timestamp: new Date().toISOString(),
    },
  ];
  setState({ chatMessages });
}

export function getChatMessages(matchId) {
  return state.chatMessages[matchId] || [];
}

// Connection helpers
export function toggleConnection(fanId) {
  const connections = [...state.connections];
  const idx = connections.indexOf(fanId);
  if (idx >= 0) {
    connections.splice(idx, 1);
  } else {
    connections.push(fanId);
  }
  setState({ connections });
}

export function isConnected(fanId) {
  return state.connections.includes(fanId);
}

// Team selection
export function setSelectedTeams(teamIds) {
  setState({
    selectedTeams: teamIds,
    currentUser: { ...state.currentUser, teams: teamIds },
    onboarded: true,
  });
}

// Reset
export function resetState() {
  localStorage.removeItem(STATE_KEY);
  state = { ...defaultState };
  notifyListeners();
}
