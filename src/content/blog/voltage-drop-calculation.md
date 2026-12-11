---
title: "Voltage Drop Calculation: Causes, the Formula and How to Fix It"
slug: "voltage-drop-calculation"
description: "How to calculate voltage drop with the K formula, a worked example on a 100 foot run, what makes the drop worse and the practical ways to bring it down."
seoTitle: "Voltage Drop Calculation and Formula - Electrician Times"
focusKeyword: "voltage drop calculation"
publishDate: "2026-12-11T06:08:07Z"
author: "Steven"
categories: ["wire", "cable"]
tags: ["voltage drop", "wire sizing", "conductors", "circuit design"]
primaryCategory: "wire"
featuredImage: "/wp-content/uploads/2026/12/voltage-drop-calculation.webp"
featuredImageAlt: "Cable reel with a long tangle of cord feeding a work light on a bare floor"
featuredImageWidth: 1200
featuredImageHeight: 675
ogImage: "/wp-content/uploads/2026/12/voltage-drop-calculation.webp"
draft: false
format: "html"
faq:
  - question: "What is an acceptable amount of voltage drop?"
    answer: "A common design target in the US is no more than 3 percent on a branch circuit and 5 percent from the service to the farthest outlet. In most US code editions that figure is a recommendation, not a rule, and other countries set their own limits. Equipment with a narrow voltage tolerance may need a tighter figure than either."
  - question: "Do I use the one-way or the round-trip length in the formula?"
    answer: "Use the one-way length from the source to the load. The 2 in the single-phase formula already accounts for the current traveling out on one conductor and back on the other. If you enter the round-trip length and keep the 2, you double the answer."
  - question: "Does voltage drop waste electricity?"
    answer: "Yes. The voltage lost in a conductor multiplied by the current flowing through it is power turned into heat inside the wire. On a heavily loaded long run that can be tens of watts, paid for on the meter and delivered nowhere useful."
  - question: "Why does my outlet read 120 volts when nothing is plugged in?"
    answer: "Voltage drop only happens when current flows. With no load, the meter sees the full supply voltage no matter how long or thin the wire is. To see the drop, compare a reading with the circuit idle against a reading taken with a known heavy load running."
  - question: "Will a larger breaker fix low voltage at the end of a circuit?"
    answer: "No. The breaker protects the wire from overheating and has nothing to do with how much voltage the wire loses. Putting a larger breaker on the same conductor removes that protection and leaves the voltage drop exactly where it was."
  - question: "Is voltage drop worse with aluminum wire?"
    answer: "For the same size, yes. Aluminum has about 1.6 times the resistance of copper, which is why the K value for aluminum is around 21 instead of about 13. Sized up by the usual amount, an aluminum conductor gives a similar drop to the copper it replaces."
  - question: "How much voltage does an extension cord lose?"
    answer: "A 100 foot 16 AWG cord has roughly 0.8 ohms of resistance out and back at room temperature. Running a 12 amp tool through it loses about 9.6 volts, around 8 percent of 120 volts, and more once the cord warms up. A 12 AWG cord of the same length loses well under half of that."
  - question: "Does the same formula work for DC and solar circuits?"
    answer: "Yes, and it is often more accurate there, because DC has no inductive reactance to complicate things. The difference is that DC systems usually run at low voltage, so the same number of volts lost is a far bigger percentage. Battery and solar runs are often sized for 2 to 3 percent drop or less for that reason."
  - question: "Why do online voltage drop calculators give slightly different answers?"
    answer: "They use different resistance values. Some assume conductors at 75 degrees C, some at room temperature, some use stranded figures and some include reactance for AC. Differences of a few percent between them are normal and do not change which wire size you should pick."
  - question: "Can voltage drop damage motors and appliances?"
    answer: "It can shorten their life. An induction motor under load draws more current when its voltage falls, so it runs hotter, and its starting torque drops sharply. Compressors, pumps and power tools on long undersized runs are the usual victims."
  - question: "Do LED lights suffer from voltage drop?"
    answer: "Line-voltage LED fixtures with a decent driver tolerate a few percent of drop without visible change. Low-voltage LED strips and 12 volt garden lighting are different, because a volt or two is a large share of the supply. The far end of a long strip or run often looks dimmer or shifts color."
