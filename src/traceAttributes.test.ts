import { describe, it, expect } from 'vitest';
import { normalizeTraceAttributes } from './traceAttributes.js';

describe('normalizeTraceAttributes', () => {
  it('returns null for null input', () => {
    expect(normalizeTraceAttributes(null as any)).toBeNull();
  });

  it('returns null for undefined input', () => {
    expect(normalizeTraceAttributes(undefined as any)).toBeNull();
  });

  it('normalizes raw trace attributes with matched_point', () => {
    const raw = {
      matched_point: { lat: 4.0511, lon: 9.7679 },
      confidence: 0.85,
      distance_from_trace: 12.5,
      edge: {
        name: 'Rue de la République',
        speed_limit: 50,
        id: 'edge_123',
      },
      metadata: {
        valhalla_tile_hash: 'abc123',
        valhalla_version: '3.2.0',
      },
    };

    const result = normalizeTraceAttributes(raw);
    expect(result).not.toBeNull();
    expect(result?.matched_point).toEqual({ lat: 4.0511, lon: 9.7679 });
    expect(result?.confidence).toBe(0.85);
    expect(result?.distance_from_trace).toBe(12.5);
    expect(result?.edge?.name).toBe('Rue de la République');
    expect(result?.edge?.speed_limit).toBe(50);
    expect(result?.edge?.id).toBe('edge_123');
    expect(result?.metadata?.valhalla_tile_hash).toBe('abc123');
    expect(result?.metadata?.valhalla_version).toBe('3.2.0');
  });

  it('normalizes raw trace attributes with trip format', () => {
    const raw = {
      trip: {
        locations: [{ lat: 4.0511, lon: 9.7679 }],
        edges: [{
          names: ['Rue de la République'],
          speed_limit: 50,
          id: 'edge_123',
        }],
      },
      tile_hash: 'def456',
    };

    const result = normalizeTraceAttributes(raw);
    expect(result).not.toBeNull();
    expect(result?.matched_point).toEqual({ lat: 4.0511, lon: 9.7679 });
    expect(result?.edge?.name).toBe('Rue de la République');
    expect(result?.metadata?.valhalla_tile_hash).toBe('def456');
  });

  it('computes tile hash when not provided', () => {
    const raw = {
      matched_point: { lat: 4.0511, lon: 9.7679 },
      trip: {
        locations: [{ lat: 4.0511, lon: 9.7679 }],
        summary: { length: 1.5, time: 300 },
      },
    };

    const result = normalizeTraceAttributes(raw);
    expect(result).not.toBeNull();
    expect(result?.metadata?.valhalla_tile_hash).toBeDefined();
    expect(result?.metadata?.valhalla_tile_hash).toMatch(/^tile_/);
  });

  it('handles missing matched_point with default', () => {
    const raw = {
      confidence: 0.9,
    };

    const result = normalizeTraceAttributes(raw);
    expect(result).not.toBeNull();
    expect(result?.matched_point).toEqual({ lat: 0, lon: 0 });
  });

  it('extracts edge from trip.edges when not directly provided', () => {
    const raw = {
      trip: {
        edges: [{
          names: ['Avenue des Acacias'],
          speed_limit: 60,
          id: 'edge_456',
        }],
      },
    };

    const result = normalizeTraceAttributes(raw);
    expect(result).not.toBeNull();
    expect(result?.edge?.name).toBe('Avenue des Acacias');
    expect(result?.edge?.speed_limit).toBe(60);
    expect(result?.edge?.id).toBe('edge_456');
  });

  it('returns null for empty object', () => {
    const raw = {};
    const result = normalizeTraceAttributes(raw);
    expect(result).not.toBeNull();
    expect(result?.matched_point).toEqual({ lat: 0, lon: 0 });
    expect(result?.metadata?.valhalla_tile_hash).toBeDefined();
  });
});
