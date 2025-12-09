import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { driftClient } from '../services/drift-client.js';

export function registerFactsTools(server: McpServer): void {
  server.registerTool(
    'driftos_get_facts',
    {
      title: 'Get Branch Facts',
      description: `Get extracted facts from a specific branch.

Args:
  - branch_id (string): The branch ID to get facts for

Returns:
  [{ "key": string, "value": string, "confidence": number }]`,
      inputSchema: z.object({
        branch_id: z.string().min(1).describe('Branch ID to get facts for'),
      }).strict(),
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (params) => {
      try {
        const result = await driftClient.getFacts(params.branch_id);

        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return {
          content: [
            {
              type: 'text' as const,
              text: `Error getting facts: ${message}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.registerTool(
    'driftos_extract_facts',
    {
      title: 'Extract Facts from Branch',
      description: `Trigger fact extraction for a branch. Use when you want to explicitly extract facts from the current conversation state.

Args:
  - branch_id (string): The branch ID to extract facts from

Returns:
  { "facts": [{ "key": string, "value": string }] }`,
      inputSchema: z.object({
        branch_id: z.string().min(1).describe('Branch ID to extract facts from'),
      }).strict(),
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async (params) => {
      try {
        const result = await driftClient.extractFacts(params.branch_id);

        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return {
          content: [
            {
              type: 'text' as const,
              text: `Error extracting facts: ${message}`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}