---

<p>Every wire between the panel and a load has resistance, and every amp that flows through that resistance costs you some voltage. On a short kitchen circuit the loss is too small to notice. On a 150 foot run to a detached garage, a long 12 volt lighting cable or a cheap extension cord, it can starve a motor, dim the lights and turn part of your energy bill into heat inside the cable.</p>
<p>This article explains what voltage drop is, gives you the formula electricians use for a voltage drop calculation, works through a real example step by step, sets out the factors that make the drop worse and covers the fixes that actually work.</p>

<h2>What Voltage Drop Actually Is</h2>
<p>Voltage drop is Ohm's law applied to the wire itself. The conductor behaves like a small resistor in series with the load, so it takes a share of the supply voltage. Volts lost equals amps through the wire times the resistance of the wire, out and back.</p>
<p>Two things follow from that. First, there is no drop without current. A receptacle at the end of a 200 foot run will read full voltage with nothing plugged in, which fools a lot of people. Second, the drop rises in direct proportion to the load. Double the current and you double the volts lost.</p>
<p>The wire's resistance depends on its metal, its cross-section, its length and its temperature. The formula below puts numbers on each.</p>

<h2>The Voltage Drop Formula</h2>
<p>For a single-phase circuit, which covers nearly every circuit in a house, the standard formula is:</p>
<p><strong>VD = (2 x K x I x L) / CM</strong></p>
<ul>
<li><strong>VD</strong> is the voltage drop in volts.</li>
<li><strong>2</strong> accounts for the current going out on one conductor and back on the other.</li>
<li><strong>K</strong> is the resistance of the metal in ohms per circular mil foot. Figures of 12.9 for copper and 21.2 for aluminum are widely used, both based on a conductor at 75 degrees C.</li>
<li><strong>I</strong> is the load current in amps.</li>
<li><strong>L</strong> is the one-way length of the run in feet.</li>
<li><strong>CM</strong> is the cross-sectional area of the conductor in circular mils.</li>
</ul>
<p>The circular mil areas you will use most often are 4,110 for 14 AWG, 6,530 for 12 AWG, 10,380 for 10 AWG, 16,510 for 8 AWG and 26,240 for 6 AWG. Each step of two gauge sizes is a little over 1.5 times the area, and each step of three sizes roughly doubles it. If you work in square millimeters instead, our guide to <a href="/how-to-calculate-wire-cross-section/">calculating wire cross-section from the load</a> covers sizing by current, and the voltage drop check is the second test the wire has to pass.</p>
<p>The same formula turned around tells you the wire size you need for a target drop: <strong>CM = (2 x K x I x L) / VD</strong>. Work out the circular mils, then choose the next standard size up.</p>
<p>You can also skip K and work straight from a resistance table. A resistance listing such as the <a href="https://hyperphysics.gsu.edu/hbase/Tables/wirega.html" target="_blank" rel="noopener">HyperPhysics wire gauge table</a> gives 12 AWG solid copper at about 1.59 ohms per 1,000 feet at 20 degrees C. Multiply the per-foot resistance by twice the run length and by the current, and you get the drop directly. Just remember that a working cable runs warmer than room temperature.</p>

<h2>A Worked Example: A Heater at the End of 100 Feet</h2>
<p>Say you want to run a 1,500 watt, 120 volt heater in a workshop. The receptacle sits at the end of a 100 foot run of 12 AWG copper from the panel. Here is the calculation in order:</p>
<ol>
<li>Find the current. 1,500 watts divided by 120 volts is 12.5 amps.</li>
<li>Write down the other values. K is 12.9 for copper, L is 100 feet one way and CM for 12 AWG is 6,530.</li>
<li>Multiply the top line. 2 x 12.9 x 12.5 x 100 gives 32,250.</li>
<li>Divide by the circular mils. 32,250 divided by 6,530 is about 4.9 volts.</li>
<li>Convert to a percentage. 4.9 divided by 120 is about 4.1 percent, so the heater sees roughly 115 volts.</li>
<li>Compare against your target. At a 3 percent design target, the most you can lose on 120 volts is 3.6 volts, so this run is over.</li>
<li>Size the wire for the target. 32,250 divided by 3.6 gives about 8,960 circular mils. The next size up is 10 AWG at 10,380, which loses about 3.1 volts, or 2.6 percent.</li>
</ol>
<p>Cross-check with the resistance method. 12 AWG copper at operating temperature is about 1.93 ohms per 1,000 feet, so 200 feet of conductor is about 0.39 ohms. At 12.5 amps that is 4.8 volts, within a tenth of a volt of the K answer. The small gap comes from rounding in the constants and does not change the decision.</p>
<p>The 4.9 volts lost on 12 AWG, times 12.5 amps, is about 60 watts of heat in the cable for as long as the heater runs. Because a heater's output varies with the square of its voltage, losing 4 percent of the voltage costs about 8 percent of the heat.</p>

