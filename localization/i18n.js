/* 五行纪 汉化 · 运行时覆盖层引擎（路线 O）
 * 不修改游戏源码，只在 index.html 末尾增加脚本引用。
 * 命中顺序：精确词典 → 手写规则 → 有序骨架模板 → 原样保留（自然降级）。
 * 中英切换入口注入游戏「设置」面板（本文件自行构建，因原版没有设置面板）。
 */
(function () {
  'use strict';

  var LANG_KEY = 'i18n_lang';
  var LANG = (function () {
    try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'zh'; } catch (e) { return 'zh'; }
  })();

  var T = window.I18N_TERMS || {};
  var TL = null;                 // 小写索引
  var TPL = window.I18N_TEMPLATES || [];
  var RULES = window.I18N_RULES || [];
  var BLOCKS = window.I18N_BLOCKS || [];
  var LOG_RULES = window.I18N_LOG_RULES || [];
  var TRAD = window.I18N_CJK || null;

  var ELW = { Wood: '木', Fire: '火', Earth: '土', Metal: '金', Water: '水' };
  var ELX = { Wood: '木系', Fire: '火系', Earth: '土系', Metal: '金系', Water: '水系' };

  var escRe = /[-\/\\^$*+?.()|[\]{}]/g;
  function esc(s) { return s.replace(escRe, '\\$&'); }

  /* ---------- 编译骨架模板 ---------- */
  function compile(en) {
    var parts = en.split(/(<TERM>|<N>)/);
    var re = '^';
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (p === '<TERM>') re += '([\\s\\S]+?)';
      else if (p === '<N>') re += '([0-9][0-9,.]*)';
      else if (p) re += esc(p);
    }
    re += '$';
    return new RegExp(re);
  }
  var COMPILED = [];
  (function () {
    var list = TPL.slice();
    /* 越具体的（字面量越多）越先匹配 */
    list.sort(function (a, b) { return litLen(b[0]) - litLen(a[0]); });
    for (var i = 0; i < list.length; i++) {
      var en = list[i][0], zh = list[i][1];
      var slots = (en.match(/<TERM>|<N>/g) || []).length;
      try { COMPILED.push({ re: compile(en), zh: zh, n: slots }); } catch (e) { }
    }
  })();
  function litLen(s) { return s.replace(/<TERM>|<N>/g, '').length; }

  var CACHE = new Map();
  var OUT = new Set();
  var applying = false;

  function isLatin(s) { return /[A-Za-z]/.test(s); }
  function isCJK(s) { return /[\u3400-\u9fff]/.test(s); }

  function termLookup(s) {
    if (!s) return null;
    if (Object.prototype.hasOwnProperty.call(T, s)) return T[s];
    if (!TL) {
      TL = Object.create(null);
      for (var k in T) { var lk = k.toLowerCase(); if (!(lk in TL)) TL[lk] = T[k]; }
    }
    var l = s.toLowerCase();
    return Object.prototype.hasOwnProperty.call(TL, l) ? TL[l] : null;
  }

  /* 词条后带句号/逗号时也要能命中（成本清单常被切成 "10 Stone."） */
  function termLookupPunct(raw) {
    var t = termLookup(raw);
    if (t !== null) return t;
    var m = /^(.*?)([.,;:!?]+)$/.exec(raw);
    if (m) {
      var t2 = termLookup(m[1]);
      if (t2 !== null) return t2 + m[2].replace(/\./g, '。');
    }
    return null;
  }

  function slotVal(raw, mode, depth) {
    if (mode === 'e') return ELW[raw] || ELX[raw] || termLookup(raw) || raw;
    if (mode === 'E') return ELX[raw] || ELW[raw] || termLookup(raw) || raw;
    var t = termLookupPunct(raw);
    if (t !== null) return t;
    if (depth < 2) { var r2 = translate(raw, depth + 1); if (r2 !== raw) return r2; }
    return raw;
  }

  function fill(zh, caps, depth) {
    return zh.replace(/\{(\d+)(?::([eE]))?\}/g, function (m, idx, mode) {
      var v = caps[+idx];
      return v === undefined ? m : slotVal(v, mode, depth);
    });
  }

  function translate(input, depth) {
    depth = depth || 0;
    if (LANG === 'en') return input;
    if (typeof input !== 'string' || !input) return input;
    if (!isLatin(input)) {
      /* 纯中文里的专名映射（区域副名去重等）—— 必须在 OUT 缓存之前判断 */
      if (TRAD && isCJK(input) && Object.prototype.hasOwnProperty.call(TRAD, input)) return TRAD[input];
      /* 标点等短词条（如成本清单里的 ","） */
      var pt = termLookup(input);
      if (pt !== null) return pt;
      return input;
    }
    if (OUT.has(input)) return input;
    /* 存档串 / base64 一律不动 */
    if (input.length > 24 && /^[A-Za-z0-9+/=]+$/.test(input)) return input;
    var hit = CACHE.get(input);
    if (hit !== undefined) return hit;
    var out = run(input, depth);
    CACHE.set(input, out);
    if (out !== input) OUT.add(out);
    return out;
  }

  function run(input, depth) {
    var exact = termLookup(input);
    if (exact !== null) return exact;
    var exactP = termLookupPunct(input);
    if (exactP !== null && exactP !== input) return exactP;
    /* 规则先就地改写，然后继续走模板链（不要提前 return，否则后续模板全失效） */
    var cur = input;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i];
      r[0].lastIndex = 0;
      if (r[0].test(cur)) { r[0].lastIndex = 0; cur = cur.replace(r[0], r[1]); }
    }
    for (var j = 0; j < COMPILED.length; j++) {
      var c = COMPILED[j];
      var m = c.re.exec(cur);
      if (!m) continue;
      var caps = [];
      for (var k = 1; k < m.length; k++) caps.push(m[k]);
      var res = fill(c.zh, caps, depth);
      if (res && res !== cur) return res;
    }
    if (cur !== input) {
      var ex2 = termLookup(cur);
      if (ex2 !== null) return ex2;
      input = cur;
    }
    /* 兜底：逗号列表（消耗清单、被动清单）逐项翻译后改用顿号 */
    if (input.indexOf(', ') > 0) {
      var parts = input.split(', ');
      if (parts.length > 1 && parts.length <= 6 && depth < 3) {
        var outs = [], all = true;
        for (var pi = 0; pi < parts.length; pi++) {
          var o = translate(parts[pi], depth + 1);
          outs.push(o);
          if (o === parts[pi]) all = false;
        }
        if (all) return outs.join('、');
      }
    }
    return input;
  }

  /* ---------- DOM 翻译 ---------- */
  function trimSplit(s) {
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
    return m ? [m[1], m[2], m[3]] : ['', s, ''];
  }

  /* 装备摘要里的 "(Tier 5 +3, 17.3%)" / "(Tier 5 +3 + Tier 5 +3 stacking ...)" 注释 */
  var NOTE_A = /^ \(Tier (\d+)(?: \+(\d+))?, ([\d.]+)%\)$/;
  var NOTE_B = /^ \(Tier (\d+)(?: \+(\d+))? \+ Tier (\d+)(?: \+(\d+))? stacking ([\d.]+)% \+ ([\d.]+)%\)$/;
  function trNote(s) {
    var m = NOTE_B.exec(s);
    if (m) return '（' + m[1] + ' 阶' + (m[2] ? ' +' + m[2] : '') + ' 与 ' + m[3] + ' 阶' + (m[4] ? ' +' + m[4] : '') + ' 叠加 ' + m[5] + '% + ' + m[6] + '%）';
    m = NOTE_A.exec(s);
    if (m) return '（' + m[1] + ' 阶' + (m[2] ? ' +' + m[2] : '') + '，' + m[3] + '%）';
    return null;
  }
  function trEqWeapon(s) {
    return s.replace(/Weapon Passive \((\w+)\):/, function (m, e) {
      return '武器被动（' + (ELX[e] || ELW[e] || e) + '）：';
    });
  }
  function trEqNode(node, text) {
    if (!/ \(Tier [^)]*\)$/.test(text) && !/^Weapon Passive \(/.test(text)) return null;
    var core = text, note = '';
    var m = / \(Tier [^)]*\)$/.exec(core);
    if (m) { note = m[0]; core = core.slice(0, core.length - note.length); }
    var pre = '';
    var pm = /^Weapon Passive \((\w+)\): ?/.exec(core);
    if (pm) {
      pre = '武器被动（' + (ELX[pm[1]] || ELW[pm[1]] || pm[1]) + '）：';
      core = core.slice(pm[0].length);
    }
    var body;
    /* v0.1.7 共鸣被动串：· Matching Weapons N/N (a, b, c) —— 括号内列表逐项翻译 */
    var mw = /^· Matching Weapons (\d+)\/(\d+) \(([\s\S]*)\)$/.exec(core);
    if (mw) {
      var inner = mw[3].split(', ').map(function (x) { return translate(x); }).join('、');
      body = '· 匹配武器 ' + mw[1] + '/' + mw[2] + '（' + inner + '）';
    } else {
      body = core.indexOf(', ') > 0
        ? core.split(', ').map(function (x) { return translate(x); }).join('、')
        : translate(core);
    }
    var out = pre + body;
    if (note) {
      var n = trNote(note);
      out = (n === null) ? translate(text) : out + n;
    }
    return out;
  }

  function trText(node) {
    if (!node || node.nodeType !== 3) return;
    var p = node.parentElement;
    if (p && p.closest('script,style,noscript,template,[data-i18n-ui]')) return;
    var t = node.nodeValue;
    if (!t) return;
    /* 区域卡右上角的繁体副名：中文层里不重复显示（按选择器精确处理，避免误伤同名正文） */
    if (LANG !== 'en' && p && p.matches && p.matches('.ah > .cn')) { node.nodeValue = ''; return; }
    if (LANG !== 'en' && p && p.closest('#eqsum') && isLatin(t)) {
      var q0 = trimSplit(t);
      var o0 = trEqNode(node, q0[1]);
      if (o0 && o0 !== q0[1]) { node.nodeValue = rejoin(o0, q0[0], q0[2]); return; }
    }
    var q = trimSplit(t);
    var core = q[1];
    if (!core) return;
    var out = translate(core.replace(/&amp;/g, '&'));
    if (out !== core) {
      var lead = q[0];
      if (lead && /[，。、；：）】」》]$/.test(prevChar(node))) lead = '';
      node.nodeValue = rejoin(out, lead, q[2]);
    }
  }

  /* 前一个兄弟文本的结尾字符（用于判断是否该吃掉行首空格） */
  function prevChar(node) {
    var p = node.previousSibling, hops = 0;
    while (p && hops < 4) {
      var s = (p.nodeType === 3 ? p.nodeValue : (p.textContent || ''));
      s = (s || '').replace(/\s+$/, '');
      if (s) return s.charAt(s.length - 1);
      p = p.previousSibling; hops++;
    }
    return '';
  }

  /* 中文标点自带空隙，去掉译文两端多余的空格/换行 */
  function rejoin(out, lead, trail) {
    if (/^[（【「《，。、；：）】」》]/.test(out)) lead = '';
    if (/[：、，。；！？）】」》]$/.test(out)) trail = '';
    return lead + out + trail;
  }

  function trAttrs(el) {
    if (el.closest && el.closest('[data-i18n-ui]')) return;
    var attrs = ['title', 'placeholder', 'alt', 'aria-label'];
    for (var i = 0; i < attrs.length; i++) {
      var v = el.getAttribute(attrs[i]);
      if (!v || !isLatin(v)) continue;
      var out = translate(v);
      if (out !== v) el.setAttribute(attrs[i], out);
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { trText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.closest && root.closest('script,style,noscript,template')) return;
    applyBlocks(root);            /* 先整块重排，再逐节点补译 */
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) trText(n);
    if (root.querySelectorAll) {
      var els = root.querySelectorAll('[title],[placeholder],[alt],[aria-label]');
      for (var i = 0; i < els.length; i++) trAttrs(els[i]);
      applyBlocks(root);
      fixChips(root);
      tidySpaces(root);
    }
    if (root.hasAttribute && root.hasAttribute('title')) trAttrs(root);
  }

  /* 全角括号前不该有空格：清掉纯空白的文本节点 */
  function tidySpaces(root) {
    if (LANG === 'en' || !root.querySelectorAll) return;
    var els = root.querySelectorAll('.lack,.ln,.fl,.ts,.small,.eff,.dis');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var t = (el.textContent || '').trim();
      if (!t || !/^[（【「《]/.test(t)) continue;
      var prev = el.previousSibling;
      if (prev && prev.nodeType === 3 && !prev.nodeValue.trim()) prev.nodeValue = '';
    }
  }

  /* ---------- 整块长文本（被 <b> 拆散、需重排语序的段落） ---------- */
  var BLOCK_SEL = '.small,.asub,.fl,.ln,.ts,h4,div';
  function applyBlocks(root) {
    if (LANG === 'en' || !BLOCKS.length || !root.querySelectorAll) return;
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest && el.closest('[data-i18n-ui]')) continue;
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt.length < 40 || !isLatin(txt)) continue;
      for (var j = 0; j < BLOCKS.length; j++) {
        var m = BLOCKS[j][0].exec(txt);
        if (!m) continue;
        var rep = BLOCKS[j][1];
        if (typeof rep === 'function') { rep = rep.apply(null, m); }
        else { rep = rep.replace(/\$(\d+)/g, function (s, n) { return m[+n] === undefined ? '' : m[+n]; }); }
        el.innerHTML = rep;
        break;
      }
    }
  }

  /* 对 HTML 片段逐文本段翻译（保留标签） */
  function trHTML(html) {
    if (LANG === 'en' || typeof html !== 'string' || !isLatin(html)) return html;
    var d = document.createElement('div');
    d.innerHTML = html;
    walk(d);
    return d.innerHTML;
  }

  /* 五行筛选按钮：原版写的是 “Wood 木”，中文层只留单字，避免与“木材”混淆 */
  var EL_ZH = { Wood: '木', Fire: '火', Earth: '土', Metal: '金', Water: '水' };
  function fixChips(root) {
    if (LANG === 'en' || !root.querySelectorAll) return;
    var btns = root.querySelectorAll('[data-action="wsel"]');
    for (var i = 0; i < btns.length; i++) {
      var t = (btns[i].textContent || '').trim();
      if (!t) continue;
      var k = t.split(' ')[0];
      if (EL_ZH[k] && btns[i].textContent !== EL_ZH[k]) btns[i].textContent = EL_ZH[k];
    }
  }

  /* ---------- 观察者：只在变化的子树里翻译 ---------- */
  function flushRecords(records) {
    if (LANG === 'en') return;
    if (applying) return;
    applying = true;
    try {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'characterData') { trText(r.target); continue; }
        var added = r.addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 3) trText(n);
          else if (n.nodeType === 1) walk(n);
        }
      }
    } finally { applying = false; }
  }

  /* ---------- 设置面板（中英切换唯一入口） ---------- */
  var S = {
    zh: { gear: '⚙ 设置', title: '设置', lang: '语言', ver: '版本', back: '返回游戏', note: '汉化：五行纪 中文层' },
    en: { gear: '⚙ Settings', title: 'Settings', lang: 'Language', ver: 'Version', back: 'Back to game', note: 'Chinese layer by community' }
  };

  function closePanel() {
    var p = document.getElementById('i18n-panel');
    if (p) p.remove();
  }

  function openPanel() {
    if (document.getElementById('i18n-panel')) { closePanel(); return; }
    var L = S[LANG] || S.zh;
    var wrap = document.createElement('div');
    wrap.id = 'i18n-panel';
    wrap.setAttribute('data-i18n-ui', 'panel');
    wrap.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:9999;display:flex;align-items:center;justify-content:center';
    var box = document.createElement('div');
    box.style.cssText = 'background:var(--card,#ece5d5);color:var(--ink,#2b2520);border:1px solid var(--line,#2b2520);padding:16px 18px;min-width:280px;font-family:var(--sans,system-ui,sans-serif);font-size:13px;box-shadow:0 6px 24px rgba(0,0,0,.25)';
    var h = document.createElement('div');
    h.style.cssText = 'font-family:var(--serif,serif);font-size:19px;font-weight:700;margin-bottom:10px;border-bottom:1px solid var(--line,#2b2520);padding-bottom:5px';
    h.textContent = L.title;
    box.appendChild(h);

    var row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:8px;margin:8px 0';
    var lab = document.createElement('span');
    lab.textContent = L.lang + ' / Language：';
    row.appendChild(lab);
    [['中文', 'zh'], ['English', 'en']].forEach(function (it) {
      var b = document.createElement('button');
      b.className = 'btn';
      b.type = 'button';
      b.textContent = it[0];
      b.disabled = LANG === it[1];
      b.style.cssText = 'font-family:var(--serif,serif);font-size:14px;padding:3px 12px;border:1px solid var(--line,#2b2520);background:var(--bg,#f6f2e9);color:var(--ink,#2b2520);cursor:pointer' + (LANG === it[1] ? ';opacity:.45' : '');
      b.onclick = function () {
        try { localStorage.setItem(LANG_KEY, it[1]); } catch (e) { }
        location.reload();
      };
      row.appendChild(b);
    });
    box.appendChild(row);

    var ver = document.createElement('div');
    ver.style.cssText = 'font-size:11.5px;color:var(--mut,#7a6f60);margin:6px 0 2px';
    var vt = document.getElementById('verTag');
    ver.textContent = L.ver + ' ' + ((vt && vt.textContent) || 'v0.1.5') + ' · ' + L.note;
    box.appendChild(ver);

    var close = document.createElement('button');
    close.className = 'btn';
    close.type = 'button';
    close.textContent = L.back;
    close.style.cssText = 'margin-top:12px;font-family:var(--serif,serif);font-size:14px;padding:4px 14px;border:1px solid var(--line,#2b2520);background:var(--bg,#f6f2e9);color:var(--ink,#2b2520);cursor:pointer';
    close.onclick = closePanel;
    box.appendChild(close);

    wrap.appendChild(box);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closePanel(); });
    document.body.appendChild(wrap);
  }

  function mountGear() {
    if (document.querySelector('[data-i18n-ui="gear"]')) return;
    var header = document.querySelector('header');
    if (!header) return;
    var b = document.createElement('button');
    b.className = 'btn';
    b.type = 'button';
    b.setAttribute('data-i18n-ui', 'gear');
    b.textContent = (S[LANG] || S.zh).gear;
    b.title = LANG === 'en' ? 'Language' : '切换语言';
    b.style.cssText = 'font-family:var(--serif,serif)';
    b.onclick = openPanel;
    var anchor = document.getElementById('darkBtn1');
    if (anchor && anchor.parentElement === header) header.insertBefore(b, anchor);
    else header.appendChild(b);
  }

  /* ---------- 挂钩：tooltip / 弹窗 / 日志 ---------- */
  function hookGame() {
    if (typeof window.tip === 'function' && !window.tip.__i18n) {
      var ot = window.tip;
      var nt = function (k) { return trHTML(ot(k)); };
      nt.__i18n = 1;
      window.tip = nt;
    }
    if (typeof window.modalBody === 'function' && !window.modalBody.__i18n) {
      var om = window.modalBody;
      var nm = function () { return trHTML(om.apply(this, arguments)); };
      nm.__i18n = 1;
      window.modalBody = nm;
    }
    if (typeof window.appendLog === 'function' && !window.appendLog.__i18n) {
      var oa = window.appendLog;
      var na = function (e, top) {
        if (LANG !== 'en' && e && typeof e.msg === 'string') {
          var msg = e.msg;
          var tr = trLog(msg);
          if (tr !== msg) { var copy = {}; for (var k in e) copy[k] = e[k]; copy.msg = tr; e = copy; }
        }
        return oa(e, top);
      };
      na.__i18n = 1;
      window.appendLog = na;
    }
  }

  function trLog(html) {
    if (LANG === 'en' || !html || !isLatin(html)) return html;
    for (var i = 0; i < LOG_RULES.length; i++) {
      var r = LOG_RULES[i];
      if (r[0].test(html)) return html.replace(r[0], r[1]);
    }
    return trHTML(html);
  }

  /* ---------- 启动 ---------- */
  function replayLog() {
    if (LANG === 'en') return;
    var el = document.getElementById('log');
    if (!el) return;
    var spans = el.querySelectorAll('div > span:last-child');
    for (var i = 0; i < spans.length; i++) {
      var h = spans[i].innerHTML;
      var t = trLog(h);
      if (t !== h) spans[i].innerHTML = t;
    }
  }

  function boot() {
    if (LANG !== 'en') {
      if (document.title) document.title = translate(document.title);
      var tt = document.querySelector('title');
      if (tt) tt.textContent = '五行纪';
    } else {
      var tt2 = document.querySelector('title');
      if (tt2) tt2.textContent = 'Chronicle of the Five Elements';
    }
    mountGear();
    hookGame();
    window.__I18N_T = translate;
    if (LANG !== 'en') {
      var lg = document.querySelector('.logo span');
      if (lg) lg.textContent = '';
    }
    if (LANG !== 'en') {
      replayLog();
      walk(document.body);
      var ob = new MutationObserver(function (recs) { flushRecords(recs); });
      ob.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    window.I18N = {
      lang: LANG, translate: translate, trHTML: trHTML, trLog: trLog,
      dict: T, blocks: BLOCKS, tpl: COMPILED, rules: RULES,
      probe: function (s) {
        var hits = [];
        for (var i = 0; i < COMPILED.length; i++) {
          if (COMPILED[i].re.test(s)) hits.push({ i: i, zh: COMPILED[i].zh });
        }
        return hits.slice(0, 4);
      },
      flush: function () { walk(document.body); },
      setLang: function (l) { try { localStorage.setItem(LANG_KEY, l === 'en' ? 'en' : 'zh'); } catch (e) { } location.reload(); }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
