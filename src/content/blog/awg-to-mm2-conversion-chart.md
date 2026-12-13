---
title: "AWG to mm2 Conversion Chart and How to Read Wire Gauge Sizes"
slug: "awg-to-mm2-conversion-chart"
description: "AWG to mm2 conversion chart from 24 AWG to 250 kcmil, why gauge numbers run backwards, how stranded wire is sized and how to match AWG to metric cable."
seoTitle: "AWG to mm2 Conversion Chart - Electrician Times"
focusKeyword: "awg to mm2 conversion"
publishDate: "2026-12-13T06:18:07Z"
author: "Steven"
categories: ["wire", "cable"]
tags: ["awg", "wire gauge", "wire sizing", "conductors"]
primaryCategory: "wire"
featuredImage: "/wp-content/uploads/2026/12/awg-to-mm2-conversion-chart.webp"
featuredImageAlt: "Close view of a bare stranded copper conductor twisted on a pale gray surface"
featuredImageWidth: 1200
featuredImageHeight: 675
ogImage: "/wp-content/uploads/2026/12/awg-to-mm2-conversion-chart.webp"
draft: false
format: "html"
faq:
  - question: "What is 12 AWG in mm2?"
    answer: "12 AWG has a cross-sectional area of about 3.31 mm2 and a diameter of about 2.05 mm. There is no metric cable of exactly that size. The nearest standard metric sizes are 2.5 mm2, which is smaller, and 4 mm2, which is larger."
  - question: "What is 14 AWG in mm2?"
    answer: "14 AWG works out to about 2.08 mm2, with a diameter of roughly 1.63 mm. It sits between the metric 1.5 mm2 and 2.5 mm2 sizes, so it is not a direct match for either."
  - question: "Is 2.5 mm2 the same as 12 gauge?"
    answer: "No. At 2.5 mm2 the metric cable falls between 14 AWG at 2.08 mm2 and 12 AWG at 3.31 mm2. People often call them equivalent because both are common general-purpose circuit sizes, but 2.5 mm2 has about a quarter less copper than 12 AWG."
  - question: "What does 1/0 or 4/0 mean on a cable?"
    answer: "They are spoken as one aught and four aught, and they are gauges larger than 1 AWG. The sequence runs 1, 1/0, 2/0, 3/0 and 4/0, with each step getting thicker. 4/0 is about 107 mm2, and anything bigger than that is labeled in kcmil instead."
  - question: "What is kcmil and how do I convert it to mm2?"
    answer: "Kcmil means thousands of circular mils, the unit used for conductors larger than 4/0. Multiply the kcmil figure by about 0.507 to get square millimeters, so 250 kcmil is roughly 127 mm2 and 500 kcmil is roughly 253 mm2."
  - question: "Is stranded wire the same size as solid wire of the same gauge?"
    answer: "The copper area is close to the same, which is what the gauge describes. The overall diameter of the stranded conductor is larger because of the small gaps between strands, so a stranded wire will measure fatter with calipers and may need a larger terminal or connector."
  - question: "Does AWG apply to aluminum wire?"
    answer: "Yes. AWG is a measure of size, not material, so 6 AWG aluminum has the same diameter and area as 6 AWG copper. Aluminum carries less current for the same area, so it is usually installed one or two sizes larger to do the same job."
  - question: "Why do speaker cables and car audio cables seem thinner than their gauge?"
    answer: "Some low-cost cables use thick insulation or copper-clad aluminum strands, and some are sold by a loose gauge rating rather than measured copper area. If the size matters, strip a short piece and count and measure the strands, or buy cable whose maker publishes the conductor area."
  - question: "What is the difference between AWG and SWG?"
    answer: "SWG, the Standard Wire Gauge, is an older British system with its own numbers and diameters. A given number does not mean the same size in both systems, so 14 SWG and 14 AWG are different wires. Modern UK and European electrical cable is sold in mm2 instead of either gauge."
  - question: "Can I convert mm2 to AWG with a formula?"
    answer: "Yes. Take the area in mm2, find the diameter with d equals the square root of 4A divided by pi, then gauge n equals 36 minus 39 times the log base 92 of d divided by 0.127. In practice a chart is faster and the answer will rarely land on a whole gauge number anyway."
  - question: "Why does the gauge printed on my cable jacket not match my measurement?"
    answer: "You may be measuring over the insulation, or measuring a stranded conductor across its outside diameter. Measure a bare solid conductor, or measure one strand and multiply its area by the strand count. Insulation thickness varies widely between cable types and tells you nothing about gauge."
