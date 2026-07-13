const https = require('https');

const files = [
  'File:Maruti_Wagon_R.jpg',
  'File:2015_Hyundai_i20_SE_1.2_Front.jpg',
  'File:2018_Honda_Amaze_1.2_V_front_4.19.18.jpg',
  'File:2018_Maruti_Suzuki_Dzire_VXi_(India)_front_view.jpg'
];

const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${files.join('|')}&prop=imageinfo&iiprop=url&format=json`;

const options = {
  headers: {
    'User-Agent': 'CarWebsiteBot/1.0 (contact@example.com)'
  }
};

https.get(url, options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const json = JSON.parse(data);
    const pages = json.query.pages;
    for (const key in pages) {
      if (pages[key].imageinfo) {
        console.log(pages[key].imageinfo[0].url);
      } else {
        console.log('No image found for', pages[key].title);
      }
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
