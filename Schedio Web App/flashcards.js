// The only React in the app: a small flashcard deck (plain React.createElement, no build step).
(function () {
  const h = React.createElement;
  let root = null, mountedEl = null;

  function Flashcards({ cards }) {
    const [i, setI] = React.useState(0);
    const [flipped, setFlipped] = React.useState(false);
    const [known, setKnown] = React.useState([]);   // ids of cards marked "Got it"

    if (!cards.length) return h('p', { className: 'muted empty' }, 'No cards yet. Add your first one below.');

    const idx = Math.min(i, cards.length - 1);   // stays valid if you delete cards
    const card = cards[idx];
    const gotCount = known.filter((id) => cards.some((c) => c.id === id)).length;

    function next(gotIt) {
      if (gotIt && !known.includes(card.id)) setKnown([...known, card.id]);
      setFlipped(false);
      setI((idx + 1) % cards.length);
    }

    return h('div', { className: 'fc' },
      h('p', { className: 'muted' }, `Card ${idx + 1} of ${cards.length} · Got it: ${gotCount}`),
      h('button', { className: 'card' + (flipped ? ' flip' : ''), onClick: () => setFlipped(!flipped) },
        flipped ? card.a : card.q),
      h('div', { className: 'row' },
        h('button', { className: 'btn ghost', onClick: () => next(false) }, 'Again'),
        h('button', { className: 'btn', onClick: () => next(true) }, 'Got it')));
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