---

<p>US wire is sized in AWG, nearly everyone else sizes it in square millimeters, and the two systems do not line up neatly. If you are reading a European equipment manual, buying imported cable, or wiring a solar or marine setup with metric terminals, you need a reliable way to go from one to the other. You also need to know why a bigger AWG number means a thinner wire, because that trips up more apprentices than anything else on a cable jacket.</p>
<p>This article gives you an AWG to mm2 conversion chart built from the fixed definitions of the gauge, explains where the backwards numbering comes from, shows how stranded wire is measured, and matches AWG to the standard metric cable sizes. One thing it deliberately leaves out is how many amps each size can carry. That comes from your local code tables, and we explain why below.</p>

<h2>AWG to mm2 Conversion Chart</h2>
<p>Every value here is a physical dimension, not a rating, so it does not change with code edition or country. Diameter and area are for a single solid round conductor. Figures are rounded to two or three places.</p>
<table>
<thead>
<tr><th>AWG</th><th>Diameter (mm)</th><th>Diameter (in)</th><th>Area (mm2)</th><th>Area (circular mils)</th></tr>
</thead>
<tbody>
<tr><td>24</td><td>0.511</td><td>0.0201</td><td>0.205</td><td>404</td></tr>
<tr><td>22</td><td>0.644</td><td>0.0253</td><td>0.326</td><td>642</td></tr>
<tr><td>20</td><td>0.812</td><td>0.0320</td><td>0.518</td><td>1,020</td></tr>
<tr><td>18</td><td>1.024</td><td>0.0403</td><td>0.823</td><td>1,620</td></tr>
<tr><td>16</td><td>1.291</td><td>0.0508</td><td>1.31</td><td>2,580</td></tr>
<tr><td>14</td><td>1.628</td><td>0.0641</td><td>2.08</td><td>4,110</td></tr>
<tr><td>12</td><td>2.053</td><td>0.0808</td><td>3.31</td><td>6,530</td></tr>
<tr><td>10</td><td>2.588</td><td>0.1019</td><td>5.26</td><td>10,380</td></tr>
<tr><td>8</td><td>3.264</td><td>0.1285</td><td>8.37</td><td>16,510</td></tr>
<tr><td>6</td><td>4.115</td><td>0.1620</td><td>13.3</td><td>26,240</td></tr>
<tr><td>4</td><td>5.189</td><td>0.2043</td><td>21.2</td><td>41,740</td></tr>
<tr><td>3</td><td>5.827</td><td>0.2294</td><td>26.7</td><td>52,620</td></tr>
<tr><td>2</td><td>6.544</td><td>0.2576</td><td>33.6</td><td>66,360</td></tr>
<tr><td>1</td><td>7.348</td><td>0.2893</td><td>42.4</td><td>83,690</td></tr>
<tr><td>1/0</td><td>8.251</td><td>0.3249</td><td>53.5</td><td>105,600</td></tr>
<tr><td>2/0</td><td>9.266</td><td>0.3648</td><td>67.4</td><td>133,100</td></tr>
<tr><td>3/0</td><td>10.405</td><td>0.4096</td><td>85.0</td><td>167,800</td></tr>
<tr><td>4/0</td><td>11.684</td><td>0.4600</td><td>107.2</td><td>211,600</td></tr>
<tr><td>250 kcmil</td><td>n/a</td><td>n/a</td><td>126.7</td><td>250,000</td></tr>
</tbody>
</table>
<p>Above 4/0 the gauge numbers stop and conductors are named by area in kcmil, thousands of circular mils. One kcmil is about 0.507 mm2, so you can convert any size in that range with a single multiplication. A circular mil, for reference, is the area of a circle one thousandth of an inch across, which is why the circular mil figure for a solid wire is simply its diameter in mils squared.</p>

