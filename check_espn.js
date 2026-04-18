const https = require('https');

const urls = [
"https://a.espncdn.com/i/teamlogos/cricket/500/335974.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/335978.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/335970.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/335971.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/628333.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/335977.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/335975.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/335973.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/1298768.png",
"https://a.espncdn.com/i/teamlogos/cricket/500/1298769.png"
];

urls.forEach(u => {
    https.get(u, res => {
        console.log(u, res.statusCode);
    });
});
