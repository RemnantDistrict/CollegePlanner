// The only React in the app: a small flashcard deck (plain React.createElement, no build step).
(function () {
  const h = React.createElement;
  const T = (k, v) => (window.tr ? window.tr(k, v) : k);   // translations (i18n.js)
  let root = null, mountedEl = null;

  function Flashcards({ cards }) {
    const [i, setI] = React.useState(0);
    const [flipped, setFlipped] = React.useState(false);
    const [known, setKnown] = React.useState([]);   // ids of cards marked "Got it"

    if (!cards.length) return h('p', { className: 'muted empty' }, T('No cards yet. Add your first one below.'));

    const idx = Math.min(i, cards.length - 1);   // stays valid if you delete cards
    const card = cards[idx];
    const gotCount = known.filter((id) => cards.some((c) => c.id === id)).length;

    function next(gotIt) {
      if (gotIt && !known.includes(card.id)) setKnown([...known, card.id]);
      setFlipped(false);
      setI((idx + 1) % cards.length);
    }

    return h('div', { className: 'fc' },
      h('p', { className: 'muted' }, T('Card {i} of {n} · Got it: {k}', { i: idx + 1, n: cards.length, k: gotCount })),
      h('button', { className: 'card' + (flipped ? ' flip' : ''), onClick: () => setFlipped(!flipped) },
        flipped ? card.a : card.q),
      h('div', { className: 'row' },
        h('button', { className: 'btn ghost', onClick: () => next(false) }, T('Again')),
        h('button', { className: 'btn', onClick: () => next(true) }, T('Got it'))));
  }

  // deckKey = the selected subject. A new key makes React start a fresh deck (position and "Got it" reset).
  window.mountFlashcards = (el, cards, deckKey) => {
    if (!root || mountedEl !== el) {
      if (root) root.unmount();
      root = ReactDOM.createRoot(el);
      mountedEl = el;
    }
    root.render(h(Flashcards, { cards, key: deckKey }));
  };
})();
