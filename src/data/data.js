// ─── SPORTS — fully verified against Excel (Tournament Overview + Competition Format + Awards sheets) ───
// Hall/Office assignments: Kit Distribution PDF p.6 + confirmed from official Flyers document
// Organizers: Excel Competition Format sheet
// Participant counts: Excel Tournament Overview sheet (total = 1,226 main tournament)
// Player counts per sport confirmed against both Overview and Awards sheets
// Competition dates: confirmed from ADNOC Sport Tournament Flyers document
export const SPORTS = [
  {
    // Excel Overview Row5: 25 teams × 10 players = 250 | Competition Format: 6 groups of 5, Top 2 + 4 best 3rds qualify
    // Organizer: ADSS | Kit: Halls 10 & 11, Kit Room: Hall 9-10
    id: 1, name: 'Football', icon: '⚽', color: '#10B981',
    participants: 250, teams: 25, playersPerTeam: 10,
    format: 'Group Stage + Knockout',
    groupStage: '6 groups of 5 — Top 2 of each group + 4 best 3rd-place teams qualify (8 teams total)',
    venue: 'Halls 10 & 11', kitOffice: 'Hall 9-10',
    courts: '3× 5-aside pitches (Round 1) + 2× 5-aside (Knockout) + 1× 3-aside (Warm-up)',
    organizer: 'ADSS',
    description: '5-a-side football — flagship sport of the tournament with the highest participation.',
    schedule: 'June 25 onwards', ageGroups: ['Adults Main'],
    competitionDates: ['June 25', 'June 29', 'June 30', 'July 1', 'July 2', 'July 6', 'July 7', 'July 9', 'July 13', 'July 14'],
    rules: '5v5 format. 20-min matches with 5-min half time and 5-min between matches. Group stage: qualified referees. Knockout: FIFA-accredited referees.',
    awards: ['1st', '2nd', '3rd', 'Best Spirit', 'Top Goal Scorer', 'Best Goalkeeper'],
  },
  {
    // Excel Overview Row6: 10 teams × 10 players = 100 | Competition Format: 2 groups of 5, Top 4 qualify (8 total)
    // Organizer: MVP | Kit: Hall 3, Kit Room: Hall 3
    id: 2, name: 'Handball', icon: '🤾', color: '#EF4444',
    participants: 100, teams: 10, playersPerTeam: 10,
    format: 'Group Stage + Knockout',
    groupStage: '2 groups of 5 — Top 4 of each group qualify (8 teams total)',
    venue: 'Hall 3', kitOffice: 'Hall 3',
    courts: '1 Court',
    organizer: 'MVP',
    description: '7-a-side handball with 2 groups and a full knockout stage including Quarter Finals.',
    schedule: 'June 25 onwards', ageGroups: ['Adults Main'],
    competitionDates: ['June 25', 'June 29', 'June 30', 'July 1', 'July 2', 'July 6', 'July 8', 'July 13'],
    rules: '7v7. 20-min matches with 5-min half time and 5-min between matches. All matches with referees. Quarter Final and 3rd place/Final combined on same day.',
    awards: ['1st', '2nd', '3rd'],
  },
  {
    // Excel Overview Row7: 12 teams × 10 players = 120 | Competition Format: 3 groups of 4, Top 2 + 2 best 3rds (8 teams)
    // Organizer: JAM | Kit: Hall 4, Kit Room: Hall 4
    id: 3, name: 'Basketball', icon: '🏀', color: '#EA580C',
    participants: 120, teams: 12, playersPerTeam: 10,
    format: 'Group Stage + Knockout',
    groupStage: '3 groups of 4 — Top 2 of each group + 2 best 3rd-place teams qualify (8 total, ~26 matches)',
    venue: 'Hall 4', kitOffice: 'Hall 4',
    courts: '1 Court + ½ Court (warm-up)',
    organizer: 'JAM',
    description: '5v5 basketball with 3 groups of 4 for efficient scheduling (~26 matches total).',
    schedule: 'June 28 onwards', ageGroups: ['Adults Main'],
    competitionDates: ['June 28', 'June 30', 'July 2', 'July 6', 'July 8', 'July 13'],
    rules: '5v5. 20-min matches with 5-min half time and 10-min between matches. 3 groups of 4 selected over 2 groups of 6 to reduce total matches and improve scheduling.',
    awards: ['1st', '2nd', '3rd'],
  },
  {
    // Excel Overview Row8: 11 teams × 10 players = 110 | Competition Format: 2 groups (~5-6), Top 2 qualify (4 total)
    // Organizer: Wildcats / MVP | Kit: Hall 4, Kit Room: Hall 4
    id: 4, name: 'Volleyball', icon: '🏐', color: '#3B82F6',
    participants: 110, teams: 11, playersPerTeam: 10,
    format: 'Group Stage + Knockout',
    groupStage: '2 groups — Top 2 of each group qualify (4 teams to semifinals)',
    venue: 'Hall 4', kitOffice: 'Hall 4',
    courts: '3 Courts',
    organizer: 'Wildcats / MVP',
    description: '6v6 volleyball with 2 groups leading to semifinals and final.',
    schedule: 'June 25 onwards', ageGroups: ['Adults Main'],
    competitionDates: ['June 25', 'June 27', 'June 29', 'July 1', 'July 6', 'July 7', 'July 9', 'July 13'],
    rules: '6v6. Match to 25 points. Group stage: best of 3. Knockout: best of 3. ~60 min per match with 5 min between matches.',
    awards: ['1st', '2nd', '3rd'],
  },
  {
    // Excel Overview Row9: 12 teams × 8 players = 96 | Competition Format: 4 groups of 3, Top 2 qualify (8 teams), 8v8
    // Organizer: Midfield | Kit: Hall 6, Kit Room: Hall 6
    id: 5, name: 'Cricket (Action)', icon: '🏏', color: '#D97706',
    participants: 96, teams: 12, playersPerTeam: 8,
    format: 'Group Stage + Knockout',
    groupStage: '4 groups of 3 — Top 2 of each group qualify (8 teams)',
    venue: 'Hall 6', kitOffice: 'Hall 6',
    courts: '2 Pitches',
    organizer: 'Midfield',
    description: 'Action Cricket — fast-paced 8v8 format with 4 groups and a full knockout stage.',
    schedule: 'June 27 onwards', ageGroups: ['Adults Main'],
    competitionDates: ['June 27', 'June 29', 'July 1', 'July 4', 'July 6', 'July 11'],
    rules: '8v8. ~45-minute matches with 10 min between matches. Dedicated Action Cricket kit point at Hall 6.',
    awards: ['1st', '2nd', '3rd'],
  },
  {
    // Excel Overview Row10: 75 total pairs × 2 = 150 players. Men = 57 pairs. Women = 18 pairs.
    // Competition Format: Men — 6 courts, KO. Women — 2 courts, KO.
    // Organizer: Emirates Padel | Kit: Hall 2, Kit Room: Hall 2
    id: 6, name: 'Padel (Men)', icon: '🎾', color: '#06B6D4',
    participants: 114, teams: 57, playersPerTeam: 2,
    format: 'Knockout Stage',
    groupStage: 'Knockout Tournament (starting from preliminary rounds)',
    venue: 'Hall 2', kitOffice: 'Hall 2',
    courts: '6 Courts',
    organizer: 'Emirates Padel',
    description: 'Men\'s doubles padel — 57 pairs competing in a knockout format.',
    schedule: 'June 25 onwards', ageGroups: ['Adults Main — Men'],
    competitionDates: ['June 25', 'June 27', 'June 30', 'July 2', 'July 5', 'July 7', 'July 9', 'July 12'],
    rules: 'Doubles. Best of 3 sets. ~90 min per match average. Referees for knockout rounds.',
    awards: ['1st', '2nd'],
  },
  {
    // Excel Overview Row10: 75 total pairs, Women = 18 pairs × 2 = 36 players
    // Organizer: Emirates Padel | Kit: Hall 2, Kit Room: Hall 2
    id: 7, name: 'Padel (Women)', icon: '🎾', color: '#F472B6',
    participants: 36, teams: 18, playersPerTeam: 2,
    format: 'Knockout Stage',
    groupStage: 'Knockout Tournament',
    venue: 'Hall 2', kitOffice: 'Hall 2',
    courts: '2 Courts',
    organizer: 'Emirates Padel',
    description: 'Women\'s doubles padel — 18 pairs in a knockout format.',
    schedule: 'June 27 onwards', ageGroups: ['Adults Main — Women'],
    competitionDates: ['June 27', 'June 30', 'July 2', 'July 5', 'July 7', 'July 9'],
    rules: 'Doubles. Best of 3 sets. ~90 min per match average. Referees for knockout rounds.',
    awards: ['1st', '2nd'],
  },
  {
    // Excel Overview Row11: 60 total pairs × 2 = 120 players. Men = 45 pairs.
    // Competition Format: Men — 6 courts, Knockout Stage 64
    // Organizer: Abu Dhabi Rackets Club | Kit: Hall 2, Kit Room: Hall 2
    id: 8, name: 'Badminton (Men)', icon: '🏸', color: '#FBBF24',
    participants: 90, teams: 45, playersPerTeam: 2,
    format: 'Knockout Stage (64-draw)',
    groupStage: 'Knockout Tournament — 64-draw format',
    venue: 'Hall 2', kitOffice: 'Hall 2',
    courts: '6 Courts',
    organizer: 'Abu Dhabi Rackets Club',
    description: 'Men\'s doubles badminton — 45 pairs in a 64-draw knockout.',
    schedule: 'June 27 onwards', ageGroups: ['Adults Main — Men'],
    competitionDates: ['June 27', 'June 29', 'June 30', 'July 2', 'July 6', 'July 8', 'July 12'],
    rules: 'Doubles. Best of 3 games (21 points). ~90 min per match. Referees for knockout rounds.',
    awards: ['1st', '2nd'],
  },
  {
    // Excel Overview Row11: 60 total pairs, Women = 15 pairs × 2 = 30 players
    // Organizer: Abu Dhabi Rackets Club | Kit: Hall 2, Kit Room: Hall 2
    id: 9, name: 'Badminton (Women)', icon: '🏸', color: '#FB923C',
    participants: 30, teams: 15, playersPerTeam: 2,
    format: 'Knockout Stage',
    groupStage: 'Knockout Tournament — Preliminary 16 (7 matches)',
    venue: 'Hall 2', kitOffice: 'Hall 2',
    courts: '2 Courts',
    organizer: 'Abu Dhabi Rackets Club',
    description: 'Women\'s doubles badminton — 15 pairs in knockout format.',
    schedule: 'June 29 onwards', ageGroups: ['Adults Main — Women'],
    competitionDates: ['June 29', 'July 1', 'July 7', 'July 9', 'July 12'],
    rules: 'Doubles. Best of 3 games (21 points). ~90 min per match. Referees for knockout rounds.',
    awards: ['1st', '2nd'],
  },
  {
    // Excel Overview Row14: 100 players × 1 = 100 | Competition Format: 50 Tables, Group Stage + Knockout
    // Organizer: AD Chess Club | Kit: Hall 6, Kit Room: Hall 6
    id: 10, name: 'Chess', icon: '♟️', color: '#8B5CF6',
    participants: 100, teams: 100, playersPerTeam: 1,
    format: 'Group Stage + Knockout',
    groupStage: 'Group Stage + Knockout — International Chess Federation rules',
    venue: 'Hall 6', kitOffice: 'Hall 6',
    courts: '50 Tables',
    organizer: 'AD Chess Club',
    description: 'Chess tournament for Men, Women, and Kids — 100 players following ICF rules.',
    schedule: 'July 7–9', ageGroups: ['Men', 'Women', 'Kids'],
    competitionDates: ['July 7', 'July 9'],
    rules: 'International Chess Federation (ICF) rules apply. Group Stage + Knockout format.',
    awards: ['1st', '2nd', '3rd — Men / Women / Kids separately'],
  },
  {
    // Excel Overview Row15: 30 players × 1 = 30 | Competition Format: 2 Mats, Knockout, UAEJJF Rules
    // Organizer: Palm Sports | Kit: Hall 12, Kit Room: Hall 12
    id: 11, name: 'Jiu-Jitsu', icon: '🥋', color: '#EC4899',
    participants: 30, teams: 30, playersPerTeam: 1,
    format: 'Knockout by Age/Weight Category',
    groupStage: 'Knockout — Top 3 of each age category are winners',
    venue: 'Hall 12', kitOffice: 'Hall 12',
    courts: '2 Mats',
    organizer: 'Palm Sports',
    description: 'Men\'s Jiu-Jitsu following UAE Jiu-Jitsu Federation rules — Top 3 per category.',
    schedule: 'July 4', ageGroups: ['Adults Main — Men'],
    competitionDates: ['July 4'],
    rules: 'UAE Jiu-Jitsu Federation Rules (UAEJJF). Weight categories: Light Feather (-56kg), Feather (-62kg), Light (-69kg), Welter (-77kg), Middle (-85kg), Light Heavy (-94kg), Super Heavy (-120kg). Top 3 per age/weight category.',
    awards: ['1st', '2nd', '3rd — per weight/age category'],
  },
  {
    // Excel Overview Row12: 25 teams × 2 = 50 (Overview uses pairs). Competition Format: Men=15, Women=10, 4 riders each.
    // 3 Stages: Road Race, Team Time Trial, Hill Climb. Top 40→semis, Top 20→finals.
    // Organizer: My Whoosh | Kit: Hall 10, Kit Room: Hall 10
    // Women: July 3–5 | Men: July 10–12
    id: 12, name: 'MyWhoosh Cycling', icon: '🚴', color: '#0891B2',
    participants: 50, teams: 25, playersPerTeam: 2,  // Overview count (25 pairs); actual riders = ~100 (4 per team)
    cyclingMen: { teams: 15, ridersPerTeam: 4, totalRiders: 60 },
    cyclingWomen: { teams: 10, ridersPerTeam: 4, totalRiders: 40 },
    format: '3-Stage Race — Road Race, Hill Climb, Team Time Trial',
    groupStage: 'Top 40 → Semifinals | Top 20 → Finals',
    venue: 'Hall 10', kitOffice: 'Hall 10',
    courts: '3 Stages',
    organizer: 'My Whoosh',
    description: 'Cycling across 3 stages: Road Race, Hill Climb, Team Time Trial. Women compete July 3–5, Men compete July 10–12. 5 teams per session, 45–60 min races.',
    schedule: 'Women: July 3–5 | Men: July 10–12', ageGroups: ['Adults — Men & Women'],
    competitionDates: ['July 3', 'July 4', 'July 5', 'July 10', 'July 11', 'July 12'],
    competitionDatesMen: ['July 10', 'July 11', 'July 12'],
    competitionDatesWomen: ['July 3', 'July 4', 'July 5'],
    rules: '3 stages. Road Race (4hr), Hill Climb (4hr), Team Time Trial. Top 40 progress to semis, Top 20 to finals. Each team = 4 riders.',
    awards: ['GC Winner (Trophy)', 'Team Winner (Trophy)', 'Medal — GC and Teams (Men & Women)'],
  },
  {
    // Excel Overview Row13: 50 teams × 2 = 100 | Awards: 38 teams × 2 = 76 (use Overview as latest)
    // Dates: July 11–12 at ADNEC | Format: Singles / Doubles / Relay | Organizer: Muscle Up
    id: 13, name: 'Hyrox', icon: '🏋️', color: '#A78BFA',
    participants: 100, teams: 50, playersPerTeam: 2,
    format: 'Best Timing — Singles / Doubles / Relay',
    groupStage: 'Best timing across all categories',
    venue: 'ADNEC — Hall X', kitOffice: 'Hall X',
    courts: 'Full Hyrox Course',
    organizer: 'Muscle Up',
    description: 'Fitness racing at ADNEC on July 11–12. ADNOC to secure entries. Singles, Doubles, and Relay formats.',
    schedule: 'July 11–12, 2026', ageGroups: ['Adults'],
    competitionDates: ['July 11', 'July 12'],
    rules: 'Official Hyrox Abu Dhabi rules. Singles / Doubles / Relay categories. Best timing wins. ADNEC to secure participant entries.',
    awards: ['Winner — Single / Double / Relay (Men & Women) | Medals: single m&w, doubles m&w, relays m&w'],
  },
];

