---
permalink: /
title: ""
excerpt: "Tianming (Tommy) Sha studies LLM post-training and agentic reinforcement learning at Stony Brook University. He leads Octopus and Tree Language Models and works on agent training and evaluation with Nacra and Zevo."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

# <span class="section-icon"><i class="fas fa-user"></i></span> About Me

<div class="job-callout">
  <span class="job-highlight">I'm looking for full-time Research Scientist or Research Engineer roles</span> in LLM post-training, agentic reinforcement learning, and inference systems.
  <div class="job-links">
    <a href="mailto:{{ site.author.email }}">Email me</a>
    {% for resume in site.data.resumes %}
      <a href="{{ resume.url }}" lang="{{ resume.lang }}" hreflang="{{ resume.lang }}">{{ resume.title }}</a>
    {% endfor %}
  </div>
</div>

<p class="about-text">
I'm an undergraduate in Applied Mathematics &amp; Statistics at <strong>Stony Brook University</strong> and expect to graduate in May 2027. I study how language models decide when to explore several approaches, share evidence, or backtrack. I lead <a href="/octopus/"><strong>Octopus</strong></a> (<a href="/octopus/assets/Octopus.pdf">report</a> · <a href="https://github.com/shatianming5/octopus">code</a>) and a follow-up project, <strong>Tree Language Models (TLM)</strong>.
</p>

<p class="about-text">
At Stony Brook's Zesearch NLP Lab, I work with Jiawei Zhou on <a href="https://zevoai.dev">Zevo</a>, where I designed the coding evaluation for agents that improve models autonomously. I also build reproducible coding tasks and check the reliability of automated graders for <a href="https://github.com/mendotaAI/nacra">Nacra</a>.
</p>

<p class="about-text">
I previously interned at <a href="https://xyz-lab.ai/">XYZ AI Lab</a>, working on <a href="https://xyz-lab.ai/blogs/ai4ai-at-scale/">XYZ-Aquila</a> and AxisAgentic, and at <strong>Microsoft Research Asia</strong>, where I built evaluation infrastructure for <a href="https://arxiv.org/abs/2604.10547">Agent² RL-Bench</a> (NeurIPS 2026) and studied benchmark redundancy in <a href="/benchscope/">BenchScope</a>. My earlier research took me from HCP Lab at <strong>Sun Yat-sen University</strong> to a remote collaboration with Florida State University’s RAI Lab.
</p>

<span class='anchor' id='education'></span>

# <span class="section-icon"><i class="fas fa-graduation-cap"></i></span> Education

<div class="edu-item">
  <div class="edu-main">
    <span class="edu-icon"><i class="fas fa-university"></i></span>
    <span><strong>Stony Brook University</strong>, Stony Brook, NY — <em>B.S., Applied Mathematics &amp; Statistics</em></span>
  </div>
  <span class="edu-date">Aug 2025 – May 2027 (expected)</span>
</div>

<div class="edu-item">
  <div class="edu-main">
    <span class="edu-icon"><i class="fas fa-university"></i></span>
    <span><strong>Sun Yat-sen University</strong>, Guangzhou, China — <em>Computer Science &amp; Management (transferred)</em></span>
  </div>
  <span class="edu-date">Sep 2023 – Aug 2025</span>
</div>

<span class='anchor' id='experience'></span>

# <span class="section-icon"><i class="fas fa-briefcase"></i></span> Experience

