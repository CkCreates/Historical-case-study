/* Chapter 4 — Navigating the Evidence */
document.write(`
<section id="c4" class="sea hmap" data-t="IV · Geography">

<div class="w" style="max-width:980px"><span class="ch">CHAPTER IV — NAVIGATING THE EVIDENCE</span>
<h2>Test the Evidence</h2>

<p>Tap a place for details. Switch the route and toggle the recorded latitudes. Positions are plotted from approximate modern coordinates on a schematic grid (no coastlines drawn).</p>

<div class="ctl" id="ctl"><button class="on" data-r="L">ROUTE VIA LIMASAWA</button><button data-r="M">ROUTE VIA MASAO</button>
<button data-lat="9.667" aria-pressed="false">PIGAFETTA 9°40′</button><button data-lat="9.333" aria-pressed="false">ALBO 9°20′</button><button data-lat="9" aria-pressed="false">GENOESE PILOT 9°00′</button></div>

<div id="map2"></div>

<div id="info" aria-live="polite">Select Homonhon, Limasawa, Masao or Cebu on the map.</div>

<h3>Distance from Homonhon (straight line, approximate)</h3>
<div class="bars" id="bars"></div>

<p class="interp"><span class="tag">HOW TO READ THIS</span>Sixteenth-century latitudes were taken with astrolabes and quadrants from a rocking deck; errors of a quarter of a degree or more were normal. They are clues, not GPS fixes. The three recorded values differ from one another, so no single latitude settles the matter — they must be weighed with distance, direction and the route to Cebu. Note, too, that the lowest value (9°00′) sits near Masao’s modern latitude, while Pigafetta’s 9°40′ lies closer to Limasawa. Latitude alone is mixed; the panel’s case rests on the whole body of evidence.<a href="https://www.nqc.gov.ph/wp-content/uploads/2020/07/Mojares-Panel-Report.pdf">[2]</a></p></div></section>
`);
(window.INIT=window.INIT||[]).push(function(){
$('#map2').innerHTML=map(2);
// interactive map
const D={H:'Homonhon (~10°43′N): anchorage of the fleet in mid-March 1521, as given in the narratives.',L:'Limasawa (~9°55′N, 125°05′E), Southern Leyte. Candidate recognized by the NHCP.',M:'Masao, Butuan (~8°57′N, 125°30′E), Agusan del Norte. Candidate argued by Butuan advocates.',C:'Cebu (~10°18′N): next major destination, reached in early April 1521.'};
$$('#map2 .pt').forEach(p=>{const f=()=>{const k=p.dataset.k;$('#info').innerHTML='<b>'+P[k][2]+'</b><br>'+D[k]+(k=='L'||k=='M'?'<br>Straight-line distance from Homonhon: about '+hav(P.H,P[k])+' km.':'')};p.onclick=f;p.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();f()}}});
$$('#ctl button[data-r]').forEach(b=>b.onclick=()=>{$$('#ctl button[data-r]').forEach(x=>x.classList.toggle('on',x==b));$('#map2 .rL').setAttribute('opacity',b.dataset.r=='L'?1:0);$('#map2 .rM').setAttribute('opacity',b.dataset.r=='M'?1:0)});
const col={'9.667':'#E8D8B5','9.333':'#8fb5c9','9':'#d98b6a'};
$$('#ctl button[data-lat]').forEach(b=>b.onclick=()=>{const on=b.classList.toggle('on');b.setAttribute('aria-pressed',on);$('#map2 .lats').innerHTML=$$('#ctl button[data-lat].on').map(x=>{const y=(11-x.dataset.lat)*200;return `<path class="lat" d="M0 ${y}H520" stroke="${col[x.dataset.lat]}"/><text x="300" y="${y-4}" fill="${col[x.dataset.lat]}">${x.textContent}</text>`}).join('')});
const dL=hav(P.H,P.L),dM=hav(P.H,P.M);
$('#bars').innerHTML=`<div class="bar"><span>Limasawa</span><i data-w="${dL/2.6}%"></i></div><div class="bar"><span>Masao</span><i data-w="${dM/2.6}%"></i></div><p class="sm">≈ ${dL} km vs ≈ ${dM} km. Compare with the distance stated in the narrative using the sources in [2] and [3].</p>`;
});
