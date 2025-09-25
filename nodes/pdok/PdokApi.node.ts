import {INodeType, INodeTypeDescription} from 'n8n-workflow';
import {N8NPropertiesBuilder, N8NPropertiesBuilderConfig} from '@devlikeapro/n8n-openapi-node';
import * as doc from './openapi.json'; // <=== Your OpenAPI v3 spec

const config: N8NPropertiesBuilderConfig = {}
const parser = new N8NPropertiesBuilder(doc, config);
const properties = parser.build()

export class PDOKApi implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'PDOK API',
    name: 'pdokApi',
    icon: 'file:pdok.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
    description: 'Interact with PDOK API',
    documentationUrl: 'https://api.pdok.nl/bzk/locatieserver/search/v3_1/ui/',
    defaults: {
      name: 'PDOK API',
    },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [
      {
        name: 'kpnWbaRestApi',
        required: false,
      },
    ],
    requestDefaults: {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      baseURL: '={{$credentials.url}}',
    },
    properties: properties, // <==== HERE
  };
}