// ─── TOURNAMENT STATS ───
// Main tournament participants: 1,226 (Excel Tournament Overview, sum of all 13 sports)
// Total expected including Junior League: 1,276 (Kit Distribution PDF operational figure)
// Competition period: June 25 – July 14, 2026 (confirmed from official Flyers document)
// Kit distribution: June 22–25 (Mon–Thu), 1:00 PM – 6:00 PM (Kit Distribution PDF)
// Opening Ceremony: June 25–26, 2026
// Hyrox: July 11–12 at ADNEC (confirmed from official Flyers document)
// Parking: ADNEC Parking A & B | Map: https://maps.app.goo.gl/Gfmg7SddydADFRH6A
export const TOURNAMENT_STATS = {
  totalParticipants: 1226,          // Excel Tournament Overview sum (main tournament)
  totalParticipantsIncJunior: 1276, // Kit Distribution PDF figure (includes Junior League)
  totalSports: 13,
  totalMatches: 488,                // Pending verification from full Excel schedule
  edition: 31,
  communityGroups: 7,
  activities: 20,
  venue: 'ADNEC, Abu Dhabi',
  parking: 'ADNEC Parking A & B',
  parkingMapUrl: 'https://maps.app.goo.gl/Gfmg7SddydADFRH6A',
  kitDistribution: { start: 'June 22', end: 'June 25', timing: '1:00 PM – 6:00 PM' },
  openingCeremony: 'June 25–26, 2026',
  dates: { start: 'June 25', end: 'July 14, 2026', year: 2026 },
  hyroxDate: 'July 11–12, 2026',
  eventDate: new Date('2026-06-22T13:00:00'), // Countdown to kit distribution opening
};

