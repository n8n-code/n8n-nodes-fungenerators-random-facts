import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class FungeneratorsRandomFactsApi implements ICredentialType {
        name = 'N8nDevFungeneratorsRandomFactsApi';

        displayName = 'Fungenerators Random Facts API';

        icon: Icon = { light: 'file:../nodes/FungeneratorsRandomFacts/fungenerators-random-facts.svg', dark: 'file:../nodes/FungeneratorsRandomFacts/fungenerators-random-facts.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.fungenerators.com',
                        required: true,
                        placeholder: 'https://api.fungenerators.com',
                        description: 'The base URL of your Fungenerators Random Facts API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-Fungenerators-Api-Secret': '={{$credentials.apiKey}}',
                        },
                },
        };


}
