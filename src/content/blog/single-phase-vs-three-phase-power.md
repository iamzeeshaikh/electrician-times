---
title: "Single-Phase vs Three-Phase Power: Differences, Uses and How to Tell"
slug: "single-phase-vs-three-phase-power"
description: "How single-phase and three-phase power differ, which buildings and equipment need each, and how to identify your supply from the meter and panel labels."
seoTitle: "Single-Phase vs Three-Phase Power Explained - Electrician Times"
focusKeyword: "single phase vs three phase power"
publishDate: "2026-12-09T06:00:03Z"
author: "Steven"
categories: ["electrical"]
tags: ["three phase", "single phase", "electrical service", "voltage"]
primaryCategory: "electrical"
featuredImage: "/wp-content/uploads/2026/12/single-phase-vs-three-phase-power.webp"
featuredImageAlt: "Three-pole 200 amp breaker in an open enclosure with heavy line and load cables on each terminal"
featuredImageWidth: 1200
featuredImageHeight: 675
ogImage: "/wp-content/uploads/2026/12/single-phase-vs-three-phase-power.webp"
draft: false
format: "html"
faq:
  - question: "Is 240 volts in a US house single-phase or three-phase?"
    answer: "It is single-phase. The utility transformer has a center-tapped secondary that gives two 120 volt legs, 180 degrees apart, and 240 volts between them. Electricians often call it split-phase, but it is still one phase from the transformer's point of view."
  - question: "Can I get three-phase power at my house?"
    answer: "Sometimes, but the utility decides. If three-phase primary lines already run past the property, the cost may be manageable. If the nearest three-phase line is a long way off, the extension can be expensive enough that a phase converter or a variable frequency drive makes more sense."
  - question: "Will a 240 volt appliance work on 208 volts?"
    answer: "Many are rated 208/240 volts and will run on either. A resistive heater rated for 240 volts gives roughly three quarters of its rated output at 208 volts, because heat output falls with the square of the voltage. Motors and compressors rated only for 240 volts can run hot or struggle to start, so check the nameplate."
  - question: "Is three-phase power cheaper to run?"
    answer: "The kilowatt-hours cost what the tariff says, whatever the number of phases. Savings come from smaller conductors, smaller motors and lower losses for big loads. For a typical house with no large motors, three-phase brings no saving on the bill, and some utilities charge a higher fixed fee for it."
  - question: "Can a three-phase motor run on single-phase power?"
    answer: "Not directly. A variable frequency drive rated for single-phase input, or derated by the manufacturer for it, can run a three-phase motor from a single-phase supply and also gives speed control. A rotary phase converter is the other common option, especially for shops that run several machines."
  - question: "Why does my apartment read 208 volts between the two hot legs?"
    answer: "Many apartment and urban buildings are fed from a 208Y/120 volt three-phase system, and each unit is given two of the three phases plus the neutral. The legs are 120 degrees apart, so the reading between them is 208 volts rather than 240. The service to your unit is still single-phase."
  - question: "What is a wild leg or high leg?"
    answer: "It is the odd phase on a 240 volt delta service with a center-tapped neutral. It reads about 208 volts to neutral while the other two read 120. It is marked orange and must never feed 120 volt loads, because the overvoltage will burn them out."
  - question: "Does an EV charger need three-phase power?"
    answer: "In North America, home Level 2 chargers run on single-phase 240 volts. In the UK, Europe and Australia, a single-phase home charger tops out around 7 kW, and a 22 kW wallbox needs a three-phase supply. DC fast chargers at public sites run on three-phase."
  - question: "Is three-phase power more dangerous than single-phase?"
    answer: "The voltages between phases are higher and the fault current available at a commercial service can be much larger, so an arc flash carries more energy. Both are lethal at the voltages found in buildings. Work on either should be done de-energized and by someone qualified for that equipment."
  - question: "How many wires does a three-phase supply have?"
    answer: "A wye system with neutral has four conductors: three phases and a neutral, plus the equipment ground. A delta system without a neutral uses three phase conductors and a ground. A single-phase house service has two hots and a neutral."
  - question: "What do L1, L2 and L3 mean on a panel or appliance?"
    answer: "They are the line conductors. On a three-phase panel they correspond to phases A, B and C. On a single-phase appliance you will usually see L1 and L2 for the two hot legs, or L and N where the supply is 230 volts line to neutral."
