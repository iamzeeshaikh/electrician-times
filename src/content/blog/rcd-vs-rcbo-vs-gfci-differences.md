---
title: "RCD vs RCBO vs GFCI: Differences, Types and Which One You Need"
slug: "rcd-vs-rcbo-vs-gfci-differences"
description: "An RCD trips on leakage only, an RCBO adds overload protection for one circuit, and a GFCI is the US version. Compare types AC, A, F and B and where each fits."
seoTitle: "RCD vs RCBO vs GFCI: Differences and Types - Electrician Times"
seoDescription: "An RCD trips on leakage only, an RCBO adds overload protection for one circuit, and a GFCI is the US version. Compare types AC, A, F and B and where each fits."
focusKeyword: "rcd vs rcbo vs gfci"
publishDate: "2026-07-17T08:40:00Z"
modifiedDate: "2026-12-09T09:00:00Z"
author: "Steven"
categories: ["device", "electricial-safety"]
tags: ["rcd", "rcbo", "gfci", "residual current"]
primaryCategory: "device"
featuredImage: "/wp-content/uploads/2024/01/Basic-information-about-the-RCD-device.webp"
featuredImageAlt: "Open UK consumer unit with a row of circuit breakers and a red main switch"
featuredImageWidth: 740
featuredImageHeight: 555
ogImage: "/wp-content/uploads/2024/01/Basic-information-about-the-RCD-device.webp"
draft: false
format: "html"
faq:
  - question: "What is the main difference between an RCD and an RCBO?"
    answer: "An RCD only detects current leaking to earth and usually protects a group of circuits. An RCBO detects leakage and also has the thermal and magnetic trips of a circuit breaker, and it protects a single circuit. A fault on one RCBO circuit leaves the rest of the house powered."
  - question: "Is a GFCI the same as an RCD?"
    answer: "They work on the same principle, comparing outgoing and returning current, but they are built to different standards. A North American Class A GFCI trips at about 4 to 6 mA, while the RCDs used for personal protection in the UK and Europe are usually rated at 30 mA."
  - question: "Is there an RCD Type C?"
    answer: "No. RCD types are AC, A, F and B, which describe the kinds of leakage current the device can detect. When a catalog lists an RCBO as Type C, it is describing the overcurrent trip curve of the breaker part, which tolerates higher inrush current than a Type B curve."
  - question: "What is a Type F RCD used for?"
    answer: "A Type F RCD detects everything a Type A does plus leakage at mixed frequencies. It suits circuits feeding single-phase equipment with variable speed drives, such as some washing machines, heat pumps and air conditioners, where the electronics can blind or nuisance-trip simpler devices."
  - question: "Why are Type AC RCDs being phased out?"
    answer: "A Type AC device is designed for pure sinusoidal leakage. Many modern appliances contain rectifiers and inverters that can produce DC components, which may stop a Type AC device from tripping. Current UK rules restrict Type AC to equipment known not to produce DC leakage, so Type A is now the usual minimum."
  - question: "Do I need RCBOs on every circuit?"
    answer: "Rules do not always require them, but an RCBO on each circuit avoids one fault cutting power to several circuits at once. It costs more and takes more panel space than a split-load board with shared RCDs, so the choice depends on budget and how much a nuisance trip would matter."
  - question: "Does an RCD protect against overload or short circuit?"
    answer: "No. A plain RCD or RCCB only responds to residual current. It must be paired with a breaker or fuse that handles overload and short circuit. An RCBO, or a GFCI breaker in North America, combines both functions in one device."
  - question: "Is an AFDD the same as an RCD?"
    answer: "No. An AFDD, or arc fault detection device, looks for the electrical signature of arcing in damaged cables and loose connections to prevent fires. An RCD looks for leakage to earth to prevent shock. Some products combine an AFDD with an RCBO in one module."
  - question: "How often should I test an RCD or GFCI?"
    answer: "Press the test button every few months, or as the manufacturer recommends. The device should trip at once and reset normally. One that fails to trip, or will not reset, should be replaced by an electrician, and a full timed test with an RCD tester is part of a periodic inspection."
  - question: "Can I fit an RCBO myself?"
    answer: "Fitting an RCBO means working inside a live consumer unit or panel, which carries a risk of electric shock and arc flash. In many places the work also has to be notified or certified. Have it done by a licensed electrician."
  - question: "What does 30 mA mean on an RCD?"
    answer: "It is the rated residual operating current. The device is designed to trip when the leakage reaches that level. A 30 mA rating is the common choice for protecting people, while 100 mA and 300 mA devices are used for fire protection and to coordinate with downstream RCDs."
