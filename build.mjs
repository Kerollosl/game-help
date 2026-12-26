// Builds the static site into docs/. No dependencies.
//   node build.mjs             build, marking anything still missing
//   node build.mjs --release   refuse to build until config.json is complete
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { games } from './content.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(readFileSync(join(root, 'config.json'), 'utf8'));
const dist = join(root, 'docs');
const email = config.contactEmail.trim();
const validEmail = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email);

const dummyEmail = /@example\.(com|org|net)$/i.test(email);

const missing = [
  dummyEmail && 'contactEmail is still a dummy; put in the real one before App Store submission',
  !validEmail && 'contactEmail (Apple requires real contact details on the support page)',
  !/^https:\/\/\S+$/.test(config.baseUrl) && 'baseUrl (the public address of this site)',
].filter(Boolean);
if (missing.length) {
  console.warn(`Not ready for the App Store. Fix in config.json:\n- ${missing.join('\n- ')}`);
  if (process.argv.includes('--release')) process.exit(1);
}

const esc = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const live = Object.entries(config.games).filter(([, game]) => game.publish);
const date = new Date(`${config.updated}T00:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
const contact = validEmail
  ? `<a class="mail" href="mailto:${esc(email)}">${esc(email)}</a>`
  : '<span class="mail todo">Contact email goes here</span>';

function page({ path, slug, title, description, body }) {
  const up = '../'.repeat(path.split('/').length - 1);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" href="${up}assets/${slug ?? live[0][0]}.png">
<link rel="stylesheet" href="${up}style.css">
</head>
<body class="${slug ?? 'home'}">
${body(up)}
</body>
</html>
`;
  mkdirSync(dirname(join(dist, path)), { recursive: true });
  writeFileSync(join(dist, path), html);
}

const section = ([heading, text]) => `<section><h2>${heading}</h2>${text}</section>`;
const p = (text) => `<p>${text}</p>`;

function header(up, slug, name, current) {
  const link = (id, label) =>
    `<a href="${up}${slug}/${id}/index.html"${id === current ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<header><div class="wrap">
<img src="${up}assets/${slug}.png" width="96" height="96" alt="">
<div><p class="name">${name}</p><h1>${current === 'privacy' ? 'Privacy policy' : 'Support'}</h1></div>
<nav aria-label="Pages">${link('support', 'Support')}${link('privacy', 'Privacy')}</nav>
</div></header>`;
}

const footer = `<footer><div class="wrap"><p>${config.developer ? `Made by ${esc(config.developer)}. ` : ''}An independent game, not run or endorsed by any church or company.</p></div></footer>`;

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
cpSync(join(root, 'assets'), join(dist, 'assets'), { recursive: true });
cpSync(join(root, 'style.css'), join(dist, 'style.css'));
writeFileSync(join(dist, '.nojekyll'), '');

for (const [slug, { name: plainName }] of live) {
  const name = esc(plainName);
  const game = games[slug];
  const fill = (text) => text.replaceAll('{app}', name);

  const privacy = [
    ...game.privacy.map(([heading, text]) => [heading, p(text)]),
    [
      'If you contact us',
      p(
        game.supportBox
          ? 'If you email us or use Contact support in the game, we get what you write and your email address if you give it. A message from the game also carries the game’s name, and travels through Google to our email. Nothing is sent until you press Send.'
          : 'If you email us, we get your email address and what you write.',
      ) +
        p(
          'We use it only to answer you and fix problems. It’s stored by our email provider, which must protect it too. We keep it only as long as we need it for that, and delete it sooner if you ask.',
        ),
    ],
    ['Deleting your data', p(game.remove) + p('To delete a message you sent us, or to take back your permission to use it, email us from the same address.')],
    ['Children', p('The game doesn’t ask anyone’s age, and playing it gives us no information about anyone. If you’re under 13, please ask a parent to write to us for you.')],
    [
      'This website',
      p(`These pages set no cookies and count no visits. They’re hosted by ${esc(config.host)}, which sees your internet address, as any website’s host does.`),
    ],
    ['Changes', p('If the game starts handling information differently, we’ll update this page and the date at the top.')],
    ['Contact', p(contact)],
  ];

  page({
    path: `${slug}/privacy/index.html`,
    slug,
    title: `${plainName} privacy policy`,
    description: `What ${plainName} keeps on your device, and what it never collects.`,
    body: (up) => `${header(up, slug, name, 'privacy')}
<main class="wrap">
<p class="lead">${fill(game.short)}</p>
<p class="date">Last updated ${date}</p>
${privacy.map(([heading, text]) => section([heading, fill(text)])).join('\n')}
</main>
${footer}`,
  });

  page({
    path: `${slug}/support/index.html`,
    slug,
    title: `${plainName} support`,
    description: `Get help with ${plainName}.`,
    body: (up) => `${header(up, slug, name, 'support')}
<main class="wrap">
<div class="contact"><h2>Email us</h2><p>${contact}</p>
<p>Tell us what happened and which phone you have.${game.supportBox ? ` You can also write from the game: open ${game.supportBox}, and tap Contact support.` : ''}</p></div>
<h2>Quick fixes</h2>
${game.help.map(([question, answer]) => `<section><h3>${fill(question)}</h3>${p(fill(answer))}</section>`).join('\n')}
</main>
${footer}`,
  });
}

page({
  path: 'index.html',
  title: 'Game help',
  description: 'Support and privacy pages for our games.',
  body: () => `<header><div class="wrap"><div><h1>Game help</h1></div></div></header>
<main class="wrap">
${live
  .map(
    ([slug, { name }]) => `<section class="game"><img src="assets/${slug}.png" width="72" height="72" alt="">
<div><h2>${esc(name)}</h2><p>${games[slug].about}</p>
<p class="links"><a href="${slug}/support/index.html">Support</a><a href="${slug}/privacy/index.html">Privacy</a></p></div></section>`,
  )
  .join('\n')}
</main>
${footer}`,
});

console.log(`Built ${live.length * 2 + 1} pages in docs/`);
if (config.baseUrl)
  for (const [slug, { name }] of live) {
    const base = `${config.baseUrl.replace(/\/$/, '')}/${slug}`;
    console.log(`${name}\n  Privacy: ${base}/privacy/\n  Support: ${base}/support/`);
  }
