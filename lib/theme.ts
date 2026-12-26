export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

/**
 * Runs in <head> before first paint, so there is no flash: the saved choice
 * wins, otherwise the system setting, which is then followed live.
 */
export const themeScript = `(function(){
var h=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)");
function saved(){try{var t=localStorage.getItem("${THEME_KEY}");return t==="light"||t==="dark"?t:null}catch(e){return null}}
function set(){h.dataset.theme=saved()||(m.matches?"dark":"light")}
set();m.addEventListener("change",set)
})()`;
