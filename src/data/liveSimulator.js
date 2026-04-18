import { matches } from './matches.js';

export function startSimulation() {
  async function fetchLiveScores() {
    try {
      const res = await fetch('https://site.api.espn.com/apis/site/v2/sports/cricket/8048/scoreboard');
      const data = await res.json();
      
      let anyUpdates = false;

      data.events.forEach(ev => {
        const comp = ev.competitions[0];
        const homeInfo = comp.competitors.find(c => c.homeAway === 'home');
        const awayInfo = comp.competitors.find(c => c.homeAway === 'away');
        
        if (!homeInfo || !awayInfo) return;

        const homeAbbr = homeInfo.team.abbreviation.toLowerCase();
        const awayAbbr = awayInfo.team.abbreviation.toLowerCase();

        // Find a matching match in our mock data
        const match = matches.find(m => 
          (m.homeTeam === homeAbbr && m.awayTeam === awayAbbr) || 
          (m.homeTeam === awayAbbr && m.awayTeam === homeAbbr)
        );

        if (match) {
          // It's a match we are tracking! Let's update its score and status.
          const isHomeFirst = match.homeTeam === homeAbbr;
          
          let homeScoreStr = (isHomeFirst ? homeInfo.score : awayInfo.score) || '';
          let awayScoreStr = (isHomeFirst ? awayInfo.score : homeInfo.score) || '';
          
          let minute = '0.0';
          if (homeScoreStr.includes('(')) {
            const m = homeScoreStr.match(/\((.*?)\//); // extracts e.g. "16.2" from "(16.2/20 ov)"
            if (m) minute = m[1].replace(' ov', '').trim();
          } else if (awayScoreStr.includes('(')) {
            const m = awayScoreStr.match(/\((.*?)\//);
            if (m) minute = m[1].replace(' ov', '').trim();
          }

          match.homeScore = homeScoreStr.split(' ')[0] || '-';
          match.awayScore = awayScoreStr.split(' ')[0] || '-';
          
          if (ev.status.type.state === 'in') {
            match.status = 'LIVE';
          } else if (ev.status.type.state === 'post') {
            match.status = 'FT';
          }
          
          if (minute !== '0.0') {
            match.minute = minute;
          }

          anyUpdates = true;
          window.dispatchEvent(new CustomEvent('match-updated', { detail: match.id }));
        }
      });

      if (anyUpdates) {
        window.dispatchEvent(new CustomEvent('matches-updated'));
      }
    } catch (err) {
      console.error('Failed to fetch live scores', err);
    }
  }

  fetchLiveScores();
  setInterval(fetchLiveScores, 15000); // Poll every 15s
}
