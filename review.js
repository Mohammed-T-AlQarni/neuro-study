/* Shared review deck: every module adds the questions you get wrong; study.html brings them back on a spaced schedule (Leitner boxes). Stored on this device only. */
window.NSR = (() => {
  const KEY = 'ns:review', DAY = 864e5, GAP = [0, 1, 3, 7, 16, 35];
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const store = a => { try { localStorage.setItem(KEY, JSON.stringify(a.slice(0, 400))); } catch (e) {} };
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'r' + (h >>> 0).toString(36); };
  return {
    add({m, q, a, why}) {
      if (!q || !a) return;
      const all = load(), id = hash(m + '|' + q), now = Date.now(), old = all.find(x => x.id === id);
      if (old) { old.box = 0; old.due = now; old.lapses = (old.lapses || 0) + 1; old.a = a; old.why = why || old.why; }
      else all.unshift({id, m, q, a, why: why || '', box: 0, due: now, added: now, lapses: 1});
      store(all);
    },
    list: load,
    due() { const now = Date.now(); return load().filter(x => x.due <= now).sort((a, b) => a.due - b.due); },
    grade(id, ok) {
      const all = load(), x = all.find(y => y.id === id); if (!x) return;
      x.box = ok ? Math.min(GAP.length - 1, x.box + 1) : 0; x.due = Date.now() + GAP[x.box] * DAY; if (!ok) x.lapses = (x.lapses || 0) + 1;
      store(all);
    },
    remove(id) { store(load().filter(x => x.id !== id)); },
    clear() { store([]); },
    GAP,
  };
})();
