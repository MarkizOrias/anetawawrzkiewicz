'use client';

import { useEffect } from 'react';
import '@mcp-b/global';

export function WebMCPProvider() {
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('modelContext' in navigator)) {
      return;
    }

    const mc = (navigator as any).modelContext;

    mc.registerTool({
      name: 'search_portfolio',
      description:
        'Search the hair stylist portfolio by style, color, or technique. Returns matching gallery items with images and descriptions.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Search term, e.g. "balayage", "blond", "krótkie włosy"',
          },
          technique: {
            type: 'string',
            enum: ['balayage', 'koloryzacja', 'strzyżenie', 'ślubne', 'pielęgnacja', 'all'],
            description: 'Filter by technique',
          },
        },
        required: ['query'],
      },
      execute: async (params: { query: string; technique?: string }) => {
        const res = await fetch(
          `/api/portfolio/search?q=${encodeURIComponent(params.query)}&technique=${params.technique || 'all'}`,
        );
        return await res.json();
      },
    });

    mc.registerTool({
      name: 'get_pricing',
      description:
        'Get current pricing for hair styling services at Aneta W. salon. Prices in PLN.',
      inputSchema: {
        type: 'object',
        properties: {
          service: {
            type: 'string',
            description: 'Service name, e.g. "balayage", "strzyżenie damskie"',
          },
        },
      },
      execute: async (params: { service?: string }) => {
        const res = await fetch(
          `/api/pricing${params.service ? `?service=${encodeURIComponent(params.service)}` : ''}`,
        );
        return await res.json();
      },
    });

    mc.registerTool({
      name: 'check_availability',
      description:
        'Check available appointment slots for hair styling at Aneta W. salon in Poland.',
      inputSchema: {
        type: 'object',
        properties: {
          date: { type: 'string', description: 'Date in YYYY-MM-DD format' },
          service: { type: 'string', description: 'Service type' },
        },
        required: ['date'],
      },
      execute: async () => {
        return {
          message:
            'Aby sprawdzić dostępność terminu, prosimy o kontakt telefoniczny lub wypełnienie formularza na stronie /kontakt.',
          phone: '+48 XXX XXX XXX',
          contactUrl: '/kontakt',
        };
      },
    });
  }, []);

  return null;
}
