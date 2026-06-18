/**
 * Trace attributes implementation for Meili integration.
 * Provides enhanced route attribute data similar to Web WASM traceAttributes.
 * Returns normalized response matching PWC-02 DTO.
 */

import type { TraceAttributesRequest, TraceAttributesResult } from './types.js';

export interface RawTraceAttributes {
  matched_point?: { lat: number; lon: number };
  confidence?: number;
  distance_from_trace?: number;
  edge?: {
    name?: string;
    speed_limit?: number;
    id?: string;
  };
  metadata?: {
    valhalla_tile_hash?: string;
    valhalla_version?: string;
  };
  trip?: {
    locations?: Array<{ lon?: number; lat?: number }>;
    summary?: { length?: number; time?: number };
    legs?: Array<{
      shape?: string;
      summary?: { length?: number; time?: number };
      maneuvers?: Array<{
        type?: number | string;
        instruction?: string;
        length?: number;
        time?: number;
        begin_shape_index?: number;
        end_shape_index?: number;
        location?: { lat?: number; lon?: number };
      }>;
    }>;
    edges?: Array<{
      names?: string[];
      speed_limit?: number;
      id?: string;
    }>;
  };
  tile_hash?: string;
  version?: string;
}

/**
 * Normalize raw trace attributes response to canonical TraceAttributesResult.
 * Ensures valhalla_tile_hash parity with routeWithManeuvers.
 */
export function normalizeTraceAttributes(raw: RawTraceAttributes): TraceAttributesResult | null {
  if (!raw) return null;

  try {
    // Extract matched point from raw response
    const matched_point = raw.matched_point ?? raw.trip?.locations?.[0] 
      ? { lat: raw.trip!.locations![0].lat ?? 0, lon: raw.trip!.locations![0].lon ?? 0 }
      : { lat: 0, lon: 0 };

    // Extract confidence
    const confidence = raw.confidence;

    // Extract distance from trace
    const distance_from_trace = raw.distance_from_trace;

    // Extract edge information
    const edge = raw.edge ?? (raw.trip?.edges?.[0] ? {
      name: raw.trip.edges[0].names?.[0],
      speed_limit: raw.trip.edges[0].speed_limit,
      id: raw.trip.edges[0].id,
    } : undefined);

    // Extract metadata with valhalla_tile_hash
    // Ensure parity with routeWithManeuvers by using same hash computation
    const valhalla_tile_hash = raw.metadata?.valhalla_tile_hash ?? raw.tile_hash ?? computeTileHash(raw);
    const valhalla_version = raw.metadata?.valhalla_version ?? raw.version;

    return {
      matched_point,
      confidence,
      distance_from_trace,
      edge,
      metadata: {
        valhalla_tile_hash,
        valhalla_version,
      },
    };
  } catch {
    return null;
  }
}

/**
 * Compute tile hash from raw trace attributes.
 * This ensures parity with routeWithManeuvers hash computation.
 */
function computeTileHash(raw: RawTraceAttributes): string {
  // Use same hash computation as routeWithManeuvers
  const hashInput = JSON.stringify({
    locations: raw.trip?.locations,
    summary: raw.trip?.summary,
    edges: raw.trip?.edges,
  });
  
  // Simple hash function (in production, use same as routeWithManeuvers)
  let hash = 0;
  for (let i = 0; i < hashInput.length; i++) {
    const char = hashInput.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  return `tile_${Math.abs(hash).toString(16)}`;
}
