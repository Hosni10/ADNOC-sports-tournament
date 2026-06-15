// All data extracted from ADNOC_Kit_Distribution_Final_Plan_Complete.pdf

export const COLLECTION_INFO = {
  period: 'June 22–25, 2026',
  dailyTiming: '1:00 PM – 6:00 PM',
  expectedPlayers: 1276,
  targetFlow: '~65 players / hour',
  staffPerOffice: 2,
  mainRules: [
    'No Registration = No Jersey',
    'No ID = No Jersey',
    'No Signature = No Handover',
  ],
};

// Hall & kit room allocation — confirmed from official Flyers document
// Note: Kit Distribution PDF had office numbers; flyers confirm kit rooms are in the playing halls
export const SPORT_ROUTING = [
  {
    id: 'football',
    sport: 'Football',
    icon: '⚽',
    color: '#10B981',
    playingHall: 'Halls 10 & 11',
    organizerOffice: 'Hall 9-10',
    officeIds: [9, 10],
    hallIds: [10, 11],
    staff: '2 + 2 staff',
    notes: 'Playing: Halls 10 & 11 | Kit Distribution Room: Hall 9-10',
    category: 'adults',
    kitType: 'Jersey',
  },
  {
    id: 'cricket',
    sport: 'Cricket (Action)',
    icon: '🏏',
    color: '#D97706',
    playingHall: 'Hall 6',
    organizerOffice: 'Hall 6',
    officeIds: [6],
    hallIds: [6],
    staff: '2 staff',
    notes: 'Action Cricket — playing & kit distribution both in Hall 6',
    category: 'adults',
    kitType: 'Jersey',
  },
  {
    id: 'handball',
    sport: 'Handball',
    icon: '🤾',
    color: '#EF4444',
    playingHall: 'Hall 3',
    organizerOffice: 'Hall 3',
    officeIds: [3],
    hallIds: [3],
    staff: '2 staff',
    notes: 'Playing & kit distribution both in Hall 3',
    category: 'adults',
    kitType: 'Jersey',
  },
  {
    id: 'basketball',
    sport: 'Basketball',
    icon: '🏀',
    color: '#EA580C',
    playingHall: 'Hall 4',
    organizerOffice: 'Hall 4',
    officeIds: [4],
    hallIds: [4],
    staff: '2 staff',
    notes: 'Playing & kit distribution both in Hall 4 (shared with Volleyball)',
    category: 'adults',
    kitType: 'Jersey',
  },
  {
    id: 'volleyball',
    sport: 'Volleyball',
    icon: '🏐',
    color: '#3B82F6',
    playingHall: 'Hall 4',
    organizerOffice: 'Hall 4',
    officeIds: [4],
    hallIds: [4],
    staff: '2 staff',
    notes: 'Playing & kit distribution both in Hall 4 (shared with Basketball)',
    category: 'adults',
    kitType: 'Jersey',
  },
  {
    id: 'padel',
    sport: 'Padel',
    icon: '🎾',
    color: '#06B6D4',
    playingHall: 'Hall 2',
    organizerOffice: 'Hall 2',
    officeIds: [2],
    hallIds: [2],
    staff: '2 staff',
    notes: 'Playing & kit distribution both in Hall 2 (shared with Badminton)',
    category: 'adults',
    kitType: 'Jersey',
  },
  {
    id: 'badminton',
    sport: 'Badminton',
    icon: '🏸',
    color: '#FBBF24',
    playingHall: 'Hall 2',
    organizerOffice: 'Hall 2',
    officeIds: [2],
    hallIds: [2],
    staff: '2 staff',
    notes: 'Playing & kit distribution both in Hall 2 (shared with Padel)',
    category: 'adults',
    kitType: 'Jersey',
  },
  {
    id: 'junior',
    sport: 'Junior (All Sports)',
    icon: '⭐',
    color: '#A78BFA',
    playingHall: 'Assigned sport hall',
    organizerOffice: 'Junior desk / sport office',
    officeIds: ['junior'],
    hallIds: [],
    staff: '2 staff',
    notes: 'Separate Junior list and stock. Final numbers to confirm',
    category: 'junior',
    kitType: 'Jersey or Bib',
  },
  {
    id: 'community',
    sport: 'Community',
    icon: '🌐',
    color: '#F472B6',
    playingHall: 'Community Activity Zone',
    organizerOffice: 'Community Desk (Hall 7)',
    officeIds: ['community'],
    hallIds: [7],
    staff: '2 staff',
    notes: 'Bibs only. QR flow available for non-registered',
    category: 'community',
    kitType: 'Bib Only',
  },
  {
    id: 'teambuilding',
    sport: 'Team Building',
    icon: '🤝',
    color: '#64748B',
    playingHall: 'TBC',
    organizerOffice: 'TBC',
    officeIds: ['tb'],
    hallIds: [],
    staff: 'TBC',
    notes: 'Final format TBC with client',
    category: 'teambuilding',
    kitType: 'TBC',
  },
];

