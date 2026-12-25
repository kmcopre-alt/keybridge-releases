// Conversion demo. Key layouts and rules mirror src/keyboard.ts and src/api.ts in the KeyBridge app.
{
  const L = (s) => [...s].map((c) => [c, c, 1]);
  const tail = [[",", ",", 1], [".", ".", 1], ["/", "/", 1], ["_", "_", 1]];
  const num = [...L("1234567890"), ["-", "-", 1], ["^", "^", 1], ["¥", "¥", 1]];
  const mid = (tab, enter, left) => [
    [["Tab", tab, 1.5], ...L("QWERTYUIOP@["), ["Enter", enter, 1.5]],
    [["left", left, 1.75], ...L("ASDFGHJKL;:]"), ["Enter2", "", 1.25]],
    [["Shift", "shift", 2.25], ...L("ZXCVBNM"), ...tail, ["ShiftR", "shift", 1.75]],
  ];
  const boards = {
    mac: [
      [...num, ["del", "delete", 2]],
      ...mid("tab", "return", "control"),
      [["caps", "caps", 1.5], ["opt", "⌥", 1.25], ["cmd", "⌘", 1.5], ["eisu", "英数", 1.25], ["sp", "", 4.25], ["kana", "かな", 1.25], ["cmdR", "⌘", 1.5], ["optR", "⌥", 1.25], ["fn", "fn", 1.25]],
    ],
    win: [
      [["zen", "半/全", 1], ...num, ["bs", "BS", 1]],
      ...mid("Tab", "Enter", "英数"),
      [["ctrl", "Ctrl", 1.25], ["winkey", "Win", 1.25], ["alt", "Alt", 1.25], ["muhen", "無変換", 1.25], ["sp", "", 3.5], ["henkan", "変換", 1.25], ["kata", "カナ", 1.25], ["altR", "Alt", 1.25], ["app", "App", 1.25], ["ctrlR", "Ctrl", 1.5]],
    ],
  };
  // label, keys to light up, pressed caps, sent caps
  const sets = {
    mac: { to: "Windows", items: [
      ["コピー", ["cmd", "C"], ["⌘", "C"], ["Ctrl", "C"]],
      ["日本語入力をオン", ["kana"], ["かな"], ["IME オン"]],
      ["アプリの切り替え", ["cmd", "Tab"], ["⌘", "Tab"], ["Alt", "Tab"]],
      ["範囲を選んで撮影", ["cmd", "Shift", "4"], ["⌘", "⇧", "4"], ["Win", "⇧", "S"]],
      ["アプリを終了", ["cmd", "Q"], ["⌘", "Q"], ["Alt", "F4"]],
      ["検索を開く", ["cmd", "sp"], ["⌘", "Space"], ["Win"]],
    ] },
    win: { to: "Mac", items: [
      ["コピー", ["ctrl", "C"], ["Ctrl", "C"], ["⌘", "C"]],
      ["日本語入力の切り替え", ["zen"], ["半角/全角"], ["英数 ⇄ かな"]],
      ["英数にする", ["muhen"], ["無変換"], ["英数"]],
      ["かなにする", ["henkan"], ["変換"], ["かな"]],
      ["保存", ["ctrl", "S"], ["Ctrl", "S"], ["⌘", "S"]],
    ] },
  };
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const caps = (list, on) => { const p = el("span", "caps"); list.forEach((c) => p.append(el("span", on ? "cap on" : "cap", c))); return p; };
  let set = "mac";

  const show = (i) => {
    const [name, keys, from, to] = sets[set].items[i];
    [...$("chips").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    $("kb").querySelectorAll("[data-k]").forEach((k) => k.classList.toggle("hit", keys.includes(k.dataset.k)));
    const a = el("div"), b = el("div");
    a.append(el("small", "", "押すキー"), caps(from));
    b.append(el("small", "", `${sets[set].to} に届くキー`), caps(to, true));
    $("out").replaceChildren(a, el("span", "arrow"), b);
  };
  const load = (s) => {
    set = s;
    document.querySelectorAll("[data-set]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.set === s));
    $("kb").replaceChildren(...boards[s].map((row) => {
      const r = el("div", "row");
      row.forEach(([k, label, w]) => { const c = el("span", label.length > 1 ? "k s" : "k", label); c.dataset.k = k; c.style.flexGrow = w; c.style.flexBasis = `calc(${w} * var(--u))`; r.append(c); });
      return r;
    }));
    $("chips").replaceChildren(...sets[s].items.map((it, i) => { const b = el("button", "", it[0]); b.type = "button"; b.addEventListener("click", () => show(i)); return b; }));
    show(0);
  };
  document.querySelectorAll("[data-set]").forEach((b) => b.addEventListener("click", () => load(b.dataset.set)));
  load("mac");
}
