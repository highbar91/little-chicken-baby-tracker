{
  const $ = id => document.getElementById(id);
  const slider = $('slider'), last = STAGES.length - 1;
  slider.max = last;

  const title = s => s.week === 1 ? 'Weeks 1 and 2' : `Week ${s.week}`;
  const round = (x, d) => +x.toFixed(d);
  const len = s => s.mm < 10 ? `${s.mm} mm` : `${round(s.mm / 10, 1)} cm`;
  const inches = s => s.mm < 1 ? 'smaller than a pinhead' : s.mm < 10 ? `${round(s.mm / 25.4, 2)} in` : `${round(s.mm / 25.4, 1)} in`;
  const kilos = s => s.g < 1000 ? `${s.g} g` : `${round(s.g / 1000, 1)} kg`;
  const pounds = s => s.g < 454 ? `${round(s.g / 28.35, 1)} oz` : `${round(s.g / 453.6, 1)} lb`;
  const est = on => on ? ' est.' : '';
  const fact = (name, big, small) => `<div><dt>${name}</dt><dd>${big}<small>${small}</small></dd></div>`;

  // Month labels sit under the first stop of each month.
  const marks = STAGES.map((s, i) => STAGES.findIndex(t => t.month === s.month) === i ? [s.month, i] : null).filter(Boolean);
  const drawMonths = () => {
    const narrow = $('months').clientWidth < 420;
    $('months').innerHTML = marks.map(([m, i]) => `<span style="left:${i / last * 100}%">${narrow || m > 1 ? m : 'Month 1'}</span>`).join('');
  };
  new ResizeObserver(drawMonths).observe($('months'));

  $('list').innerHTML = STAGES.map((s, i) => `<li><button type="button" data-i="${i}"><svg viewBox="0 0 400 400" aria-hidden="true">${ART[s.art]()}</svg><span><span class="food">${s.food[0].toUpperCase() + s.food.slice(1)}</span><span class="meta">${title(s)}${s.mm ? `, ${len(s)}` : ''}${s.g ? `, ${pounds(s)}` : ''}</span></span></button></li>`).join('');

  const show = i => {
    const s = STAGES[i];
    slider.value = i;
    slider.style.setProperty('--p', `calc(19px + (100% - 38px) * ${i / last})`);
    slider.setAttribute('aria-valuetext', `${title(s)}, ${s.food}`);
    $('when').textContent = `${title(s)}, month ${s.month}`;
    $('size').textContent = s.mm ? `Your baby is the size of ${s.food}` : 'Your baby is still an empty plate';
    $('art').innerHTML = ART[s.art]();
    $('art').setAttribute('aria-label', `Drawing of ${s.food}`);
    $('zoom').hidden = !s.zoom;
    $('facts').innerHTML = !s.mm ? '' :
      fact('Head to bottom', len(s) + est(s.est), inches(s)) +
      (s.toe ? fact('Head to toe', `${s.toe} cm`, `${round(s.toe / 2.54, 1)} in`) : '') +
      (s.g ? fact('Weight', kilos(s) + est(s.est && !s.estLen), pounds(s)) : '');
    $('line').textContent = s.line;
    $('why').textContent = s.why;
    $('prev').disabled = i === 0;
    $('next').disabled = i === last;
    document.querySelectorAll('#list button').forEach((b, j) => b.setAttribute('aria-current', j === i));
    const f = document.querySelector('.stage');
    f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop');
  };
  const go = i => {
    i = Math.max(0, Math.min(last, i));
    show(i);
    try { history.replaceState(null, '', `#week-${STAGES[i].week}`); } catch { }
  };
  // Links such as #week-20 open that stage. The page starts on the nugget.
  const fromHash = () => STAGES.findIndex(s => `#week-${s.week}` === location.hash);

  slider.addEventListener('input', () => go(+slider.value));
  $('prev').addEventListener('click', () => go(+slider.value - 1));
  $('next').addEventListener('click', () => go(+slider.value + 1));
  $('list').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { go(+b.dataset.i); scrollTo({ top: 0 }); }
  });
  addEventListener('hashchange', () => { if (fromHash() >= 0) show(fromHash()); });
  const start = fromHash();
  show(start >= 0 ? start : STAGES.findIndex(s => s.art === 'nugget'));
}
