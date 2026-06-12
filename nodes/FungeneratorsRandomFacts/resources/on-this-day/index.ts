import type { INodeProperties } from 'n8n-workflow';

export const onThisDayDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					]
				}
			},
			"options": [
				{
					"name": "GET Fact Onthisday Born",
					"value": "GET Fact Onthisday Born",
					"action": "GET Fact Onthisday Born",
					"description": "Returns a random ( famous/ relatively famous ) person born on a given day and month",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/onthisday/born"
						}
					}
				},
				{
					"name": "GET Fact Onthisday Died",
					"value": "GET Fact Onthisday Died",
					"action": "GET Fact Onthisday Died",
					"description": "Returns a random ( famous/ relatively famous ) person died on a given day and month",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/onthisday/died"
						}
					}
				},
				{
					"name": "GET Fact Onthisday Event",
					"value": "GET Fact Onthisday Event",
					"action": "GET Fact Onthisday Event",
					"description": "Returns a random ( famous/ relatively famous ) historic event on a given day and month",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/onthisday/event"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /fact/onthisday/born",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Born"
					]
				}
			}
		},
		{
			"displayName": "Month",
			"name": "month",
			"description": "Optional month (1-12). Defaults to current month",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "month",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Born"
					]
				}
			}
		},
		{
			"displayName": "Day",
			"name": "day",
			"description": "Optional day of the month (1- 28/30/31 based on the month). Defaults to current day of the month.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "day",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Born"
					]
				}
			}
		},
		{
			"displayName": "X Fungenerators API Secret (Header)",
			"name": "security_x_fungenerators_api_secret",
			"type": "string",
			"default": "",
			"description": "API key for X-Fungenerators-Api-Secret (header: X-Fungenerators-Api-Secret)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Fungenerators-Api-Secret": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Born"
					]
				}
			}
		},
		{
			"displayName": "GET /fact/onthisday/died",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Died"
					]
				}
			}
		},
		{
			"displayName": "Month",
			"name": "month",
			"description": "Optional month (1-12). Defaults to current month",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "month",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Died"
					]
				}
			}
		},
		{
			"displayName": "Day",
			"name": "day",
			"description": "Optional day of the month (1- 28/30/31 based on the month). Defaults to current day of the month.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "day",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Died"
					]
				}
			}
		},
		{
			"displayName": "X Fungenerators API Secret (Header)",
			"name": "security_x_fungenerators_api_secret",
			"type": "string",
			"default": "",
			"description": "API key for X-Fungenerators-Api-Secret (header: X-Fungenerators-Api-Secret)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Fungenerators-Api-Secret": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Died"
					]
				}
			}
		},
		{
			"displayName": "GET /fact/onthisday/event",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Event"
					]
				}
			}
		},
		{
			"displayName": "Month",
			"name": "month",
			"description": "Optional month (1-12). Defaults to current month",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "month",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Event"
					]
				}
			}
		},
		{
			"displayName": "Day",
			"name": "day",
			"description": "Optional day of the month (1- 28/30/31 based on the month). Defaults to current day of the month.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "day",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Event"
					]
				}
			}
		},
		{
			"displayName": "X Fungenerators API Secret (Header)",
			"name": "security_x_fungenerators_api_secret",
			"type": "string",
			"default": "",
			"description": "API key for X-Fungenerators-Api-Secret (header: X-Fungenerators-Api-Secret)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-Fungenerators-Api-Secret": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"On This Day"
					],
					"operation": [
						"GET Fact Onthisday Event"
					]
				}
			}
		},
];
