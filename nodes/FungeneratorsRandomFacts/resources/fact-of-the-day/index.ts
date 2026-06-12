import type { INodeProperties } from 'n8n-workflow';

export const factOfTheDayDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Fact Of The Day"
					]
				}
			},
			"options": [
				{
					"name": "GET Fact Fod",
					"value": "GET Fact Fod",
					"action": "GET Fact Fod",
					"description": "Get fact of the day for the given category.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/fod"
						}
					}
				},
				{
					"name": "GET Fact Fod Categories",
					"value": "GET Fact Fod Categories",
					"action": "GET Fact Fod Categories",
					"description": "Get the list of supported fact of the day categories.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/fod/categories"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /fact/fod",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fact Of The Day"
					],
					"operation": [
						"GET Fact Fod"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "Category to get the fact of the day from. Must be one from the list returned from /fact/fod/categories",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fact Of The Day"
					],
					"operation": [
						"GET Fact Fod"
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
						"Fact Of The Day"
					],
					"operation": [
						"GET Fact Fod"
					]
				}
			}
		},
		{
			"displayName": "GET /fact/fod/categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fact Of The Day"
					],
					"operation": [
						"GET Fact Fod Categories"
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
						"Fact Of The Day"
					],
					"operation": [
						"GET Fact Fod Categories"
					]
				}
			}
		},
];
