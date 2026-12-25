---
layout: academic
case_study: true
title: How two AI agents match evidence to events | Gerui Xu
permalink: /multi-agent-systems/index.html
description: An interactive example from Gerui Xu and colleagues’ work on multi-agent reasoning, multimodal evidence, and event data recorders.
---
<article class="case">
  <header class="case-hero">
    <div class="wrap">
      <a href="/#research">← Research</a>
      <h1>How two AI agents match evidence to events</h1>
      <p>When two records carry the same label, which one describes the event we’re studying?</p>
      <p class="byline">Gerui Xu and colleagues · <em>SAE International Journal of Transportation Safety</em> · 2026</p>
      <div class="study-links">
        <a href="https://doi.org/10.4271/09-14-01-0033">Journal article ↗</a>
        <a href="https://arxiv.org/abs/2511.10853">Open manuscript ↗</a>
        <a href="#comparison">Compare records ↓</a>
      </div>
    </div>
  </header>
  <div class="wrap">
    <section class="case-intro">
      <div>
        <p class="topic">Case 32548 · Two impacts</p>
        <h2>Reconstruct the sequence</h2>
        <p>The first agent reads a written report, a scene diagram, and structured records. It identifies the order of events and the role of each vehicle.</p>
      </div>
      <ol class="case-sequence">
        <li><span>01</span><div><h3>Rear impact</h3><p>Vehicle 2 slowed near an intersection. Vehicle 3 struck it from behind.</p></div></li>
        <li><span>02</span><div><h3>Second impact</h3><p>Vehicle 2 rotated to the left and collided with an oncoming vehicle.</p></div></li>
      </ol>
    </section>
    <section id="comparison" aria-labelledby="compare-title">
      <div class="section-heading"><h2 class="rule" id="compare-title">Compare the evidence</h2></div>
      <p class="case-copy">The second agent checks the sequence against sensor data. Vehicle 2 had six event data recorder entries. Two of them, records 5 and 2, were linked to the first impact. Their speed readings tell different stories.</p>
      <div class="comparison">
        <figure>
          <div class="key"><span>Record 5</span><span>Record 2</span></div>
          <svg viewBox="0 0 564 289" class="signals" role="img" aria-labelledby="chart-title chart-desc">
          <title id="chart-title">Reported vehicle speeds for records 5 and 2</title>
          <desc id="chart-desc">Record 5 slows from 24 to about 3 km/h. Record 2 drops from 37 to 2 km/h and rises again to 31 km/h. Dashed lines join the reported points.</desc>
          <text x="60" y="19" class="axis-copy">Speed (km/h)</text>
          <text x="289" y="282" text-anchor="middle" class="axis-copy">Time relative to each trigger (s)</text>
          <g class="chart-grid">
            <path d="M60 232 H518"/><text x="44" y="237" text-anchor="end">0</text>
            <path d="M60 185 H518"/><text x="44" y="190" text-anchor="end">10</text>
            <path d="M60 138 H518"/><text x="44" y="143" text-anchor="end">20</text>
            <path d="M60 91 H518"/><text x="44" y="96" text-anchor="end">30</text>
            <path d="M60 44 H518"/><text x="44" y="49" text-anchor="end">40</text>
            <path d="M60 44 V232"/><text x="60" y="253" text-anchor="middle">−5</text>
            <path d="M152 44 V232"/><text x="152" y="253" text-anchor="middle">−4</text>
            <path d="M243 44 V232"/><text x="243" y="253" text-anchor="middle">−3</text>
            <path d="M335 44 V232"/><text x="335" y="253" text-anchor="middle">−2</text>
            <path d="M426 44 V232"/><text x="426" y="253" text-anchor="middle">−1</text>
            <path d="M518 44 V232"/><text x="518" y="253" text-anchor="middle">0</text>
          </g>
          <g class="record trace-5">
            <polyline points="69,119 518,218"/>
            <circle cx="69" cy="119" r="5.5"/><text x="83" y="110">24</text>
            <circle cx="518" cy="218" r="5.5"/><text x="531" y="223">≈3</text>
          </g>
          <g class="record trace-2">
            <polyline points="97,58 371,223 417,110 518,86"/>
            <rect x="92" y="53" width="10" height="10"/><text x="111" y="49">37</text>
            <rect x="366" y="218" width="10" height="10"/><text x="385" y="211">2</text>
            <rect x="412" y="105" width="10" height="10"/><text x="431" y="101">26</text>
            <rect x="513" y="81" width="10" height="10"/><text x="531" y="91">31</text>
          </g>
        </svg>
          <figcaption>Points show the speeds reported in <a href="https://arxiv.org/pdf/2511.10853#page=30">Appendix A ↗</a>. Dashed lines connect those points. Each record has its own time zero.</figcaption>
        </figure>
        <div class="interpretation">
          <div class="filters" id="record-controls" role="group" aria-label="Show speed records" hidden>
            <button data-show="both" aria-pressed="true">Both</button>
            <button data-show="5" aria-pressed="false">Record 5</button>
            <button data-show="2" aria-pressed="false">Record 2</button>
          </div>
          <div aria-live="polite" aria-atomic="true" class="reading">
            <section data-reading="both">
              <h3>Look for a change in direction</h3>
              <p>Both records start with a drop in speed. In one record, speed rises sharply again before the trigger. That difference helps separate the approach to the first impact from what happened afterward.</p>
            </section>
            <section data-reading="5">
              <h3>Steady braking</h3>
              <p>Over 4.9 seconds, the vehicle slowed from 24 to about 3 km/h. The driver used the brake for most of that interval and never pressed the accelerator. This matches the approach to the first impact.</p>
            </section>
            <section data-reading="2">
              <h3>A sharp rebound</h3>
              <p>Speed fell to 2 km/h, then rose to 26 km/h in half a second. Steering also changed sharply. These observations suggest an impact had already occurred before this recorder trigger.</p>
            </section>
          </div>
        </div>
      </div>
      <aside class="decision">
        <h3>Why we selected record 5</h3>
        <p>Record 5 captures the sustained braking that preceded the rear impact. Record 2 appears to include the vehicle’s response to that impact, making it a better match for the later trigger. The original labels alone could not resolve the conflict.</p>
      </aside>
    </section>
    <section class="case-results">
      <h2 class="rule">How we tested the system</h2>
      <div class="case-columns">
        <section>
          <h3>277 cases, 4,155 trials</h3>
          <p>For each case, we ran three reasoning models five times each. A trial counted as correct only when both vehicle roles and both recorder entries matched the reference labels. All four outputs matched in every trial on this evaluation set.</p>
        </section>
        <section>
          <h3>39 cases with ambiguous records</h3>
          <p>In a separate test, we held the first agent’s reconstruction fixed. Removing the instructions that guided the second agent through the evidence reduced case-level accuracy from 99.7% to 96.5%.</p>
        </section>
      </div>
      <p class="scope">These results concern a specific record-matching task in rear-end crashes involving a slowing lead vehicle. Performance in other types of incidents remains an open question.</p>
      <a class="inline-link" href="/#selected-publications">← Selected publications</a>
    </section>
  </div>
</article>
