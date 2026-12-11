document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('toggleSwitch');
  const statusText = document.getElementById('statusText');

  function updateUI(enabled) {
    toggle.checked = enabled;
    statusText.textContent = enabled ? '已开启' : '已关闭（显示英文原版）';
  }

  chrome.storage.local.get({ enabled: true }, (res) => {
    updateUI(res.enabled);
  });

  toggle.addEventListener('change', () => {
    const enabled = toggle.checked;
    chrome.storage.local.set({ enabled }, () => {
      updateUI(enabled);
    });
  });
});
