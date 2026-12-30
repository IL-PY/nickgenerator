const $ = id => document.getElementById(id);
const styles = {
  game: {
    extra: 'OP EZ MVP PvP AFK GGWP Pro Aim Frag',
    short: 'GG KO XP HP Ace Fox Jet Rex Ash Neo Kai Jax Max Oni Wolf Dash Bolt Rook Lynx Hawk Rush Echo Jinx Fang Apex Drift Blaze Ghost Rogue Raven Viper Scout Ninja Clutch Bandit Falcon Hunter Strafe Sprint',
    first: 'Red Mad Ice Sky Low Hot Wild Iron Last Zero Lone Fast Dark Gold Lucky Frost Storm Turbo Quiet Nitro Blind Ghost Silent Savage Arctic Shadow Crimson Phantom Burning Thunder Midnight Fearless Reckless Untamed',
    last: 'Fox Ace Cat Ray Owl Wolf Dash Hawk Shot Fang Rush King Lynx Duck Blade Rider Tiger Viper Scout Ninja Raven Rogue Sniper Bandit Hunter Falcon Rocket Knight Striker Outlaw Warden Drifter Samurai Panther Captain Reaper Assassin Champion Maverick Guardian Renegade'
  },
  fantasy: {
    extra: 'Ea An Sol Mae Tal Eon Eos Arya',
    short: 'Io Ra El Oz Fae Elf Sol Nyx Ari Lux Ash Pip Oak Fay Rune Sage Wisp Fern Iris Lyra Loki Fawn Dawn Vale Faun Ember Sylph Briar Rowan Atlas Elven Merlin Willow Aurora Astral Zephyr Selene',
    first: 'Ash Sun Sky Oak Sea Ice Moon Rose Mist Dawn Dusk Star Moss Wild Pale Rune Thorn Elder Night Amber Dream Frost Fairy Raven Silver Hollow Golden Sacred Winter Autumn Emerald Ancient Crystal Whisper Scarlet Eternal Celestial Twilight Woodland Stardust Moonless',
    last: 'Owl Elf Fae Fox Kin Oak Bard Song Rune Mage Wolf Moth Veil Rose Wing Wand Wisp Crown Witch Bloom Drake Thorn Flame Druid Shade Pearl Stone Weaver Dragon Knight Keeper Archer Spirit Singer Dancer Walker Lantern Whisper Phoenix Blossom Griffin Paladin Guardian Wanderer Sorcerer Sentinel'
  },
  soft: {
    extra: 'Yu Pi Nia Mia Nao Mew Purr',
    short: 'Bo Mi Lu Jo Bee Boo Pip Kit Pea Bun Pom Joy Flo May Coco Mimi Lulu Kiki Miso Plum Boba Kiwi Yuki Bean Mochi Peach Honey Maple Daisy Bunny Muffin Cherry Cookie Pepper Waffle Pudding Clover',
    first: 'Lil Tea Sky Shy Sun Jam Ice Cozy Lazy Tiny Snow Pink Soft Mint Baby Warm Milk Blue Honey Peach Sleepy Happy Sunny Fluffy Sugar Cloud Jelly Lucky Mochi Dreamy Bubble Cotton Little Velvet Cherry Cookie Vanilla Caramel Apricot Pumpkin Rainbow Coconut Cinnamon Lavender Sunshine Blueberry',
    last: 'Cat Bee Bun Pup Fox Owl Paw Bud Bear Cake Duck Bean Puff Star Frog Milk Lamb Fish Drop Paws Bunny Peach Panda Kitty Toast Mouse Bloom Cloud Otter Puppy Berry Mochi Cookie Muffin Waffle Kitten Turtle Button Pocket Rabbit Penguin Cupcake Pudding Blossom Biscuit Hamster Pancake Dumpling Squirrel Milkshake Marshmallow'
  },
  cyber: {
    extra: 'IP AR CPU GPU RAM ROM Unix',
    short: 'AI VR OS UI Hex Bit Zip Bot Dev Ion Arc Lux Vox Neo Byte Node Ping Flux Sync Root Echo Grid Void Chip Neon Pixel Proxy Patch Laser Sonic Synth Glitch Vector Crypto Signal Kernel Binary',
    first: 'Bit Hex Ion Web Arc Zip Raw Null Neon Dark Void Blue Zero Byte Nova Meta Omni Lost Cyber Pixel Laser Ghost Synth Turbo Ultra Glitch Binary Static Plasma Silent Quantum Digital Virtual Phantom Chrome Electric Wireless Midnight Infinite Parallel',
    last: 'Owl Bug Bot Cat Fox Key Lab Ray Core Byte Wave Loop Link Punk Node Flux Echo Grid Code Port Chip Pulse Pilot Ghost Spark Drone Orbit Shift Ninja Proxy Crash Cache Shark Hacker Runner Pirate Signal Engine Cipher Portal Vector Circuit Phantom Network Samurai Outcast Machine Protocol Operator Firewall Override'
  }
};

