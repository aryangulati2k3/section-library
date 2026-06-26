import { THEME_STORAGE_KEY } from '@/lib/stores/theme-store'

export function getThemeScript() {
  const storageKey = JSON.stringify(THEME_STORAGE_KEY)

  return `(function(){try{var k=${storageKey};var r=localStorage.getItem(k);var t=null;if(r){var p=JSON.parse(r);t=p&&p.state&&p.state.theme;}if(t!=="light"&&t!=="dark"){var legacy=localStorage.getItem("theme");if(legacy==="light"||legacy==="dark"){t=legacy;localStorage.removeItem("theme");}}if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.classList.toggle("dark",t==="dark");document.documentElement.style.colorScheme=t;}catch(e){}})();`
}
