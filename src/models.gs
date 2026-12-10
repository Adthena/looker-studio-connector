function MenuOption(label, virtualEndpoint) {
  this.label = label;
  this.virtualEndpoint = virtualEndpoint;

  return this;
};

function SelectOption(label, value) {
  this.label = label;
  this.value = value;

  return this;
};

function FilterOption(id, options, forbiddenEndpoints) {
  this.id = id;
  this.options = options; // optional array of SelectOption objects for dropdown filters
  this.forbiddenEndpoints = forbiddenEndpoints; // array of virtual endpoints where this filter should not be shown

  return this;
};

function FilterOptionsConfig(basic, advanced) {
  this.basic = basic;
  this.advanced = advanced;

  return this;
};

FilterOptionsConfig.prototype.isBasicDataset = function() {
  return this.advanced.length === 0; // basic datasets have noadvanced filtering
};

function DatasetOptions(menuOptions, filterOptions, isDynamicEndpoint = false) {
  this.menuOptions = menuOptions;
  this.filterOptions = filterOptions;
  this.isDynamicEndpoint = isDynamicEndpoint;

  return this;
};

function EndpointWithFilters(endpoint, filters = null, forbiddenFilters = []) {
  this.endpoint = endpoint;
  this.filters = filters;
  this.forbiddenFilters = forbiddenFilters;

  return this;
};

EndpointWithFilters.prototype.withAdditionalFilters = function(filterKey, filterValues) {
  if (filterValues === undefined || filterValues.trim() === '') {
    return this;
  }
  var newFilters = filterValues.split(',').map(value => [filterKey, encodeURIComponent(value.trim())].join('=')).join('&');
  return new EndpointWithFilters(this.endpoint, this.filters ? [this.filters, newFilters].join('&') : newFilters, this.forbiddenFilters);
};

EndpointWithFilters.prototype.containsForbiddenFilters = function() {
  return this.filters ? this.forbiddenFilters.find(f => this.filters.includes(f)) !== undefined : false;
};

function SegmentedOption(fieldName, value) {
  this.fieldName = fieldName;
  this.value = value;

  return this;
};

const DEFAULTS = {
  device: 'desktop',
  adType: 'paid',
  isWholeMarket: 'true'
};

// start: filter ids
// basic
const DEVICE = 'device';
const AD_TYPE = 'adType';
const IS_TOTAL = 'isTotal';
const IS_WHOLE_MARKET = 'isWholeMarket';
const PAGE = 'page';
const PAGE_SIZE = 'pageSize';
// advanced
const SEARCH_TERM_GROUPS = 'searchTermGroups';
const SEARCH_TERMS = 'searchTerms';
const COMPETITOR_GROUPS = 'competitorGroups';
const COMPETITORS = 'competitors';
const INFRINGEMENT_RULE_IDS = 'infringementRuleIds';
// end: filter ids

