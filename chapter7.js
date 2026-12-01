/* Chapter 7 of the Mazaua voyage */
document.write(`
<style>

#c7 .w {
    max-width: 960px;
}

#c7 .ch {
    display: block;
    letter-spacing: 4px;
    font-size: 13px;
    margin-bottom: 32px;
    opacity: 0.8;
}

#c7 h2 {
    font-size: clamp(38px, 4vw, 52px);
    margin-bottom: 30px;
    padding-bottom: 18px;
    border-bottom: 1px solid rgba(139, 113, 67, 0.4);
}

#c7 .w > p:first-of-type {
    line-height: 1.85;
    margin-bottom: 28px;
}

#c7 ul {
    list-style: none;
    padding: 0;
    margin: 25px 0 30px;
}

#c7 ul li {
    position: relative;
    padding: 14px 18px 14px 40px;
    margin-bottom: 10px;
    line-height: 1.7;
    background: rgba(139, 113, 67, 0.07);
    border-left: 3px solid var(--br);
    border-radius: 2px;
}

#c7 ul li::before {
    content: "◆";
    position: absolute;
    left: 15px;
    top: 17px;
    font-size: 10px;
    color: var(--br);
}

#c7 ul li b {
    color: #735537;
}

#c7 a {
    color: #80623c;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    transition: color 0.2s ease;
}

#c7 a:hover {
    color: #b08b4e;
}


#c7 .tl {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
    margin-top: 40px !important;
    padding-top: 25px;
    border-top: 1px solid rgba(139, 113, 67, 0.35);
}

#c7 .tl > div {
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

#c7 .tl > div:hover {
    transform: translateY(-4px);
    background: rgba(139, 113, 67, 0.15);
}

#c7 .tl > div b {
    display: block;
    font-size: 19px;
    white-space: nowrap;
    margin-bottom: 10px;
    color: #80623c;
}

/* Remove old timeline decorations */
#c7 .tl::before,
#c7 .tl::after,
#c7 .tl > div::before,
#c7 .tl > div::after {
    display: none !important;
}


@media (max-width: 850px) {
    #c7 .tl {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
    }

    #c7 .tl > div:last-child {
        grid-column: 1 / -1;
    }
}


@media (max-width: 500px) {

    #c7 .w {
        width: 100%;
    }

    #c7 .ch {
        font-size: 10px;
        letter-spacing: 2px;
        margin-bottom: 22px;
    }

    #c7 h2 {
        font-size: 34px;
        margin-bottom: 22px;
        padding-bottom: 13px;
    }

    #c7 .w > p:first-of-type {
        line-height: 1.7;
    }

    #c7 ul li {
        padding: 12px 12px 12px 34px;
        font-size: 15px;
        line-height: 1.65;
    }

    #c7 ul li::before {
        left: 12px;
        top: 15px;
    }

    #c7 .tl {
        grid-template-columns: 1fr;
        gap: 12px;
        margin-top: 28px !important;
        padding-top: 20px;
    }

    #c7 .tl > div {
        padding: 14px 16px;
        line-height: 1.5;
    }

    #c7 .tl > div b {
        font-size: 18px;
        margin-bottom: 5px;
    }
}
</style>

<section id="c7" class="par" data-t="VII · Inquiry">
<div class="w">

<span class="ch" style="color:var(--br)">
CHAPTER VII — THE HISTORICAL INVESTIGATION
</span>

<h2>The Panel</h2>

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
<a href="https://www.nqc.gov.ph/wp-content/uploads/2020/07/Mojares-Panel-Report.pdf" target="_blank">
Final Report of the Mojares Panel [2]
</a>
and
<a href="https://www.nqc.gov.ph/en/resources/ending-the-limasawa-controversy/" target="_blank">
Ending the Limasawa Controversy [1]
</a>, which also cover the NHCP resolution. I have summarized only broadly
here; specific page numbers, vote counts and resolution numbers should be
taken from those documents.
</p>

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
<a href="https://www.gutenberg.org/files/74723/74723-h/74723-h.htm" target="_blank">[4][5]</a>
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
</div>
</section>
`);

