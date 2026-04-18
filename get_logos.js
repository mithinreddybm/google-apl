const https = require('https');

const teams = [
    "Chennai Super Kings",
    "Mumbai Indians",
    "Royal Challengers Bengaluru",
    "Kolkata Knight Riders",
    "Rajasthan Royals",
    "Delhi Capitals",
    "Sunrisers Hyderabad",
    "Lucknow Super Giants",
    "Gujarat Titans",
    "Punjab Kings"
];

const results = {};
let completed = 0;

teams.forEach(team => {
    const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles=${encodeURIComponent(team)}&pithumbsize=200&format=json`;
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            try {
                const parsed = JSON.parse(data);
                const pages = parsed.query.pages;
                const pageId = Object.keys(pages)[0];
                if (pages[pageId].thumbnail) {
                    results[team] = pages[pageId].thumbnail.source;
                } else {
                    results[team] = "Not found";
                }
            } catch (e) {
                results[team] = "Error";
            }
            completed++;
            if (completed === teams.length) {
                console.log(JSON.stringify(results, null, 2));
            }
        });
    });
});