<h2>What Affects Voltage Drop</h2>
<p>Every term in the formula is something you can change on the job. The table shows how each one moves the result.</p>
<table>
<thead>
<tr><th>Factor</th><th>Effect on voltage drop</th><th>Example</th></tr>
</thead>
<tbody>
<tr><td>Run length</td><td>Rises in direct proportion</td><td>Doubling a 50 foot run to 100 feet doubles the volts lost</td></tr>
<tr><td>Load current</td><td>Rises in direct proportion</td><td>A 16 amp load loses twice what an 8 amp load loses on the same wire</td></tr>
<tr><td>Conductor size</td><td>Falls as area rises</td><td>Going from 12 AWG to 10 AWG cuts the drop by about 37 percent</td></tr>
<tr><td>Conductor metal</td><td>Aluminum about 1.6 times copper for the same size</td><td>Aluminum is upsized to match copper's performance</td></tr>
<tr><td>Conductor temperature</td><td>Copper rises about 0.4 percent per degree C</td><td>Copper at 75 degrees C resists about 21 percent more than at 20 degrees C</td></tr>
<tr><td>Supply voltage</td><td>Same volts lost is a smaller percentage at higher voltage</td><td>The same load at 240 volts draws half the current and loses a quarter of the percentage</td></tr>
<tr><td>Connections</td><td>Each loose or corroded joint adds resistance</td><td>A bad splice can lose more than the whole cable run</td></tr>
<tr><td>AC reactance and power factor</td><td>Adds to the drop on large conductors and motor loads</td><td>Matters on big feeders, rarely on 15 and 20 amp circuits</td></tr>
</tbody>
</table>
<p>The metal row deserves a closer look if you work around older houses or large feeders. Aluminum is perfectly good conductor material once it is sized and terminated correctly, and our comparison of <a href="/aluminum-vs-copper-wiring-differences/">copper and aluminum wiring differences</a> explains how much larger it needs to be and why its connections need more care.</p>

<h2>How Much Drop Is Too Much</h2>
<p>The figure most US electricians design to is 3 percent on a branch circuit and 5 percent in total from the service to the farthest outlet. That guidance appears as an informational note in the <a href="https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70" target="_blank" rel="noopener">National Electrical Code (NFPA 70)</a>, which in most editions makes it a recommendation rather than an enforceable rule. Some circuits, such as fire pumps and certain sensitive equipment, carry stricter requirements. The UK, Australia and other countries set their own limits, so check with your local authority or the equipment manufacturer for the number that applies to your job.</p>
<p>The reason to care is what low voltage does to the load:</p>
<ul>
<li><strong>Resistive heaters and incandescent lamps</strong> lose output faster than they lose voltage, roughly with the square of it.</li>
<li><strong>Induction motors</strong> try to deliver the same power, so they draw more current and run hotter. Starting torque falls sharply, which is why compressors and well pumps struggle to start on long runs.</li>
<li><strong>Switch-mode power supplies</strong> in electronics and LED drivers draw more current as voltage falls, which adds to the drop on a circuit that is already marginal.</li>
<li><strong>Low-voltage lighting</strong> shows the drop as dimmer or off-color fixtures at the far end of the run.</li>
</ul>
<p>The most familiar symptom is lights sagging when a big load starts. Our article on <a href="/lights-dim-when-ac-turns-on/">why lights dim when the AC starts</a> explains how to tell normal inrush from a fault such as a loose neutral.</p>

