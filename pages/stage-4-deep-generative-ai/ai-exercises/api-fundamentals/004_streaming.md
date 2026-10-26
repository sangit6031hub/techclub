---
title: "API fundamentals: 004 Streaming"
keywords: ai exercises, api fundamentals, generative ai
summary: A complete API fundamentals exercise converted from the local reference notebook.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/notebooks/ai-exercises/api-fundamentals/004_streaming.ipynb" | relative_url }})

> This complete lesson was converted from the matching notebook stored locally in the TechClub repository. Outputs are cleared; never add API keys or private data.

```python
"""
RESPONSE STREAMING
-> Enables receiving the model's response in smaller chunks as they are generated.

COMMON EVENTS:
-> 'RawMessageStartEvent': A new message is being sent.
-> 'RawContentBlockStartEvent': Start of a new block, which contains a text message, tool use, or other.
-> 'RawContentBlockDeltaEvent': Chunk related to the latest content block that was started.
-> 'RawContentBlockStopEvent': The current content block has been completed.
-> 'RawMessageDeltaEvent': The current message is complete.
-> 'RawMessageStopEvent': End of information about the current message.
"""

# Load environment variables
from dotenv import load_dotenv

load_dotenv()
```


```python
# Create an API client
import os
from anthropic import Anthropic

client = Anthropic()

model = os.getenv("ANTHROPIC_MODEL")
```


```python
# Helpers
def add_message(messages, content, role):
    message = {"role": role, "content": content}
    messages.append(message)
```

### Understanding Stream Events
When you enable streaming, Claude sends back several types of events:

* MessageStart - A new message is being sent
* ContentBlockStart - Start of a new block containing text, tool use, or other content
* ContentBlockDelta - Chunks of the actual generated text
* ContentBlockStop - The current content block has been completed
* MessageDelta - The current message is complete
* MessageStop - End of information about the current message

### Basic Streaming Implementation
To enable streaming, add 'stream=True' to your messages.create call:


```python
messages = []

add_message(messages,
            "Write a 1 sentence description of a fake database",
            role="user")
steam = client.messages.create(
    model=model,
    max_tokens=1000,
    messages=messages,
    stream=True,
)

for event in steam:
    print(event)
```


```python
messages = []

add_message(messages,
            "Write a 1 sentence description of a fake database",
            role="user")

with client.messages.stream(
    model=model,
    max_tokens=1000,
    messages=messages,
) as stream:
    for text in stream.text_stream:
        # print(text, end="") # end="" to avoid double newlines
        pass

stream.get_final_message()
```