---

<p>Every building gets its power as either single-phase or three-phase, and the difference decides which equipment you can run, how big the wire has to be and what your service costs to upgrade. Most people never find out which one they have until a contractor asks, a new machine will not start, or a 240 volt heater mysteriously runs weak.</p>
<p>This article explains what the two systems are, how they compare in numbers, who actually needs three-phase, and how to identify your supply from the meter, the panel and a voltage reading.</p>

<h2>The Short Answer</h2>
<p>A <strong>single-phase</strong> supply delivers power on one alternating voltage. A <strong>three-phase</strong> supply delivers it on three voltages of the same frequency, each one a third of a cycle (120 degrees) behind the next. Houses almost always get single-phase. Commercial and industrial buildings almost always get three-phase, because big motors and heavy loads run better and cheaper on it.</p>
<table>
<thead>
<tr><th>&nbsp;</th><th>Single-Phase</th><th>Three-Phase</th></tr>
</thead>
<tbody>
<tr><td>Common North American voltages</td><td>120/240 V (split-phase); 120/208 V network service in some apartments</td><td>208Y/120 V, 480Y/277 V, 240 V delta with high leg</td></tr>
<tr><td>Common UK, EU and Australian voltages</td><td>230 V</td><td>400 V between phases, 230 V phase to neutral</td></tr>
<tr><td>Conductors at the service</td><td>Two hots and a neutral (North America), or line and neutral</td><td>Three phases, usually with a neutral</td></tr>
<tr><td>Power formula</td><td>Watts = volts x amps x power factor</td><td>Watts = 1.732 x line volts x amps x power factor</td></tr>
<tr><td>Power delivery</td><td>Pulses, falling to zero twice per cycle</td><td>Steady, never falls to zero</td></tr>
<tr><td>Motors</td><td>Need a start capacitor or other starting aid</td><td>Self-starting, simpler and smaller for the same horsepower</td></tr>
<tr><td>Typical users</td><td>Houses, small shops, farms on rural lines</td><td>Commercial buildings, factories, large HVAC, workshops</td></tr>
</tbody>
</table>

<h2>How Single-Phase Power Works</h2>
<p>A single-phase supply is one sine wave. Voltage swings up, through zero, down and back again, 60 times a second in North America and 50 times a second in most of the rest of the world. Because the power delivered depends on the voltage at each instant, it drops to zero every time the wave crosses zero. On a 60 Hz supply that happens 120 times a second. A lamp or a heater does not care. A motor does, because the torque it produces pulses with the supply.</p>
<p>That is also why a single-phase motor cannot start on its own. A single winding fed by one wave produces a field that pulses back and forth rather than rotating. The motor needs a start winding, a capacitor or both to give the rotor a push in one direction. Those parts are what fail when a well pump or compressor hums and refuses to turn.</p>
<p>North American homes use <strong>split-phase</strong> service, which confuses a lot of apprentices. The utility transformer has a center tap on its secondary winding, and that tap becomes the neutral. Each end of the winding is 120 volts from the neutral and 240 volts from the other end. The two legs look like two phases, and they sit on alternate bus stabs in your panel, but they come from one transformer winding and one phase of the utility's primary. The colors you will find on those legs, and how they differ abroad, are set out in our comparison of <a href="/electrical-wire-colors-us-uk-eu-compared/">wire colors in the US, UK and EU</a>.</p>

