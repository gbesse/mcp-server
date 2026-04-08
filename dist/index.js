#!/usr/bin/env node
/**
 * APEX MCP Server
 *
 * Model Context Protocol server for APEX regulatory intelligence platform.
 * Provides AI agents with tools to search regulatory publications, create monitoring topics,
 * and generate compliance briefs.
 */
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
// Configuration
const APEX_API_BASE = process.env.APEX_API_BASE || 'http://127.0.0.1:3100/api';
const APEX_API_KEY = process.env.APEX_API_KEY || '';
// Tool definitions
const TOOLS = [
    {
        name: 'apex_search',
        description: 'Search regulatory publications and compliance updates from European sources (RGPD, ISO27001, etc.)',
        inputSchema: {
            type: 'object',
            properties: {
                query: {
                    type: 'string',
                    description: 'Search terms (e.g., "RGPD artificial intelligence")'
                },
                topics: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Topic IDs to filter by'
                },
                from: {
                    type: 'string',
                    description: 'Start date (ISO 8601 format)'
                },
                to: {
                    type: 'string',
                    description: 'End date (ISO 8601 format)'
                },
                limit: {
                    type: 'number',
                    description: 'Maximum results (default: 20)'
                }
            }
        }
    },
    {
        name: 'apex_create_topic',
        description: 'Create a new monitoring topic for regulatory intelligence tracking',
        inputSchema: {
            type: 'object',
            properties: {
                name: {
                    type: 'string',
                    description: 'Topic name (e.g., "AI_REGULATION")'
                },
                keywords: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Keywords to monitor'
                }
            },
            required: ['name', 'keywords']
        }
    },
    {
        name: 'apex_list_topics',
        description: 'List all available monitoring topics',
        inputSchema: {
            type: 'object',
            properties: {
                active: {
                    type: 'boolean',
                    description: 'Filter by active status'
                }
            }
        }
    },
    {
        name: 'apex_create_follow',
        description: 'Create a monitoring follow with notifications for regulatory updates',
        inputSchema: {
            type: 'object',
            properties: {
                topics: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Topic IDs to follow'
                },
                frequency: {
                    type: 'string',
                    enum: ['realtime', 'daily', 'weekly'],
                    description: 'Notification frequency'
                },
                channels: {
                    type: 'array',
                    items: { type: 'string', enum: ['email', 'slack', 'webhook'] },
                    description: 'Notification channels'
                }
            },
            required: ['topics']
        }
    },
    {
        name: 'apex_generate_brief',
        description: 'Generate a compliance brief summarizing recent regulatory publications',
        inputSchema: {
            type: 'object',
            properties: {
                period: {
                    type: 'string',
                    enum: ['daily', 'weekly', 'custom'],
                    description: 'Brief period'
                },
                topics: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Topic IDs to include'
                },
                format: {
                    type: 'string',
                    enum: ['markdown', 'json', 'html'],
                    description: 'Output format'
                }
            }
        }
    }
];
// Tool handlers
async function handleToolCall(name, args) {
    console.error(`[APEX MCP] Calling tool: ${name}`);
    // NOTE: These are stub implementations
    // In production, these would call the actual APEX API endpoints
    // For partnership demos, platforms can integrate directly with the API
    switch (name) {
        case 'apex_search': {
            // Stub response - would call GET /api/search in production
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            publications: [
                                {
                                    title: "RGPD: Nouvelles lignes directrices sur l'IA",
                                    source: "CNIL",
                                    date: "2026-04-01",
                                    summary: "La CNIL publie de nouvelles recommandations sur l'utilisation de l'IA dans le respect du RGPD."
                                },
                                {
                                    title: "AI Act européen: Calendrier de mise en œuvre",
                                    source: "Journal Officiel UE",
                                    date: "2026-03-28",
                                    summary: "Publication du calendrier officiel pour la mise en œuvre de l'AI Act."
                                }
                            ],
                            total: 2,
                            note: "This is a demo response. Connect to production APEX API for live data."
                        }, null, 2)
                    }
                ]
            };
        }
        case 'apex_create_topic': {
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            id: 'topic_demo_123',
                            name: args.name,
                            keywords: args.keywords,
                            status: 'active',
                            note: "Demo topic created. Connect to production API for persistence."
                        }, null, 2)
                    }
                ]
            };
        }
        case 'apex_list_topics': {
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            topics: [
                                { id: 'top1', name: 'RGPD', keywordCount: 15 },
                                { id: 'top2', name: 'ISO27001', keywordCount: 23 },
                                { id: 'top3', name: 'AI_REGULATION', keywordCount: 12 },
                                { id: 'top4', name: 'CYBERSECURITY', keywordCount: 18 }
                            ],
                            note: "Demo topics. Connect to production API for your actual topics."
                        }, null, 2)
                    }
                ]
            };
        }
        case 'apex_create_follow': {
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            id: 'follow_demo_456',
                            topics: args.topics,
                            frequency: args.frequency || 'daily',
                            channels: args.channels || ['email'],
                            status: 'active',
                            note: "Demo follow created. Connect to production API for real notifications."
                        }, null, 2)
                    }
                ]
            };
        }
        case 'apex_generate_brief': {
            return {
                content: [
                    {
                        type: 'text',
                        text: `# Brief Réglementaire - ${args.period || 'weekly'}

## Résumé Exécutif
Ce brief contient les dernières évolutions réglementaires pour les TPE/PME françaises.

## Publications Récentes

### RGPD et Protection des Données
- CNIL: Nouvelles lignes directrices sur l'IA générative
- Conseil Européen: Adoption du texte final de l'AI Act

### Cybersécurité
- ANSSI: Recommandations pour la sécurisation des systèmes d'IA
- NIS2: Calendrier de transposition en droit français

## Actions Recommandées
1. Réviser vos politiques de confidentialité pour l'IA
2. Documenter les usages de l'IA générative
3. Former les équipes aux nouveaux obligations

---
*Généré par APEX MCP Server - Connectez-vous à l'API production pour des données en temps réel.*`
                    }
                ]
            };
        }
        default:
            throw new Error(`Unknown tool: ${name}`);
    }
}
// Create and start server
async function main() {
    console.error('[APEX MCP] Starting server...');
    const server = new Server({
        name: 'apex-mcp-server',
        version: '0.1.0',
    }, {
        capabilities: {
            tools: {},
        },
    });
    // Handle tool list request
    server.setRequestHandler(ListToolsRequestSchema, async () => {
        console.error('[APEX MCP] Listing tools');
        return { tools: TOOLS };
    });
    // Handle tool call request
    server.setRequestHandler(CallToolRequestSchema, async (request) => {
        try {
            const { name, arguments: args } = request.params;
            return await handleToolCall(name, args || {});
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            console.error(`[APEX MCP] Error: ${errorMessage}`);
            return {
                content: [
                    {
                        type: 'text',
                        text: `Error: ${errorMessage}`
                    }
                ],
                isError: true
            };
        }
    });
    // Start server with stdio transport
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('[APEX MCP] Server ready');
}
main().catch((error) => {
    console.error('[APEX MCP] Fatal error:', error instanceof Error ? error.message : error);
    process.exit(1);
});
