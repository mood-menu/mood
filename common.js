const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");

const CFG = window.CFG || {};
const live = !!(CFG.url && CFG.key);

function getSupabaseRestUrl(pathAndQuery) {
  const cleanBase = String(CFG.url || "")
    .replace(/\/+$/, "")
    .replace(/\/rest\/v1$/i, "");
  const cleanPath = String(pathAndQuery || "").replace(/^\/+/, "");
  return `${cleanBase}/rest/v1/${cleanPath}`;
}

async function loadMenu() {
  if (live) {
    const endpoint = getSupabaseRestUrl("menu?id=eq.1&select=data");
    const response = await fetch(endpoint, {
      cache: "no-store",
      headers: {
        apikey: CFG.key,
        Authorization: `Bearer ${CFG.key}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const rows = await response.json();
    const menuData = rows?.[0]?.data;

    if (menuData && Object.keys(menuData).length > 0) {
      localStorage.setItem("mood", JSON.stringify(menuData));
      return menuData;
    }
  }

  const savedMenu = localStorage.getItem("mood");
  if (savedMenu) return JSON.parse(savedMenu);

  return typeof DEFAULT !== "undefined" ? structuredClone(DEFAULT) : null;
}
