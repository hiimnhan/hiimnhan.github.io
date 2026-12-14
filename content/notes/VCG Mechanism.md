---
modified: 2026-12-14
permalink: notes/vcg-mechanism
tags:
  - incentive
  - mechanism-design
  - study-notes
publish: "true"
highlight: "true"
---

- A general way for self-interested agents to choose a social-welfare maximizing outcome.
- It works everywhere as long as monetary payments are possible.

## Set-Up

- There are $N \geq 2$ players, $I = \left\{  1, 2, \dots, N \right\}$.
- There is a set $K$ of possible outcomes.
- Agent $i$ has type $\theta_i \in [\underline{\theta}, \overline{\theta}]$, a random variable with CDF $F_i$ and density $f_i$. Types are independent across agents.
- $\theta = (\theta_1, \theta_2, \dots, \theta_N)$ with support $\Theta \in [\underline{\theta}, \overline{\theta}]^N$. CDF $F$ is a common knowledge.
- Agent $i$'s valuation about outcome $k$ is $v_i(k, \theta_i)$.
- Agent $i$'s utility when the outcome is $k$ and she pays transfer $t_i$ is
$$
u_i = v_i(k, \theta_i) - t_i
\label{eq:utility}
$$
- Producing outcome $k$ costs $C(k) \geq 0$.
- Social welfare of outcome $k$
$$
W(k, \theta) = \sum_{i=1}^{N} v_i(k, \theta_i) - C(k)
\label{eq:social-welfare}
$$
This setup is a generalized version of other models, e.g. Single Auction, Public Goods

[!example] How other models fit this setup

|                              | Single unit auction               | Public Goods                            |
| ---------------------------- | --------------------------------- | --------------------------------------- |
| Outcomes $K$                 | who gets the good: $q \in \Delta$ | decision $g \in \{ 0, 1 \}$             |
| Valuation $v_i(k, \theta_i)$ | $\theta_i q_i$                    | $\theta_i g$                            |
| Cost $C(k)$                  | 0                                 | $c g$                                   |
| Welfare W                    | $\sum_i \theta_i q_i$             | $\left( \sum_{i} \theta_i - c \right)g$ |

## The Mechanism

> [!definition] Definition: Direct Mechanism
> A direct mechanism consists of
> - a _decision rule_ $q \,:\, \Theta \rightarrow \,K$, which pick a outcome from reported types
> - a _transfer rule_ $t_i \,:\, \Theta \rightarrow \,\mathbb{R} \text{ for } i \in I$, which set what agent pays.

### The decision rule

> [!definition] Definition: Efficient Decision Rule
> $$
> q^{*}(\theta) \in arg\,\underset{k \in K}{\max} W(k, \theta) = arg\,\underset{k \in K}{\max} \left[ \sum_j v_j(k, \theta_j) - C(k) \right] 
> $$

- Decision rule need to maximize the social welfare.
- For every report $\theta_i^\prime$ and other reports $\theta_{-i}$
$$
W(q^{*}(\theta_i, \theta_{-i}), \theta) \geq W(q^{*}(\theta_i^\prime, \theta_{-i}), \theta)
$$
### The transfer rule

