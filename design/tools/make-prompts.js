// Builds design/prompts/prompts.csv and prompts.md from the card data in design/index.html.
// Run:  node design/tools/make-prompts.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const a = html.indexOf('const DECKS=[');
const b = html.indexOf('const CARD=Object.fromEntries');
const { DECKS, CARDS } = new Function(html.slice(a, b) + '; return {DECKS,CARDS};')();

// What each sign looks like in real life. Keep the sign large, frontal and readable.
const S = {
  ipgu: 'the entrance of a modern Korean office building, a metal wall-mounted entrance sign with an arrow next to automatic glass doors, daytime',
  chulgu: 'a green and white exit sign hanging above a door inside a Seoul subway station, fluorescent lighting',
  bisanggu: 'a green emergency exit sign with a running-person pictogram mounted above a fire door in a hotel corridor, glowing softly',
  dangginseyo: 'a vinyl sticker on a large glass shop door at eye level, brass pull handles, reflections of the street, daytime',
  miseyo: 'a vinyl sticker on a glass door of a cafe at eye level, push plate on the door, daytime',
  hwajangsil: 'a blue wall-mounted restroom sign with man and woman pictograms in a clean public corridor with tiled walls',
  gyedan: 'a stairwell sign above a door with a stair pictogram in a Korean shopping mall corridor',
  ellibeiteo: 'an elevator sign with up and down arrows between two stainless steel elevator doors in a Korean building lobby',
  geumyeon: 'a red circle-and-slash no-smoking sign with a text plate under it on a pole, outside a Korean apartment complex',
  churipgeumji: 'a red no-entry sign with a text plate on a metal gate at the entrance of a Korean construction area',
  juchageumji: 'a no-parking sign with a text plate on a narrow Korean alley wall, parked cars in the background',
  chwaryeonggeumji: 'a no-photography sign with a camera pictogram and text on the wall of a Korean museum entrance',
  juui: 'a yellow caution sign with a triangle and text standing on a wet floor of a Korean subway station',
  wiheom: 'a red danger sign with text fixed to a fence at a Korean construction site, orange safety cones nearby',
  gongsajung: 'an orange under-construction sign with text on a barricade on a Seoul sidewalk, daytime',
  kape: 'a small Korean cafe storefront at dusk, a large signboard above a glass door, warm interior lights, wet pavement',
  'aiseu-amerikano': 'a chalkboard A-frame menu standing outside a Korean cafe with iced Americano written in chalk, plants and window behind',
  'orenji-juseu': 'a chalkboard A-frame menu outside a Korean cafe with fresh orange juice written in chalk, oranges on a shelf behind',
  latte: 'a menu board on the wall inside a Korean cafe, hand-written chalk lettering, espresso machine nearby',
  dijeoteu: 'a pastel dessert cafe storefront in Seoul with a neat signboard, cakes in the window, afternoon light',
  bingsu: 'a bright summer dessert shop storefront with a sign, a bowl of shaved ice with red beans on a table outside',
  ppangjip: 'a Korean bakery storefront with a wooden signboard, bread displayed in the window, morning light',
  keikeu: 'a chalkboard sign on the counter of a Korean bakery next to a cake display case',
  sikdang: 'a traditional neighborhood Korean restaurant with a wooden signboard above the door and an outdoor menu board, evening',
  hansik: 'a traditional Korean restaurant with a tiled roof edge and a wooden signboard, wooden lattice door, afternoon light',
  jungsikjip: 'a Korean-Chinese restaurant storefront with red lanterns and a bold signboard, jajangmyeon on a table by the window',
  ilsik: 'a Japanese-style restaurant in Seoul with a wooden sliding door and a noren curtain, a neat signboard above, evening light',
  yangsik: 'a cozy Western-style restaurant in Seoul with a chalkboard menu, wine bottles in the window and warm lights, signboard above the door',
  bunsik: 'a Korean snack bar with a bright signboard, tteokbokki pot and fish cakes visible in the window',
  chikin: 'a Korean fried chicken restaurant with a bright red signboard at night, delivery scooter outside',
  gogitjip: 'a Korean BBQ restaurant at night with a lacquered signboard, red paper lanterns, grills and diners seen through the window',
  hoetjip: 'a Korean raw fish restaurant with a blue signboard, a fish tank full of fish in the window, evening',
  yeonghwagwan: 'a Korean cinema entrance at night with a lit marquee sign above, movie posters in lightboxes, ticket booth',
  noraebang: 'a Korean karaoke room building at night with a bright neon sign, stairs going down, wet street reflections',
  pcbang: 'a Korean PC cafe on an upper floor at night, glowing signboard on the building, rows of monitors visible through the windows',
  ograkshil: 'a Korean arcade entrance with a bright signboard and claw machines visible inside, evening',
  jjimjilbang: 'a large Korean sauna building at night with a big lit signboard on the front, steam, parking lot',
  bangmulgwan: 'the entrance of a Korean national museum with a stone signpost, wide steps and a flag, daytime',
  misulgwan: 'a modern art museum entrance in Seoul with a minimalist signpost and large banners, daytime',
  gongwon: 'a Korean park entrance with a wooden signpost, trees and a walking path, soft daylight',
  norigongwon: 'the main gate of a Korean amusement park with a castle behind it and a crowd of visitors walking in, bright daytime',
  pyeonuijeom: 'a Korean convenience store front at night with a glowing sign, shelves visible through the window',
  mateu: 'a neighborhood supermarket in Korea with a large green signboard, shopping carts at the entrance, daytime',
  baekhwajeom: 'the facade of a large Korean department store with a big signboard, banners, evening lights',
  sijang: 'the entrance of a traditional Korean market with a tiled gate sign above the lane, stalls on both sides',
  myeonseje: 'the entrance of an airport-style duty-free shop with a large signboard, glossy floor, bright lighting',
  hwajangpum: 'a Korean cosmetics shop front in Myeongdong with a bright signboard and product displays, evening',
  seojeom: 'a Korean bookstore storefront with a wooden signboard, book stacks in the window, afternoon light',
  setakso: 'a Korean laundry shop front with a plain signboard, clothes on hangers in the window, daytime',
  kkotjip: 'a small Korean flower shop on a street corner with a signboard, buckets of flowers outside, morning',
  byeongwon: 'the front of a Korean hospital building with a big sign band and a green cross, ambulance bay, daytime',
  eunhaeng: 'a Korean bank branch entrance with a large signboard on a glass facade, ATM corner visible, daytime',
  ucheguk: 'a Korean post office entrance with a red signboard, red post box outside, daytime',
  gyeongchalseo: 'the front of a Korean police station with a blue signboard, a police car parked outside, daytime',
  sicheong: 'a Korean city hall building with a large signboard above the entrance, flags and a wide plaza, daytime',
  hakgyo: 'the gate of a Korean school with a school name signboard on the wall, a playground behind, bright morning',
  doseogwan: 'the entrance of a Korean public library with a signboard above the glass door, shelves of books visible inside, daytime',
  sobangseo: 'the front of a Korean fire station with a signboard, a red fire truck and an ambulance in the bays, daytime',
  miyongsil: 'a Korean hair salon storefront with a signboard and scissors logo, stylists visible through the window, afternoon',
  angyeongjeom: 'a Korean optical shop storefront with a signboard, glasses displays in the window, daytime',
  jihacheol: 'a Seoul subway station entrance with a blue subway sign pole, stairs going down, daytime',
  seoul: 'a green welcome sign for the city of Seoul at the edge of a Korean city, hills and trees behind, daytime',
  incheon: 'a green welcome sign for the city of Incheon at the edge of a Korean city, hills and trees behind, daytime',
  busan: 'a green welcome sign for the city of Busan at the edge of a Korean city, hills and trees behind, daytime',
  gyeongju: 'a green welcome sign for the city of Gyeongju at the edge of a Korean city, hills and trees behind, daytime',
  jeonju: 'a green welcome sign for the city of Jeonju at the edge of a Korean city, hills and trees behind, daytime',
  gangwon: 'a green welcome sign for the city of Gangwon at the edge of a Korean city, hills and trees behind, daytime',
  suwon: 'a green welcome sign for the city of Suwon at the edge of a Korean city, hills and trees behind, daytime',
  daegu: 'a green welcome sign for the city of Daegu at the edge of a Korean city, hills and trees behind, daytime',
  daejeon: 'a green welcome sign for the city of Daejeon at the edge of a Korean city, hills and trees behind, daytime',
  beoseu: 'a Korean city bus stopping at a bus stop with the route number and a green bus sign visible, daytime street',
  kikbodeu: 'a row of shared electric kick scooters parked on a Seoul sidewalk with a sign saying kick scooter parking, daytime',
  jajeongeo: 'a bicycle rental dock on a Seoul street with shared bicycles and a bicycle sign, daytime',
  jeongnyujang: 'a Korean bus stop with a sign pole and shelter, buses and a city street, daytime',
  taeksi: 'a taxi stand sign with taxis lined up at the curb in front of a Korean station, evening',
  gonghang: 'a large hanging airport sign in a Korean airport terminal with glass walls and a plane outside, sunset',
  gosokbeoseu: 'a Korean express bus parked at a terminal bay with a sign on the front window, daytime',
  gicha: 'a Korean high-speed train platform with a train sign hanging overhead and a KTX train beside it, daytime',
  bihaenggi: 'a sign inside a Korean airport terminal pointing to the airplane gates, a plane visible through the glass wall, daytime',
  annae: 'an information desk with a hanging sign in a Korean railway station concourse, staff behind the desk',
  maepyoso: 'a ticket booth window with a sign above it at a Korean palace entrance, daytime',
  bogwanham: 'a wall of coin lockers with a sign above them in a Korean subway station',
  heupyeonsil: 'a glass-walled smoking room with a sign on the door in a Korean building lobby',
  suyusil: 'a nursing room door with a sign and a baby pictogram in a Korean shopping mall corridor',
  juchajang: 'a Korean parking lot entrance with a blue P sign and a barrier gate, daytime',
  wifi: 'a free Wi-Fi sticker on the glass window of a Korean cafe, interior visible, daytime',
  bunsilmul: 'a lost-property counter with a sign above it in a Korean subway station office window',
  anjeonjeil: 'a wall-mounted white sign plate with a green cross in a circle and the safety slogan, on a concrete pillar at a Korean construction site entrance, daytime',
  churak: 'a wall-mounted white sign plate with a falling-person pictogram and a warning triangle, on a concrete pillar next to an open stair edge in a Korean parking garage',
  malgeum: 'a digital weather forecast board at a Seoul bus stop showing a sun icon and a mild temperature, clear blue sky behind, daytime',
  heurim: 'a digital weather forecast board at a Korean subway entrance showing a cloud icon, overcast sky, daytime',
  bi: 'a rainy Seoul street with a bus stop forecast board showing a rain icon, people with umbrellas, wet pavement',
  nun: 'a snowy Korean street with a forecast board showing a snow icon, light snowfall, evening',
  baram: 'a windy street in Korea with a forecast board showing a wind icon, trees bending, daytime',
  angae: 'a foggy morning on a Korean riverside road with a roadside forecast board showing a fog icon',
  misemeonji: 'a Seoul street under hazy air with an electronic fine-dust display board showing an air quality level, people wearing masks',
  pogyeom: 'a hot summer day in Seoul with an electronic board showing a heat wave warning and a very high temperature, shimmering heat',
  hanpa: 'a freezing winter morning in Korea with an electronic board showing a cold wave warning and a very low temperature, frost on the ground',
  taepung: 'a Korean seaside road before a typhoon with a warning board, dark stormy clouds, strong wind',
};