<div class="card">
  <div class="card-header">
    <div class="card-title"><a href="/octopus/">Octopus</a> &amp; Tree Language Models (TLM)</div>
    <div class="card-date">Stony Brook, NY &nbsp;·&nbsp; Sep 2026 – Present</div>
  </div>
  <div class="card-subtitle"><i class="fas fa-user-tie"></i> Project Lead &nbsp;·&nbsp; Octopus collaborators at UW–Madison and the University of Minnesota</div>
  <ul class="card-bullets">
    <li>I designed <code>DAG-GRPO</code> so even steps discarded during backtracking receive credit based on the final answer alone. With the same tools, training raised Qwen3.5-4B accuracy on BrowseComp-Plus from <strong>26.3% to 48.3%</strong>.</li>
    <li>I implemented zero-copy KV sharing in SGLang so branches can consult each other's evidence. With Octopus and no extra training, Qwen3.6-27B scored <strong>64.9%</strong> on BrowseComp-Plus, <strong>12.3 percentage points</strong> above model-based selection over seven independent 32K-token runs at comparable compute.</li>
    <li>In <strong>TLM</strong>, I study how a model allocates a fixed token budget across branches. When a branch backtracks, it restores the model's context and workspace to the same point.</li>
  </ul>
  <div class="card-tags">
    <a class="venue oral" href="https://shatianming5.github.io/octopus/">Project Page</a>
    <a class="venue preprint" href="octopus/assets/Octopus.pdf">Tech Report (PDF)</a>
    <a class="venue" href="https://github.com/shatianming5/octopus"><i class="fab fa-github"></i>Code &amp; Runtime</a>
    <a class="venue" href="https://huggingface.co/datasets/Tommysha/octopus-train">&#129303; Env &amp; BM25 Corpus</a>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title"><a href="https://github.com/mendotaAI/nacra">Nacra</a> <span class="venue">RL Environments · Agent Evaluation</span></div>
    <div class="card-date">Sep 2026 – Present</div>
  </div>
  <ul class="card-bullets">
    <li>I helped build <strong>500+ Docker environments</strong> for training and evaluating coding agents, turning real software failures into reproducible debugging tasks.</li>
    <li>A rejected patch can expose a flaw in the grader. I tested reference and partial fixes, then edited failed submissions to identify grading errors and ambiguous requirements. I estimated task difficulty from repeated trials on fixed task versions, excluding setup failures.</li>
  </ul>
  <div class="card-tags">
    <a class="venue preprint" href="https://arxiv.org/abs/2612.06559">Paper</a>
    <a class="venue" href="https://github.com/mendotaAI/nacra">Code</a>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">Stony Brook University (Zesearch NLP Lab)</div>
    <div class="card-date">Stony Brook, NY &nbsp;·&nbsp; Sep 2026 – Present</div>
  </div>
  <div class="card-subtitle"><i class="fas fa-user-tie"></i> Research Assistant &nbsp;·&nbsp; Advisor: Jiawei Zhou</div>
  <ul class="card-bullets">
    <li>I designed the coding evaluation for <a href="https://zevoai.dev"><strong>Zevo</strong></a>. Only validation scores guide checkpoint selection. For the final evaluation, Zevo runs the selected model's Python solutions on LiveCodeBench v5, HumanEval+, and MBPP+ to measure pass@1.</li>
    <li>I found 118 LeetCode problems that overlapped with the test set. After removing them, I added new LiveCodeBench v6 problems to reach <strong>228 validation cases</strong> and checked the grader against reference solutions.</li>
  </ul>
  <div class="card-tags">
    <a class="venue oral" href="https://zevoai.dev">Project Page</a>
    <a class="venue preprint" href="https://arxiv.org/abs/2612.22933">Paper</a>
    <a class="venue" href="https://github.com/Zesearch/Zevo">Code</a>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title"><a href="https://xyz-lab.ai/">XYZ AI Lab</a> <span class="venue">Agentic Post-Training · Data Synthesis · Agent Runtime</span></div>
    <div class="card-date">Shanghai, China &nbsp;·&nbsp; Apr 2026 – Aug 2026</div>
  </div>
  <div class="card-subtitle"><i class="fas fa-user-tie"></i> Research Intern &nbsp;·&nbsp; Mentors: Xiao Yang, Jiang Bian, Lei Song</div>
  <ul class="card-bullets">
    <li>I built a pipeline that screened 100K GitHub repositories and produced <strong>2,000+ rootless udocker environments</strong> and <strong>50K+ coding and tool-use tasks</strong> verified by unit tests.</li>
    <li>Our search task generator traces paths through an evidence graph to turn clues across web pages into multi-hop questions. We released <strong>7,000 verified bilingual trajectories</strong> for supervised fine-tuning.</li>
    <li>I co-developed <strong>AxisAgentic</strong> to reconstruct the exact input an agent saw at each turn, even after memory compaction or rollback. I supplied tool-use trajectories of up to 256K tokens for the team's <a href="https://xyz-lab.ai/blogs/ai4ai-at-scale/">XYZ-Aquila</a> models. On BrowseComp, mini scored 78.8 and pro scored 84.8.</li>
  </ul>
  <div class="card-tags">
    <a class="venue oral" href="https://xyz-lab.ai/blogs/ai4ai-at-scale/assets/bounded-exploration-ai4ai-system-optimization.pdf">Tech Report (PDF)</a>
    <a class="venue" href="https://huggingface.co/XYZAILab">&#129303; Weights &amp; 7K Trajectories</a>
    <a class="venue" href="https://www.linkedin.com/company/xyz-ai-lab/"><i class="fab fa-linkedin"></i>LinkedIn</a>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">Microsoft Research Asia (MSRA) <span class="venue">Agent RL · Evaluation Infrastructure</span></div>
    <div class="card-date">Beijing, China &nbsp;·&nbsp; Jan 2026 – Apr 2026</div>
  </div>
  <div class="card-subtitle"><i class="fas fa-user-tie"></i> Research Intern, DKI Group &nbsp;·&nbsp; Mentors: Xiao Yang, Weiqing Liu, Jiang Bian</div>
  <ul class="card-bullets">
    <li>For <a href="https://arxiv.org/abs/2604.10547"><strong>Agent² RL-Bench</strong></a> (NeurIPS 2026), I built Docker sandboxes and grading APIs in Microsoft's <a href="https://github.com/microsoft/RD-Agent">RD-Agent</a>. In a single 12-hour run, an agent raised the model's ALFWorld success rate from <strong>4.85% to 93.28%</strong> by switching from supervised fine-tuning to online GRPO.</li>
    <li>For <a href="/benchscope/"><strong>BenchScope</strong></a>, I analyzed <strong>8,400+ runs across 22 benchmarks</strong>. Scores on six Open LLM Leaderboard tasks spanned just 1.7 effective dimensions. BBH and MMLU-Pro scores correlated at 0.96.</li>
  </ul>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">Florida State University (RAI Lab) <span class="venue">Agent Skills · Research Agents</span></div>
    <div class="card-date">Tallahassee, FL (Remote) &nbsp;·&nbsp; Aug 2025 – Aug 2026</div>
  </div>
  <div class="card-subtitle"><i class="fas fa-user-tie"></i> Research Assistant &nbsp;·&nbsp; Advisor: <a href="https://yushundong.github.io/">Dr. Yushun Dong</a></div>
  <ul class="card-bullets">
    <li><strong>Retrieval-augmented agent skills (SkillCenter):</strong> Built <a href="https://github.com/LabRAI/SkillCenter">SkillCenter</a> (<strong>100+ stars</strong>), a library of <strong>216,938</strong> structured skills across <strong>24 domain bundles</strong> (<strong>114,565</strong> of them source-grounded) shipped as offline SQLite bundles so tool-using agents can look up documented workflows offline instead of hallucinating steps.</li>
    <li><strong>Autonomous ML experimentation (PaperFarm):</strong> Created <a href="https://github.com/shatianming5/PaperFarm">PaperFarm</a> (<strong>350+ stars</strong>, PyPI), an unattended multi-agent research engine orchestrating literature discovery, hypothesis planning, critique, and parallel multi-GPU execution across isolated Git worktrees with auto-rollback.</li>
  </ul>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">Sun Yat-sen University (HCP Lab) <span class="venue">RLVR · Applied ML</span></div>
    <div class="card-date">Guangzhou, China &nbsp;·&nbsp; Sep 2023 – Jul 2025</div>
  </div>
  <div class="card-subtitle"><i class="fas fa-user-tie"></i> Research Assistant &nbsp;·&nbsp; Advisors: <a href="https://kezewang.com/">Dr. Keze Wang</a> and <a href="http://www.linliang.net/">Dr. Liang Lin</a></div>
  <ul class="card-bullets">
    <li><strong>Difficulty-aware RLVR sampling (ThinkPrior):</strong> Designed zero-rollout difficulty priors for cold-start prompt selection in GRPO/RLVR, reducing uninformative rollout groups by <strong>55%</strong> (10.6% vs. 23.8%) and cutting generated rollouts by <strong>10.6%</strong> with DAPO on Qwen2.5-Math-7B.</li>
    <li><strong>Fairness-aware clinical AI (FAST-CAD):</strong> Led a self-supervised stroke diagnosis framework across 2,430 simulated subjects (<strong>92.5% AUC</strong>, <strong>&minus;63%</strong> demographic fairness gap; <em>AAAI 2026 Oral</em>), featured by <a href="https://www.mittrchina.com/news/detail/15485">MIT Technology Review China</a>.</li>
  </ul>
