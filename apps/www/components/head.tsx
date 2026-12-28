// Restores the theme picked in ThemeCustomizer before first paint, so a reload doesn't flash the default.
const restoreTheme = `try{var c=localStorage.getItem("theme-css");if(c){var s=document.createElement("style");s.id="theme-customizer";s.textContent=c;document.head.appendChild(s)}}catch(e){}`

export function Head() {
  return <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
}
