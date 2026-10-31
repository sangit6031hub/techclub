---
title: "Chatbot with Anthropic"
ai_exercise_order: 3
keywords: chatbot, anthropic, claude, api, exercise
summary: Build a looping multi-turn chatbot directly with the Anthropic Messages API.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/03-chatbot-anthropic.ipynb" | relative_url }})

> This lesson uses the Anthropic API directly. Outputs are cleared; never add API keys or private data.

## Goal, prerequisites, and setup

Build a looping multi-turn chatbot with Claude and keep authentication outside the source file. Know Python functions, lists, dictionaries, loops, and environment variables. Create a virtual environment, install `anthropic` and `python-dotenv`, set `ANTHROPIC_API_KEY`, and set `ANTHROPIC_MODEL` to a model available to your account.

The chatbot repeatedly asks for a question, sends the complete conversation history to Claude, prints the answer, and waits for the next question. Enter `exit` to stop the loop. Test a follow-up question, a missing-key error, and an empty input. Save the transcript with the key removed and note the model ID, date, and any usage limits.

```python
%pip install anthropic python-dotenv
```

```python
import os
from dotenv import load_dotenv
from anthropic import Anthropic

load_dotenv()

api_key = os.getenv("ANTHROPIC_API_KEY")
model = os.getenv("ANTHROPIC_MODEL")
if not api_key:
    raise ValueError("Set ANTHROPIC_API_KEY before running this notebook.")
if not model:
    raise ValueError("Set ANTHROPIC_MODEL to a model available to your account.")

client = Anthropic(api_key=api_key)
```

## Converse with Claude in a loop

```python
messages = []

while True:
    question = input("You: ").strip()

    if question.lower() == "exit":
        print("Chat ended.")
        break

    if not question:
        print("Please enter a question or type 'exit'.")
        continue

    messages.append({"role": "user", "content": question})
    response = client.messages.create(
        model=model,
        max_tokens=300,
        messages=messages,
    )

    answer = response.content[0].text
    messages.append({"role": "assistant", "content": answer})
    print(f"Claude: {answer}")
```

The `messages` list is reused on every iteration, so Claude receives the earlier user and assistant turns as context. Try asking a follow-up question that depends on an earlier answer, then enter `exit`.

## References and evidence

- [Anthropic Messages API](https://docs.anthropic.com/en/api/messages)
- [Anthropic API authentication](https://docs.anthropic.com/en/api/getting-started)
- Submit the notebook, a redacted two-turn transcript, an error-handling note, and a paragraph explaining why secrets must not be stored in code.
