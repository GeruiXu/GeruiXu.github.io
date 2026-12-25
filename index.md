---
layout: academic
title: Gerui Xu | Transportation Safety and Human–AI Collaboration
description: Gerui Xu is a PhD student at the University of Michigan–Dearborn studying pre-crash reconstruction, human–AI collaboration, and automated driving.
---
<div class="home">
  <section id="profile" class="intro">
    <canvas class="contours" aria-hidden="true"></canvas>
    <div class="wrap hero">
      <div class="name">
        <h1>Gerui Xu <span lang="zh-Hans">徐格瑞</span></h1>
        <p class="role">PhD student · Industrial and Systems Engineering</p>
      </div>
      <div class="portrait">
        <img src="/images/gerui1.jpg" width="1706" height="1280" alt="Gerui Xu at a vehicle testing center" fetchpriority="high">
      </div>
      <div class="bio">
        <p>I study how people and AI can reconstruct the seconds before a crash. My work combines <strong>multi-agent AI</strong>, <strong>human factors</strong>, and real-world crash data to understand how drivers respond to hazards.</p>
        <p>I work with <a href="https://umdearborn.edu/people-um-dearborn/shan-bao">Professor Shan Bao</a> at the <a href="https://umdearborn.edu/">University of Michigan–Dearborn</a>. I’ve completed my doctoral coursework and am in the process of advancing to candidacy.</p>
        <div class="contacts">
          <a href="mailto:geruixu@umich.edu" class="email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>Email</a>
          <a href="https://github.com/GeruiXu"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="19" r="3"/><path d="M6 8v8m12-7c0 7-12 2-12 7"/></svg>GitHub</a>
          <a href="https://orcid.org/0000-0002-1569-7889">ORCID <span aria-hidden="true">↗</span></a>
          <a href="https://www.researchgate.net/profile/Gerui-Xu">ResearchGate <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </section>
  <section class="wrap section" id="research">
    <div class="section-head"><h2>Research</h2></div>
    <article class="feature">
      <div class="feature-copy">
        <h3>Pre-crash reconstruction</h3>
        <p>When a car records several impacts, which event belongs to the crash under study? Our AI agents match vehicle records to reports and scene diagrams. We tested the method on 277 rear-end crashes, including 39 with ambiguous records.</p>
        <a class="text-link" href="https://doi.org/10.4271/09-14-01-0033">Read the SAE paper ↗</a>
      </div>
      <figure class="demo" aria-label="Illustrative rear-end scenario">
        <figcaption>Simulated example <span>Time to impact</span></figcaption>
        <canvas id="road" width="600" height="185" role="img" aria-label="A following vehicle approaches a slowing lead vehicle over five seconds.">The lead vehicle brakes while the following vehicle maintains its speed.</canvas>
        <div class="controls" hidden>
          <button id="play" aria-label="Play simulation">▶</button>
          <input type="range" min="0" max="5" step="0.01" value="2" aria-label="Elapsed simulation time in seconds">
          <output id="clock">3.0 s</output>
        </div>
        <noscript>The lead vehicle slows down while the following vehicle maintains its speed.</noscript>
      </figure>
    </article>
    <div class="topics">
      <article>
        <h3>Human–AI collaboration</h3>
        <p>How does missing evidence change a judgment about driver behavior? I compare decisions made by AI alone with those made by analysts using AI, then examine which records explain disagreements.</p>
        <a class="text-link" href="https://doi.org/10.3390/informatics12040135">Read the review on reliance ↗</a>
      </article>
      <article>
        <h3>Human factors in automated vehicles</h3>
        <p>I study how people use sound to make sense of automated driving, from drivers responding to takeover requests on real roads to riders with visual impairments confirming a trip and following its route.</p>
        <a class="text-link" href="/Research/">Explore the field studies →</a>
      </article>
    </div>
  </section>
  <section class="wrap section" id="selected-publications">
    <div class="section-head">
      <h2>Selected publications</h2>
      <div class="filters" role="group" aria-label="Filter publications by topic" hidden>
        <button data-filter="all" aria-pressed="true">All</button>
        <button data-filter="crash" aria-pressed="false">Crash analysis</button>
        <button data-filter="ai" aria-pressed="false">Human–AI</button>
        <button data-filter="mobility" aria-pressed="false">Mobility</button>
      </div>
    </div>
    <div class="papers">
      <article class="paper" data-topic="crash">
        <time>2026</time>
        <div>
          <h3><a href="https://doi.org/10.4271/09-14-01-0033">Advanced Tool for Traffic Crash Analysis: An AI-Driven Multi-Agent Approach to Pre-Crash Reconstruction</a></h3>
          <p><strong>Gerui Xu</strong>, Boyou Chen, Huizhong Guo, Dave LeBlanc, Arpan Kusari, Efe Yarbasi, Ananna Ahmed, Zhaonan Sun, and Shan Bao</p>
          <p><em>SAE International Journal of Transportation Safety</em>, 14(1), 653–679</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.4271/09-14-01-0033">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
          </div>
          <details><summary>Summary</summary><p>We used U.S. Crash Investigation Sampling System data from 2017 to 2022 to identify the striking and struck vehicles and select the event data recorder entries associated with each impact.</p></details>
        </div>
      </article>
      <article class="paper" data-topic="crash">
        <time>2026</time>
        <div>
          <h3><a href="https://doi.org/10.1016/j.ait.2026.100065">From narratives to probabilistic quantification: Predicting and interpreting drivers’ hazardous actions in crashes using large language model</a></h3>
          <p>Boyou Chen, <strong>Gerui Xu</strong>, Zifei Wang, Huizhong Guo, Ananna Ahmed, Zhaonan Sun, Zhen Hu, Kaihan Zhang, and Shan Bao</p>
          <p><em>Artificial Intelligence for Transportation</em>, 7, 100065</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1016/j.ait.2026.100065">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
          </div>
          <details><summary>Summary</summary><p>We used narratives from two-vehicle crashes in Michigan to study how a language model estimates hazardous driver actions and how those estimates change when the description of a driver changes.</p></details>
        </div>
      </article>
      <article class="paper" data-topic="ai">
        <time>2025</time>
        <div>
          <h3><a href="https://doi.org/10.3390/informatics12040135">Enhancing Intuitive Decision-Making and Reliance Through Human–AI Collaboration: A Review</a></h3>
          <p><strong>Gerui Xu</strong>, Shruthi Venkatesha Murthy, and Bochen Jia</p>
          <p><em>Informatics</em>, 12(4), 135</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.3390/informatics12040135">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
          </div>
          <details><summary>Summary</summary><p>We reviewed 84 studies to examine how decision support tools can help people use their own judgment and decide when to rely on AI recommendations.</p></details>
        </div>
      </article>
      <article class="paper" data-topic="mobility">
        <time>2025</time>
        <div>
          <h3><a href="https://doi.org/10.1177/10711813251357895">Evaluating Multimodal Interfaces for Visually Impaired Users in Autonomous Ridesharing: A Usability Study</a></h3>
          <p><strong>Gerui Xu</strong>, Mahwish Zaman, Cory Vogel, Yvonne Chen, Laura Weisz, and Shan Bao</p>
          <p><em>Proceedings of the Human Factors and Ergonomics Society Annual Meeting</em>, 69(1)</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1177/10711813251357895">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
          </div>
          <details><summary>Summary</summary><p>In a study with 24 participants, we evaluated six ridesharing tasks. Audio feedback helped riders with visual impairments identify their ride and follow the route.</p></details>
        </div>
      </article>
      <article class="paper" data-topic="mobility">
        <time>2023</time>
        <div>
          <h3><a href="https://doi.org/10.1016/j.aap.2023.107040">Constructing the behavioral sequence of the takeover process-TOR, behavior characteristics and phases division: A real vehicle experiment</a></h3>
          <p>Zhenhua Yu, <strong>Gerui Xu</strong>, Kang Jiang, Zhongxiang Feng, and Shan Xu</p>
          <p><em>Accident Analysis &amp; Prevention</em>, 186, 107040</p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1016/j.aap.2023.107040">DOI ↗</a>
            <button class="copy" hidden>Copy citation</button>
          </div>
          <details><summary>Summary</summary><p>Twenty professional drivers took control of an automated vehicle after hearing different prompts. We traced how attention, gaze, and vehicle control changed as drivers responded to hazards.</p></details>
        </div>
      </article>
    </div>
    <span id="status" role="status" class="sr"></span>
  </section>
  <section class="wrap section" id="background">
    <div class="section-head"><h2>Background</h2></div>
    <div class="education">
      <span>Current</span>
      <div>
        <h3>University of Michigan–Dearborn</h3>
        <p>PhD in Industrial and Systems Engineering, in progress</p>
        <a href="https://sites.google.com/umich.edu/heit-lab/people">HEIT Lab ↗</a>
      </div>
    </div>
    <div class="education">
      <span>2021–2024</span>
      <div>
        <h3>Hefei University of Technology</h3>
        <p>Graduate research in Fluid Machinery and Engineering with Dr. Zhenhua Yu</p>
        <a href="/awards/">Scholarships and awards →</a>
      </div>
    </div>
    <div class="education">
      <span>2017–2021</span>
      <div>
        <h3>Mechanical engineering</h3>
        <p>B.S. in Mechanical Engineering with a focus on mechanical design, manufacturing, and automation</p>
      </div>
    </div>
  </section>
</div>
