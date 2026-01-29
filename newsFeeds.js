export const newsFeeds = [
  // Global Economic News
  {
    name: 'Reuters Economics',
    url: 'https://www.reutersagency.com/feed/?taxonomy=best-topics&post_type=best',
    region: 'Global',
    type: 'RSS'
  },
  {
    name: 'Bloomberg Economics',
    url: 'https://feeds.bloomberg.com/economics/news.rss',
    region: 'Global',
    type: 'RSS'
  },
  {
    name: 'Financial Times',
    url: 'https://www.ft.com/economics?format=rss',
    region: 'Global',
    type: 'RSS'
  },

  // African Economic News
  {
    name: 'African Business',
    url: 'https://african.business/feed/',
    region: 'Continental',
    type: 'RSS'
  },
  {
    name: 'Africa News - Business',
    url: 'https://www.africanews.com/feed/business/',
    region: 'Continental',
    type: 'RSS'
  },
  {
    name: 'The Africa Report',
    url: 'https://www.theafricareport.com/feed/',
    region: 'Continental',
    type: 'RSS'
  },

  // East African Regional News
  {
    name: 'The East African',
    url: 'https://www.theeastafrican.co.ke/tea/business/feed',
    region: 'Regional',
    type: 'RSS'
  },
  {
    name: 'East African Business Week',
    url: 'https://www.busiweek.com/feed/',
    region: 'Regional',
    type: 'RSS'
  },

  // Uganda-specific News
  {
    name: 'Daily Monitor Uganda - Business',
    url: 'https://www.monitor.co.ug/uganda/business/feed',
    region: 'Uganda',
    type: 'RSS'
  },
  {
    name: 'New Vision Uganda - Business',
    url: 'https://www.newvision.co.ug/business/feed',
    region: 'Uganda',
    type: 'RSS'
  },
  {
    name: 'Uganda Radio Network',
    url: 'https://ugandaradionetwork.net/feed',
    region: 'Uganda',
    type: 'RSS'
  },

  // Energy & Oil News
  {
    name: 'Oil Price',
    url: 'https://oilprice.com/rss/main',
    region: 'Global',
    type: 'RSS'
  },
  {
    name: 'Energy Voice Africa',
    url: 'https://www.energyvoice.com/africa/feed/',
    region: 'Continental',
    type: 'RSS'
  },

  // Mining News
  {
    name: 'Mining.com',
    url: 'https://www.mining.com/feed/',
    region: 'Global',
    type: 'RSS'
  },
  {
    name: 'Mining Review Africa',
    url: 'https://www.miningreview.com/feed/',
    region: 'Continental',
    type: 'RSS'
  }
];

export const topicKeywords = {
  energy: ['energy', 'electricity', 'power', 'renewable', 'solar', 'hydro', 'dam', 'grid', 'karuma', 'isimba'],
  oilAndGas: ['oil', 'gas', 'petroleum', 'crude', 'lng', 'pipeline', 'tilenga', 'kingfisher', 'eacop', 'total', 'cnooc'],
  industry: ['industry', 'manufacturing', 'production', 'factory', 'industrial', 'textile', 'agro-processing'],
  finance: ['finance', 'financial', 'banking', 'bank', 'loan', 'credit', 'investment', 'capital', 'fintech', 'bou', 'central bank'],
  moneyLaundering: ['money laundering', 'aml', 'anti-money laundering', 'financial crime', 'illicit', 'corruption', 'fraud', 'sanctions'],
  economicPolicies: ['policy', 'policies', 'regulation', 'tax', 'taxation', 'budget', 'fiscal', 'monetary', 'trade', 'tariff', 'eac', 'comesa'],
  mining: ['mining', 'mineral', 'gold', 'copper', 'cobalt', 'lithium', 'rare earth', 'extraction', 'quarry', 'gemstone']
};

export const ugandaKeywords = [
  'uganda', 'ugandan', 'kampala', 'entebbe', 'jinja',
  'east africa', 'east african', 'eac', 'lake victoria',
  'bank of uganda', 'bou', 'ministry of finance', 'mofped',
  'total energies', 'cnooc', 'tullow oil', 'umeme', 'unra'
];
