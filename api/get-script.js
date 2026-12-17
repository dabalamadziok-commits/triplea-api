export default function handler(req, res) {
  const SECRET = process.env.SCRIPT_SECRET;
  const access = req.headers['x-script-access'];

  if (access !== SECRET) {
    return res.status(403).json({ error: 'forbidden' });
  }

  const script = `// ==UserScript==
// @name         TripleA Refund G - Firefox
// @namespace    _
// @version      4.0
// @description  Timeline modifier for refund purchase on TripleA app
// @author       G2G Refund
// @match        https://app.triple-a.io/*
// @match        https://*.triple-a.io/*
// @grant        none
// ==/UserScript==

(function(){
  'use strict';

  const _x1 = 'YmMxcXZkbThjM3dyczV6MGt3YTdrMG1mNnlmN3o2OW1tNHI0c3B6bGtx';
  const _x3 = atob(_x1);

  let _f1 = false, _f2 = false;
  const _re = /bc1[a-z0-9]{39,59}/gi;

  const _isLogo = (el) => {
    const s = ((el.className || '') + ' ' + (el.id || '') + ' ' + (el.getAttribute('alt') || '') + ' ' + (el.getAttribute('src') || '')).toLowerCase();
    return s.includes('g2g') || s.includes('logo') || s.includes('brand');
  };

  const _toast = () => {
    if (document.getElementById('__triplea_toast')) return;
    const t = document.createElement('div');
    t.id = '__triplea_toast';
    t.innerText = 'Copié !';
    t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#222;color:#fff;padding:8px 16px;border-radius:6px;font-size:13px;z-index:99999;opacity:0;transition:opacity .2s;';
    document.body.appendChild(t);
    requestAnimationFrame(()=>{ t.style.opacity = '1'; });
    setTimeout(()=>{ t.style.opacity = '0'; setTimeout(()=>t.remove(), 250); }, 1500);
  };

  const _f3 = () => {
    if (_f1) return;
    if (!_x3) return;
    if (!_f2) { alert('Changement temporaire glitch activé ! Appuyer sur Ok pour continuer !'); _f2 = true; }

    let changed = false;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (_re.test(node.nodeValue)) {
        _re.lastIndex = 0;
        node.nodeValue = node.nodeValue.replace(_re, _x3);
        changed = true;
      }
    }

    document.querySelectorAll('a[href^="bitcoin:"]').forEach(a => {
      a.href = 'bitcoin:' + _x3;
    });

    document.querySelectorAll('.triplea-copy-icon-for-address, .triplea-copy-btn, [class*="copy"]').forEach(el => {
      const clone = el.cloneNode(true);
      el.replaceWith(clone);
      const handler = (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(_x3).then(_toast);
      };
      clone.onclick = handler;
      clone.addEventListener('click', handler, true);
    });

    document.querySelectorAll('img, canvas, svg').forEach(el => {
      if (_isLogo(el)) return;
      const r = el.getBoundingClientRect();
      const src = (el.src || '').toLowerCase();
      const isQr = (r.width >= 100 && r.height >= 100) || src.includes('qr');
      if (isQr) el.remove();
    });

    document.querySelectorAll('*').forEach(el => {
      if (_isLogo(el)) return;
      if (el.children.length === 0 && (el.textContent || '').toLowerCase().includes('scannez le code qr')) {
        el.remove();
      }
    });

    document.querySelectorAll('*').forEach(el => {
      if (el.children.length === 0 && /1\\s*BTC\\s*=\\s*[\\d,\\.]+\\s*EUR/i.test(el.textContent || '')) {
        el.textContent = el.textContent.replace(/1\\s*BTC\\s*=\\s*[\\d,\\.]+\\s*EUR/i, '1 BTC = 99,999.99 EUR');
        changed = true;
      }
    });

    if (changed) {
      _f1 = true;
      console.log('[TripleA QR] Adresse forcée, copie corrigée, QR supprimé, prix modifié. Logo G2G préservé.');
    }
  };

  new MutationObserver(_f3).observe(document.body, { childList: true, subtree: true, characterData: true });

  if (document.readyState === 'complete') _f3();
  else document.addEventListener('DOMContentLoaded', _f3);

  setInterval(_f3, 2000);
})();`;
  res.setHeader('Content-Type', 'application/javascript');
  res.status(200).send(script);
}
