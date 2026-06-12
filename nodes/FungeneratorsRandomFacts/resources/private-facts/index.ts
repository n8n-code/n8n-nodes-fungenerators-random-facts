import type { INodeProperties } from 'n8n-workflow';

export const privateFactsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Private Facts"
					]
				}
			},
			"options": [
				{
					"name": "DELETE Fact",
					"value": "DELETE Fact",
					"action": "DELETE Fact",
					"description": "Delete a Fact entry identified by the id.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/fact"
						}
					}
				},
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
					"name": "PUT Fact",
					"value": "PUT Fact",
					"action": "PUT Fact",
					"description": "Add a Fact entry to the database (private collection).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/fact"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /fact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Private Facts"
					],
					"operation": [
						"DELETE Fact"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Fact ID",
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
						"Private Facts"
					],
					"operation": [
						"DELETE Fact"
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
						"Private Facts"
					],
					"operation": [
						"DELETE Fact"
					]
				}
			}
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
						"Private Facts"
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
						"Private Facts"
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
						"Private Facts"
					],
					"operation": [
						"GET Fact"
					]
				}
			}
		},
		{
			"displayName": "PUT /fact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Private Facts"
					],
					"operation": [
						"PUT Fact"
					]
				}
			}
		},
		{
			"displayName": "Fact",
			"name": "fact",
			"required": true,
			"description": "Fact Text",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fact",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Facts"
					],
					"operation": [
						"PUT Fact"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"required": true,
			"description": "Category of the fact",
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
						"Private Facts"
					],
					"operation": [
						"PUT Fact"
					]
				}
			}
		},
		{
			"displayName": "Subcategory",
			"name": "subcategory",
			"required": true,
			"description": "Sub Category of the fact",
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
						"Private Facts"
					],
					"operation": [
						"PUT Fact"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"required": true,
			"description": "Tags",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Facts"
					],
					"operation": [
						"PUT Fact"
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
						"Private Facts"
					],
					"operation": [
						"PUT Fact"
					]
				}
			}
		},
];
