/* Chapter 6 — The Panel */
document.write(`
<style>

#c6 .w {
    max-width: 960px;
}

#c6 .ch {
    display: block;
    letter-spacing: 4px;
    font-size: 13px;
    margin-bottom: 32px;
    opacity: 0.8;
}

#c6 h2 {
    font-size: clamp(38px, 4vw, 52px);
    margin-bottom: 30px;
    padding-bottom: 18px;
    border-bottom: 1px solid rgba(139, 113, 67, 0.4);
}

#c6 .pan > div > p:first-of-type {
    line-height: 1.85;
    margin-bottom: 28px;
}

#c6 ul {
    list-style: none;
    padding: 0;
    margin: 25px 0 30px;
}

#c6 ul li {
    position: relative;
    padding: 14px 18px 14px 40px;
    margin-bottom: 10px;
    line-height: 1.7;
    background: rgba(139, 113, 67, 0.07);
    border-left: 3px solid var(--br);
    border-radius: 2px;
}

#c6 ul li::before {
    content: "◆";
    position: absolute;
    left: 15px;
    top: 17px;
    font-size: 10px;
    color: var(--br);
}

#c6 ul li b {
    color: #735537;
}

#c6 a {
    color: #80623c;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    transition: color 0.2s ease;
}

#c6 a:hover {
    color: #b08b4e;
}


#c6 .tl {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
    margin-top: 40px !important;
    padding-top: 25px;
    border-top: 1px solid rgba(139, 113, 67, 0.35);
}

#c6 .tl > div {
    min-width: 0;
    box-sizing: border-box;
    padding: 15px;
    line-height: 1.5;
    background: rgba(139, 113, 67, 0.08);
    border-top: 2px solid var(--br);
    border-radius: 3px;
    transition: transform 0.2s ease,
                background 0.2s ease;
}

#c6 .tl > div:hover {
    transform: translateY(-4px);
    background: rgba(139, 113, 67, 0.15);
}

#c6 .tl > div b {
    display: block;
    font-size: 19px;
    white-space: nowrap;
    margin-bottom: 10px;
    color: #80623c;
}

/* Timeline decorations from the base stylesheet are replaced by the card layout */
#c6 .tl::before,
#c6 .tl::after,
#c6 .tl > div::before,
#c6 .tl > div::after {
    display: none !important;
}


@media (max-width: 850px) {
    #c6 .tl {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
    }

    #c6 .tl > div:last-child {
        grid-column: 1 / -1;
    }
}


@media (max-width: 500px) {

    #c6 .w {
        width: 100%;
    }

    #c6 .ch {
        font-size: 10px;
        letter-spacing: 2px;
        margin-bottom: 22px;
    }

    #c6 h2 {
        font-size: 34px;
        margin-bottom: 22px;
        padding-bottom: 13px;
    }

    #c6 .pan > div > p:first-of-type {
        line-height: 1.7;
    }

    #c6 ul li {
        padding: 12px 12px 12px 34px;
        font-size: 15px;
        line-height: 1.65;
    }

    #c6 ul li::before {
        left: 12px;
        top: 15px;
    }

    #c6 .tl {
        grid-template-columns: 1fr;
        gap: 12px;
        margin-top: 28px !important;
        padding-top: 20px;
    }

    #c6 .tl > div {
        padding: 14px 16px;
        line-height: 1.5;
    }

    #c6 .tl > div b {
        font-size: 18px;
        margin-bottom: 5px;
    }
}

#c6 .pan{margin-bottom:10px}
#c6 .pan figcaption{color:var(--ink)}
</style>

<section id="c6" class="par" data-t="VI · Inquiry">
<div class="w">

<span class="ch" style="color:var(--br)">
CHAPTER VI — THE HISTORICAL INVESTIGATION
</span>

<h2>The Panel</h2>

<div class="pan">
<figure>
<div class="ph" id="mojPh"><svg viewBox="0 0 100 130" width="60%" aria-hidden="true"><circle cx="50" cy="42" r="22" fill="#76543A"/><path d="M10 130c0-35 18-52 40-52s40 17 40 52z" fill="#76543A"/></svg></div>
<figcaption>Dr. Resil B. Mojares, chair of the Mojares Panel.</figcaption>
</figure>

<div>
<p class="rv">
Philippine historical institutions reviewed the question more than once.
The most recent and detailed review was by the <b>Mojares Panel</b>
(2019–2020), convened by the National Historical Commission of the
Philippines as the quincentennial approached, to settle a long-standing
dispute through a transparent re-examination.
</p>

<ul class="rv">
<li>
<b>Evidence examined:</b> the Pigafetta narratives, Albo’s log and other
contemporary accounts.
</li>

<li>
<b>Method:</b> compare the sources with each other, test latitudes,
distances and directions, and examine how the Butuan reading arose.
</li>

<li>
<b>Conclusion:</b> the panel found the evidence favors Limasawa, and
the NHCP affirmed Limasawa as the site of the first Mass.
</li>
</ul>

<p class="rv">
Read the full reasoning rather than a summary:
<a href="https://www.nqc.gov.ph/wp-content/uploads/2020/07/Mojares-Panel-Report.pdf" target="_blank" rel="noopener">
Final Report of the Mojares Panel [2]
</a>
and
<a href="https://www.nqc.gov.ph/en/resources/ending-the-limasawa-controversy/" target="_blank" rel="noopener">
Ending the Limasawa Controversy [1]
</a>, which also cover the NHCP resolution. This summary is deliberately brief;
page references, vote counts and resolution numbers are given in those documents.
</p>
</div>
</div>

<div class="tl rv" style="margin-top:30px">

<div>
<b>1521</b>
Mass at Mazaua.
</div>

<div>
<b>1550</b>
Ramusio’s printed text.
</div>

<div>
<b>1874</b>
Hakluyt Society publishes English translations incl. Albo’s log.
<a href="https://www.gutenberg.org/files/74723/74723-h/74723-h.htm" target="_blank" rel="noopener">[4][5]</a>
</div>

<div>
<b>2019–2020</b>
Mojares Panel review.
</div>

<div>
<b>2021</b>
Quincentenary commemoration.
</div>

</div>

<div class="vrow">
<button class="btn" type="button" data-arc>EXPLORE THE SUPPLEMENTARY ARCHIVE</button>
<p>Seen the evidence? Complete your voyage.</p>
<button class="btn" type="button" id="vc">VOYAGE COMPLETE</button>
</div>

</div>
</section>
`);

(window.INIT=window.INIT||[]).push(function(){
$('#vc').onclick=()=>{
  const c7=$('#c7');
  if(!c7)return;
  c7.hidden=false;
  const nb=$('#nav [data-id="c7"]'); if(nb) nb.hidden=false;
  c7.scrollIntoView();
  setTimeout(()=>$('#seal').classList.add('in'),700);
};
// Portrait: shown when assets/images/mojares.jpg exists; otherwise the neutral silhouette stays.
const i=new Image();
i.onload=()=>{i.alt='Portrait of Resil B. Mojares, chair of the Mojares Panel';i.loading='lazy';$('#mojPh').replaceWith(i)};
i.src='assets/images/mojares.jpg';
});