// start: API V1
const TREND = 'trend';
const SEGMENTED_TREND = 'segmented_trend';
const SHARE = 'share';
const ALL_SHARE = 'all_share';
const SEGMENTED_SHARE = 'segmented_share';
const ST_DETAIL = 'search_term_detail';
const SEGMENTED_ST_DETAIL = 'segmented_search_term_detail';
const TOP_ADS = 'top_ads';
const TOP_PLAS = 'top_plas';
const ST_OPPORTUNITIES = 'search_term_opportunities';
const INFRINGEMENTS = 'infringements';
const BRAND_ACTIVATOR = 'brand_activator';
const TREND_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Share of Clicks', 'share-of-clicks-trend'),
    new MenuOption('Share of Spend', 'share-of-spend-trend'),
    new MenuOption('Share of Impressions', 'impression-share-trend'),
    new MenuOption('Frequency', 'frequency-trend'),
    new MenuOption('Average Position', 'average-position-trend'),
    new MenuOption('Average CPC', 'average-cpc-trend')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE),
      new FilterOption(AD_TYPE),
      new FilterOption(IS_WHOLE_MARKET)
    ],
    [
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const SHARE_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Market Share', 'market-share')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE),
      new FilterOption(AD_TYPE),
      new FilterOption(IS_WHOLE_MARKET)
    ],
    [
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const ALL_SHARE_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Market Share for All Groups and Locations', 'market-share-groups-and-locations')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(IS_TOTAL),
      new FilterOption(IS_WHOLE_MARKET)
    ],
    []
  )
);
const SEARCH_TERM_DETAIL_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Search Term Detail', 'search-term-detail')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE),
      new FilterOption(AD_TYPE),
      new FilterOption(IS_WHOLE_MARKET)
    ],
    [
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const SEARCH_TERM_OPPORTUNITIES_OPTIONS = new DatasetOptions(
  [
    new MenuOption('All Opportunities', 'search-term-opportunities-1'),
    new MenuOption('Missing Brand Terms', 'search-term-opportunities-2'),
    new MenuOption('New Terms', 'search-term-opportunities-3'),
    new MenuOption('Missing Organic Terms', 'search-term-opportunities-4'),
    new MenuOption('Low Cost Terms', 'search-term-opportunities-5'),
    new MenuOption('Not In Google Ads', 'search-term-opportunities-6'),
    new MenuOption('Underperforming Google Ads', 'search-term-opportunities-7')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE),
      new FilterOption(AD_TYPE),
      new FilterOption(IS_WHOLE_MARKET)
    ],
    [
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const TOP_ADS_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Top Adverts', 'top-adverts')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE),
      new FilterOption(AD_TYPE),
      new FilterOption(IS_WHOLE_MARKET)
    ],
    [
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const TOP_PLAS_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Top PLAs', 'top-pla')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE),
      new FilterOption(AD_TYPE),
      new FilterOption(IS_WHOLE_MARKET),
      new FilterOption(PAGE),
      new FilterOption(PAGE_SIZE)
    ],
    [
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const INFRINGEMENTS_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Infringements', 'infringement')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE),
      new FilterOption(AD_TYPE),
      new FilterOption(IS_WHOLE_MARKET)
    ],
    [
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS),
      new FilterOption(INFRINGEMENT_RULE_IDS)
    ]
  )
);
const BRAND_ACTIVATOR_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Daily Savings', 'ba-daily-savings'),
    new MenuOption('Activity Logs', 'ba-activity-logs')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(PAGE),
      new FilterOption(PAGE_SIZE)
    ],
    [
      new FilterOption(SEARCH_TERMS)
    ]
  )
);
// end: API V1

// start: API V2
const DEFAULTS_V2 = {
  device: 'desktop',
  adType: function(datasetType) {
    return datasetType === TOP_PLAS_V2 ? 'pla' : 'textad';
  },
  isWholeMarket: 'true'
};
// start: filter ids
// basic
const DEVICE_V2 = 'deviceV2';
const AD_TYPE_V2 = 'adTypeV2';
const AD_TYPE_TOP_ADS_V2 = 'adTypeTopAdsV2'; // for top ads - only textad and organic
const IS_WHOLE_MARKET_V2 = 'isWholeMarketV2';
const SEGMENT_BY = 'segmentBy'; // device or ad_type. Supports multiple.
const PAGE_V2 = 'pageV2';
const PAGE_SIZE_V2 = 'pageSizeV2';
const TREND_MAX_DOMAINS = 'maxDomains';
// advanced
const PRIMARY_DIMENSION = 'primaryDimension'; // for trends
const FILTERING_OPTIONS = 'filteringOptions'; // relative (default), absolute
const TIME_PERIOD = 'timePeriod'; // auto, daily, weekly, monthly
const TIME_PERIOD_AUTO = 'auto'; // no time_period is sent, so the API picks the granularity from the date range
const ORDER_BY = 'orderBy'; // for search term detail
const ORDER_DIRECTION = 'orderDirection'; // asc, desc
const TERM_TYPE = 'termType'; // wmv, premium - for AIO search terms
// top ads specific
const IS_NEW = 'isNew'; // boolean filter for ads first seen in last 7 days
const IS_CURRENT = 'isCurrent'; // boolean filter for ads last seen in last 7 days
const AD_TEXT = 'adText'; // text filter to include ads containing specific text
const EXCLUDED_AD_TEXT = 'excludedAdText'; // text filter to exclude ads containing specific text
const AD_ID = 'adId'; // filter by specific ad IDs
// infringements specific
const RULE_ID_V2 = 'ruleIdV2'; // filter by specific rule IDs
const EXCLUDED_RULE_ID_V2 = 'excludedRuleIdV2'; // exclude specific rule IDs

