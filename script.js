(() => {
  // Palette preview: delete the .palette block in index.html once a palette is chosen,
  // and set data-theme on <html> to "ivory", "maroon" or "blush".
  const buttons = document.querySelectorAll('.palette button');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    document.documentElement.dataset.theme = btn.dataset.theme;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  }));

  const audio = document.getElementById('musicTrack');
  const soundButton = document.getElementById('sound');
  let started = false;
  // No music file bundled: hide the button until assets/soft-shehnai.mp3 exists.
  audio.addEventListener('error', () => { soundButton.hidden = true; });
  async function play() {
    try { await audio.play(); started = true; soundButton.classList.add('playing'); }
    catch (_) { started = false; }
  }
  // Browsers generally require a visitor gesture before audible playback.
  document.addEventListener('pointerdown', () => { if (!started && !soundButton.hidden) play(); }, {once:true});
  soundButton.addEventListener('click', async () => {
    if (audio.paused) await play();
    else { audio.pause(); started = false; soundButton.classList.remove('playing'); }
  });

  const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll('.section,.moment-card,.ritual-track article,.venue-layout').forEach(el => { el.classList.add('reveal'); io.observe(el); });
})();
