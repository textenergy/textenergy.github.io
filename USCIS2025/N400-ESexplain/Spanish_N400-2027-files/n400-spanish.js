document.querySelectorAll('.screenshot-wrap img').forEach(function(img) {
  img.addEventListener('click', function() { this.classList.toggle('expanded'); });
});
(function() {
  var box = document.getElementById('toggle-status');
  if (!box) return;
  var on = true;
  try { on = localStorage.getItem('n400-show-status') !== '0'; } catch (e) {}
  box.checked = on;
  document.body.classList.toggle('hide-status', !on);
  box.addEventListener('change', function() {
    document.body.classList.toggle('hide-status', !box.checked);
    try { localStorage.setItem('n400-show-status', box.checked ? '1' : '0'); } catch (e) {}
  });
})();
