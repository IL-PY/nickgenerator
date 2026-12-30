const $ = id => document.getElementById(id);
const styles = {
  game: ['Rav Dex Lyn Wolf Ace Fox Kai Vex Ash Zen Sky Jax Neo Max Ry', 'ro en ar is on ax er ix io us an ak'],
  fantasy: ['El Aer Syl Faen Thal Lor Mir Eir Val Nyx Ael Rin Or Fen Ly', 'iel wen ia al eth dor ria yn lis or an el'],
  soft: ['Mi Mo Lu Bu Ki Yu Nya Pio Su Ko Li Mei Chu Ri Po', 'mi chi mo na yu ko li pi lo ka me ni'],
  cyber: ['Hex Bit Cy Vox Syn Zed Ion Tek Dev Lux Nox Pix Qub Arc Ax', 'ix os ex io ox ai ux on ry ek id uz']
};

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function generate(style, size, digits, underscore) {
  const [roots, endings] = styles[style].map(words => words.split(' '));
  const limit = size - Number(digits) - Number(underscore);
  let name = pick(roots.filter(root => root.length <= limit));
  while (name.length < limit) {
    const remaining = limit - name.length;
    if (remaining === 1) name += pick('aeiou'.includes(name.at(-1)) ? 'nslx' : 'aiou');
    else name += pick(endings.filter(end => end.length <= remaining));
  }
  if (digits) name += pick('0123456789');
  if (underscore) {
    const at = digits ? limit : Math.ceil(limit / 2);
    name = name.slice(0, at) + '_' + name.slice(at);
  }
  return name;
}

const favorites = new Set();
try {
  for (const name of JSON.parse(localStorage.getItem('nicklab') || '[]')) {
    if (typeof name === 'string') favorites.add(name);
  }
} catch { /* Избранное доступно и без локального хранилища. */ }

let names = [];
let showingSaved = false;
let timer;
function notify(text) {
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

function render() {
  const visible = showingSaved ? [...favorites] : names;
  $('heading').textContent = showingSaved ? 'Избранное' : 'Твои ники';
  $('saved').setAttribute('aria-pressed', showingSaved);
  $('count').textContent = favorites.size;
  $('copyAll').hidden = !visible.length;
  $('copyAll').onclick = () => copy(visible.join('\n'));
  $('list').replaceChildren();
  if (!visible.length) {
    const empty = document.createElement('li');
    empty.textContent = 'Нажми на сердечко рядом с ником, чтобы сохранить его.';
    $('list').append(empty);
  }
  for (const name of visible) {
    const row = $('row').content.firstElementChild.cloneNode(true);
    row.querySelector('strong').textContent = name;
    const like = row.querySelector('.like');
    const button = row.querySelector('.copy');
    button.setAttribute('aria-label', `Скопировать ${name}`);
    button.onclick = () => copy(name);
    like.setAttribute('aria-label', `${name} в избранном`);
    like.setAttribute('aria-pressed', favorites.has(name));
    like.onclick = () => {
      if (!favorites.delete(name)) favorites.add(name);
      try {
        localStorage.setItem('nicklab', JSON.stringify([...favorites]));
      } catch { notify('Избранное сохранено только до закрытия страницы'); }
      render();
    };
    $('list').append(row);
  }
}

function refresh() {
  const batch = new Set();
  const style = $('options').elements.namedItem('style').value;
  while (batch.size < 6) {
    batch.add(generate(style, $('size').valueAsNumber, $('digits').checked, $('underscore').checked));
  }
  names = [...batch];
  showingSaved = false;
  render();
}

function reveal() {
  if (matchMedia('(max-width:760px)').matches) $('heading').scrollIntoView({block:'start'});
}
$('size').oninput = () => $('lengthValue').value = $('size').value;
$('saved').onclick = () => {
  showingSaved = !showingSaved;
  render();
  reveal();
};
$('options').onsubmit = event => {
  event.preventDefault();
  refresh();
  reveal();
};
refresh();
