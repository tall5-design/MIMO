(function () {
  try {
    var t = localStorage.getItem("mimo-theme");
    if (!t)
      t = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    if (t === "dark") document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = t;
  } catch {}
})();
