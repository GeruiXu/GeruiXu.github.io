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
      <p class="affiliation"><span>PhD student</span><a href="https://umdearborn.edu/">University of Michigan–Dearborn</a></p>
      <h1 id="name">Gerui Xu <span lang="zh-Hans">徐格瑞</span></h1>
      <p class="lead">I build <strong>multi-agent systems</strong> with <strong>large language models</strong>. I study how AI agents reason together across text, images, and time series, and how people can check the conclusions they reach.</p>
      <p class="advisor">I work with <a href="https://umdearborn.edu/people-um-dearborn/shan-bao">Professor Shan Bao</a> in the <a href="https://sites.google.com/umich.edu/heit-lab/people">HEIT Lab</a>.</p>
      <div class="contacts">
        <a href="mailto:geruixu@umich.edu" class="email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>Email</a>
        <a href="https://github.com/GeruiXu">GitHub <span aria-hidden="true">↗</span></a>
        <a href="https://orcid.org/0000-0002-1569-7889">ORCID <span aria-hidden="true">↗</span></a>
        <a href="https://www.researchgate.net/profile/Gerui-Xu">ResearchGate <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <button id="motion" class="round" aria-label="Pause animation" title="Pause animation" hidden>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path class="pause" d="M8 5v14M16 5v14"/><path class="play" d="M6 4l13 8-13 8z"/></svg>
    </button>
  </section>
  <section class="wrap section" id="research" aria-labelledby="research-title">
    <h2 id="research-title" class="rule">Research</h2>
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
          <p>In related work, we fine-tuned a language model on crash narratives from Michigan and tested how changes to the descriptions of distraction and driver age affected its predictions.</p>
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
          <p>In a review of 84 studies, my coauthors and I examined how interface design, task assignment, and the way a system presents advice influence users’ reliance on AI.</p>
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
  <section class="wrap section news" id="news" aria-labelledby="news-title">
    <h2 id="news-title">News</h2>
    <ol>
      <li><time datetime="2026-07">Jul 2026</time><p>Our <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7051160">preprint on AI for road user behavior</a> reviews 140 studies, including 31 that use large language models.</p></li>
      <li><time datetime="2026-05">May 2026</time><p>Our <a href="https://doi.org/10.4271/09-14-01-0033">multi-agent reconstruction framework</a> was published in the <em>SAE International Journal of Transportation Safety</em>.</p></li>
      <li><time datetime="2026-01">Jan 2026</time><p>Our work on <a href="https://ccat.umtri.umich.edu/events/past/trb-2026/">collective intelligence in AI agents</a> was featured in the poster program at the Transportation Research Board Annual Meeting in Washington, DC.</p></li>
      <li><time datetime="2025-12">Dec 2025</time><p>Our review of <a href="https://doi.org/10.3390/informatics12040135">intuition and reliance in human–AI collaboration</a> appeared in <em>Informatics</em>.</p></li>
    </ol>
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
          <h3><a href="https://doi.org/10.4271/09-14-01-0033">Advanced Tool for Traffic Crash Analysis: An AI-Driven Multi-Agent Approach to Pre-Crash Reconstruction</a></h3>
          <p><strong>Gerui Xu</strong>, Boyou Chen, Huizhong Guo, Dave LeBlanc, Arpan Kusari, Efe Yarbasi, Ananna Ahmed, Zhaonan Sun, and Shan Bao</p>
          <p><em>SAE International Journal of Transportation Safety</em>, 14(1), 653–679</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.4271/09-14-01-0033">DOI ↗</a>
            <a href="https://arxiv.org/abs/2511.10853">arXiv ↗</a>
            <button class="copy" hidden>Copy citation</button>
            <button class="bib" hidden>BibTeX</button>
          </div>
          <details><summary>Summary</summary><p>We evaluated a two-stage system on 277 cases across three language models. We tested whether agents could identify each vehicle’s role and match the relevant event records to the impact. In a separate experiment, we examined how structured prompts affected performance on 39 ambiguous cases.</p></details>
        </div>
      </article>
      <article class="paper" data-key="Chen2026Narratives" data-topic="agents">
        <time>2026</time>
        <div>
          <h3><a href="https://doi.org/10.1016/j.ait.2026.100065">From narratives to probabilistic quantification: Predicting and interpreting drivers’ hazardous actions in crashes using large language model</a></h3>
          <p>Boyou Chen, <strong>Gerui Xu</strong>, Zifei Wang, Huizhong Guo, Ananna Ahmed, Zhaonan Sun, Zhen Hu, Kaihan Zhang, and Shan Bao</p>
          <p><em>Artificial Intelligence for Transportation</em>, 7, 100065</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1016/j.ait.2026.100065">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
            <button class="bib" hidden>BibTeX</button>
          </div>
          <details><summary>Summary</summary><p>We used narratives from two-vehicle crashes in Michigan to study how a language model estimates hazardous driver actions and how those estimates change when the description of a driver changes.</p></details>
        </div>
      </article>
      <article class="paper" data-key="Xu2025Reliance" data-topic="ai">
        <time>2025</time>
        <div>
          <h3><a href="https://doi.org/10.3390/informatics12040135">Enhancing Intuitive Decision-Making and Reliance Through Human–AI Collaboration: A Review</a></h3>
          <p><strong>Gerui Xu</strong>, Shruthi Venkatesha Murthy, and Bochen Jia</p>
          <p><em>Informatics</em>, 12(4), 135</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.3390/informatics12040135">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
            <button class="bib" hidden>BibTeX</button>
          </div>
          <details><summary>Summary</summary><p>We reviewed 84 studies to examine how decision support tools can help people exercise their own judgment and decide when to rely on AI recommendations. Gerui Xu and Shruthi Venkatesha Murthy contributed equally.</p></details>
        </div>
      </article>
      <article class="paper" data-key="Xu2025Interfaces" data-topic="mobility">
        <time>2025</time>
        <div>
          <h3><a href="https://doi.org/10.1177/10711813251357895">Evaluating Multimodal Interfaces for Visually Impaired Users in Autonomous Ridesharing: A Usability Study</a></h3>
          <p><strong>Gerui Xu</strong>, Mahwish Zaman, Cory Vogel, Yvonne Chen, Laura Weisz, and Shan Bao</p>
          <p><em>Proceedings of the Human Factors and Ergonomics Society Annual Meeting</em>, 69(1), 994–1000</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1177/10711813251357895">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
            <button class="bib" hidden>BibTeX</button>
          </div>
          <details><summary>Summary</summary><p>In a study with 24 participants, we evaluated six ridesharing tasks. Audio feedback helped riders with visual impairments identify their ride and follow the route.</p></details>
        </div>
      </article>
      <article class="paper" data-key="Yu2023Takeover" data-topic="mobility">
        <time>2023</time>
        <div>
          <h3><a href="https://doi.org/10.1016/j.aap.2023.107040">Constructing the behavioral sequence of the takeover process-TOR, behavior characteristics and phases division: A real vehicle experiment</a></h3>
          <p>Zhenhua Yu, <strong>Gerui Xu</strong>, Kang Jiang, Zhongxiang Feng, and Shan Xu</p>
          <p><em>Accident Analysis &amp; Prevention</em>, 186, 107040</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1016/j.aap.2023.107040">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
            <button class="bib" hidden>BibTeX</button>
          </div>
          <details><summary>Summary</summary><p>Twenty professional drivers took control of an automated vehicle after hearing different prompts. We traced how attention, gaze, and vehicle control changed as drivers responded to hazards.</p></details>
        </div>
      </article>
    </div>
    <span id="status" role="status" class="sr"></span>
  </section>
  <section class="wrap section about" id="background" aria-labelledby="about-title">
    <div class="photo-frame"><img src="/images/gerui1.jpg" width="1706" height="1280" alt="Gerui Xu at a vehicle testing center" loading="lazy"></div>
    <div>
      <h2 id="about-title">About me</h2>
      <p>I’m a PhD student in Industrial and Systems Engineering at the University of Michigan–Dearborn. I’ve completed my doctoral coursework and am in the process of advancing to candidacy.</p>
      <p>My first research questions came from watching drivers take back control of automated vehicles. I tracked where people looked, when they moved, and how they responded to a warning. Today, I use those same kinds of observations to study how AI agents connect evidence to a decision.</p>
      <dl class="education">
        <div><dt>2021–2024</dt><dd>Graduate research in Fluid Machinery and Engineering at Hefei University of Technology with Dr. Zhenhua Yu</dd></div>
        <div><dt>2017–2021</dt><dd>B.S. in Mechanical Engineering, with a focus on mechanical design, manufacturing, and automation</dd></div>
      </dl>
      <div class="about-links">
        <a href="/Research/">Earlier field studies →</a>
        <a href="/awards/">Scholarships and awards →</a>
      </div>
    </div>
  </section>
</div>