</div>

<span class='anchor' id='projects'></span>

# <span class="section-icon"><i class="fas fa-code-branch"></i></span> Open-Source Systems &amp; Artifacts

<div class="projects-grid">
  <div class="card">
    <div>
      <div class="card-title"><a href="https://github.com/shatianming5/octopus">Octopus Runtime &amp; Corpus</a></div>
      <p class="card-desc">
        SGLang + AReaL overlays for GPU-resident radix cursors, attention-only KV mounting, and prefix-tree packed <code>DAG-GRPO</code>, released with pre-built BM25 indices and Harbor container bundles.
      </p>
    </div>
    <div class="card-tags">
      <a class="venue" href="https://github.com/shatianming5/octopus">GitHub</a>
      <a class="venue" href="https://huggingface.co/datasets/Tommysha/octopus-train">&#129303; Dataset &amp; Corpus</a>
    </div>
  </div>

  <div class="card">
    <div>
      <div class="card-title"><a href="https://github.com/shatianming5/PaperFarm">PaperFarm</a> <img src="https://img.shields.io/github/stars/shatianming5/PaperFarm?style=social" alt="GitHub stars" class="stars-badge"/></div>
      <p class="card-desc">
        PyPI package for unattended multi-agent ML experimentation across isolated Git worktrees and multi-GPU workers, supporting Claude Code, Codex CLI, Aider, OpenCode, and Gemini CLI.
      </p>
    </div>
    <div class="card-tags">
      <a class="venue" href="https://github.com/shatianming5/PaperFarm">GitHub</a>
      <a class="venue oral" href="https://pypi.org/project/PaperFarm/">PyPI</a>
    </div>
  </div>

  <div class="card">
    <div>
      <div class="card-title"><a href="https://github.com/LabRAI/SkillCenter">SkillCenter</a> <img src="https://img.shields.io/github/stars/LabRAI/SkillCenter?style=social" alt="GitHub stars" class="stars-badge"/></div>
      <p class="card-desc">
        <strong>216,938</strong> structured skills across 24 domain bundles, 114,565 of them source-grounded, packaged as offline FTS5 SQLite bundles for tool-using agents.
      </p>
    </div>
    <div class="card-tags">
      <a class="venue" href="https://github.com/LabRAI/SkillCenter">GitHub</a>
      <a class="venue preprint" href="https://arxiv.org/abs/2607.07676">arXiv:2607.07676</a>
    </div>
  </div>

  <div class="card">
    <div>
      <div class="card-title"><a href="https://github.com/microsoft/RD-Agent">RD-Agent Evaluation Suite</a> <img src="https://img.shields.io/github/stars/microsoft/RD-Agent?style=social" alt="GitHub stars" class="stars-badge"/></div>
      <p class="card-desc">
        Isolated Docker evaluation workspaces, automated grading API, and post-training benchmark tasks integrated into Microsoft's RD-Agent framework.
      </p>
    </div>
    <div class="card-tags">
      <a class="venue" href="https://github.com/microsoft/RD-Agent">GitHub (15K+ ★)</a>
      <span class="venue neurips">NeurIPS 2026</span>
    </div>
  </div>