<h2>Why AWG Numbers Run Backwards</h2>
<p>The gauge started as a count of drawing operations. Wire is made by pulling a rod through a series of dies, each one slightly smaller than the last. The more passes, the thinner the wire, so a higher number meant more work and a smaller conductor. That habit survived long after the number stopped describing any real factory process.</p>
<p>Today the scale is pure math. It is fixed at two points: 36 AWG is 0.005 inch in diameter and 4/0 is 0.46 inch. Between them sit 39 equal geometric steps, so each gauge is about 1.123 times the diameter of the next smaller one. The full set of nominal diameters and areas is published in <a href="https://store.astm.org/b0258-18.html" target="_blank" rel="noopener">ASTM B258, the AWG size standard</a>, and every chart worth trusting, including the one above, is calculated from it.</p>
<p>The formula, if you ever need a gauge the chart skips, is diameter in mm equals 0.127 times 92 raised to the power of (36 minus n) divided by 39. For 1/0 through 4/0 you plug in 0, minus 1, minus 2 and minus 3. Square the diameter and multiply by 0.7854 to get the area.</p>

<h2>Rules of Thumb for Reading Gauge Without a Chart</h2>
<p>Because the steps are geometric, a few patterns hold across the whole scale. They are close approximations, good enough for a quick sanity check on site:</p>
<ul>
<li><strong>Three gauges doubles the area.</strong> 10 AWG has about twice the copper of 13 AWG, and 12 AWG has about twice the copper of 15 AWG. Go the other way and three gauges halves it.</li>
<li><strong>Six gauges doubles the diameter.</strong> 10 AWG is very nearly twice as thick across as 16 AWG.</li>
<li><strong>Ten gauges multiplies the area by ten.</strong> 2 AWG at 33.6 mm2 is about ten times 12 AWG at 3.31 mm2.</li>
<li><strong>Resistance follows area.</strong> Copper 10 AWG is close to 1 ohm per 1,000 feet at room temperature, so every three gauges smaller roughly doubles that figure.</li>
<li><strong>Even numbers dominate.</strong> Building wire is almost always sold in even gauges from 14 up, so in practice each size you handle is about 1.6 times the area of the one below it.</li>
</ul>
<p>That last point matters when you convert. The gap between neighboring sizes is big, so a small conversion error can land you a full size off.</p>

<h2>Matching AWG to Metric Cable Sizes</h2>
<p>Metric cable comes in a fixed series of nominal areas set by <a href="https://webstore.iec.ch/en/publication/90329" target="_blank" rel="noopener">IEC 60228 for insulated cable conductors</a>: 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120 mm2 and on up. None of them is an exact AWG size. The closest pairs look like this:</p>
<table>
<thead>
<tr><th>Metric size</th><th>Nearest smaller AWG</th><th>Nearest larger AWG</th></tr>
</thead>
<tbody>
<tr><td>0.75 mm2</td><td>20 AWG (0.52)</td><td>18 AWG (0.82)</td></tr>
<tr><td>1.5 mm2</td><td>16 AWG (1.31)</td><td>14 AWG (2.08)</td></tr>
<tr><td>2.5 mm2</td><td>14 AWG (2.08)</td><td>12 AWG (3.31)</td></tr>
<tr><td>4 mm2</td><td>12 AWG (3.31)</td><td>10 AWG (5.26)</td></tr>
<tr><td>6 mm2</td><td>10 AWG (5.26)</td><td>8 AWG (8.37)</td></tr>
<tr><td>10 mm2</td><td>8 AWG (8.37)</td><td>6 AWG (13.3)</td></tr>
<tr><td>16 mm2</td><td>6 AWG (13.3)</td><td>4 AWG (21.2)</td></tr>
<tr><td>35 mm2</td><td>2 AWG (33.6)</td><td>1 AWG (42.4)</td></tr>
<tr><td>50 mm2</td><td>1 AWG (42.4)</td><td>1/0 (53.5)</td></tr>
<tr><td>70 mm2</td><td>2/0 (67.4)</td><td>3/0 (85.0)</td></tr>
</tbody>
</table>
<p>When you substitute one system for the other, go to the larger conductor, never the smaller. If a manual calls for 4 mm2 and you only have AWG on the truck, that means 10 AWG, not 12. Rounding down to the nearest number on paper quietly removes copper from the circuit.</p>
<p>A second wrinkle: each metric size also carries a maximum resistance per kilometer, and that limit counts as much as the geometry. A cable can meet the resistance limit for 2.5 mm2 while its measured copper area comes in a little under 2.5, and that is fully compliant. If you are working the other way, from a conductor area to the right circuit, our explanation of <a href="/how-to-calculate-wire-cross-section/">calculating wire cross-section from load</a> covers the metric method.</p>

