---
title: "Types of Earthing Systems Explained: TN-S, TN-C, TN-C-S, TT and IT"
slug: "earthing-systems-explained-tn-tt-it"
description: "The five earthing systems are TN-S, TN-C, TN-C-S, TT and IT. See what the letters mean, how fault current returns and how each compares with US grounding."
seoTitle: "Types of Earthing Systems: TN-S, TN-C-S, TT, IT Explained"
seoDescription: "The five earthing systems are TN-S, TN-C, TN-C-S, TT and IT. See what the letters mean, how fault current returns and how each compares with US grounding."
focusKeyword: "types of earthing systems"
publishDate: "2026-07-17T07:20:00Z"
modifiedDate: "2026-12-09T09:00:00Z"
author: "Steven"
categories: ["electrical", "wiring"]
tags: ["earthing", "tn-c-s", "grounding", "iec 60364"]
primaryCategory: "electrical"
featuredImage: "/wp-content/uploads/2024/01/Review-of-PUE-standards-for-grounding-loop.webp"
featuredImageAlt: "Steel post by railway tracks with a red earthing conductor bolted to its base"
featuredImageWidth: 740
featuredImageHeight: 486
ogImage: "/wp-content/uploads/2024/01/Review-of-PUE-standards-for-grounding-loop.webp"
draft: false
format: "html"
faq:
  - question: "What are the 5 types of earthing systems?"
    answer: "The IEC wiring standards define TN-S, TN-C, TN-C-S, TT and IT. The three TN variants all return fault current to the supply transformer through a metal conductor, TT relies on a local earth electrode, and IT keeps the supply isolated from earth or connected through a high impedance."
  - question: "What is the difference between TN-S and TN-C-S?"
    answer: "In TN-S the protective earth runs as its own conductor all the way from the transformer. In TN-C-S the network uses one combined neutral and earth conductor, called the PEN, and it is split into separate neutral and earth at or near the service entrance. TN-C-S is cheaper for the network operator but depends on the PEN staying intact."
  - question: "What does PME mean on a UK electricity supply?"
    answer: "PME stands for protective multiple earthing. It is the UK name for a TN-C-S supply in which the network's combined neutral and earth conductor is connected to earth at several points along the cable. A PME supply usually carries a label at the main fuse or meter position."
  - question: "Which earthing system does a typical US home use?"
    answer: "A typical US home behaves like a TN-C-S system. The utility neutral is grounded at many points, the neutral and equipment grounding conductors are bonded together once at the service equipment, and they stay separate everywhere downstream. American codes simply describe it with different words."
  - question: "Is the TN-C system still used?"
    answer: "TN-C, with one combined conductor running right through the building, is uncommon in new work. Many countries, including the UK, do not permit a combined PEN conductor inside a consumer's installation, though it is still found in distribution networks and some older or industrial systems."
  - question: "Why does a TT system need an RCD?"
    answer: "Fault current in a TT system has to travel through the soil between your earth rod and the supply transformer's earth. That path has a much higher resistance than a metal conductor, so the current is usually too small to trip a breaker or blow a fuse quickly. An RCD detects a few tens of milliamps of leakage and disconnects the circuit regardless."
  - question: "What happens if the PEN conductor breaks?"
    answer: "With a broken PEN conductor, the neutral and earth of the installation are no longer tied firmly to the source. Exposed metalwork connected to the earthing terminal can rise toward line voltage when loads are switched on. This is why TN-C-S supplies come with extra bonding rules and why some outdoor and EV charging setups need special measures."
  - question: "Where are IT earthing systems used?"
    answer: "IT systems suit places where an unexpected loss of power is more dangerous than a single insulation fault, such as hospital operating rooms, some mines and continuous industrial processes. An insulation monitoring device raises an alarm on the first fault so it can be found and repaired before a second fault occurs."
  - question: "Can I change my earthing system from TN-C-S to TT?"
    answer: "In some situations an installation or part of one, such as a detached outbuilding or an EV charger, is converted to TT to avoid the risks of an open PEN. That decision involves electrode testing, RCD selection and the network operator's rules, so it has to be designed and certified by a qualified electrician."
  - question: "Is earthing the same as grounding?"
    answer: "Yes. Earthing is the British and IEC term and grounding is the North American term for the same idea: connecting parts of an electrical system to the earth and to each other so faults can be cleared and voltages stay at safe levels. The two traditions use different words for the conductors, which causes most of the confusion."
---

