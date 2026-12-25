// Gibt nur code, state und error an Picretary weiter. Speichert und sendet sonst nichts.
const received = new URLSearchParams(location.search);
const forwarded = new URLSearchParams();
for (const name of ["code", "state", "error"]) {
  if (received.has(name)) forwarded.set(name, received.get(name));
}

if (forwarded.has("code") || forwarded.has("error")) {
  const target = "picretary://buffer?" + forwarded.toString().replaceAll("+", "%20");
  const box = document.getElementById("weiter");
  box.querySelector("a").href = target;
  box.hidden = false;
  // Code und Kennung nicht im Verlauf stehen lassen.
  history.replaceState(null, "", location.pathname);
  addEventListener("load", () => { location.href = target; });
} else {
  document.getElementById("leer").hidden = false;
}
