/* ===== APPEARANCE ===== */
// keep appearance separate from academic data and apply it before the first paint
window.PlannerTheme = (() => {
  const key = 'nus-acad-planner-v1:theme';
  const valid = value => ['system', 'light', 'dark'].includes(value);
  let choice = 'system';
  try { const saved = localStorage.getItem(key); if (valid(saved)) choice = saved; } catch (_) {}
  const apply = () => {
    if (choice === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', choice);
  };
  apply();
  return {
    current: () => choice,
    bind(select, status) {
      select.value = choice;
      select.onchange = () => {
        if (!valid(select.value)) return;
        choice = select.value;
        apply();
        try {
          localStorage.setItem(key, choice);
          status.textContent = 'Appearance saved for this browser.';
        } catch (_) {
          status.textContent = 'Appearance applied for this visit. Browser storage is unavailable, so it cannot be remembered.';
        }
      };
    }
  };
})();
/* ===== END APPEARANCE ===== */