<h2>Three-Phase and Low-Voltage Circuits</h2>
<p>On a balanced three-phase circuit, the currents in the three phases largely cancel, and the 2 in the formula becomes 1.732, the square root of three: <strong>VD = (1.732 x K x I x L) / CM</strong>. The answer is the drop measured line to line.</p>
<p>Take a 40 amp three-phase load at the end of 200 feet of 8 AWG copper. The formula gives about 10.8 volts. On a 480 volt system that is 2.3 percent and perfectly acceptable. On a 208 volt system the same wire and the same current lose 5.2 percent, which is not. Higher system voltage is the main reason long industrial runs are so much easier to design. The basics of each supply type are set out in our comparison of <a href="/single-phase-vs-three-phase-power/">single-phase and three-phase power</a>.</p>
<p>Low-voltage DC and 12 volt AC lighting sit at the other extreme. Ten amps of 12 volt garden lighting at the end of 100 feet of 12 AWG cable loses about 4 volts, a third of a 12 volt supply. That is why low-voltage lighting transformers often have several output taps above 12 volts, and why low-voltage runs are usually split into shorter home runs with heavier cable. Battery, RV and solar circuits follow the same arithmetic, and every volt matters more there.</p>

<h2>Measuring Voltage Drop on a Real Circuit</h2>
<p>The formula predicts, but a meter also catches drop from bad connections that no calculation can see. Plug a meter or a plug-in voltage monitor into the receptacle at the far end of the circuit and note the reading with nothing else running. Then switch on a heavy resistive load on the same receptacle, such as a heater or a hair dryer on high, and read it again. The difference is the drop at that current. If the measured drop is far larger, there is extra resistance somewhere, usually a loose terminal, a backstabbed receptacle or a tired splice, and that resistance is turning into heat at one spot. If meter technique is new to you, our walkthrough on <a href="/how-to-use-a-multimeter/">using a multimeter for voltage readings</a> covers lead placement and meter category ratings.</p>
<p>Testing at a receptacle face is reasonable for a careful homeowner with a properly rated meter. Taking readings inside a panel or a junction box is not. The service conductors feeding the main breaker stay live with the main switched off, and a slipped probe there can cause an arc flash. Leave panel measurements and any repair of connections inside boxes to a licensed electrician.</p>

<h2>How to Fix Excessive Voltage Drop</h2>
<p>Once you know which term in the formula is the problem, the fix is usually obvious. In rough order of how often they are the right answer:</p>
<ul>
<li><strong>Use a larger conductor.</strong> The standard fix for new work. Upsizing one or two gauge sizes on a long run costs less than people expect, and the breaker stays the same size.</li>
<li><strong>Run at a higher voltage.</strong> A 240 volt heater, compressor or well pump draws half the current of its 120 volt equivalent and loses a quarter of the percentage on the same wire.</li>
<li><strong>Shorten the run.</strong> A subpanel in a detached garage or outbuilding, fed with a properly sized feeder, gives every circuit inside a short run.</li>
<li><strong>Split the load.</strong> Two circuits carrying half the current each lose half the volts each.</li>
<li><strong>Repair bad connections.</strong> If measured drop is well above calculated drop, find and fix the high-resistance joint before you change any wire.</li>
<li><strong>Replace the cord.</strong> A long, thin extension cord is the most common source of drop at a job site. Use the shortest cord that reaches and a heavier gauge for long ones, and look over our <a href="/extension-cord-safety-guide/">extension cord safety advice</a> before running tools through one.</li>
</ul>
<p>What never works is a larger breaker on the existing wire. The breaker protects the cable from overheating and does nothing for voltage. Upsizing it only removes that protection. Any change to fixed wiring, new feeders or panel work should be done by a licensed electrician, with a permit where your jurisdiction requires one.</p>

<h2>Before You Pull Wire on a Long Run</h2>
<p>Run the numbers at the planning stage, when changing wire size costs nothing but a different spool. Use the nameplate current of the biggest load you expect, not today's load, and measure the route the cable will really take rather than a straight line on the plan. Size for ampacity first, then check the drop, and take whichever wire is larger. If the result sits right at your limit, go up one size. On a long run you will rarely regret the heavier conductor, and you cannot add copper to a cable once it is buried in a wall or a trench.</p>
