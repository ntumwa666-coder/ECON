import Parser from 'rss-parser';
import axios from 'axios';
import { newsFeeds, topicKeywords, ugandaKeywords } from './newsFeeds.js';

const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (compatible; EconomicsNewsBot/1.0)'
  }
});

export class NewsSearcher {
  constructor() {
    this.parser = parser;
    this.feeds = newsFeeds;
  }

  async fetchFeed(feed) {
    try {
      const response = await this.parser.parseURL(feed.url);
      return {
        success: true,
        feed: feed,
        items: response.items || []
      };
    } catch (error) {
      console.error(`Error fetching ${feed.name}: ${error.message}`);
      return {
        success: false,
        feed: feed,
        items: [],
        error: error.message
      };
    }
  }

  async fetchAllFeeds(regions = ['Uganda', 'Regional', 'Continental', 'Global']) {
    const selectedFeeds = this.feeds.filter(feed => regions.includes(feed.region));
    console.log(`Fetching ${selectedFeeds.length} news feeds...`);

    const results = await Promise.allSettled(
      selectedFeeds.map(feed => this.fetchFeed(feed))
    );

    const allArticles = [];
    results.forEach((result, index) => {
      if (result.status === 'fulfilled' && result.value.success) {
        const { feed, items } = result.value;
        items.forEach(item => {
          allArticles.push({
            ...item,
            feedName: feed.name,
            feedRegion: feed.region
          });
        });
      }
    });

    return allArticles;
  }

  isRelevantToTopic(article, topics) {
    if (!topics || topics.length === 0) {
      return true;
    }

    const searchText = `${article.title} ${article.contentSnippet || article.content || ''}`.toLowerCase();

    for (const topic of topics) {
      const keywords = topicKeywords[topic];
      if (keywords && keywords.some(keyword => searchText.includes(keyword.toLowerCase()))) {
        return true;
      }
    }

    return false;
  }

  isRelevantToUganda(article) {
    const searchText = `${article.title} ${article.contentSnippet || article.content || ''}`.toLowerCase();

    return ugandaKeywords.some(keyword => searchText.includes(keyword.toLowerCase()));
  }

  filterArticles(articles, options = {}) {
    const {
      topics = [],
      ugandaRelevance = true,
      regions = ['Uganda', 'Regional', 'Continental', 'Global'],
      limit = 50
    } = options;

    let filtered = articles;

    if (regions && regions.length > 0) {
      filtered = filtered.filter(article => regions.includes(article.feedRegion));
    }

    if (topics && topics.length > 0) {
      filtered = filtered.filter(article => this.isRelevantToTopic(article, topics));
    }

    if (ugandaRelevance) {
      filtered = filtered.filter(article => this.isRelevantToUganda(article));
    }

    filtered.sort((a, b) => {
      const dateA = new Date(a.pubDate || a.isoDate);
      const dateB = new Date(b.pubDate || b.isoDate);
      return dateB - dateA;
    });

    return filtered.slice(0, limit);
  }

  async search(options = {}) {
    const {
      topics = [],
      regions = ['Uganda', 'Regional', 'Continental', 'Global'],
      ugandaRelevance = true,
      limit = 50
    } = options;

    console.log('Starting news search...');
    console.log(`Topics: ${topics.length > 0 ? topics.join(', ') : 'All'}`);
    console.log(`Regions: ${regions.join(', ')}`);
    console.log(`Uganda relevance filter: ${ugandaRelevance ? 'Yes' : 'No'}`);

    const articles = await this.fetchAllFeeds(regions);
    console.log(`Fetched ${articles.length} total articles`);

    const filtered = this.filterArticles(articles, {
      topics,
      ugandaRelevance,
      regions,
      limit
    });

    console.log(`Found ${filtered.length} relevant articles`);
    return filtered;
  }

  formatArticle(article, index) {
    const date = new Date(article.pubDate || article.isoDate);
    const dateStr = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    return `
${index + 1}. ${article.title}
   Source: ${article.feedName} (${article.feedRegion})
   Date: ${dateStr}
   Link: ${article.link}
   ${article.contentSnippet ? `Summary: ${article.contentSnippet.substring(0, 200)}...` : ''}
`;
  }

  displayResults(articles) {
    if (articles.length === 0) {
      console.log('\nNo articles found matching your criteria.');
      return;
    }

    console.log('\n' + '='.repeat(80));
    console.log('SEARCH RESULTS');
    console.log('='.repeat(80));

    articles.forEach((article, index) => {
      console.log(this.formatArticle(article, index));
    });

    console.log('='.repeat(80));
    console.log(`Total: ${articles.length} articles`);
    console.log('='.repeat(80));
  }
}