---

<p>An <strong>RCD</strong> trips when current leaks to earth and nothing else. An <strong>RCBO</strong> does the same job and also trips on overload and short circuit, and it usually protects one circuit instead of a group. A <strong>GFCI</strong> is the North American device built on the same leakage principle, with a lower trip threshold of about 4 to 6 mA against the 30 mA common in UK and European RCDs. So the RCD vs RCBO question is about how many circuits one fault takes out, and the RCD vs GFCI question is mostly about regional standards and trip levels.</p>
<p>This article compares the three side by side, explains the RCD types (AC, A, F and B) that catalogs list, clears up the Type C confusion, and covers where AFDDs fit in. It also helps you choose between a split-load board and RCBOs on every circuit.</p>

<h2>How Residual Current Protection Works</h2>
<p>In a healthy circuit, the current going out on the line conductor equals the current coming back on the neutral. Every RCD, RCBO and GFCI passes both conductors through a small toroidal sensing coil. While the currents balance, their magnetic fields cancel. When some current escapes through damaged insulation, water or a person, the balance breaks, the coil produces a signal, and the device opens the circuit.</p>
<p>The trip threshold is tiny compared with a breaker rating. A 32 amp circuit breaker will happily carry a fault current of 50 mA forever, yet 50 mA through the chest can kill. Residual current protection fills that gap. Safety charities such as <a href="https://www.electricalsafetyfirst.org.uk/" target="_blank" rel="noopener">Electrical Safety First</a> in the UK and <a href="https://www.esfi.org/" target="_blank" rel="noopener">ESFI</a> in the US promote it for exactly that reason.</p>
<p>Speed matters as much as sensitivity. A general-type RCD built to the IEC product standards must open within 300 milliseconds at its rated residual current and much faster at higher leakage. An electrician checks this with a dedicated RCD tester, which injects a measured leak and times the response, something the TEST button cannot do.</p>

<h2>RCD and RCCB: Leakage Protection for a Group of Circuits</h2>
<p>RCD is the general term. A standalone unit with no overcurrent protection is strictly an RCCB, residual current circuit breaker, though most electricians just call it an RCD. In a typical UK split-load consumer unit, one or two 30 mA RCDs each feed a bank of ordinary breakers.</p>
<ul>
<li><strong>30 mA</strong> devices are the usual choice for protecting people.</li>
<li><strong>100 mA and 300 mA</strong> devices are used for fire protection and to coordinate with 30 mA devices further down the system.</li>
<li>Time-delayed (S type) RCDs sit upstream so the downstream device trips first.</li>
<li>An RCD alone does nothing for overload or short circuit; the breakers after it handle that.</li>
</ul>
<p>The drawback is shared tripping. A leak on the garden lights circuit can switch off the kitchen sockets and the freezer that share the same RCD. Readers who know the Russian terms will recognize this device as the UZO, and our walkthrough on <a href="/difavtomat-or-uzo-rcd-device-connecting-the-differential/">connecting an RCD or difavtomat</a> covers the wiring side.</p>

<h2>RCBO: RCD and Circuit Breaker in One Device</h2>
<p>An RCBO, residual current breaker with overcurrent protection, combines a leakage sensor with the thermal and magnetic trips of a miniature circuit breaker. Fit one per circuit and a fault only affects the circuit where it happens. That is the main argument in any RCD vs RCBO comparison: better discrimination and easier fault finding, at a higher price per way.</p>
<p>RCBOs carry two separate ratings, and they are often mixed up:</p>
<ul>
<li>The <strong>overcurrent curve</strong>, B, C or D, tells you how much inrush the breaker part tolerates before its magnetic trip operates.</li>
<li>The <strong>residual current type</strong>, AC, A, F or B, tells you what leakage waveforms the RCD part can detect.</li>
</ul>
<p>So "RCBO Type C" usually refers to the breaker curve. Our overview of <a href="/understanding-circuit-breakers-types-and-functions/">circuit breaker types and trip curves</a> explains B, C and D curves in more depth.</p>

<h2>GFCI: The North American Version</h2>
<p>A GFCI, ground fault circuit interrupter, uses the same sensing principle but is built to UL standards for the US and Canada. The Class A GFCI used for personal protection trips in the 4 to 6 mA range, much more sensitive than a 30 mA RCD. GFCIs come as receptacles with TEST and RESET buttons, as panel breakers, and as portable cord units.</p>
<p>The naming trap here is that a Class A GFCI and a Type A RCD are unrelated labels: one is a North American trip-level class and the other an IEC waveform type. A GFCI breaker also includes overcurrent protection, so functionally it sits closer to an RCBO than to an RCCB. If you also need to separate shock protection from fire protection, our comparison of <a href="/afci-vs-gfci-differences/">AFCI and GFCI protection</a> covers the US side.</p>