// end: filter ids

const TREND_V2 = 'trend_v2';
const TREND_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Market Trends', 'trends-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(AD_TYPE_V2),
      new FilterOption(IS_WHOLE_MARKET_V2),
      new FilterOption(SEGMENT_BY)
    ],
    [
      new FilterOption(TREND_MAX_DOMAINS),
      new FilterOption(PRIMARY_DIMENSION),
      new FilterOption(FILTERING_OPTIONS),
      new FilterOption(TIME_PERIOD),
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const SEGMENTED_TREND_V2 = 'segmented_trend_v2';

const SHARE_V2 = 'share_v2';
const SHARE_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Market Share', 'market-share-v2'),
    new MenuOption('Market Share for Groups and Locations', 'market-share-groups-and-locations-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(AD_TYPE_V2),
      new FilterOption(IS_WHOLE_MARKET_V2),
      new FilterOption(SEGMENT_BY),
      new FilterOption(PAGE_V2),
      new FilterOption(PAGE_SIZE_V2)
    ],
    [
      new FilterOption(FILTERING_OPTIONS),
      new FilterOption(TIME_PERIOD),
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const SEGMENTED_SHARE_V2 = 'segmented_share_v2';
const SEGMENTED_SHARE_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Market Share', 'market-share-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(AD_TYPE_V2),
      new FilterOption(IS_WHOLE_MARKET_V2),
      new FilterOption(SEGMENT_BY),
      new FilterOption(PAGE_V2),
      new FilterOption(PAGE_SIZE_V2)
    ],
    [
      new FilterOption(FILTERING_OPTIONS),
      new FilterOption(TIME_PERIOD),
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);

const ST_DETAIL_V2 = 'search_term_detail_v2';
const ST_DETAIL_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Search Term Detail', 'search-term-detail-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(AD_TYPE_V2),
      new FilterOption(IS_WHOLE_MARKET_V2),
      new FilterOption(SEGMENT_BY),
      new FilterOption(PAGE_V2),
      new FilterOption(PAGE_SIZE_V2)
    ],
    [
      new FilterOption(TIME_PERIOD),
      new FilterOption(ORDER_BY, [
        new SelectOption('Search Term', 'search_term'),
        new SelectOption('Competitors', 'competitors'),
        new SelectOption('Estimated Impressions', 'estimated_impressions'),
        new SelectOption('Estimated Clicks', 'estimated_clicks'),
        new SelectOption('Average Position', 'average_position'),
        new SelectOption('Min CPC', 'min_cpc'),
        new SelectOption('Max CPC', 'max_cpc')
      ]),
      new FilterOption(ORDER_DIRECTION),
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const SEGMENTED_ST_DETAIL_V2 = 'segmented_search_term_detail_v2';

const ST_OPPORTUNITIES_V2 = 'search_term_opportunities_v2';
const ST_OPPORTUNITIES_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('All Opportunities', 'search-term-opportunities-v2-1'),
    new MenuOption('Missing Brand Terms', 'search-term-opportunities-v2-2'),
    new MenuOption('New Terms', 'search-term-opportunities-v2-3'),
    new MenuOption('Missing Organic Terms', 'search-term-opportunities-v2-4'),
    new MenuOption('Low Cost Terms', 'search-term-opportunities-v2-5'),
    new MenuOption('Not In Google Ads', 'search-term-opportunities-v2-6'),
    new MenuOption('Underperforming Google Ads', 'search-term-opportunities-v2-7')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(IS_WHOLE_MARKET_V2),
      new FilterOption(PAGE_V2),
      new FilterOption(PAGE_SIZE_V2)
    ],
    [
      new FilterOption(TIME_PERIOD),
      new FilterOption(ORDER_BY, [
        new SelectOption('Search Term', 'search_term'),
        new SelectOption('Estimated Clicks', 'estimated_clicks')
      ]),
      new FilterOption(ORDER_DIRECTION),
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);

