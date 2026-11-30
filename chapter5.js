/*
 * Chapter 5 — Navigating the Evidence
 * Interactive comparison of the Limasawa and Masao routes.
 */

document.write(`
  <section id="c5" class="sea" data-t="V · Geography">
    <div class="w" style="max-width: 980px">
      <span class="ch">CHAPTER V — NAVIGATING THE EVIDENCE</span>
      <h2>Test the Evidence</h2>
      <p>
        Tap a place for details. Switch the route and toggle the recorded
        latitudes. Positions are plotted from approximate modern coordinates
        on a schematic grid (no coastlines drawn).
      </p>

      <div class="ctl" id="ctl">
        <button class="on" data-r="L">ROUTE VIA LIMASAWA</button>
        <button data-r="M">ROUTE VIA MASAO</button>
        <button data-lat="9.667" aria-pressed="false">PIGAFETTA 9°40′</button>
        <button data-lat="9.333" aria-pressed="false">ALBO 9°20′</button>
        <button data-lat="9" aria-pressed="false">GENOESE PILOT 9°00′</button>
      </div>

      <div id="map2"></div>

      <div id="info" aria-live="polite">
        Select Homonhon, Limasawa, Masao or Cebu on the map.
      </div>

      <h3>Distance from Homonhon (straight line, approximate)</h3>
      <div class="bars" id="bars"></div>

      <p class="interp">
        <span class="tag">HOW TO READ THIS</span>
        Sixteenth-century latitudes were taken with astrolabes and quadrants
        from a rocking deck; errors of a quarter of a degree or more were
        normal. They are clues, not GPS fixes.

        The three recorded values differ from one another, so no single
        latitude settles the matter. They must be weighed with distance,
        direction and the route to Cebu.

        Note honestly: the lowest value (9°00′) sits near Masao's modern
        latitude, while Pigafetta's 9°40′ lies closer to Limasawa.
        Latitude alone is mixed; the panel's case rests on the whole body
        of evidence.
        <a href="https://www.nqc.gov.ph/wp-content/uploads/2020/07/Mojares-Panel-Report.pdf">[2]</a>
      </p>
    </div>
  </section>
`);

(window.INIT = window.INIT || []).push(function initChapter5() {
  const mapEl = $("#map2");
  const infoEl = $("#info");
  const barsEl = $("#bars");

  if (!mapEl || !infoEl || !barsEl) return;

  mapEl.innerHTML = map(2);

  const descriptions = {
    H: "Homonhon (~10°43′N): anchorage of the fleet in mid-March 1521, as given in the narratives.",
    L: "Limasawa (~9°55′N, 125°05′E), Southern Leyte. Candidate recognized by the NHCP.",
    M: "Masao, Butuan (~8°57′N, 125°30′E), Agusan del Norte. Candidate argued by Butuan advocates.",
    C: "Cebu (~10°18′N): next major destination, reached in early April 1521."
  };

  Array.from($$("#map2 .pt")).forEach((pt) => {
    function showDetails() {
      const k = pt.dataset.k;
      if (!k || !P[k] || !descriptions[k]) return;

      const name = P[k][2];
      const extraDist =
        k === "L" || k === "M"
          ? `<br>Straight-line distance from Homonhon: about ${hav(P.H, P[k])} km.`
          : "";

      infoEl.innerHTML = `<b>${name}</b><br>${descriptions[k]}${extraDist}`;
    }

    pt.onclick = showDetails;
    pt.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showDetails();
      }
    };
  });

  Array.from($$("#ctl button[data-r]")).forEach((btn) => {
    btn.onclick = () => {
      Array.from($$("#ctl button[data-r]")).forEach((b) => {
        b.classList.toggle("on", b === btn);
      });

      const rL = $("#map2 #rL");
      const rM = $("#map2 #rM");
      if (rL) rL.setAttribute("opacity", btn.dataset.r === "L" ? "1" : "0");
      if (rM) rM.setAttribute("opacity", btn.dataset.r === "M" ? "1" : "0");
    };
  });

  const latColors = {
    "9.667": "#E8D8B5",
    "9.333": "#8fb5c9",
    "9": "#d98b6a"
  };

  Array.from($$("#ctl button[data-lat]")).forEach((btn) => {
    btn.onclick = () => {
      const active = btn.classList.toggle("on");
      btn.setAttribute("aria-pressed", String(active));

      const latsGroup = $("#map2 #lats");
      if (!latsGroup) return;

      const activeButtons = Array.from($$("#ctl button[data-lat].on"));
      latsGroup.innerHTML = activeButtons
        .map((b) => {
          const lat = b.dataset.lat;
          const y = (11 - Number(lat)) * 200;
          const color = latColors[lat] || "#ffffff";
          const label = b.textContent.trim();

          return (
            `<path class="lat" d="M0 ${y}H520" stroke="${color}"/>` +
            `<text x="300" y="${y - 4}" fill="${color}">${label}</text>`
          );
        })
        .join("");
    };
  });

  const limasawaDistance = hav(P.H, P.L);
  const masaoDistance = hav(P.H, P.M);

  barsEl.innerHTML =
    `<div class="bar"><span>Limasawa</span><i data-w="${limasawaDistance / 2.6}%"></i></div>` +
    `<div class="bar"><span>Masao</span><i data-w="${masaoDistance / 2.6}%"></i></div>` +
    `<p class="sm">≈ ${limasawaDistance} km vs ≈ ${masaoDistance} km. Compare with the distance stated in the narrative using the sources in [2] and [3].</p>`;
});
