import type { INodeProperties } from 'n8n-workflow';

export const TimebucketpDescription: INodeProperties[] = [
  {
    displayName: 'Input CSV File Path',
    name: 'inputPath',
    type: 'string',
    required: true,
    default: '',
    description: 'Path to input CSV file on disk or host filesystem',
    displayOptions: {
      show: {
        operation: ['timebucketp'],
      },
    },
  },

  {
    displayName: 'Output File Path',
    name: 'outputPath',
    type: 'string',
    default: '',
    description: 'Optional path to write output file directly to disk (if omitted, results are returned in node output)',
    displayOptions: {
      show: {
        operation: ['timebucketp'],
      },
    },
  },
  {
    displayName: 'Additional Flags',
    name: 'additionalArgs',
    type: 'string',
    default: '',
    description: 'Additional raw command line arguments to pass to qsv timebucketp [⚠️ High memory operation.] (Docs: https://github.com/dathere/qsv/blob/master/docs/help/timebucketp.md)',
    displayOptions: {
      show: {
        operation: ['timebucketp'],
      },
    },
  },
  {
    displayName: 'Options',
    name: 'options',
    type: 'collection',
    placeholder: 'Add Option',
    default: {},
    displayOptions: {
      show: {
        operation: ['timebucketp'],
      },
    },
    options: [
    {
      displayName: 'Agg',
      name: 'agg',
      type: 'string',
      default: 'len',
      description: 'Comma-separated aggregations, as func:column pairs, e.g. sum:sales,mean:temp. The functions are: first, last, sum, min, max, mean, median, quantile@<p> (alias q@<p>, p in [0, 1]), len. Each is output as <column>_<func>, e.g. sales_sum, or temp_quantile_0.95 for quantile@0.95. len takes no column: it counts the rows in each window and is output as "count".',
    },
    {
      displayName: 'Boundaries',
      name: 'boundaries',
      type: 'boolean',
      default: false,
      description: 'Add _lower_boundary and _upper_boundary columns before the index column. Window mode only.',
    },
    {
      displayName: 'By',
      name: 'by',
      type: 'string',
      default: '',
      description: 'Also group by these columns (comma-separated). Windows are computed separately for each group.',
    },
    {
      displayName: 'Closed',
      name: 'closed',
      type: 'string',
      default: '',
      description: 'Which window boundaries are inclusive: left, right, both or none. Defaults to left in window mode and to right in rolling mode.',
    },
    {
      displayName: 'Date Format',
      name: 'dateFormat',
      type: 'string',
      default: '',
      description: 'The strptime format of a text --index column, e.g. %m/%d/%Y or "%d.%m.%Y %H:%M". Without time fields the index is read as dates, otherwise as datetimes.',
    },
    {
      displayName: 'Decimal Comma',
      name: 'decimalComma',
      type: 'boolean',
      default: false,
      description: 'Use comma as decimal separator when READING the input. Note that you will need to specify an alternate --delimiter.',
    },
    {
      displayName: 'Delimiter',
      name: 'delimiter',
      type: 'string',
      default: '',
      description: 'The field delimiter for reading/writing CSV data. Must be a single character. If not set, QSV_DEFAULT_DELIMITER is used, else \',\'. A .tsv/.tab (tab) or .ssv (semicolon) extension on the input or --output file sets that file\'s delimiter. (default: ,)',
    },
    {
      displayName: 'Every',
      name: 'every',
      type: 'string',
      default: '',
      description: 'Start a new window at this interval. Required in window mode.',
    },
    {
      displayName: 'Fill Gaps',
      name: 'fillGaps',
      type: 'boolean',
      default: false,
      description: 'Also emit the empty windows between each group\'s first and last window: count, sum and len are 0 there, and every other aggregation is empty. Window mode only. Requires the default left labels, and cannot be combined with --start-by datapoint or --boundaries.',
    },
    {
      displayName: 'Ignore Errors',
      name: 'ignoreErrors',
      type: 'boolean',
      default: false,
      description: 'Read CSV values that can\'t be parsed as their column\'s type as empty (null) instead of failing. Their rows are kept. This does not relax the index: its values must still parse as dates (or integers), with none empty.',
    },
    {
      displayName: 'Index',
      name: 'index',
      type: 'string',
      default: '',
      description: 'The date, datetime or integer column that defines the windows. Required. The output keeps its name.',
    },
    {
      displayName: 'Infer Len',
      name: 'inferLen',
      type: 'number',
      default: 10000,
      description: 'Number of rows to scan when inferring the schema. Set to 0 to scan the entire file.',
    },
    {
      displayName: 'Label',
      name: 'label',
      type: 'string',
      default: '',
      description: 'The value written to the index column for each window. Window mode only. One of: * left - the window\'s start (the default) * right - the window\'s end * datapoint - the window\'s first index value',
    },
    {
      displayName: 'Offset',
      name: 'offset',
      type: 'string',
      default: '',
      description: 'Shift the window boundaries by this duration. Defaults to 0 in window mode, and to minus --period in rolling mode (a look-back window).',
    },
    {
      displayName: 'Period',
      name: 'period',
      type: 'string',
      default: '',
      description: 'The length of each window. Defaults to --every in window mode. Required in rolling mode.',
    },
    {
      displayName: 'Rolling',
      name: 'rolling',
      type: 'boolean',
      default: false,
      description: 'Use rolling mode (see above).',
    },
    {
      displayName: 'Sorted',
      name: 'sorted',
      type: 'boolean',
      default: false,
      description: 'The input is already sorted by --index, within each group when using --by, so skip timebucketp\'s sort. Unsorted input is then an error, never a wrong result.',
    },
    {
      displayName: 'Start By',
      name: 'startBy',
      type: 'string',
      default: '',
      description: 'Where the first window starts, in window mode only. One of: * window - the --every boundary at or before the first index value (the default) * datapoint - the first index value itself * monday ... sunday - that weekday (weekly --every)',
    },
    ],
  },
];
