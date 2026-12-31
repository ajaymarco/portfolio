(() => {
  // ================= SETTINGS =================
  const EMAIL = 'rakshith.films@gmail.com';
  const SLIDE_MS = 4000;          // slideshow time per still
  const STUDIES_STEP = 9;
  const STUDIES_INTRO = 'Individual frames from the films.';
  const BASE_TITLE = document.title;
  const REEL = { src: 'assets/videos/showreel.mp4', runtime: '0:18' };
  const frame = (name) => 'images/stills/' + name + '.webp';
  const preview = (name) => 'assets/videos/' + name + '.mp4';
  const still = (name, caption) => ({ src: frame(name), caption });
  const PROJECTS = [
    {
      slug: 'just-the-two-of-us', title: 'Just the Two of Us', kind: 'Short film', category: 'Narrative', year: '2026',
      cover: frame('morning'), preview: preview('daylight'),
      film: { src: 'assets/films/just-the-two-of-us.mp4', runtime: '0:51', ratio: '4 / 3' },
      summary: 'A love story told in glances, from the first text of the day to a drive at dusk.',
      body: 'For most of the film, the two leads are in different places. I cut between their reactions so they feel close long before they share a frame.',
      credits: [['Format', '4:3'], ['Frame rate', '24 fps']],
      stills: [
        still('window', 'Through the glass'), still('morning', 'A morning message'),
        still('street', 'Into the city'), still('gold', 'Afternoon light'),
        still('road', 'Out of town'), still('dusk', 'After sunset')
      ]
    },
    {
      slug: 'outfit-change', title: 'Outfit Change', kind: 'Fashion film', category: 'Studio', year: '2026',
      cover: frame('red'), preview: preview('wardrobe'),
      film: { src: 'assets/films/outfit-change.mp4', runtime: '0:10', ratio: '9 / 16' },
      summary: 'A wardrobe in motion, from white tailoring to a flash of red.',
      body: 'The camera stays high and the studio stays bare. A hand on a lapel or a turn of the head connects each outfit to the next.',
      credits: [['Format', '9:16'], ['Frame rate', '24 fps']],
      stills: [
        still('linen', 'White tailoring'), still('black', 'Leather'), still('red', 'Vermilion'),
        still('denim', 'Denim'), still('silver', 'Silver')
      ]
    },
    {
      slug: 'merry-christmas', title: 'Merry Christmas', kind: 'Holiday spot', category: 'Food', year: '2026',
      cover: frame('kitchen'), preview: preview('christmas'),
      film: { src: 'assets/films/merry-christmas.mp4', runtime: '0:04', ratio: '16 / 9' },
      summary: 'Santa’s on dinner duty.',
      body: 'I cut four seconds around three beats. The flame catches, the rice goes up and the greeting lands with the first bite.',
      credits: [['Format', '16:9'], ['Frame rate', '24 fps']],
      stills: [still('kitchen', 'In the kitchen'), still('flame', 'Over the flame'), still('feast', 'The first bite')]
    }
  ];

  // The order here also sets the order in the Studies viewer.
  const STUDIES = [
    { slug: 'gold', title: 'Afternoon light', project: 0 },
    { slug: 'denim', title: 'Double denim', project: 1 },
    { slug: 'hands', title: 'Cutting table', project: 0 },
    { slug: 'christmas', title: 'Over the flame', project: 2, poster: 'flame', duration: '0:04', ratio: '16 / 9' },
    { slug: 'drive', title: 'Country roads', project: 0, poster: 'road', duration: '0:04', ratio: '4 / 3' },
    { slug: 'clock', title: 'Passing time', project: 0 },
    { slug: 'wardrobe', title: 'Wardrobe test', project: 1, poster: 'silver', duration: '0:06', ratio: '9 / 16' },
    { slug: 'message', title: 'The reply', project: 0 },
    { slug: 'workroom', title: 'The workroom', project: 0 },
    { slug: 'street', title: 'Into the city', project: 0 },
    { slug: 'kitchen', title: 'Christmas lights', project: 2 },
    { slug: 'dusk', title: 'After sunset', project: 0 }
  ].map((item) => ({
    ...item, type: item.poster ? 'video' : 'image',
    src: item.poster ? preview(item.slug) : frame(item.slug),
    poster: item.poster ? frame(item.poster) : '',
    film: PROJECTS[item.project].title
  }));

  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');
  const SERIES = [
    {"slug":"the-tribunal","title":"The Tribunal","category":"Period drama","summary":"Cold morning light falls across a farmhouse. By the time the crowd closes in, there’s barely room in the frame for a face.","cover":3,"frames":["Birds above the farmhouse","Figures in the farmyard","A confrontation in the square","A woman caught in the crowd","Alone in the great hall","The valley below","A glance through the crowd","After the commotion"],"sizes":[[1680,720],[1680,720],[1680,720],[1680,720],[1680,720],[1680,720],[1680,720],[1680,720]]},
    {"slug":"passenger-seat","title":"Passenger Seat","category":"Fashion editorial","summary":"A vintage car, a change of clothes and a dog with the best seat in the house.","cover":1,"frames":["Beside the bonnet","Sunlight through the rear window","The back seat","Leather jacket at the open window","Reclining in the back seat","Through the open door"],"sizes":[[1456,816],[1456,816],[1456,816],[1456,816],[960,1200],[960,1200]]},
    {"slug":"second-skin","title":"Second Skin","category":"Fashion portraiture","summary":"Silver foil catches the light. Black fabric absorbs it. A study of how much a portrait can reveal when the eyes are hidden.","cover":1,"frames":["The silver hood","Reflections in the lenses","Black shell jacket","Behind the visor","Under the silver hood","Black uniform"],"sizes":[[1024,1024],[1024,1024],[960,1200],[960,1200],[1024,1024],[816,1456]]},
    {"slug":"in-bloom","title":"In Bloom","category":"Surreal portraits","summary":"First a butterfly settles over the eyes. Then petals and wings take over the entire portrait.","cover":1,"frames":["Butterfly glasses","White flowers against green","A face in bloom"],"sizes":[[816,1456],[816,1456],[816,1456]]},
    {"slug":"red-shift","title":"Red Shift","category":"Automotive","summary":"A trail of red light cuts through a monochrome city. The car disappears into its own wake.","cover":1,"frames":["City crossing","A drift in red smoke","Tail lights in the distance"],"sizes":[[1456,816],[1456,816],[1456,816]]},
    {"slug":"table-for-one","title":"Table for One","category":"Character study","summary":"Three tables, three kinds of light. The same quiet wait.","cover":1,"frames":["Daylight at the café","Red light in the diner","The last booth"],"sizes":[[1456,816],[1456,816],[1456,816]]},
    {"slug":"full-stride","title":"Full Stride","category":"Sports","summary":"The runners stay sharp as the street streaks past. Three portraits made at sprinting pace.","cover":1,"frames":["Running in blue","Sunlit profile","Against the blur"],"sizes":[[1536,768],[1536,768],[1536,768]]},
    {"slug":"white-and-gold","title":"White & Gold","category":"Fashion editorial","summary":"A white shirt, a glint of gold and a shift in the angle of the camera.","cover":3,"frames":["Gold bracelets","White shirt, black trousers","Looking down","Glasses against the sky"],"sizes":[[1680,720],[1680,720],[1456,816],[1456,816]]},
    {"slug":"glass-and-water","title":"Glass & Water","category":"Product","summary":"Two blue reflections and a splash of amber. Each bottle catches the light differently.","cover":1,"frames":["Blue light through glass","A bottle on still water","Amber splash"],"sizes":[[816,1456],[816,1456],[816,1456]]},
    {"slug":"lip-colour","title":"Lip Colour","category":"Beauty","summary":"The red moves from the dressing table to the face, then into the lenses of a pair of glasses.","cover":2,"frames":["Gold lipstick case","Red on the dressing table","Rose-tinted glasses"],"sizes":[[1536,768],[1536,768],[1456,816]]},
    {"slug":"thresholds","title":"Thresholds","category":"Light studies","summary":"In each doorway, a narrow strip of daylight draws the outline of a figure.","cover":1,"frames":["Backlit at the door","A curve of sunlight","On the stone steps"],"sizes":[[816,1456],[816,1456],[816,1456]]},
    {"slug":"under-the-sun","title":"Under the Sun","category":"Costume","summary":"Gold and painted skin give way to a dress caught in the desert wind.","cover":0,"frames":["Turquoise and gold","Blue pigment","A dress in the dust"],"sizes":[[816,1456],[816,1456],[816,1456]]},
    {"slug":"the-vow","title":"The Vow","category":"Ceremony","summary":"A lowered gaze and two hands meeting. A ceremony told in two close-ups.","cover":0,"frames":["The bridal veil","Hands bound together"],"sizes":[[1680,720],[1680,720]]},
    {"slug":"on-the-lawn","title":"On the Lawn","category":"Outdoor editorial","summary":"From above, the dresses, plates and leaves form a pattern across the grass.","cover":2,"frames":["A table on the grass","The picnic from above","Among the leaves"],"sizes":[[1456,816],[1456,816],[1456,816]]},
    {"slug":"crimson","title":"Crimson","category":"Colour studies","summary":"Two ways to fill a frame with red, one in an open landscape and one in the studio.","cover":0,"frames":["Red fabric against the sky","Orange and pink silk"],"sizes":[[1536,768],[1456,816]]},
    {"slug":"close-range","title":"Close Range","category":"Beauty portraits","summary":"Slats of warm sunlight in one portrait, cold beads of water in the other.","cover":1,"frames":["Through the blinds","Water on skin"],"sizes":[[1456,816],[1456,816]]},
    {"slug":"last-waltz","title":"Last Waltz","category":"Illustration","summary":"A crowded ballroom falls away as the dancers turn towards each other.","cover":0,"frames":["Under the chandeliers","The turn"],"sizes":[[1456,816],[1456,816]]},
    {"slug":"the-passage","title":"The Passage","category":"Illustration","summary":"Two travellers cross an open plain. Under the trees, a meeting takes shape in ink and then in colour.","cover":0,"frames":["Crossing the plain","An apparition in ink","In the forest light"],"sizes":[[1680,720],[816,1456],[816,1456]]},
    {"slug":"red-flower","title":"The Red Flower","category":"Painted portraits","summary":"A seated figure holds a single red flower. Behind her, a second figure recedes into shadow.","cover":0,"frames":["A rose against blue","A flower in warm light"],"sizes":[[816,1456],[816,1456]]},
    {"slug":"after-hours","title":"After Hours","category":"Character portraits","summary":"A train carriage, a desk lamp and a spotlight. Three men caught in separate pools of light.","cover":1,"frames":["On the train","At the desk","The tenor on stage"],"sizes":[[1344,896],[1680,720],[960,1200]]},
    {"slug":"black-and-white","title":"Black & White","category":"Fashion studies","summary":"One figure becomes a crowd as black and white silhouettes take over the chessboard.","cover":2,"frames":["A white dress in profile","Crossing the studio","A human chessboard"],"sizes":[[816,1456],[1536,768],[1456,816]]}
  ].map(s => {
    const stills = s.frames.map((caption, i) => ({ caption, src: 'images/series/' + s.slug + '-' + (i+1) + '.webp' }));
    return { ...s, kind: 'Still series', cover: stills[s.cover].src, stills };
  });
  const bySlug = (slug) => PROJECTS.find(p => p.slug === slug) || SERIES.find(s => s.slug === slug);
  const hasFilm = (p) => !!p.film;
  const hasStills = (p) => p.stills.length > 0;
  const isSeries = (p) => !hasFilm(p) && hasStills(p);
  const FILMS = PROJECTS.filter(hasFilm);
  const isVideoSrc = (s) => s.type === 'video' || /\.(mp4|webm|mov)(\?|$)/i.test(s.src);
  const formatOf = (p) => (hasFilm(p) && hasStills(p) ? 'Film + Stills' : hasFilm(p) ? 'Film' : 'Series');
  const tagOf = (p) => (isSeries(p) ? `Series · ${pad(p.stills.length)}` : formatOf(p));
  const clientOf = (p) => (p.client ? `${p.client} — ${p.kind}` : p.kind);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const desktopMQ = matchMedia('(min-width: 1024px)');
  const drawerMQ = matchMedia('(max-width: 899px)');
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const canLoop = !reduceMotion && !saveData;
  const instantScroll = (y) => window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  const isTyping = (el) => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);

  const ICON_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7.5 5h3v14h-3zM13.5 5h3v14h-3z"/></svg>';
  const MINI_PLAY = '<svg viewBox="0 0 24 24" width="9" height="9" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';

  const attachFade = (root = document) => {
    root.querySelectorAll('.fade-img:not(.is-loaded)').forEach((el) => {
      const done = () => el.classList.add('is-loaded');
      if (el.complete && el.naturalWidth) done();
      else { el.addEventListener('load', done, { once: true }); el.addEventListener('error', done, { once: true }); }
    });
  };

  const homeView = $('home');
  const projectView = $('project');
  const gal = $('gal');
  const player = $('player');
  const overlayOpen = () => !gal.hidden || !player.hidden;

  $('reel-runtime').textContent = REEL.runtime;
  $('studies-lede').textContent = STUDIES_INTRO;

  // ================= Toast / share =================
  const toast = $('toast');
  let toastTimer = null;
  const showToast = (msg, ms = 2600) => {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), ms);
  };
  if (location.protocol === 'file:') {
    // A local file URL only works on the machine that holds the footage.
    document.querySelectorAll('#pl-share, .gi-actions').forEach((el) => el.hidden = true);
  }
  const share = async (path, title) => {
    const url = new URL('#/' + path, location.href).href;
    if (navigator.share && !canHover) {
      try { await navigator.share({ title: `${title} — Rakshith`, url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); showToast('Link copied'); }
    catch { showToast(url); }
  };

  // ================= Reveal =================
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.04 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // A pair of halftone ribbons, drawn once per layout size.
  const field = $('grain-field');
  function drawField() {
    const width = field.clientWidth;
    const height = field.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio, 2);
    field.width = Math.round(width * scale);
    field.height = Math.round(height * scale);
    const ctx = field.getContext('2d');
    ctx.scale(scale, scale);
    const small = width < 768;
    const span = width * (small ? .255 : .33);
    const step = small ? 4.5 : 6.2;
    ctx.fillStyle = '#ffcf64';
    for (const side of [-1, 1]) {
      for (let x = 0; x < span; x += step) {
        const t = x / span;
        const fade = Math.pow(1 - t, 1.25);
        for (let j = -36; j <= 36; j++) {
          const u = j / 36;
          const curl = Math.sin(t * 4.6 - .85 + u * 1.8);
          const y = height * (.56 + side * (.17 * curl + u * .33 + t * .08));
          const px = side < 0 ? x : width - x;
          const strength = fade * Math.pow(Math.cos(u * Math.PI / 2), 2);
          if (strength < .012) continue;
          ctx.globalAlpha = .09 + .68 * strength;
          ctx.beginPath();
          ctx.arc(px, y, (.42 + 1.32 * strength) * (small ? .72 : 1), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }
  new ResizeObserver(drawField).observe(field);

  // Each thumbnail selects a frame and links the credit to its film.
  const heroSection = $('top');
  const heroToggle = $('hero-toggle');
  const stage = $('scene-stage');
  const rail = $('scene-rail');
  const scenes = [
    { project: 0, shot: 'workroom', label: 'At the cutting table', position: '60% 36%', mobile: '68% 40%' },
    { project: 0, shot: 'street', label: 'City streets', position: '50% 20%', mobile: '50% 10%' },
    { project: 1, shot: 'red', label: 'Red tailoring', position: '50% 13%', mobile: '50% 15%' },
    { project: 0, shot: 'morning', label: 'A morning message', position: '50% 63%', mobile: '46% 50%' },
    { project: 2, shot: 'kitchen', label: 'The Christmas kitchen', position: '70% 46%', mobile: '78% 38%' },
    { project: 0, shot: 'road', label: 'The drive out of town', position: '50% 86%', mobile: '28% 78%' }
  ];
  let sceneIndex = 0;
  let sceneTimer;
  let heroInView = true;
  let heroUserPaused = !canLoop;

  function syncHero() {
    clearTimeout(sceneTimer);
    heroSection.classList.toggle('is-paused', heroUserPaused || !heroInView || overlayOpen() || document.hidden);
    heroToggle.innerHTML = heroUserPaused ? ICON_PLAY : ICON_PAUSE;
    heroToggle.setAttribute('aria-label', heroUserPaused ? 'Play slideshow' : 'Pause slideshow');
    if (heroUserPaused || !heroInView || homeView.hidden || overlayOpen() || document.hidden) return;
    sceneTimer = setTimeout(() => showScene(sceneIndex + 1), 9500);
  }

  function ensureSceneImage(i) {
    const scene = scenes[(i + scenes.length) % scenes.length];
    const img = scene && scene.image;
    if (img && !img.getAttribute('src') && img.dataset.src) {
      img.src = img.dataset.src;
    }
  }

  function showScene(index, manual = false) {
    if (manual) heroUserPaused = true;
    sceneIndex = (index + scenes.length) % scenes.length;
    ensureSceneImage(sceneIndex);
    ensureSceneImage(sceneIndex + 1);
    const film = PROJECTS[scenes[sceneIndex].project];
    scenes.forEach((scene, i) => {
      scene.image.classList.toggle('is-current', i === sceneIndex);
      scene.button.setAttribute('aria-pressed', String(i === sceneIndex));
    });
    $('scene-title').textContent = film.title;
    $('scene-kind').textContent = film.kind + ' · ' + film.film.runtime;
    $('scene-credit').href = '#/p/' + film.slug;
    syncHero();
  }

  scenes.forEach((scene, i) => {
    const image = i === 0 ? stage.firstElementChild : new Image();
    image.dataset.shot = scene.shot;
    image.alt = '';
    const src = i === 0 ? image.src : frame(scene.shot);
    if (i > 0) {
      image.className = 'scene-image';
      image.decoding = 'async';
      image.loading = 'lazy';
      image.dataset.src = src;
      image.style.setProperty('--position', scene.position);
      image.style.setProperty('--mobile-position', scene.mobile);
      stage.appendChild(image);
    }
    const button = document.createElement('button');
    button.className = 'scene-thumb';
    button.type = 'button';
    button.setAttribute('aria-label', scene.label + ' — ' + PROJECTS[scene.project].title);
    const thumb = new Image();
    thumb.alt = '';
    thumb.decoding = 'async';
    if (i > 0) thumb.loading = 'lazy';
    thumb.src = src;
    thumb.style.objectPosition = scene.position;
    button.appendChild(thumb);
    button.addEventListener('click', () => showScene(i, true));
    rail.appendChild(button);
    scene.image = image;
    scene.button = button;
  });
  $('scene-prev').addEventListener('click', () => showScene(sceneIndex - 1, true));
  $('scene-next').addEventListener('click', () => showScene(sceneIndex + 1, true));
  heroToggle.addEventListener('click', () => { heroUserPaused = !heroUserPaused; syncHero(); });
  $('scene-credit').addEventListener('mouseenter', () => clearTimeout(sceneTimer));
  $('scene-credit').addEventListener('mouseleave', syncHero);
  heroSection.addEventListener('focusin', (event) => {
    if (event.target !== heroToggle && event.target.matches(':focus-visible') && !heroUserPaused) {
      heroUserPaused = true;
      syncHero();
    }
  });
  document.addEventListener('visibilitychange', syncHero);
  showScene(0);
  new IntersectionObserver(([entry]) => {
    heroInView = entry.isIntersecting;
    syncHero();
  }).observe(heroSection);

  // ================= Inline loops: play only while on screen =================
  const loopVisible = new Set();
  const loopIO = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) {
        loopVisible.add(v);
        if (canLoop) {
          if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
          if (!overlayOpen()) v.play().catch(() => {});
        }
      } else {
        loopVisible.delete(v);
        v.pause();
      }
    });
  }, { threshold: 0.2 }) : null;
  const registerLoops = (root) => {
    if (!loopIO) return;
    root.querySelectorAll('video.loop-vid:not([data-bound])').forEach((v) => { v.dataset.bound = '1'; loopIO.observe(v); });
  };
  const unregisterLoops = (root) => {
    if (!loopIO) return;
    root.querySelectorAll('video.loop-vid').forEach((v) => { loopIO.unobserve(v); loopVisible.delete(v); v.pause(); });
  };
  const pauseLoops = () => loopVisible.forEach((v) => v.pause());
  const resumeLoops = () => { if (canLoop) loopVisible.forEach((v) => { if (v.isConnected && v.getAttribute('src')) v.play().catch(() => {}); }); };

  // ================= Work: render =================
  const list = $('index-list');
  const grid = $('work-grid');
  const workBody = $('work-body');

  list.innerHTML = PROJECTS.map((p, i) => `
    <li data-slug="${p.slug}">
      <a class="row" href="#/p/${p.slug}" data-slug="${p.slug}">
        <span class="row-num mono">${pad(i + 1)}</span>
        <span class="row-title">${p.title}</span>
        <span class="row-meta mono"><span>${clientOf(p)}</span><span>${tagOf(p)} · ${p.year}</span></span>
        <span class="row-thumb"><img class="fade-img" src="${p.cover}" alt="" loading="lazy" decoding="async"></span>
      </a>
    </li>`).join('');

  grid.innerHTML = PROJECTS.map((p) => `
    <article class="card" data-slug="${p.slug}">
      <a class="card-link" href="#/p/${p.slug}">
        <div class="card-media">
          <img class="fade-img" src="${p.cover}" alt="" loading="lazy" decoding="async">
          <span class="card-tag mono">${MINI_PLAY}${p.film.runtime}</span>
        </div>
        <div class="card-meta">
          <div><h3 class="card-title">${p.title}</h3><span class="mono">${clientOf(p)} · ${p.year}</span></div>
          <p class="film-line">${p.summary}</p>
        </div>
      </a>
    </article>`).join('');
  attachFade();

  const swapAnim = (el) => { el.classList.remove('is-swap'); void el.offsetWidth; el.classList.add('is-swap'); };

  // Remember the chosen layout separately from earlier versions.
  let view = 'grid';
  try { if (localStorage.getItem('editorial-view') === 'index') view = 'index'; } catch {}

  function applyView() {
    $('index').hidden = view !== 'index';
    grid.hidden = view !== 'grid';
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    try { localStorage.setItem('films-view', view); } catch {}
    ipRefresh();
  }

  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => {
    if (view === b.dataset.view) return;
    view = b.dataset.view; applyView(); swapAnim(workBody);
  }));

  // ================= Index preview (desktop) =================
  const ipA = $('ip-a'), ipB = $('ip-b'), ipVideo = $('ip-video'), ipMeta = $('ip-meta'), ipSum = $('ip-sum'), ipLink = $('ip-link');
  let ipFront = ipA, ipBack = ipB, ipCurrent = null, ipInView = false, ipVideoTimer = null, ipCycleTimer = null;

  const ipActive = () => desktopMQ.matches && view === 'index';
  function ipShowImage(src) {
    if (ipFront.dataset.src === src) return;
    const back = ipBack;
    const onLoad = () => {
      back.onload = null;
      if (back.dataset.src !== src) return;
      back.classList.add('is-on');
      ipFront.classList.remove('is-on');
      ipBack = ipFront;
      ipFront = back;
    };
    back.onload = onLoad;
    back.dataset.src = src;
    back.src = src;
    if (back.complete && back.naturalWidth) onLoad();
  }
  function ipPause() {
    clearTimeout(ipVideoTimer);
    clearInterval(ipCycleTimer);
    ipVideo.pause();
    ipVideo.classList.remove('is-on');
  }
  function ipMotion(p) {
    if (!canLoop || !p) return;
    if (p.preview) {
      ipVideoTimer = setTimeout(() => {
        if (ipVideo.dataset.src !== p.preview) { ipVideo.src = p.preview; ipVideo.dataset.src = p.preview; }
        ipVideo.play().catch(() => {});
      }, 250);
    } else {
      const frames = p.stills.filter((s) => !isVideoSrc(s));
      if (frames.length > 1) {
        let k = 0;
        ipCycleTimer = setInterval(() => { k = (k + 1) % frames.length; ipShowImage(frames[k].src); }, 1400);
      }
    }
  }
  function ipApply(p) {
    if (!p) return;
    ipMeta.textContent = `${pad(PROJECTS.indexOf(p) + 1)} — ${p.category}`;
    ipSum.textContent = p.summary;
    ipLink.href = `#/p/${p.slug}`;
    ipShowImage(p.cover);
  }
  function ipResume() { if (ipActive() && ipInView && !overlayOpen() && ipCurrent) { ipPause(); ipMotion(ipCurrent); } }
  function ipRefresh() { if (!ipActive()) { ipPause(); return; } ipApply(ipCurrent); ipResume(); }
  function setIndexPreview(p) {
    if (!p || ipCurrent === p) return;
    ipCurrent = p;
    list.querySelectorAll('.row').forEach((r) => r.classList.toggle('is-current', r.dataset.slug === p.slug));
    if (!ipActive()) return;
    ipApply(p);
    ipPause();
    if (ipInView && !overlayOpen()) ipMotion(p);
  }
  ipVideo.addEventListener('playing', () => ipVideo.classList.add('is-on'));
  list.addEventListener('mouseover', (e) => { const r = e.target.closest('.row'); if (r) setIndexPreview(bySlug(r.dataset.slug)); });
  list.addEventListener('focusin', (e) => { const r = e.target.closest('.row'); if (r) setIndexPreview(bySlug(r.dataset.slug)); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => { ipInView = en.isIntersecting; if (ipInView) ipResume(); else ipPause(); }).observe($('index-preview'));
  }
  desktopMQ.addEventListener('change', ipRefresh);

  // ================= Grid card motion =================
  const activators = new Map();
  const touchActive = new Set();
  grid.querySelectorAll('.card').forEach((card) => {
    const p = bySlug(card.dataset.slug);
    const media = card.querySelector('.card-media');
    const tag = card.querySelector('.card-tag');
    const frames = p.stills.filter((s) => !isVideoSrc(s) && s.src !== p.cover);
    if (p.preview) {
      let v = null;
      activators.set(card, {
        on: () => {
          if (!v) {
            v = document.createElement('video');
            v.className = 'card-preview';
            v.muted = true; v.loop = true; v.playsInline = true;
            v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
            v.preload = 'auto';
            v.src = p.preview;
            v.addEventListener('playing', () => v.classList.add('is-on'));
            media.insertBefore(v, tag);
          }
          v.play().catch(() => {});
        },
        off: () => { if (v) { v.pause(); v.classList.remove('is-on'); } }
      });
    } else if (frames.length) {
      let imgs = null, i = -1, timer = null;
      activators.set(card, {
        on: () => {
          if (!imgs) {
            imgs = frames.slice(0, 3).map((s) => {
              const el = document.createElement('img');
              el.className = 'cycle'; el.alt = ''; el.decoding = 'async'; el.src = s.src;
              media.insertBefore(el, tag);
              return el;
            });
          }
          clearInterval(timer);
          const advance = () => {
            imgs.forEach((el) => el.classList.remove('is-on'));
            i = (i + 1) % (imgs.length + 1);
            if (i < imgs.length) imgs[i].classList.add('is-on');
          };
          advance();
          timer = setInterval(advance, 1100);
        },
        off: () => { clearInterval(timer); i = -1; if (imgs) imgs.forEach((el) => el.classList.remove('is-on')); }
      });
    }
  });
  if (canLoop) {
    if (canHover) {
      activators.forEach((a, el) => {
        let t = null;
        el.addEventListener('mouseenter', () => { t = setTimeout(() => { if (!overlayOpen()) a.on(); }, 200); });
        el.addEventListener('mouseleave', () => { clearTimeout(t); a.off(); });
      });
    } else if ('IntersectionObserver' in window) {
      const centreIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          const a = activators.get(en.target);
          if (en.isIntersecting) { touchActive.add(en.target); if (!overlayOpen()) a.on(); }
          else { touchActive.delete(en.target); a.off(); }
        });
      }, { rootMargin: '-38% 0px -38% 0px' });
      activators.forEach((_, el) => centreIO.observe(el));
    }
  }
  const pauseActivators = () => activators.forEach((a) => a.off());
  const resumeActivators = () => touchActive.forEach((el) => activators.get(el).on());

  applyView();
  setIndexPreview(PROJECTS[0]);

  // ================= Studies wall =================
  const isClip = (s) => s.type === 'video';
  const viewHashes = {series:'#studies', images:'#images', stills:'#film-stills', motion:'#clips'};
  const currentView = () => Object.keys(viewHashes).find(key => viewHashes[key] === location.hash);
  let studiesFilter = currentView() || 'series';
  const styleGroups = {
    story:['the-tribunal','table-for-one','under-the-sun','the-vow'],
    fashion:['passenger-seat','second-skin','white-and-gold','on-the-lawn','black-and-white'],
    portrait:['in-bloom','close-range','after-hours','crimson'],
    brand:['red-shift','full-stride','glass-and-water','lip-colour'],
    art:['thresholds','last-waltz','the-passage','red-flower']
  };
  const styleFilter = $('style-filter');
  let visibleSeries = SERIES, visibleFrames = [];
  styleFilter.addEventListener('change', layoutWall);
  const imageLayout = $('image-layout');
  imageLayout.addEventListener('change', () => {
    studiesFilter = imageLayout.value === 'series' ? 'series' : 'images';
    archive.classList.toggle('compact', imageLayout.value === 'compact');
    history.replaceState(null,'',viewHashes[studiesFilter]);
    layoutWall();
    swapAnim(archive.hidden ? covers : archive);
  });
  let studiesShown = STUDIES_STEP;
  let wallCols = 0;
  const studiesMatch = (s, f = studiesFilter) => f === 'all' || (f === 'motion' ? isClip(s) : !isClip(s));
  const wall = $('wall');
  const moreBtn = $('wall-more');

  const archive = $('archive-grid');
  const imageCount = SERIES.reduce((sum,s) => sum + s.stills.length, 0);
  function buildArchive() {
    if (archive.childElementCount) return;
    archive.innerHTML = SERIES.flatMap(s => s.stills.map((item,i) => {
      const [width,height] = s.sizes[i];
      return `<a class="archive-frame" data-series="${s.slug}" aria-haspopup="dialog" href="#/p/${s.slug}/${pad(i+1)}" style="--ratio:${width/height}">
        <img src="${item.src.replace('images/series/','assets/thumbs/')}" width="${width}" height="${height}" alt="${item.caption}" loading="lazy" decoding="async">
        <span>${s.title} · ${pad(i+1)}</span>
      </a>`;
    })).join('');
  }
  const covers = $('series-covers');
  // A visual story has a narrative progression. A study explores a subject or technique.
  const storySlugs = new Set(['the-tribunal','in-bloom','red-shift','the-vow','last-waltz','the-passage','black-and-white']);
  const seriesKind = s => storySlugs.has(s.slug) ? 'Visual story' : 'Image study';
  covers.innerHTML = SERIES.map(s => `
    <a class="collection" href="#/p/${s.slug}" aria-haspopup="dialog" data-series="${s.slug}" aria-label="${s.title}, ${seriesKind(s)}, ${s.category}, ${s.stills.length} images">
      <div class="collection-photo">
        <img alt="" loading="lazy" decoding="async" src="${s.cover.replace('images/series/','assets/thumbs/')}">
        <span class="collection-count">
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="6" y="3" width="11" height="11" rx="2"/><path d="M3 6v9a2 2 0 0 0 2 2h9"/></svg>
          ${s.stills.length} images
        </span>
      </div>
      <div class="collection-title"><h3>${s.title}</h3>
        <svg width="19" height="19" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.5" fill="none" aria-hidden="true"><path d="M4 16 16 4M6 4h10v10"/></svg>
      </div>
      <span class="mono">${seriesKind(s)} · ${s.category}</span>
    </a>`).join('');
  $('s-series').textContent = imageCount;
  $('s-stills').textContent = pad(STUDIES.filter((s) => !isClip(s)).length);
  $('s-motion').textContent = pad(STUDIES.filter(isClip).length);

  const tiles = STUDIES.map((s) => {
    const a = document.createElement('a');
    a.className = 'tile';
    a.href = `#/s/${s.slug}`;
    a.dataset.slug = s.slug;
    a.setAttribute('aria-label', `${s.title} — ${isClip(s) ? 'clip' : 'still'}, ${s.film}`);
    const ratio = s.ratio || PROJECTS[s.project].film.ratio;
    const [width, height] = ratio.split('/').map(Number);
    const media = isClip(s)
      ? `<video class="loop-vid" muted loop playsinline preload="none" ${s.poster ? `poster="${s.poster}"` : ''} data-src="${s.src}" style="aspect-ratio:${s.ratio || '16 / 9'}"></video>`
      : `<img class="fade-img" src="${s.src}" alt="" loading="lazy" decoding="async" style="aspect-ratio:${ratio}">`;
    a.innerHTML = `${media}
      <span class="tile-badges">${isClip(s) ? `<span class="badge">${MINI_PLAY}${s.duration || 'Clip'}</span>` : ''}</span>
      <span class="tile-cap"><span class="t">${s.title}</span><span class="mono">${s.film}</span></span>`;
    attachFade(a);
    return { el: a, s, relativeHeight: height / width };
  });
  tiles.forEach((t) => registerLoops(t.el));

  const colsFor = () => (innerWidth >= 1200 ? 4 : innerWidth >= 768 ? 3 : 2);
  function layoutWall() {
    wallCols = colsFor();
    const viewingSeries = studiesFilter === 'series';
    covers.hidden = !viewingSeries;
    const viewingImages = studiesFilter === 'images';
    archive.hidden = !viewingImages;
    if (viewingImages) buildArchive();
    wall.hidden = viewingSeries || viewingImages;
    $('browse-tools').hidden = !wall.hidden;
    if (viewingSeries || viewingImages) imageLayout.value = viewingSeries ? 'series' : archive.classList.contains('compact') ? 'compact' : 'images';
    $('studies-lede').textContent = {
      series:'Stories and studies in still images.',
      images:'Every image from the series, shown individually.',
      stills:STUDIES_INTRO,
      motion:'Short video excerpts from the films.'
    }[studiesFilter];
    document.querySelectorAll('[data-sfilter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sfilter === (viewingImages ? 'series' : studiesFilter))));
    if (viewingSeries || viewingImages) {
      const group = styleGroups[styleFilter.value];
      visibleSeries = group ? SERIES.filter(s => group.includes(s.slug)) : SERIES;
      covers.classList.toggle('filtered', !!group);
      for (const card of [...covers.children, ...archive.children]) {
        card.hidden = !!group && !group.includes(card.dataset.series);
      }
      visibleFrames = viewingImages ? [...archive.children].filter(a => !a.hidden) : [];
      const total = visibleSeries.reduce((sum,s) => sum + s.stills.length,0);
      $('browse-total').textContent = viewingImages ? total + ' images' : visibleSeries.length + ' series · ' + total + ' images';
      moreBtn.hidden = true;
      wall.replaceChildren();
      return;
    }
    const matching = tiles.filter((t) => studiesMatch(t.s));
    const shown = matching.slice(0, studiesShown);
    const n = Math.min(wallCols, shown.length);
    const cols = Array.from({ length: n }, () => { const d = document.createElement('div'); d.className = 'wall-col'; return d; });
    const heights = Array(n).fill(0);
    // Group the wide clips alongside the portrait clip on small screens.
    const motionOnly = studiesFilter === 'motion';
    if (motionOnly && n < shown.length) shown.sort((a, b) => b.relativeHeight - a.relativeHeight);
    shown.forEach((tile) => {
      const column = heights.indexOf(Math.min(...heights));
      cols[column].appendChild(tile.el);
      heights[column] += tile.relativeHeight;
    });
    wall.style.setProperty('--cols', n);
    wall.style.gridTemplateColumns = motionOnly
      ? heights.map(h => `minmax(0, ${1 / h}fr)`).join(' ')
      : '';
    wall.replaceChildren(...cols);
    const rest = matching.length - shown.length;
    moreBtn.hidden = rest <= 0;
    $('wall-more-n').textContent = pad(rest);
    requestAnimationFrame(resumeLoops);
  }
  document.querySelectorAll('[data-sfilter]').forEach((b) => b.addEventListener('click', () => {
    const target = b.dataset.sfilter === 'series' && imageLayout.value !== 'series' ? 'images' : b.dataset.sfilter;
    if (studiesFilter === target) return;
    studiesFilter = target;
    history.replaceState(null,'',viewHashes[studiesFilter]);
    studiesShown = STUDIES_STEP;
    layoutWall();
    swapAnim(!archive.hidden ? archive : wall.hidden ? covers : wall);
  }));
  moreBtn.addEventListener('click', () => {
    const hadFocus = document.activeElement === moreBtn;
    const before = studiesShown;
    studiesShown += STUDIES_STEP;
    layoutWall();
    if (hadFocus) {
      const first = tiles.filter((t) => studiesMatch(t.s))[before];
      if (first) first.el.focus({ preventScroll: true });
    }
  });
  addEventListener('resize', () => { if (colsFor() !== wallCols) layoutWall(); });
  layoutWall();

  // ================= Masthead: scroll state, auto-hide, section indicator, mobile bar =================
  const masthead = $('masthead');
  const nav = $('nav');
  const indicator = $('nav-indicator');
  const navLinks = [...nav.querySelectorAll('a[data-section]')];
  const spySections = navLinks.map((a) => $(a.dataset.section));
  const menuBtn = $('menu-btn');
  function toggleMenu(open) {
    masthead.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', () => toggleMenu(!masthead.classList.contains('menu-open')));
  matchMedia('(max-width:560px)').addEventListener('change', () => toggleMenu(false));
  document.addEventListener('click', e => {
    if (masthead.classList.contains('menu-open') && !menuBtn.contains(e.target)) toggleMenu(false);
  });
  masthead.addEventListener('focusout', e => {
    if (e.relatedTarget && !masthead.contains(e.relatedTarget)) toggleMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && masthead.classList.contains('menu-open')) {
      toggleMenu(false);
      menuBtn.focus({preventScroll:true});
      e.stopImmediatePropagation();
    }
  });
  let activeId = null, hoverLink = null, lockedId = null, lockTimer = null;

  const linkFor = (id) => navLinks.find((a) => a.dataset.section === id);
  const moveIndicator = (link) => {
    if (!link || link.dataset.section === 'contact' || link.offsetWidth === 0) { indicator.style.opacity = '0'; return; }
    indicator.style.opacity = '1';
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;
    navLinks.forEach((a) => {
      const on = a.dataset.section === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (!hoverLink) moveIndicator(linkFor(id));
  };
  const computeActive = () => {
    if (homeView.hidden) return 'work';
    const line = innerHeight * 0.35;
    let id = null;
    spySections.forEach((s) => { if (s.getBoundingClientRect().top - line <= 0) id = s.id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = 'contact';
    return id;
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      masthead.classList.toggle('is-scrolled', scrollY > 8);
      setActive(lockedId || computeActive());
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { moveIndicator(hoverLink || linkFor(activeId)); onScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveIndicator(linkFor(activeId)));
  navLinks.forEach((a) => a.addEventListener('mouseenter', () => { hoverLink = a; moveIndicator(a); }));
  nav.addEventListener('mouseleave', () => { hoverLink = null; moveIndicator(linkFor(activeId)); });
  const releaseLock = () => { lockedId = null; clearTimeout(lockTimer); onScroll(); };
  if ('onscrollend' in window) addEventListener('scrollend', () => { if (lockedId) releaseLock(); });

  const syncOverlays = () => {
    const open = overlayOpen();
    homeView.inert = projectView.inert = open;
    document.querySelectorAll('body > header,body > footer').forEach(el => el.inert = open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      pauseActivators(); ipPause(); pauseLoops();
      projectView.querySelector('video')?.pause();
    }
    else { resumeActivators(); ipResume(); resumeLoops(); }
    syncHero();
    onScroll();
  };
  const restoreFocus = (el) => { if (el && el.focus && document.contains(el) && el.offsetParent !== null) el.focus({ preventScroll: true }); };
  const pageTitle = () => (projectView.hidden || !currentSlug ? BASE_TITLE : `${bySlug(currentSlug).title} — Rakshith`);

  // ================= Project page (film projects) =================
  function stillsHTML(p) {
    const fig = (i) => {
      const s = p.stills[i];
      const media = isVideoSrc(s)
        ? `<video class="loop-vid" muted loop playsinline preload="none" ${s.poster ? `poster="${s.poster}"` : ''} data-src="${s.src}" style="aspect-ratio:${s.ratio || '16 / 9'}"></video>`
        : `<img class="fade-img" src="${s.src}" alt="${s.caption || `${p.title}, still ${i + 1}`}" loading="lazy" decoding="async">`;
      return `<a class="s-fig" aria-haspopup="dialog" aria-label="Frame ${i+1} — ${s.caption || p.title}" href="#/p/${p.slug}/${pad(i + 1)}">
        <div class="s-img">${media}</div>
        ${s.caption ? `<span class="s-cap mono">${pad(i + 1)} — ${s.caption}</span>` : ''}
      </a>`;
    };
    return '<div class="p-strip">' + p.stills.map((_,i) => fig(i)).join('') + '</div>';
  }

  function renderProject(p) {
    const fi = FILMS.indexOf(p);
    const prev = FILMS[(fi - 1 + FILMS.length) % FILMS.length];
    const next = FILMS[(fi + 1) % FILMS.length];
    const credits = [...p.credits, ['Runtime', p.film.runtime]];
    if (hasStills(p)) credits.push(['Stills', pad(p.stills.length)]);
    const arrowL = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
    const arrowR = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

    unregisterLoops(projectView);
    projectView.innerHTML = `
      <article class="project">
        <div class="wrap">
          <div class="p-top">
            <button class="text-btn mono" id="p-back" type="button">${arrowL} All films</button>
            <div class="p-pager mono">
              <a href="#/p/${prev.slug}" id="p-prev" aria-label="Previous film: ${prev.title}" title="Previous film (←)">${arrowL}</a>
              <span>Film ${pad(fi + 1)} / ${pad(FILMS.length)}</span>
              <a href="#/p/${next.slug}" id="p-next" aria-label="Next film: ${next.title}" title="Next film (→)">${arrowR}</a>
            </div>
          </div>
          <div class="film-intro${p.film.ratio === '9 / 16' ? ' portrait-film' : ''}" style="--film-ratio: ${p.film.ratio}">
          <div class="p-player">
            <video id="p-video" playsinline preload="none" poster="${p.cover}" src="${p.film.src}"></video>
            <button class="p-play" id="p-play" type="button" aria-label="Play ${p.title}">
              <span class="p-play-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></span>
              <span class="p-play-label">Play film</span>
              <span class="mono">${p.film.runtime}</span>
            </button>
          </div>
          <header class="p-head">
            <div>
              <span class="mono">${clientOf(p)} · ${p.category} · ${p.year}</span>
              <h1>${p.title}</h1>
            </div>
            <div>
              <p class="p-summary">${p.summary}</p>
              <div class="p-options">
              <button type="button" class="text-btn mono" id="p-toggle" aria-expanded="false" aria-controls="p-extra">Notes &amp; credits +</button>
              <button class="text-btn mono" id="p-share" type="button">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/></svg>
                Share project
              </button>
              </div>
              <div id="p-extra" hidden>
                <p class="p-body">${p.body}</p>
                <dl class="p-credits">${credits.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
              </div>
            </div>
          ${hasStills(p) ? `
            <div class="p-stills"><div class="p-label">
              <span class="mono">Stills · ${pad(p.stills.length)} frames</span>
              <a class="text-btn mono" href="#/p/${p.slug}/sheet">Open gallery ↗</a>
            </div>
            ${stillsHTML(p)}</div>` : ''}
          </header>
          </div>
        </div>
      </article>`;

    const strip = projectView.querySelector('.p-stills');
    const intro = projectView.querySelector('.film-intro');
    if (strip && !intro.classList.contains('portrait-film')) intro.append(strip);
    attachFade(projectView);
    registerLoops(projectView);

    $('p-back').addEventListener('click', goBackToWork);
    $('p-toggle').addEventListener('click', e => {
      const extra = $('p-extra');
      extra.hidden = !extra.hidden;
      e.currentTarget.setAttribute('aria-expanded', String(!extra.hidden));
      e.currentTarget.textContent = 'Notes & credits ' + (extra.hidden ? '+' : '−');
    });
    $('p-share').hidden = location.protocol === 'file:';
    $('p-share').addEventListener('click', () => share(`p/${p.slug}`, p.title));
    const pb = $('p-play');
    pb.addEventListener('click', () => {
      playerFromClick = true;
      history.pushState(null, '', '#/p/' + p.slug + '/play');
      openPlayer(p);
    });
  }

  // ================= Views & router =================
  let currentSlug = null, savedHomeY = null, pendingAnchor = null, restoreHome = false;
  let galleryFromClick = false, playerFromClick = false;
  function goBackToWork() { restoreHome = true; pendingAnchor = null; location.hash = '#work'; }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href.startsWith('#/')) {
      if (href === '#/reel') { playerFromClick = true; return; }
      const parts = href.split('/');
      if (parts[1] === 's') { galleryFromClick = true; return; }
      if (parts[1] === 'p') {
        const p = bySlug(parts[2]);
        if (p && (parts[3] || isSeries(p))) galleryFromClick = true;
      }
      return;
    }
    pendingAnchor = href.slice(1) || 'top';
    if (linkFor(pendingAnchor)) {
      lockedId = pendingAnchor;
      setActive(pendingAnchor);
      clearTimeout(lockTimer);
      lockTimer = setTimeout(releaseLock, 1200);
    }
  });

  function showProject(p) {
    if (currentSlug === p.slug && !projectView.hidden) return;
    if (!homeView.hidden) savedHomeY = scrollY;
    projectView.querySelectorAll('video').forEach((v) => v.pause());
    renderProject(p);
    currentSlug = p.slug;
    homeView.hidden = true;
    projectView.hidden = false;
    document.title = pageTitle();
    instantScroll(0);
    syncHero();
    ipPause();
    onScroll();
  }

  function showHome() {
    if (!homeView.hidden) { pendingAnchor = null; restoreHome = false; return; }
    projectView.querySelectorAll('video').forEach((v) => v.pause());
    projectView.hidden = true;
    homeView.hidden = false;
    currentSlug = null;
    document.title = BASE_TITLE;
    const anchor = pendingAnchor;
    const backToWork = restoreHome;
    pendingAnchor = null;
    restoreHome = false;
    requestAnimationFrame(() => {
      if (backToWork && (savedHomeY == null || savedHomeY < $('work').offsetTop - 100)) {
        $('work').scrollIntoView({ behavior: 'instant', block: 'start' });
      } else if ((backToWork || !anchor) && savedHomeY != null) instantScroll(savedHomeY);
      else {
        const el = $(anchor || (backToWork ? 'work' : 'top'));
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' }); else instantScroll(0);
      }
      syncHero();
      ipRefresh();
      onScroll();
    });
  }

  // Gallery collections: one viewer for series, film stills and studies
  function projectCollection(p) {
    const all = visibleSeries.includes(p) ? visibleSeries : SERIES;
    const next = isSeries(p) && all.length > 1 ? all[(all.indexOf(p) + 1) % all.length] : null;
    return {
      key: `p:${p.slug}`,
      format: p.film?.ratio,
      title: p.title,
      series: isSeries(p),
      tall: p.sizes?.some(([w,h])=>h>=w),
      ratios: p.sizes?.map(([w,h]) => w/h),
      kicker: isSeries(p) ? p.category : `${clientOf(p)} · ${p.category} · ${p.year}`,
      meta: [p.category, p.year, pad(p.stills.length) + ' frames'].filter(Boolean).join(' · '),
      summary: p.summary,
      body: p.body,
      credits: p.credits,
      frameLabel: 'This frame',
      items: p.stills.map((s) => ({
        type: isVideoSrc(s) ? 'video' : 'image',
        src: s.src, poster: s.poster || '', caption: s.caption || '', note: s.note || '', sub: ''
      })),
      pathFor: (i) => `p/${p.slug}/${pad(i + 1)}`,
      setShare: `p/${p.slug}`,
      setShareLabel: isSeries(p) ? 'Share series' : 'Share project',
      next,
      parent: hasFilm(p) ? `p/${p.slug}` : null
    };
  }
  function studiesCollection(f) {
    const items = STUDIES.filter((s) => studiesMatch(s, f));
    return {
      key: `studies:${f}`,
      title: f === 'all' ? 'Stills & clips' : f === 'motion' ? 'Video clips' : 'Film stills',
      kicker: '',
      meta: f === 'motion' ? items.length + ' clips' : items.length + ' stills',
      summary: f === 'motion' ? 'Short video excerpts from the films.' : STUDIES_INTRO,
      body: '',
      credits: null,
      frameLabel: f === 'motion' ? 'This clip' : 'This frame',
      items: items.map((s) => ({
        type: isClip(s) ? 'video' : 'image', ratio:s.ratio,
        src: s.src, poster: s.poster || '', caption: s.title, note: s.note || '', slug: s.slug,
        sub: [s.film, isClip(s) ? `Video clip${s.duration ? ` · ${s.duration}` : ''}` : 'Film still', s.tools].filter(Boolean).join(' · ')
      })),
      pathFor: (i) => `s/${items[i].slug}`,
      setShare: null,
      next: null,
      parent: null
    };
  }

  function route() {
    const h = location.hash;
    const view = currentView();
    if (view && studiesFilter !== view) { studiesFilter = view; layoutWall(); }
    if (h === '#/reel') { closeGallery(); showHome(); openPlayer(); return; }
    const screening = h.match(/^#\/p\/([\w-]+)\/play$/);
    const film = screening && FILMS.find(p => p.slug === screening[1]);
    if (film) { closeGallery(); showProject(film); openPlayer(film); return; }
    closePlayer();

    const ms = h.match(/^#\/s\/([\w-]+)\/?$/);
    if (ms) {
      const source = STUDIES.find(s => s.slug === ms[1]);
      if (!source) { location.replace('#/'); return; }
      const col = studiesCollection(isClip(source) ? 'motion' : 'stills');
      const idx = col.items.findIndex(it => it.slug === source.slug);
      showHome();
      openGallery(col, idx);
      return;
    }

    const m = h.match(/^#\/p\/([\w-]+)(?:\/(\d+|sheet))?\/?$/);
    if (m) {
      const p = bySlug(m[1]);
      if (!p) { location.replace('#/'); return; }
      const col = projectCollection(p);
      const seg = m[2];
      const mode = seg === 'sheet' ? 'grid' : undefined;
      const same = !gal.hidden && gCol && gCol.key === col.key;
      const idx = seg && seg !== 'sheet' ? parseInt(seg, 10) - 1 : (same ? gIndex : 0);
      if (hasFilm(p)) {
        showProject(p);
        if (seg && hasStills(p)) openGallery(col, idx, mode); else closeGallery();
      } else if (hasStills(p)) {
        showHome();
        openGallery(col, idx, mode);
      } else {
        location.replace('#/');
      }
      return;
    }

    closeGallery();
    showHome();
  }
  addEventListener('hashchange', route);

  // ================= Gallery sheet =================
  const gSheet = $('gal-sheet'), gImg = $('gal-img'), gVid = $('gal-vid'), gStage = $('gal-stage'), gRail = $('gal-rail'), gGrid = $('gal-grid');
  const gInfo = $('gal-info'), gAmbient = $('gal-ambient'), gProg = $('gal-prog');
  const gPlayBtn = $('gal-play'), gModeBtn = $('gal-mode'), gInfoBtn = $('gal-info-btn'), gCloseBtn = $('gal-close');
  const gPrev = $('gal-prev'), gNext = $('gal-next'), gNextSeries = $('gi-next'), gShareSet = $('gi-share-set');
  let gCol = null, gIndex = 0, gMode = 'single', gPlaying = false, gLastFocus = null, seriesScroll = null;
  function initialDetails() {
    if (drawerMQ.matches) return false;
    try { return localStorage.getItem('gal-info') === '1'; } catch { return false; }
  }
  let gInfoOn = initialDetails();
  drawerMQ.addEventListener('change', () => {
    gInfoOn = initialDetails();
    if (!gal.hidden) applyInfo();
  });
  gProg.style.setProperty('--dur', `${SLIDE_MS}ms`);
  gPlayBtn.innerHTML = ICON_PLAY;

  const thumbOf = it => it.type === 'video' ? (it.poster || '') : it.src.replace('images/series/', 'assets/thumbs/');
  const curIsVideo = () => !!gCol && gCol.items[gIndex] && gCol.items[gIndex].type === 'video';
  const isZoomed = () => gStage.classList.contains('is-zoomed');
  const VB = `<span class="vb" aria-hidden="true">${MINI_PLAY}</span>`;

  function buildGallery() {
    const c = gCol;
    gal.classList.toggle('is-series', !!c.series);
    gal.classList.toggle('film-frames', !!c.format);
    gal.classList.toggle('triptych', c.format === '9 / 16' && c.items.length >= 3);
    gal.style.setProperty('--format', c.format || '4 / 3');
    if (c.ratios) {
      const sum = c.ratios.reduce((a,b) => a+b,0);
      gSheet.style.setProperty('--widest-fit',Math.min(...c.ratios));
      gRail.style.setProperty('--rail-fit','calc((96vw - ' + (64 + 12*c.ratios.length) + 'px) / ' + sum + ')');
    }
    gInfo.hidden = gInfoBtn.hidden = !!c.series;
    $('series-share').hidden = !c.series || location.protocol === 'file:';
    $('series-foot').hidden = !c.series;
    if (c.series) {
      $('series-note').textContent = c.summary;
      $('series-name').textContent = c.next.title;
      $('series-next').querySelector('.mono').textContent = 'Next · ' + seriesKind(c.next);
      gSheet.classList.toggle('tall-frames', c.tall);
    }
    $('gal-title').textContent = c.title;
    $('gal-kicker').textContent = c.kicker;
    $('gi-meta').textContent = c.meta;
    $('gi-title').textContent = c.title;
    $('gi-sum').textContent = c.summary;
    $('gi-body').textContent = c.body || '';
    $('gi-body').hidden = !c.body;
    const cr = $('gi-credits');
    $('gi-extra').open = false;
    $('gi-extra').hidden = !c.body && !c.credits?.length;
    gInfo.scrollTop = 0;
    cr.hidden = !c.credits;
    cr.innerHTML = c.credits ? c.credits.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('') : '';
    $('gi-frame-label').textContent = c.frameLabel;
    gShareSet.hidden = !c.setShare;
    gShareSet.textContent = c.setShareLabel || 'Share series';

    gRail.innerHTML = c.items.map((it, i) => {
      const th = thumbOf(it);
      return `<button class="gal-thumb" style="--frame-ratio:${it.ratio || c.ratios?.[i] || 1}" type="button" data-i="${i}" aria-label="${it.type === 'video' ? 'Clip' : 'Frame'} ${i + 1}${it.caption ? ` — ${it.caption}` : ''}">
        ${th ? `<img src="${th}" alt="" loading="lazy" decoding="async" draggable="false">` : ''}${it.type === 'video' ? VB : ''}
      </button>`;
    }).join('');
    gGrid.innerHTML = c.items.map((it, i) => {
      const th = thumbOf(it);
      return `<button class="gal-cell" type="button" data-i="${i}">
        <span class="im">${th ? `<img class="fade-img" src="${th}" alt="" loading="lazy" decoding="async">` : ''}${it.type === 'video' ? VB : ''}</span>
        <span class="cap mono">${pad(i + 1)}${it.caption ? ` — ${it.caption}` : ''}</span>
      </button>`;
    }).join('');
    attachFade(gGrid);

    if (c.next) {
      gNextSeries.hidden = false;
      gNextSeries.dataset.slug = c.next.slug;
      $('gi-next-title').textContent = c.next.title;
      $('gi-next-img').src = c.next.cover;
    } else {
      gNextSeries.hidden = true;
    }
  }

  function fitSheet() {
    if (gGrid.hidden || !gGrid.clientWidth) return;
    const n = gGrid.childElementCount;
    const wide = gGrid.clientWidth > gGrid.clientHeight * 1.3;
    const landscapeTrio = gCol?.format === '16 / 9' && n === 3;
    gGrid.classList.toggle('feature-grid', landscapeTrio && wide);
    const columns = landscapeTrio ? 1 : wide && gCol?.format === '9 / 16' ? n :
      wide ? Math.ceil(Math.sqrt(n * 1.6)) : n > 8 ? 3 : 2;
    gGrid.style.setProperty('--cols',Math.min(n,columns));
  }
  new ResizeObserver(fitSheet).observe(gGrid);
  function applyInfo() {
    const shown = gInfoOn && !gal.classList.contains('focus-view');
    gSheet.classList.toggle('info-off', !shown);
    gInfo.inert = !shown;
    gInfoBtn.setAttribute('aria-pressed', String(shown));
  }
  const hideDrawer = () => { gInfoOn = false; applyInfo(); };

  function restartProgress() {
    gProg.classList.remove('run');
    gProg.style.transform = '';
    void gProg.offsetWidth;
    if (!(gPlaying && gMode === 'single' && !gal.hidden)) return;
    if (curIsVideo()) { gProg.style.transform = 'scaleX(0)'; gVid.loop = false; }
    else gProg.classList.add('run');
  }
  gProg.addEventListener('animationend', () => { if (gPlaying && !curIsVideo()) gStep(1); });
  gVid.addEventListener('timeupdate', () => {
    if (gPlaying && curIsVideo() && gVid.duration) gProg.style.transform = `scaleX(${gVid.currentTime / gVid.duration})`;
  });
  gVid.addEventListener('ended', () => { if (gPlaying) gStep(1); });

  function setPlaying(on) {
    gPlaying = !!on && !!gCol && gCol.items.length > 1;
    gSheet.classList.toggle('is-playing', gPlaying);
    gPlayBtn.setAttribute('aria-pressed', String(gPlaying));
    gPlayBtn.setAttribute('aria-label', gPlaying ? 'Pause slideshow' : 'Play slideshow');
    gPlayBtn.innerHTML = gPlaying ? ICON_PAUSE : ICON_PLAY;
    gVid.loop = !gPlaying;
    if (gPlaying && gMode !== 'single') { gMode = 'single'; renderGallery(); }
    else restartProgress();
  }

  function zoomOrigin(pt) {
    const r = gStage.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((pt.clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((pt.clientY - r.top) / r.height) * 100));
    gImg.style.transformOrigin = `${x}% ${y}%`;
  }
  function setZoom(on, pt, allowTouch = false) {
    if ((!canHover && !allowTouch) || curIsVideo()) on = false;
    gStage.classList.toggle('is-zoomed', on);
    if (on) { if (gPlaying) setPlaying(false); if (pt) zoomOrigin(pt); }
    else gImg.style.transformOrigin = '';
  }

  function stopGalleryVideo() {
    gVid.pause();
    if (gVid.dataset.src) { gVid.removeAttribute('src'); gVid.removeAttribute('poster'); gVid.dataset.src = ''; gVid.load(); }
  }

  function showMedia(it) {
    if (it.type === 'video') {
      gImg.hidden = true;
      gImg.classList.remove('is-loaded');
      gImg.removeAttribute('src');
      gImg.dataset.src = '';
      gVid.hidden = false;
      if (gVid.dataset.src !== it.src) {
        clipControls.loadStrip(it.slug);
        gVid.dataset.src = it.src;
        if (it.poster) gVid.poster = it.poster; else gVid.removeAttribute('poster');
        gVid.src = it.src;
      }
      gVid.loop = !gPlaying;
      gVid.play().catch(() => { gVid.muted = true; gVid.play().catch(() => {}); });
      restartProgress();
    } else {
      stopGalleryVideo();
      gVid.hidden = true;
      gImg.hidden = false;
      const src = it.src;
      if (gImg.dataset.src !== src) {
        gImg.classList.remove('is-loaded');
        gImg.dataset.src = src;
        gImg.alt = it.caption || `${gCol.title}, ${gIndex + 1}`;
        gImg.onload = () => { if (gImg.dataset.src === src) { gImg.classList.add('is-loaded'); restartProgress(); } };
        gImg.onerror = () => { if (gImg.dataset.src === src) { gImg.classList.add('is-loaded'); restartProgress(); } };
        gImg.src = src;
        if (gImg.complete && gImg.naturalWidth) gImg.onload();
      } else {
        restartProgress();
      }
    }
  }

  function renderGallery() {
    const c = gCol;
    const n = c.items.length;
    const it = c.items[gIndex];
    const single = gMode === 'single';
    if (c.format || c.series || c.key.startsWith('studies:')) {
      $('gal-kicker').textContent = single ? it.caption : 'Contact sheet';
      if (gal.classList.contains('triptych')) {
        for (const [id,d] of [['side-prev',-1],['side-next',1]]) {
          const neighbor = c.items[(gIndex+d+n)%n];
          $(id).style.setProperty('--still','url("' + thumbOf(neighbor) + '")');
          $(id).title = neighbor.caption;
        }
      }
    }
    if (!single) setFocusView(false);
    $('gal-focus').hidden = !single;
    gModeBtn.title = single ? 'Contact sheet (G)' : 'Single image (G)';
    gModeBtn.setAttribute('aria-label', single ? 'Contact sheet' : 'Single image');

    gStage.hidden = !single;
    gRail.hidden = !single || n < 2;
    gGrid.hidden = single;
    if (!single) fitSheet();
    gModeBtn.hidden = n < 2;
    gModeBtn.setAttribute('aria-pressed', String(!single));
    applyInfo();

    const position = archivePosition();
    $('frame-caption').textContent = it.caption;
    $('gal-count').textContent = position < 0 ? `${pad(gIndex + 1)} / ${pad(n)}`
      : `${pad(position + 1)} / ${pad(visibleFrames.length)}`;
    if (c.series) {
      $('series-note').textContent = single && position >= 0 && (!drawerMQ.matches || !c.tall) ? c.kicker : single && position >= 0 ? it.caption : c.summary;
    }
    gPrev.hidden = gNext.hidden = gPlayBtn.hidden = n < 2;
    gal.classList.toggle('has-clip',it.type === 'video');
    gSheet.style.setProperty('--clip-ratio', '(' + (it.ratio || '4 / 3') + ')');
    if (it.type === 'video') gPlayBtn.hidden = true;
    document.title = `${it.caption || c.title} — ${c.title === (it.caption || '') ? 'Rakshith' : c.title}`;

    $('gi-num').textContent = pad(gIndex + 1);
    $('gi-cap').textContent = it.caption || `${it.type === 'video' ? 'Clip' : 'Frame'} ${gIndex + 1} of ${n}`;
    $('gi-sub').textContent = it.sub || '';
    $('gi-sub').hidden = !it.sub;
    $('gi-note').textContent = it.note || '';
    $('gi-note').hidden = !it.note;
    swapAnim($('gi-frame-row'));

    gRail.querySelectorAll('.gal-thumb').forEach((b, i) => {
      const on = i === gIndex;
      b.setAttribute('aria-current', on ? 'true' : 'false');
      if (on && single && gRail.scrollWidth > gRail.clientWidth) {
        const br = b.getBoundingClientRect();
        const rr = gRail.getBoundingClientRect();
        const targetLeft = gRail.scrollLeft + (br.left - rr.left) - (rr.width - br.width) / 2;
        gRail.scrollTo({ left: Math.max(0, targetLeft), behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
    gGrid.querySelectorAll('.gal-cell').forEach((b, i) => b.classList.toggle('is-current', i === gIndex));

    setZoom(false);
    const th = thumbOf(it);
    gAmbient.style.backgroundImage = th ? `url("${th}")` : 'none';

    if (single) showMedia(it);
    else {
      gVid.pause();
      const cur = gGrid.querySelector('.is-current');
      if (cur) cur.scrollIntoView({ block: 'nearest' });
    }

    [1, -1].forEach((d) => {
      const nb = c.items[(gIndex + d + n) % n];
      if (nb && nb.type === 'image' && !preloadedSrcs.has(nb.src)) {
        preloadedSrcs.add(nb.src);
        const pre = new Image();
        pre.decoding = 'async';
        pre.src = nb.src;
      }
    });
  }

  const preloadedSrcs = new Set();
  const maybeGestureHint = () => {
    if (canHover) return;
    try { if (localStorage.getItem('gal-hint')) return; localStorage.setItem('gal-hint', '1'); } catch { return; }
    setTimeout(() => showToast('Swipe to browse · Double-tap to zoom · Swipe down to close', 4200), 700);
  }

  function openGallery(col, i, mode) {
    const n = col.items.length;
    if (!n) return;
    if (!(i >= 0 && i < n)) i = 0;
    const was = gal.hidden;
    if (was) {
      gLastFocus = document.activeElement;
      seriesScroll = col.series && galleryFromClick
        ? { y:scrollY, width:innerWidth, height:innerHeight, cover:gLastFocus?.closest('.archive-frame') || covers.querySelector('[data-series="' + col.key.slice(2) + '"]') }
        : null;
      gMode = 'single';
      gImg.dataset.src = '';
    }
    if (mode) gMode = mode;
    if (was || !gCol || gCol.key !== col.key) { gCol = col; buildGallery(); }
    gIndex = i;
    gal.hidden = false;
    renderGallery();
    if (was) { syncOverlays(); gSheet.focus({ preventScroll: true }); maybeGestureHint(); }
  }

  function closeGallery() {
    if (gal.hidden) return;
    clipControls.collapse();
    setFocusView(false);
    setPlaying(false);
    setZoom(false);
    if (document.fullscreenElement === gal) document.exitFullscreen().catch(() => {});
    gal.hidden = true;
    gImg.removeAttribute('src');
    gImg.dataset.src = '';
    stopGalleryVideo();
    gCol = null;
    galleryFromClick = false;
    document.title = pageTitle();
    syncOverlays();
    restoreFocus(gLastFocus);
    const origin = seriesScroll;
    seriesScroll = null;
    if (origin) requestAnimationFrame(() => {
      if (!gal.hidden || homeView.hidden) return;
      if (origin.cover && (origin.width !== innerWidth || origin.height !== innerHeight)) {
        origin.cover.scrollIntoView({ block:'center', behavior:'instant' });
      } else instantScroll(origin.y);
    });
  }

  const galleryClose = () => {
    if (!gCol) return;
    if (galleryFromClick) { galleryFromClick = false; history.back(); return; }
    if (gCol.series) {
      history.replaceState(null, '', '#studies');
      route();
      $('studies').scrollIntoView({behavior:'instant'});
      return;
    }
    if (gCol.parent) location.replace(`#/${gCol.parent}`);
    else { history.replaceState(null, '', location.pathname + location.search); route(); }
  };
  const goFrame = (i) => {
    if (i === gIndex) { renderGallery(); return; }
    location.replace(`#/${gCol.pathFor(i)}`);
  };
  function archivePosition() {
    if (!gCol?.series || studiesFilter !== 'images' || gMode !== 'single') return -1;
    const hash = '#/' + gCol.pathFor(gIndex);
    return visibleFrames.findIndex(a => a.hash === hash);
  }
  function gStep(d) {
    if (!gCol) return;
    const position = archivePosition();
    if (position >= 0) {
      const length = visibleFrames.length;
      location.replace(visibleFrames[(position + d + length) % length].hash);
      return;
    }
    const n = gCol.items.length;
    if (n < 2) return;
    goFrame((gIndex + d + n) % n);
  }

  function setFocusView(on) {
    gal.classList.toggle('focus-view',on);
    $('gal-focus').setAttribute('aria-pressed',String(on));
    $('gal-focus').title = on ? 'Show thumbnails and details (F)' : 'Focus view (F)';
    applyInfo();
  }
  $('gal-focus').addEventListener('click', () => setFocusView(!gal.classList.contains('focus-view')));
  const expand = $('gal-expand');
  expand.hidden = !document.fullscreenEnabled || !gal.requestFullscreen;
  expand.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement === gal) await document.exitFullscreen();
      else await gal.requestFullscreen();
    } catch { showToast('Fullscreen unavailable in this browser'); }
  });
  document.addEventListener('fullscreenchange', () => {
    const active = document.fullscreenElement === gal;
    expand.setAttribute('aria-pressed', String(active));
    expand.title = active ? 'Exit fullscreen' : 'Fullscreen';
    expand.setAttribute('aria-label', expand.title);
  });
  gCloseBtn.addEventListener('click', galleryClose);
  gPrev.addEventListener('click', () => gStep(-1));
  $('side-prev').addEventListener('click', () => gStep(-1));
  $('side-next').addEventListener('click', () => gStep(1));
  gNext.addEventListener('click', () => gStep(1));
  gPlayBtn.addEventListener('click', () => setPlaying(!gPlaying));
  gModeBtn.addEventListener('click', () => {
    gMode = gMode === 'single' ? 'grid' : 'single';
    if (gMode === 'grid' && gPlaying) setPlaying(false);
    renderGallery();
  });
  gInfoBtn.addEventListener('click', () => {
    gInfoOn = gal.classList.contains('focus-view') || !gInfoOn;
    setFocusView(false);
    applyInfo();
    if (!drawerMQ.matches) { try { localStorage.setItem('gal-info', gInfoOn ? '1' : '0'); } catch {} }
  });
  $('gi-handle').addEventListener('click', hideDrawer);
  gRail.addEventListener('click', (e) => { const b = e.target.closest('.gal-thumb'); if (b) goFrame(Number(b.dataset.i)); });
  gGrid.addEventListener('click', (e) => {
    const b = e.target.closest('.gal-cell');
    if (!b) return;
    gMode = 'single';
    goFrame(Number(b.dataset.i));
  });
  $('series-next').addEventListener('click', () => {
    if (!gCol?.next) return;
    setPlaying(false);
    gMode = 'single';
    location.replace('#/p/' + gCol.next.slug);
  });
  $('series-share').addEventListener('click', () => share(gCol.setShare, gCol.title));
  $('gi-share-item').addEventListener('click', () => {
    const it = gCol.items[gIndex];
    share(gCol.pathFor(gIndex), it.caption || gCol.title);
  });
  gShareSet.addEventListener('click', () => { if (gCol.setShare) share(gCol.setShare, gCol.title); });
  gal.addEventListener('click', (e) => { if (e.target === gal) galleryClose(); });

  // Desktop: click to zoom, mouse pans
  gImg.addEventListener('click', (e) => { if (canHover) setZoom(!isZoomed(), e); });
  gStage.addEventListener('mousemove', (e) => { if (isZoomed()) zoomOrigin(e); });
  gStage.addEventListener('click', (e) => {
    if (drawerMQ.matches && gInfoOn && !e.target.closest('button') && e.target !== gVid) hideDrawer();
  });

  // Touch: swipe to browse, swipe down to close, double-tap to zoom, drag to pan while zoomed
  let gx = 0, gy = 0, gSwipeOk = true, lastTap = 0, lastTapX = 0, lastTapY = 0;
  gStage.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    gx = t.clientX; gy = t.clientY;
    const r = gVid.getBoundingClientRect();
    gSwipeOk = !e.target.closest('.transport') && !(e.target === gVid && t.clientY > r.bottom - 64);
  }, { passive: true });
  gStage.addEventListener('touchmove', (e) => { if (isZoomed()) zoomOrigin(e.touches[0]); }, { passive: true });
  gStage.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - gx, dy = t.clientY - gy;
    const isTap = Math.abs(dx) < 10 && Math.abs(dy) < 10;
    const now = Date.now();

    if (isTap) {
      const dbl = now - lastTap < 300 && Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY) < 40;
      if (dbl && !curIsVideo()) {
        setZoom(!isZoomed(), t, true);
        lastTap = 0;
      } else {
        lastTap = now; lastTapX = t.clientX; lastTapY = t.clientY;
      }
      return;
    }
    if (isZoomed() || !gSwipeOk) return;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) gStep(dx < 0 ? 1 : -1);
    else if (dy > 90 && dy > Math.abs(dx) * 1.5) galleryClose();
  }, { passive: true });

  // Mobile drawer: swipe down to dismiss
  let dy0 = 0;
  gInfo.addEventListener('touchstart', (e) => { dy0 = e.touches[0].clientY; }, { passive: true });
  gInfo.addEventListener('touchend', (e) => {
    if (!drawerMQ.matches || gInfo.scrollTop > 0) return;
    if (e.changedTouches[0].clientY - dy0 > 70) hideDrawer();
  }, { passive: true });

  // ================= Reel player =================
  const plVideo = $('pl-video'), plClose = $('pl-close');
  function installPlayer(video) {
    const box = video.parentElement;
    const dialog = box.closest('[role="dialog"]');
    const bar = document.createElement('div');
    bar.className = 'transport';
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label','Playback controls');
    const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
    const sound = 'M11 4 5 9H2v6h3l6 5z';
    bar.innerHTML = `
      <div class="time-track">
        <canvas class="frames" aria-hidden="true"></canvas><div class="shade"></div>
        <input class="seek" type="range" min="0" max="1" step="any" value="0" aria-label="Seek video">
        <output aria-hidden="true"><canvas></canvas><span></span></output>
      </div>
      <button type="button" class="toggle"></button>
      <button type="button" class="restart" aria-label="Restart video" title="Restart video">${icon('M3 4v6h6M3 10a9 9 0 1 1 2 8')}</button>
      <button type="button" class="step back-frame" aria-label="Previous frame" title="Previous frame (,)">${icon('M5 5v14M19 5 9 12l10 7z')}</button>
      <button type="button" class="step forward-frame" aria-label="Next frame" title="Next frame (.)">${icon('M19 5v14M5 5l10 7-10 7z')}</button>
      <time>0:00 <span>/ 0:00</span></time>
      <span class="silent">Silent</span>
      <button type="button" class="mute"></button>
      <input type="range" class="volume" min="0" max="1" step=".01" value="1" aria-label="Volume">
      <button type="button" class="speed" title="Change playback speed">1×</button>
      <button type="button" class="full"></button>`;
    const el = name => bar.querySelector('.'+name);
    const seek = el('seek'), volume = el('volume'), time = bar.querySelector('time');
    const track = el('time-track'), previewTime = track.querySelector('output');
    const strip = el('frames'), sample = previewTime.querySelector('canvas');
    // Local WebP sheets contain six samples per second, sixteen tiles per row.
    const sampleCounts = {'just-the-two-of-us':304,'outfit-change':60,'merry-christmas':24,christmas:24,drive:24,wardrobe:36,showreel:108};
    let sheet, count = 0;
    function drawSample(ctx, fraction, x, width, height) {
      const index = Math.min(count-1,Math.floor(fraction*count));
      const w = sheet.naturalWidth/16, h = sheet.naturalHeight/Math.ceil(count/16);
      const scale = Math.min(w/width,h/height);
      const sw = width*scale, sh = height*scale;
      ctx.drawImage(sheet,index%16*w+(w-sw)/2,Math.floor(index/16)*h+(h-sh)/2,sw,sh,x,0,width,height);
    }
    function paintStrip() {
      if (!sheet?.naturalWidth || !strip.clientWidth) return;
      const dpr = Math.min(2,window.devicePixelRatio || 1);
      strip.width = Math.round(strip.clientWidth*dpr);
      strip.height = Math.round(strip.clientHeight*dpr);
      const ctx = strip.getContext('2d');
      const cells = Math.min(count,Math.max(4,Math.round(strip.width/strip.height/Math.max(.78,sample.width/sample.height))));
      for (let i=0;i<cells;i++) {
        const left = Math.round(i*strip.width/cells);
        const right = Math.round((i+1)*strip.width/cells);
        drawSample(ctx,(i+.5)/cells,left,right-left-1,strip.height);
      }
    }
    new ResizeObserver(paintStrip).observe(strip);
    function loadStrip(slug) {
      box.classList.toggle('no-strip',!sampleCounts[slug]);
      track.classList.remove('preview');
      strip.width = 1;
      sample.hidden = true;
      count = sampleCounts[slug];
      const source = sheet = new Image();
      source.decoding = 'async';
      if (!count) return;
      source.onerror = () => { if (sheet === source) box.classList.add('no-strip'); };
      source.onload = () => {
        if (sheet !== source) return;
        sample.width = source.naturalWidth/16;
        sample.height = source.naturalHeight/Math.ceil(count/16);
        paintStrip();
      };
      source.src = 'assets/scrub/'+slug+'.webp';
    }
    const label = (button,text) => { button.title = text; button.setAttribute('aria-label', text); };
    const clock = seconds => Math.floor(seconds/60) + ':' + pad(Math.floor(seconds%60));
    const fill = (range,ratio) => range.style.setProperty('--played',100*ratio+'%');
    const play = () => video.play().catch(err => {
      if (err.name !== 'AbortError') showToast('Playback unavailable');
    });
    function toggle() {
      if (video.paused || video.ended) play(); else video.pause();
    }
    function updatePlay() {
      label(el('toggle'),video.ended ? 'Replay video' : video.paused ? 'Play video' : 'Pause video');
      el('toggle').innerHTML = video.paused ? ICON_PLAY : ICON_PAUSE;
    }
    function updateSound() {
      const off = video.muted || !video.volume;
      el('mute').innerHTML = icon(sound + (off ? ' M16 9l6 6m0-6-6 6' : ' M15 8q4 4 0 8m3-11q7 7 0 14'));
      label(el('mute'),off ? 'Unmute' : 'Mute');
      volume.value = off ? 0 : video.volume;
      fill(volume,Number(volume.value));
    }
    function toggleSound() {
      if (!video.volume) { video.volume = 1; video.muted = false; }
      else video.muted = !video.muted;
    }
    function updateTime() {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const current = video.currentTime || 0;
      seek.disabled = !duration;
      seek.max = duration || 1;
      seek.value = current;
      const divisions = Math.max(1,Math.round(duration));
      track.style.setProperty('--division',100/divisions+'%');
      track.style.setProperty('--cut',divisions > 30 ? '2px' : '3px');
      drawProgress();
      const now = clock(current), end = clock(Math.round(duration));
      if (time.textContent !== now+' / '+end) {
        time.innerHTML = now+' <span>/ '+end+'</span>';
        seek.setAttribute('aria-valuetext',now+' of '+end);
      }
    }
    function drawProgress() {
      const ratio = video.duration ? video.currentTime/video.duration : 0;
      track.style.setProperty('--progress',Math.min(100,100*ratio)+'%');
    }
    let animation;
    function animateProgress() {
      cancelAnimationFrame(animation);
      drawProgress();
      if (!video.paused && !video.ended && !document.hidden) animation = requestAnimationFrame(animateProgress);
    }
    video.addEventListener('playing',animateProgress);
    document.addEventListener('visibilitychange',animateProgress);
    function showTime(e) {
      if (!video.duration) return;
      const rect = seek.getBoundingClientRect();
      const amount = Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width));
      track.style.setProperty('--hover',amount*100+'%');
      const frame = Math.min(Math.round(video.duration*24)-1,Math.floor(amount*video.duration*24));
      previewTime.querySelector('span').textContent = clock(frame/24)+':'+pad(frame%24);
      if (sheet?.naturalWidth) {
        sample.hidden = false;
        drawSample(sample.getContext('2d'),amount,0,sample.width,sample.height);
      }
      track.classList.add('preview');
    }
    seek.addEventListener('pointermove',showTime);
    seek.addEventListener('pointerdown',showTime);
    for (const name of ['pointerleave','pointercancel','pointerup','blur']) seek.addEventListener(name,()=>track.classList.remove('preview'));
    function skip(amount) {
      if (video.duration) video.currentTime = Math.max(0,Math.min(video.duration,video.currentTime+amount));
    }
    function step(direction) {
      if (!video.duration) return;
      video.pause();
      const frame = Math.max(0,Math.min(Math.round(video.duration*24)-1,Math.floor(video.currentTime*24)+direction));
      video.currentTime = (frame+.1)/24;
    }
    el('back-frame').onclick = () => step(-1);
    el('forward-frame').onclick = () => step(1);
    const full = el('full');
    const maximized = () => document.fullscreenElement === box || dialog.classList.contains('video-max');
    let idleTimer;
    function wake() {
      clearTimeout(idleTimer);
      box.classList.remove('idle');
      if (maximized() && !video.paused) idleTimer = setTimeout(() => {
        if (!video.paused && !bar.matches(':hover') && !bar.querySelector(':focus-visible')) box.classList.add('idle');
      },2200);
    }
    for (const event of ['pointermove','pointerdown','focusin','keydown','pointerleave']) box.addEventListener(event,wake);
    for (const event of ['play','pause','ended']) video.addEventListener(event,wake);
    function collapse() {
      dialog.classList.remove('video-max');
      if (document.fullscreenElement === box) document.exitFullscreen().catch(() => {});
      updateFull();
    }
    function updateFull() {
      wake();
      const on = maximized();
      label(full,on ? 'Exit video fullscreen' : 'Enter video fullscreen');
      full.innerHTML = icon(on ? 'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6' : 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5');
    }
    full.onclick = async () => {
      if (maximized()) { collapse(); return; }
      try {
        if (document.fullscreenEnabled) await box.requestFullscreen();
        else if (video.webkitEnterFullscreen) { video.webkitEnterFullscreen(); return; }
      } catch {}
      if (document.fullscreenElement !== box && !dialog.hidden) dialog.classList.add('video-max');
      updateFull();
    };
    const rates = [1,1.25,1.5,2,.5,.75];
    function updateRate() {
      el('speed').textContent = video.playbackRate+'×';
      label(el('speed'),'Playback speed '+video.playbackRate+'×');
    }
    el('speed').onclick = () => {
      video.defaultPlaybackRate = rates[(rates.indexOf(video.playbackRate)+1)%rates.length];
      video.playbackRate = video.defaultPlaybackRate;
    };
    el('toggle').onclick = toggle;
    video.addEventListener('click',toggle);
    el('restart').onclick = () => { video.currentTime = 0; play(); };
    el('mute').onclick = toggleSound;
    volume.oninput = () => { video.volume = Number(volume.value); video.muted = false; };
    seek.oninput = () => { video.currentTime = Number(seek.value); updateTime(); };
    seek.onkeydown = e => {
      if (['ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault(); skip(e.key === 'ArrowRight' ? 1 : -1);
      }
    };
    for (const name of ['play','pause','ended','emptied']) video.addEventListener(name,updatePlay);
    for (const name of ['durationchange','timeupdate','seeked','emptied']) video.addEventListener(name,updateTime);
    video.addEventListener('volumechange',updateSound);
    video.addEventListener('ratechange',updateRate);
    document.addEventListener('fullscreenchange',updateFull);
    box.append(bar);
    video.controls = false;
    video.tabIndex = 0;
    video.setAttribute('aria-label','Video playback');
    updatePlay(); updateTime(); updateSound(); updateRate(); updateFull();
    return {toggle,skip,step,loadStrip,full,toggleSound,collapse,maximized,setAudio(enabled) {
      el('mute').hidden = volume.hidden = !enabled;
      el('silent').hidden = enabled;
    }};
  }
  const clipControls = installPlayer(gVid), filmControls = installPlayer(plVideo);
  clipControls.setAudio(false);
  let plLastFocus = null, playingProject = null;
  function openPlayer(project = null) {
    if (!player.hidden && playingProject === project) return;
    if (player.hidden) plLastFocus = project ? $('p-play') : document.activeElement;
    playingProject = project;
    filmControls.setAudio(!!project);
    filmControls.loadStrip(project?.slug || 'showreel');
    const media = project ? project.film : REEL;
    $('pl-title').textContent = project?.title || 'Showreel';
    $('pl-meta').textContent = (project?.category || 'Silent cut') + ' · ' + media.runtime;
    plClose.setAttribute('aria-label', project ? 'Close film' : 'Close reel');
    player.style.setProperty('--ratio',media.ratio || '16 / 9');
    plVideo.poster = project?.cover || 'images/stills/morning.webp';
    player.hidden = false;
    plVideo.src = media.src;
    plVideo.muted = !project;
    plVideo.play().catch(() => {});
    document.title = $('pl-title').textContent + ' — Rakshith';
    syncOverlays();
    plVideo.focus({preventScroll:true});
  }
  function closePlayer() {
    if (player.hidden) return;
    filmControls.collapse();
    plVideo.pause();
    plVideo.removeAttribute('src');
    plVideo.load();
    player.hidden = true;
    playerFromClick = false;
    playingProject = null;
    document.title = pageTitle();
    syncOverlays();
    restoreFocus(plLastFocus);
  }
  plClose.addEventListener('click', () => {
    if (playerFromClick) { playerFromClick = false; history.back(); }
    else { history.replaceState(null, '', playingProject ? '#/p/' + playingProject.slug : location.pathname + location.search); route(); }
  });
  player.addEventListener('click', e => { if (e.target === player) plClose.click(); });
  $('pl-share').addEventListener('click', () => share(playingProject ? 'p/' + playingProject.slug + '/play' : 'reel', $('pl-title').textContent));

  // ================= Keyboard =================
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || (isTyping(e.target) && !e.target.closest('.transport'))) return;
    const k = e.key;

    // Film pages: ← → step through films, Esc returns to Work
    if (!overlayOpen()) {
      if (projectView.hidden) return;
      if (e.target.tagName === 'VIDEO') return;
      if (k === 'ArrowLeft') { const a = $('p-prev'); if (a) location.hash = a.getAttribute('href'); }
      else if (k === 'ArrowRight') { const a = $('p-next'); if (a) location.hash = a.getAttribute('href'); }
      else if (k === 'Escape') goBackToWork();
      return;
    }

    const top = !player.hidden ? player : gal;
    const inVideo = e.target === gVid;
    const transport = top === player ? filmControls : curIsVideo() && gMode === 'single' ? clipControls : null;
    if (transport) {
      const key = k.toLowerCase();
      if (key === 'escape' && transport.maximized()) { transport.collapse(); return; }
      if (key === ',' || key === '.') { e.preventDefault(); transport.step(key === ',' ? -1 : 1); return; }
      if (e.target.tagName === 'INPUT' && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k)) return;
      if (key === 'k' || (key === ' ' && !e.target.closest('button,a'))) {
        e.preventDefault(); transport.toggle(); return;
      }
      if (key === 'm' && top === player && playingProject) { transport.toggleSound(); return; }
      if (key === 'f') { transport.full.click(); return; }
      if (key === 'j' || key === 'l' || (['ArrowLeft','ArrowRight'].includes(k) && (top === player || e.target.closest('.cinema')))) {
        e.preventDefault(); transport.skip((key === 'j' || key === 'arrowleft' ? -1 : 1) * (top === gal ? 1 : 5)); return;
      }
    }

    if (top === gal) {
      if (k.toLowerCase() === 'f' && !$('gal-focus').hidden) { $('gal-focus').click(); return; }
      if (k === 'Escape') {
        if (isZoomed()) setZoom(false);
        else if (drawerMQ.matches && gInfoOn && !gInfo.hidden) { hideDrawer(); gInfoBtn.focus(); }
        else galleryClose();
        return;
      }
      if (!inVideo && k === 'ArrowLeft') { e.preventDefault(); gStep(-1); return; }
      if (!inVideo && k === 'ArrowRight') { e.preventDefault(); gStep(1); return; }
      if (k === 'g' || k === 'G') { gModeBtn.click(); return; }
      if (k === 'i' || k === 'I') { if (!gInfoBtn.hidden) gInfoBtn.click(); return; }
      if (k === ' ' && !inVideo && e.target.tagName !== 'BUTTON') { e.preventDefault(); setPlaying(!gPlaying); return; }
    } else if (k === ' ' && e.target !== plVideo && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      if (plVideo.paused) plVideo.play().catch(() => {}); else plVideo.pause();
    } else if (k === 'Escape') {
      plClose.click();
      return;
    }

    if (k === 'Tab') {
      const f = [...top.querySelectorAll('button, a[href], video[tabindex], input')]
        .filter((el) => !el.hidden && !el.disabled && el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === gSheet)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ================= Copy email =================
  const copyBtn = $('copy-email');
  const copyIcon = copyBtn.innerHTML;
  copyBtn.addEventListener('click', () => {
    if (!navigator.clipboard) { showToast(EMAIL); return; }
    navigator.clipboard.writeText(EMAIL).then(() => {
      showToast('Email copied');
      copyBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
      setTimeout(() => { copyBtn.innerHTML = copyIcon; }, 2000);
    }).catch(() => showToast(EMAIL));
  });

  // ================= Start =================
  onScroll();
  route();
})();