const TOP_ADS_V2 = 'top_ads_v2';
const TOP_ADS_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Top Adverts', 'top-ads-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(AD_TYPE_TOP_ADS_V2),
      new FilterOption(IS_WHOLE_MARKET_V2),
      new FilterOption(PAGE_V2),
      new FilterOption(PAGE_SIZE_V2)
    ],
    [
      new FilterOption(TIME_PERIOD),
      new FilterOption(ORDER_BY, [
        new SelectOption('Frequency', 'frequency'),
        new SelectOption('Estimated Impressions', 'estimated_impressions')
      ]),
      new FilterOption(ORDER_DIRECTION),
      new FilterOption(IS_NEW),
      new FilterOption(IS_CURRENT),
      new FilterOption(AD_TEXT),
      new FilterOption(EXCLUDED_AD_TEXT),
      new FilterOption(AD_ID),
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);

const INFRINGEMENTS_V2 = 'infringements_v2';
const INFRINGEMENTS_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Infringement Tracker', 'infringements-tracker-v2'),
    new MenuOption('Trademark Takedown', 'infringements-takedown-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(PAGE_V2),
      new FilterOption(PAGE_SIZE_V2)
    ],
    [
      new FilterOption(ORDER_BY, [
        new SelectOption('Rule Name', 'name'),
        new SelectOption('Search Term', 'search_term'),
        new SelectOption('Date Time', 'date_time')
      ]),
      new FilterOption(ORDER_DIRECTION),
      new FilterOption(RULE_ID_V2),
      new FilterOption(EXCLUDED_RULE_ID_V2)
    ]
  )
);

const TOP_PLAS_V2 = 'top_plas_v2';
const TOP_PLAS_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Google Shopping', 'top-plas-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(IS_WHOLE_MARKET_V2),
      new FilterOption(PAGE_V2),
      new FilterOption(PAGE_SIZE_V2)
    ],
    [
      new FilterOption(TIME_PERIOD),
      new FilterOption(ORDER_BY, [
        new SelectOption('Frequency', 'frequency'),
        new SelectOption('Estimated Impressions', 'estimated_impressions')
      ]),
      new FilterOption(ORDER_DIRECTION),
      new FilterOption(AD_TEXT),
      new FilterOption(EXCLUDED_AD_TEXT),
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS),
      new FilterOption(COMPETITOR_GROUPS),
      new FilterOption(COMPETITORS)
    ]
  )
);
const BRAND_ACTIVATOR_V2 = 'brand_activator_v2';
const BRAND_ACTIVATOR_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('Daily Savings', 'ba-daily-savings-v2'),
    new MenuOption('Activity Log', 'ba-activity-log-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(PAGE_V2),
      new FilterOption(PAGE_SIZE_V2)
    ],
    [
      new FilterOption(SEARCH_TERMS)
    ]
  )
);

const AI_OVERVIEW_V2 = 'ai_overview_v2';
const AI_OVERVIEW_V2_OPTIONS = new DatasetOptions(
  [
    new MenuOption('AI Overview', 'ai-overview-v2'),
    new MenuOption('AI Overview Search Terms', 'ai-overview-search-terms-v2')
  ],
  new FilterOptionsConfig(
    [
      new FilterOption(DEVICE_V2),
      new FilterOption(TERM_TYPE, null, ['ai-overview-v2']),
      new FilterOption(SEGMENT_BY, [
        new SelectOption('Device', 'device')
      ]),
      new FilterOption(PAGE_V2, null, ['ai-overview-v2']),
      new FilterOption(PAGE_SIZE_V2, null, ['ai-overview-v2'])
    ],
    [
      new FilterOption(TIME_PERIOD),
      new FilterOption(ORDER_BY, [
        new SelectOption('Search Term', 'search_term'),
        new SelectOption('Impressions', 'impressions'),
        new SelectOption('Frequency', 'frequency')
      ], ['ai-overview-v2']),
      new FilterOption(ORDER_DIRECTION, null, ['ai-overview-v2']),
      new FilterOption(SEARCH_TERM_GROUPS),
      new FilterOption(SEARCH_TERMS)
    ]
  ),
  true
);
// end: API V2