// Community groups verified against Community Plan PDF + Brochure PDF
// Numbering follows Brochure PDF (p.1): Group 1=5-7 Parents, Group 2=7-9, Group 3=10-12, Group 4=13-16
// Schedule times confirmed from Community Plan PDF pp.14-15: 04:00–10:00 PM
// Wristband colors confirmed from Community Plan PDF p.7
// Activities confirmed from Community Plan PDF p.2 + schedule pages
// Each age group is divided into 2 sub-groups of 12 kids each (CP PDF p.14)
// Note: Wristband color for Group 1 (5-7 Parents) not specified in any PDF — pending confirmation
export const COMMUNITY_GROUPS = [
  {
    id: 1, name: 'Little Stars', ageRange: '5-7 with Parents',
    color: '#A78BFA', bgColor: 'rgba(167, 139, 250, 0.1)',
    wristband: 'TBC (not specified in source documents)', participants: null,
    registrationCounter: 'Counter F',
    activities: ['Football Challenges & Fun', 'Obstacle Course', 'Kids Bounce (Bouncy Land)', 'Thamrah Kids Zone', 'DCT Cultural Playground', 'Woolfies Cycling', 'Arts'],
    description: 'A nurturing environment where our youngest participants experience sports with parental support. Parents must be present at all times.',
    icon: '🌟', parentRequired: true,
    schedule: { arrival: '4:00 PM', activities: '4:30 PM – 10:00 PM', note: 'June 22–25' },
    highlights: ['Parent-child activities', 'Gentle introduction to sports', 'Safety-first environment'],
    teamManagers: 1,
    scheduleSaturday: [
      { time: '04:00–04:30', activity: 'Arrival' },
      { time: '04:30–05:00', activity: 'Thamrah Kids Zone' },
      { time: '05:00–05:30', activity: 'DCT Cultural Playground' },
      { time: '05:30–06:00', activity: 'Art' },
      { time: '06:00–07:00', activity: 'Football Challenges & Fun' },
      { time: '07:00–08:00', activity: 'Obstacle Course' },
      { time: '08:00–09:00', activity: 'Kids Bounce' },
      { time: '09:00–10:00', activity: 'Woolfies Cycling' },
    ],
  },
  {
    id: 2, name: 'Young Athletes', ageRange: '7-9',
    color: '#EF4444', bgColor: 'rgba(239, 68, 68, 0.1)',
    wristband: 'Red',
    registrationCounter: 'Counter A',
    participants: null,
    activities: ['Football Tournament (Court 1)', 'Obstacle Course', 'Dodgeball (Inflatable)', 'DCT Cultural Playground', 'Arcade & Simulators', 'Ninja Warrior', 'Woolfies Cycling', 'Bouldering Wall', 'UAE Pro League', 'Mini Golf', 'Escape Room', 'Maze Runner'],
    description: 'Building foundations of sport and teamwork through age-appropriate activities. Each group divided into 2 sub-groups of 12 with a dedicated Team Manager.',
    icon: '🏅', parentRequired: false,
    schedule: { arrival: '4:00 PM', activities: '4:30 PM – 10:00 PM', note: 'June 22–25' },
    highlights: ['Team building focus', 'Multiple activity rotation', 'Dedicated Team Manager per sub-group'],
    teamManagers: 2,
    scheduleSaturday: [
      { time: '04:00–04:30', activity: 'Arrival (Sub-group A: Dodge Ball | Sub-group B: Obstacle Course)' },
      { time: '04:30–05:00', activity: 'Sub-group A: Obstacle Course | Sub-group B: Dodgeball' },
      { time: '05:00–05:30', activity: 'Sub-group A: Escape Room | Sub-group B: DCT Cultural Playground' },
      { time: '05:30–06:00', activity: 'Sub-group A: DCT Cultural Playground | Sub-group B: Escape Room' },
      { time: '06:00–06:30', activity: 'Football Tournament — Court 1' },
      { time: '06:30–07:00', activity: 'Sub-group A: Dodge Ball | Sub-group B: Obstacle Course' },
      { time: '07:00–08:00', activity: 'Sub-group A: DCT Cultural Playground | Sub-group B: Bouldering Wall' },
      { time: '08:00–08:30', activity: 'Sub-group A: Woolfies Cycling | Sub-group B: Arcade + Simulators' },
      { time: '08:30–09:00', activity: 'Sub-group A: Arcade + Simulators | Sub-group B: Mini Golf' },
      { time: '09:00–09:30', activity: 'Sub-group A: UAE Pro League | Sub-group B: Woolfies Cycling' },
      { time: '09:30–10:00', activity: 'Sub-group A: Mini Golf | Sub-group B: UAE Pro League' },
    ],
  },
  {
    id: 3, name: 'Junior Champions', ageRange: '10-12',
    color: '#10B981', bgColor: 'rgba(16, 185, 129, 0.1)',
    wristband: 'Green',
    registrationCounter: 'Counter B',
    participants: null,
    activities: ['Football Tournament (Court 2)', 'Dodge Ball', 'Obstacle Course', 'Bouldering Wall', 'DCT Cultural Playground', 'Arcade & Simulators (UAE Pro League)', 'CrossFit / Gym', 'Pump Track', 'Target Shooting', 'Mini Golf', 'Maze Runner', 'Laser Strike & Target Shooting'],
    description: 'Structured competitive activities with skill challenges. Each group divided into 2 sub-groups of 12 with a dedicated Team Manager.',
    icon: '⚡', parentRequired: false,
    schedule: { arrival: '4:00 PM', activities: '4:30 PM – 10:00 PM', note: 'June 22–25' },
    highlights: ['Competitive format', 'Multiple activity rotation', '20–25 min activity blocks'],
    teamManagers: 2,
    scheduleSaturday: [
      { time: '04:00–04:30', activity: 'Arrival (Sub-group A: Football Tournament Court 2 | Sub-group B: Pump Track)' },
      { time: '04:30–05:00', activity: 'Sub-group A: CrossFit / Gym | Sub-group B: Pump Track' },
      { time: '05:00–05:30', activity: 'Sub-group A: Dodge Ball | Sub-group B: Target Shooting' },
      { time: '05:30–06:00', activity: 'Sub-group A: UAE Pro League | Sub-group B: Dodge Ball' },
      { time: '06:00–06:30', activity: 'Sub-group A: Dodge Ball | Sub-group B: Mini Golf' },
      { time: '06:30–07:00', activity: 'Football Tournament — Court 3' },
      { time: '07:00–08:00', activity: 'Sub-group A: Art | Sub-group B: DCT Cultural Playground' },
      { time: '08:00–08:30', activity: 'Sub-group A: Bouldering Wall | Sub-group B: DCT Cultural Playground' },
      { time: '08:30–09:00', activity: 'Sub-group A: DCT Cultural Playground | Sub-group B: Woolfies Cycling' },
      { time: '09:00–09:30', activity: 'Sub-group A: UAE Pro League | Sub-group B: Arcade + Simulators' },
      { time: '09:30–10:00', activity: 'Sub-group A: Maze Runner | Sub-group B: Laser Strike & Target Shooting' },
    ],
  },
  {
    id: 4, name: 'Teen Athletes', ageRange: '13-16',
    color: '#3B82F6', bgColor: 'rgba(59, 130, 246, 0.1)',
    wristband: 'Blue',
    registrationCounter: 'Counter C',
    participants: null,
    activities: ['Football Tournament (Court 3)', 'CrossFit / Gym', 'Basketball', 'Padel', 'DCT Cultural Playground', 'Mini Golf', 'Pump Track', 'Laser Strike & Target Shooting', 'Ninja Warrior', 'Escape Room', 'Maze Room'],
    description: 'High-energy competitive activities with structured formats. Each group divided into 2 sub-groups of 12 with a dedicated Team Manager.',
    icon: '🔥', parentRequired: false,
    schedule: { arrival: '4:00 PM', activities: '4:30 PM – 10:00 PM', note: 'June 22–25' },
    highlights: ['Tournament-based formats', 'Longer activity blocks (25–30 min)', 'Leadership opportunities'],
    teamManagers: 2,
    scheduleSaturday: [
      { time: '04:00–04:30', activity: 'Arrival (Sub-group A: CrossFit / Gym | Sub-group B: Padel Female)' },
      { time: '04:30–05:00', activity: 'Sub-group A: Maze Room | Sub-group B: CrossFit / Gym (swap)' },
      { time: '05:00–05:30', activity: 'Sub-group A: Mini Golf | Sub-group B: Art' },
      { time: '05:30–06:00', activity: 'Sub-group A: Football Challenges | Sub-group B: Football Challenges' },
      { time: '06:00–06:30', activity: 'Sub-group A: UAE Pro League | Sub-group B: DCT Cultural Playground' },
      { time: '06:30–07:00', activity: 'Escape Room (runner)' },
      { time: '07:00–08:00', activity: 'Sub-group A: Dodge Ball | Sub-group B: Ninja Warrior' },
      { time: '08:00–08:30', activity: 'Sub-group A: Mini Golf | Sub-group B: Obstacle Course' },
      { time: '08:30–09:00', activity: 'Running Track' },
      { time: '09:00–09:30', activity: 'Sub-group A: Padel | Sub-group B: Mini Golf' },
      { time: '09:30–10:00', activity: 'Sub-group A: Ninja Warrior | Sub-group B: Mini Golf' },
    ],
  },
  {
    id: 5, name: 'Girls (7-10)', ageRange: 'Girls 7-10',
    color: '#F472B6', bgColor: 'rgba(244, 114, 182, 0.1)',
    wristband: 'Pink',
    registrationCounter: 'Counter D',
    participants: null,
    activities: ['Basketball', 'Obstacle Course', 'Woolfies Cycling', 'DCT Cultural Playground', 'Dodge Ball', 'Escape Room', 'Thamrah Kids Zone', 'Badminton', 'Mini Golf'],
    description: 'Dedicated girls-only activities in a safe, encouraging environment. Counter D at registration.',
    icon: '💪', parentRequired: false,
    schedule: { arrival: '4:00 PM', activities: '4:30 PM – 10:00 PM', note: 'June 22–25' },
    highlights: ['Girls-only dedicated sessions', 'Confidence building', 'Variety of activities'],
    teamManagers: 2,
  },
  {
    id: 6, name: 'Girls (11-14)', ageRange: 'Girls 11-14',
    color: '#FB923C', bgColor: 'rgba(251, 146, 60, 0.1)',
    wristband: 'Orange',
    registrationCounter: 'Counter E',
    participants: null,
    activities: ['Padel (Female)', 'Basketball', 'Woolfies Cycling', 'Obstacle Course', 'DCT Cultural Playground', 'Mini Golf', 'Badminton', 'Escape Runner', 'Maze Runner', 'Laser Strike & Target Shooting'],
    description: 'Competitive multi-activity program for teenage girls. Counter E at registration.',
    icon: '🏆', parentRequired: false,
    schedule: { arrival: '4:00 PM', activities: '4:30 PM – 10:00 PM', note: 'June 22–25' },
    highlights: ['Competitive session formats', 'Girls-only space', 'Sports and entertainment mix'],
    teamManagers: 2,
  },
  {
    id: 7, name: 'Women, Moms & Admin', ageRange: 'Women / Administrative Staff & Mothers (Kids 4-7)',
    color: '#FBBF24', bgColor: 'rgba(251, 191, 36, 0.1)',
    wristband: 'TBC (not specified in source documents)',
    registrationCounter: 'Counter F (Parents + Kids Age 4–7)',
    participants: null,
    activities: ['Padel (Female)', 'Football Challenges & Fun', 'DCT Cultural Playground', 'Thamrah Kids Zone', 'Obstacle Course', 'Art', 'CrossFit / Gym'],
    description: 'Inclusive recreational and active sessions for women, administrative staff, and mothers with young children. Parents must be present with children.',
    icon: '🌺', parentRequired: true,
    schedule: { arrival: '4:00 PM', activities: '4:30 PM – 10:00 PM', note: 'June 22–25' },
    highlights: ['Inclusive environment', 'Recreational and active mix', 'Mothers with kids (age 4–7)'],
    teamManagers: 2,
  },
];