// 8-step registered player journey
export const PLAYER_JOURNEY_STEPS = [
  { step: 1, label: 'Arrival', icon: '🚗', desc: 'Player arrives at ADNEC Main Entrance', color: '#0891B2' },
  { step: 2, label: 'ID Check', icon: '🪪', desc: 'Show Emirates ID / Company ID at registration desk', color: '#D4A574' },
  { step: 3, label: 'Master List', icon: '📋', desc: 'Registration team confirms player on approved list', color: '#10B981' },
  { step: 4, label: 'Routing', icon: '📍', desc: 'Directed to correct organizer office for sport/category', color: '#A78BFA' },
  { step: 5, label: 'Kit Check', icon: '👕', desc: 'Staff checks sport, category and size', color: '#FBBF24' },
  { step: 6, label: 'Signature', icon: '✍️', desc: 'Player signs delivery note', color: '#F472B6' },
  { step: 7, label: 'Kit Issued', icon: '🎽', desc: 'Jersey / bib handed over', color: '#EF4444' },
  { step: 8, label: 'Cleared', icon: '✅', desc: 'Marked as collected — Cleared to Play', color: '#10B981' },
];

// Tracker statuses
export const TRACKER_STATUSES = [
  { status: 'Not Arrived', color: '#64748B', bg: 'rgba(100,116,139,0.1)', meaning: 'Player not checked-in yet', action: 'Do not issue / do not allow to play' },
  { status: 'Checked-In', color: '#D4A574', bg: 'rgba(212,165,116,0.1)', meaning: 'ID and list checked', action: 'Route to correct collection point' },
  { status: 'Jersey / Bib Issued', color: '#0891B2', bg: 'rgba(8,145,178,0.1)', meaning: 'Item handed over and signed', action: 'Update tracker immediately' },
  { status: 'Cleared to Play', color: '#10B981', bg: 'rgba(16,185,129,0.1)', meaning: 'Player can go to activity / match', action: 'Sports Lead may allow participation' },
  { status: 'Exception / Hold', color: '#EF4444', bg: 'rgba(239,68,68,0.1)', meaning: 'Missing ID, wrong list, late registration or stock issue', action: 'Escalate to Help Desk / Operations Manager' },
];

export const CATEGORIES = [
  {
    id: 'adults',
    name: 'Adults Main Tournament',
    icon: '👤',
    color: '#D4A574',
    kitType: 'Jersey',
    rule: '24-hour cut-off. Only registered + approved players',
    collectionPoint: 'Sport organizer offices: 2, 3, 4, 7, 9, 10',
    controls: '24-hour cut-off + ID + signature',
    flow: 'Registration Desk → Routing Desk → Sport Organizer Office → Signature → Jersey',
  },
  {
    id: 'junior',
    name: 'Junior',
    icon: '⭐',
    color: '#A78BFA',
    kitType: 'Jersey or Bib',
    rule: 'Same route as Adults Main, flexible after final count',
    collectionPoint: 'Junior desk / assigned sport office',
    controls: 'Final team/player list + ID/guardian check',
    flow: 'Registration Desk → Routing Desk → Junior Desk → Signature → Jersey/Bib',
  },
  {
    id: 'community',
    name: 'Community',
    icon: '🌐',
    color: '#F472B6',
    kitType: 'Bibs Only',
    rule: 'Bibs only. QR registration option for non-registered',
    collectionPoint: 'Community registration desk / Hall 7 area',
    controls: 'Registered + verified QR flow for non-registered',
    flow: 'Community Desk (Hall 7) → ID/Guardian Check → Bib Issue → Activity Zone',
  },
  {
    id: 'teambuilding',
    name: 'Team Building',
    icon: '🤝',
    color: '#64748B',
    kitType: 'TBC',
    rule: 'Final format TBC with client',
    collectionPoint: 'TBC with client',
    controls: 'Confirm format, numbers and stock before operation',
    flow: 'Team Building Desk → Company Check → Issue (if confirmed) → Activity',
  },
];

