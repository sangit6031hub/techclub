---
title: "RAG document chunking exercise"
keywords: rag, retrieval, generative ai, exercise
summary: Explore character, sentence, and section-based chunking without requiring an API key.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/notebooks/ai-exercises/03-rag-chunking.ipynb" | relative_url }})

> This complete lesson was converted from the matching notebook stored locally in the TechClub repository. Outputs are cleared; never add API keys or private data.

> **TechClub exercise:** This notebook and its complete Markdown lesson are stored in this repository.
> Outputs are intentionally cleared. Never add API keys or private data.
> Read the lesson page before running code.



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
with open("report.md", "r") as f:
    text = f.read()

# chunks = chunk_by_char(text)
chunks = chunk_by_sentence(text, max_sentences_per_chunk=5, overlap_sentences=1)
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
