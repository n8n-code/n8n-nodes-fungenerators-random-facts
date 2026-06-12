import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { factOfTheDayDescription } from './resources/fact-of-the-day';
import { numberFactsDescription } from './resources/number-facts';
import { randomFactsDescription } from './resources/random-facts';
import { onThisDayDescription } from './resources/on-this-day';
import { privateFactsDescription } from './resources/private-facts';

export class FungeneratorsRandomFacts implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Fungenerators Random Facts',
                name: 'N8nDevFungeneratorsRandomFacts',
                icon: { light: 'file:./fungenerators-random-facts.svg', dark: 'file:./fungenerators-random-facts.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Facts API: REST, JSON/XML/JSONP, on-this-day, random, keyword search.',
                defaults: { name: 'Fungenerators Random Facts' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevFungeneratorsRandomFactsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Fact Of The Day",
					"value": "Fact Of The Day",
					"description": "Get fact of the day on various categories. This is refreshed daily."
				},
				{
					"name": "Number Facts",
					"value": "Number Facts",
					"description": "Get a random interesting fact about a number."
				},
				{
					"name": "Random Facts",
					"value": "Random Facts",
					"description": "Get random facts based on category and other criteria."
				},
				{
					"name": "On This Day",
					"value": "On This Day",
					"description": "On this day historical events for birth, death and other events."
				},
				{
					"name": "Private Facts",
					"value": "Private Facts",
					"description": "Store and manage your own Facts online"
				}
			],
			"default": ""
		},
		...factOfTheDayDescription,
		...numberFactsDescription,
		...randomFactsDescription,
		...onThisDayDescription,
		...privateFactsDescription
                ],
        };
}
