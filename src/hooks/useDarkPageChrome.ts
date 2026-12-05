import { useEffect } from "react";

const DARK = "hsl(0 0% 5%)";

export function useDarkPageChrome() {
  useEffect(() => {
    const prevBodyBg = document.body.style.backgroundColor;
    const prevHtmlBg = document.documentElement.style.backgroundColor;
    document.body.style.backgroundColor = DARK;
    document.documentElement.style.backgroundColor = DARK;

    let themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    let created = false;
    let prevContent: string | null = null;
    if (!themeMeta) {
      themeMeta = document.createElement("meta");
      themeMeta.name = "theme-color";
      document.head.appendChild(themeMeta);
      created = true;
    } else {
      prevContent = themeMeta.getAttribute("content");
    }
    themeMeta.setAttribute("content", "#0d0d0d");

    return () => {
      document.body.style.backgroundColor = prevBodyBg;
      document.documentElement.style.backgroundColor = prevHtmlBg;
      if (created) {
        themeMeta?.remove();
      } else if (themeMeta) {
        if (prevContent === null) themeMeta.removeAttribute("content");
        else themeMeta.setAttribute("content", prevContent);
      }
    };
  }, []);
}