<h2>How Three-Phase Power Works</h2>
<p>A three-phase generator has three sets of windings spaced 120 degrees apart, so it produces three waves offset by a third of a cycle. At any instant at least one of them is near its peak, and the total power delivered to a balanced load stays constant instead of pulsing. Feed those three waves into three motor windings and the magnetic field rotates by itself. The motor starts without capacitors or centrifugal switches, runs smoother and is physically smaller than a single-phase motor of the same output.</p>
<p>Three-phase systems come in two basic arrangements:</p>
<ul>
<li><strong>Wye (star).</strong> The three transformer windings join at a common point that becomes the neutral. In North America the common versions are 208Y/120 V and 480Y/277 V. Each phase measures 120 or 277 volts to neutral, and the phase-to-phase voltage is that figure times 1.732, the square root of three. In the UK, Europe and Australia the same arrangement gives 230 volts to neutral and 400 volts between phases.</li>
<li><strong>Delta.</strong> The windings connect end to end in a triangle, with no natural neutral. A common older North American variant, the high-leg delta, center-taps one winding to give 120 volt circuits. Two phases read 120 volts to neutral and the third, the high leg or wild leg, reads about 208 volts. Codes require it to be marked orange, and it must never feed a 120 volt load.</li>
</ul>
<p>The 1.732 factor is where the money is saved. Take a 30 kW load at unity power factor. At 240 volts single-phase it draws 125 amps. At 208 volts three-phase it draws about 83 amps per phase, and at 480 volts three-phase about 36 amps. Less current means smaller conductors, smaller breakers and less voltage drop, which is why utilities distribute power as three-phase in the first place.</p>

<h2>Who Actually Needs Three-Phase Power</h2>
<p>Three-phase is a tool for heavy and motor-driven loads. You need it, or will want it badly, if your building runs:</p>
<ul>
<li>Machine shops, woodworking equipment and air compressors with large motors</li>
<li>Commercial kitchens, rooftop HVAC units and large chillers</li>
<li>Elevators, pumping stations and refrigeration plants</li>
<li>Large welders and industrial process equipment</li>
<li>DC fast chargers for electric vehicles</li>
<li>In the UK, Europe and Australia, 22 kW home EV chargers and large heat pumps</li>
</ul>
<p>A typical American house does not need it. A 200 amp, 120/240 volt service runs a range, a dryer, central air, a heat pump and a Level 2 EV charger without trouble, as long as the load calculation adds up. If your lights already sag when the condenser starts, the fix is usually in the service conductors or a loose connection, as we explain in our article on <a href="/lights-dim-when-ac-turns-on/">why lights dim when the AC starts</a>, not a change of phase.</p>
<p>The case is different for a rural shop owner who buys a used three-phase lathe or a commercial compressor. You can ask the utility for three-phase service, but you will pay for any line extension, and on rural lines the nearest three-phase primary may be a long way off. Get the quote before you buy the machine. Often a variable frequency drive rated for single-phase input, or a rotary phase converter for several machines, is the cheaper route.</p>
<p>In the UK, the network operator owns the supply cable and the fuses, and upgrading a house from single-phase to three-phase goes through them. <a href="https://www.ukpowernetworks.co.uk/" target="_blank" rel="noopener">UK Power Networks</a> and the other distribution network operators publish the application process for their areas.</p>

<h2>How to Tell What Supply You Have</h2>
<p>You can usually answer the question without opening anything. Work through these checks in order and stop when you have a clear answer.</p>
<ol>
<li><strong>Read the panel label.</strong> Inside the panel door, the manufacturer's label lists the rating, such as "120/240V 1PH 3W" or "120/208V 3PH 4W". Treat it as a clue, not proof, because a three-phase-rated panel is sometimes fed single-phase.</li>
<li><strong>Look at the breakers.</strong> A three-phase panel has three bus bars, and its breakers can be three-pole, with three handles tied together. If you see three-pole breakers feeding equipment, you almost certainly have three-phase. A residential panel with only single and two-pole breakers is usually single-phase.</li>
<li><strong>Read the meter nameplate.</strong> In North America the faceplate shows a form number. A Form 2S marked 240V 3W is the standard single-phase house meter. Form 12S is common on 120/208 V network services, and Form 16S on full three-phase four-wire wye services.</li>
<li><strong>Count the service conductors.</strong> An overhead drop with two insulated conductors twisted around a bare neutral is single-phase. Three insulated conductors plus a neutral suggests three-phase. In the UK and Australia, one fuse at the supply cut-out usually means single-phase and three fuses mean three-phase.</li>
<li><strong>Ask the utility or check the bill.</strong> The service type is on the utility's records and often printed on commercial bills. This is the safest check of all.</li>
</ol>
<p>Steps 1 to 4 only involve looking. The meter, the service conductors and the cut-out belong to the utility or network operator, carry unfused current straight from the transformer and are sealed for a reason. Do not remove a meter, break a seal or take the dead front off a panel to look at the bus. That cover is all that separates you from live parts that stay energized even with the main breaker off.</p>

