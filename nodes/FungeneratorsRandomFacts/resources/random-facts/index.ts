import type { INodeProperties } from 'n8n-workflow';

export const randomFactsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					]
				}
			},
			"options": [
				{
					"name": "GET Fact",
					"value": "GET Fact",
					"action": "GET Fact",
					"description": "Get a Fact belonging to the id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact"
						}
					}
				},
				{
					"name": "GET Fact Categories",
					"value": "GET Fact Categories",
					"action": "GET Fact Categories",
					"description": "Get a random Fact.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/categories"
						}
					}
				},
				{
					"name": "GET Fact Random",
					"value": "GET Fact Random",
					"action": "GET Fact Random",
					"description": "Get a random Fact for a given category(optional) and subcategory(optional).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/random"
						}
					}
				},
				{
					"name": "GET Fact Search",
					"value": "GET Fact Search",
					"action": "GET Fact Search",
					"description": "Search for random Fact which has the text in the query, for a given category(optional) and subcategory(optional).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fact/search"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /fact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "ID of the fact to fetch",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact"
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
						"Random Facts"
					],
					"operation": [
						"GET Fact"
					]
				}
			}
		},
		{
			"displayName": "GET /fact/categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact Categories"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"description": "start",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact Categories"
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
						"Random Facts"
					],
					"operation": [
						"GET Fact Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /fact/random",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact Random"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "Category to get the fact from",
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
						"Random Facts"
					],
					"operation": [
						"GET Fact Random"
					]
				}
			}
		},
		{
			"displayName": "Subcategory",
			"name": "subcategory",
			"description": "Sub Category to get the fact from",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "subcategory",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact Random"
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
						"Random Facts"
					],
					"operation": [
						"GET Fact Random"
					]
				}
			}
		},
		{
			"displayName": "GET /fact/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact Search"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Text to search for in the facts",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact Search"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "Category to get the fact from",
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
						"Random Facts"
					],
					"operation": [
						"GET Fact Search"
					]
				}
			}
		},
		{
			"displayName": "Subcategory",
			"name": "subcategory",
			"description": "Sub Category to get the fact from",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "subcategory",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Random Facts"
					],
					"operation": [
						"GET Fact Search"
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
						"Random Facts"
					],
					"operation": [
						"GET Fact Search"
					]
				}
			}
		},
];
