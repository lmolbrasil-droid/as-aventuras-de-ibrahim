const REVISION = 28;
const CACHE_NAME = 'ibrahim-v173-phase1-r28';
const LEGACY_R6 = 'ibrahim-v154-phase1-r6';
const CORE = [
  './assets/arborian-r21/repouso.webp',
  './assets/arborian-r21/repouso-estatico.webp',
  './assets/mochila-r20/bestiario-a.png',
  './assets/mochila-r20/injection.svg',
  './assets/mochila-r20/medicine.svg',
  './assets/mochila-r20/sleepCandy-f.png',
  './assets/mochila-r20/smoke-o.png',
  './assets/mochila-categorias.svg',
  './assets/barreira-r20/refinamento-04/corte.webp',
  './assets/barreira-r20/refinamento-02/descida.webp',
  './assets/barreira-r20/refinamento-02/guarda.webp',
  './assets/barreira-r20/refinamento-02/impacto.webp',
  './assets/barreira-r20/refinamento-02/subida.webp',
  './assets/barreira-r20/CC0-1.0.txt',
  './assets/barreira-r20/LICENCA.md',
  './assets/barreira-r20/dissipacao.wav',
  './assets/barreira-r20/high.webp',
  './assets/barreira-r20/impacto-magico.wav',
  './assets/barreira-r20/low.webp',
  './assets/barreira-r20/preparacao-corte-barreira.wav',
  './assets/barreira-r20/rise.webp',
  './assets/barreira-r20/sweep.webp',
  './assets/defense-r20/CC0-1.0.txt',
  './assets/defense-r20/LICENCA.md',
  './assets/defense-r20/defend.webp',
  './assets/defense-r20/dog-cover.webp',
  './assets/defense-r20/dog-impact.webp',
  './assets/defense-r20/dog-recover.webp',
  './assets/defense-r20/dog-step.webp',
  './assets/defense-r20/impact.webp',
  './assets/defense-r20/lower.webp',
  './assets/defense-r20/shield.wav',
  './assets/double-r19/CC0-1.0.txt',
  './assets/double-r19/CC-BY-4.0.txt',
  './assets/double-r19/LICENCA.md',
  './assets/double-r19/ataque-duplo.wav',
  './assets/double-r19/dog-coil.webp',
  './assets/double-r19/dog-land.webp',
  './assets/double-r19/dog-prime.webp',
  './assets/double-r19/dog-step.webp',
  './assets/double-r19/dog-return.webp',
  './assets/double-r19/dog-spring.webp',
  './assets/double-r19/dog-strike.webp',
  './assets/double-r19/hero-brace.webp',
  './assets/double-r19/hero-cut.webp',
  './assets/double-r19/hero-follow.webp',
  './assets/double-r19/hero-recover.webp',
  './assets/double-r19/hero-step.webp',
  './progresso-local.html', './assets/corte-relampago-fantasia-epica.wav',
  './assets/corte-relampago-fantasia-epica-LICENCA.md', './manifest-v143.webmanifest', './manifest.webmanifest',
  './scripts/phase1.css?v=26', './scripts/phase1-music.js?v=21', './scripts/phase1-sprites.js?v=21',
  './scripts/phase1-terrain.js?v=21', './scripts/phase1-world.js?v=25',
  './scripts/phase1-combat.js?v=25', './scripts/phase1-loot.js?v=21', './forest_bg.jpg',
  './assets/phase1-official.png', './assets/launch-hero.jpg',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-192-maskable.png',
  './icons/icon-512-maskable.png', './icons/ibrahim-icon-192-v143.png',
  './icons/ibrahim-icon-512-v143.png', './icons/ibrahim-maskable-512-v143.png',
  './assets/item-medicine.svg', './assets/item-cure.svg',
  './assets/forest-treasure.svg', './assets/item-smoke.svg', './assets/item-sleep.svg', './assets/item-backpack.svg',
  './assets/walk-ibrahim-r10.webp?v=21', './assets/walk-dog-r9.webp?v=21', './assets/walk-dog-side-r15.webp?v=21',
  './assets/dupla-rostos.webp', './assets/arena-ogro-r8.webp', './assets/arena-arborian-r8.webp', './assets/combat-commands.svg', './assets/ibrahim_ready.png', './assets/companion_dog.png', './assets/ibrahim_idle.png',
  './assets/ibrahim_attack.png', './assets/ibrahim_defend.png', './assets/ibrahim_hurt.png',
  './assets/ibrahim_celebrate.png', './assets/ibrahim_victory.png',
  './assets/combat-r17/ibrahim-attack.webp',
  './assets/combat-r17/ibrahim-recover.webp',
  './assets/combat-r17/ibrahim-shield-impact.webp',
  './assets/combat-r17/ogre-arm.webp',
  './assets/combat-r17/ogre-body.webp',
  './assets/ogre-r18/free-arm.webp',
  './assets/ogre-r18/front-leg.webp',
  './assets/ogre-r18/rear-leg.webp',
  './assets/ogre-r18/torso.webp',
  './assets/ogre-r18/bosque-profundo/growl.wav',
  './assets/ogre-r18/bosque-profundo/shield.wav',
  './assets/ogre-r18/bosque-profundo/step.wav',
  './assets/ogre-r18/bosque-profundo/swing.wav',
  './assets/ogre-r18/refinamento-02/defesa-apoio.webp',
  './assets/ogre-r18/refinamento-02/defesa-assenta.webp',
  './assets/ogre-r18/refinamento-02/defesa-impacto.webp',
  './assets/ogre-r18/refinamento-02/defesa-retorno.webp',
  './assets/ogre-r18/refinamento-02/normal-apoio.webp',
  './assets/ogre-r18/refinamento-02/normal-assenta.webp',
  './assets/ogre-r18/refinamento-02/normal-impacto.webp',
  './assets/ogre-r18/refinamento-02/normal-retorno.webp',
  './assets/ogre-r18/bosque-profundo/LICENCA.md',
  './assets/ogre-r18/bosque-profundo/CC0-1.0.txt',
  './assets/ogre-r8/idle.webp', './assets/ogre-r8/hurt.webp',
  './assets/ogre-r8/attack.webp', './assets/ogre-r8/fallen.webp',
  './assets/poses-r8-aprovadas/arborian/attack.webp',
  './assets/poses-r8-aprovadas/arborian/defeated.webp',
  './assets/poses-r8-aprovadas/arborian/defend.webp',
  './assets/poses-r8-aprovadas/arborian/hurt.webp',
  './assets/poses-r8-aprovadas/arborian/idle.webp',
  './assets/poses-r8-aprovadas/dog/attack.webp',
  './assets/poses-r8-aprovadas/dog/defeated.webp',
  './assets/poses-r8-aprovadas/dog/defend.webp',
  './assets/poses-r8-aprovadas/dog/hurt.webp',
  './assets/poses-r8-aprovadas/dog/idle.webp',
  './assets/poses-r8-aprovadas/dog/ready.webp',
  './assets/poses-r8-aprovadas/dog/recover.webp',
  './assets/poses-r8-aprovadas/dog/victory.webp',
  './assets/poses-r13-ibrahim/attack.webp',
  './assets/poses-r10-ibrahim/defeated.webp',
  './assets/poses-r13-ibrahim/defend.webp',
  './assets/poses-r13-ibrahim/double-attack.webp',
  './assets/poses-r13-ibrahim/double-ready.webp',
  './assets/poses-r13-ibrahim/hurt.webp',
  './assets/poses-r13-ibrahim/idle.webp',
  './assets/poses-r13-ibrahim/ready.webp',
  './assets/poses-r13-ibrahim/recover.webp',
  './assets/poses-r13-ibrahim/victory.webp', './assets/ibrahim-vitoria-ogro-r7.png',
  './assets/sfx_sword.wav', './assets/sfx_enemy.wav', './assets/sfx_shield.wav',
  './assets/sfx_skill.wav', './assets/sfx_win.wav'
];
const INTEGRITY = {
  './assets/mochila-r20/smoke-o.png': 'sha384-NDVtPt4MNyPkaPQ6DqjVfSnFpjU/4NEc2Bh1JSnKFK4bjR0GMjEW02rYEas/baJ5',
  './assets/mochila-r20/sleepCandy-f.png': 'sha384-NXarVrP0e1pfQHkXV+k2irCGMawDztRGv+lqjWjzy/kOADkP/PIbVQe7wQKHQTcT',
  './assets/mochila-r20/bestiario-a.png': 'sha384-x4a94derm0J/EtoP3ajUF0cQsGSYO5suIbZGcCKIdAAyN445Q13VH/i9HPMFB4PF',
  './scripts/phase1.css?v=26': 'sha384-/y7OatQ5dN8201suwsOGQatdUfaonDKysukERAY16biKXL2M/Y36CGA33T2kJdVe',
  './scripts/phase1-music.js?v=21': 'sha384-DvOUI52uehyJ3GYzaFgXcyDu6EyHxqspTQLhsFWQmdyigEK2vf1b30VUQTzm/fsT',
  './scripts/phase1-sprites.js?v=21': 'sha384-R883uOLY1mTVBc/KPSg8eeA+9/sRHwbDcxAy9Kl4mz9k36uxg791I1rnFVArkL6o',
  './scripts/phase1-terrain.js?v=21': 'sha384-g4gJTOJRO2vdQqTf7W3drU4FfxsStmNYHjKuG4FTxDK4Rgpaa9H5R7h0jT9plW0k',
  './scripts/phase1-world.js?v=25': 'sha384-oUSULSHFCKCqBI7ddlQaFkPcCOd3Y1Dv48T/py80bz9nG7eMHT3bqHGXFPBbd7IH',
  './scripts/phase1-combat.js?v=25': 'sha384-nESUa9R2N8l79k+lD5UM8Xk9RykZTYRejZJXNIeuw2ucqR63hG3Vp8AWfEW+2EAD',
  './scripts/phase1-loot.js?v=21': 'sha384-IMr8MIK6docj9PP5U3cYhCEjXsd0C18OK1bj/WG6afZOMKdZ07eSfgTeNij9M0R0',
  './assets/walk-ibrahim-r10.webp?v=21': 'sha384-tG9f/AMGF2TOZPaSn8XL+ihlPCR8HCnCwP/bQvMtH4kCDuQXPt8z8W8dmJp8fBJG',
  './assets/walk-dog-r9.webp?v=21': 'sha384-CgxuWQIw6wGvG+lZ7R76WwqJyi+N5n7KaochCKudt6VEo76Ib7wAG7kpcV/iEmNp',
  './assets/walk-dog-side-r15.webp?v=21': 'sha384-mDin/BGqAPBttSggGvFGUkHmyQ+HVR7vkwj+7K7y7BFHPFhx0rlh9cO4Ugi9OFO+',
  './assets/corte-relampago-fantasia-epica.wav': 'sha384-su7JxIqI0RqFC5aA1Er15kNoLkaD2WWzEIubT7MnmXYXhM/Ka1+nvLOC7VCmdeyY',
};
const entry = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const existing = await caches.keys();
    const newerSnapshots = existing.filter(key => /^ibrahim-v\d+-phase1-r(?:[7-9]|\d{2,})$/.test(key));
    const cachedEntries = await Promise.all(newerSnapshots.map(async key => (await caches.open(key)).match(entry)));
    const legacyClient = self.registration.active && existing.includes(LEGACY_R6) && !cachedEntries.some(Boolean);
    const response = await fetch(new Request(entry + '?revision=' + REVISION, {cache:'no-store'}));
    const html = response.ok ? await response.clone().text() : '';
    if (!html.includes('name="ibrahim-revision" content="' + REVISION + '"')) {
      throw new Error('O HTML e o service worker pertencem a revisões diferentes.');
    }
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE.map(path => new Request(path, {cache:'reload', integrity:INTEGRITY[path]||''})));
    await cache.put(entry, response);

    // Migration from R6: its page only detects a new controller, not a
    // waiting worker. Promote this update without reloading those clients.
    if (legacyClient) await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const clients = await self.clients.matchAll({type:'window'});
    for (const client of clients) client.postMessage({type:'ibrahim-revision',revision:REVISION});
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'ibrahim-revision') {
    event.source?.postMessage({type:'ibrahim-revision',revision:REVISION});
  }
  if (event.data?.type === 'ibrahim-activate') {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener('fetch', event => {
  const {request} = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope).pathname;
  const isEntry = url.pathname === scope || url.pathname === scope + 'index.html';
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (request.mode === 'navigate' && isEntry) {
      // HTML and its versioned dependencies come from one installed snapshot.
      return (await cache.match(entry)) || Response.error();
    }
    const hit = await cache.match(request);
    if (hit) return hit;
    if (url.searchParams.has('v')) {
      for (const key of await caches.keys()) {
        if (key === CACHE_NAME || !/^ibrahim-v\d+-phase1-r\d+$/.test(key)) continue;
        const version = key.split('-r').at(-1);
        if (version !== url.searchParams.get('v')) continue;
        const prior = await (await caches.open(key)).match(request);
        if (prior) return prior;
      }
      // Never serve a current file at an old revision URL.
      if (url.searchParams.get('v') !== String(REVISION)) return Response.error();
    }
    return fetch(request);
  })());
});