// Journey stages verified against Community Plan PDF p.3 (7-stage order)
// IMPORTANT: Kit Collection is Stage 4 — confirmed from CP PDF. This is BEFORE Changing Area.
// Registration counters confirmed from CP PDF p.5.
// Hall 7 as community entry point confirmed from CP PDF p.4.
// Changing area: men = Blue box, women = Red box (CP PDF p.9).
export const JOURNEY_STAGES = [
  {
    id: 1, name: 'Arrival', icon: '🚪', color: '#0891B2',
    location: 'Hall 7 — Main Entrance', duration: '5-10 mins',
    description: 'Participants enter through the designated entry gate at Hall 7. Staff welcome participants and provide initial flow control.',
    steps: [
      'Enter through Hall 7 designated entry gate',
      'Staff welcome and provide initial direction guidance',
      'Follow signage toward Registration area',
      'Registration desks are ready 60 minutes before activities begin',
      'Ushers and volunteers deployed at all entry points',
    ],
    keyConsiderations: ['Avoid congestion at entry points', 'Prioritize accessibility for People of Determination', 'Maintain emergency access routes'],
    tips: 'Arrive at 4:00 PM. Activities begin at 4:30 PM. Ushers will guide you from the entrance.',
    staffContact: 'Arrival Coordinator — Hall 7 Main Gate',
    accessible: true,
  },
  {
    id: 2, name: 'Registration', icon: '📋', color: '#D4A574',
    location: 'Hall 7 — Counters A–F', duration: '10-15 mins',
    description: 'Verify participant details, confirm group/age category, and mark attendance in the system. Bibs are issued directly after registration.',
    steps: [
      'Queue at your assigned age-group counter',
      'Present Emirates ID / Company ID (parents must accompany children)',
      'Registration staff verify name against master list',
      'Confirm emergency contact information',
      'Receive attendance confirmation — bibs issued immediately at this stage',
    ],
    counters: [
      { counter: 'Counter A', group: 'Ages 7–9' },
      { counter: 'Counter B', group: 'Ages 10–12' },
      { counter: 'Counter C', group: 'Ages 13–16' },
      { counter: 'Counter D', group: 'Girls Ages 7–10' },
      { counter: 'Counter E', group: 'Girls Ages 11–14' },
      { counter: 'Counter F', group: 'Parents + Kids Age 4–7' },
    ],
    keyConsiderations: ['Fast processing times', 'Clear signage for age groups', 'Backup registration lists available'],
    tips: 'Have Emirates ID or Company ID ready. Parents must be present with their children.',
    staffContact: 'Registration Lead — Hall 7 Counters A–F',
    accessible: true,
  },
  {
    id: 3, name: 'Wristband Issuance', icon: '🎗️', color: '#A78BFA',
    location: 'Hall 7 — Wristband Station', duration: '2-3 mins',
    description: 'Wristbands are issued immediately after registration confirmation. Color-coded by age group for access control and safety identification.',
    steps: [
      'Proceed to Wristband Station directly after registration',
      'Receive color-coded wristband based on your age group',
      'Staff verifies proper fitting on wrist',
      'Emergency contact number is written on the wristband',
      'Do NOT remove wristband during the event — report damage to staff immediately',
    ],
    wristbandColors: [
      { group: 'Ages 7–9', color: 'Red', hex: '#EF4444' },
      { group: 'Ages 10–12', color: 'Green', hex: '#10B981' },
      { group: 'Ages 13–16', color: 'Blue', hex: '#3B82F6' },
      { group: 'Girls 7–10', color: 'Pink', hex: '#F472B6' },
      { group: 'Girls 11–14', color: 'Orange', hex: '#FB923C' },
    ],
    keyConsiderations: ['Prevent unauthorized access', 'Maintain inventory control'],
    tips: 'Your wristband color determines your schedule and access zones. Keep it on for the full event.',
    staffContact: 'Wristband Supervisor — Hall 7',
    accessible: true,
  },
  {
    id: 4, name: 'Kit Collection', icon: '👕', color: '#10B981',
    location: 'Hall 7 Area — Community Registration Desk', duration: '5-10 mins',
    description: 'Community participants receive their bibs at the Community desk. Adults Main tournament players collect jerseys from their assigned organizer office (Offices 2–10).',
    steps: [
      'Community participants: proceed to Community Registration Desk / Hall 7 area',
      'Tournament players: proceed to assigned sport organizer office (see Hall & Office guide)',
      'Staff checks name against master list and ID/guardian details',
      'Bib (community) or jersey (tournament players) is issued after confirmation',
      'Sign the delivery note before receiving your kit',
      'Tracker is updated immediately — you are now cleared to proceed',
    ],
    kitRules: [
      'No Registration = No Jersey',
      'No ID = No Jersey',
      'No Signature = No Handover',
      'Community players receive Bibs only — no full jersey',
    ],
    keyConsiderations: ['Community = Bibs only, not jerseys', 'Non-registered players require stamped paper from registration desk', 'Adults Main: 24-hour cut-off rule applies'],
    tips: 'If your name is not on the list, go to the Late Registration Help Desk — do NOT queue at the jersey office.',
    staffContact: 'Community Desk Lead — Hall 7 Area',
    accessible: true,
  },
  {
    id: 5, name: 'Changing Area', icon: '🔄', color: '#F59E0B',
    location: 'ADNEC Changing Facilities', duration: '10-15 mins',
    description: 'Gender-separated changing areas. Men\'s changing area is marked by a Blue Box; Women\'s changing area is marked by a Red Box.',
    steps: [
      'Follow directional signage to your designated changing zone',
      'Men: proceed to Blue Box changing area',
      'Women: proceed to Red Box changing area',
      'Monitor occupancy levels — staff manage flow',
      'Maintain cleanliness and proceed toward next stage when ready',
    ],
    keyConsiderations: ['Privacy and safety are priorities', 'Efficient participant flow between areas', 'Staff supervise entry/exit'],
    tips: 'Changing facilities are clearly color-coded. Follow staff guidance if areas are at capacity.',
    staffContact: 'Facilities Coordinator — Changing Area',
    accessible: true,
  },
  {
    id: 6, name: 'Activity Allocation', icon: '📍', color: '#06B6D4',
    location: 'Designated Meeting Point', duration: '5-10 mins',
    description: 'Participants are directed to their assigned activity meeting point, greeted, and given orientation. Sessions and movement between zones are coordinated here.',
    steps: [
      'Proceed to your assigned group meeting point',
      'Team Manager greets and checks assigned sessions',
      'Review your activity schedule for the session',
      'Receive directions to first activity zone',
      'Team Manager coordinates movement between stations',
    ],
    keyConsiderations: ['Minimize delays between activities', 'Prevent overcrowding at stations', 'Keep activities running on schedule'],
    tips: 'Your Team Manager is your point of contact throughout the event. Stay with your group.',
    staffContact: 'Team Manager (1 per sub-group of 12)',
    accessible: true,
  },
  {
    id: 7, name: 'Activities Zone', icon: '🏆', color: '#EF4444',
    location: 'ADNEC Activity Halls & Outdoor Zones', duration: '4:30 PM – 10:00 PM',
    description: 'Rotate through your assigned activity stations. Supervised gameplay, scoring, and safety management throughout.',
    steps: [
      'Navigate to first activity with your Team Manager',
      'Rotate through assigned stations per your schedule',
      'Supervised gameplay and scoring at all sports activities',
      'DCT Cultural Playground, entertainment, and active stations available between rotations',
      'Activities end at 10:00 PM — follow exit signage to designated pickup areas',
    ],
    keyConsiderations: ['Safety and fair participation at all stations', 'Hydration stations available throughout', 'Medical staff on standby'],
    tips: 'Activity blocks are 15–30 minutes depending on your group age. Your Team Manager manages transitions.',
    staffContact: 'Activity Coordinators per station — see event signage',
    accessible: true,
  },
];

