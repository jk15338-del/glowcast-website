// glowcast.in/bible — search, English switch, verse sheet, verse pictures, verse of the day.
{
  const BOOKS = [["genesis", "ఆదికాండం", 50, ["Genesis", "aadi", "aadikandamu", "adi", "adikandamu", "ge", "gen", "genesis", "gn", "ఆది", "ఆదికాండం", "ఆదికాండము"]], ["exodus", "నిర్గమకాండం", 40, ["Exodus", "ex", "exod", "exodus", "nirgama", "nirgamakandamu", "నిర్గమ", "నిర్గమకాండం", "నిర్గమకాండము"]], ["leviticus", "లేవీయకాండం", 27, ["Leviticus", "le", "lev", "levi", "leviticus", "leviyakandamu", "లేవీ", "లేవీకాండం", "లేవీయకాండం", "లేవీయకాండము"]], ["numbers", "సంఖ్యాకాండం", 36, ["Numbers", "nu", "num", "numbers", "sankhya", "sankhyakandamu", "సంఖ్యా", "సంఖ్యాకాండం", "సంఖ్యాకాండము"]], ["deuteronomy", "ద్వితీయోపదేశకాండం", 34, ["Deuteronomy", "deut", "deuteronomy", "dt", "dvitiyopadesakandamu", "dwitiyo", "dwitiyopadesakandamu", "ద్వితీ", "ద్వితీయోపదేశ", "ద్వితీయోపదేశ కాండము", "ద్వితీయోపదేశకాండం", "ద్వితీయోపదేశకాండము"]], ["joshua", "యెహోషువ", 24, ["Joshua", "jos", "josh", "joshua", "yehoshua", "yehoshuva", "యెహోషువ", "యెహోషువా"]], ["judges", "న్యాయాధిపతులు", 21, ["Judges", "jdg", "judg", "judges", "nyayadhipathulu", "nyayadhipatulu", "న్యాయా", "న్యాయాధిపతులు"]], ["ruth", "రూతు", 4, ["Ruth", "ru", "ruth", "ruthu", "రూతు"]], ["1-samuel", "1 సమూయేలు", 31, ["1 Samuel", "1 సమూయేలు", "1sa", "1sam", "1samuel", "1samuyelu", "1సమూ", "1సమూయేలు"]], ["2-samuel", "2 సమూయేలు", 24, ["2 Samuel", "2 సమూయేలు", "2sa", "2sam", "2samuel", "2samuyelu", "2సమూ", "2సమూయేలు"]], ["1-kings", "1 రాజులు", 22, ["1 Kings", "1 రాజులు", "1kgs", "1ki", "1kings", "1rajulu", "1రాజులు"]], ["2-kings", "2 రాజులు", 25, ["2 Kings", "2 రాజులు", "2kgs", "2ki", "2kings", "2rajulu", "2రాజులు"]], ["1-chronicles", "1 దినవృత్తాంతాలు", 29, ["1 Chronicles", "1 దినవృత్తాంతాలు", "1ch", "1chr", "1chronicles", "1dina", "1dinavruthanthamulu", "1దిన", "1దినవృత్తాంతములు"]], ["2-chronicles", "2 దినవృత్తాంతాలు", 36, ["2 Chronicles", "2 దినవృత్తాంతాలు", "2ch", "2chr", "2chronicles", "2dina", "2dinavruthanthamulu", "2దిన", "2దినవృత్తాంతములు"]], ["ezra", "ఎజ్రా", 10, ["Ezra", "ezr", "ezra", "ఎజ్రా"]], ["nehemiah", "నెహెమ్యా", 13, ["Nehemiah", "neh", "nehemiah", "nehemya", "నెహెమ్యా"]], ["esther", "ఎస్తేరు", 10, ["Esther", "est", "esteru", "esth", "esther", "ఎస్తేరు"]], ["job", "యోబు", 42, ["Job", "job", "yobu", "యోబు"]], ["psalms", "కీర్తనలు", 150, ["Psalms", "keerthana", "keerthanalu", "kirtanalu", "ps", "psa", "psalm", "psalms", "psm", "కీర్తన", "కీర్తనలు"]], ["proverbs", "సామెతలు", 31, ["Proverbs", "pr", "prov", "proverbs", "sametalu", "samethalu", "సామెత", "సామెతలు"]], ["ecclesiastes", "ప్రసంగి", 12, ["Ecclesiastes", "ecc", "eccl", "ecclesiastes", "prasangi", "qoh", "ప్రసంగి"]], ["song-of-songs", "పరమగీతం", 8, ["Song of Songs", "paramageethamu", "paramagitamu", "song", "songofsolomon", "songofsongs", "sos", "పరమ", "పరమగీతం", "పరమగీతము"]], ["isaiah", "యెషయా", 66, ["Isaiah", "is", "isa", "isaiah", "yeshaya", "యెషయా"]], ["jeremiah", "యిర్మీయా", 52, ["Jeremiah", "je", "jer", "jeremiah", "yirmiya", "యిర్మీయా"]], ["lamentations", "విలాపవాక్యాలు", 5, ["Lamentations", "lam", "lamentations", "vilapavakyamulu", "విలాప", "విలాపవాక్యములు", "విలాపవాక్యాలు"]], ["ezekiel", "యెహెజ్కేలు", 48, ["Ezekiel", "eze", "ezek", "ezekiel", "yehezkelu", "యెహెజ్కేలు"]], ["daniel", "దానియేలు", 12, ["Daniel", "da", "dan", "daniel", "daniyelu", "దానియేలు"]], ["hosea", "హోషేయ", 14, ["Hosea", "hos", "hosea", "hoshea", "hosheya", "హోషేయ"]], ["joel", "యోవేలు", 3, ["Joel", "jl", "joe", "joel", "yovelu", "యోవేలు"]], ["amos", "ఆమోసు", 9, ["Amos", "aamosu", "am", "amos", "amosu", "ఆమోసు"]], ["obadiah", "ఓబద్యా", 1, ["Obadiah", "ob", "obad", "obadiah", "obadya", "ఓబద్యా"]], ["jonah", "యోనా", 4, ["Jonah", "jnh", "jon", "jonah", "yona", "యోనా"]], ["micah", "మీకా", 7, ["Micah", "mi", "mic", "micah", "mika", "మీకా"]], ["nahum", "నహూము", 3, ["Nahum", "na", "nah", "nahum", "nahumu", "నహూము"]], ["habakkuk", "హబక్కూకు", 3, ["Habakkuk", "hab", "habakkuk", "habakkuku", "హబక్కూకు"]], ["zephaniah", "జెఫన్యా", 3, ["Zephaniah", "zefanya", "zep", "zeph", "zephaniah", "జెఫన్యా"]], ["haggai", "హగ్గయి", 2, ["Haggai", "hag", "haggai", "hg", "హగ్గయి"]], ["zechariah", "జెకర్యా", 14, ["Zechariah", "zec", "zech", "zechariah", "zekarya", "జెకర్యా"]], ["malachi", "మలాకీ", 4, ["Malachi", "mal", "malachi", "malaki", "మలాకీ"]], ["matthew", "మత్తయి", 28, ["Matthew", "mat", "matt", "mattayi", "matthayi", "matthew", "mt", "మత్తయి", "మత్తయి రాసిన సువార్త"]], ["mark", "మార్కు", 16, ["Mark", "mar", "mark", "marku", "mk", "mrk", "మార్కు", "మార్కు రాసిన సువార్త"]], ["luke", "లూకా", 24, ["Luke", "lk", "luk", "luka", "luke", "లూకా", "లూకా రాసిన సువార్త"]], ["john", "యోహాను", 21, ["John", "jhn", "jn", "joh", "john", "yohaanu", "yohanu", "యోహాను", "యోహాను రాసిన సువార్త"]], ["acts", "అపొస్తలుల కార్యాలు", 28, ["Acts", "ac", "acts", "apostalula", "aposthalula", "అపొస్తలుల", "అపొస్తలుల కార్యములు", "అపొస్తలుల కార్యాలు", "అపో"]], ["romans", "రోమీయులకు", 16, ["Romans", "ro", "rom", "romans", "romiyulaku", "రోమా", "రోమీయులకు", "రోమీయులకు రాసిన పత్రిక"]], ["1-corinthians", "1 కొరింతీయులకు", 16, ["1 Corinthians", "1 కొరింతీయులకు", "1co", "1cor", "1corinthians", "1korinthiyulaku", "1కొరింతీ", "1కొరింథీ", "1కొరింథీయులకు", "కొరింతీయులకు రాసిన మొదటి పత్రిక"]], ["2-corinthians", "2 కొరింతీయులకు", 13, ["2 Corinthians", "2 కొరింతీయులకు", "2co", "2cor", "2corinthians", "2korinthiyulaku", "2కొరింతీ", "2కొరింథీ", "2కొరింథీయులకు", "కొరింతీయులకు రాసిన రెండవ పత్రిక"]], ["galatians", "గలతీయులకు", 6, ["Galatians", "ga", "gal", "galatians", "galatiyulaku", "గలతీ", "గలతీయులకు", "గలతీయులకు రాసిన పత్రిక"]], ["ephesians", "ఎఫెసీయులకు", 6, ["Ephesians", "efesiyulaku", "eph", "ephesians", "ephesiyulaku", "ఎఫెసీ", "ఎఫెసీయులకు", "ఎఫెసీయులకు రాసిన పత్రిక"]], ["philippians", "ఫిలిప్పీయులకు", 4, ["Philippians", "filippiyulaku", "phil", "philippians", "philippiyulaku", "php", "ఫిలిప్పీ", "ఫిలిప్పీయులకు", "ఫిలిప్పీయులకు రాసిన పత్రిక"]], ["colossians", "కొలస్సయులకు", 4, ["Colossians", "col", "colossians", "kolossayulaku", "కొలస్స", "కొలస్సయులకు", "కొలస్సయులకు రాసిన పత్రిక", "కొలొస్స", "కొలొస్సయులకు"]], ["1-thessalonians", "1 తెస్సలోనికయులకు", 5, ["1 Thessalonians", "1 తెస్సలోనికయులకు", "1th", "1thess", "1thessalonians", "1thessalonikayulaku", "1తెస్స", "1థెస్స", "1థెస్సలొనీకయులకు", "తెస్సలోనికయులకు రాసిన మొదటి పత్రిక"]], ["2-thessalonians", "2 తెస్సలోనికయులకు", 3, ["2 Thessalonians", "2 తెస్సలోనికయులకు", "2th", "2thess", "2thessalonians", "2thessalonikayulaku", "2తెస్స", "2థెస్స", "2థెస్సలొనీకయులకు", "తెస్సలోనికయులకు రాసిన రెండవ పత్రిక"]], ["1-timothy", "1 తిమోతికి", 6, ["1 Timothy", "1 తిమోతికి", "1ti", "1tim", "1timothiki", "1timothy", "1తిమోతి", "తిమోతికి రాసిన మొదటి పత్రిక"]], ["2-timothy", "2 తిమోతికి", 4, ["2 Timothy", "2 తిమోతికి", "2ti", "2tim", "2timothiki", "2timothy", "2తిమోతి", "తిమోతికి రాసిన రెండవ పత్రిక"]], ["titus", "తీతుకు", 3, ["Titus", "tit", "titu", "titus", "తీతు", "తీతుకు", "తీతుకు రాసిన పత్రిక"]], ["philemon", "ఫిలేమోనుకు", 1, ["Philemon", "philemon", "philemonu", "phlm", "phm", "ఫిలేమోను", "ఫిలేమోనుకు", "ఫిలేమోనుకు రాసిన పత్రిక"]], ["hebrews", "హెబ్రీయులకు", 13, ["Hebrews", "heb", "hebrews", "hebriyulaku", "హెబ్రీ", "హెబ్రీయులకు", "హెబ్రీయులకు రాసిన పత్రిక"]], ["james", "యాకోబు", 5, ["James", "jam", "james", "jas", "yakobu", "యాకోబు", "యాకోబు రాసిన పత్రిక"]], ["1-peter", "1 పేతురు", 5, ["1 Peter", "1 పేతురు", "1pe", "1pet", "1peter", "1peturu", "పేతురు రాసిన మొదటి పత్రిక"]], ["2-peter", "2 పేతురు", 3, ["2 Peter", "2 పేతురు", "2pe", "2pet", "2peter", "2peturu", "పేతురు రాసిన రెండవ పత్రిక"]], ["1-john", "1 యోహాను", 5, ["1 John", "1 యోహాను", "1jn", "1jo", "1john", "1yohanu", "యోహాను రాసిన మొదటి పత్రిక"]], ["2-john", "2 యోహాను", 1, ["2 John", "2 యోహాను", "2jn", "2jo", "2john", "2yohanu", "యోహాను రాసిన రెండవ పత్రిక"]], ["3-john", "3 యోహాను", 1, ["3 John", "3 యోహాను", "3jn", "3jo", "3john", "3yohanu", "యోహాను రాసిన మూడవ పత్రిక"]], ["jude", "యూదా", 1, ["Jude", "jd", "jud", "jude", "yuda", "యూదా", "యూదా రాసిన పత్రిక"]], ["revelation", "ప్రకటన గ్రంథం", 22, ["Revelation", "prakatana", "re", "rev", "revelation", "revelations", "rv", "ప్రకటన", "ప్రకటన గ్రంథం", "యోహాను రాసిన ప్రకటన గ్రంథం"]]];   // [slug, Telugu name, chapters, [names people type]] — filled in by build.py
  const $ = (s) => document.querySelector(s);
  const te = () => document.documentElement.dataset.lang !== 'en';
  const say = (en, tel) => te() ? tel : en;
  const SITE = 'https://glowcast.in';
  let store = {}; try { store = window.localStorage; } catch (e) { store = {}; }
  const get = (k) => { try { return store.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { store.setItem(k, v); } catch (e) {} };

  const toast = (m) => { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 1800); };
  const copy = (txt) => (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(
    () => toast(say('Copied', 'కాపీ అయింది')), () => toast(say('Could not copy', 'కాపీ కాలేదు')));
  const waLink = (txt) => 'https://wa.me/?text=' + encodeURIComponent(txt);

  // ---------- search: "యోహాను 3:16", "john 3 16", "yohanu 3:16", "1 cor 13" ----------
  const norm = (s) => s.toLowerCase().replace(/[\s.‌‍_-]+/g, '');
  const ALIAS = [];
  BOOKS.forEach((b, i) => b[3].forEach((n) => ALIAS.push([norm(n), i])));
  ALIAS.sort((a, b) => b[0].length - a[0].length);
  const find = (q) => {
    const s = norm(q.replace(/(\d)\s+(?=\d)/g, '$1:')); if (!s) return null;   // "john 3 16" → john 3:16
    for (const [a, i] of ALIAS) {
      if (a && s.startsWith(a)) {
        const m = s.slice(a.length).match(/^(\d+)(?:\D+(\d+))?/);
        const ch = m ? Math.min(+m[1] || 1, BOOKS[i][2]) : 0;
        return '/bible/' + BOOKS[i][0] + '/' + (ch ? ch + (m[2] ? '#v' + m[2] : '') : '');
      }
    }
    return null;
  };
  const form = $('#bsearch');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = find($('#bq').value);
    if (u) location.href = u;
    else $('#bmsg').textContent = say('Type a book and chapter, e.g. John 3:16', 'పుస్తకం, అధ్యాయం టైప్ చేయండి, ఉదా: యోహాను 3:16');
  });

  // ---------- chapter page: pickers and the English switch ----------
  const pb = $('#pick-b'), pc = $('#pick-c');
  if (pb && pc) {
    const n = JSON.parse(pb.dataset.n);
    pb.addEventListener('change', () => { location.href = '/bible/' + pb.value + '/1'; });
    pc.addEventListener('change', () => { location.href = '/bible/' + pb.value + '/' + pc.value; });
  }
  const verses = $('#verses');
  const setEn = (v) => {
    if (!verses) return;
    verses.dataset.en = v; put('gc-bible-en', v);
    document.querySelectorAll('.seg button').forEach((b) => b.classList.toggle('on', b.dataset.en === v));
  };
  if (verses) {
    setEn(get('gc-bible-en') || 'kjv');
    document.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => setEn(b.dataset.en)));
  }

  // ---------- reading settings: Telugu font and text size ----------
  const FONTS = { noto: ['Noto Sans Telugu', ''], serif: ['Noto Serif Telugu', 'Noto+Serif+Telugu:wght@400;600;700'], mandali: ['Mandali', 'Mandali'], hind: ['Hind Guntur', 'Hind+Guntur:wght@400;600'], suranna: ['Suranna', 'Suranna'] };
  const html = document.documentElement;
  const loadFont = (k) => {
    const q = (FONTS[k] || [])[1]; if (!q || document.querySelector('link[data-f="' + k + '"]')) return;
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.f = k;
    l.href = 'https://fonts.googleapis.com/css2?family=' + q + '&display=swap'; document.head.appendChild(l);
  };
  const curFont = () => (FONTS[get('gc-bible-font')] ? get('gc-bible-font') : 'noto');
  const setFont = (k) => {
    loadFont(k); put('gc-bible-font', k); html.style.setProperty('--tefont', '"' + FONTS[k][0] + '"');
    document.querySelectorAll('.fonts button').forEach((b) => b.classList.toggle('on', b.dataset.font === k));
  };
  let scale = parseFloat(get('gc-bible-size')) || 1;
  const setSize = (z) => {
    scale = Math.min(1.6, Math.max(0.8, Math.round(z * 10) / 10)); put('gc-bible-size', scale);
    html.style.setProperty('--tescale', scale); const o = $('#rs-size'); if (o) o.textContent = Math.round(scale * 100) + '%';
  };
  const aa = $('#aa'), rs = $('#rs');
  if (aa && rs) {
    document.querySelectorAll('.fonts button').forEach((b) => b.classList.toggle('on', b.dataset.font === curFont()));
    setSize(scale);
    aa.addEventListener('click', () => {
      const open = rs.hidden; rs.hidden = !open; aa.setAttribute('aria-expanded', open);
      if (open) Object.keys(FONTS).forEach(loadFont);           // so each button shows its own font
    });
    document.querySelectorAll('.fonts button').forEach((b) => b.addEventListener('click', () => setFont(b.dataset.font)));
    document.querySelectorAll('.sizes button').forEach((b) => b.addEventListener('click', () => setSize(scale + 0.1 * +b.dataset.size)));
  }

  // ---------- verse picture (1080×1080 PNG) ----------
  const wrapLines = (ctx, text, maxW) => {
    const words = text.split(/\s+/), lines = []; let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    }
    if (line) lines.push(line);
    return lines;
  };
  let lastBlob = null, lastUrl = null, lastText = '';
  const picture = async (text, ref) => {
    const S = 1080, c = document.createElement('canvas'); c.width = S; c.height = S;
    const x = c.getContext('2d');
    const fam = '"' + FONTS[curFont()][0] + '", "Noto Sans Telugu"';
    try { await Promise.all([document.fonts.load('600 60px ' + fam), document.fonts.load('700 44px "Noto Sans Telugu"')]); } catch (e) {}
    const g = x.createRadialGradient(S / 2, 0, 80, S / 2, S * 0.45, S);
    g.addColorStop(0, '#c21a3c'); g.addColorStop(0.5, '#a3122f'); g.addColorStop(1, '#5e0819');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.strokeStyle = 'rgba(255,197,61,.55)'; x.lineWidth = 6; x.strokeRect(40, 40, S - 80, S - 80);
    x.fillStyle = '#ffc53d'; x.font = '800 150px Georgia, serif'; x.textAlign = 'center'; x.fillText('“', S / 2, 230);
    x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
    let size = 64, lines, lh;
    do { x.font = `600 ${size}px ${fam}, sans-serif`; lines = wrapLines(x, text, S - 200); lh = size * 1.6; size -= 3; }
    while (lines.length * lh > 560 && size > 26);
    let y = 300 + (560 - lines.length * lh) / 2 + lh * 0.8;
    lines.forEach((l) => { x.fillText(l, S / 2, y); y += lh; });
    x.fillStyle = '#ffc53d'; x.font = '700 44px "Noto Sans Telugu", sans-serif'; x.fillText('— ' + ref, S / 2, 930);
    x.fillStyle = 'rgba(255,255,255,.85)'; x.font = '700 32px Inter, sans-serif'; x.fillText('glowcast.in/bible', S / 2, 1000);
    return new Promise((res) => c.toBlob(res, 'image/png'));
  };
  const showPicture = async (text, ref, link) => {
    toast(say('Making the picture…', 'చిత్రం తయారవుతోంది…'));
    lastBlob = await picture(text, ref); lastText = text + '\n— ' + ref + '\n' + link;
    if (lastUrl) URL.revokeObjectURL(lastUrl);
    lastUrl = URL.createObjectURL(lastBlob);
    $('#img-out').src = lastUrl; $('#img-out').alt = ref; $('#img-dl').href = lastUrl;
    $('#imgdlg').classList.add('open');
  };
  const dlg = $('#imgdlg');
  if (dlg) {
    $('#img-x').addEventListener('click', () => dlg.classList.remove('open'));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.classList.remove('open'); });
    $('#img-share').addEventListener('click', async () => {
      const f = new File([lastBlob], 'glowcast-verse.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        try { await navigator.share({ files: [f], text: lastText }); } catch (e) {}
      } else { $('#img-dl').click(); }
    });
  }

  // ---------- cards (verse of the day, topic pages) ----------
  const cardData = (card) => {
    const ref = card.dataset.ref, link = SITE + card.dataset.url;
    const t = card.querySelector('.vt').textContent.trim();
    return { ref, link, t };
  };
  document.querySelectorAll('.vcard, .votd').forEach((card) => {
    const on = (sel, fn) => { const b = card.querySelector(sel); if (b) b.addEventListener('click', () => fn(cardData(card))); };
    on('.js-img', (d) => showPicture(d.t, d.ref, d.link));
    on('.js-wa', (d) => window.open(waLink(d.t + '\n— ' + d.ref + '\n' + d.link), '_blank', 'noopener'));
    on('.js-copy', (d) => copy(d.t + '\n— ' + d.ref + '\n' + d.link));
  });

  // verse of the day: same verse for everyone on the same date
  const pool = $('#votd-data');
  if (pool) {
    const list = JSON.parse(pool.textContent), d = new Date();
    const day = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5);
    const v = list[((day % list.length) + list.length) % list.length];
    const box = $('#votd');
    box.dataset.ref = v[0]; box.dataset.url = v[1];
    $('#votd-te').textContent = v[2]; $('#votd-en').textContent = v[3] + ' — ' + v[4] + ' KJV';
    $('#votd-ref').textContent = v[0]; $('#votd-ref').href = v[1];
  }

  // ---------- chapter page: tap a verse ----------
  const sheet = $('#sheet');
  if (verses && sheet) {
    const xr = JSON.parse(($('#xr') || {}).textContent || '{}');
    let cur = null;
    const close = () => { sheet.classList.remove('open'); if (cur) cur.classList.remove('sel'); cur = null; };
    const open = (row) => {
      if (cur) cur.classList.remove('sel');
      cur = row; row.classList.add('sel');
      const label = row.dataset.v, ref = verses.dataset.book + ' ' + verses.dataset.c + ':' + label;
      const text = row.querySelector('.vt').textContent.trim();
      const link = SITE + verses.dataset.path + '#' + row.id;
      $('#sh-ref').textContent = ref;
      $('#sh-wa').href = waLink(text + '\n— ' + ref + '\n' + link);
      $('#sh-copy').onclick = () => copy(text + '\n— ' + ref + '\n' + link);
      $('#sh-img').onclick = () => showPicture(text, ref, link);
      const box = $('#sh-x2'); box.innerHTML = '';
      const refs = xr[label] || [];
      if (refs.length) {
        const p = document.createElement('p'); p.textContent = say('Related verses', 'అనుబంధ వచనాలు'); box.appendChild(p);
        refs.forEach(([t, u]) => { const a = document.createElement('a'); a.href = u; a.textContent = t; box.appendChild(a); });
      }
      showWords(label);
      sheet.classList.add('open');
      history.replaceState(null, '', '#' + row.id);
    };
    // Hebrew / Greek words of the verse (glowcast.in/bible-study data, loaded once per chapter)
    let wordsData = null;
    const showWords = (label) => {
      const box = $('#sh-ow'); if (!box) return;
      box.innerHTML = '';
      const paint = () => {
        const nums = label.split('-').map(Number), list = [];
        for (let n = nums[0]; n <= (nums[1] || nums[0]); n++) (wordsData[n] || []).forEach((w) => list.push(w));
        if (!list.length) return;
        const p = document.createElement('p'); p.textContent = say('Original words (Hebrew / Greek)', 'మూల పదాలు (హీబ్రూ / గ్రీకు)'); box.appendChild(p);
        const wrapEl = document.createElement('div'); wrapEl.className = 'ow';
        list.forEach(([o, tr, m, page]) => {
          const el = document.createElement(page ? 'a' : 'span');
          if (page) el.href = '/bible-study/words/' + page;
          const og = document.createElement('span'); og.className = 'orig' + (/[\u0590-\u05FF]/.test(o) ? ' he' : ''); og.textContent = o;
          const t = document.createElement('small'); t.textContent = tr;
          const b = document.createElement('b'); b.textContent = m;
          el.append(og, t, b); wrapEl.appendChild(el);
        });
        box.appendChild(wrapEl);
        const a = document.createElement('a'); a.href = verses.dataset.path.replace('/bible/', '/bible-study/');
        a.textContent = say('Study notes for this chapter →', 'ఈ అధ్యాయం అధ్యయన గమనికలు →'); a.style.cssText = 'display:inline-block;margin-top:10px;font-weight:600';
        box.appendChild(a);
      };
      if (wordsData) return paint();
      fetch(verses.dataset.path.replace('/bible/', '/bible-study/data/') + '.json').then((r) => (r.ok ? r.json() : {}))
        .then((d) => { wordsData = d; paint(); }).catch(() => {});
    };
    verses.addEventListener('click', (e) => {
      if (e.target.closest('a') && !e.target.closest('a.n')) return;
      const row = e.target.closest('.v'); if (!row) return;
      e.preventDefault();
      if (row === cur) close(); else open(row);
    });
    $('#sh-x').addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); if (dlg) dlg.classList.remove('open'); } });
  }

  // place pages: load the map only when asked (keeps pages light)
  document.querySelectorAll('.js-map').forEach((b) => b.addEventListener('click', () => {
    const box = b.closest('.map'); const f = document.createElement('iframe');
    f.src = box.dataset.src; f.title = 'Map'; f.loading = 'lazy'; box.replaceChildren(f);
  }));
}
