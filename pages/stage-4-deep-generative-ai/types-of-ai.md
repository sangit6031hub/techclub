---
title: "Types of AI, language models, and AI systems"
keywords: artificial intelligence, ai types, llm, language models, generative ai, agentic ai, hybrid ai
summary: Compare major types of artificial intelligence, language models, and modern AI system designs.
---

# Types of AI, language models, and AI systems

This page is a map of the AI vocabulary used throughout TechClub. The categories overlap: an application can be generative and agentic, and a robotics system can combine predictive models, rules, and language models.

## Learning objectives

By the end, you should be able to:

- distinguish **predictive**, **generative**, **agentic**, and **hybrid** AI;
- explain how a language model differs from an AI application;
- compare common language-model families;
- choose a simple, safe approach for a project instead of automatically choosing an LLM; and
- describe where human review, tests, and permission boundaries belong.

## The short version

| Type or pattern | Main job | Typical output | Example |
|---|---|---|---|
| Predictive AI | Estimate a value, class, or probability | Label, number, ranking, or forecast | Predict whether a flower is one of three species |
| Generative AI | Produce new content from an input and instructions | Text, image, audio, video, code, or structured data | Draft quiz questions from a lesson |
| Conversational AI | Exchange messages with a person | A dialogue response | Answer questions in a tutoring chat |
| Agentic AI | Complete a goal through multiple steps and actions | Plan, tool calls, observations, and a final result | Search an approved folder, summarize findings, and create a report |
| Embodied AI | Perceive and act in a physical or simulated world | Movements, controls, or navigation decisions | A robot avoids an obstacle |
| Hybrid AI | Combine different techniques or models | A controlled workflow or application result | A classifier routes a request to an LLM, which uses a search tool |

These are **system roles**, not mutually exclusive species. For example, an agent may use a generative language model for planning and a predictive vision model for object detection.

## 1. Types of AI by capability

### Narrow AI

Narrow AI is designed for a limited task or task family. Nearly all deployed AI systems today are narrow systems, even when they can perform many related tasks. A spam filter, image classifier, recommendation system, and chatbot are all narrow AI when considered within their intended boundaries.

### Artificial general intelligence

Artificial general intelligence (AGI) is a proposed future category for a system with broad, flexible capability comparable to people across many kinds of tasks. It is not a standard classroom model type or a capability that should be assumed from a chatbot's fluent answers. Treat claims about AGI as claims requiring clear definitions and evidence.

### Superintelligence

Superintelligence is a hypothetical system that greatly exceeds human ability across many intellectual tasks. It is not a current project category. Students should focus on measurable capabilities, limitations, evaluation, and safe use rather than labels.

## 2. Types of AI by how they work

### Rule-based AI

Rule-based programs use explicit instructions such as `if`, `elif`, and `else`. They are often predictable and easy to test:

```python
temperature = 31

if temperature > 30:
    advice = "Drink water and take a break."
else:
    advice = "Normal outdoor conditions."

print(advice)
```

Rules are useful when the school can state the policy precisely. They do not learn new patterns unless a person changes the rules.

### Machine-learning AI

Machine-learning systems learn parameters or patterns from examples. Common learning settings include:

- **Supervised learning:** learn from inputs paired with labels.
- **Unsupervised learning:** find structure without supplied labels.
- **Semi-supervised learning:** use a small labeled set and a larger unlabeled set.
- **Self-supervised learning:** create training targets from the data itself, as language models do when learning to predict missing or next tokens.
- **Reinforcement learning:** learn from actions, states, rewards, and penalties.
- **Transfer learning:** adapt knowledge learned on one task or dataset to another task.

Start with a simple baseline and measured evaluation before using a larger model.

## 3. Generative, predictive, agentic, and hybrid AI

### Predictive AI: answer or estimate

Predictive AI maps an input to an expected output. The output may be a class, probability, score, ranking, or numeric forecast. A regression model predicting bicycle rental demand and a classifier identifying plant species are predictive systems.

Use predictive AI when:

- the output can be described with a known set of labels or measurements;
- consistent scoring matters more than open-ended wording;
- you have representative examples and a measurable target; and
- a smaller, faster model is sufficient.

### Generative AI: create or transform

Generative AI produces a new artifact based on learned patterns and an input. It can generate text, code, images, audio, video, or structured data. It may be useful for drafting, transforming, explaining, or brainstorming, but fluent output is not proof of truth.

Use generative AI when:

- the task requires language, images, code, or another open-ended artifact;
- a person will review the result; and
- you can define acceptable output and test representative examples.

### Agentic AI: decide and act through a workflow

Agentic AI describes an application that pursues a goal through a loop such as:

1. receive a goal and constraints;
2. plan or select the next step;
3. call an approved tool or take an action;
4. inspect the result;
5. continue, ask for help, or stop; and
6. report what happened.

An agent is more than a chat box. It has a workflow, tools, state, and permissions. A language model may provide planning or language generation, but the surrounding program must enforce tool schemas, timeouts, access limits, and approval steps.

For student projects, start with a **bounded workflow**:

- allow a short, fixed number of steps;
- expose only read-only or simulated tools;
- validate every tool argument;
- require confirmation before sending, deleting, purchasing, or controlling hardware;
- log actions and observations; and
- provide a clear stop button.

### Hybrid AI: combine methods deliberately

Hybrid AI combines techniques that have different strengths. A hybrid system might use:

1. rules to check safety and permissions;
2. a classifier to route a request;
3. retrieval to find approved evidence;
4. an LLM to draft an explanation; and
5. a human to approve the final action.

