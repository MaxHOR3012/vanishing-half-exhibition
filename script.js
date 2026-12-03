// Identity map: show both twins, only Desiree or only Stella
const map = document.querySelector('.idmap');
const buttons = document.querySelectorAll('.toggle button');
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    map.dataset.view = btn.dataset.show;
  });
});
