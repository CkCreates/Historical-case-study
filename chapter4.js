/* Supplementary Archive — not part of the numbered chapter sequence.
   Opened only through the Archive buttons (homepage, Chapter V, Chapter VI). */
document.write(`
<section id="archive" hidden class="arch" data-t="Archive">
<div class="w" style="max-width:980px"><span class="ch">SUPPLEMENTARY ARCHIVE — THE VOICES OF THE VOYAGE</span>
<h2>The Archive</h2>
<p class="rv"><b>Antonio Pigafetta</b>, a Venetian traveler aboard the fleet, kept a journal and wrote a narrative that records Mazaua, its rulers and a latitude. <b>Francisco Albo</b>, a pilot, kept a navigational log of positions and courses. Choose a document from the desk to open it. Each card states exactly what kind of document it is.</p>
<div class="docs" id="docs"></div>
<span class="hand">Original ≠ copy ≠ transcription ≠ translation. Know which you are reading.</span></div></section>
`);
(window.INIT=window.INIT||[]).push(function(){
const DOCS=[
['Pigafetta narrative (Library of Congress copy)','Antonio Pigafetta (author); copyist unknown','Original written c.1522–1525; this copy is later','French manuscript copy — not the lost original journal and not the Italian Ambrosiana text','Preserves Pigafetta’s account of Mazaua, its rulers and the Easter Mass in a French-language manuscript tradition.','https://www.loc.gov/item/2021667606/','Digitized manuscript: open the link to view the page images.'],
['Stanley translation (1874)','Pigafetta; translated by Lord Stanley of Alderley','Published 1874, Hakluyt Society','Modern English translation (19th century) of Pigafetta and other contemporary documents','Accessible English text; older than modern scholarly translations and should be cross-checked.','https://www.gutenberg.org/files/74723/74723-h/74723-h.htm','Read the Project Gutenberg edition at the link.'],
['Log-Book of Francisco Albo','Francisco Albo (pilot)','1519–1522 voyage; published 1874 (pp. 211–236)','A later published English rendering of a navigational log — not a photograph of the original handwriting','Records the pilot’s daily positions and courses. Provenance of the manuscript: see the Hakluyt volume’s notes and [2].','https://www.gutenberg.org/files/74723/74723-h/74723-h.htm','Gutenberg is a transcription of a published book, not the manuscript.'],
['Mojares Panel Report','Resil Mojares and panel, NHCP','2020','Modern scholarly report (secondary source)','The official reasoning for recognizing Limasawa.','https://www.nqc.gov.ph/wp-content/uploads/2020/07/Mojares-Panel-Report.pdf','PDF report from the National Quincentennial Committee.'],
['Skelton’s Pigafetta edition','R. A. Skelton','Yale University Press, 1969; Dover reprint, 1994','Modern scholarly translation from surviving manuscripts','A more reliable modern edition than 19th-century translations.','https://www.nqc.gov.ph/en/resources/ending-the-limasawa-controversy/','The link opens the NHCP explainer [1], which shows how these texts are cited. Skelton’s edition itself is available through library catalogs.'],
['“Mazaua: The First Mass in the Philippines”','Tambara journal article','2017 (Vol. 34, No. 2)','Modern scholarly article (secondary)','Discusses arguments in the controversy.','https://tambara3.arisenlab.org/wp-content/uploads/2025/03/Tambara-34-no-2-2017-5-Mazaua.pdf','Open the PDF at the link.']];
$('#docs').innerHTML=DOCS.map((d,i)=>`<button class="doc" data-i="${i}"><b>${d[0]}</b>${d[3]}<br><small>Click to open</small></button>`).join('');
const dlg=$('#dlg');
$$('.doc').forEach(b=>b.onclick=()=>{const d=DOCS[b.dataset.i];$('#dt').textContent=d[0];$('#dd').innerHTML=[['Author',d[1]],['Date',d[2]],['Document type',d[3]],['Significance',d[4]],['Reading note',d[6]]].map(x=>`<dt>${x[0].toUpperCase()}</dt><dd>${x[1]}</dd>`).join('');$('#dl').href=d[5];dlg.showModal()});
$('#cl').onclick=()=>dlg.close();
});
