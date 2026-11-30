/* Praman: rule-based extraction. No API keys, no network. Works in the browser and in Node (for tests).
   Reads digits (Latin, Devanagari, Telugu) and number words in English, Hindi and Telugu,
   plus per-day wording, number of days, and yes / no answers. */
(function (root) {
  var NF = function (s) { return s.normalize ? s.normalize('NFC') : s; };

  function normalizeDigits(s) {
    return s
      .replace(/[౦-౯]/g, function (c) { return String(c.charCodeAt(0) - 0x0C66); })
      .replace(/[०-९]/g, function (c) { return String(c.charCodeAt(0) - 0x0966); });
  }

  // ---------- number vocabulary (value; mult = multiplier word such as hundred, thousand, lakh) ----------
  var WORDS = {};
  function add(list, value, mult) {
    list.split(' ').forEach(function (w) { WORDS[NF(w)] = { value: value, mult: !!mult }; });
  }
  // English
  add('zero', 0); add('one', 1); add('two', 2); add('three', 3); add('four', 4); add('five', 5); add('six', 6);
  add('seven', 7); add('eight', 8); add('nine', 9); add('ten', 10); add('eleven', 11); add('twelve', 12);
  add('thirteen', 13); add('fourteen', 14); add('fifteen', 15); add('sixteen', 16); add('seventeen', 17);
  add('eighteen', 18); add('nineteen', 19); add('twenty', 20); add('thirty', 30); add('forty', 40);
  add('fifty', 50); add('sixty', 60); add('seventy', 70); add('eighty', 80); add('ninety', 90);
  add('hundred sau', 100, true);
  add('thousand hazar hazaar hajar', 1000, true);
  add('lakh lakhs lac lacs', 100000, true);
  add('crore crores', 10000000, true);
  // Hindi
  add('एक', 1); add('दो', 2); add('तीन', 3); add('चार', 4); add('पांच पाँच', 5);
  add('छह छः छे', 6); add('सात', 7); add('आठ', 8); add('नौ', 9); add('दस', 10);
  add('ग्यारह', 11); add('बारह', 12); add('तेरह', 13); add('चौदह', 14);
  add('पंद्रह पन्द्रह', 15); add('सोलह', 16); add('सत्रह', 17); add('अठारह', 18);
  add('उन्नीस', 19); add('बीस', 20); add('इक्कीस', 21); add('बाईस', 22);
  add('पच्चीस', 25); add('तीस', 30); add('पैंतीस', 35); add('चालीस', 40);
  add('पैंतालीस', 45); add('पचास', 50); add('साठ', 60); add('सत्तर', 70);
  add('अस्सी', 80); add('नब्बे', 90); add('डेढ़ डेढ', 1.5); add('ढाई', 2.5);
  add('सौ', 100, true);
  add('हज़ार हजार', 1000, true);
  add('लाख', 100000, true);
  add('करोड़ करोड', 10000000, true);
  // Telugu ("ఒక" is left out on purpose: it is the everyday word "a", not a number)
  add('ఒకటి', 1); add('రెండు', 2); add('మూడు', 3); add('నాలుగు', 4);
  add('ఐదు అయిదు', 5); add('ఆరు', 6); add('ఏడు', 7); add('ఎనిమిది', 8);
  add('తొమ్మిది', 9); add('పది', 10); add('పదకొండు', 11); add('పన్నెండు', 12);
  add('పదమూడు', 13); add('పద్నాలుగు', 14); add('పదిహేను', 15); add('పదహారు', 16);
  add('పదిహేడు', 17); add('పద్దెనిమిది', 18); add('పందొమ్మిది', 19);
  add('ఇరవై', 20); add('ముప్పై ముప్పది', 30); add('నలభై నలబై', 40);
  add('యాభై యాబై', 50); add('అరవై', 60); add('డెబ్బై డెబ్భై', 70);
  add('ఎనభై ఎనబై', 80); add('తొంభై తొంబై', 90);
  add('రెండొందలు రెండొందల', 200); add('మూడొందలు మూడొందల', 300);
  add('నాలుగొందలు నాలుగొందల', 400); add('ఐదొందలు ఐదొందల', 500);
  add('ఆరొందలు ఆరొందల', 600); add('ఏడొందలు ఏడొందల', 700);
  add('ఎనిమిదొందలు ఎనిమిదొందల', 800); add('తొమ్మిదొందలు తొమ్మిదొందల', 900);
  add('వంద వందలు వందల నూరు', 100, true);
  add('వెయ్యి వేయి వేలు వేల', 1000, true);
  add('లక్ష లక్షలు లక్షల', 100000, true);
  add('కోటి కోట్లు', 10000000, true);

  var TE_MULT_SUFFIXES = ['వందలు', 'వందల', 'వంద', 'వేలు', 'వేల', 'వెయ్యి', 'లక్షలు', 'లక్షల', 'లక్ష'].map(NF);

  function set(str) {
    var o = {};
    str.split(' ').forEach(function (w) { o[NF(w)] = true; });
    return o;
  }
  var CURRENCY = set('₹ rs rupees rupee rupaye rupay inr रुपये रुपए रूपये रुपया रुपैया रु రూపాయలు రూపాయిలు రూపాయి రూపాయల రూ');
  var DAY = set('days day दिन दिनों రోజులు రోజుల రోజు రోజుల్లో రోజులో రోజులలో రోజున');
  var MONTH = set('months month महीने महीना महीनों माह నెలలు నెలల నెల');
  var WEEK = set('weeks week हफ्ते हफ़्ते सप्ताह వారాలు వారం');

  function rx(s) { return new RegExp(NF(s)); }
  var PER_DAY = [
    '\\b(a|per|each|every)\\s+day\\b', '\\bdaily\\b', '\\/\\s*day\\b',
    'प्रति\\s*दिन', '(^|\\s)रोज', 'हर\\s*दिन', 'दिहाड़ी',
    'రోజుకు', 'రోజుకి', 'రోజూ', 'ప్రతి\\s*రోజు', 'దినసరి'
  ].map(rx);

  // ---------- normalisation + tokens ----------
  function normalize(raw) {
    var s = NF(normalizeDigits(String(raw || ''))).toLowerCase();
    s = s.replace(/(\d),(?=\d)/g, '$1');                 // 20,000 -> 20000
    s = s.replace(/\brs\.?(?=\d)/g, 'rs ');
    s = s.replace(/₹/g, ' ₹ ');
    s = s.replace(/(\d)([^\d\s.])/g, '$1 $2').replace(/([^\d\s.₹])(\d)/g, '$1 $2');   // 600రూపాయలు -> 600 రూపాయలు
    s = s.replace(/[!?,;:"“”'‘’()।॥|]/g, ' ');
    s = s.replace(/[‌‍]/g, '');
    return s.replace(/\s+/g, ' ').trim();
  }

  function longestTeluguPrefix(w) {
    var best = null;
    Object.keys(WORDS).forEach(function (k) {
      if (/[ఀ-౿]/.test(k) && w.length > k.length && w.indexOf(k) === 0 && (!best || k.length > best.length)) best = k;
    });
    return best;
  }

  function tokenize(norm) {
    var out = [], parts = norm.split(' ');
    for (var p = 0; p < parts.length; p++) {
      var w = parts[p].replace(/^\.+|\.+$/g, '');
      if (!w) continue;
      if (/^\d+(\.\d+)?$/.test(w)) { out.push({ w: w, num: { value: parseFloat(w), mult: false }, digit: true }); continue; }
      if (WORDS[w]) { out.push({ w: w, num: WORDS[w] }); continue; }
      // Telugu words written together: ఆరువందలు = ఆరు + వందలు
      var suffix = null;
      for (var s = 0; s < TE_MULT_SUFFIXES.length; s++) {
        var sx = TE_MULT_SUFFIXES[s];
        if (w.length > sx.length && w.slice(-sx.length) === sx && WORDS[w.slice(0, -sx.length)]) { suffix = sx; break; }
      }
      if (suffix) {
        var base = w.slice(0, -suffix.length);
        out.push({ w: base, num: WORDS[base] });
        out.push({ w: suffix, num: WORDS[suffix] });
        continue;
      }
      // పదిరోజులు = పది + రోజులు
      var prefix = longestTeluguPrefix(w);
      if (prefix) {
        var rest = w.slice(prefix.length);
        if (DAY[rest] || MONTH[rest] || WEEK[rest]) {
          out.push({ w: prefix, num: WORDS[prefix] });
          out.push({ w: rest });
          continue;
        }
      }
      out.push({ w: w });
    }
    // "a hundred": 'a' / 'an' only count as one before a multiplier
    for (var i = 0; i < out.length; i++) {
      if ((out[i].w === 'a' || out[i].w === 'an') && out[i + 1] && out[i + 1].num && out[i + 1].num.mult) {
        out[i].num = { value: 1, mult: false };
      }
    }
    return out;
  }

  function near(toks, idx, set_) { return !!toks[idx] && !!set_[toks[idx].w]; }
  function isUnit(tok) { return !!tok && (DAY[tok.w] || MONTH[tok.w] || WEEK[tok.w]); }

  // Groups neighbouring number tokens into one value: "twenty five thousand" -> 25000, "600 10 days" -> 600 and 10.
  function numberGroups(toks) {
    var groups = [], i = 0;
    while (i < toks.length) {
      if (!toks[i].num) { i++; continue; }
      var start = i, total = 0, cur = 0, prevDigit = false, prevMult = false;
      while (i < toks.length) {
        var t = toks[i];
        if (!t.num) break;
        var v = t.num.value;
        if (t.num.mult) {
          if (v === 100) cur = (cur || 1) * 100;
          else { total += (cur || 1) * v; cur = 0; }
          prevMult = true; prevDigit = false;
        } else {
          if (i > start) {
            if (t.digit && (prevDigit || !prevMult)) break;                       // never glue two separate digit numbers
            var fits = cur === 0 || (!t.digit && cur > v && cur % Math.pow(10, String(Math.floor(v)).length) === 0);
            if (!fits) break;
            // "ఆరువందలు పది రోజులు" = 600, then 10 days: a number that sits right before a day/month word starts a new group
            if ((cur >= 100 || total > 0) && isUnit(toks[i + 1])) break;
          }
          cur += v; prevDigit = !!t.digit; prevMult = false;
        }
        i++;
      }
      groups.push({ value: Math.round(total + cur), start: start, end: i - 1 });
    }
    return groups;
  }

  function withTotal(ex) {
    ex.total = ex.amount != null ? (ex.perDay && ex.days ? ex.amount * ex.days : ex.amount) : null;
    return ex;
  }

  function extract(text) {
    var norm = normalize(text), toks = tokenize(norm), groups = numberGroups(toks);
    var amountG = null, daysG = null, used = [], directPerDay = false;

    groups.forEach(function (g) {
      var next = g.end + 1;
      var isCur = near(toks, g.start - 1, CURRENCY) || near(toks, next, CURRENCY);
      if (isCur && !amountG) {
        amountG = g;
        var after = near(toks, next, CURRENCY) ? next + 1 : next;
        if (near(toks, after, DAY)) directPerDay = true;
        return;
      }
      if (!daysG && near(toks, next, DAY) && g.value <= 400) { daysG = g; return; }
      if (!daysG && near(toks, next, WEEK) && g.value <= 60) { daysG = { value: g.value * 7, start: g.start, end: g.end }; return; }
      if (near(toks, next, MONTH)) used.push(g);                                     // months are not tracked, but are never mistaken for the amount
    });

    var amount = null;
    if (amountG) amount = amountG.value;
    else {
      groups.filter(function (g) { return g !== daysG && used.indexOf(g) === -1 && g.value >= 10; })
        .sort(function (a, b) { return b.value - a.value; })
        .slice(0, 1).forEach(function (g) { amount = g.value; });
    }
    var perDay = directPerDay || PER_DAY.some(function (r) { return r.test(norm); });
    return withTotal({ amount: amount, days: daysG ? daysG.value : null, perDay: perDay, text: text });
  }

  // ---------- yes / no ----------
  var YES = ('yes yeah yep yup ok okay agree agreed sure correct right fine done haan han haa ha ji sare sari avunu avnu avuna ' +
    'అవును అవునండి సరే సరి ఓకే అలాగే హా ఒప్పుకుంటున్నాను ఒప్పుకుంటాను हाँ हां हा जी ठीक मंज़ूर मंजूर सहमत बिल्कुल सही').split(' ').map(NF);
  var NO = ('no nope nah not disagree never wrong cancel stop nahi nahin nai kadu ledu vaddu ' +
    'కాదు వద్దు లేదు ఒప్పుకోను తప్పు नहीं नही गलत मत').split(' ').map(NF);

  function has(text, list) {
    var norm = normalize(text), tokens = norm.split(' ').filter(Boolean);
    return list.some(function (w) {
      if (/^[a-z]+$/.test(w)) return tokens.indexOf(w) !== -1;
      return tokens.some(function (t) { return t === w || (w.length >= 3 && t.indexOf(w) === 0); });
    }) || (list === NO && /\bdon ?t\b/.test(norm));
  }
  function isNo(t) { return has(t, NO); }
  function isYes(t) { return has(t, YES) && !isNo(t); }

  var api = { extract: extract, withTotal: withTotal, isYes: isYes, isNo: isNo, normalizeDigits: normalizeDigits, normalize: normalize };
  root.Praman = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