// ADNEC floor plan zones for SVG map
// Coordinate system: 0-1000 x 0-700 (viewBox)
export const ADNEC_MAP_ZONES = {
  // Entry
  entrance: { id: 'entrance', label: 'Main Entrance', x: 460, y: 640, w: 80, h: 40, color: '#0891B2', type: 'entry', icon: '🚪' },

  // Registration area (central)
  registration: { id: 'registration', label: 'Registration Desk', x: 360, y: 530, w: 130, h: 50, color: '#D4A574', type: 'desk', icon: '📋' },
  routing: { id: 'routing', label: 'Routing Desk', x: 510, y: 530, w: 120, h: 50, color: '#FBBF24', type: 'desk', icon: '📍' },
  helpdesk: { id: 'helpdesk', label: 'Late Registration Help Desk', x: 660, y: 530, w: 130, h: 50, color: '#EF4444', type: 'desk', icon: '❓' },

  // Community desk (Hall 7 area)
  communityDesk: { id: 'communityDesk', label: 'Community Desk', x: 200, y: 530, w: 130, h: 50, color: '#F472B6', type: 'desk', icon: '🌐' },

  // Organizer Offices (top row)
  office2: { id: 'office2', label: 'Office 2', sublabel: 'Padel · Badminton', x: 60, y: 380, w: 100, h: 60, color: '#FBBF24', type: 'office', sports: ['padel', 'badminton'], icon: '🏢' },
  office3: { id: 'office3', label: 'Office 3', sublabel: 'Basketball · Volleyball', x: 190, y: 380, w: 110, h: 60, color: '#EA580C', type: 'office', sports: ['basketball', 'volleyball'], icon: '🏢' },
  office4: { id: 'office4', label: 'Office 4', sublabel: 'Handball', x: 330, y: 380, w: 90, h: 60, color: '#EF4444', type: 'office', sports: ['handball'], icon: '🏢' },
  office7: { id: 'office7', label: 'Office 7', sublabel: 'Cricket', x: 450, y: 380, w: 90, h: 60, color: '#D97706', type: 'office', sports: ['cricket'], icon: '🏢' },
  office9: { id: 'office9', label: 'Office 9', sublabel: 'Football (Big)', x: 580, y: 380, w: 100, h: 60, color: '#10B981', type: 'office', sports: ['football'], icon: '🏢' },
  office10: { id: 'office10', label: 'Office 10', sublabel: 'Football (Small)', x: 710, y: 380, w: 110, h: 60, color: '#059669', type: 'office', sports: ['football'], icon: '🏢' },
  juniorDesk: { id: 'juniorDesk', label: 'Junior Desk', sublabel: 'All Junior Sports', x: 850, y: 380, w: 100, h: 60, color: '#A78BFA', type: 'office', sports: ['junior'], icon: '⭐' },

  // Activity Halls (top row)
  hall2: { id: 'hall2', label: 'Hall 2', sublabel: 'Padel · Badminton', x: 60, y: 200, w: 130, h: 130, color: '#FBBF24', type: 'hall', sports: ['padel', 'badminton'], icon: '🏸' },
  hall3: { id: 'hall3', label: 'Hall 3', sublabel: 'Handball', x: 220, y: 200, w: 100, h: 130, color: '#EF4444', type: 'hall', sports: ['handball'], icon: '🤾' },
  hall4: { id: 'hall4', label: 'Hall 4', sublabel: 'Basketball · Volleyball', x: 350, y: 200, w: 130, h: 130, color: '#EA580C', type: 'hall', sports: ['basketball', 'volleyball'], icon: '🏀' },
  hall6: { id: 'hall6', label: 'Hall 6', sublabel: 'Cricket · Chess', x: 510, y: 200, w: 100, h: 130, color: '#D97706', type: 'hall', sports: ['cricket', 'chess'], icon: '🏏' },
  hall7: { id: 'hall7', label: 'Hall 7', sublabel: 'Community Zone', x: 640, y: 200, w: 110, h: 130, color: '#F472B6', type: 'hall', sports: ['community'], icon: '🌐' },
  hall10_11: { id: 'hall10_11', label: 'Halls 10 & 11', sublabel: 'Football · Cycling', x: 780, y: 200, w: 170, h: 130, color: '#10B981', type: 'hall', sports: ['football', 'cycling'], icon: '⚽' },
  hall12: { id: 'hall12', label: 'Hall 12', sublabel: 'Jiu-Jitsu', x: 60, y: 60, w: 100, h: 100, color: '#EC4899', type: 'hall', sports: ['jiujitsu'], icon: '🥋' },
};

const SPORT_OFFICE_ROUTES = {
  football: ['office9', 'office10', 'hall10_11'],
  cricket: ['office7', 'hall6'],
  handball: ['office4', 'hall3'],
  basketball: ['office3', 'hall4'],
  volleyball: ['office3', 'hall4'],
  padel: ['office2', 'hall2'],
  badminton: ['office2', 'hall2'],
};

/** Returns ordered ADNEC zones for kit collection routing. */
export function getKitRoute(sportId, categoryId) {
  const z = ADNEC_MAP_ZONES;
  if (!categoryId) return [];

  if (categoryId === 'community') {
    return [z.entrance, z.communityDesk, z.hall7];
  }
  if (categoryId === 'teambuilding') {
    return [z.entrance, z.registration, z.routing];
  }
  if (categoryId === 'junior') {
    return [z.entrance, z.registration, z.routing, z.juniorDesk];
  }
  if (!sportId) {
    return [z.entrance, z.registration, z.routing];
  }

  const officeKeys = SPORT_OFFICE_ROUTES[sportId] || [];
  return [z.entrance, z.registration, z.routing, ...officeKeys.map(key => z[key])];
}
