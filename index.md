---
layout: academic
profile: true
title: Gerui Xu | Large Language Models and Multi-Agent Systems
description: Gerui Xu is a PhD Candidate at the University of Michigan studying large language models, multi-agent systems, multimodal reasoning, and human–AI collaboration.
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
        <a href="/images/gerui1.jpg" aria-label="View full portrait of Gerui Xu">
          <img src="/images/gerui1.jpg" width="1706" height="1280" alt="Gerui Xu standing in a wooden pavilion at the Vehicle Testing Center" fetchpriority="high">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/></svg>
        </a>
        <figcaption hidden><strong>Gerui Xu</strong><span>Vehicle Testing Center · November 2023</span></figcaption>
      </figure>
      <div class="intro-name">
        <h1 id="name">Gerui Xu <span lang="zh-Hans">徐格瑞</span></h1>
        <p class="affiliation"><span>PhD Candidate</span><a href="https://umdearborn.edu/">University of Michigan</a></p>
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
      <button id="replay" type="button" class="round" aria-label="Show GX monogram" title="Show GX monogram">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1.5 7M4 4v6h6"/></svg>
      </button>
      <button id="motion" type="button" class="round" aria-label="Pause animation" title="Pause animation">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path class="pause" d="M8 5v14M16 5v14"/><path class="play" d="M6 4l13 8-13 8z"/></svg>
      </button>
    </div>
  </section>
  <section class="wrap section" id="research" aria-labelledby="research-title">
    <div class="section-heading">
      <h2 id="research-title" class="rule">Research</h2>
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
          <p>In our crash reconstruction study, several records could describe different moments in the same incident. We tested whether a second agent could use speed, braking, and timing to identify the relevant record.</p>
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
      <article class="paper" data-key="Xu2026Agents" data-topic="agents" data-authors="Gerui Xu, Boyou Chen, Huizhong Guo, Dave LeBlanc, Arpan Kusari, Efe Yarbasi, Ananna Ahmed, Zhaonan Sun, and Shan Bao" data-reference="14(1), 653–679">
        <a class="paper-art" href="https://doi.org/10.4271/09-14-01-0033" tabindex="-1" aria-hidden="true"><img src="/assets/academic/papers/records.svg" width="360" height="186" loading="lazy" alt=""></a>
        <div>
          <h3><a href="https://doi.org/10.4271/09-14-01-0033">Advanced Tool for Traffic Crash Analysis: An AI-Driven Multi-Agent Approach to Pre-Crash Reconstruction</a></h3>
          <p class="authors"><strong>Gerui Xu</strong>, Boyou Chen, et al.</p>
          <p class="venue"><em>SAE International Journal of Transportation Safety</em>, <time>2026</time></p>
          <div class="paper-actions">
            <a href="https://doi.org/10.4271/09-14-01-0033"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6m-6 4h6"/></svg>Paper</a>
            <a href="/multi-agent-systems/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5l5-5M8 8l-3 3a5 5 0 1 0 7 7l3-3m1-11a5 5 0 0 1 4 8l-3 3M9 9l4-4q1.5-1.5 3-1"/></svg>Project</a>
            <a href="https://arxiv.org/abs/2511.10853"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18h16v3H4zM12 3v12m-5-5 5 5 5-5"/></svg>arXiv</a>
            <button type="button" class="copy" title="Copy formatted citation" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 8h10v13H10zM6 16H4V3h10v2"/></svg><span>Cite</span></button>
            <button type="button" class="bib" title="Copy BibTeX" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg><span>BibTeX</span></button>
          </div>
        </div>
      </article>
      <article class="paper" data-key="Chen2026Narratives" data-topic="agents" data-authors="Boyou Chen, Gerui Xu, Zifei Wang, Huizhong Guo, Ananna Ahmed, Zhaonan Sun, Zhen Hu, Kaihan Zhang, and Shan Bao" data-reference="7, 100065">
        <a class="paper-art" href="https://doi.org/10.1016/j.ait.2026.100065" tabindex="-1" aria-hidden="true"><img src="/assets/academic/papers/narratives.svg" width="360" height="186" loading="lazy" alt=""></a>
        <div>
          <h3><a href="https://doi.org/10.1016/j.ait.2026.100065">From narratives to probabilistic quantification: Predicting and interpreting drivers’ hazardous actions in crashes using large language model</a></h3>
          <p class="authors">Boyou Chen, <strong>Gerui Xu</strong>, et al.</p>
          <p class="venue"><em>Artificial Intelligence for Transportation</em>, <time>2026</time></p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1016/j.ait.2026.100065"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6m-6 4h6"/></svg>Paper</a>
            <button type="button" class="copy" title="Copy formatted citation" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 8h10v13H10zM6 16H4V3h10v2"/></svg><span>Cite</span></button>
            <button type="button" class="bib" title="Copy BibTeX" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg><span>BibTeX</span></button>
          </div>
        </div>
      </article>
      <article class="paper" data-key="Xu2025Reliance" data-topic="ai" data-authors="Gerui Xu, Shruthi Venkatesha Murthy, and Bochen Jia" data-reference="12(4), 135">
        <a class="paper-art" href="https://doi.org/10.3390/informatics12040135" tabindex="-1" aria-hidden="true"><img src="/assets/academic/papers/reliance.svg" width="360" height="186" loading="lazy" alt=""></a>
        <div>
          <h3><a href="https://doi.org/10.3390/informatics12040135">Enhancing Intuitive Decision-Making and Reliance Through Human–AI Collaboration: A Review</a></h3>
          <p class="authors"><strong>Gerui Xu</strong>, Shruthi Venkatesha Murthy, and Bochen Jia</p>
          <p class="venue"><em>Informatics</em>, <time>2025</time></p>
          <div class="paper-actions">
            <a href="https://doi.org/10.3390/informatics12040135"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6m-6 4h6"/></svg>Paper</a>
            <button type="button" class="copy" title="Copy formatted citation" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 8h10v13H10zM6 16H4V3h10v2"/></svg><span>Cite</span></button>
            <button type="button" class="bib" title="Copy BibTeX" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg><span>BibTeX</span></button>
          </div>
        </div>
      </article>
      <article class="paper" data-key="Xu2025Interfaces" data-topic="mobility" data-authors="Gerui Xu, Mahwish Zaman, Cory Vogel, Yvonne Chen, Laura Weisz, and Shan Bao" data-reference="69(1), 994–1000">
        <a class="paper-art" href="https://doi.org/10.1177/10711813251357895" tabindex="-1" aria-hidden="true"><img src="/assets/academic/papers/interface.svg" width="360" height="186" loading="lazy" alt=""></a>
        <div>
          <h3><a href="https://doi.org/10.1177/10711813251357895">Evaluating Multimodal Interfaces for Visually Impaired Users in Autonomous Ridesharing: A Usability Study</a></h3>
          <p class="authors"><strong>Gerui Xu</strong>, Mahwish Zaman, et al.</p>
          <p class="venue"><em>Proceedings of the Human Factors and Ergonomics Society Annual Meeting</em>, <time>2025</time></p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1177/10711813251357895"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6m-6 4h6"/></svg>Paper</a>
            <button type="button" class="copy" title="Copy formatted citation" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 8h10v13H10zM6 16H4V3h10v2"/></svg><span>Cite</span></button>
            <button type="button" class="bib" title="Copy BibTeX" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg><span>BibTeX</span></button>
          </div>
        </div>
      </article>
      <article class="paper" data-key="Yu2023Takeover" data-topic="mobility" data-authors="Zhenhua Yu, Gerui Xu, Kang Jiang, Zhongxiang Feng, and Shan Xu" data-reference="186, 107040">
        <a class="paper-art" href="https://doi.org/10.1016/j.aap.2023.107040" tabindex="-1" aria-hidden="true"><img src="/assets/academic/papers/takeover.svg" width="360" height="186" loading="lazy" alt=""></a>
        <div>
          <h3><a href="https://doi.org/10.1016/j.aap.2023.107040">Constructing the behavioral sequence of the takeover process-TOR, behavior characteristics and phases division: A real vehicle experiment</a></h3>
          <p class="authors">Zhenhua Yu, <strong>Gerui Xu</strong>, et al.</p>
          <p class="venue"><em>Accident Analysis &amp; Prevention</em>, <time>2023</time></p>
          <div class="paper-actions">
            <a href="https://doi.org/10.1016/j.aap.2023.107040"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6m-6 4h6"/></svg>Paper</a>
            <a href="/Research/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5l5-5M8 8l-3 3a5 5 0 1 0 7 7l3-3m1-11a5 5 0 0 1 4 8l-3 3M9 9l4-4q1.5-1.5 3-1"/></svg>Project</a>
            <button type="button" class="copy" title="Copy formatted citation" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 8h10v13H10zM6 16H4V3h10v2"/></svg><span>Cite</span></button>
            <button type="button" class="bib" title="Copy BibTeX" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg><span>BibTeX</span></button>
          </div>
        </div>
      </article>
    </div>
    <span id="status" role="status" class="sr"></span>
  </section>
  <section class="wrap section news" id="news" aria-labelledby="news-title">
    <h2 id="news-title">News</h2>
    <ol>
      <li><time datetime="2026-12">Dec 2026</time><p>I completed my doctoral coursework in Industrial and Systems Engineering at the University of Michigan.</p></li>
      <li><time datetime="2026-07">Jul 2026</time><p>Our <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7051160">preprint on AI for road user behavior</a> reviews 140 studies, including 31 that use large language models.</p></li>
      <li><time datetime="2026-05">May 2026</time><p>The <em>SAE International Journal of Transportation Safety</em> published our <a href="https://doi.org/10.4271/09-14-01-0033">multi-agent reconstruction study</a>.</p></li>
      <li><time datetime="2026-01-14">Jan 2026</time><p>At the <a href="https://ccat.umtri.umich.edu/events/past/trb-2026/">TRB Annual Meeting</a> in Washington, DC, I presented a poster on how AI agents work together to reconstruct events before a crash. <a href="/Life%20trace/#trb-2026">Photos →</a></p></li>
      <li><time datetime="2025-12">Dec 2025</time><p>Our review of <a href="https://doi.org/10.3390/informatics12040135">intuition and reliance in human–AI collaboration</a> appeared in <em>Informatics</em>.</p></li>
      <li><time datetime="2025-10-15">Oct 2025</time><p>I gave a <a href="https://hfesam2025.conference-program.com/presentation/?id=LECT344&amp;sess=sess305">talk at HFES ASPIRE</a> in Chicago on how audio cues help riders with visual impairments identify their vehicle and follow a route.</p></li>
    </ol>
  </section>
  <section class="wrap section experience" id="background" aria-labelledby="background-title">
    <h2 id="background-title" class="rule">Experience</h2>
    <ol class="timeline">
      <li>
        <span class="period"><time datetime="2024-09">Sep 2024</time> – present</span>
        <div>
          <h3>University of Michigan</h3>
          <p class="position">PhD Candidate in Industrial and Systems Engineering · <a href="https://sites.google.com/umich.edu/heit-lab/people">HEIT Lab ↗</a></p>
          <p>I study how teams of AI agents interpret reports, images, and sensor data. I compare their conclusions with human judgments and test which pieces of evidence change their answers.</p>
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
      <a class="feature-link" href="/Life%20trace/">Photo timeline <span aria-hidden="true">→</span></a>
    </div>
    <div class="album-links">
      <a href="https://www.linkedin.com/posts/chengxin-zhang-35081269_umtri-trb-trb-activity-7418035773305798656-HTNY"><strong>TRB 2026</strong><span>Washington, DC · Group photos ↗</span></a>
      <a href="https://hfes.smugmug.com/ASPIRE2025"><strong>HFES 2025</strong><span>Chicago · Official album ↗</span></a>
      <a href="https://sites.google.com/umich.edu/heit-lab/news"><strong>HEIT Lab</strong><span>April 2025 · Lab photo ↗</span></a>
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
        <a href="/assets/academic/photos/ai-for-science.webp" class="snapshot"><img src="/assets/academic/photos/ai-for-science.webp" width="1280" height="960" loading="lazy" alt="The AI for Scientists stage at the Shanghai conference"></a>
        <figcaption><strong>AI for Scientists forum</strong><span>World Artificial Intelligence Conference · Shanghai, 2023</span></figcaption>
      </figure>
      <figure>
        <a href="/assets/academic/photos/roundtable.webp" class="snapshot"><img src="/assets/academic/photos/roundtable.webp" width="1280" height="960" loading="lazy" alt="Panelists discussing AI for science at the Shanghai conference"></a>
        <figcaption><strong>AI for science roundtable</strong><span>World Artificial Intelligence Conference · Shanghai, 2023</span></figcaption>
      </figure>
      <figure>
        <a href="/assets/academic/photos/robot.webp" class="snapshot"><img src="/assets/academic/photos/robot.webp" width="1152" height="864" loading="lazy" alt="A close look at the wiring and drivetrain of our team's robot"></a>
        <figcaption><strong>Our competition robot</strong><span>China College Robotics Creativity Competition · 2019</span></figcaption>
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
