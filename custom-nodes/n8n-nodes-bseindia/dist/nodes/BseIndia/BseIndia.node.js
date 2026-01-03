"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BseIndia = void 0;
class BseIndia {
    constructor() {
        this.description = {
            displayName: 'BSE India',
            name: 'bseIndia',
            icon: 'fa:chart-line',
            group: ['transform'],
            version: 1,
            description: 'Fetch Corporate Actions from BSE India',
            defaults: {
                name: 'BSE India',
            },
            inputs: ['main'],
            outputs: ['main'],
            properties: [
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        {
                            name: 'Corporate Actions',
                            value: 'corporateActions',
                        },
                    ],
                    default: 'corporateActions',
                },
                {
                    displayName: 'Purpose',
                    name: 'purpose',
                    type: 'options',
                    options: [
                        { name: 'Dividend', value: 'P9' },
                        { name: 'Board Meeting', value: 'P18' },
                        { name: 'Bonus', value: 'P2' },
                        { name: 'Split', value: 'P3' },
                        { name: 'Rights', value: 'P4' },
                        { name: 'Result', value: 'P13' },
                        { name: 'All', value: 'ALL' },
                    ],
                    default: 'P9',
                    displayOptions: {
                        show: {
                            operation: [
                                'corporateActions',
                            ],
                        },
                    },
                },
                {
                    displayName: 'Date Range',
                    name: 'dateRange',
                    type: 'options',
                    options: [
                        { name: 'Today', value: 'today' },
                        { name: 'This Week', value: 'thisWeek' },
                        { name: 'Custom', value: 'custom' },
                        { name: 'Next 30 Days', value: 'next30Days' },
                    ],
                    default: 'today',
                    displayOptions: {
                        show: {
                            operation: [
                                'corporateActions',
                            ],
                        },
                    },
                },
                {
                    displayName: 'From Date',
                    name: 'fromDate',
                    type: 'dateTime',
                    default: '',
                    displayOptions: {
                        show: {
                            dateRange: [
                                'custom',
                            ],
                        },
                    },
                    description: 'Start date for the search',
                },
                {
                    displayName: 'To Date',
                    name: 'toDate',
                    type: 'dateTime',
                    default: '',
                    displayOptions: {
                        show: {
                            dateRange: [
                                'custom',
                            ],
                        },
                    },
                    description: 'End date for the search',
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        const length = items.length;
        for (let i = 0; i < length; i++) {
            const purpose = this.getNodeParameter('purpose', i);
            const dateRange = this.getNodeParameter('dateRange', i);
            let fDateStr = '';
            let tDateStr = '';
            const now = new Date();
            const formatDate = (date) => {
                const y = date.getFullYear();
                const m = String(date.getMonth() + 1).padStart(2, '0');
                const d = String(date.getDate()).padStart(2, '0');
                return `${y}${m}${d}`;
            };
            if (dateRange === 'today') {
                fDateStr = formatDate(now);
                const endOfYear = new Date(now.getFullYear(), 11, 31);
                tDateStr = formatDate(endOfYear);
            }
            else if (dateRange === 'next30Days') {
                fDateStr = formatDate(now);
                const future = new Date();
                future.setDate(future.getDate() + 30);
                tDateStr = formatDate(future);
            }
            else if (dateRange === 'thisWeek') {
                fDateStr = formatDate(now);
                const future = new Date();
                future.setDate(future.getDate() + 7);
                tDateStr = formatDate(future);
            }
            else if (dateRange === 'custom') {
                const fDateInput = this.getNodeParameter('fromDate', i);
                const tDateInput = this.getNodeParameter('toDate', i);
                fDateStr = formatDate(new Date(fDateInput));
                tDateStr = formatDate(new Date(tDateInput));
            }
            const qs = {
                Fdate: fDateStr,
                TDate: tDateStr,
                Purposecode: purpose,
                ddlcategorys: 'E',
                segment: '0',
                strSearch: 'S',
            };
            const options = {
                headers: {
                    'Referer': 'https://www.bseindia.com/',
                    'User-Agent': 'Mozilla/5.0',
                },
                method: 'GET',
                uri: 'https://api.bseindia.com/BseIndiaAPI/api/DefaultData/w',
                qs,
                json: true,
            };
            try {
                const responseData = await this.helpers.request(options);
                const table = responseData.Table || [];
                if (Array.isArray(table)) {
                    table.forEach((item) => {
                        returnData.push({ json: item });
                    });
                }
                else {
                    returnData.push({ json: responseData });
                }
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({ json: { error: error.message } });
                    continue;
                }
                throw error;
            }
        }
        return [returnData];
    }
}
exports.BseIndia = BseIndia;