Hybrid does not simply mean “more advanced.” It means the system has multiple components with defined responsibilities. The design should make it possible to test each component and identify which component caused an error.

### Direct comparison

| Question | Generative AI | Agentic AI | Hybrid AI |
|---|---|---|---|
| Primary purpose | Create or transform content | Complete a goal through actions | Combine methods for a controlled task |
| Usually has tools? | Optional | Yes, one or more | Often |
| Usually has a multi-step loop? | Not necessarily | Yes | Sometimes |
| Main risk | Incorrect or misleading content | Incorrect actions or excessive permissions | Interactions and failures between components |
| Good first project | Explain a short approved text | Search a local sample folder and summarize | Classify, retrieve evidence, then draft with citations |
| Required control | Review and evaluation | Permissions, limits, logs, approval | Component tests plus end-to-end tests |

**Important:** these labels can overlap. A generative AI model can be inside an agent. An agent can be part of a hybrid system. “Agentic” describes behavior and workflow, while “generative” describes a capability and “hybrid” describes composition.

## 4. Types of language models

### Statistical and neural language models

Older statistical language models estimate the likelihood of word sequences using counts and probability assumptions. Neural language models learn numerical representations and patterns using neural networks. Modern LLMs are neural models trained on very large collections of tokens.

### Transformer models

Transformers use attention mechanisms to relate parts of an input sequence. They support modern text, code, image, audio, and multimodal models. “Transformer” describes an architecture; it does not by itself tell you whether a model is safe, accurate, open, or suitable for a task.

### Encoder-only models

Encoder models read an input to build a representation. They are often useful for classification, search, similarity, and extracting information. A masked-language-model objective is a common training approach for this family.

### Decoder-only models

Decoder models generate a sequence one token at a time based on previous context. Many chat and code-generation models use this family. They are commonly called causal language models because each next token is predicted from earlier tokens.

### Encoder-decoder models

Encoder-decoder models read an input with an encoder and generate an output with a decoder. They are useful for transformations such as translation, summarization, and structured sequence-to-sequence tasks.

### Base, instruction-tuned, and chat models

- **Base model:** trained to model patterns in data, without necessarily following user instructions reliably.
- **Instruction-tuned model:** further trained on examples of instructions and desired responses.
- **Chat model:** packaged for multi-turn conversation, usually with message roles and safety behavior.

These names describe training or packaging, not a guarantee of quality.

### Multimodal, code, speech, and vision-language models

- **Multimodal model:** accepts or produces more than one modality, such as text and images.
- **Vision-language model:** connects visual inputs with language outputs or instructions.
- **Speech model:** recognizes speech, synthesizes speech, or connects speech with language.
- **Code model:** trained or adapted for source code understanding and generation.

Check which input and output types a specific model actually supports. Do not infer capability from its name.

### Small and large language models

“Small” and “large” are relative terms. A larger model may have more capacity but can cost more, respond more slowly, and require more resources. A smaller model may be easier to run locally and may be preferable for privacy, latency, or a narrow task. Compare models using the same representative test set, not parameter count alone.

## 5. How to compare LLMs

| Criterion | Questions to ask |
|---|---|
| Task fit | Does it support the required language, modality, context length, and output format? |
| Quality | How does it perform on examples like the real task? What errors does it make? |
| Grounding | Can the application provide approved source material and citations? |
| Cost and speed | What are the input/output costs, hardware needs, and response times? |
| Privacy | Where are prompts and files processed, stored, and logged? |
| Access | Is it a hosted API, an open-weight download, or a local model? |
| Reliability | Does it follow a schema, refuse unsafe requests, and behave consistently? |
| Safety | What permissions, content filters, human review, and emergency stops are needed? |
| License | Are the model, weights, data, and generated outputs permitted for the project? |

**Open-weight** means that model weights are available under stated terms; it does not automatically mean that training data, source code, or unrestricted commercial use is available. **Open source** and **open-weight** should not be treated as interchangeable labels.

## 6. Choosing an approach

Use this decision sequence:

1. Can a rule solve the problem clearly? Start with rules.
2. Is the output a known label, score, or number? Try classical ML.
3. Does the task require open-ended text, code, image, or audio? Consider generative AI.
4. Does the system need to select tools or take multiple actions? Design a bounded agentic workflow.
5. Does the task need several of these capabilities? Use a hybrid design with explicit component boundaries.
6. Can the result affect a person, account, money, safety, or physical hardware? Add human approval and use the least privilege necessary.

## 7. Checkpoint exercise

For each project idea, identify the **system type**, **model type**, and **control**:

| Project idea | System type | Possible model | Essential control |
|---|---|---|---|
| Predict whether a plant needs watering | Predictive | Classifier or regression model | Test on plants and conditions not used for training |
| Explain a school-approved article | Generative | Instruction-tuned language model with retrieval | Citations and human review |
| Find a file and produce a summary | Agentic | Language model plus read-only search tool | Fixed tools, step limit, and action log |
| Detect an object and stop a robot | Hybrid and embodied | Vision model plus rules/controller | Simulation, emergency stop, and safe speed |

### Completion evidence

Create a one-page design card for one project. Name its system type, model family, inputs, outputs, tools, permissions, evaluation set, known failure modes, and human-approval points. Explain why a simpler approach would or would not be sufficient.

## References

- [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
- [Hugging Face Learn](https://huggingface.co/learn)
- [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Generative AI and language systems]({{ "/pages/stage-4-deep-generative-ai/generative-ai.html" | relative_url }})
- [AI and robotics glossary]({{ "/pages/build-reference/glossary.html" | relative_url }})
