import {
    ICredentialType,
    INodeProperties,
} from 'n8n-workflow';

export class PDOKApi implements ICredentialType {
    name = 'pdokApi';
    displayName = 'PDOK API';
    documentationUrl = 'https://api.pdok.nl/bzk/locatieserver/search/v3_1/ui/';
    properties: INodeProperties[] = [
        {
            displayName: 'Environment',
            name: 'environment',
            type: 'options',
            options: [
                {
                    name: 'Production',
                    value: 'https://api.pdok.nl/bzk/locatieserver/search/v3_1',
                },
            ],
            default: 'https://api.pdok.nl/bzk/locatieserver/search/v3_1',
            required: true,
            description: 'This API has support for multiple environments. Each environment has one or more base URIs defined. Use Production for Production Server and Sandbox for Non-Production Server (Sandbox environment for testing)',
        },
    ];
}