const NEG = 'garbled letters, misspelled Hangul, Chinese or Japanese characters, extra signs or text, English words, watermark, logo, people looking at the camera';
const photoCards = new Set(['chulgu', 'yakguk', 'yak', 'pyeonuijeom', 'sikdang']);
const prompt = (c) => {
  const n = [...c.h].length;
  const scene = S[c.id] || `a real Korean street scene showing a sign for "${c.en}"`;
  return `Photorealistic documentary photograph, shot on a 35mm lens at eye level, in Seoul, South Korea. ${scene}. The sign reads exactly "${c.h}" in Korean Hangul: ${n} character${n > 1 ? 's' : ''}, spelled correctly, large, sharp and fully legible, centered in the upper half of the frame and photographed straight-on. No other text, no English, no extra characters, no watermark. Natural lighting, realistic materials and wear, authentic Korean street details, subtle depth of field. Vertical 3:5 portrait composition.`;
};

const dir = path.join(root, 'prompts');
fs.mkdirSync(dir, { recursive: true });
const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
let csv = '﻿id,deck,hangul,romanization,english,save_as,prompt,negative_prompt\n';
let md = '# 실사 간판 이미지 프롬프트 (카드 ' + CARDS.length + '장)\n\n';
md += '사용법: 아래 프롬프트를 이미지 생성 AI(ChatGPT 이미지, Gemini, Midjourney 등)에 붙여 넣고 **세로 3:5 (예: 1024x1700)** 로 만든 뒤,\n';
md += '`design/img/real/<파일명>` 으로 저장합니다. 앱을 새로고침하면 자동으로 카드에 연결됩니다.\n';
md += '한글이 틀리게 나오면 같은 프롬프트로 다시 생성하세요. 강조 박스는 앱의 **Highlight editor** 에서 끌어서 지정합니다.\n\n';
md += '공통 네거티브(지원하는 도구에서): `' + NEG + '`\n\n';
for (const d of DECKS) {
  md += `## ${d.icon} ${d.name}\n\n`;
  for (const c of CARDS.filter((x) => x.deck === d.id)) {
    const file = `${c.id}.jpg`;
    const p = prompt(c);
    csv += [c.id, d.id, c.h, c.rom, q(c.en), `img/real/${file}`, q(p), q(NEG)].join(',') + '\n';
    md += `- [ ] **${c.h}** (${c.rom}, ${c.en}) → \`img/real/${file}\`${photoCards.has(c.id) ? ' *(이미 사진 카드가 있음. 선택)*' : ''}\n\n  \`\`\`\n  ${p}\n  \`\`\`\n\n`;
  }
}
fs.writeFileSync(path.join(dir, 'prompts.csv'), csv, 'utf8');
fs.writeFileSync(path.join(dir, 'prompts.md'), md, 'utf8');
console.log('cards', CARDS.length, 'with scene text', CARDS.filter((c) => S[c.id]).length);
console.log('missing scene text:', CARDS.filter((c) => !S[c.id]).map((c) => c.id).join(', ') || 'none');