<p>There are five types of earthing systems in the IEC wiring standards: <strong>TN-S, TN-C, TN-C-S, TT and IT</strong>. Each one answers the same question in a different way: when a live conductor touches exposed metal, what path does the fault current take back to the supply transformer, and is that path good enough to trip the protection before someone gets hurt? The TN family uses a metal conductor back to the source, TT uses the soil, and IT keeps the supply isolated from earth on purpose.</p>
<p>This article decodes the letters, walks through each system with its strengths and weak points, and shows how the IEC labels map onto the grounding methods used in US homes. If you mostly work under the NEC, the short version is that a typical American service is a TN-C-S system described in different words.</p>

<h2>What the Letters in TN, TT and IT Mean</h2>
<p>The names look cryptic until you read them one letter at a time. They come from the IEC 60364 series of wiring standards, which national rules such as the UK's BS 7671 build on.</p>
<ul>
<li><strong>First letter, the supply.</strong> T (from the French <em>terre</em>, earth) means the transformer's neutral point is connected directly to earth. I means the supply is isolated from earth or connected through a deliberately high impedance.</li>
<li><strong>Second letter, the installation.</strong> N means exposed metalwork is connected back to the supply's earthed neutral point by a conductor. T means it is connected to a local earth electrode, such as a ground rod, that belongs to the installation.</li>
<li><strong>Letters after the dash.</strong> S means the neutral (N) and protective earth (PE) are separate conductors. C means they are combined into one conductor, called the PEN. C-S means combined in the network and separated at the building.</li>
</ul>
<p>So TN-C-S reads as: supply earthed, installation earthed through the supply's neutral, combined conductor in the street, separate conductors inside. Once that pattern clicks, every other name on the list decodes the same way.</p>

<h2>TN-S: Separate Earth Back to the Transformer</h2>
<p>In a TN-S system the network provides a protective earth conductor that is separate from the neutral all the way back to the transformer. In older UK streets that earth is often the metal sheath of the underground supply cable, with a clamp on the sheath at the service head acting as the earth terminal.</p>
<p>A fault from a live conductor to a metal appliance case drives current around an all-metal loop: out on the line conductor, through the fault, back on the protective conductor. Because that loop has low impedance, the fault current is large and the breaker or fuse opens quickly. The way <a href="/understanding-circuit-breakers-types-and-functions/">circuit breaker trip curves respond to fault current</a> is what turns a low-impedance loop into fast disconnection.</p>
<p>The weak spot is age. A lead cable sheath that corrodes over decades can raise the earth loop impedance, which is why electricians measure it rather than assume it.</p>

<h2>TN-C and TN-C-S: When Neutral and Earth Share One Conductor</h2>
<p>In <strong>TN-C</strong>, one PEN conductor does the job of both neutral and protective earth throughout the whole system. It saves copper, but any break in that conductor removes both the return path and the earth at once. You still find TN-C in distribution networks, but many countries do not allow a combined PEN inside a consumer's installation.</p>
<p><strong>TN-C-S</strong> is the compromise that most modern networks use. The street cable carries a combined PEN, and at the service entrance it splits into a separate neutral and protective earth that stay apart throughout the building. In the UK this is called PME, protective multiple earthing, because the network connects the PEN to earth at several points along its length. It is the most common arrangement on new UK connections.</p>
<p>The known risk is a broken PEN in the network. If that happens, the building's earthing terminal loses its solid link to the source, and exposed metalwork can rise toward line voltage when loads are switched on. That is the reason TN-C-S installations carry strict main bonding rules for metal water and gas pipes, and why outdoor supplies, caravans and EV charging points often need extra measures or a separate earth.</p>

<h2>TT: Your Own Earth Electrode</h2>
<p>In a TT system the supply transformer is earthed, but the network gives you no earth conductor. The installation provides its own earth through one or more electrodes driven into the ground. A fault to metalwork has to push current through the soil from your electrode back to the transformer's earth, and soil is a poor conductor compared with copper.</p>
<p>The result is a fault current that is often far too small to trip an ordinary breaker. TT installations therefore depend on residual current devices, which detect a few tens of milliamps of leakage no matter how weak the earth path is. The IEC rule of thumb for this check is that the electrode resistance multiplied by the RCD's rated trip current should not exceed 50 volts, so that metalwork cannot sit at a dangerous touch voltage while the RCD acts. Our comparison of <a href="/rcd-vs-rcbo-vs-gfci-differences/">RCD, RCBO and GFCI protection devices</a> explains the devices that make TT work.</p>
<p>TT is typical on rural overhead supplies, on networks where the operator does not provide an earth, and for outbuildings or chargers that an electrician has deliberately separated from a TN-C-S supply.</p>

