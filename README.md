# Economics News Search Tool

A command-line tool for collecting and filtering economics and economic security news relevant to Uganda and strategic sectors (energy, oil and gas, industry, finance, anti-money laundering, policy, mining).

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Usage

```bash
python econ_search.py --limit 20 --query "pipeline"
```

- `--limit`: number of stories to display (default 30).
- `--query`: optional extra keyword regex to narrow focus.

The script aggregates RSS (AllAfrica, The East African, Reuters Africa, Oil & Gas Journal, Mining Weekly, Africa Intelligence) and HTML sources (UN News, IMF) then filters for Uganda-relevant security themes via curated keywords.

## Notes

- Some publishers require authentication or block scraping. Errors are logged but execution continues.
- Adjust `TOPIC_KEYWORDS`, `RSS_SOURCES`, and `HTML_SOURCES` in `econ_search.py` to tailor focus.
```