const VIRTUAL_ENDPOINT_MAPPINGS = {
  // trends (deprecated)
  'share-of-clicks-trend': new EndpointWithFilters('share-of-clicks-trend/all'),
  'share-of-spend-trend': new EndpointWithFilters('share-of-spend-trend/all'),
  'impression-share-trend': new EndpointWithFilters('impression-share-trend/all'),
  'frequency-trend': new EndpointWithFilters('frequency-trend/all'),
  'average-position-trend': new EndpointWithFilters('average-position-trend/all'),
  'average-cpc-trend': new EndpointWithFilters('average-cpc-trend/all'),
  // trends-v2
  'trends-v2': new EndpointWithFilters('market-trends'),
  // market share (deprecated)
  'market-share': new EndpointWithFilters('market-share/all'),
  'market-share-groups-and-locations': new EndpointWithFilters('market-share/groups-and-locations'),
  // market share v2
  'market-share-v2': new EndpointWithFilters('market-share'),
  'market-share-groups-and-locations-v2': new EndpointWithFilters('market-share/groups-and-locations'),
  // search term detail
  'search-term-detail': new EndpointWithFilters('search-term-detail/all'),
  // search term detail v2
  'search-term-detail-v2': new EndpointWithFilters('search-term-detail'),
  // search term opportunities
  'search-term-opportunities-1': new EndpointWithFilters('search-term-opportunities/all'),
  'search-term-opportunities-2': new EndpointWithFilters('search-term-opportunities/all', 'segment=missing_brand_terms', ['device=total']),
  'search-term-opportunities-3': new EndpointWithFilters('search-term-opportunities/all', 'segment=new_terms', ['device=total']),
  'search-term-opportunities-4': new EndpointWithFilters('search-term-opportunities/all', 'segment=missing_organic_terms', ['device=total']),
  'search-term-opportunities-5': new EndpointWithFilters('search-term-opportunities/all', 'segment=low_cost_terms', ['device=total']),
  'search-term-opportunities-6': new EndpointWithFilters('search-term-opportunities/all', 'segment=not_in_adwords_terms', ['device=total']),
  'search-term-opportunities-7': new EndpointWithFilters('search-term-opportunities/all', 'segment=underperforming_adwords_terms', ['device=total']),
  // search term opportunities v2
  'search-term-opportunities-v2-1': new EndpointWithFilters('search-term-opportunities'),
  'search-term-opportunities-v2-2': new EndpointWithFilters('search-term-opportunities', 'opportunities_segment=missing_brand_terms'),
  'search-term-opportunities-v2-3': new EndpointWithFilters('search-term-opportunities', 'opportunities_segment=new_terms'),
  'search-term-opportunities-v2-4': new EndpointWithFilters('search-term-opportunities', 'opportunities_segment=missing_organic_terms'),
  'search-term-opportunities-v2-5': new EndpointWithFilters('search-term-opportunities', 'opportunities_segment=low_cost_terms'),
  'search-term-opportunities-v2-6': new EndpointWithFilters('search-term-opportunities', 'opportunities_segment=not_in_adwords_terms'),
  'search-term-opportunities-v2-7': new EndpointWithFilters('search-term-opportunities', 'opportunities_segment=underperforming_adwords_terms'),
  // top ads
  'top-adverts': new EndpointWithFilters('top-adverts/all'),
  // top ads v2
  'top-ads-v2': new EndpointWithFilters('top-ads'),
  // top pla
  'top-pla': new EndpointWithFilters('google-shopping/v2'),
  // top pla v2
  'top-plas-v2': new EndpointWithFilters('top-plas'),
  // infringements
  'infringement': new EndpointWithFilters('infringement/all', 'type=infringementTracker'),
  // infringements v2
  'infringements-tracker-v2': new EndpointWithFilters('infringements', 'type=infringement_tracker'),
  'infringements-takedown-v2': new EndpointWithFilters('infringements', 'type=trademark_takedown'),
  // brand activator (deprecated)
  'ba-daily-savings': new EndpointWithFilters('brand-activator/daily-savings'),
  'ba-activity-logs': new EndpointWithFilters('brand-activator/activity-logs'),
  // brand activator v2
  'ba-daily-savings-v2': new EndpointWithFilters('brand-activator-daily-savings'),
  'ba-activity-log-v2': new EndpointWithFilters('brand-activator-activity-log'),
  // ai overview v2
  'ai-overview-v2': new EndpointWithFilters('ai-overview'),
  'ai-overview-search-terms-v2': new EndpointWithFilters('ai-overview/search-terms')
};