</div>

<span class='anchor' id='publications'></span>

# <span class="section-icon"><i class="fas fa-file-alt"></i></span> Publications

<div class="pub-filter-bar">
  <div class="pub-filter-group" role="tablist" aria-label="Filter publications">
    <button type="button" id="pubBtnSel" class="pub-filter-btn is-active" onclick="setPubFilter('selected')">Selected (8)</button>
    <button type="button" id="pubBtnAll" class="pub-filter-btn" onclick="setPubFilter('all')">Full List (17)</button>
  </div>
</div>

<ul class="pub-list" id="pubList">
  <li>
    <div class="pub-title">Octopus: One Brain, Many Branches—Learning Multi-Agent Collaboration through Shared KV Memory</div>
    <div class="pub-authors"><strong>Sha, T.</strong>, Li, J., Zhao, S.</div>
    <div class="pub-tags"><span class="venue preprint">Tech Report 2026</span> <a class="venue preprint" href="https://arxiv.org/abs/2611.06956">arXiv:2611.06956</a> <a class="venue oral" href="https://shatianming5.github.io/octopus/">Project Page</a> <a class="venue" href="octopus/assets/Octopus.pdf">PDF</a> <a class="venue" href="https://github.com/shatianming5/octopus">Code</a> <a class="venue" href="https://huggingface.co/datasets/Tommysha/octopus-train">&#129303; Data</a></div>
  </li>
  <li>
    <div class="pub-title">AI4AI at Scale: A Full-Pipeline System for Enhancing LLM Agentic Capabilities</div>
    <div class="pub-authors">XYZ Agentic Team</div>
    <div class="pub-tags"><a class="venue preprint" href="https://xyz-lab.ai/blogs/ai4ai-at-scale/assets/bounded-exploration-ai4ai-system-optimization.pdf">Tech Report 2026</a> <a class="venue" href="https://huggingface.co/XYZAILab">&#129303; Weights &amp; 7K SFT</a></div>
  </li>
  <li>
    <div class="pub-title">ThinkPrior: Zero-Rollout Difficulty Priors for Cold-Start Prompt Selection in RLVR</div>
    <div class="pub-authors"><strong>Sha, T.</strong>, Zhai, S., Zhao, S.</div>
    <div class="pub-tags"><a class="venue preprint" href="https://arxiv.org/abs/2609.09075">arXiv:2609.09075</a> <a class="venue oral" href="https://shatianming5.github.io/thinkprior/">Project Page</a> <a class="venue" href="https://shatianming5.github.io/thinkprior/assets/thinkprior.pdf">PDF</a></div>
  </li>
  <li>
    <div class="pub-title">Agent² RL-Bench: Can LLM Agents Engineer Agentic RL Post-Training?</div>
    <div class="pub-authors">Chen, W.<sup>*</sup>, Yang, X.<sup>*</sup>, Yang, X.<sup>*</sup>, <strong>Sha, T.</strong><sup>*</sup>, Li, Q., Wang, Z., Xian, B., Kong, F., Liu, W., et al.</div>
    <div class="pub-tags"><span class="venue neurips">NeurIPS 2026 Evaluations</span> <a class="venue preprint" href="https://arxiv.org/abs/2604.10547">arXiv:2604.10547</a> <a class="venue oral" href="https://wanyichen06.github.io/agent2-rlbench/">Project Page</a></div>
  </li>
  <li>
    <div class="pub-title">BenchScope: How Many Independent Signals Does Your Benchmark Provide?</div>
    <div class="pub-authors"><strong>Sha, T.</strong><sup>*</sup>, Zhao, S.<sup>*</sup></div>
    <div class="pub-tags"><a class="venue preprint" href="https://arxiv.org/abs/2603.29357">arXiv:2603.29357</a> <a class="venue oral" href="https://shatianming5.github.io/benchscope/">Project Page</a></div>
  </li>
  <li>
    <div class="pub-title">SkillCenter: A Large-Scale Source-Grounded Skill Library for Autonomous AI Agents</div>
    <div class="pub-authors"><strong>Sha, T.</strong>, Zhao, Y., Sun, L., Dong, Y.</div>
    <div class="pub-tags"><a class="venue preprint" href="https://arxiv.org/abs/2607.07676">arXiv:2607.07676</a> <a class="venue" href="https://github.com/LabRAI/SkillCenter">Code</a></div>
  </li>
  <li>
    <div class="pub-title">FAST-CAD: A Fairness-Aware Framework for Non-Contact Stroke Diagnosis</div>
    <div class="pub-authors"><strong>Sha, T.</strong>, Cheng, Z., Zhai, H., Ding, X., Li, J., Tang, H., Sun, Z., Tang, Y., Yi, Y., Gao, Y., Li, A.</div>
    <div class="pub-tags"><span class="venue oral">AAAI 2026 Oral</span> <a class="venue preprint" href="https://arxiv.org/abs/2511.08887">arXiv:2511.08887</a> <a class="venue oral" href="https://shatianming5.github.io/Fast-CAD/">Project Page</a></div>
  </li>
  <li>
    <div class="pub-title">ATOM: A Framework of Detecting Query-Based Model Extraction Attacks for Graph Neural Networks</div>
    <div class="pub-authors">Cheng, Z.<sup>*</sup>, Shen, B.<sup>*</sup>, <strong>Sha, T.</strong><sup>*</sup>, Gao, Y., Li, S., Dong, Y.</div>
    <div class="pub-tags"><span class="venue">KDD 2025</span> <a class="venue preprint" href="https://arxiv.org/abs/2503.16693">arXiv:2503.16693</a> <a class="venue" href="https://doi.org/10.1145/3711896.3736848">DOI</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">From Zero to Evolved: Autonomous Model Development for Self-Improvement with Zevo</div>
    <div class="pub-authors">Yang, H., Kogilathota, S. A., Li, X., Park, S., <strong>Sha, T.</strong>, Zhou, J.</div>
    <div class="pub-tags"><a class="venue preprint" href="https://arxiv.org/abs/2612.22933">arXiv:2612.22933</a> <a class="venue oral" href="https://zevoai.dev">Project Page</a> <a class="venue" href="https://github.com/Zesearch/Zevo">Code</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">Nacra: Toward Large-Scale, Open-Source Infrastructure for Agent Evaluation and RL Environments</div>
    <div class="pub-authors">Gao, Y., Li, J., Yi, Y. K., <strong>Sha, T.</strong>, Tang, Y., Li, A., Liu, Z., Sun, Z., Yang, Z., Cheng, Z.</div>
    <div class="pub-tags"><a class="venue preprint" href="https://arxiv.org/abs/2612.06559">arXiv:2612.06559</a> <a class="venue" href="https://github.com/mendotaAI/nacra">Code</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">AtomTree: A Hierarchical Framework for State-Aware Embodied Instruction Following with LLMs</div>
    <div class="pub-authors">Zhai, H., <strong>Sha, T.</strong>, Li, J.</div>
    <div class="pub-tags"><span class="venue">IROS 2026</span> <a class="venue preprint" href="https://arxiv.org/abs/2610.38744">arXiv:2610.38744</a> <a class="venue oral" href="https://zhaihaotian.github.io/atomtree-website/">Project Page</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">Make Sparse Rewards Count: Density-Aware Reward Aggregation for Multi-Reward RL</div>
    <div class="pub-authors">Zheng, T.<sup>*</sup>, Zhai, S.<sup>*</sup>, Cheng, Z.<sup>*</sup>, <strong>Sha, T.</strong>, Huang, Y., Zhou, S., Qi, S., Liang, J., Ding, X., Xu, P.</div>
    <div class="pub-tags"><a class="venue preprint" href="https://arxiv.org/abs/2610.00574">arXiv:2610.00574</a> <a class="venue oral" href="https://zhaihaotian.github.io/DARA/">Project Page</a> <a class="venue" href="https://github.com/zhaihaotian/DARA">Code</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">GoAnt: Quality-Diversity Multi-Agent Search for Alpha Factor Discovery in Market Microstructure Data</div>
    <div class="pub-authors">Zhao, S., <strong>Sha, T.</strong></div>
    <div class="pub-tags"><a class="venue preprint" href="https://arxiv.org/abs/2609.08719">arXiv:2609.08719</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">Parameter-Efficient Fine-Tuning for SAR Object Detection with DINOv3</div>
    <div class="pub-authors">Liao, J., <strong>Sha, T.</strong>, Xie, Y., Su, T., Pan, J., Wang, Q.</div>
    <div class="pub-tags"><span class="venue workshop">IGARSS 2026</span> <a class="venue" href="https://doi.org/10.1109/igarss60577.2026.11730882">IEEE Xplore</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">Mitigating Cache Noise in Test-Time Adaptation for Large Vision-Language Models</div>
    <div class="pub-authors">Zhai, H., Chen, X., Zhang, C., <strong>Sha, T.</strong>, Li, R.</div>
    <div class="pub-tags"><span class="venue oral">ICME 2025 Oral</span> <span class="venue workshop">ICLR 2025 Workshop</span> <a class="venue preprint" href="https://arxiv.org/abs/2503.18334">arXiv:2503.18334</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">TsKAN: A Transparent Architecture for Improving the Interpretability of Multivariate Time Series Forecasting</div>
    <div class="pub-authors">Chen, Z.<sup>*</sup>, <strong>Sha, T.</strong><sup>*</sup>, Tang, Z., Wang, K.</div>
    <div class="pub-tags"><span class="venue workshop">ICLR 2025 Workshop</span> <a class="venue" href="https://openreview.net/forum?id=jzeAeh77yR">OpenReview</a></div>
  </li>
  <li class="pub-extra is-hidden">
    <div class="pub-title">Orthogonal Filtering Alignment Network for Ship Detection in SAR Images Under Frequency Shift Interference</div>
    <div class="pub-authors">Liao, J.<sup>*</sup>, <strong>Sha, T.</strong><sup>*</sup>, Wang, Q., Zhong, Z., Lin, H.</div>
    <div class="pub-tags"><span class="venue workshop">IGARSS 2025</span> <a class="venue" href="https://doi.org/10.1109/igarss55030.2025.11243162">IEEE Xplore</a></div>
  </li>
