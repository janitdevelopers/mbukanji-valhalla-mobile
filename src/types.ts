/**
 * Canonical types for mbukanji-valhalla-mobile.
 * Aligned with Web WASM route shape and shared pack semantics.
 */

/** Canonical route result (parity with Web ValhallaRouteResult). */
export interface ValhallaRouteResult {
  path: [number, number][];
  distance: number;
  duration?: number;
  maneuvers?: RouteManeuver[];
}

export interface RouteManeuver {
  type: string;
  instruction?: string;
  distance?: number;
  duration?: number;
  location?: { lat: number; lon: number };
}

/** Request for a route (same semantics as WASM). */
export interface RouteRequest {
  locations: Array<{ lat: number; lon: number }>;
  costing?: string;
  directions_type?: 'none' | 'maneuvers';
}

/** Request for trace attributes. */
export interface TraceAttributesRequest {
  shape: Array<{ lat: number; lon: number }>;
  costing?: string;
  filters?: {
    attributes?: string[];
    action?: 'include' | 'exclude';
  };
}

/** Trace attributes result matching PWC-02 DTO. */
export interface TraceAttributesResult {
  matched_point: { lat: number; lon: number };
  confidence?: number;
  distance_from_trace?: number;
  edge?: {
    name?: string;
    speed_limit?: number;
    id?: string;
  };
  metadata: {
    valhalla_tile_hash: string;
    valhalla_version?: string;
  };
}

/** Canonical error codes (shared with Web for parity). */
export type ValhallaMobileErrorCode =
  | 'ENGINE_INIT_FAILED'
  | 'PACK_CORRUPT'
  | 'PACK_INCOMPATIBLE'
  | 'ROUTE_NOT_FOUND'
  | 'TIMEOUT'
  | 'CANCELLED'
  | 'INVALID_REQUEST'
  | 'UNKNOWN';

export interface ValhallaMobileError {
  code: ValhallaMobileErrorCode;
  message: string;
  requestId?: string;
}
