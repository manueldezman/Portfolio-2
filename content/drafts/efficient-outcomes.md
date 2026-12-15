# Efficient outcomes

![A man pushes a cube. He shaves it into a sphere, then pushes the sphere out of frame.](/blog/previews/efficient-outcomes.webp)

New technologies promise better outcomes: less time, less cost, less effort. In the early 20th century, Ford's moving assembly line delivered the first of those outcomes. It cut the time to build a car frame from 12 hours 30 minutes to 2 hours 38 minutes, so the plant assembled more cars in the same period.

Coding agents repeat the pattern for software development. They cut development time and effort while increasing production capacity. The promised outcome is the same: more output with less effort.

Individuals and teams adopt these technologies for that outcome. Then a new constraint appears: high operating cost, heavy manual work, or slow execution. Engineers examine the technology system to identify a point of intervention. They then improve the existing process or add a new subsystem to reach a better outcome. That cycle is how the technology evolves.

## The next constraint

For the moving assembly line, the initial design still required too much manual effort to move the car frame and complete the assembly work. Ford's engineers then introduced mechanical movement to replace manual movements. They also raised the assembly line height to improve working conditions.

These changes further reduced the assembly time to 1 hour 33 minutes.

![Workers assembling cars on Ford's moving assembly line](/blog/efficient-outcomes/ford-assembly-line.webp)

**Ford's moving assembly line**
> Workers assembling cars on the moving assembly line. Credit: Fotosearch/Getty Images.

In the coding agents' case, the new constraint is cost. In a [June 2026 press release](https://gartner.com/en/newsroom/press-releases/2026-06-24-gartner-predicts-ai-coding-costs-will-surpass-average-developer-salary-by-2028-as-token-consumption-surges), Gartner predicted AI coding costs will surpass the average developer's salary by 2028.

Rising token use and a shift to usage-based pricing drive that prediction. The predicted outcome is unfavorable. That prospect has driven research into token use and token price.

## Points of intervention

Two approaches have been tried to cut the cost: less token use through context engineering, or cheaper tokens through caching and model routing.

### Context engineering

A 2026 study by Bai et al., ["How Do AI Agents Spend Your Money?"](https://arxiv.org/abs/2604.22750), found that agentic tasks use about 1000 times more tokens than code reasoning or code chat.

They noted that most of this is in input tokens. Each time the agent asks the model what to do next, it resends the whole conversation so far. This happens even when some of this information may not be useful to complete the task at hand.

The approach is to trim what's in the context to only the information that is useful for the task.

While this can help reduce the input tokens used, it can also increase the cost. If useful information is removed from its context, it has to refetch it, and this can increase its cost. There is a limit to how much context you can trim.

### Caching and routing

Context caching stores the model's processed state for a short time. If a later request begins with the same content within that time, the provider reuses it and charges less for those tokens. Once the cache expires, the discount stops.

Model routing picks a model based on task difficulty. In one study, [Harbor](https://arxiv.org/abs/2609.04298) compared the most capable models from major AI labs with less capable models.

Difficulty came from how well all the models did on each task, averaged across runs. A task most models solved counts as easy, and a task few solved counts as hard.

This study found that the most capable models are 2 to 3 times more expensive across all task levels. The less capable models performed nearly as well on easy tasks. The quality difference only starts to show in medium to hard tasks.

<iframe src="/blog/efficient-outcomes/harbor.html?embed=1" title="Harbor chart: tokens and cost per trial by model" loading="lazy" style="width:100%;aspect-ratio:865.81/455.06;border:0"></iframe>

**Harbor chart**
> Success rate of frontier vs. weaker models by task difficulty. Adapted from [Harbor](https://arxiv.org/abs/2609.04298).

This means we can reserve the most capable models for medium to difficult tasks, while the less capable ones handle the easy ones.

But a router must know the difficulty before it chooses a model. The prompt doesn't reveal the difficulty, and switching models mid-task breaks the cache.

These limitations are what [Cognition's Fusion](https://devin.ai/fusion) is designed to solve.

## How delegation solves the routing problem

Cognition Fusion works like a software engineering team. The human user is the engineering manager who owns the problem.

An agent with the most capable model acts as the senior engineer (lead), who delegates tasks to the less capable model acting as the junior engineer (sidekick).

The three interact like this.

![The flow between you, the lead, and the sidekick. Each labeled packet travels one arrow, then the receiving box lights: task, explore, snippets, plan, build, review, edits, bugs, final, code.](/blog/efficient-outcomes/delegation-flow.svg)

**Fusion flow animation**
> Information flow between the user, lead and sidekick in Devin Fusion. Adapted from [Cognition's Fusion](https://devin.ai/fusion).

This design solves the major model routing limitation.

The lead handles planning and review. So it chooses which tasks to delegate, and no difficulty guess is needed.

The two models don't pass the entire conversation between them. They only exchange briefs, results and feedback, and have separate contexts. That means they maintain different caches.

This produces a more efficient outcome without significantly degrading accuracy.