</ul>

<p class="pub-note"><sup>*</sup> Equal contribution.</p>

<script>
function setPubFilter(mode) {
  var extras = document.querySelectorAll('#pubList .pub-extra');
  for (var i = 0; i < extras.length; i++) {
    if (mode === 'all') {
      extras[i].classList.remove('is-hidden');
    } else {
      extras[i].classList.add('is-hidden');
    }
  }
  var selBtn = document.getElementById('pubBtnSel');
  var allBtn = document.getElementById('pubBtnAll');
  if (selBtn && allBtn) {
    if (mode === 'all') {
      allBtn.classList.add('is-active');
      selBtn.classList.remove('is-active');
    } else {
      selBtn.classList.add('is-active');
      allBtn.classList.remove('is-active');
    }
  }
}
</script>

<span class='anchor' id='awards'></span>

# <span class="section-icon"><i class="fas fa-trophy"></i></span> Awards and Honors

<ul class="award-list">
  <li><strong>URECA Research Award (2026)</strong> — Stony Brook University Undergraduate Research &amp; Creative Activities Award.</li>
  <li><strong>AAAI-26 Student Scholarship &amp; Volunteer Program (2026)</strong> — Travel scholarship and selected student volunteer.</li>
  <li><strong>Dean's List (2025)</strong> — Stony Brook University.</li>
  <li><strong>National College Mathematical Modeling Competition (2024)</strong> — Provincial First Prize.</li>
</ul>

<span class='anchor' id='interview'></span>

# <span class="section-icon"><i class="fas fa-newspaper"></i></span> Media &amp; Interview

<div class="interview-card">
  <span class="interview-icon"><i class="fas fa-microphone-alt"></i></span>
  <div class="interview-text">
    <strong>MIT Technology Review China</strong> — <em>Developing a non-contact AI tool to predict stroke with &gt;91% accuracy</em> — <a href="https://www.mittrchina.com/news/detail/15485">Read feature</a> (Nov 15, 2025)
  </div>
</div>

<span class='anchor' id='service'></span>

# <span class="section-icon"><i class="fas fa-hands-helping"></i></span> Academic Service

**Conference Reviewer**
<div class="service-tags">
  <span class="service-tag">ICLR</span>
  <span class="service-tag">ICML</span>
  <span class="service-tag">AAAI</span>
  <span class="service-tag">KDD</span>
  <span class="service-tag">CVPR</span>
  <span class="service-tag">ICME</span>
</div>

**Journal Reviewer**
<div class="service-tags" style="margin-top: 0.4em;">
  <span class="service-tag journal">IEEE TNNLS</span>
  <span class="service-tag journal">Neural Networks</span>
</div>