export const VENUE_ZONES = [
  { id: 'hall2', name: 'Hall 2', label: 'Padel & Badminton', color: '#06B6D4', x: 20, y: 20, w: 20, h: 18, icon: '🎾' },
  { id: 'hall3', name: 'Hall 3', label: 'Handball', color: '#EF4444', x: 44, y: 20, w: 16, h: 18, icon: '🤾' },
  { id: 'hall4', name: 'Hall 4', label: 'Basketball & Volleyball', color: '#EA580C', x: 64, y: 20, w: 22, h: 18, icon: '🏀' },
  { id: 'hall6', name: 'Hall 6', label: 'Action Cricket & Chess', color: '#D97706', x: 20, y: 44, w: 20, h: 18, icon: '🏏' },
  { id: 'hall7', name: 'Hall 7', label: 'Registration & Community Zone', color: '#D4A574', x: 44, y: 44, w: 22, h: 18, icon: '📋' },
  { id: 'hall10_11', name: 'Halls 10 & 11', label: 'Football (3 Pitches)', color: '#10B981', x: 70, y: 44, w: 18, h: 18, icon: '⚽' },
  { id: 'hall9_10kit', name: 'Hall 9-10', label: 'Football Kit Distribution', color: '#059669', x: 70, y: 66, w: 18, h: 14, icon: '👕' },
  { id: 'hall10cycling', name: 'Hall 10', label: 'Cycling', color: '#0891B2', x: 20, y: 68, w: 18, h: 14, icon: '🚴' },
  { id: 'hall12', name: 'Hall 12', label: 'Jiu-Jitsu', color: '#EC4899', x: 42, y: 68, w: 16, h: 14, icon: '🥋' },
  { id: 'hallX', name: 'Hall X', label: 'Hyrox (July 11–12)', color: '#A78BFA', x: 62, y: 66, w: 6, h: 16, icon: '🏋️' },
  { id: 'medical', name: 'Medical', label: 'Medical Center & First Aid', color: '#EF4444', x: 20, y: 5, w: 12, h: 12, icon: '🏥' },
  { id: 'food', name: 'Food Court', label: 'Food & Beverage Area', color: '#F97316', x: 73, y: 5, w: 17, h: 12, icon: '🍽️' },
  { id: 'parking', name: 'Parking A & B', label: 'ADNEC Parking A & B', color: '#64748B', x: 46, y: 5, w: 22, h: 12, icon: '🅿️' },
];

