import type { INodeProperties } from 'n8n-workflow';

export const numberFactsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Number Facts"
					]
				}
			},
			"options": [
				{
					"name": "GET Fact Numbers",
					"value": "GET Fact Numbers",
					"action": "GET Fact Numbers",
					"description": "Get a random fact about a number",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/numbers"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /fact/numbers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Number Facts"
					],
					"operation": [
						"GET Fact Numbers"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "Number value",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Number Facts"
					],
					"operation": [
						"GET Fact Numbers"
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
						"Number Facts"
					],
					"operation": [
						"GET Fact Numbers"
					]
				}
			}
		},
];