>[!definition] Definition: Groves mechanisms<span class="sidenote">Groves, T. (1973). Incentives in Teams. _Econometrica_, _41_(4), 617. [https://doi.org/10.2307/1914085](https://doi.org/10.2307/1914085)</span>
> A direct mechanism is a Groves mechanism if it implements the efficient decision rule $q^{*}$ and, for every $i \in I$, transfers of the form
> $$
> t_i(\theta) = - \left( \sum_{j \neq i}^{N} \theta_j - c \right) q^{*}(\theta) + h_i(\theta_{-i}) \label{eq:grove-mechanism}
> $$
> where $h_i(\theta_{-i}) \,:\, \Theta \rightarrow \,\mathbb{R}$ is an arbitrary function that depends only on other agents's reports.
>

^def-definition-groves-mechanisms-span-class-sidenote-groves-

- Intuition: We want each agent utility equal the total welfare. Set $\ref{eq:utility}$ equal to $\ref{eq:social-welfare}$
$$
\begin{aligned}
& & u_i &= W\big(q^{*}(\theta), \theta\big) \\
&\Leftrightarrow & v_i(q^{*}, \theta_i) - t_i &= \sum_{j} v_j(q^{*}, \theta_j) - C(q^{*}) \\
&\Leftrightarrow & -t_i &= \sum_{j} v_j(q^{*}, \theta_j) - C(q^{*}) - v_i(q^{*}, \theta_i) \\
&\Leftrightarrow & -t_i &= \sum_{j \neq i} v_j(q^{*}, \theta_j) - C(q^{*}) \\
&\Leftrightarrow & t_i &= -\left[ \sum_{j \neq i} v_j(q^{*}, \theta_j) - C(q^{*}) \right]
\end{aligned}
$$
- The first term is the _Groves term_: it pays agent $i$ the net welfare of other agents $\left( \sum_{j \neq i}\theta_j - c \right)q^{*}(\theta)$. It makes $i$'s payoff equal to total social surplus.
- Agent $i$'s report cannot affect the second term so it doesn't affect her incentive. Its purpose is to move money around, which matters for IR and the budget.
- Agent $i$'s ex post utility if her type is $\theta_i$ but reports $\theta_i^\prime$:
$$
\begin{aligned}
u_i &= \theta_iq^{*}(\theta_i^\prime, \theta_{-i}) - t_i(\theta_i^\prime, \theta_{-i}) \\
 &= \theta_iq^{*}(\theta_i^\prime, \theta_{-i}) + \left( \sum_{j \neq i} \theta_j - c \right) q^{*}(\theta_i^\prime, \theta_{-i}) - h+i(\theta_{-i}) \\
 &= \left( \sum_j \theta_j - c \right) q^{*}(\theta_i^\prime, \theta_{-i}) - h_i(\theta_{-i}) \\
\end{aligned} 
$$


> [!definition] Definition: Clarke pivotal mechanism<span class="sidenote">Clarke, E. H. (1971). Multipart Pricing of Public Goods. Public Choice, 11, 17-33.  https://doi.org/10.1007/BF01726210</span>
> In Clarke mechanism, the function $h_i(\cdot)$ is given by
> $$
> h_i(\theta_{-i}) = \sum_{j \neq i} v_j(q^{*}(\theta_{-i}), \theta_j) - C(q^{*}(\theta_{-i}))
> $$
> With $q^{*}(\theta_{-i}) \in \Theta_{-i}$ is the first best decision rule if there were only $n - 1$ agents $j \neq i$.
> 

> [!definition] Definition: VCG Mechanism (Groves mechanism with Clarke pivot rule)
> $$
> t_i(\theta) = \underbrace{\left[ \sum_{j \neq i} v_j(q^{*}(\theta_{-i}), \theta_j) - C(q^{*}(\theta_{-i})) \right]}_{\text{ others's welfare without } i} - \underbrace{\left[ \sum_{j \neq i} v_j(q^{*}(\theta), \theta_j) - C(q^{*}(\theta))  \right] }_{\text{ others's welfare with } i }
> \label{eq:vcg}
> $$

^def-definition-vcg-mechanism-groves-mechanism-with-clarke-pi

_Interpretation_: Each agent pays the _externality_ she imposes on everyone else.
- If her presence doesn't change the outcome, the two terms are equal and she pays 0.
	- She only pays if she is _pivotal_, that is her presence changes the decision.

>[!proposition] Proposition: Dominant Strategy Incentive Compatible (DSIC)
> Every Groves mechanism, and hence every VCG mechanism, is dominant strategy incentive compatible

^prop-proposition-dominant-strategy-incentive-compatible-dsic

> [!proof]- Proof
> The proof is by contradiction. Suppose there is a Groves mechanism but not DSIC. Then there are an agent $i$ with type $\theta_{i}$ reporting $\theta_{i}' \neq \theta_{i}$ and other agents's reports $\theta_{-i}$ such that:
> $$
> v_i(k', \theta_{i}) - t_i(\theta_{i}', \theta_{-i}) > v_i(k^{*}, \theta_{i}) - t_i(\theta_i, \theta_{-i})
> $$
> where $k' = q^{*}(\theta_{i}', \theta_{-i})$ and $k^{*} = q^{*}(\theta_i, \theta_{-i})$.
> Substitute the Groves transfer $\ref{eq:grove-mechanism}$ on both sides:
> $$
> v_i(k', \theta_i) + \sum_{j \neq i} v_j(k', \theta_j) > v_i(k^{*}, \theta_i) + \sum_{j \neq i} v_j(k^{*}, \theta_j) \\
> $$
> which implies
> $$
> \sum_{i=1}^{N} v_i(k', \theta_i) > \sum_{i=1}^{N} v_i(q^{*}, \theta_i)
> $$
> This contradicts the definition of $q^{*}$. Hence, a Groves mechanism is DSIC. VCG is a Groves mechanism, therefore it is DSIC.
> $$\tag*{$\blacksquare$}$$


> [!proposition] Proposition: Individual Rationality
> If $v_i(k, \theta_i) \geq 0$ for all $k$ and $\theta_i$, then VCG is ex post individually rational.

> [!proof]- Proof
> Denote the other agents' welfare at outcome $k$ by
> $$
> W_{-i}(k, \theta_{-i}) = \sum_{j \neq i} v_j(k, \theta_j) - C(k)
> $$
> Under truth telling, by the VCG transfer and the definition of $q^{*}$,
> $$
> u_i = \max_{k \in K} W(k, \theta) - \max_{k \in K} W_{-i}(k, \theta_{-i})
> $$
> For every $k \in K$,
> $$
> W(k, \theta) = v_i(k, \theta_i) + W_{-i}(k, \theta_{-i}) \geq W_{-i}(k, \theta_{-i})
> $$
> because $v_i \geq 0$. So $W(\cdot, \theta) \geq W_{-i}(\cdot, \theta_{-i})$, and by monotonicity of the maximum,
> $$
> \max_{k \in K} W(k, \theta) \geq \max_{k \in K} W_{-i}(k, \theta_{-i})
> $$
> Therefore $u_i \geq 0$. $$\tag*{$\blacksquare$}$$


> [!proposition] Proposition: No net payments to agents
> In VCG, $t_i(\theta) >0$ for every $i$ and $\theta$.

> [!proof]- Proof
> Denote the other agents's welfare at outcome k by
> $$
> W_i(k, \theta_{-i}) = \sum_{j\neq i}v_j(k, \theta_j) - C(k)
> $$
> By the VCG transfer definition, we have
> $$
> t_i(\theta) = \underset{k \in K}{max}\; W_i(k, \theta_{-i}) - W_i(q^{*}, \theta_{-i})
> $$
> $q^{*}$ is a particular element in $K$. The maximum over all of $K$ is at least the value of any single element, so
> $$
> \underset{k \in K}{max}\; W_i(k, \theta_{-i}) \geq W_i(q^{*}, \theta_{-i})
> $$
> Therefore, $t_i(\theta) \geq$ for every $i$ and $\theta$.
> $$\tag*{$\blacksquare$}$$


## Groves mechanisms and Budget Balance

- A _Quasilinear environment_ is a setting where every agent's utility has the form
$$
u_i(\theta_i) = v_i(\cdot, \theta_i) - t_i
$$
That is: the value she gets from the outcome, minus the money she pays. "Quasi-linear" means linear in one part. Utility is linear in the money transfer $t_i$ while $v_i$ can be any shape.

> [!theorem] Theorem: Green-Laffont Impossibility Theorem<span class="sidenote">J.R. Green and J.J. Laffont. Incentives in Public Decision Making. North-Holland, Amsterdam,  1979</span>
> In a quasilinear environment with a sufficiently rich (unrestricted) valuation domain, no direct mechanism can simultaneously satisfy allocative efficiency, DSIC, and budget balance. 

> [!proof]- Proof
> The proof is by contradiction. Suppose in a quasilinear environment with a sufficiently rich valuation domain, there is a direct mechanism which simultaneously satisfies allocative efficiency and DSIC and budget balance. From [[#^prop-proposition-dominant-strategy-incentive-compatible-dsic | Proposition of DSIC]], if this mechanism is both allocative efficiency and DSIC, it must be a Groves mechanism. By the definition of [[#^def-definition-groves-mechanisms-span-class-sidenote-groves- | Groves mechanism]], we have
> $$
> t_i(\theta) = h_i(\theta_{-i}) - \left( \sum_{j \neq i}^{N} \theta_j - c  \right) q^{*}(\theta) 
> $$
> As $h_i(\theta_{-i})$ does not depend on $i$, there is no choice of $h_i$ to make $\sum_i t_i = 0$ which makes the mechanism budget balanced. It contradicts the fact that the mechanism is budget balanced. Therefore, there is no direct mechanism can simultaneously satisfy allocative efficiency, DSIC, and budget balance.
> $$\tag*{$\blacksquare$}$$