export const FAQS = [
  {
    category: 'Registration',
    questions: [
      { q: 'How do I register for the tournament?', a: 'Register through the official ADNOC HR portal. Registration closes June 15, 2026. You\'ll receive a confirmation email with your registration number.' },
      { q: 'Can I register on the day of the event?', a: 'Walk-in registration may be available for limited activities, subject to capacity. Pre-registration is strongly recommended.' },
      { q: 'What documents do I need to bring?', a: 'Bring your ADNOC Employee ID card and your registration confirmation email/number. Parents accompanying children should also bring child\'s ID.' },
    ]
  },
  {
    category: 'Schedule & Activities',
    questions: [
      { q: 'How do I find out my match schedule?', a: 'Your personal schedule will be available in the Participant Portal 48 hours before the event. You\'ll also receive it at Registration on the day.' },
      { q: 'Can I participate in multiple sports?', a: 'Yes! You can register for up to 3 sports/activities, subject to schedule availability and age group requirements.' },
      { q: 'What if my match time conflicts with another activity?', a: 'Contact the Activity Coordinator at the Allocation Hub. They can help resolve schedule conflicts when possible.' },
    ]
  },
  {
    category: 'Kit Distribution',
    questions: [
      { q: 'When and where do I collect my sports kit?', a: 'Kits are distributed June 22–24 (1:00 PM – 6:00 PM) at your sport\'s assigned hall. Adults collect from their sport\'s kit distribution room (e.g. Hall 4 for Basketball/Volleyball, Hall 3 for Handball, Hall 6 for Cricket, Hall 2 for Padel/Badminton, Hall 9-10 for Football). Junior participants must collect on-site.' },
      { q: 'What if my kit size is wrong?', a: 'Visit the Kit Exchange Counter (Hall 7, near Counter F) with your original kit and receipt. Exchanges are available subject to stock availability.' },
      { q: 'Can someone else collect my kit?', a: 'Team Captains can collect kits for Team Building groups only. Individual participants must collect their own kit with ID verification.' },
    ]
  },
  {
    category: 'Venue & Facilities',
    questions: [
      { q: 'Is there parking available at ADNEC?', a: 'Yes, dedicated participant parking is available at ADNEC Parking A & B. View the parking map at https://maps.app.goo.gl/Gfmg7SddydADFRH6A. Arrive early as spaces are limited.' },
      { q: 'Are there food and beverage options?', a: 'Yes, Food Court located at the north end of ADNEC offers a variety of options. Healthy snacks and water stations are also at all venues. No outside food in competition areas.' },
      { q: 'What accessibility facilities are available?', a: 'ADNEC is fully accessible. Wheelchair access, accessible restrooms, hearing loop systems, and dedicated staff for People of Determination are available at all entry points.' },
    ]
  },
  {
    category: 'Safety & Emergency',
    questions: [
      { q: 'What are the emergency procedures?', a: 'In case of emergency, alert the nearest staff member or call Event Emergency: +971-2-XXX-XXXX. First Aid stations are at each hall entrance. Assembly point is at the North Parking Area.' },
      { q: 'Is there medical support on-site?', a: 'Yes, qualified medical staff and first aid teams are stationed at Hall 7 Medical Center and each competition venue. An ambulance is on standby.' },
      { q: 'What if I lose my wristband?', a: 'Report immediately to the nearest Registration Counter or Staff Help Desk. Identity verification will be required before a replacement wristband is issued.' },
    ]
  },
];
