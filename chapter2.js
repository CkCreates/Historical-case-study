/* Chapter 2 — The Voyage of 1521 */

document.write(`
<section id="c2" class="sea" data-t="II · 1521">
<div class="w">
  <span class="ch">CHAPTER II — THE VOYAGE OF 1521</span>
  <h2>Into the Archipelago</h2>

  <p class="rv">Scroll to sail. The dotted course below draws itself as you travel.</p>

  <div id="map1"></div>

  <div class="tl rv">
    <div>
      <b>Mid-March 1521 — Homonhon.</b>
      The fleet, after crossing the Pacific, reaches the islands and anchors at Homonhon to rest the sick and take on supplies.
      <a href="https://www.loc.gov/item/2021667606/" target="_blank" rel="noopener noreferrer">[3]</a>
    </div>

    <div>
      <b>Late March — Departure.</b>
      The fleet sails on, reaching Mazaua around Holy Thursday (March 28).
    </div>

    <div>
      <b>Colambu &amp; Siaiu.</b>
      Pigafetta describes two related rulers: Rajah Colambu of Mazaua and his brother Rajah Siaiu, who ruled in another place. Colambu is the host at Mazaua.
      <a href="https://www.nqc.gov.ph/wp-content/uploads/2020/07/Mojares-Panel-Report.pdf" target="_blank" rel="noopener noreferrer">[2]</a>
    </div>

    <div>
      <b>March 31 — Easter Sunday.</b>
      Mass is celebrated and a cross is raised on a hill.
    </div>

    <div>
      <b>Early April — Onward.</b>
      Guided by Colambu, the fleet sails for Cebu.
    </div>
  </div>

  <p class="fact">
    <span class="tag">DOCUMENTED</span>
    The sequence above comes from the eyewitness narratives (Pigafetta; the pilot Albo’s log). Exact dates vary slightly between versions; consult sources [2], [3], [4], [5].
  </p>

  <p class="interp">
    <span class="tag">INTERPRETATION</span>
    Which modern island matches “Mazaua” is not stated in these texts. It is deduced from latitudes, distances and directions — the heart of the controversy.
  </p>
</div>
</section>
`);

(window.INIT = window.INIT || []).push(function() {
  // Render the map only. index.html controls the route animation.
  $('#c2 #map1').innerHTML = map(1);
});