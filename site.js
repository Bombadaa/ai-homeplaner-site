// Kontaktadresse für Anfragen, trägt das Team ein. Solange sie leer ist, bleiben die Knöpfe [data-kontakt]
// ausgeblendet und die Hinweise [data-ohne-kontakt] sichtbar. Mit Adresse ist es umgekehrt.
const KONTAKT = ""

if (KONTAKT) {
  for (const a of document.querySelectorAll("[data-kontakt]")) {
    a.href = "mailto:" + KONTAKT + "?subject=" + encodeURIComponent("AI Homeplaner: " + a.dataset.kontakt)
    a.hidden = false
  }
  for (const e of document.querySelectorAll("[data-ohne-kontakt]")) e.hidden = true
}

// Vergleichsbild im Einstieg: ziehen, tippen oder mit den Pfeiltasten verschieben
const bild = document.getElementById("vergleichsbild")
if (bild) {
  const regler = bild.querySelector("input")
  const setze = (wert) => {
    const v = Math.max(0, Math.min(100, wert))
    bild.classList.add("touched")
    bild.style.setProperty("--pos", v + "%")
    regler.value = String(Math.round(v))
    regler.setAttribute("aria-valuetext", Math.round(v) + " Prozent leere Wohnung")
  }
  const folge = (e) => {
    const r = bild.getBoundingClientRect()
    setze(((e.clientX - r.left) / r.width) * 100)
  }
  // Die Maus greift sofort. Der Finger erst nach 6 px waagerechter Bewegung, damit Scrollen nichts verschiebt.
  let zieht = false
  let start = null
  regler.addEventListener("input", () => setze(Number(regler.value)))
  bild.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") {
      start = [e.clientX, e.clientY]
      return
    }
    zieht = true
    bild.setPointerCapture(e.pointerId)
    folge(e)
  })
  bild.addEventListener("pointermove", (e) => {
    if (start && !zieht && Math.abs(e.clientX - start[0]) > 6) {
      zieht = true
      bild.setPointerCapture(e.pointerId)
    }
    if (zieht) folge(e)
  })
  bild.addEventListener("pointerup", (e) => {
    // kurzes Tippen ohne Bewegung
    if (start && !zieht && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 6) folge(e)
    zieht = false
    start = null
  })
  bild.addEventListener("pointercancel", () => {
    zieht = false
    start = null
  })
}

// Film auf der Startseite. Es steht ein Standbild da, bis jemand ihn startet, vorher lädt der Browser nichts vom Film.
// Nur auf breiten Bildschirmen beginnt er stumm von selbst, sobald er zu sehen ist, aber nicht bei reduzierter
// Bewegung und nicht im Datensparmodus. Außer Sicht hält er an.
const film = document.getElementById("film")
if (film) {
  const video = film.querySelector("video")
  const taste = film.querySelector("button")
  const passt = (frage) => matchMedia(frage).matches
  const vonSelbst = () => passt("(min-width: 900px)") && !passt("(prefers-reduced-motion: reduce)") && !passt("(prefers-reduced-data: reduce)") && !navigator.connection?.saveData
  const warten = () => {
    film.classList.add("wartet")
    video.controls = false
    taste.hidden = false
  }
  const los = () => {
    film.classList.remove("wartet")
    video.controls = true
    if (document.activeElement === taste) video.focus()
    taste.hidden = true
    video.play().catch(warten)
  }
  warten()
  taste.addEventListener("click", los)
  video.addEventListener("ended", () => {
    const hier = document.activeElement === video
    taste.querySelector("b").textContent = "Noch einmal ansehen"
    warten()
    if (hier) taste.focus()
  })
  // Fehlt die Datei, bleibt das Standbild. Der Fehler kommt an der Quelle an, nicht am Video.
  video.addEventListener("error", () => (video.remove(), taste.remove()), true)
  let gestartet = false
  let angehalten = false
  new IntersectionObserver(
    ([e]) => {
      if (e.intersectionRatio >= 0.6) {
        if (angehalten) video.play().catch(() => {})
        else if (!gestartet && vonSelbst()) los()
        if (angehalten || vonSelbst()) gestartet = true
        angehalten = false
      } else if (!e.isIntersecting && !video.paused) {
        angehalten = true
        video.pause()
      }
    },
    { threshold: [0, 0.6] },
  ).observe(film)
}

// Pfeile neben der Kartenreihe: eine Karte weiter oder zurück. Ohne Skript bleiben sie verborgen, die Reihe lässt sich trotzdem schieben.
for (const pfeile of document.querySelectorAll(".pfeile")) {
  const reihe = document.getElementById(pfeile.dataset.fuer)
  const [zurueck, weiter] = pfeile.querySelectorAll("button")
  // Am Ende sind die Knöpfe nur stillgelegt, nicht gesperrt, sonst verlöre die Tastatur dort den Fokus
  const stand = () => {
    const ende = reihe.scrollWidth - reihe.clientWidth
    // Passen alle Karten nebeneinander, gibt es nichts zu blättern
    pfeile.hidden = ende < 4
    zurueck.setAttribute("aria-disabled", String(reihe.scrollLeft < 4))
    weiter.setAttribute("aria-disabled", String(reihe.scrollLeft > ende - 4))
  }
  const schieb = (n) => {
    const karte = reihe.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(reihe).columnGap)
    reihe.scrollBy({ left: n * karte, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }
  zurueck.addEventListener("click", () => schieb(-1))
  weiter.addEventListener("click", () => schieb(1))
  reihe.addEventListener("scroll", stand, { passive: true })
  addEventListener("resize", stand)
  stand()
}

// Menü auf schmalen Bildschirmen: mit Escape, nach einem Klick auf einen Link oder daneben schließen
const menue = document.querySelector(".menue")
if (menue) {
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !menue.open) return
    menue.open = false
    menue.querySelector("summary").focus()
  })
  document.addEventListener("click", (e) => {
    if (menue.open && (!menue.contains(e.target) || e.target.closest("a"))) menue.open = false
  })
}
