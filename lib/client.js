window.__ModuleLoader__.load({
  id: "sidebar-tidy",
  factory: (require) => {
    "use strict";
    const CSS_ID = "sidebar-tidy-style";
    /*
     * Keep the session region above the plugin row, and cap the plugin row
     * so a long plugin list cannot push the session list off screen.
     * DOM order is untouched: every plugin still registers and works; only
     * rendering position changes. Flex order reflow is disabled in the
     * collapsed rail state, which stays exactly as before.
     */
    const CSS = `
.hHd-Xa_root:not(.hHd-Xa_collapsed){overflow-y:auto;overscroll-behavior:contain}
.hHd-Xa_root:not(.hHd-Xa_collapsed) > .hHd-Xa_regionArea{order:0;flex:1 0 0;min-height:200px}
.hHd-Xa_root:not(.hHd-Xa_collapsed) > .hHd-Xa_panelList{order:1;flex:0 1 auto;min-height:88px;max-height:32vh;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
.hHd-Xa_root:not(.hHd-Xa_collapsed) > .hHd-Xa_footArea{order:2}
`;
    function ensureStyle() {
      if (typeof document === "undefined") return;
      let el = document.getElementById(CSS_ID);
      if (el === null) {
        el = document.createElement("style");
        el.id = CSS_ID;
        document.head.appendChild(el);
      }
      el.textContent = CSS;
    }
    ensureStyle();
    const inject = [];
    function apply() {
      ensureStyle();
    }
    return { inject, apply };
  }
});
