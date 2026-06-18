# @janpams/assets

CERTU/Cameroon road sign assets for JanPAMS navigation applications.

## Overview

This package contains standard CERTU (Comite Europeen de la Route et du Transport Urbain) road sign SVG assets, adapted for Cameroon road signage system. These assets are designed for use in navigation applications.

## Installation

```bash
npm install @janpams/assets
```

## Usage

```typescript
import { CERTU_SIGNS, getSignByIconKey, getSignById } from '@janpams/assets';

// Get all signs
const allSigns = CERTU_SIGNS;

// Get sign by iconKey (used by mobile resolver)
const turnRightSign = getSignByIconKey('turn-right');

// Get sign by ID
const sign = getSignById('obligation-turn-right');
```

## Available Signs

### Obligation Signs

| iconKey | signId | Description |
|---------|--------|-------------|
| `turn-right` | `obligation-turn-right` | Mandatory right turn |
| `turn-left` | `obligation-turn-left` | Mandatory left turn |
| `go-straight` | `obligation-straight` | Mandatory straight ahead |
| `right-or-left` | `obligation-right-or-left` | Mandatory turn right or left |
| `keep-right` | `obligation-keep-right` | Mandatory keep right |
| `keep-left` | `obligation-keep-left` | Mandatory keep left |
| `roundabout` | `obligation-roundabout` | Mandatory roundabout |
| `min-speed-40` | `obligation-min-speed-40` | Minimum speed 40 km/h |
| `min-speed-60` | `obligation-min-speed-60` | Minimum speed 60 km/h |
| `min-speed-80` | `obligation-min-speed-80` | Minimum speed 80 km/h |
| `pedestrian-crossing` | `obligation-pedestrian-crossing` | Pedestrian crossing |
| `bicycle-path` | `obligation-bicycle-path` | Bicycle path |
| `bus-lane` | `obligation-bus-lane` | Bus lane |
| `truck-route` | `obligation-truck-route` | Truck route |
| `taxi-stand` | `obligation-taxi-stand` | Taxi stand |
| `motorcycle-path` | `obligation-motorcycle-path` | Motorcycle path |
| `emergency-lane` | `obligation-emergency-lane` | Emergency vehicle lane |
| `school-zone` | `obligation-school-zone` | School zone |

## Integration with Mobile Resolver

The `iconKey` field is designed to be used by the mobile resolver (PWC-04) to map icon identifiers from navigation instructions to the corresponding sign SVG assets.

```typescript
// Example: Mobile resolver usage
const iconKey = 'turn-right';
const sign = getSignByIconKey(iconKey);
if (sign) {
  // Load SVG from signs/ directory
  const svgPath = `./signs/${sign.filename}`;
}
```

## License

MIT