<h2>Solid vs Stranded Wire and What the Gauge Means</h2>
<p>The AWG number describes the total cross-sectional area of the metal, not the outside diameter of the bundle. A stranded 12 AWG conductor contains about the same 3.31 mm2 of copper as solid 12 AWG, spread across several thinner strands. Building wire in the larger sizes is commonly 7 or 19 strands, while flexible cords and welding cable use dozens or hundreds of very fine ones.</p>
<p>Round strands cannot pack together without gaps, so the stranded version is fatter across than the solid one even with the same copper inside. That has practical consequences:</p>
<ul>
<li>A stranded conductor may not fit a terminal, lug or push-in connector sized tightly for solid wire of the same gauge.</li>
<li>Calipers across a stranded bundle will read a gauge or so too large if you treat it as solid.</li>
<li>Fine-stranded conductors can splay under a plain screw terminal, so use terminals rated for them or a ferrule where the maker allows it.</li>
</ul>
<p>Solid wire is cheaper, holds its shape in a box and is standard for small branch circuits. Stranded wire survives bending and vibration, which is why it is used in conduit pulls of larger sizes, in vehicles and in anything that moves. The flexible conductors in cords are sized the same way, and the gauge printed on a cord jacket is a big part of choosing one, as our guide to <a href="/extension-cord-safety-guide/">using extension cords without overheating</a> explains.</p>

<h2>How to Identify the Gauge of a Wire You Already Have</h2>
<p>Start with the jacket. Cable and building wire are printed or embossed with the size, the number of conductors, the metal and the insulation type, for example 12-2 with ground or 10 AWG CU THHN. If the printing is gone, you can measure a bare offcut. Never strip, cut or measure a conductor that might be live, and do not open a panel to look at wire sizes. The bus bars and service conductors inside a panel stay energized even with the main breaker off, so leave that to a licensed electrician.</p>
<p>On a spare length of wire that is not connected to anything:</p>
<ol>
<li>Strip about half an inch of insulation so you are measuring bare metal only.</li>
<li>For solid wire, measure the diameter with calipers or a micrometer at two points at right angles, and average them.</li>
<li>For stranded wire, separate one strand, measure it, and count the total number of strands.</li>
<li>Work out the area of one strand as 0.7854 times its diameter squared, then multiply by the strand count.</li>
<li>Look the diameter or area up in the chart and take the nearest gauge.</li>
</ol>
<p>A wire stripper with marked gauge holes gives a quick check on solid conductors, though it will not separate neighboring sizes reliably on stranded wire. Insulation color tells you the conductor's job, not its size, and the color schemes differ by country, as our comparison of <a href="/electrical-wire-colors-us-uk-eu-compared/">US, UK and European wire colors</a> shows.</p>

<h2>Why This Chart Has No Amp Ratings</h2>
<p>You will find plenty of charts online that print an amp figure next to each gauge. Treat those with suspicion. How much current a conductor can carry safely depends on its insulation temperature rating, the terminals it lands on, whether it runs in free air, in conduit or bundled with other loaded conductors, the ambient temperature, the length of the run and the rules in force where you work. The same 12 AWG copper conductor can have several different permitted ratings depending on those conditions, and a 2.5 mm2 cable in Europe is rated by a different method again.</p>
<p>That is why we do not publish ampacity figures here. Size your conductors from the current ampacity tables in the code your jurisdiction has adopted, such as the NEC in the US or the national wiring rules in the UK, Canada or Australia, and ask your local building department or a licensed electrician which edition applies. Material matters too: AWG is the same size scale for copper and aluminum, but aluminum needs a larger gauge for the same load, which we cover in our guide to <a href="/aluminum-vs-copper-wiring-differences/">copper and aluminum wire differences</a>.</p>

<h2>Using the Chart on Real Jobs</h2>
<p>Most of the time you will reach for this chart when equipment and supply disagree: a European heat pump that asks for 6 mm2, a solar charge controller with terminals rated in mm2, or an imported machine cord you want to identify. Convert the figure, step up to the next AWG size where they do not match, and then confirm that size against your local ampacity tables and the terminal rating on the equipment.</p>
<p>On long runs, the chart is also your starting point for checking losses, because the area column feeds straight into the formula for <a href="/voltage-drop-calculation/">calculating voltage drop on a circuit</a>. A size that is legal for the current can still lose too many volts over 150 feet. And if a run needs a conductor bigger than 6 AWG, or any work inside the panel, bring in a licensed electrician to size it and connect it.</p>
