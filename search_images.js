const https = require('https');

const queries = [
  'Wagon R',
  'Hyundai i20',
  'Honda Amaze',
  'Suzuki Dzire'
];

const options = {
  headers: { 'User-Agent': 'CarWebsiteBot/1.0 (contact@example.com)' }
};

queries.forEach(query => {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap|${encodeURIComponent(query)}&gsrlimit=1&prop=imageinfo&iiprop=url&format=json`;
  
  https.get(url, options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const json = JSON.parse(data);
      if (json.query && json.query.pages) {
        const pages = json.query.pages;
        for (const key in pages) {
          console.log(`${query}: ${pages[key].imageinfo[0].url}`);
        }
      }
    });
  });
});
