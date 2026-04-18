// ChatThread.js — Match discussion thread
import { getChatMessages, addChatMessage, getState } from '../state.js';
import { getFan } from '../data/fans.js';
import { fans } from '../data/fans.js';

function formatTime(isoString) {
  const d = new Date(isoString);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Pre-made chat messages for each match to simulate activity
const preMadeChats = {
  m1: [
    { fanId: 'f1', text: 'THALAAA! What a shot! 🔥🔥🔥' },
    { fanId: 'f2', text: 'Bumrah will get him, just watch...' },
    { fanId: 'f2', text: 'TOLD YOU! Bumrah is inevitable 💙' },
    { fanId: 'f1', text: 'Gaikwad is playing a captain\'s knock here!' },
    { fanId: 'f4', text: 'Chepauk is bouncing right now 🏟️' },
    { fanId: 'f12', text: 'Required run rate went down significantly.' },
  ],
  m2: [
    { fanId: 'f3', text: 'Not Russell again... 😩' },
    { fanId: 'f11', text: 'Russell Muscle does it AGAIN! 💜' },
    { fanId: 'f3', text: 'KING KOHLIIII! THE GOAT! 👑' },
    { fanId: 'f10', text: 'Chinnaswamy is absolutely electric right now!' },
  ],
  m3: [
    { fanId: 'f6', text: 'Sanju Samson is so elegant! 🩷' },
    { fanId: 'f8', text: 'Delhi bowlers are clueless here...' },
    { fanId: 'f6', text: 'Jaiswal is just unstoppable.' },
  ],
  m4: [
    { fanId: 'f5', text: 'Klaasen starting like a man possessed!' },
    { fanId: 'f9', text: 'Pooran will answer back!' },
    { fanId: 'f9', text: 'That was close... review saved him.' },
    { fanId: 'f5', text: 'Cummins gets the breakthrough! Clinical! 🏏' },
    { fanId: 'f9', text: 'Stoinis pulling one back! Game on!' },
    { fanId: 'f10', text: 'This match is absolutely INSANE 🤯' },
  ],
  m5: [
    { fanId: 'f7', text: 'Gill with a classic cover drive! 🌟' },
    { fanId: 'f8', text: 'Tough result for Punjab.' },
    { fanId: 'f7', text: 'Gujarat Titans always find a way.' },
  ],
  m6: [
    { fanId: 'f11', text: 'Rinku is so clutch! 💪' },
    { fanId: 'f4', text: 'We never turned up today...' },
    { fanId: 'f12', text: 'Jadeja seals it! CSK are relentless!' },
  ],
};

export function renderChatThread(matchId) {
  const messages = getChatMessages(matchId);
  const state = getState();

  // Combine pre-made + user messages
  const preMade = (preMadeChats[matchId] || []).map((msg, i) => {
    const fan = getFan(msg.fanId);
    return {
      id: `pre-${i}`,
      avatar: fan?.avatar || '👤',
      name: fan?.name || 'Fan',
      text: msg.text,
      timestamp: null,
      isPreMade: true,
    };
  });

  const userMsgs = messages.map(msg => ({
    ...msg,
    avatar: state.currentUser.avatar,
    name: state.currentUser.name,
    isPreMade: false,
  }));

  const allMessages = [...preMade, ...userMsgs];

  return `
    <div class="chat-thread" id="chat-thread-${matchId}">
      <div class="chat-thread__header">
        <span class="chat-thread__title">💬 Match Discussion</span>
        <span class="chat-thread__count">${allMessages.length} messages</span>
      </div>

      <div class="chat-thread__messages" id="chat-messages-${matchId}">
        ${allMessages.map(msg => `
          <div class="chat-message ${msg.isPreMade ? '' : 'chat-message--self'}" id="chat-msg-${msg.id}">
            <span class="chat-message__avatar">${msg.avatar}</span>
            <div class="chat-message__body">
              <div class="chat-message__meta">
                <span class="chat-message__name">${msg.name}</span>
                ${msg.timestamp ? `<span class="chat-message__time">${formatTime(msg.timestamp)}</span>` : ''}
              </div>
              <p class="chat-message__text">${msg.text}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <form class="chat-thread__input-bar" id="chat-input-form-${matchId}" data-match-id="${matchId}">
        <input type="text"
               class="chat-thread__input"
               id="chat-input-${matchId}"
               placeholder="Say something about the match..."
               autocomplete="off" />
        <button type="submit" class="chat-thread__send-btn" id="chat-send-${matchId}">
          Send
        </button>
      </form>
    </div>
  `;
}

export function initChatThread(matchId) {
  const form = document.getElementById(`chat-input-form-${matchId}`);
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById(`chat-input-${matchId}`);
    const text = input.value.trim();
    if (!text) return;

    const state = getState();
    addChatMessage(matchId, {
      avatar: state.currentUser.avatar,
      name: state.currentUser.name,
      text,
    });

    input.value = '';

    // Re-render messages
    const container = document.getElementById(`chat-messages-${matchId}`);
    if (container) {
      const messages = getChatMessages(matchId);
      const lastMsg = messages[messages.length - 1];
      const msgEl = document.createElement('div');
      msgEl.className = 'chat-message chat-message--self animate-fade-in';
      msgEl.id = `chat-msg-${lastMsg.id}`;
      msgEl.innerHTML = `
        <span class="chat-message__avatar">${lastMsg.avatar || state.currentUser.avatar}</span>
        <div class="chat-message__body">
          <div class="chat-message__meta">
            <span class="chat-message__name">${lastMsg.name || state.currentUser.name}</span>
            <span class="chat-message__time">${formatTime(lastMsg.timestamp)}</span>
          </div>
          <p class="chat-message__text">${lastMsg.text}</p>
        </div>
      `;
      container.appendChild(msgEl);
      container.scrollTop = container.scrollHeight;
    }
  });

  // Scroll to bottom
  const container = document.getElementById(`chat-messages-${matchId}`);
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
}
