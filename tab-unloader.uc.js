// ==UserScript==
// @name         Zen Tab Unloader Shortcut
// @description  Unload the current tab with a configurable keyboard shortcut, using Zen's native unload.
// @include      chrome://browser/content/browser.xhtml
// ==/UserScript==

(function () {
    "use strict";

    const PREF = "mod.zen-tab-unloader-shortcut.shortcut";
    const DEFAULT_SHORTCUT = "Accel+Shift+U";

    const isMac =
        (typeof AppConstants !== "undefined" && AppConstants.platform === "macosx") ||
        navigator.platform.toLowerCase().includes("mac");

    // turns "Accel+Shift+U" into { ctrl, shift, alt, meta, key }.
    // "Accel" means Cmd on macOS and Ctrl elsewhere.
    function parseShortcut(str) {
        const parts = String(str || "")
            .split("+")
            .map((p) => p.trim().toLowerCase())
            .filter(Boolean);

        const s = { ctrl: false, shift: false, alt: false, meta: false, key: "" };
        for (const p of parts) {
            if (p === "accel") isMac ? (s.meta = true) : (s.ctrl = true);
            else if (p === "ctrl" || p === "control") s.ctrl = true;
            else if (p === "shift") s.shift = true;
            else if (p === "alt" || p === "option" || p === "opt") s.alt = true;
            else if (p === "meta" || p === "cmd" || p === "command" || p === "super" || p === "win") s.meta = true;
            else s.key = p.length === 1 ? p.toUpperCase() : p; // e.g. "U", "f5", "arrowleft"
        }
        return s;
    }

    // needs a key and at least one of Ctrl/Alt/Meta, so plain typing is never captured.
    function isUsable(s) { return !!s.key && (s.ctrl || s.alt || s.meta); }

    function getShortcut() {
        let raw = DEFAULT_SHORTCUT;
        try { raw = Services.prefs.getStringPref(PREF, DEFAULT_SHORTCUT) || DEFAULT_SHORTCUT; }
        catch (_) { }
        const s = parseShortcut(raw);
        return isUsable(s) ? s : parseShortcut(DEFAULT_SHORTCUT);
    }

    // uses the physical key (e.code) for letters and digits, so Shift/Alt on macOS or a different keyboard layout 
    // doesn't change which key matches.
    function eventKey(e) {
        if (/^Key[A-Z]$/.test(e.code)) return e.code.slice(3);
        if (/^Digit[0-9]$/.test(e.code)) return e.code.slice(5);
        return e.key.length === 1 ? e.key.toUpperCase() : e.key.toLowerCase();
    }

    function matches(e, s) {
        return (
            e.ctrlKey === s.ctrl &&
            e.shiftKey === s.shift &&
            e.altKey === s.alt &&
            e.metaKey === s.meta &&
            eventKey(e) === s.key
        );
    }

    if (window._unloadTabHandler) window.removeEventListener("keydown", window._unloadTabHandler, true);


    window._unloadTabHandler = function (e) {
        if (e.repeat || !matches(e, getShortcut())) return;

        e.preventDefault();
        e.stopPropagation();

        const tab = gBrowser.selectedTab;
        if (tab && typeof gBrowser.explicitUnloadTabs === "function") gBrowser.explicitUnloadTabs([tab]);
    };

    window.addEventListener("keydown", window._unloadTabHandler, true);
})();