<h2>Confirming It With a Voltage Reading</h2>
<p>An electrician confirms the supply with a meter at the main breaker terminals, wearing the protective equipment the job calls for and using a meter rated for the location. A service entrance is CAT IV territory, and our guide on <a href="/how-to-use-a-multimeter/">using a multimeter safely and correctly</a> explains why that rating matters. These are the readings that sort out what you have:</p>
<table>
<thead>
<tr><th>System</th><th>Each hot to neutral</th><th>Hot to hot</th></tr>
</thead>
<tbody>
<tr><td>120/240 V single-phase</td><td>120, 120</td><td>240</td></tr>
<tr><td>120/208 V single-phase network</td><td>120, 120</td><td>208</td></tr>
<tr><td>208Y/120 V three-phase</td><td>120, 120, 120</td><td>208 on all three pairs</td></tr>
<tr><td>480Y/277 V three-phase</td><td>277, 277, 277</td><td>480 on all three pairs</td></tr>
<tr><td>240 V high-leg delta</td><td>120, about 208, 120</td><td>240 on all three pairs</td></tr>
<tr><td>230/400 V (UK, EU, Australia)</td><td>230, 230, 230</td><td>400 on all three pairs</td></tr>
</tbody>
</table>
<p>Two of these trip people up. The network service reads 208 volts between its hots, so it looks like three-phase, but there are only two legs and the unit is single-phase. The high-leg delta reads 208 volts from one leg to neutral, which looks like a fault until you know the system. Real voltages run a few percent either side of these nominal figures, so a reading of 117 or 245 is normal.</p>

<h2>Common Mistakes With Mixed Systems</h2>
<p>Most trouble comes from equipment built for one system meeting another.</p>
<p><strong>240 volt appliances on 208 volts.</strong> Water heaters, baseboard heaters and ranges rated only for 240 volts run on 208, but a resistive element puts out roughly 75 percent of its rated heat. That is the water heater that never keeps up in a new apartment block. Many units carry a 208/240 rating, and some take a different element for 208. Check before you buy.</p>
<p><strong>Single-phase loads on the high leg.</strong> A 120 volt breaker snapped onto the orange phase of a delta panel sends about 208 volts into whatever is plugged in. Electronics fail quickly. Always identify the high leg before adding circuits to an unfamiliar commercial panel.</p>
<p><strong>Unbalanced phases.</strong> On a three-phase panel, piling single-phase loads onto one phase overheats that phase and its share of the neutral while the others sit idle. Spread circuits across A, B and C when you lay out the panel schedule. If breaker types and pole counts are unfamiliar, start with our overview of <a href="/understanding-circuit-breakers-types-and-functions/">circuit breaker types and their functions</a>.</p>
<p><strong>Reversed rotation.</strong> Swap any two phases on a three-phase motor and it runs backwards. That matters on pumps, fans and anything with a cutting blade. After any service work, bump the motor briefly and check the direction before running it under load. The <a href="https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70" target="_blank" rel="noopener">National Electrical Code (NFPA 70)</a> sets the marking and protection rules for these systems in the US, but the edition in force varies by state and city, so the local inspector has the final word.</p>

<h2>Deciding What to Do Next</h2>
<p>If you own a house with a standard 120/240 volt service, you almost certainly do not need three-phase. Buy single-phase equipment and size the service for your load. If you are fitting out a shop or a commercial unit, find out what supply the building has before you order a single machine, and match motor and appliance voltages to it exactly, down to 208 versus 240. If you need three-phase where none exists, get the utility's quote and a phase converter or VFD quote side by side. And leave anything behind the panel cover or the meter seal to a licensed electrician who can test it safely.</p>
