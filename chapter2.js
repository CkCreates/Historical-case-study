
/* Chapter 2 — The Voyage of 1521
   Timeline and details are based on the uploaded MAZAUA CONTROVERSY.pdf. */

document.write(`
<style>
  #c2 .voyage-intro{max-width:720px;margin:18px auto 28px;text-align:center}
  #c2 .voyage-art{position:relative;overflow:hidden;max-width:760px;margin:28px auto 34px;border:1px solid rgba(185,154,98,.55);background:linear-gradient(180deg,#102b3c 0%,#173d50 55%,#0b2536 100%);min-height:190px}
  #c2 .voyage-art svg{display:block;width:100%;height:auto;min-height:190px}
  #c2 .voyage-art .wake{stroke-dasharray:5 8;animation:wakeMove 3s linear infinite}
  #c2 .voyage-art .star{animation:twinkle 2.4s ease-in-out infinite alternate}
  #c2 .art-caption{font:italic 16px/1.4 var(--st);color:var(--ap);text-align:center;margin:8px 0 24px}
  #c2 .voyage-key{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;margin:12px 0 22px}
  #c2 .voyage-key span{border:1px solid rgba(185,154,98,.5);padding:5px 10px;font:11px var(--hd);letter-spacing:.08em;color:var(--ap)}
  #c2 .voyage-timeline{position:relative;max-width:760px;margin:30px auto 34px;padding:4px 0 4px 34px}
  #c2 .voyage-timeline:before{content:"";position:absolute;left:11px;top:10px;bottom:14px;width:2px;background:linear-gradient(var(--go),rgba(185,154,98,.12))}
  #c2 .voyage-stop{position:relative;margin:0 0 18px;padding:17px 18px 16px;background:rgba(8,23,35,.48);border:1px solid rgba(185,154,98,.3);box-shadow:0 8px 24px rgba(0,0,0,.12);transition:transform .35s,border-color .35s,background .35s}
  #c2 .voyage-stop:hover{transform:translateX(5px);border-color:var(--go);background:rgba(185,154,98,.09)}
  #c2 .voyage-stop:before{content:"";position:absolute;left:-30px;top:24px;width:12px;height:12px;background:var(--go);border:3px solid var(--nv);box-shadow:0 0 0 1px var(--go);transform:rotate(45deg)}
  #c2 .voyage-date{display:block;font:700 13px var(--hd);letter-spacing:.09em;color:var(--go);margin-bottom:7px}
  #c2 .voyage-stop h3{font:700 19px/1.25 var(--hd);margin:0 0 7px;color:var(--pa)}
  #c2 .voyage-stop p{margin:0;font-size:14px;line-height:1.7;color:#e4d7bd}
  #c2 .voyage-stop .mini{display:inline-block;margin-top:9px;font:10px var(--hd);letter-spacing:.12em;color:var(--ap);border:1px solid rgba(203,181,142,.45);padding:3px 7px}
  #c2 .voyage-stop a{white-space:nowrap}
  #c2 .route-note{max-width:760px;margin:0 auto 24px;padding:12px 15px;border:1px dashed rgba(203,181,142,.55);font-size:13px;color:var(--ap)}
  #c2 .evidence-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:26px 0}
  #c2 .evidence-card{padding:17px;border-top:2px solid var(--go);background:rgba(185,154,98,.1)}
  #c2 .evidence-card h3{font:700 15px var(--hd);margin:0 0 8px;color:var(--go)}
  #c2 .evidence-card p{font-size:13px;line-height:1.65;margin:0}
  #c2 .voyage-end{margin:30px auto 0;max-width:700px;text-align:center;font:italic 21px/1.45 var(--st);color:var(--go)}
  @keyframes wakeMove{to{stroke-dashoffset:-52}}
  @keyframes twinkle{from{opacity:.25}to{opacity:1}}
  @media(max-width:700px){#c2 .evidence-grid{grid-template-columns:1fr}#c2 .voyage-stop{padding:14px}#c2 .voyage-art{min-height:145px}}
  @media(prefers-reduced-motion:reduce){#c2 .voyage-art .wake,#c2 .voyage-art .star{animation:none!important}#c2 .voyage-stop{transition:none!important}}
</style>

<section id="c2" class="sea" data-t="II · 1521">
<div class="w">

  <span class="ch">CHAPTER II — THE VOYAGE OF 1521</span>
  <h2>Across the Philippine Seas</h2>

  <p class="voyage-intro rv">
    Follow the expedition’s recorded route from Samar and Homonhon to Mazaua, then onward to Cebu. Scroll down and watch the voyage unfold.
  </p>

  <!-- ORIGINAL SCHEMATIC MAP POSITION -->
  <div id="map1"></div>

  <p class="route-note rv">
    <b>Reading the map:</b> this is a simplified orientation map, not a modern navigation chart. The identification of Mazaua with Limasawa or Masao is an interpretation based on the recorded latitude, distance and sailing directions.
  </p>

  <!-- ANIMATED SHIP -->
  <div class="voyage-art rv" role="img" aria-label="Illustration of a sixteenth-century sailing ship crossing the sea beneath a night sky">
    <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="seaGlow" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#24495a"/>
          <stop offset="1" stop-color="#081c2a"/>
        </linearGradient>
      </defs>

      <path d="M0 132 Q90 119 180 132 T360 132 T540 132 T760 132 V220 H0Z" fill="url(#seaGlow)"/>
      <path d="M0 158 Q80 146 160 158 T320 158 T480 158 T640 158 T800 158" fill="none" stroke="#8ba4a0" opacity=".35"/>
      <path d="M0 184 Q90 171 180 184 T360 184 T540 184 T760 184" fill="none" stroke="#8ba4a0" opacity=".25"/>

      <g fill="#e8d8b5" opacity=".8">
        <circle class="star" cx="83" cy="37" r="1.8"/>
        <circle class="star" cx="180" cy="62" r="1.3"/>
        <circle class="star" cx="310" cy="28" r="1.5"/>
        <circle class="star" cx="590" cy="47" r="1.8"/>
        <circle class="star" cx="690" cy="25" r="1.2"/>
      </g>

      <path d="M0 119 Q95 103 180 119 T360 119 T540 119 T760 119" fill="none" stroke="#b99a62" opacity=".4"/>

      <!-- Ship raised higher; animated movement -->
      <g transform="translate(365 20)">
        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;14 -5;0 0"
            dur="4s"
            repeatCount="indefinite"/>

          <path d="M-3 13V111" stroke="#d6c29d" stroke-width="4"/>
          <path d="M3 19L3 91L77 91Z" fill="#e8d8b5" opacity=".92"/>
          <path d="M-8 34L-8 91L-67 91Z" fill="#cbb58e"/>
          <path d="M-8 13L-8 91L-42 91Z" fill="#f0e5ce"/>

          <path d="M-100 112H100L75 143H-76Z" fill="#76543a" stroke="#d2b98a" stroke-width="2"/>
          <path d="M-76 145Q0 158 78 145" fill="none" stroke="#d8c49f" stroke-width="2"/>

          <path class="wake" d="M-130 155Q-65 165 0 155T130 155" fill="none" stroke="#cbb58e" stroke-width="2" opacity=".65"/>
        </g>
      </g>

      <text x="24" y="202" fill="#cbb58e" font-size="11" letter-spacing="2">THE PACIFIC → THE PHILIPPINE ARCHIPELAGO</text>
    </svg>
  </div>

  <p class="art-caption">A long crossing ends — but the historical questions are only beginning.</p>

  <div class="voyage-key">
    <span>● RECORDED EVENT</span>
    <span>✧ HISTORICAL DETAIL</span>
    <span>◇ ROUTE / LOCATION DEBATE</span>
  </div>

  <div class="voyage-timeline">

    
<article class="voyage-stop rv">
  <span class="voyage-date">MARCH 16, 1521</span>
  <h3>Sighting of Samar</h3>
  <p>Pigafetta’s account records that the expedition sighted the island of Samar, which he called Zamal, at dawn on March 16, 1521. The fleet proceeded toward nearby islands before making its first landfall at Homonhon the following day.</p>
  <span class="mini">ARRIVAL IN THE ISLANDS</span>
  <p style="margin-top:8px">
    <a href="https://www.loc.gov/resource/gdcwdl.wdl_03082/?st=gallery"
   target="_blank"
   rel="noopener noreferrer">
  View the Library of Congress source ↗
</a>
  </p>
</article>


    <article class="voyage-stop rv">
      <span class="voyage-date">MARCH 17–24, 1521</span>
      <h3>Homonhon — Rest and supplies</h3>
      <p>The fleet anchored at Homonhon. The crew rested, cared for sick members and obtained provisions. Pigafetta also records meeting nine local men on March 18.</p>
      <span class="mini">REST STOP · PROVISIONS</span>
      <p style="margin-top:8px">
        <a href="https://www.loc.gov/item/2021667606/" target="_blank" rel="noopener noreferrer">View the Library of Congress source ↗</a>
      </p>
    </article>

    <article class="voyage-stop rv">
  <span class="voyage-date">MARCH 25, 1521</span>
  <h3>Departure from Homonhon</h3>
  <p>After staying for about eight days, the expedition left Homonhon and sailed west-southwest, passing several islands on the way toward Mazaua.</p>
  <span class="mini">WEST-SOUTHWEST COURSE</span>
  <p style="margin-top:8px">
    <a href="https://philippinediaryproject.com/in-focus/magellan-elcano-500-years/" target="_blank" rel="noopener noreferrer">View Pigafetta’s March 25 journal entry ↗</a>
  </p>
</article>

    <article class="voyage-stop rv">
  <span class="voyage-date">MARCH 28, 1521 · HOLY THURSDAY</span>
  <h3>Arrival at Mazaua</h3>
  <p>After about three days of sailing, the fleet reached the island called Mazaua in the accounts. Pigafetta records its position at about 9°40′ N and a distance of 25 leagues from Homonhon. Other navigators recorded slightly different latitudes.</p>
  <span class="mini">THE LOCATION IN QUESTION</span>
  <p style="margin-top:8px">
    <a href="https://philippinediaryproject.com/in-focus/magellan-elcano-500-years/" target="_blank" rel="noopener noreferrer">View Pigafetta’s March 28 journal entry ↗</a>
 
</article>

    <article class="voyage-stop rv">
      <span class="voyage-date">MARCH 29–30, 1521</span>
      <h3>Colambu and Siaiu</h3>
      <p>Pigafetta identifies Rajah Colambu as the king of Mazaua. His brother, Rajah Siaiu — described as the king of another place — also visited. The account says Colambu came to Mazaua to hunt and visit his brother, while his family lived elsewhere.</p>
      <span class="mini">PEOPLE RECORDED BY PIGAFETTA</span>
      <p style="margin-top:8px">
        <a href="https://www.nqc.gov.ph/wp-content/uploads/2020/07/Mojares-Panel-Report.pdf" target="_blank" rel="noopener noreferrer">Read the Mojares Panel Report ↗</a>
      </p>
    </article>

    <article class="voyage-stop rv">
  <span class="voyage-date">MARCH 31, 1521 · EASTER SUNDAY</span>
  <h3>The Mass and the Cross</h3>
  <p>Magellan’s party and the two rulers took part in the Easter Sunday Mass near the shore. Later that day, the group climbed the island’s highest hill and planted a cross so it could be seen by passing ships. The priest’s name, Pedro de Valderrama, is supplied by other records; Pigafetta does not name him in this passage.</p>
  <span class="mini">DOCUMENTED CEREMONY</span>
  <p style="margin-top:8px">
    <a href="https://philippinediaryproject.com/diarists/antonio-pigafetta/1521-03-31/" target="_blank" rel="noopener noreferrer">Read Pigafetta’s March 31 journal entry ↗</a>
  </p>
</article>

    <article class="voyage-stop rv">
  <span class="voyage-date">APRIL 4–7, 1521 · ONWARD</span>
  <h3>From Mazaua toward Cebu</h3>
  <p>After the stay at Mazaua, Colambu guided the fleet northwest toward Cebu. Pigafetta describes a route of about 35 leagues past several islands; the voyage account records the expedition’s arrival at Cebu on April 7.</p>
  <span class="mini">NORTHWEST COURSE · CEBU</span>
  <p style="margin-top:8px">
    <a href="https://philippinediaryproject.com/diarists/antonio-pigafetta/1521-04-04/" target="_blank" rel="noopener noreferrer">Read Pigafetta’s April 4–6 journal entry ↗</a>
    <br>
    <a href="https://philippinediaryproject.com/in-focus/magellan-elcano-500-years/" target="_blank" rel="noopener noreferrer">View the April 7 arrival at Cebu ↗</a>
  </p>
</article>

  </div>

  <div class="evidence-grid rv">
    <div class="evidence-card">
      <h3>PIGAFETTA’S ACCOUNT</h3>
      <p>A detailed eyewitness narrative describing the people, events, Easter Sunday Mass, cross-raising and the route toward Cebu.</p>
    </div>

    <div class="evidence-card">
      <h3>FRANCISCO ALBO’S LOG</h3>
      <p>A navigator’s record focused on sailing directions, islands and latitude. It mentions Mazaba and the cross placed on a mountain.</p>
    </div>
  </div>

  <p class="fact">
    <span class="tag">DOCUMENTED</span>
    The dates and events above follow the voyage chronology presented in the group’s PDF, especially its discussion of Pigafetta and Albo. The surviving accounts do not always give identical measurements or wording.
  </p>

  <p class="interp">
    <span class="tag">INTERPRETATION</span>
    The sources call the island “Mazaua” or “Mazaba”; they do not state its modern name. Limasawa and Masao are competing identifications. Historians compare latitude, distance, direction and other details to evaluate the candidates.
  </p>

  <p class="voyage-end rv">
    The fleet’s route is recorded. The identity of Mazaua is the question the evidence must answer.
  </p>

</div>
</section>
`);

(window.INIT = window.INIT || []).push(function() {
  // Original schematic map from index.html.
  // index.html controls the scroll-based route-line animation.
  $('#c2 #map1').innerHTML = map(1);
});