function getOptionsForDatasetType(datasetType) {
  switch (datasetType) {
    case SHARE:
      return SHARE_OPTIONS;
    case SEGMENTED_SHARE:
      return SHARE_OPTIONS;
    case SHARE_V2:
      return SHARE_V2_OPTIONS;
    case SEGMENTED_SHARE_V2:
      return SEGMENTED_SHARE_V2_OPTIONS;
    case ALL_SHARE:
      return ALL_SHARE_OPTIONS;
    case TREND:
      return TREND_OPTIONS;
    case TREND_V2:
      return TREND_V2_OPTIONS;
    case SEGMENTED_TREND:
      return TREND_OPTIONS;
    case SEGMENTED_TREND_V2:
      return TREND_V2_OPTIONS;
    case ST_DETAIL:
      return SEARCH_TERM_DETAIL_OPTIONS;
    case SEGMENTED_ST_DETAIL:
      return SEARCH_TERM_DETAIL_OPTIONS;
    case ST_DETAIL_V2:
      return ST_DETAIL_V2_OPTIONS;
    case SEGMENTED_ST_DETAIL_V2:
      return ST_DETAIL_V2_OPTIONS;
    case TOP_ADS:
      return TOP_ADS_OPTIONS;
    case TOP_PLAS:
      return TOP_PLAS_OPTIONS;
    case TOP_PLAS_V2:
      return TOP_PLAS_V2_OPTIONS;
    case ST_OPPORTUNITIES:
      return SEARCH_TERM_OPPORTUNITIES_OPTIONS;
    case ST_OPPORTUNITIES_V2:
      return ST_OPPORTUNITIES_V2_OPTIONS;
    case TOP_ADS_V2:
      return TOP_ADS_V2_OPTIONS;
    case INFRINGEMENTS:
      return INFRINGEMENTS_OPTIONS;
    case INFRINGEMENTS_V2:
      return INFRINGEMENTS_V2_OPTIONS;
    case BRAND_ACTIVATOR:
      return BRAND_ACTIVATOR_OPTIONS;
    case BRAND_ACTIVATOR_V2:
      return BRAND_ACTIVATOR_V2_OPTIONS;
    case AI_OVERVIEW_V2:
      return AI_OVERVIEW_V2_OPTIONS;
    default:
      cc.newUserError()
        .setText('Please choose a valid dataset type.')
        .throwException();
  }
}

function getEndpointWithFilters(virtualEndpoint) {
  return VIRTUAL_ENDPOINT_MAPPINGS[virtualEndpoint] || new EndpointWithFilters(virtualEndpoint);
}

function isSegmentedDataset(datasetType) {
  return [SEGMENTED_TREND, SEGMENTED_TREND_V2, SEGMENTED_SHARE, SEGMENTED_SHARE_V2, SEGMENTED_ST_DETAIL, SEGMENTED_ST_DETAIL_V2].includes(datasetType);
}

function isV2ApiDataset(datasetType) {
  return [TREND_V2, SEGMENTED_TREND_V2, SHARE_V2, SEGMENTED_SHARE_V2, ST_DETAIL_V2, SEGMENTED_ST_DETAIL_V2, ST_OPPORTUNITIES_V2, TOP_ADS_V2, INFRINGEMENTS_V2, TOP_PLAS_V2, BRAND_ACTIVATOR_V2, AI_OVERVIEW_V2].includes(datasetType);
}
