---
title: "RAG document chunking exercise"
keywords: rag, retrieval, generative ai, exercise
permalink: ai-rag-chunking.html
summary: Explore character, sentence, and section-based chunking without requiring an API key.
---

{% include note.html content="Review the setup and never commit API keys or private data." %}

[Download the runnable notebook]({{ "/notebooks/ai-exercises/03-rag-chunking.ipynb" | relative_url }})

> **TechClub adaptation:** This downloadable exercise was imported for educational use from the source repository listed below. Outputs were cleared; do not add API keys or private data.
>
> Adapted from `sangit6031hub/claude-ai-exercise`, `Building-with-the-Claude-API-main/005-Retrieval-Augmented-Generation/001_introducing-RAG.ipynb`.
>
> Review the lesson page before running the notebook.


# Introducing Retrieval Augmented Generation

Retrieval Augmented Generation (RAG) is a technique that helps you work with large documents that are too big to fit into a single prompt. Instead of cramming everything into one massive prompt, RAG breaks documents into chunks and only includes the most relevant pieces when answering questions.

## Text chunking strategies

Text chunking is one of the most critical steps in building a RAG (Retrieval Augmented Generation) pipeline. How you break up your documents directly impacts the quality of your entire system. A poor chunking strategy can lead to irrelevant context being inserted into your prompts, causing your AI to give completely wrong answers.

### Strategies

* Size-Based Chunking
* Structure-Based Chunking
* Semantic-Based Chunking
    * You divide text into sentences, then use natural language processing to determine how related consecutive sentences are. You build chunks from groups of related sentences.


```python
# Size based chunking
# Chunk by a set number of charactesr
def chunk_by_char(text, chunk_size=150, chunk_overlap=20):
    chunks = []
    start_idx = 0

    while start_idx < len(text):
        end_idx = min(start_idx + chunk_size, len(text))

        chunk_text = text[start_idx:end_idx]
        chunks.append(chunk_text)

        start_idx = (
            end_idx - chunk_overlap if end_idx < len(text) else len(text)
        )

    return chunks
```


```python
# Structure-Based Chunking
# Chunk by sentence
import re


def chunk_by_sentence(text, max_sentences_per_chunk=5, overlap_sentences=1):
    sentences = re.split(r"(?<=[.!?])\s+", text)

    chunks = []
    start_idx = 0

    while start_idx < len(sentences):
        end_idx = min(start_idx + max_sentences_per_chunk, len(sentences))

        current_chunk = sentences[start_idx:end_idx]
        chunks.append(" ".join(current_chunk))

        start_idx += max_sentences_per_chunk - overlap_sentences

        if start_idx < 0:
            start_idx = 0

    return chunks
```


```python
# Semantic-Based Chunking
# Chunk by section
def chunk_by_section(document_text):
    pattern = r"\n## "
    return re.split(pattern, document_text)
```


```python
# A small local document keeps this exercise self-contained.
text = """
Robots use sensors to observe the world. A distance sensor can help a robot avoid obstacles.
Good data collection records the unit, time, and conditions of each measurement.
A retrieval system breaks documents into chunks before searching for relevant evidence.
"""

# Try each strategy by uncommenting one assignment.
# chunks = chunk_by_char(text)
chunks = chunk_by_sentence(text, max_sentences_per_chunk=2, overlap_sentences=1)
# chunks = chunk_by_section(text)

[print(chunk + "\n----\n") for chunk in chunks]

```

##  Choosing Your Strategy

Your choice depends entirely on your use case and document guarantees:

* Structure-based: Best results when you control document formatting (like internal company reports)
* Sentence-based: Good middle ground for most text documents
* Size-based: Most reliable fallback that works with any content type, including code

Size-based chunking with overlap is often the go-to choice in production because it's simple, reliable, and works with any document type. While it may not give perfect results, it consistently produces reasonable chunks that won't break your pipeline.

Remember: there's no single "best" chunking strategy. The right approach depends on your specific documents, use cases, and the trade-offs you're willing to make between implementation complexity and chunk quality.
