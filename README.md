# Uganda Economics News Search Tool

A specialized news search tool designed to monitor economic news relevant to Uganda's economic security. This tool searches regional, continental, and global news sources with a focus on key economic sectors.

## Features

- **Multi-source RSS Feed Aggregation**: Fetches from 15+ news sources covering Uganda, East Africa, Africa, and global economic news
- **Topic-based Filtering**: Focus on specific sectors:
  - Energy (electricity, renewables, hydropower)
  - Oil & Gas (petroleum, pipelines, EACOP, Total Energies)
  - Industry (manufacturing, production)
  - Finance (banking, investments, fintech)
  - Money Laundering (AML, financial crime)
  - Economic Policies (regulations, taxation, trade)
  - Mining (minerals, extraction)
- **Uganda Relevance Filter**: Automatically identifies articles relevant to Uganda
- **Regional Coverage**: Search across Uganda, Regional (East Africa), Continental (Africa), and Global sources

## Installation

```bash
npm install
```

## Usage

### Basic Search

Search for all Uganda-relevant economic news:

```bash
node index.js search
```

### Search by Topics

Search for specific topics:

```bash
node index.js search --topics energy,oilAndGas
node index.js search -t finance,mining
```

### Filter by Region

Search specific regions:

```bash
node index.js search --regions Uganda,Regional
node index.js search -r Global
```

### Disable Uganda Filter

Show all economic news without Uganda relevance filtering:

```bash
node index.js search --no-uganda-filter
```

### Limit Results

Limit the number of results:

```bash
node index.js search --limit 20
```

### Combined Options

```bash
node index.js search --topics energy,oilAndGas --regions Uganda,Regional --limit 30
```

## Available Commands

### List Topics

View all available topic filters:

```bash
node index.js topics
```

### List News Feeds

View all configured news sources:

```bash
node index.js feeds
```

## News Sources

### Uganda Sources
- Daily Monitor Uganda - Business
- New Vision Uganda - Business
- Uganda Radio Network

### Regional Sources (East Africa)
- The East African
- East African Business Week

### Continental Sources (Africa)
- African Business
- Africa News - Business
- The Africa Report
- Energy Voice Africa
- Mining Review Africa

### Global Sources
- Reuters Economics
- Bloomberg Economics
- Financial Times
- Oil Price
- Mining.com

## Topic Keywords

The tool uses keyword matching to identify relevant articles:

- **Energy**: energy, electricity, power, renewable, solar, hydro, dam, Karuma, Isimba
- **Oil & Gas**: oil, gas, petroleum, crude, LNG, pipeline, Tilenga, Kingfisher, EACOP, Total, CNOOC
- **Industry**: industry, manufacturing, production, factory, industrial, textile, agro-processing
- **Finance**: finance, banking, bank, loan, credit, investment, capital, fintech, BoU
- **Money Laundering**: money laundering, AML, financial crime, corruption, fraud, sanctions
- **Economic Policies**: policy, regulation, tax, budget, fiscal, monetary, trade, tariff, EAC, COMESA
- **Mining**: mining, mineral, gold, copper, cobalt, lithium, rare earth, extraction, quarry

## Uganda Relevance

Articles are considered relevant to Uganda if they mention:
- Uganda, Ugandan, Kampala, Entebbe, Jinja
- East Africa, East African, EAC, Lake Victoria
- Bank of Uganda (BoU), Ministry of Finance (MoFPED)
- Major companies: Total Energies, CNOOC, Tullow Oil, UMEME, UNRA

## Requirements

- Node.js 22+
- Internet connection for fetching RSS feeds

## Dependencies

- `rss-parser`: RSS feed parsing
- `axios`: HTTP requests
- `commander`: CLI interface

## License

MIT