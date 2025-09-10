// ==UserScript==
// @name        change-plab-tab-title
// @match       *://pornolab.*/forum/tracker.php*
// @grant       none
// @version     1.1
// @author      MrArgparse
// @description 2025-09-10
// ==/UserScript==

(function() {
  const searchInput = document.querySelector('#title-search');
  let tabTitle = searchInput?.value.trim();

  if (!tabTitle) {
    const pnInput = document.querySelector('input[name="pn"]');
    tabTitle = pnInput?.value.trim();
  }

  if (tabTitle) {
    document.title = tabTitle;
  }
})();
