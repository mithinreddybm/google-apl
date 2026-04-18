const https = require('https');
const fs = require('fs');

const paths = [
    'Chennai_Super_Kings_Logo.svg',
    'Mumbai_Indians_Logo.svg',
    'Royal_Challengers_Bengaluru_Logo.svg',
    'Kolkata_Knight_Riders_Logo.svg',
    'Sunrisers_Hyderabad.svg',
    'Rajasthan_Royals_Logo.svg',
    'Delhi_Capitals_Logo.svg',
    'Punjab_Kings_Logo.svg',
    'Lucknow_Super_Giants_IPL_Logo.svg',
    'Gujarat_Titans_Logo.svg'
];

async function getFinalUrl(path) {
    return new Promise((resolve) => {
        const url = `https://en.wikipedia.org/wiki/Special:FilePath/${path}`;
        https.get(url, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                resolve(res.headers.location);
            } else {
                resolve(`Failed: ${res.statusCode}`);
            }
        }).on('error', (e) => resolve(`Error: ${e.message}`));
    });
}

async function run() {
    let out = '';
    for (const p of paths) {
        let url = await getFinalUrl(p);
        out += `${p}: ${url}\n`;
    }
    fs.writeFileSync('resolved.txt', out);
    console.log("Done");
}
run();
