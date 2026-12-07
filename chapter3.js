/* Chapter 3 — Two Claims, One Mystery */
document.write(`
<style>
  #c3 .claims{display:grid;grid-template-columns:1fr 1fr;gap:34px;align-items:start;margin-top:10px}
  #c3 .scr{--peek:11em;position:relative;color:var(--ink)}
  #c3 .scr-rod{height:20px;margin:0 -10px;border-radius:10px;background:linear-gradient(#4a321f,#a37c4d 42%,#5b3d25 70%,#3b2616);box-shadow:0 4px 8px rgba(0,0,0,.35)}
  #c3 .scr-body{background:var(--pa);padding:22px 24px 16px;box-shadow:inset 16px 0 18px -16px rgba(118,84,58,.6),inset -16px 0 18px -16px rgba(118,84,58,.6)}
  #c3 .scr h3{font-size:clamp(22px,3vw,30px);text-align:center;margin:0 0 .4em;padding-bottom:.3em;border-bottom:2px solid currentColor}
  #c3 .scr.l h3{color:#1d4d63}
  #c3 .scr.m h3{color:#7a3b1c}
  #c3 .scr-place{font-style:italic;margin:0 0 .8em}
  #c3 .scr-text{position:relative}
  #c3 .scr-text p{margin:0 0 .8em}
  #c3 .scr.armed .scr-text{overflow:hidden;max-height:var(--peek);transition:max-height .7s ease}
  #c3 .scr.armed .scr-text:not(.open)::after{content:"";position:absolute;left:0;right:0;bottom:0;height:4em;background:linear-gradient(rgba(232,216,181,0);,var(--pa) 85%);pointer-events:none}
  #c3 .rope{display:block;position:relative;z-index:1;width:calc(100% + 20px);margin:0 -10px;min-height:46px;padding:0 34px;border:0;cursor:pointer;font:700 12px var(--hd);letter-spacing:.14em;color:#f3e8cc;background:linear-gradient(#D2B57A,#B99A62 50%,#8E7447);;clip-path:polygon(0 0,100% 0,calc(100% - 16px) 50%,100% 100%,0 100%,16px 50%);transition:filter .2s}
  #c3 .rope:hover{filter:brightness(1.18)}
  #c3 .rope:focus-visible{outline:2px solid var(--go);outline-offset:3px}
  #c3 .scr:not(.armed) .rope{display:none}
  @media(max-width:700px){#c3 .claims{grid-template-columns:1fr;gap:30px}#c3 .scr{--peek:9.5em}#c3 .scr-body{padding:18px 16px 12px}}
</style>

<section id="c3" class="arch" data-t="III · Claims">
<div class="w" style="max-width:980px"> <span class="ch">CHAPTER III — TWO CLAIMS, ONE MYSTERY</span><h2>Two Claims</h2>
<p class="rv">Both claims were made in good faith by serious people working from the same fragile documents.</p>

<div class="claims rv">

<article class="scr l">
<div class="scr-rod"></div>
<div class="scr-body">
<h3>THE LIMASAWA CLAIM</h3>
<p class="scr-place">Limasawa Island, Southern Leyte (about 9°55′N today).</p>
<div class="scr-text" id="claimL">
<p>The Limasawa claim argues that Mazaua, the location of the Easter Sunday Mass on March 31, 1521, is present-day Limasawa Island in Southern Leyte. This claim is supported by the accounts of Antonio Pigafetta and Francisco Albo, who recorded details of the expedition's route, location, latitude, and the planting of a cross on the island. Pigafetta's account describes the Easter Sunday Mass held on Mazaua, while Albo's logbook provides navigational details that help identify the island as Limasawa. The recorded latitude, sailing directions, and distance from Homonhon are also considered closer to Limasawa than to Masao in Butuan. Furthermore, historians Trinidad Pardo de Tavera and Fr. Pablo Pastells concluded that the earlier belief identifying Butuan as the site was a historical error. The National Historical Commission of the Philippines (NHCP), through the findings of the Mojares Panel, officially affirmed Limasawa as the site of the Easter Sunday Mass.<a href="https://www.nqc.gov.ph/en/resources/ending-the-limasawa-controversy/" target="_blank" rel="noopener">[1]</a></p>
</div>
</div>
<button class="rope" type="button" aria-expanded="false" aria-controls="claimL">UNROLL THE FULL CLAIM ▾</button>
<div class="scr-rod"></div>
</article>

<article class="scr m">
<div class="scr-rod"></div>
<div class="scr-body">
<h3>THE MASAO, BUTUAN CLAIM</h3>
<p class="scr-place">Masao, near Butuan, Agusan del Norte (about 8°57′N today).</p>
<div class="scr-text" id="claimM">
<p>The Butuan claim argues that Mazaua may be identified with Masao, in present-day Butuan City, rather than Limasawa Island. Supporters of this claim point to Butuan's historical importance as a precolonial maritime and trading center, supported by archaeological discoveries such as gold objects, goldworking tools, ancient balangay boats, imported ceramics, and other artifacts. They also argue that the Masao area may have been suitable for anchorage because of its location near the mouth of the Agusan River and its connection to coastal and inland waterways. Some proponents suggest that the area's landscape may have changed over time due to flooding and sedimentation, which could explain why it may have been described as an island in historical accounts. Additionally, Butuan's fertile surroundings and agricultural resources are considered supporting evidence of its ability to provide food and supplies for visiting ships and local communities. The Butuan tradition was also widely accepted for centuries based on earlier missionary chronicles, but the archaeological evidence mainly establishes Butuan's maritime and trading significance rather than directly proving that the Easter Sunday Mass was held there.</p>
</div>
</div>
<button class="rope" type="button" aria-expanded="false" aria-controls="claimM">UNROLL THE FULL CLAIM ▾</button>
<div class="scr-rod"></div>
</article>

</div>

<p class="rv" style="margin-top:26px">The disagreement is not between knowledge and ignorance. It is between two ways of weighing imperfect evidence: old traditions and place names, versus the internal consistency of what the eyewitnesses recorded. The Butuan position deserves to be understood on its own terms before it is evaluated. The Tambara article is a useful secondary discussion of the arguments.<a href="https://tambara3.arisenlab.org/wp-content/uploads/2025/03/Tambara-34-no-2-2017-5-Mazaua.pdf" target="_blank" rel="noopener">[6]</a></p></div></section>
`);

(window.INIT = window.INIT || []).push(function () {
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

  $$('#c3 .scr').forEach(scr => {
    const btn = scr.querySelector('.rope');
    const box = scr.querySelector('.scr-text');
    scr.classList.add('armed');                 // collapse only when JavaScript is running

    btn.onclick = () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      if (!open) {                              // unroll
        box.classList.add('open');
        box.style.maxHeight = box.scrollHeight + 'px';
        if (reduced) box.style.maxHeight = 'none';
        else box.addEventListener('transitionend', () => {
          if (box.classList.contains('open')) box.style.maxHeight = 'none';
        }, { once: true });
        btn.textContent = 'ROLL IT UP ▴';
      } else {                                  // roll up
        box.style.maxHeight = box.scrollHeight + 'px';
        box.offsetHeight;                       // force reflow so the change animates
        box.classList.remove('open');
        box.style.maxHeight = '';
        btn.textContent = 'UNROLL THE FULL CLAIM ▾';
        scr.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
      }
      btn.setAttribute('aria-expanded', String(!open));
    };
  });
});
