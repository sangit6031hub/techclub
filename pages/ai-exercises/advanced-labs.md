---
title: "Advanced AI laboratory"
keywords: ai exercises, model evaluation, reliability, agents, safety
summary: A local-first sequence of experiments for comparing, evaluating, securing, and engineering AI systems.
---

# Advanced AI laboratory

These labs turn an AI demo into an engineering experiment. Work in order when possible. Every lab requires a small dataset, a written hypothesis, saved outputs, and a review of failures.

## Lab map

| Module | Exercises | Main evidence |
|---|---|---|
| [Evaluation and comparison](evaluation-comparison.html) | 1–5, 9–11, 14, 18 | Reproducible benchmark and model card |
| [Reliability and security](reliability-security.html) | 6, 13, 16–17 | Threat model, regression tests, mitigations |
| [Tools and agents](tools-agents.html) | 7–8 | Tool traces and workflow comparison |
| [Data, memory, and product systems](systems-data.html) | 12, 15, 19 | Design decision and working prototype |
| [Reproducibility challenge](reproducibility.html) | 20 | Reproduction report and environment record |

## All 20 exercises

1. Model comparison laboratory
2. Prompt evaluation and grading
3. Hallucination and evidence testing
4. RAG pipeline comparison
5. Structured-output reliability
6. Prompt robustness and adversarial inputs
7. Tool-use assistant
8. Fixed workflow versus agent workflow
9. Multimodal AI evaluation
10. Embeddings visualization
11. Tokenization and context-window experiment
12. Fine-tuning versus prompting decision
13. AI safety red-team
14. Cost, latency, and quality dashboard
15. Prompt version control
16. Data poisoning and retrieval contamination
17. AI application failure investigation
18. Local small-model versus hosted-model comparison
19. Conversation memory experiment
20. AI reproducibility challenge

## Shared working method

1. Define the user, task, allowed data, and unacceptable failure.
2. Write a baseline before adding an AI model.
3. Keep test inputs separate from examples used to design the prompt.
4. Pin the model identifier, prompt version, package versions, and date.
5. Save structured results as JSON or CSV; do not rely on screenshots.
6. Score successes and failures using criteria written before the run.
7. Inspect at least five failures manually.
8. Record what the system must not do.
9. Never commit tokens, private data, or model outputs containing personal information.
10. Submit the notebook, results, rubric, failure analysis, and a short recommendation.

## Prerequisites

- Python fundamentals, functions, files, and exceptions.
- pandas and basic plots.
- The [setup and credentials guide]({{ "/pages/start-here/setup-and-credentials.html" | relative_url }}).
- The [AI evaluation lesson]({{ "/pages/stage-4-deep-generative-ai/ai-evaluation.html" | relative_url }}).
- The existing [API fundamentals exercises]({{ "/pages/ai-exercises/index.html" | relative_url }}).

Start with [model comparison](evaluation-comparison.html), then choose the branch that matches your project.
