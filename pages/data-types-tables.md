---
title: "Data types, tables, and schemas"
keywords: data, csv, json, tables, schemas
permalink: data-types-tables.html
summary: Learn how data is represented, organized, and documented before analysis.
---

# Data types, tables, and schemas

## Learning objectives

- Distinguish text, numbers, booleans, dates, and missing values.
- Describe rows, columns, records, and fields.
- Inspect a small dataset before making claims.
- Write a simple schema and identify data-quality risks.

## A table is a collection of observations

Each row should describe one observation, while each column describes one attribute. For example:

| student_id | practice_minutes | completed |
|---|---:|---|
| 101 | 35 | true |
| 102 | 12 | false |

The schema says what each column means, its expected type, and its unit. `practice_minutes` is a number measured in minutes; `completed` is a boolean. A schema prevents a value such as `"thirty"` from silently entering a numeric column.

## Inspect a CSV with Python

```python
import csv
from io import StringIO

text = """student_id,practice_minutes,completed
101,35,true
102,12,false
"""

rows = list(csv.DictReader(StringIO(text)))
print(rows[0]["student_id"])
print(len(rows))
```

```text
101
2
```

`csv.DictReader` keeps the column names and returns each record as a dictionary. In a real project, read from a trusted file and document where it came from.

## Practice

Create a three-row table about robot sensor readings with columns for `timestamp`, `distance_cm`, and `obstacle_detected`. Identify the unit and expected type of every column.

## Checkpoint

Explain why an empty value is not automatically zero. List two questions you would ask before analyzing a dataset collected by someone else.

## Responsible data note

Do not publish names, faces, locations, or other identifying student information in a practice dataset. Use made-up IDs or an approved anonymized dataset.
