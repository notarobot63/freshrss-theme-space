/* Optional light/dark button for the Saturne theme.
 * Paste into the "User JS" extension that ships with FreshRSS.
 * The choice is stored in this browser only.
 */
(function () {
	"use strict";
	var KEY = "saturne-theme";
	var root = document.documentElement;

	function set(dark) {
		root.classList.toggle("fd-dark", dark);
		root.classList.toggle("fd-light", !dark);
	}

	function isDark() {
		if (root.classList.contains("fd-dark")) return true;
		if (root.classList.contains("fd-light")) return false;
		return root.classList.contains("darkMode_auto") && window.matchMedia("(prefers-color-scheme: dark)").matches;
	}

	var stored = null;
	try {
		stored = localStorage.getItem(KEY);
	} catch (e) {}
	if (stored) set(stored === "dark");

	function mount() {
		var menu = document.querySelector(".nav_menu");
		if (!menu || document.getElementById("fd-theme-toggle")) return;
		var btn = document.createElement("button");
		btn.type = "button";
		btn.id = "fd-theme-toggle";
		btn.className = "btn";
		btn.title = "Light / dark";
		btn.setAttribute("aria-label", "Light / dark");
		btn.innerHTML =
			'<svg class="fd-icon-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle>' +
			'<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>' +
			'<svg class="fd-icon-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"></path></svg>';
		btn.addEventListener("click", function () {
			var dark = !isDark();
			set(dark);
			try {
				localStorage.setItem(KEY, dark ? "dark" : "light");
			} catch (e) {}
		});
		menu.appendChild(btn);
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", mount);
	} else {
		mount();
	}
})();
