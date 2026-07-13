const fs = require('fs');
const https = require('https');

const cars = [
  { name: 'wagonr.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Maruti_Wagon_R.jpg' },
  { name: 'i20.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/2015_Hyundai_i20_SE_1.2_Front.jpg' },
  { name: 'amaze.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/2018_Honda_Amaze_1.2_V_front_4.19.18.jpg' },
  { name: 'dzire.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/6/69/2018_Maruti_Suzuki_Dzire_VXi_%28India%29_front_view.jpg' }
];

const options = {
  headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
};

cars.forEach(car => {
  https.get(car.url, options, (res) => {
    if (res.statusCode === 200) {
      const file = fs.createWriteStream(`public/${car.name}`);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded ${car.name}`);
      });
    } else {
      console.log(`Failed to download ${car.name}: ${res.statusCode}`);
      // Fallback: download a generic car if failed
      https.get('https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=800&auto=format&fit=crop', options, (fallbackRes) => {
          const file = fs.createWriteStream(`public/${car.name}`);
          fallbackRes.pipe(file);
      });
    }
  }).on('error', (err) => {
    console.error(`Error downloading ${car.name}:`, err.message);
  });
});