<h2>RCD vs RCBO vs GFCI at a Glance</h2>
<table>
<thead>
<tr><th>Feature</th><th>RCD / RCCB</th><th>RCBO</th><th>GFCI (Class A)</th></tr>
</thead>
<tbody>
<tr><td>Detects leakage to earth</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Overload and short circuit trip</td><td>No</td><td>Yes</td><td>Breaker type only</td></tr>
<tr><td>Typical personal protection rating</td><td>30 mA</td><td>30 mA</td><td>About 4 to 6 mA</td></tr>
<tr><td>Circuits protected</td><td>Usually a group</td><td>One</td><td>One circuit or downstream outlets</td></tr>
<tr><td>Where you find it</td><td>UK, Europe, Australia and others</td><td>UK, Europe, Australia and others</td><td>US and Canada</td></tr>
<tr><td>Form</td><td>DIN rail module</td><td>DIN rail module</td><td>Receptacle, breaker or cord unit</td></tr>
</tbody>
</table>

<h2>RCD Types AC, A, F and B Explained</h2>
<p>Modern loads do not leak clean sine waves. Rectifiers, inverters and variable speed drives can add DC or high-frequency components that some RCDs cannot see. The IEC types describe what each device detects:</p>
<ul>
<li><strong>Type AC</strong> detects sinusoidal AC leakage only. UK rules now restrict it to equipment known to produce no DC component.</li>
<li><strong>Type A</strong> detects AC plus pulsating DC. It is the usual minimum for general circuits today.</li>
<li><strong>Type F</strong> adds mixed-frequency leakage, for single-phase loads with inverter drives such as some washing machines and heat pumps.</li>
<li><strong>Type B</strong> adds smooth DC leakage, for three-phase inverters, some EV chargers and some solar installations.</li>
</ul>
<p>Many EV chargers have built-in 6 mA DC detection so that a Type A device upstream is enough. Check the charger manufacturer's instructions before choosing.</p>

<h2>Where AFDDs Fit In</h2>
<p>An AFDD, arc fault detection device, is the European cousin of the AFCI. It listens for the high-frequency noise of arcing in damaged cables and loose terminals and trips to prevent fire. It does not detect earth leakage, so it complements an RCD rather than replacing it. Combined AFDD and RCBO units are also made. Current UK regulations call for AFDDs on some circuits in certain higher-risk buildings and recommend them more widely, and they remain debated, as our article on <a href="/fire-safety-of-electrical-installations-why-is-afdd-ineffective/">the limits of arc fault detection</a> sets out.</p>

<h2>How to Choose Between an RCD Board and RCBOs</h2>
<p>For a new or replacement consumer unit, a sensible decision process looks like this:</p>
<ol>
<li>Confirm the earthing system. On a TT supply, RCDs are the main fault protection, and our explanation of <a href="/earthing-systems-explained-tn-tt-it/">TN, TT and IT earthing systems</a> shows why.</li>
<li>List the circuits where a nuisance trip would be costly, such as freezers, alarms, medical equipment and home offices.</li>
<li>Identify loads with inverters or drives and pick Type A, F or B accordingly.</li>
<li>Decide between a split-load board, where circuits share RCDs, and an RCBO on every way. RCBOs cost more but isolate faults.</li>
<li>Check discrimination with any upstream RCD, which may need to be time-delayed.</li>
<li>Have the board installed, tested with an RCD tester and certified by a qualified electrician.</li>
</ol>

<h2>Testing and When to Call an Electrician</h2>
<p>Press the TEST button on each RCD, RCBO and GFCI every few months, or as the manufacturer recommends. It should trip instantly and reset cleanly. If a device trips repeatedly, the cause is usually a leaking appliance, moisture in an outdoor fitting or a neutral shared between circuits, and our guide to <a href="/why-circuit-breaker-keeps-tripping/">a circuit breaker that keeps tripping</a> walks through tracing it.</p>
<p>Anything behind the consumer unit cover is live even with the main switch off, because the incoming supply terminals stay energized. Replacing devices, adding RCBOs or changing earthing needs a licensed electrician, and in many areas the work must be notified or certified.</p>
