#!/usr/bin/env node

import { Command } from 'commander';
import { NewsSearcher } from './newsSearcher.js';

const program = new Command();

program
  .name('uganda-econ-news')
  .description('Economics news search tool for Uganda\'s economic security')
  .version('1.0.0');

program
  .command('search')
  .description('Search for economics news relevant to Uganda')
  .option('-t, --topics <topics>', 'Comma-separated topics: energy, oilAndGas, industry, finance, moneyLaundering, economicPolicies, mining', '')
  .option('-r, --regions <regions>', 'Comma-separated regions: Uganda, Regional, Continental, Global', 'Uganda,Regional,Continental,Global')
  .option('-u, --uganda-only', 'Only show articles relevant to Uganda (default: true)', true)
  .option('--no-uganda-filter', 'Disable Uganda relevance filter')
  .option('-l, --limit <number>', 'Maximum number of articles to return', '50')
  .action(async (options) => {
    try {
      const searcher = new NewsSearcher();

      const topics = options.topics
        ? options.topics.split(',').map(t => t.trim()).filter(t => t)
        : [];

      const regions = options.regions
        ? options.regions.split(',').map(r => r.trim()).filter(r => r)
        : ['Uganda', 'Regional', 'Continental', 'Global'];

      const limit = parseInt(options.limit, 10);
      const ugandaRelevance = options.ugandaFilter;

      const articles = await searcher.search({
        topics,
        regions,
        ugandaRelevance,
        limit
      });

      searcher.displayResults(articles);
    } catch (error) {
      console.error('Error:', error.message);
      process.exit(1);
    }
  });

program
  .command('topics')
  .description('List available topics')
  .action(() => {
    console.log('\nAvailable Topics:');
    console.log('  - energy: Energy, electricity, power, renewable sources');
    console.log('  - oilAndGas: Oil, gas, petroleum industry');
    console.log('  - industry: Manufacturing, production, industrial development');
    console.log('  - finance: Banking, loans, investments, financial services');
    console.log('  - moneyLaundering: AML, financial crime, corruption');
    console.log('  - economicPolicies: Regulations, tax, budget, fiscal policy');
    console.log('  - mining: Mining, minerals, extraction\n');
  });

program
  .command('feeds')
  .description('List all configured news feeds')
  .action(async () => {
    const { newsFeeds } = await import('./newsFeeds.js');
    console.log('\nConfigured News Feeds:\n');

    const byRegion = {};
    newsFeeds.forEach(feed => {
      if (!byRegion[feed.region]) {
        byRegion[feed.region] = [];
      }
      byRegion[feed.region].push(feed);
    });

    for (const [region, feeds] of Object.entries(byRegion)) {
      console.log(`${region}:`);
      feeds.forEach(feed => {
        console.log(`  - ${feed.name}`);
      });
      console.log();
    }
  });

program.parse();