const substitutions = {i:'1', o:'0', e:'3', a:'4'};
const letters = {1:'i', 0:'o', 3:'e', 4:'a'};
const plain = name => name.replace(/[1034]/g, digit => letters[digit]);

function stylize(name) {
  const letter = name.match(/[io]/)?.[0] || name.match(/[ea]/)[0];
  return name.replace(letter, substitutions[letter]);
}

function inventedNames(size) {
  const pool = [];
  const add = (starts, ends) => {
    for (const start of starts.split(' ')) {
      for (const end of ends.split(' ')) {
        if (start.length + end.length === size && start.at(-1) !== end[0]) pool.push([start, end]);
      }
    }
  };
  // Pair open syllables with consonant clusters, and closed ones with softer endings.
  add('Ki Vi Ri Mi Ze Lo Ni Si Fi Ko Ra Te Ne Jo Di Sa', 'n x v z m s k r');
  add('Ki Vi Ri Mi Ze Lo Ni Si Fi Ko Ra Te Ne Jo Di Sa', 'ro nu me va ko ru zi mo ri ven rus nix rin zel mon');
  add('Ski Tri Kri Bri Spi Dri Kyo Vri Zio Flo Slo Rei Sha Klo Vio', 'no ru vi ko ra mu lo zi ren vin ron mir vel lun nix zen');
  add('Mi Ri Vi Ki Ni Si Ti Li Ze Ve Ko Mo Lo So Ra', 'ndro mber mbru ntri skar vren lvik nder stri nkit lvio miko shiro');
  add('Rim Nim Lim Kim Vim Tim Zin Rin Fin Vin Sil Mir Tiv Kir Ner Sol Vor Kor Ren Vel Fen Zan', 'an io en is ix us or ar ivo ari ero umi ika oni iro ian ora ino');
  add('Rim Nim Lim Kim Vim Tim', 'bro bri bre bra bor ber bly');
  add('Ves Rin Sil Nik Mir Tor Kiv Zen Ren Kal Fen Vin Nor Ser', 'ario ulen eris orin elio arin aven eron iano erian orion avian');
  if (size >= 9) {
    add('Vire Kiro Miro Sori Zeni Rivo Tavi Niko Riven Silen Kiren Velin Miren Zorin Serin', 'marin venzo lunis varis norel mirin raviel narius velian monari');
  }
  if (size >= 12) {
    add('Vireno Koravi Melori Soravi Nikola Mirano Zerion Silvari Kirevan Miravel Virelion Serenivo Loravien', 'velian norian mariel verion rinavel valerio meridian vanerion soravian');
  }
  return pool;
}

function generate(style, size, digits, underscore, previous) {
  if (style === 'invented') {
    const pool = inventedNames(size - Number(underscore));
    return choose(pool, previous.map(name => plain(name).replace('_', '')), (a, b) => {
      const name = a + (underscore ? '_' : '') + b;
      return digits ? stylize(name) : name;
    });
  }
  const {short, extra, first, last} = styles[style];
  const limit = size - Number(digits) - Number(underscore);
  const pool = [];
  if (limit <= 6) {
    for (const word of `${short} ${extra}`.split(' ')) {
      if (word.length === limit) pool.push([word, '']);
    }
  }
  if (limit >= 6) {
    const endings = last.split(' ');
    for (const a of first.split(' ')) {
      for (const b of endings) {
        if (a.length + b.length === limit && a !== b) pool.push([a, b]);
      }
    }
  }

  return choose(pool, previous.map(name => name.replace(/[_0-9]/g, '')), (a, b) => {
    const number = digits ? Math.floor(Math.random() * 10) : '';
    return a + (underscore ? '_' : '') + b + number;
  });
}

