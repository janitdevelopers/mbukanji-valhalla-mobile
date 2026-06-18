/**
 * CERTU/Cameroon Obligation Signs - Asset Index
 * Standard European road signs for navigation applications.
 * Based on CERTU (Comite Europeen de la Route et du Transport Urbain) standards.
 * Adapted for Cameroon road signage system.
 */

export interface CertuSign {
  id: string;
  iconKey: string;
  name: string;
  category: 'obligation';
  filename: string;
  description: string;
}

/**
 * iconKey → signId mapping table
 * Used by mobile resolver to map icon identifiers to sign assets
 */
export const ICON_KEY_TO_SIGN_ID: Record<string, string> = {
  'turn-right': 'obligation-turn-right',
  'turn-left': 'obligation-turn-left',
  'go-straight': 'obligation-straight',
  'right-or-left': 'obligation-right-or-left',
  'keep-right': 'obligation-keep-right',
  'keep-left': 'obligation-keep-left',
  'roundabout': 'obligation-roundabout',
  'min-speed-40': 'obligation-min-speed-40',
  'min-speed-60': 'obligation-min-speed-60',
  'min-speed-80': 'obligation-min-speed-80',
  'pedestrian-crossing': 'obligation-pedestrian-crossing',
  'bicycle-path': 'obligation-bicycle-path',
  'bus-lane': 'obligation-bus-lane',
  'truck-route': 'obligation-truck-route',
  'taxi-stand': 'obligation-taxi-stand',
  'motorcycle-path': 'obligation-motorcycle-path',
  'emergency-lane': 'obligation-emergency-lane',
  'school-zone': 'obligation-school-zone',
};

export const CERTU_SIGNS: CertuSign[] = [
  {
    id: 'obligation-turn-right',
    iconKey: 'turn-right',
    name: 'Obligation: Turn Right',
    category: 'obligation',
    filename: 'obligation-turn-right.svg',
    description: 'Mandatory right turn ahead',
  },
  {
    id: 'obligation-turn-left',
    iconKey: 'turn-left',
    name: 'Obligation: Turn Left',
    category: 'obligation',
    filename: 'obligation-turn-left.svg',
    description: 'Mandatory left turn ahead',
  },
  {
    id: 'obligation-straight',
    iconKey: 'go-straight',
    name: 'Obligation: Go Straight',
    category: 'obligation',
    filename: 'obligation-straight.svg',
    description: 'Mandatory straight ahead',
  },
  {
    id: 'obligation-right-or-left',
    iconKey: 'right-or-left',
    name: 'Obligation: Turn Right or Left',
    category: 'obligation',
    filename: 'obligation-right-or-left.svg',
    description: 'Mandatory turn right or left',
  },
  {
    id: 'obligation-keep-right',
    iconKey: 'keep-right',
    name: 'Obligation: Keep Right',
    category: 'obligation',
    filename: 'obligation-keep-right.svg',
    description: 'Mandatory keep right',
  },
  {
    id: 'obligation-keep-left',
    iconKey: 'keep-left',
    name: 'Obligation: Keep Left',
    category: 'obligation',
    filename: 'obligation-keep-left.svg',
    description: 'Mandatory keep left',
  },
  {
    id: 'obligation-roundabout',
    iconKey: 'roundabout',
    name: 'Obligation: Roundabout',
    category: 'obligation',
    filename: 'obligation-roundabout.svg',
    description: 'Mandatory roundabout',
  },
  {
    id: 'obligation-min-speed-40',
    iconKey: 'min-speed-40',
    name: 'Obligation: Minimum Speed 40',
    category: 'obligation',
    filename: 'obligation-min-speed-40.svg',
    description: 'Minimum speed limit 40 km/h',
  },
  {
    id: 'obligation-min-speed-60',
    iconKey: 'min-speed-60',
    name: 'Obligation: Minimum Speed 60',
    category: 'obligation',
    filename: 'obligation-min-speed-60.svg',
    description: 'Minimum speed limit 60 km/h',
  },
  {
    id: 'obligation-min-speed-80',
    iconKey: 'min-speed-80',
    name: 'Obligation: Minimum Speed 80',
    category: 'obligation',
    filename: 'obligation-min-speed-80.svg',
    description: 'Minimum speed limit 80 km/h',
  },
  {
    id: 'obligation-pedestrian-crossing',
    iconKey: 'pedestrian-crossing',
    name: 'Obligation: Pedestrian Crossing',
    category: 'obligation',
    filename: 'obligation-pedestrian-crossing.svg',
    description: 'Mandatory pedestrian crossing ahead',
  },
  {
    id: 'obligation-bicycle-path',
    iconKey: 'bicycle-path',
    name: 'Obligation: Bicycle Path',
    category: 'obligation',
    filename: 'obligation-bicycle-path.svg',
    description: 'Mandatory bicycle path',
  },
  {
    id: 'obligation-bus-lane',
    iconKey: 'bus-lane',
    name: 'Obligation: Bus Lane',
    category: 'obligation',
    filename: 'obligation-bus-lane.svg',
    description: 'Mandatory bus lane',
  },
  {
    id: 'obligation-truck-route',
    iconKey: 'truck-route',
    name: 'Obligation: Truck Route',
    category: 'obligation',
    filename: 'obligation-truck-route.svg',
    description: 'Mandatory truck route',
  },
  {
    id: 'obligation-taxi-stand',
    iconKey: 'taxi-stand',
    name: 'Obligation: Taxi Stand',
    category: 'obligation',
    filename: 'obligation-taxi-stand.svg',
    description: 'Mandatory taxi stand',
  },
  {
    id: 'obligation-motorcycle-path',
    iconKey: 'motorcycle-path',
    name: 'Obligation: Motorcycle Path',
    category: 'obligation',
    filename: 'obligation-motorcycle-path.svg',
    description: 'Mandatory motorcycle path',
  },
  {
    id: 'obligation-emergency-lane',
    iconKey: 'emergency-lane',
    name: 'Obligation: Emergency Vehicle Lane',
    category: 'obligation',
    filename: 'obligation-emergency-lane.svg',
    description: 'Mandatory emergency vehicle lane',
  },
  {
    id: 'obligation-school-zone',
    iconKey: 'school-zone',
    name: 'Obligation: School Zone',
    category: 'obligation',
    filename: 'obligation-school-zone.svg',
    description: 'Mandatory school zone',
  },
];

/**
 * Get sign by iconKey
 */
export function getSignByIconKey(iconKey: string): CertuSign | undefined {
  const signId = ICON_KEY_TO_SIGN_ID[iconKey];
  if (!signId) return undefined;
  return CERTU_SIGNS.find((sign) => sign.id === signId);
}

/**
 * Get sign by ID
 */
export function getSignById(id: string): CertuSign | undefined {
  return CERTU_SIGNS.find((sign) => sign.id === id);
}

/**
 * Get all sign IDs
 */
export function getAllSignIds(): string[] {
  return CERTU_SIGNS.map((sign) => sign.id);
}

/**
 * Get all iconKeys
 */
export function getAllIconKeys(): string[] {
  return Object.keys(ICON_KEY_TO_SIGN_ID);
}