<h2>IT: Isolated From Earth on Purpose</h2>
<p>An IT system turns the usual logic around. The source is not earthed, or is earthed through a high impedance, so a single fault to earth produces almost no current. Nothing trips. Instead an insulation monitoring device sounds an alarm, and staff find and clear the fault before a second one can create a dangerous path.</p>
<p>That continuity is the whole point. IT systems are used where a sudden power cut would be worse than a first fault: hospital operating rooms, some mines and continuous industrial processes. US hospitals use a related approach called an isolated power system with a line isolation monitor in certain wet procedure locations. The cost is complexity, monitoring equipment and trained people on site.</p>

<h2>The Five Earthing Systems Compared</h2>
<table>
<thead>
<tr><th>System</th><th>Fault current path</th><th>Main protection</th><th>Typical use</th><th>Main weakness</th></tr>
</thead>
<tbody>
<tr><td>TN-S</td><td>Separate PE conductor to the transformer</td><td>Breakers and fuses</td><td>Older urban cable networks, large sites with their own transformer</td><td>Earth path ages with the cable sheath</td></tr>
<tr><td>TN-C</td><td>Combined PEN conductor throughout</td><td>Breakers and fuses</td><td>Distribution networks, some older industrial systems</td><td>A broken PEN loses neutral and earth together</td></tr>
<tr><td>TN-C-S (PME)</td><td>PEN in the network, split at the service</td><td>Breakers, fuses and main bonding</td><td>Most new UK supplies, typical US homes</td><td>Open PEN can make metalwork live</td></tr>
<tr><td>TT</td><td>Local electrode through the soil</td><td>RCDs</td><td>Rural and overhead supplies, outbuildings</td><td>High earth resistance, needs working RCDs</td></tr>
<tr><td>IT</td><td>Almost none on the first fault</td><td>Insulation monitoring</td><td>Operating rooms, mines, process plants</td><td>Needs monitoring and prompt fault repair</td></tr>
</tbody>
</table>

<h2>How IEC Earthing Maps to US Grounding</h2>
<p>American codes never use the letters TN or TT, but the physics is the same. In a typical US dwelling the utility transformer's neutral is grounded, and the utility grounds the neutral again at many points along its lines. At the service equipment a main bonding jumper ties the neutral bar to the equipment grounding bar and to the grounding electrode system. From that point on, the neutral and the equipment grounding conductors run separately, and the NEC generally prohibits bonding them together again at subpanels.</p>
<p>In IEC terms that is TN-C-S: combined in the utility network, split at the service. It also explains a point many people miss. The ground rods at a US service do not clear a fault on a branch circuit. The fault current returns through the equipment grounding conductor to the service bond and back to the transformer on the neutral. The rods are there mainly for lightning, surges and stabilizing voltage to earth. Our guide to <a href="/a-comprehensive-guide-to-installing-protective-grounding/">installing protective grounding in a building</a> covers the conductors and electrodes in more detail.</p>
<p>Terminology differs too. The IEC protective earth is the US equipment grounding conductor, the neutral is the grounded conductor, and an earth electrode is a grounding electrode.</p>

<h2>How Electricians Identify the Earthing System</h2>
<p>You cannot tell the earthing system safely by poking around a panel. An electrician works it out from the supply equipment and test results, usually in this order:</p>
<ol>
<li>Check the service position for labels. UK PME supplies normally carry a label at the main fuse or meter, and installation certificates record the earthing arrangement.</li>
<li>Look at how the main earthing terminal is connected: to the cable sheath (often TN-S), to the supplier's neutral block (TN-C-S), or only to a local electrode (TT).</li>
<li>Measure the external earth fault loop impedance at the origin with the main switch off and the installation isolated. A low reading points to a TN supply, a high one to TT. UK network operators commonly declare maximum values of about 0.8 ohms for TN-S and 0.35 ohms for TN-C-S.</li>
<li>Where an electrode is used, test its resistance and confirm the RCDs operate within their rated times.</li>
<li>When the result is unclear, ask the network operator, who is responsible for the supply side.</li>
</ol>
<p>Earth electrode testing methods and the design of a <a href="/review-of-pue-standards-for-grounding-loop/">grounding loop built to PUE standards</a> show how the electrode side is checked in practice.</p>

<h2>What This Means for Your Next Job</h2>
<p>The earthing system decides what safe looks like for everything you add. It changes whether an RCD is a backup or the main protection, how big the bonding conductors must be, how a detached garage is supplied and whether an EV charger needs open-PEN protection or its own electrode. Find out what you have before designing anything.</p>
<p>Work at the service head, main earthing terminal or bonding connections is dangerous: disconnecting a main earth or bonding conductor on a live installation can expose you to the full fault voltage of the network. Leave it to a licensed electrician, and use the rules that apply where you are, which the <a href="https://electrical.theiet.org/" target="_blank" rel="noopener">IET</a> publishes for the UK and the NEC sets out for most of the US.</p>