function choose(pool, previous, format) {
  // Shuffle once, then prefer fresh names with different beginnings and endings.
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const batch = [];
  const used = new Set();
  const chosen = new Set();
  const old = new Set(previous);
  for (let pass = 0; pass < 3; pass++) {
    for (const [a, b] of pool) {
      if (pass < 2 && old.has(a + b)) continue;
      if (pass === 0 && (used.has(a) || used.has(b))) continue;
      if (chosen.has(a + b)) continue;
      batch.push(format(a, b));
      chosen.add(a + b);
      used.add(a);
      if (b) used.add(b);
      if (batch.length === Number(settings.amount)) return batch;
    }
  }
  return batch;
}

const favorites = new Set();
try {
  for (const name of JSON.parse(localStorage.getItem('nicklab') || '[]')) {
    if (typeof name === 'string') favorites.add(name);
  }
} catch { /* Избранное доступно и без локального хранилища. */ }

const fields = ['prefix', 'suffix', 'casing', 'separator', 'amount'];
function readSettings() {
  return Object.fromEntries(fields.map(id => [id, $(id).value.trim()]));
}
let settings = readSettings();
let recent = [];
try {
  const data = JSON.parse(localStorage.getItem('nicklab.settings'));
  if (data) {
    for (const id of fields) {
      if (typeof data[id] === 'string') $(id).value = data[id];
    }
    settings = readSettings();
    $('options').elements.namedItem('style').value = data.style;
    $('size').value = data.size;
    $('digits').checked = data.digits;
  }
  const stored = JSON.parse(localStorage.getItem('nicklab.history'));
  if (Array.isArray(stored)) recent = stored.filter(item => typeof item === 'string');
} catch { /* Storage is optional. */ }

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { notify('Изменения сохранятся только до закрытия страницы'); }
}

function changeCase(name, mode) {
  if (mode === 'lower') return name.toLowerCase();
  if (mode === 'upper') return name.toUpperCase();
  if (mode === 'title') return name.slice(0, 1).toUpperCase() + name.slice(1).toLowerCase();
  return name;
}

function decorate(name, config) {
  return config.prefix + changeCase(name.replace('_', config.separator), config.casing) + config.suffix;
}

let bases = [];
let names = [];
let libraryMode;
let timer;
function notify(text) {
  ($('editor').open ? $('editor') : $('library').open ? $('library') : document.body).append($('toast'));
  $('toast').textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => $('toast').textContent = '', 2200);
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    notify('Скопировано!');
  } catch {
    window.prompt('Скопируй вручную:', text);
  }
}

function toggleFavorite(name) {
  if (!favorites.delete(name)) favorites.add(name);
  save('nicklab', [...favorites]);
  render();
}

function render() {
  $('count').textContent = favorites.size;
  rows($('list'), names);
  if (!$('library').open) return;
  const history = libraryMode === 'history';
  const visible = history ? recent : [...favorites];
  $('libraryTitle').textContent = history ? 'История' : 'Избранное';
  $('clear').hidden = !history || !visible.length;
  $('copyLibrary').hidden = !visible.length;
  $('copyLibrary').onclick = () => copy(visible.join('\n'));
  rows($('collection'), visible);
}

function rows(list, visible) {
  list.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement('li');
    empty.textContent = libraryMode === 'history' ? 'Здесь появятся последние 100 ников.' : 'Нажми на сердечко рядом с ником, чтобы сохранить его.';
    list.append(empty);
  }
  for (const name of visible) {
    const row = $('row').content.firstElementChild.cloneNode(true);
    row.querySelector('strong').textContent = name;
    row.querySelector('.edit').onclick = () => {
      $('nickname').value = name;
      updateEditor();
      $('editor').showModal();
    };
    const like = row.querySelector('.like');
    const button = row.querySelector('.copy');
    button.setAttribute('aria-label', `Скопировать ${name}`);
    button.onclick = () => copy(name);
    like.setAttribute('aria-label', `${name} в избранном`);
    like.setAttribute('aria-pressed', favorites.has(name));
    like.onclick = () => toggleFavorite(name);
    list.append(row);
  }
}

