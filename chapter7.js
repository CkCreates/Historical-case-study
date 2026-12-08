/* Chapter 7 — The Destination */
document.write(`
<style>
#c7 { padding-bottom: 0; }
#c7 .w { position: relative; z-index: 1; }   /* keeps the text on top of the photo */

.c7-church { position: relative; margin: -70px -20px 0; pointer-events: none; }
.c7-church img {
  display: block; width: 100%; height: auto;
  aspect-ratio: 16 / 7; object-fit: cover; object-position: 50% 100%;   /* crops most of the sky */
  filter: sepia(.85) saturate(.75) contrast(.95) brightness(1.08);      /* paper colors */
  mix-blend-mode: multiply; opacity: .92;                               /* blends into the page */
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 35%, #000 85%, transparent 100%);
          mask-image: linear-gradient(to bottom, transparent 0, #000 35%, #000 85%, transparent 100%);
}

@media (max-width: 700px) {
  .c7-church { margin-top: -40px; }
  .c7-church img { aspect-ratio: 4 / 3; object-position: 60% 100%; }
}

/* Stamp: solid border + outline instead of a double border, so it does not vanish on repaint */
#c7 .seal{
  border:3px solid #8b2d20;
  outline:2px solid #8b2d20; outline-offset:4px;
  will-change:transform; backface-visibility:hidden;
}
#c7 .seal.in{animation:st2 .7s ease-out both}
@keyframes st2{
  from{transform:scale(2.2) rotate(-6deg);opacity:0}
  to{transform:scale(1) rotate(-6deg);opacity:1}
}
</style>

<section id="c7" class="light" data-t="VII · Limasawa" hidden>

<div class="w" style="color:var(--ink)"><span class="ch" style="color:var(--br)">CHAPTER VII — THE DESTINATION</span>
<h2 style="color:var(--br)">Land at Limasawa</h2>

<p class="rv">The fog lifts. Having examined the voices, the geography and the history of the claim, the official conclusion can now be understood, not just announced.</p>

<ul class="rv">
<li><b>Eyewitness descriptions</b> read as internally consistent with Limasawa’s position and the short sail from Homonhon.</li>
<li><b>Latitudes</b> are imperfect but, together with direction, point to the Leyte–Limasawa area.</li>
<li><b>Sailing distances</b> to and from Mazaua fit better with Limasawa than with a far southern site.</li>
<li><b>Source evaluation</b> traces the Butuan reading to a later printed text.</li>
<li><b>Review panels</b> reached the same conclusion through documented reasoning.</li></ul>

<p class="fact">Recognition rests on the weight of the evidence, not on the similarity of modern place names. Butuan’s tradition remains an important part of the region’s historical memory, and scholarly debate may continue.</p>

<p class="q" style="color:var(--ink)">History is not simply about remembering what was written. It is about questioning, examining, and understanding the evidence left behind.</p>

<div class="seal" id="seal">VOYAGE COMPLETE<br><small>The investigation is yours</small></div>

<h3 style="color:var(--br)">Bibliography</h3>

<div id="bib" class="srcgrid"></div>

<p class="sm" style="color:var(--br)">Each source is labelled by type so that readers can weigh it. Open the source and read it directly: CHECK LINK only tests whether the address responds from your browser.</p>

<p class="sm" style="color:var(--br)">Image: St. Joseph Cathedral, Butuan City.</p></div>

<div class="c7-church">
  <img src="assets/images/Butuan_City.png" alt="St. Joseph Cathedral in Butuan City under a clear blue sky" loading="lazy" onerror="this.parentNode.style.display='none'">
</div>

</section>
`);
(window.INIT=window.INIT||[]).push(function(){
// bib
const SRC=[['OFFICIAL &amp; PANEL',[
['[1] Ending the Limasawa Controversy','NQC / NHCP','Official explainer of the NHCP position.','sec','SECONDARY · INSTITUTIONAL','https://www.nqc.gov.ph/en/resources/ending-the-limasawa-controversy/'],
['[2] Final Report of the Mojares Panel','NHCP, 2020','The panel’s full reasoning (PDF).','sec','SECONDARY · INSTITUTIONAL','https://www.nqc.gov.ph/wp-content/uploads/2020/07/Mojares-Panel-Report.pdf']]],
['EYEWITNESS TRADITION',[
['[3] Journal of Magellan’s Voyage','Antonio Pigafetta; Library of Congress','French manuscript copy, not the lost original.','pri','PRIMARY · MANUSCRIPT COPY','https://www.loc.gov/item/2021667606/'],
['[5] Log-Book of Francisco Albo','Francisco Albo; Hakluyt Society 1874, pp. 211–236','Published rendering of the pilot’s log, not the handwriting.','pri','PRIMARY · PUBLISHED RENDERING','https://www.gutenberg.org/files/74723/74723-h/74723-h.htm'],
['[4] The First Voyage Round the World','Pigafetta, trans. Lord Stanley of Alderley, 1874','Older English translation; cross-check it.','tr','TRANSLATION','https://www.gutenberg.org/files/74723/74723-h/74723-h.htm']]],
['SCHOLARSHIP',[
['[6] “Mazaua: The First Mass in the Philippines”','Tambara 34(2), 2017','Discussion of the arguments.','sec','SECONDARY · ARTICLE','https://tambara3.arisenlab.org/wp-content/uploads/2025/03/Tambara-34-no-2-2017-5-Mazaua.pdf']]],
['NEWS &amp; COMMENTARY (panel composition and reactions)',[
['[7] Complaint filed against panel','Philippine News Agency, 2021','Lists panel members; reports the complaint.','sec','SECONDARY · NEWS','https://alpha.pna.gov.ph/articles/1134168'],
['[8] LiCAS News report','LiCAS News','Reports the EO 55 origin and panel composition.','sec','SECONDARY · NEWS','https://philippines.licas.news/?p=153456'],
['[9] Limasawa, not Butuan','ABS-CBN News, Aug 2020','Reports NHCP Resolution No. 2, s. 2020.','sec','SECONDARY · NEWS','https://www.abs-cbn.com/news/08/20/20/limasawa-not-butuan-govt-historians-affirm-site-of-1521-easter-sunday-mass-in-ph'],
['[10] Pro-Butuan critique of the panel','Inquirer Opinion, Oct 2020','An opinion piece: a critic’s view, not a finding.','sec','SECONDARY · OPINION','https://opinion.inquirer.net/?p=134056']]]];
const MSG='We apologize for the inconvenience. This source is currently unavailable or could not be accessed. You may try again later or consult an alternative reliable reference.';
$('#bib').innerHTML=SRC.map(g=>'<h3>'+g[0]+'</h3>'+g[1].map(x=>'<article class="src '+x[3]+'"><span class="bdg">'+x[4]+'</span><h4>'+x[0]+'</h4><p>'+x[1]+'<br>'+x[2]+'</p><a href="'+x[5]+'" target="_blank" rel="noopener">Open ↗</a><button data-u="'+x[5]+'">CHECK LINK</button><p class="st" aria-live="polite"></p></article>').join('')).join('');
$$('#bib button').forEach(b=>b.onclick=()=>{const st=b.parentNode.querySelector('.st');st.textContent='Checking…';fetch(b.dataset.u,{mode:'no-cors',cache:'no-store'}).then(()=>st.textContent='The address responded from your browser. This does not confirm the content or its reliability.').catch(()=>st.textContent=MSG)});
});
