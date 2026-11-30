/* Praman: voice witness for spoken agreements. Runs in Chrome, no keys, no backend. */
(function () {
  var P = window.Praman;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  var STR = {
    'te-IN': {
      record: 'ఒప్పందం రికార్డ్ చేయండి', saved: 'సేవ్ చేసినవి', hear: 'వినండి', back: 'వెనక్కి',
      pinSet: '4 అంకెల PIN పెట్టండి', pinEnter: 'PIN ఇవ్వండి', pinWrong: 'తప్పు PIN', noRecords: 'ఇంకా ఒప్పందాలు లేవు',
      speakAgain: 'మళ్ళీ చెప్పండి', yes: 'అవును', no: 'కాదు', typeHint: 'మైక్ పనిచేయకపోతే ఇక్కడ టైప్ చేయండి', send: 'పంపండి', changeLang: 'భాష మార్చండి',
      noSR: 'Chrome ఉపయోగించండి (మైక్ కోసం).', micDenied: 'మైక్రోఫోన్ అనుమతి ఇవ్వండి.',
      legal: 'ఇది వివాదాలలో సహాయపడే స్పష్టమైన రికార్డు మాత్రమే.',
      consent: 'మీరిద్దరూ రికార్డ్ చేయడానికి ఒప్పుకుంటారా? ఇద్దరూ అవును అని చెప్పండి.',
      speak: 'ఒప్పందం చెప్పండి. ఇద్దరూ ఫోన్ దగ్గరగా ఉండండి.',
      didntHear: 'నాకు వినిపించలేదు, మళ్ళీ చెప్పండి.', repeatYN: 'అవును లేదా కాదు అని చెప్పండి.',
      askAmount: 'మొత్తం ఎంత? అంకెలలో చెప్పండి.', fail: 'అర్థం కాలేదు, మళ్ళీ ప్రయత్నించండి.',
      confirmB: 'రెండో వ్యక్తి, అవును అని చెప్పండి.', confirmA: 'మొదటి వ్యక్తి, అవును అని చెప్పండి.',
      fixIt: 'సరే, మళ్ళీ చెప్పండి.', noConsent: 'సరే, రికార్డ్ చేయడం లేదు.',
      savedMsg: 'సేవ్ అయ్యింది. మీ ఒప్పందం భద్రంగా ఉంది.',
      delB: 'రెండో వ్యక్తి, ఈ ఒప్పందాన్ని తొలగించడానికి అవును అని చెప్పండి.',
      delA: 'మొదటి వ్యక్తి, ఈ ఒప్పందాన్ని తొలగించడానికి అవును అని చెప్పండి.',
      deleted: 'ఒప్పందం తొలగించబడింది.', delCancel: 'సరే, తొలగించడం లేదు.', del: 'తొలగించు',
      summary: function (e) {
        return e.perDay && e.days
          ? 'రోజుకు ' + e.amount + ' రూపాయలు, ' + e.days + ' రోజులు, మొత్తం ' + e.total + ' రూపాయలు. ఇది సరైనదేనా?'
          : e.amount + ' రూపాయలు. ఇది సరైనదేనా?';
      }
    },
    'hi-IN': {
      record: 'समझौता रिकॉर्ड करें', saved: 'सेव किए गए', hear: 'सुनें', back: 'वापस',
      pinSet: '4 अंकों का PIN बनाएँ', pinEnter: 'PIN डालें', pinWrong: 'गलत PIN', noRecords: 'अभी कोई समझौता नहीं',
      speakAgain: 'फिर से बोलिए', yes: 'हाँ', no: 'नहीं', typeHint: 'माइक न चले तो यहाँ लिखें', send: 'भेजें', changeLang: 'भाषा बदलें',
      noSR: 'माइक के लिए Chrome इस्तेमाल करें।', micDenied: 'माइक की अनुमति दें।',
      legal: 'यह विवाद में मदद करने वाला एक साफ़ रिकॉर्ड है।',
      consent: 'क्या आप दोनों रिकॉर्ड होने के लिए सहमत हैं? दोनों हाँ बोलिए।',
      speak: 'समझौता बोलिए। दोनों फ़ोन के पास रहें।',
      didntHear: 'मुझे सुनाई नहीं दिया, दोबारा बोलिए।', repeatYN: 'हाँ या नहीं बोलिए।',
      askAmount: 'रकम कितनी है? अंकों में बोलिए।', fail: 'समझ नहीं आया, दोबारा कोशिश करें।',
      confirmB: 'दूसरा व्यक्ति, हाँ बोलिए।', confirmA: 'पहला व्यक्ति, हाँ बोलिए।',
      fixIt: 'ठीक है, दोबारा बोलिए।', noConsent: 'ठीक है, रिकॉर्ड नहीं कर रहे।',
      savedMsg: 'सेव हो गया। आपका समझौता सुरक्षित है।',
      delB: 'दूसरा व्यक्ति, इस समझौते को हटाने के लिए हाँ बोलिए।',
      delA: 'पहला व्यक्ति, इस समझौते को हटाने के लिए हाँ बोलिए।',
      deleted: 'समझौता हटा दिया गया।', delCancel: 'ठीक है, नहीं हटा रहे।', del: 'हटाएँ',
      summary: function (e) {
        return e.perDay && e.days
          ? 'रोज़ ' + e.amount + ' रुपये, ' + e.days + ' दिन, कुल ' + e.total + ' रुपये। क्या यह सही है?'
          : e.amount + ' रुपये। क्या यह सही है?';
      }
    },
    'en-IN': {
      record: 'Record an agreement', saved: 'Saved agreements', hear: 'Hear it', back: 'Back',
      pinSet: 'Set a 4-digit PIN', pinEnter: 'Enter your PIN', pinWrong: 'Wrong PIN', noRecords: 'No agreements yet',
      speakAgain: 'Speak again', yes: 'Yes', no: 'No', typeHint: 'Mic not working? Type here', send: 'Send', changeLang: 'Change language',
      noSR: 'Use Chrome for the microphone.', micDenied: 'Please allow the microphone.',
      legal: 'This is a clear record to help in disputes. It is not a legal guarantee.',
      consent: 'Do you both agree to be recorded? Both of you say yes.',
      speak: 'Tell me the agreement. Both stay close to the phone.',
      didntHear: "I didn't hear you, please say it again.", repeatYN: 'Please say yes or no.',
      askAmount: 'How much is the amount? Say it in numbers.', fail: "I couldn't understand, let's try again.",
      confirmB: 'Second person, please say yes.', confirmA: 'First person, please say yes.',
      fixIt: 'Okay, please say it again.', noConsent: 'Okay, not recording.',
      savedMsg: 'Saved. Your agreement is safe.',
      delB: 'Second person, say yes to delete this agreement.',
      delA: 'First person, say yes to delete this agreement.',
      deleted: 'The agreement was deleted.', delCancel: 'Okay, not deleting.', del: 'Delete',
      summary: function (e) {
        return e.perDay && e.days
          ? e.amount + ' rupees per day for ' + e.days + ' days, total ' + e.total + ' rupees. Is this correct?'
          : e.amount + ' rupees. Is this correct?';
      }
    }
  };

  // Lines that live in clips.js (the recorded-voice list) are shared with the app text.
  Object.keys(STR).forEach(function (l) {
    var L = window.PramanClips.langs[l.slice(0, 2)].lines;
    Object.keys(L).forEach(function (k) { if (!(k in STR[l])) STR[l][k] = L[k]; });
  });

  var lang = null, T = null, busy = false, rec = null, tapResolve = null, typedResolve = null;
  var $ = function (id) { return document.getElementById(id); };
  function show(id) { $(id).hidden = false; }
  function hide(id) { $(id).hidden = true; }
  function setLine(t) { $('line').textContent = t; }

  // ---------- speech ----------
  function speak(text, l) {
    l = l || lang;
    return new Promise(function (resolve) {
      if (!window.speechSynthesis) return resolve();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = l;
      var vs = speechSynthesis.getVoices();
      var v = vs.filter(function (x) { return x.lang.replace('_', '-').toLowerCase() === l.toLowerCase(); })[0] ||
              vs.filter(function (x) { return x.lang.toLowerCase().indexOf(l.slice(0, 2)) === 0; })[0];
      if (!v) {
        $('note').textContent = 'No voice for this language on this device, so replies are shown on screen only.';
        return setTimeout(resolve, Math.min(text.length * 60, 5000));
      }
      u.voice = v;
      var guard = setTimeout(resolve, 20000);
      u.onend = u.onerror = function () { clearTimeout(guard); resolve(); };
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    });
  }
  // ---------- recorded voice (audio/<te|hi|en>-<key>.wav|mp3|m4a), browser voice as fallback ----------
  var clipCache = {};
  // Fetch the file first (so the service worker can cache it for offline use), then play it from memory.
  async function tryAudio(url) {
    try {
      var res = await fetch(url);
      if (!res.ok || (res.headers.get('content-type') || '').indexOf('text/html') === 0) return null;
      var blob = await res.blob();
      return await new Promise(function (resolve) {
        var a = new Audio(), t = setTimeout(function () { resolve(null); }, 4000);
        a.preload = 'auto';
        a.oncanplaythrough = function () { clearTimeout(t); resolve(a); };
        a.onerror = function () { clearTimeout(t); resolve(null); };
        a.src = URL.createObjectURL(blob);
      });
    } catch (e) { return null; }
  }
  function loadClip(l, key) {
    var id = l.slice(0, 2) + '-' + key;
    if (!clipCache[id]) {
      clipCache[id] = (async function () {
        var exts = ['wav', 'mp3', 'm4a'];
        for (var i = 0; i < exts.length; i++) {
          var a = await tryAudio('audio/' + id + '.' + exts[i]);
          if (a) return a;
        }
        return null;
      })();
    }
    return clipCache[id];
  }
  var curEnd = null;
  function playClip(a, strict) {
    return new Promise(function (resolve) {
      var guard = setTimeout(function () { end(true); }, 30000);
      function end(ok) { clearTimeout(guard); curEnd = null; resolve(strict ? ok !== false : undefined); }
      curEnd = function () { try { a.pause(); } catch (e) {} end(true); };
      a.currentTime = 0; a.onended = function () { end(true); }; a.onerror = function () { end(true); };
      var p = a.play();
      if (p && p.catch) p.catch(function () { end(false); });  // false = the browser blocked autoplay
    });
  }
  function stopAudio() { if (curEnd) curEnd(); if (window.speechSynthesis) speechSynthesis.cancel(); }
  // Plays the recorded clips for `keys` if every one exists, otherwise speaks the text with the browser voice.
  async function playOrSpeak(text, keys, l) {
    l = l || lang;
    if (keys && keys.length) {
      var clips = await Promise.all(keys.map(function (k) { return loadClip(l, k); }));
      if (clips.every(Boolean)) {
        for (var i = 0; i < clips.length; i++) await playClip(clips[i]);
        return;
      }
    }
    return speak(text, l);
  }
  function keyOf(text) {
    for (var k in T) if (typeof T[k] === 'string' && T[k] === text) return k;
    return null;
  }
  // The spoken summary is built from short clips: words plus the digits of each number.
  function summaryKeys(e, l) {
    l = (l || lang).slice(0, 2);
    function digits(n) { return String(n).split('').map(function (d) { return 'd' + d; }); }
    if (!(e.perDay && e.days)) return digits(e.amount).concat(['rupees', 'correct']);
    if (l === 'en') {
      return [].concat(digits(e.amount), ['rupees', 'perDay'], digits(e.days), ['daysWord', 'totalWord'],
        digits(e.total), ['rupees', 'correct']);
    }
    return [].concat(['perDay'], digits(e.amount), ['rupees'], digits(e.days), ['daysWord', 'totalWord'],
      digits(e.total), ['rupees', 'correct']);
  }
  function say(text, keys) {
    setLine(text);
    if (!keys) { var k = keyOf(text); keys = k ? [k] : null; }
    return playOrSpeak(text, keys, lang);
  }

  function abortListen() { if (rec) { try { rec.abort(); } catch (e) {} } }

  function listen(l) {
    return new Promise(function (resolve) {
      if (!SR) return resolve(null);
      var r = new SR(), final = '', done = false, timer, silenceTimer;
      rec = r;
      r.lang = l || lang; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
      function finish(v) {
        if (done) return; done = true; clearTimeout(timer); clearTimeout(silenceTimer);
        try { r.stop(); } catch (e) {}
        hide('live'); hide('mic'); resolve((v || '').trim() || null);
      }
      // Allow a full phrase, but finish after a short silence following speech.
      timer = setTimeout(function () { finish(final || null); }, 20000);
      r.onresult = function (e) {
        var txt = '';
        for (var i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript + ' ';
        txt = txt.trim();
        if (txt) { final = txt; $('live').textContent = txt; show('live'); }
        clearTimeout(silenceTimer);
        if (final) silenceTimer = setTimeout(function () { finish(final); }, 2200);
      };
      r.onerror = function (e) {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') $('note').textContent = T.micDenied;
        finish(final || null);
      };
      r.onend = function () { finish(final || null); };
      try { r.start(); show('mic'); } catch (e) { finish(null); }
    });
  }

  // ---------- yes / no (voice or tap) ----------
  function yesNo() {
    return new Promise(function (resolve) {
      var settled = false;
      function settle(v) {
        if (settled) return; settled = true; tapResolve = null;
        abortListen(); hide('yn'); resolve(v);
      }
      tapResolve = settle; show('yn');
      (async function () {
        for (var i = 0; i < 3 && !settled; i++) {
          var t = await listen();
          if (settled) return;
          if (t) {
            if (P.isNo(t)) return settle('no');
            if (P.isYes(t)) return settle('yes');
            await say(T.repeatYN);
          } else {
            await say(T.didntHear);
          }
        }
      })();
    });
  }

  // ---------- asking one question (voice, or typed if the mic fails) ----------
  var micBtnHandler = null;
  function ask(key) {
    return new Promise(function (resolve) {
      var settled = false, running = false;
      function settle(v) {
        if (settled) return; settled = true; typedResolve = null; micBtnHandler = null;
        hide('micBtn'); abortListen(); stopAudio(); resolve(v);
      }
      typedResolve = settle;
      async function attempt() {
        if (running || settled) return; running = true; hide('micBtn');
        for (var i = 0; i < 3 && !settled; i++) {
          await say(T[key]);
          if (settled) break;
          var t = await listen();
          if (settled) break;
          if (t) { running = false; return settle(t); }
          await say(T.didntHear);
        }
        running = false;
        if (!settled) { $('typedBox').open = true; show('micBtn'); }  // typing or "speak again" always works
      }
      micBtnHandler = attempt;
      attempt();
    });
  }

  // ---------- storage + PIN ----------
  var KEY = 'praman_records', PINKEY = 'praman_pin';
  // Records are encrypted with AES-GCM; the key is derived from the PIN (PBKDF2) and never stored.
  var canEncrypt = !!(window.crypto && crypto.subtle);
  function b64(buf) { var s = ''; new Uint8Array(buf).forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s); }
  function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function rawRecords() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  async function deriveKey(pin) {
    var salt = localStorage.getItem('praman_salt');
    if (!salt) { salt = b64(crypto.getRandomValues(new Uint8Array(16))); localStorage.setItem('praman_salt', salt); }
    var base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: unb64(salt), iterations: 150000, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function putRecord(r, pin) {
    var all = rawRecords(), item = r;
    if (canEncrypt) {
      var key = await deriveKey(pin), iv = crypto.getRandomValues(new Uint8Array(12));
      var ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, new TextEncoder().encode(JSON.stringify(r)));
      item = { id: r.id, ts: r.ts, enc: true, iv: b64(iv), ct: b64(ct) };
    }
    all.push(item);
    localStorage.setItem(KEY, JSON.stringify(all));
  }
  async function openAll(pin) {
    var out = [], key = null, items = rawRecords();
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item.enc) { out.push(item); continue; }
      try {
        key = key || await deriveKey(pin);
        var pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(item.iv) }, key, unb64(item.ct));
        out.push(JSON.parse(new TextDecoder().decode(pt)));
      } catch (e) { /* wrong key or damaged record: skip it */ }
    }
    return out;
  }
  function removeRecord(id) {
    localStorage.setItem(KEY, JSON.stringify(rawRecords().filter(function (x) { return x.id !== id; })));
  }
  async function hashPin(pin) {
    if (window.crypto && crypto.subtle) {
      var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('praman:' + pin));
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    }
    return 'plain:' + pin;
  }
  function askPin(label, err) {
    return new Promise(function (resolve) {
      $('pinLabel').textContent = label; $('pinErr').textContent = err || ''; $('pinInput').value = '';
      show('pinOverlay'); $('pinInput').focus();
      function done(v) { hide('pinOverlay'); $('pinOk').onclick = $('pinCancel').onclick = null; resolve(v); }
      $('pinOk').onclick = function () { var v = $('pinInput').value; if (/^\d{4}$/.test(v)) done(v); else $('pinErr').textContent = '4 digits'; };
      $('pinCancel').onclick = function () { done(null); };
    });
  }
  // Returns the PIN (new PIN on first use, otherwise the checked PIN), or null if cancelled / three wrong tries.
  async function getPin() {
    var stored = localStorage.getItem(PINKEY);
    if (!stored) {
      var p = await askPin(T.pinSet);
      if (!p) return null;
      localStorage.setItem(PINKEY, await hashPin(p));
      return p;
    }
    var err = '';
    for (var i = 0; i < 3; i++) {
      var q = await askPin(T.pinEnter, err);
      if (q === null) return null;
      if ((await hashPin(q)) === stored) return q;
      err = T.pinWrong;
    }
    return null;
  }

  // ---------- the agreement being built (shown on screen while the questions are asked) ----------
  var FIELDS = ['A', 'B', 'amt', 'why', 'when'];
  function fill(id, v) { $('f' + id).textContent = v || '…'; $('f' + id).parentNode.className = v ? 'done' : ''; }
  function resetForm() { FIELDS.forEach(function (f) { fill(f, ''); }); show('form'); }
  function cleanName(t) {
    t = (t || '').trim()
      .replace(/^(my name is|this is|i am|i'm|it's|its|నా పేరు|నేను|మా పేరు|मेरा नाम|मैं)\s+/i, '')
      .replace(/\s+(అని చెప్తాను|అండి|అని|है|हूँ|हूं|है जी)$/i, '').trim();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  // ---------- amount in words (English, Indian system) for the formal agreement ----------
  var ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen',
    'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function below1000(n) {
    var s = '';
    if (n >= 100) { s += ONES[Math.floor(n / 100)] + ' hundred'; n %= 100; if (n) s += ' and '; }
    if (n >= 20) { s += TENS[Math.floor(n / 10)]; if (n % 10) s += '-' + ONES[n % 10]; }
    else if (n) s += ONES[n];
    return s;
  }
  function inWords(n) {
    n = Math.round(n); if (!n) return 'zero';
    var parts = [], units = [[10000000, 'crore'], [100000, 'lakh'], [1000, 'thousand']];
    units.forEach(function (u) { if (n >= u[0]) { parts.push(below1000(Math.floor(n / u[0])) + ' ' + u[1]); n %= u[0]; } });
    if (n) parts.push(below1000(n));
    return parts.join(' ');
  }
  function money(n) { return '₹ ' + Number(n).toLocaleString('en-IN'); }

  // ---------- record + formal agreement document ----------
  async function fingerprint(obj) {
    if (!(window.crypto && crypto.subtle)) return 'n/a';
    var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(obj)));
    return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  var DOC = {
    'en-IN': { title: 'AGREEMENT', sub: 'Record of a spoken agreement', no: 'Agreement No.', date: 'Date and time', parties: 'Parties',
      first: 'First Party (gives / pays)', second: 'Second Party (receives)', terms: 'Terms', amount: 'Amount', words: 'In words',
      purpose: 'Purpose', period: 'Period / repayment', perday: 'Rate', total: 'Total', conf: 'Confirmation',
      confText: 'Both parties were asked, in their own voice, to confirm the terms above. Each answered "yes" at the time shown.',
      c2: 'Second Party confirmed at', c1: 'First Party confirmed at', said: 'What was said (as recognised)', sig: 'Signature / thumb impression',
      fp: 'Record fingerprint (SHA-256)', note: 'Made with Praman. A clear record to help in disputes; it is not a legal guarantee.',
      print: 'Print / Save as PDF', back: 'Back', share: 'Share on WhatsApp', perdayTxt: 'per day for' },
    'te-IN': { title: 'ఒప్పంద పత్రం', sub: 'మాటల ఒప్పందం యొక్క రికార్డు', no: 'ఒప్పంద సంఖ్య', date: 'తేదీ, సమయం', parties: 'పక్షాలు',
      first: 'మొదటి పక్షం (డబ్బు ఇచ్చేవారు)', second: 'రెండో పక్షం (డబ్బు తీసుకునేవారు)', terms: 'షరతులు', amount: 'మొత్తం', words: 'అక్షరాలలో (English)',
      purpose: 'ఉద్దేశం', period: 'కాలం / తిరిగి చెల్లింపు', perday: 'రేటు', total: 'మొత్తం చెల్లింపు', conf: 'ధృవీకరణ',
      confText: 'పై షరతులను ఇద్దరూ తమ సొంత గొంతుతో "అవును" అని ధృవీకరించారు.',
      c2: 'రెండో పక్షం ధృవీకరించిన సమయం', c1: 'మొదటి పక్షం ధృవీకరించిన సమయం', said: 'చెప్పినది (గుర్తించినట్లు)', sig: 'సంతకం / వేలిముద్ర',
      fp: 'రికార్డు వేలిముద్ర (SHA-256)', note: 'ప్రమాణ్ తో తయారైంది. వివాదాలలో సహాయపడే స్పష్టమైన రికార్డు మాత్రమే; చట్టపరమైన హామీ కాదు.',
      print: 'ప్రింట్ / PDF గా సేవ్', back: 'వెనక్కి', share: 'WhatsApp లో పంపండి', perdayTxt: 'రోజుకు' },
    'hi-IN': { title: 'समझौता पत्र', sub: 'मौखिक समझौते का रिकॉर्ड', no: 'समझौता संख्या', date: 'तारीख और समय', parties: 'पक्ष',
      first: 'पहला पक्ष (पैसे देने वाला)', second: 'दूसरा पक्ष (पैसे लेने वाला)', terms: 'शर्तें', amount: 'रकम', words: 'शब्दों में (English)',
      purpose: 'उद्देश्य', period: 'अवधि / वापसी', perday: 'दर', total: 'कुल', conf: 'पुष्टि',
      confText: 'दोनों पक्षों ने अपनी आवाज़ में ऊपर की शर्तों पर "हाँ" कहकर पुष्टि की।',
      c2: 'दूसरे पक्ष की पुष्टि का समय', c1: 'पहले पक्ष की पुष्टि का समय', said: 'जो बोला गया (पहचाना हुआ)', sig: 'हस्ताक्षर / अंगूठा',
      fp: 'रिकॉर्ड फ़िंगरप्रिंट (SHA-256)', note: 'प्रमाण से बना। विवाद में मदद करने वाला साफ़ रिकॉर्ड; कानूनी गारंटी नहीं।',
      print: 'प्रिंट / PDF सेव', back: 'वापस', share: 'WhatsApp पर भेजें', perdayTxt: 'रोज़' }
  };
  function fmtTime(iso) { return new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }); }
  function plainText(r) {
    var D = DOC[r.lang] || DOC['en-IN'];
    return [D.title + ' ' + r.no, fmtTime(r.ts), '', D.first + ': ' + r.partyA, D.second + ': ' + r.partyB, '',
      D.amount + ': ' + money(r.amount) + (r.perDay && r.days ? ' (' + D.perdayTxt + ' ' + r.days + ')' : ''),
      D.purpose + ': ' + r.purpose, D.period + ': ' + r.terms, '', D.fp + ': ' + (r.hash || '').slice(0, 16), 'Praman'].join('\n');
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function showDoc(r, backTo) {
    var D = DOC[r.lang] || DOC['en-IN'], d = $('doc'); d.innerHTML = '';
    d.appendChild(el('h2', 'dt', D.title));
    d.appendChild(el('div', 'ds', D.sub));
    var meta = el('div', 'meta'); meta.appendChild(el('span', null, D.no + ': ' + r.no)); meta.appendChild(el('span', null, D.date + ': ' + fmtTime(r.ts)));
    d.appendChild(meta);
    function table(head, rows) {
      d.appendChild(el('h3', null, head));
      var t = el('table'); rows.forEach(function (x) { var tr = el('tr'); tr.appendChild(el('th', null, x[0])); tr.appendChild(el('td', null, x[1])); t.appendChild(tr); });
      d.appendChild(t);
    }
    table(D.parties, [[D.first, r.partyA || '—'], [D.second, r.partyB || '—']]);
    var rows = [[D.amount, money(r.amount) + (r.perDay && r.days ? ' ' + D.perdayTxt + ' ' + r.days : '')]];
    if (r.perDay && r.days) rows.push([D.total, money(r.amount * r.days)]);
    rows.push([D.words, 'Rupees ' + inWords(r.perDay && r.days ? r.amount * r.days : r.amount) + ' only']);
    rows.push([D.purpose, r.purpose || '—'], [D.period, r.terms || '—']);
    table(D.terms, rows);
    d.appendChild(el('h3', null, D.conf)); d.appendChild(el('p', null, D.confText));
    var cf = r.confirmations || [];
    var sg = el('div', 'sigs');
    [[D.second, cf[0]], [D.first, cf[1]]].forEach(function (x) {
      var b = el('div', 'sig'); b.appendChild(el('div', 'line2', '')); b.appendChild(el('div', null, D.sig));
      b.appendChild(el('small', null, x[0].replace(/\s*\(.*\)/, '') + (x[1] ? ': ' + fmtTime(x[1].ts) : ''))); sg.appendChild(b);
    });
    d.appendChild(sg);
    if (r.transcript) {
      d.appendChild(el('h3', null, D.said));
      var q = el('div', 'said'); q.textContent = r.transcript; d.appendChild(q);
    }
    d.appendChild(el('div', 'fp', D.fp + ': ' + (r.hash || 'n/a')));
    d.appendChild(el('div', 'fp', D.note));
    $('printBtn').textContent = '🖨 ' + D.print; $('docBack').textContent = D.back;
    $('docShare').textContent = D.share;
    $('docShare').href = 'https://wa.me/?text=' + encodeURIComponent(plainText(r));
    $('printBtn').onclick = function () { window.print(); };
    $('docBack').onclick = function () { hide('screen-doc'); show(backTo); };
    ['screen-home', 'screen-saved', 'screen-lang'].forEach(hide); show('screen-doc'); window.scrollTo(0, 0);
  }

  // ---------- main flow ----------
  function homeButtons(on) { ['rec', 'savedBtn'].forEach(function (i) { on ? show(i) : hide(i); }); }
  async function run() {
    if (busy) return; busy = true; homeButtons(false); show('chLang');
    var saved = null;
    try {
      resetForm();
      await say(T.consent);
      if ((await yesNo()) !== 'yes') { await say(T.noConsent); return; }

      var d, ex, bTs, aTs, summary, tx;
      while (true) {
        resetForm(); d = {}; tx = {};
        tx.a = await ask('askNameA'); d.partyA = cleanName(tx.a); fill('A', d.partyA);
        tx.b = await ask('askNameB'); d.partyB = cleanName(tx.b); fill('B', d.partyB);

        ex = null;
        for (var k = 0; k < 3 && !ex; k++) {
          tx.amt = await ask('askAmount');
          var e1 = P.extract(tx.amt);
          if (e1.amount != null) ex = e1; else await say(T.fail);
        }
        if (!ex) return;
        fill('amt', money(ex.amount) + (ex.perDay && ex.days ? ' × ' + ex.days : ''));
        tx.why = await ask('askPurpose'); d.purpose = tx.why.trim(); fill('why', d.purpose);
        tx.when = await ask('askTerms'); d.terms = tx.when.trim(); fill('when', d.terms);
        if (ex.perDay && !ex.days) { var dd = P.extract(tx.when).days; if (dd) { ex.days = dd; P.withTotal(ex); } }
        fill('amt', money(ex.amount) + (ex.perDay && ex.days ? ' × ' + ex.days + ' = ' + money(ex.total) : ''));

        summary = T.summary(ex);
        await say(summary, summaryKeys(ex));
        await say(T.confirmB);
        var b = await yesNo(); bTs = new Date().toISOString();
        var a = null;
        if (b === 'yes') { await say(T.confirmA); a = await yesNo(); aTs = new Date().toISOString(); }
        if (b === 'yes' && a === 'yes') break;
        await say(T.fixIt);
      }

      var pin = await getPin();
      if (!pin) return;
      var now = new Date(), core = {
        ts: now.toISOString(), lang: lang, partyA: d.partyA, partyB: d.partyB, amount: ex.amount, days: ex.days, perDay: ex.perDay,
        purpose: d.purpose, terms: d.terms
      };
      saved = Object.assign({
        id: now.getTime(), no: 'PRM-' + now.toISOString().slice(0, 10).replace(/-/g, '') + '-' + String(now.getTime()).slice(-4),
        transcript: [tx.a, tx.b, tx.amt, tx.why, tx.when].join(' | '), summary: summary, data: ex,
        confirmations: [{ by: 'second person', ts: bTs }, { by: 'first person', ts: aTs }]
      }, core);
      saved.hash = await fingerprint(core);
      await putRecord(saved, pin);
      showDoc(saved, 'screen-home');
      await say(T.savedMsg);
    } finally {
      busy = false; hide('yn'); hide('live'); hide('mic'); hide('micBtn'); homeButtons(true);
    }
  }

  // ---------- saved list ----------
  async function openSaved() {
    var pin = localStorage.getItem(PINKEY) ? await getPin() : '';
    if (pin === null) return;
    $('savedTitle').textContent = T.saved;
    var list = $('list'); list.innerHTML = '';
    var a = (await openAll(pin)).reverse();
    if (!a.length) list.textContent = T.noRecords;
    a.forEach(function (r) {
      var c = document.createElement('div'); c.className = 'card';
      var s = document.createElement('small'); s.textContent = (r.no ? r.no + ' · ' : '') + new Date(r.ts).toLocaleString();
      var p = document.createElement('div');
      p.textContent = r.partyA ? r.partyA + ' → ' + r.partyB + ': ' + money(r.amount) + (r.purpose ? ' · ' + r.purpose : '') : r.summary;
      var view = document.createElement('button'); view.textContent = '📄 ' + (DOC[r.lang] || DOC['en-IN']).title;
      view.onclick = function () { r.partyA ? showDoc(r, 'screen-saved') : null; };
      var hear = document.createElement('button'); hear.textContent = '🔊 ' + T.hear;
      hear.onclick = function () { playOrSpeak(r.summary, summaryKeys(r.data, r.lang), r.lang); };
      var del = document.createElement('button'); del.textContent = '🗑 ' + T.del;
      del.onclick = function () { deleteFlow(r.id); };
      c.appendChild(s); c.appendChild(p); if (r.partyA) c.appendChild(view); c.appendChild(hear); c.appendChild(del);
      list.appendChild(c);
    });
    hide('screen-home'); show('screen-saved');
  }

  // ---------- delete: needs the PIN (already entered) and a yes from BOTH people ----------
  async function deleteFlow(id) {
    if (busy) return; busy = true; homeButtons(false);
    try {
      hide('screen-saved'); hide('form'); show('screen-home');
      await say(T.delB);
      var b = await yesNo(), a = null;
      if (b === 'yes') { await say(T.delA); a = await yesNo(); }
      if (b === 'yes' && a === 'yes') { removeRecord(id); await say(T.deleted); }
      else { await say(T.delCancel); }
    } finally {
      busy = false; hide('yn'); hide('live'); hide('mic'); homeButtons(true);
    }
  }

  // ---------- language: the app asks first, by voice ----------
  var langToken = 0;
  function matchLang(t) {
    t = (t || '').toLowerCase();
    if (/telugu|తెలుగు|తెలుగూ|तेलुगु|तेलुगू/.test(t)) return 'te-IN';
    if (/hindi|హిందీ|हिन्दी|हिंदी/.test(t)) return 'hi-IN';
    if (/english|ఇంగ్లీష్|ఇంగ్లిష్|इंग्लिश|अंग्रेज़ी|अंग्रेजी/.test(t)) return 'en-IN';
    return null;
  }
  async function askLangAll(tok) {
    var codes = ['te-IN', 'hi-IN', 'en-IN'];
    for (var i = 0; i < codes.length; i++) {
      if (tok !== langToken) return true;
      var l = codes[i], key = 'askLang', c = await loadClip(l, key);
      if (c) { var ok = await playClip(c, true); if (!ok) return false; }
      else await speak(STR[l].askLang, l);
    }
    return true;
  }
  async function langStart() {
    var tok = ++langToken;
    hide('tapStart'); show('screen-lang');
    var ok = await askLangAll(tok);
    if (tok !== langToken) return;
    if (!ok) { show('tapStart'); return; }       // the browser needs one tap before it may play sound
    var order = ['en-IN', 'te-IN', 'hi-IN', 'en-IN', 'te-IN', 'hi-IN'];
    for (var i = 0; i < order.length; i++) {
      var t = await listen(order[i]);
      if (tok !== langToken) return;
      var l = matchLang(t);
      if (l) return chooseLang(l);
      if (i === 2) { ok = await askLangAll(tok); if (tok !== langToken) return; }
    }
  }
  function chooseLang(l) {
    langToken++; abortListen(); stopAudio(); hide('mic'); hide('live');
    applyLang(l); run();
  }

  // ---------- wiring ----------
  function applyLang(l) {
    lang = l; T = STR[l];
    $('rec').textContent = '🎤 ' + T.record; $('savedBtn').textContent = T.saved;
    $('yesBtn').textContent = T.yes; $('noBtn').textContent = T.no;
    $('typeHint').textContent = T.typeHint; $('typedSend').textContent = T.send;
    $('legal').textContent = T.legal; $('chLang').textContent = T.changeLang; $('backBtn').textContent = T.back;
    $('micBtn').textContent = '🎤 ' + T.speakAgain;
    $('note').textContent = '';
    if (!SR) { $('banner').textContent = T.noSR; show('banner'); }
    setLine('🎤'); hide('screen-lang'); hide('screen-saved'); hide('screen-doc'); show('screen-home');
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
    b.onclick = function () { chooseLang(b.getAttribute('data-lang')); };
  });
  $('tapStart').onclick = langStart;
  $('rec').onclick = run;
  $('savedBtn').onclick = openSaved;
  $('micBtn').onclick = function () { if (micBtnHandler) micBtnHandler(); };
  $('yesBtn').onclick = function () { if (tapResolve) tapResolve('yes'); };
  $('noBtn').onclick = function () { if (tapResolve) tapResolve('no'); };
  $('typedSend').onclick = function () {
    var v = $('typedText').value.trim();
    if (v && typedResolve) { typedResolve(v); $('typedText').value = ''; }
  };
  $('backBtn').onclick = function () { hide('screen-saved'); show('screen-home'); };
  $('chLang').onclick = function () { location.reload(); };
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = function () {};
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
  langStart();
})();