function refresh(reroll = true) {
  const selected = $('options').querySelector(':checked[type=radio]');
  const style = selected.value;
  const size = $('size').valueAsNumber;
  const digits = $('digits').checked;
  $('lengthValue').value = size;
  $('digitLabel').textContent = style === 'invented' ? 'Замена букв (i → 1, o → 0)' : 'Цифра в конце';
  if (reroll) bases = generate(style, size, digits, Boolean(settings.separator), bases);
  names = bases.map(name => decorate(name, settings));
  recent = [...new Set([...names, ...recent])].slice(0, 100);
  save('nicklab.history', recent);
  save('nicklab.settings', {...settings, style, size, digits});
  const tags = [selected.parentElement.childNodes[1].textContent.trim(), `Длина: ${names[0].length}`, `Ников: ${names.length}`];
  $('summary').replaceChildren(...tags.map(text => {
    const tag = document.createElement('span');
    tag.textContent = text;
    return tag;
  }));
  render();
}

function reveal() {
  if (matchMedia('(max-width:760px)').matches) $('heading').scrollIntoView({block:'start'});
}
$('size').oninput = () => $('lengthValue').value = $('size').value;
$('options').onchange = event => {
  if (event.target === $('digits') && $('options').elements.namedItem('style').value === 'invented') {
    bases = bases.map(name => $('digits').checked ? stylize(plain(name)) : plain(name));
    refresh(false);
  } else refresh();
};
$('copyAll').onclick = () => copy(names.join('\n'));
function openLibrary(mode) {
  libraryMode = mode;
  $('library').showModal();
  render();
  $('library').scrollTop = 0;
}
$('saved').onclick = () => openLibrary('favorites');
$('historyBtn').onclick = () => openLibrary('history');
$('clear').onclick = () => {
  if (!confirm('Очистить историю ников?')) return;
  recent = [];
  save('nicklab.history', []);
  render();
};
for (const close of document.querySelectorAll('.close')) {
  close.onclick = () => close.closest('dialog').close();
}

function updateEditor() {
  const name = $('nickname').value.trim();
  const liked = favorites.has(name);
  $('copyOne').disabled = $('keep').disabled = !name;
  $('keep').setAttribute('aria-pressed', liked);
  $('keep').querySelector('span').textContent = liked ? 'Убрать из избранного' : 'В избранное';
}
$('nickname').oninput = updateEditor;
for (const mode of ['lower', 'upper', 'title', 'swap']) {
  $(mode).onclick = () => {
    const field = $('nickname');
    if (mode !== 'swap') field.value = changeCase(field.value, mode);
    else if (/[1034]/.test(field.value)) field.value = plain(field.value);
    else field.value = field.value.replace(/[ioea]/i, char => substitutions[char.toLowerCase()]);
    updateEditor();
  };
}
$('keep').onclick = () => {
  toggleFavorite($('nickname').value.trim());
  updateEditor();
};
$('copyOne').onclick = () => copy($('nickname').value.trim());

function preview() {
  const config = readSettings();
  const sample = bases[0].replace('_', '');
  const split = bases[0].includes('_') ? bases[0].indexOf('_') : Math.ceil(sample.length / 2);
  $('sample').textContent = decorate(sample.slice(0, split) + '_' + sample.slice(split), config);
}
$('custom').oninput = preview;
$('advanced').onclick = () => {
  for (const id of fields) $(id).value = settings[id];
  preview();
  $('settings').showModal();
};
$('custom').onsubmit = event => {
  event.preventDefault();
  const next = readSettings();
  const reroll = next.amount !== settings.amount || Boolean(next.separator) !== Boolean(settings.separator);
  settings = next;
  $('settings').close();
  refresh(reroll);
  reveal();
};
$('defaults').onclick = () => {
  $('options').reset();
  $('custom').reset();
  settings = readSettings();
  refresh();
};
$('options').onsubmit = event => {
  event.preventDefault();
  refresh();
  reveal();
};
refresh();
