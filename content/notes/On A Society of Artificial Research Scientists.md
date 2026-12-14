---
modified: 2026-12-08
permalink: notes/on-a-society-of-artificial-research-scientists
created: 2026-10-22T10:19
updated: 2026-11-15T15:26
tags:
  - ideas
  - incentive
  - resource-allocation
  - cooperative
  - autonomous-research
  - philosophy-of-science
publish: "true"
highlight: "true"
---
## From the society of human research scientists...

Philip Kitcher [<a class="citation" href="#ref-1">1</a>] examines how scientific communities allocate their members across competing research methods and directions to maximize collective discovery. The study shows that researchers with individual rationality mostly choose to stick with methods or directions which are uniformly approved by the community, leaving other approaches under-discovered which might turn out to be better [9, pp. 3-7]<span class="sidenote">You can read about the brave story of Barry Marshall [here](https://laskerfoundation.org/gut-feeling/) ![[Pasted image 20261203111101.png]] > image taken from the same article</span>. If that is the case, it is obviously not good for the community in the sense of knowledge gain. Therefore, it is essential for scientists to diverse their directions for expanding the epistemic landscape.  

Now, let's say we have scientists each working on single field or single direction. Although it is good for collective discovery, unfortunately, it is not enough. A person may not contribute enough effort to reach the "critical mass" needed for success [<a class="citation" href="#ref-1">1</a>]. Thus, we need scientists to form coalition of same interest. However, there are a lot of problems when people work together.

1. **Strategic communication with private payoff**
Assume 2 researchers are working on the same methods. Each one's findings are evidence for the other. When researcher B can see researcher A's experiments succeed or fail, he tends to quit early to prevent wasting time or taking disadvantages, the free-rider problem [<a class="citation" href="#ref-2">2</a>]. If they both keep their results private, the other may suspect the experiments were successful and therefore spend time on them.
 ^99a494
2. **Individual rationality vs. Social Welfare** 
A rational scientist who only looks at the success rate of a method would choose to follow the stronger method regardless of how many colleagues are actively working on it. Putting 100 scientists into a method doesn't improve the probability of solving the problem [<a class="citation" href="#ref-13">13</a>]. If the method turns out to be a dead-end, they all have been wasting time. If putting a scientist to work on another approach, it would increase the chance of solving the problem. However, that scientist doesn't have any incentive to do that as it is, obviously, likely to be a dead-end. Who would ruin his career for a nonsense thing anyway? 

3. **Reporting bias**
In a review of records of the U.S. Food and Drug Administration (FDA) for twelve antidepressants, 94% of the trials in the published literature were positive, against 51% in the FDA's own analysis, and the published effect sizes were 32% larger overall [<a class="citation" href="#ref-3">3</a>]. In a set of peer-reviewed social-science experiments, strong results were 60 percentage points more likely to be written up than null results [<a class="citation" href="#ref-4">4</a>]. Selection also acts inside a study. Comparing trial protocols with their publications, 40–62% of trials had at least one primary outcome changed, introduced or omitted, and statistically significant outcomes were more likely to be fully reported [<a class="citation" href="#ref-5">5</a>]. This is publication bias and reporting bias<span class="sidenote">![[Pasted image 20261203011439.png]] [Survivorship bias](https://en.wikipedia.org/wiki/Survivorship_bias)</span>, the file drawer problem of Rosenthal [<a class="citation" href="#ref-6">6</a>]. Small studies, flexible analyses and competing interests already make many published findings likely to be false [<a class="citation" href="#ref-7">7</a>], and incentives that reward publication can select for weak methods without anyone cheating deliberately [<a class="citation" href="#ref-8">8</a>]. Authors respond to the credit they receive, and a literature that credits positive, attention-getting results teaches them to report only those. ^a00cf8

## ...To the society of artificial research scientists<span class="sidenote">I define an artificial research scientist as an AI agent who has capabilities to conduct open-ended scientific research. One example is [<a class="citation" href="#ref-10">10</a>].</span>

Would above problems likely to happen with artificial research scientists? I think so. The AI agents have been designed to be self-interested or act selfishly [<a class="citation" href="#ref-11">11</a>, <a class="citation" href="#ref-12">12</a>]. Therefore, self-interested artificial agents would do the same if they don't have enough motivations to do differently.

To build such a system of multiple agents for scientific discovery that harmonizes the workforce between continuing to work on the most promising approaches and discovering others to maximize social welfare in the fashion of scientific knowledge, we need to deal with above problems. 

The ultimate goal is to maximize the knowledge gathered for the community. To do that, the mechanism should encourage agents to discover new scientific knowledge without abandoning existing one. The agents should truthfully report findings, whatever the results are, to the whole community. The mechanism should allocate sufficient agents to continue existing work while incentivizing others to explore. If we manage to create such frameworks to achieve our goal, it is not only applied to artificial scientists but also human ones.

## Some related research questions

1. If 4 agents have 4 ideas, how we pick 1 or how we allocate resources to try all?
2. How to incentivize agents to switch directions as they don't have motivations as human e.g., fame, money, food?
3. If an agent think that the probability of success of a method is low, would it try to fake-report it (e.g., make true negative reports, do experiments wrongly on purpose,...) to quickly switch to more promising methods?
4. Revisiting old approaches.
5. long-term projects vs. short-term projects valuation.

(To be continued)
## References

<span id="ref-1" class="ref-anchor"></span>[1] P. Kitcher, “The Division of Cognitive Labor,” _The Journal of Philosophy_, vol. 87, no. 1, p. 5, Jan. 1990, doi: [10.2307/2026796](https://doi.org/10.2307/2026796).

<span id="ref-2" class="ref-anchor"></span>[2] P. Heidhues, S. Rady, and P. Strack, “Strategic Experimentation with Private Payoﬀs”.

<span id="ref-3" class="ref-anchor"></span>[3] E. H. Turner, A. M. Matthews, E. Linardatos, R. A. Tell, and R. Rosenthal, "Selective publication of antidepressant trials and its influence on apparent efficacy," _N. Engl. J. Med._, vol. 358, no. 3, pp. 252–260, 2008.

<span id="ref-4" class="ref-anchor"></span>[4] A. Franco, N. Malhotra, and G. Simonovits, "Publication bias in the social sciences: Unlocking the file drawer," _Science_, vol. 345, no. 6203, pp. 1502–1505, 2014.

<span id="ref-5" class="ref-anchor"></span>[5] K. Dwan _et al._, "Systematic review of the empirical evidence of study publication bias and outcome reporting bias," _PLoS ONE_, vol. 3, no. 8, Art. no. e3081, 2008, doi: 10.1371/journal.pone.0003081.

<span id="ref-6" class="ref-anchor"></span>[6] R. Rosenthal, "The file drawer problem and tolerance for null results," _Psychol. Bull._, vol. 86, no. 3, pp. 638–641, 1979.

<span id="ref-7" class="ref-anchor"></span>[7] J. P. A. Ioannidis, "Why most published research findings are false," _PLoS Med._, vol. 2, no. 8, Art. no. e124, 2005.

<span id="ref-8" class="ref-anchor"></span>[8] P. E. Smaldino and R. McElreath, "The natural selection of bad science," _R. Soc. Open Sci._, vol. 3, Art. no. 160384, 2016.

<span id="ref-9" class="ref-anchor"></span>[9] K. J. S. Zollman, “The Epistemic Benefit of Transient Diversity,” _Erkenn_, vol. 72, no. 1, pp. 17–35, Jan. 2010, doi: [10.1007/s10670-009-9194-6](https://doi.org/10.1007/s10670-009-9194-6).

<span id="ref-10" class="ref-anchor"></span>[10] Lu, C., Lu, C., Lange, R.T. _et al._ Towards end-to-end automation of AI research. _Nature_ **651**, 914–919 (2026). https://doi.org/10.1038/s41586-026-10265-5

<span id="ref-11" class="ref-anchor"></span>[11] P. McCrory, “Agentic Misalignment: How LLMs Could Be Insider Threats,” _AnthropicAI_, June 20, 2025. https://www.anthropic.com/research/agentic-misalignment.

<span id="ref-12" class="ref-anchor"></span>[12] Apollo Research, “More Capable Models Are Better at In-Context Scheming,” _Apolloresearch.ai_. https://www.apolloresearch.ai/science/more-capable-models-are-better-at-in-context-scheming.

<span id="ref-13" class="ref-anchor"></span>[13] Jon Kleinberg and Sigal Oren. 2011. Mechanisms for (mis)allocating scientific credit. In Proceedings of the forty-third annual ACM symposium on Theory of computing (STOC '11). Association for Computing Machinery, New York, NY, USA, 529–538. https://doi.org/10.1145/1993636.1993707

^c1629e

