// Inline in each app's index.html <head> (its vite.config injects it), before anything paints:
// a dark page never flashes white (BRAND.md, «حالت تیره»). Plain ES5, no imports — it is
// also imported by vite.config.ts, in Node.
export const THEME_BOOT_SCRIPT = `(function(){try{var c=localStorage.getItem("theme");var d=c==="dark"||(c!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light";}catch(e){}})();`;
