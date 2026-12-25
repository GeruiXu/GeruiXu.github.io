---
layout: academic
profile: true
title: Gerui Xu | Large Language Models and Multi-Agent Systems
description: Gerui Xu is a PhD student at the University of Michigan–Dearborn studying large language models, multi-agent systems, multimodal reasoning, and human–AI collaboration.
---
<div class="home">
  <section id="profile" class="hero" aria-labelledby="name">
    <div class="scene" aria-hidden="true">
      <div class="film">
        <img src="/assets/academic/lake.webp" width="1983" height="793" alt="" fetchpriority="high">
        <canvas id="orbit"></canvas>
      </div>
    </div>
    <div class="wrap introduction">
      <figure class="headshot">
        <div><img src="/images/gerui1.jpg" width="1706" height="1280" alt="Portrait of Gerui Xu" fetchpriority="high"></div>
      </figure>
      <div class="intro-name">
        <h1 id="name">Gerui Xu <span lang="zh-Hans">徐格瑞</span></h1>
        <p class="affiliation"><span>PhD student</span><a href="https://umdearborn.edu/">University of Michigan–Dearborn</a></p>
      </div>
      <div class="intro-text">
        <p class="lead">I build <strong>multi-agent systems</strong> with <strong>large language models</strong>. I study how people can trace an AI system’s conclusions back to the text, images, and sensor data it used.</p>
        <p class="advisor">I work with <a href="https://umdearborn.edu/people-um-dearborn/shan-bao">Professor Shan Bao</a> in the <a href="https://sites.google.com/umich.edu/heit-lab/people">HEIT Lab</a>.</p>
        <div class="contacts">
          <a class="primary" href="#selected-publications">View publications <span aria-hidden="true">↓</span></a>
          <a href="mailto:geruixu@umich.edu" class="email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>Email</a>
          <a href="https://github.com/GeruiXu">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
    <div class="particle-controls" hidden>
      <div class="views" role="group" aria-label="Particle view" aria-describedby="particle-note">
        <button type="button" data-view="network" aria-pressed="true" title="Show all cases" data-note="Each point is a case in my multi-agent study.">277 cases</button>
        <button type="button" data-view="focus" aria-pressed="false" title="Group cases with ambiguous event records" data-note="Gold marks cases with multiple possible matches.">39 complex</button>
        <button type="button" data-view="signature" aria-pressed="false" title="Form Gerui Xu’s initials" data-note="The same 277 points form my initials.">GX</button>
      </div>
      <button id="motion" type="button" class="round" aria-label="Pause animation" title="Pause animation">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path class="pause" d="M8 5v14M16 5v14"/><path class="play" d="M6 4l13 8-13 8z"/></svg>
      </button>
      <span id="view-caption" aria-live="polite">Each point is a case in my multi-agent study.</span>
      <span class="sr" id="particle-note">Gold marks 39 cases where more than one recorder entry could match the same crash. The layout and connections are illustrative.</span>
    </div>
  </section>
  <section class="wrap section" id="research" aria-labelledby="research-title">
    <div class="section-heading">
      <h2 id="research-title" class="rule">Research</h2>
      <a href="/multi-agent-systems/" class="feature-link">Multi-agent case study <span aria-hidden="true">→</span></a>
    </div>
    <div class="studies">
      <details class="study">
        <summary>
          <img src="/assets/academic/agents.webp" width="1672" height="941" alt="">
          <span class="study-name">Multi-agent systems</span>
          <span class="open" aria-hidden="true">↗</span>
        </summary>
        <div class="study-text">
          <h3>How should a team of AI agents divide the work?</h3>
          <p>In our two-stage framework, one agent turns reports, diagrams, and structured records into a sequence of events. A second agent compares that sequence with time-stamped sensor data. Each stage has a distinct task and an output that a researcher can inspect.</p>
          <p>We tested this approach on 277 rear-end crashes. In 39 of them, multiple events in a vehicle’s recorder made it difficult to match a record to the correct impact.</p>
          <p>In a separate experiment on those 39 cases, we kept the reconstruction fixed and varied the prompts for the second stage. Removing structured reasoning cues reduced case-level accuracy from 99.7% to 96.5%.</p>
          <a href="/multi-agent-systems/">Interactive case study →</a>
          <a href="https://doi.org/10.4271/09-14-01-0033">Journal article ↗</a>
          <a href="https://arxiv.org/abs/2511.10853">Open manuscript ↗</a>
        </div>
      </details>
      <details class="study">
        <summary>
          <img src="/assets/academic/evidence.webp" width="1672" height="941" alt="">
          <span class="study-name">Multimodal reasoning</span>
          <span class="open" aria-hidden="true">↗</span>
        </summary>
        <div class="study-text">
          <h3>Which evidence changes a model’s answer?</h3>
          <p>A written report can describe the order of events. A diagram shows where the people and objects were. A sensor trace tells us when something changed. The challenge is to connect these clues when each tells only part of the story.</p>
          <p>I study how a model’s conclusions change when a source is missing or when we remove a specific piece of evidence. This lets us compare what the model cites in its explanation with what actually affects its answer.</p>
          <p>In related work, we fine-tuned Llama 3.2 1B on Michigan crash narratives. We tested three variations of the same accounts, changing the drivers’ ages or descriptions of distraction to see how the model’s predictions shifted.</p>
          <a href="https://doi.org/10.1016/j.ait.2026.100065">Language model study ↗</a>
          <a href="https://doi.org/10.4271/09-14-01-0033">Multimodal framework ↗</a>
        </div>
      </details>
      <details class="study">
        <summary>
          <img src="/assets/academic/collaboration.webp" width="1672" height="941" alt="">
          <span class="study-name">Human–AI collaboration</span>
          <span class="open" aria-hidden="true">↗</span>
        </summary>
        <div class="study-text">
          <h3>When do people and AI reach different conclusions?</h3>
          <p>People often have to make decisions with incomplete information. I study when an AI system can help an analyst notice an overlooked detail, and when its recommendation deserves a second look.</p>
          <p>My current work compares assessments made by human analysts using AI with assessments made by AI alone. I examine where the two disagree about a driver’s actions and whether access to vehicle data affects that agreement.</p>
          <p>In our review of 84 studies, we also put this question into practice. Two language models extracted details from the papers. Human reviewers decided which studies to include and how to interpret the findings.</p>
          <a href="https://doi.org/10.3390/informatics12040135">Review in Informatics ↗</a>
        </div>
      </details>
    </div>
    <dialog id="study-dialog" aria-labelledby="dialog-title">
      <button class="close round" aria-label="Close research detail">×</button>
      <div class="dialog-cover"><h2 id="dialog-title"></h2></div>
      <div class="dialog-content"></div>
    </dialog>
  </section>
  <section class="wrap section" id="selected-publications" aria-labelledby="pub-title">
    <div class="section-head">
      <h2 id="pub-title">Selected publications</h2>
      <div class="filters" role="group" aria-label="Filter publications by topic" hidden>
        <button data-filter="all" aria-pressed="true">All</button>
        <button data-filter="agents" aria-pressed="false">LLMs &amp; agents</button>
        <button data-filter="ai" aria-pressed="false">Human–AI</button>
        <button data-filter="mobility" aria-pressed="false">Human factors</button>
      </div>
    </div>
    <div class="papers">
      <article class="paper" data-key="Xu2026Agents" data-topic="agents">
        <time>2026</time>
        <div>
          <span class="topic">Multi-agent systems</span>
          <h3><a href="https://doi.org/10.4271/09-14-01-0033">Advanced Tool for Traffic Crash Analysis: An AI-Driven Multi-Agent Approach to Pre-Crash Reconstruction</a></h3>
          <p><strong>Gerui Xu</strong>, Boyou Chen, Huizhong Guo, Dave LeBlanc, Arpan Kusari, Efe Yarbasi, Ananna Ahmed, Zhaonan Sun, and Shan Bao</p>
          <p><em>SAE International Journal of Transportation Safety</em>, 14(1), 653–679</p>
          <div class="paper-actions">
            <a href="/multi-agent-systems/">Project →</a>
            <a href="https://doi.org/10.4271/09-14-01-0033">Paper ↗</a>
            <a href="https://arxiv.org/abs/2511.10853">arXiv ↗</a>
          </div>
          <details>
            <summary>Summary <span class="cite-label" hidden>&amp; citation </span></summary>
            <p>We tested a two-agent system on 277 cases in 4,155 trials using three reasoning models. The first agent reconstructed the sequence of events. The second agent identified the two vehicles and matched each one to its event recorder data. All four outputs matched the reference labels in every trial. A separate test on 39 ambiguous cases measured the effect of removing reasoning cues.</p>
            <div class="cite-links">
              <button class="copy" hidden>Copy citation</button>
              <button class="bib" hidden>BibTeX</button>
            </div>
          </details>
        </div>
      </article>
      <article class="paper" data-key="Chen2026Narratives" data-topic="agents">
        <time>2026</time>
        <div>
          <span class="topic">Language models</span>
          <h3><a href="https://doi.org/10.1016/j.ait.2026.100065">From narratives to probabilistic quantification: Predicting and interpreting drivers’ hazardous actions in crashes using large language model</a></h3>
          <p>Boyou Chen, <strong>Gerui Xu</strong>, Zifei Wang, Huizhong Guo, Ananna Ahmed, Zhaonan Sun, Zhen Hu, Kaihan Zhang, and Shan Bao</p>
          <p><em>Artificial Intelligence for Transportation</em>, 7, 100065</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1016/j.ait.2026.100065">Paper ↗</a>
          </div>
          <details>
            <summary>Summary <span class="cite-label" hidden>&amp; citation </span></summary>
            <p>We fine-tuned Llama 3.2 1B on two-vehicle crash narratives from Michigan. The model classified hazardous actions with 80% overall accuracy. We then compared its predictions on the original narratives with predictions under three scenarios involving distraction or driver age.</p>
            <div class="cite-links">
              <button class="copy" hidden>Copy citation</button>
              <button class="bib" hidden>BibTeX</button>
            </div>
          </details>
        </div>
      </article>
      <article class="paper" data-key="Xu2025Reliance" data-topic="ai">
        <time>2025</time>
        <div>
          <span class="topic">Human–AI collaboration</span>
          <h3><a href="https://doi.org/10.3390/informatics12040135">Enhancing Intuitive Decision-Making and Reliance Through Human–AI Collaboration: A Review</a></h3>
          <p><strong>Gerui Xu</strong>, Shruthi Venkatesha Murthy, and Bochen Jia</p>
          <p><em>Informatics</em>, 12(4), 135</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.3390/informatics12040135">Paper ↗</a>
          </div>
          <details>
            <summary>Summary <span class="cite-label" hidden>&amp; citation </span></summary>
            <p>We reviewed 84 studies on how interface design, task assignment, and explanations affect whether people follow AI advice. Gerui Xu and Shruthi Venkatesha Murthy contributed equally.</p>
            <div class="cite-links">
              <button class="copy" hidden>Copy citation</button>
              <button class="bib" hidden>BibTeX</button>
            </div>
          </details>
        </div>
      </article>
      <article class="paper" data-key="Xu2025Interfaces" data-topic="mobility">
        <time>2025</time>
        <div>
          <span class="topic">Accessible interfaces</span>
          <h3><a href="https://doi.org/10.1177/10711813251357895">Evaluating Multimodal Interfaces for Visually Impaired Users in Autonomous Ridesharing: A Usability Study</a></h3>
          <p><strong>Gerui Xu</strong>, Mahwish Zaman, Cory Vogel, Yvonne Chen, Laura Weisz, and Shan Bao</p>
          <p><em>Proceedings of the Human Factors and Ergonomics Society Annual Meeting</em>, 69(1), 994–1000</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1177/10711813251357895">Paper ↗</a>
          </div>
          <details>
            <summary>Summary <span class="cite-label" hidden>&amp; citation </span></summary>
            <p>Twenty-four participants completed six tasks across three study conditions. Riders with visual impairments reported greater confidence in navigation and identified the correct vehicle more accurately when the interface provided audio feedback.</p>
            <div class="cite-links">
              <button class="copy" hidden>Copy citation</button>
              <button class="bib" hidden>BibTeX</button>
            </div>
          </details>
        </div>
      </article>
      <article class="paper" data-key="Yu2023Takeover" data-topic="mobility">
        <time>2023</time>
        <div>
          <span class="topic">Human factors</span>
          <h3><a href="https://doi.org/10.1016/j.aap.2023.107040">Constructing the behavioral sequence of the takeover process-TOR, behavior characteristics and phases division: A real vehicle experiment</a></h3>
          <p>Zhenhua Yu, <strong>Gerui Xu</strong>, Kang Jiang, Zhongxiang Feng, and Shan Xu</p>
          <p><em>Accident Analysis &amp; Prevention</em>, 186, 107040</p>
          <div class="paper-actions">
            <a href="/Research/">Field study →</a>
            <a href="https://doi.org/10.1016/j.aap.2023.107040">Paper ↗</a>
          </div>
          <details>
            <summary>Summary <span class="cite-label" hidden>&amp; citation </span></summary>
            <p>We tracked the gaze and driving behavior of 20 professional drivers as they switched from a secondary task to taking control of an automated vehicle. The type of audio warning affected when drivers took action and how they navigated a hazard.</p>
            <div class="cite-links">
              <button class="copy" hidden>Copy citation</button>
              <button class="bib" hidden>BibTeX</button>
            </div>
          </details>
        </div>
      </article>
    </div>
    <span id="status" role="status" class="sr"></span>
  </section>
  <section class="wrap section news" id="news" aria-labelledby="news-title">
    <h2 id="news-title">News</h2>
    <ol>
      <li><time datetime="2026-07">Jul 2026</time><p>Our <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7051160">preprint on AI for road user behavior</a> reviews 140 studies, including 31 that use large language models.</p></li>
      <li><time datetime="2026-05">May 2026</time><p>The <em>SAE International Journal of Transportation Safety</em> published our <a href="https://doi.org/10.4271/09-14-01-0033">multi-agent reconstruction study</a>.</p></li>
      <li><time datetime="2026-01">Jan 2026</time><p>The <a href="https://ccat.umtri.umich.edu/events/past/trb-2026/">TRB Annual Meeting poster program</a> in Washington, DC included our work on collective intelligence in AI agents.</p></li>
      <li><time datetime="2025-12">Dec 2025</time><p>Our review of <a href="https://doi.org/10.3390/informatics12040135">intuition and reliance in human–AI collaboration</a> appeared in <em>Informatics</em>.</p></li>
    </ol>
  </section>
  <section class="wrap section experience" id="background" aria-labelledby="background-title">
    <h2 id="background-title" class="rule">Experience</h2>
    <ol class="timeline">
      <li>
        <span class="period">Current</span>
        <div>
          <h3>University of Michigan–Dearborn</h3>
          <p class="position">PhD student in Industrial and Systems Engineering · <a href="https://sites.google.com/umich.edu/heit-lab/people">HEIT Lab ↗</a></p>
          <p>I study how teams of AI agents reason with incomplete evidence and when human reviewers reach different conclusions. I’ve completed my doctoral coursework and am in the process of advancing to candidacy.</p>
        </div>
      </li>
      <li>
        <span class="period">2021–2024</span>
        <div>
          <h3>Hefei University of Technology</h3>
          <p class="position">Graduate research in Fluid Machinery and Engineering · Dr. Zhenhua Yu</p>
          <p>I combined eye tracking with vehicle data to study how drivers responded to warnings during automated driving. This work led me to ask how an AI system might connect a person’s actions to evidence from different sources.</p>
          <a class="inline-link" href="/Research/">Field studies and experiments →</a>
        </div>
      </li>
      <li>
        <span class="period">2017–2021</span>
        <div>
          <h3>Mechanical engineering</h3>
          <p class="position">B.S. · Mechanical design, manufacturing, and automation</p>
          <p>I worked on robot software for a national robotics competition and led a team designing a multifunctional medical bed.</p>
          <a class="inline-link" href="/awards/">Scholarships and awards →</a>
        </div>
      </li>
    </ol>
  </section>
  <section class="wrap section gallery" id="gallery" aria-labelledby="photos-title">
    <div class="section-heading">
      <h2 id="photos-title" class="rule">Photos</h2>
      <button class="feature-link" id="browse-photos" hidden>All photos <span aria-hidden="true">→</span></button>
    </div>
    <div class="photos">
      <figure>
        <a href="/assets/academic/photos/waic.webp" class="snapshot"><img src="/assets/academic/photos/waic.webp" width="1280" height="960" loading="lazy" alt="The main entrance to the World Artificial Intelligence Conference in Shanghai"></a>
        <figcaption><strong>World Artificial Intelligence Conference</strong><span>Shanghai · 2023</span></figcaption>
      </figure>
      <figure>
        <a href="/assets/academic/photos/field-study.webp" class="snapshot"><img src="/assets/academic/photos/field-study.webp" width="665" height="498" loading="lazy" alt="Gerui Xu beside the research vehicle at the test track"></a>
        <figcaption><strong>Preparing for a field experiment</strong><span>Graduate research · Hefei University of Technology</span></figcaption>
      </figure>
      <figure>
        <a href="/assets/academic/photos/robot.webp" class="snapshot"><img src="/assets/academic/photos/robot.webp" width="1152" height="864" loading="lazy" alt="A close look at the wiring and drivetrain of our team's robot"></a>
        <figcaption><strong>Our competition robot</strong><span>China College Robotics Creativity Competition · 2019</span></figcaption>
      </figure>
      <figure>
        <a href="/assets/academic/photos/ai-for-science.webp" class="snapshot"><img src="/assets/academic/photos/ai-for-science.webp" width="1280" height="960" loading="lazy" alt="The AI for Scientists stage at the Shanghai conference"></a>
        <figcaption><strong>AI for Scientists forum</strong><span>World Artificial Intelligence Conference · Shanghai, 2023</span></figcaption>
      </figure>
      <figure>
        <a href="/assets/academic/photos/roundtable.webp" class="snapshot"><img src="/assets/academic/photos/roundtable.webp" width="1280" height="960" loading="lazy" alt="Panelists discussing AI for science at the Shanghai conference"></a>
        <figcaption><strong>AI for science roundtable</strong><span>World Artificial Intelligence Conference · Shanghai, 2023</span></figcaption>
      </figure>
    </div>
    <dialog id="photo-dialog" aria-labelledby="photo-caption">
      <button class="close round" aria-label="Close photo">×</button>
      <figure><img alt=""><figcaption id="photo-caption" aria-live="polite"></figcaption></figure>
      <div class="photo-controls">
        <button class="round" aria-label="Previous photo">←</button>
        <span></span>
        <button class="round" aria-label="Next photo">→</button>
      </div>
    </dialog>
  </section>
</div>
