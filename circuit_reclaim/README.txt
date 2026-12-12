CIRCUIT RECLAIM — NORMAL ESCORT EDITION

Extract the ZIP and open index.html. Keep the equipment and portraits folders
beside it. No internet connection or web server is required.

NEW CHANGES — NORMAL LINKED DROID SPEED
- Linked droids follow and regroup at no more than their own normal
  movement speed. No catch-up boost, regardless of the commander's
  speed. Suppression still slows them normally.
- The 864 retains its 200-unit/second speed; slower followers can
  fall behind and lose the link under the existing range rules.

PREVIOUS CHANGES — OVERSEER SPEED
- Model 864 movement speed increased from 106 to 200 units/second.
  Only the High Commander 999 has a higher base movement speed.
  Applies to player and NPC chassis. Commanded units follow at their
  normal chassis speeds; other command behavior is unchanged.

PREVIOUS CHANGES — MULTIPLE SIMULTANEOUS MARKS
- Scanner models 623 and 646 can identify several visible droids
  during one scan window. Each target has a separate dwell time and
  a separate 30-second mark. An active mark cannot be refreshed.
- Armed droids pursue their nearest valid marked target, then retarget
  if it is destroyed or its mark expires. Sentries return to their
  posts after their valid marks are gone. Command models ignore false
  marks as before; genuine player marks still trigger security.
- Every visible marked droid has its own countdown ring. The HUD
  shows each active local mark and its remaining time.
- The scan continues until the active window expires, or the player
  stops it. Recharge durations are unchanged.

PREVIOUS CHANGES — SURVEYOR 623 RECHARGE
- Model 623 now recharges its scanner in 3 seconds, down from 10.
  Its 5-second scan duration and 2.4-second identification dwell
  remain unchanged. Model 646 retains its existing recharge.

PREVIOUS CHANGES — POSSESSION TIME LIMIT
- Player-controlled models 500 and above have a limited lifetime.
  Model rank scales linearly from 300 seconds at 500 to exactly 100
  seconds at 999. Models below 500 have unlimited control time.
- A countdown and remaining-time gauge appear in the HUD. During
  the final 15 seconds the occupied droid flashes red, with a warning
  sound and a countdown above its chassis.
- At zero, the occupied chassis goes offline and the original 001
  probe returns automatically, with no additional reserve penalty.
- Successful transfer or a test-mode chassis selection starts a fresh
  timer; changing decks and failed transfers do not refill it.
  The timer counts active play only (paused menus and puzzles do
  not consume time). Enemy droids have no possession timer.

PREVIOUS CHANGES — REACTOR HAND
- Model 383 radiation damage radius increased from 58 to 85 units.
  Both player-controlled and NPC reactor hands use the larger area.
- Press Space (or the mobile action button) to grab the nearest visible
  droid within 48 units. The held target takes double damage from every
  source, including 16 per half-second radiation tick. Space releases.
- The held target moves with the player and can fire back. The grip
  releases if obstructed, the target dies, the player changes chassis,
  changes decks or begins transfer. Walls still block radiation.
- A visible tether and GRABBED ×2 indicator show the held target.

PREVIOUS CHANGES — AUTOMATIC KEYCARD ACCESS
- Recovering a keycard immediately authorizes linked door interlocks
  and unlocks the next clearance color. No terminal visit required.
  The door itself still requires its local circuit-routing puzzle.
- Consoles display access status; engineering components are still
  required where applicable. Clearance and keycards persist between
  decks and transfers. Existing level files remain compatible.

NEW CHANGES — 572 CHARGE GAUGE
- Model 572 has a 1.5-second cooldown between suppression field
  activations, for both the player and enemy droids.
- The HUD shows charge percentage, time remaining, and READY.
  Visible 572 droids also have a small charge bar. The mobile action
  button shows recharge time. Deck travel does not reset cooldown.
- The existing 3.2-second field duration and 75% movement reduction
  are unchanged.

PREVIOUS CHANGES — STRONGER SUPPRESSION
- Model 572 Containment now reduces affected droids to 25% movement
  speed (75% reduction). Movement returns to normal outside the field.
  Field radius, damage and duration are unchanged. HUD, field labels,
  and the droid catalog reflect the new strength.

PREVIOUS CHANGES — CIRCUIT LOCK PUZZLE
- The door lock minigame is a genuine wiring puzzle. Rotate tiles to
  route power from the green input on the left to the lock on the right.
  Every tile must be powered, and every wire end must match its neighbor
  or the designated external terminal. Powered wires glow green;
  unpowered wires are grey; amber dots identify disconnected ends.
- Decks 1–8 use 4×4 circuits; Decks 9–12 use 5×5 circuits. A randomized
  spanning-tree layout guarantees a valid solution. The initial
  arrangement is scrambled. No time limit or failure penalty.
- Click/tap tiles to rotate, or use the arrow keys to select and
  Space/Enter to rotate. H or Hint aligns one tile (three hints per
  board). Reset restores its initial scramble and hints; Esc cancels.
  Returning to the same door preserves progress during the mission.
- Access codes and two-component seal requirements still apply.
  A completed circuit unlocks its door permanently and marks the
  seal puzzle completed; the player earns the existing 30 points.
- Automated tests: 1,000 generated boards had valid solutions;
  all six existing locked doors respected requirements and unlocked
  through the new puzzle. All 12 decks simulated/rendered with
  existing gameplay intact. Manual browser testing is outstanding.

PREVIOUS CHANGES — RECON EDITION
- Press Q or click/tap Detach to voluntarily abandon an occupied chassis
  and return to the unique 001 probe. The former chassis is inactive,
  nonblocking, and remains on its deck as an offline shell. No extra
  score, hostile, or core reserve change. The probe restores its last
  integrity. Detaching releases linked droids, unloads cargo and clears
  the old chassis' scan/command modes and security mark.
- 001: press Space to drop a numbered waypoint at the current position,
  or press Space within 24 units of an existing waypoint to remove it.
  Up to 40 per deck; markers persist on that deck for the mission and
  appear on the playfield and wall-console floor map. A new mission
  clears them. F remains available to lift bridge materials/emergency
  freight; Space installs or unloads carried cargo.
- Droid visibility: a clear sightline from the player is required.
  Closed/locked doors, walls and solid fixtures hide hostile droids,
  their status indicators and associated hidden effects. Open doors
  allow sight through the doorway. Console floor maps also hide
  obstructed droid locations. Static floor plans remain visible.
- Automated checks passed: all 12 decks load/render/update, voluntary
  detachment and command release, waypoint numbering and persistence,
  probe bridge pickup, closed/open/locked door visibility, and actual
  canvas and console-map droid filtering. Manual browser playtesting
  remains outstanding.

PREVIOUS CHANGES — DOOR EDITOR FIX
- Select any door, then click Delete (or press Delete with the map selected).
  It leaves the two doorway floor tiles open. Room and maze-link references
  are updated automatically, so rooms no longer need to have a door.
- Removing an access-controlled door detaches its local interlock, but the
  access terminal, code and next clearance group remain functional.
- If a door has an attached seal puzzle or freight barricade, the editor
  asks before removing that puzzle or converting the freight to a regular
  crate. Other puzzles and cargo remain intact. Undo/Redo restores all
  dependent objects and their references together.
- The runtime supports doorless rooms in maps, NPC navigation and access
  menus. All 152 original doors were tested for individual deletion and
  validation; all 12 decks also loaded and simulated with every door
  removed. Editor delete, confirmation, undo and redo tests passed.
  Full manual browser testing remains outstanding.

PREVIOUS CHANGES — OVERSEER ESCORT
- Linked droids actively follow their moving 864 Overseer, prioritizing
  regrouping before reaching the edge of the 125-unit command field.
  They resume combat once close again and cannot chase targets beyond
  the inner escort ring. Armed units can still fire while regrouping.
- Direct steering in open rooms, traffic avoidance, and door-aware
  pathfinding keep the group moving. Chassis use their own normal
  movement speed while escorting. New recruits must still be
  visible and within 125 units; existing links survive blocked sight.
- If a follower briefly falls outside the field, it has 1.2 seconds to
  get back within range, up to a hard separation limit of 185 units.
  During that time it prioritizes catching up, not attacking. Field
  expiry, death, deck changes and transfers still release linked units.
- The original 10-second command duration, 5-second cooldown, target
  priority, infighting and command immunity are unchanged. Both player
  and NPC Overseers use the new behavior.
- Automated tests: moving escort, sliding door crossing, range recovery,
  lost-link release, pursuit leash, NPC escorts, field expiry, and all
  twelve existing levels loading and simulating. Full manual gameplay
  testing is not performed.

PREVIOUS CHANGES — LEVEL EDITOR
- Game: open index.html. Editor: open level-editor.html. Both work offline.
- All twelve decks are separate files under levels/, deck-01.js through
  deck-12.js. The game loads those authored maps directly instead of
  procedurally generating them at startup. New missions reset runtime
  state from the files. Codes and droid spawn positions are now fixed
  until edited; droid movement, combat and transfer remain dynamic.
- Choose a deck in the editor, then paint floor, walls, empty space or
  broken floor. Use Door to place a two-tile sliding door; then drag a
  Room rectangle beside a door and choose its theme. Use the object tools
  to add droids, wall consoles, repair pads, equipment, cargo and codes.
- Select objects by clicking the map or by the right-hand object list.
  Change properties and click Apply. Move places an object on the next
  clicked tile. Door deletion repairs its references automatically. Other referenced
  objects must be reassigned before deletion. Room bounds and puzzle component
  coordinates can be changed in the inspector. Advanced object data
  presents all fields, including nested bridge and lock puzzle references.
- Resize square decks, toggle layers, zoom/fit, and use Undo/Redo.
  Validate checks tile geometry, required lift stops, progression codes,
  unique commander, object references and potential disconnected areas.
  Red errors block export; warnings can be reviewed and accepted.
- Save level downloads the matching deck-XX.js. Replace that exact file
  in the game's levels/ folder (not the editor's HTML file). If your browser
  adds a suffix to the downloaded filename, remove that suffix. Reload
  the game and begin a new mission. Open level file imports a modified
  .js or plain JSON definition. Save each deck before switching.
- Use the existing in-game Testing Mode to jump to any deck and test
  any chassis. The ship route topology and clearance group of each
  deck remain fixed; moving the elevator landing is allowed. The
  game is still a twelve-deck campaign with one unique 001 and 999.

LEVEL FILE FORMAT (version 1)
- Each JS file registers one JSON-compatible data object in SHIP_LEVELS.
  It is plain editable data; script loading allows offline file:// use
  without browser fetch restrictions. The editor parses the data without
  executing imported scripts. Only use trusted files in the game folder.
- w/h = square dimensions in tiles. map[y][x] codes: 0 floor, 1 wall,
  2 void, 3 solid equipment footprint, 4 bridge gap.
- Object x/y are world pixels (32 per tile); tile centers use x*32+16.
  Rooms use inclusive tile bounds. Doors occupy two adjacent tiles;
  horizontal centers are at the boundary between the tiles and
  vertical centers are at the boundary between rows.
- rooms, doors, lifts, consoles, repairs, enemies, codePads, props,
  cargo and puzzles are separate arrays. References (door, room, parent,
  handler, freightAssignment, mazeLinks) are zero-based array indices.
  null means no optional reference. A cargo room of -1 means corridor.
  Droid types are stored as three-digit model strings, not index numbers.
- The bridge puzzle stores gap cells, sections and construction blocks.
  Seal puzzles store a linked door and collectible parts. The inspector
  advanced JSON field allows changing these details. A linked door must
  also be locked to enforce its puzzle or access requirement.
- Access codes use four-character digit strings and zero-based target
  deck indices. Campaign clearance colors and lift routes are defined
  in catalog.js and the game. Keep the catalog and level-format.js with
  the game and the editor.
- Validation and game simulation were exercised for all twelve decks;
  editor operations and serialization were tested in a JavaScript test
  harness. Visual browser inspection could not be completed here.

PREVIOUS CHANGES — OVERSEER
- 864 Overseer (800 class), 230 HP, speed 200, transfer security 4/5.
  Space activates its moving 125-unit command field for 10 seconds,
  followed by 5 seconds of recharge. Nearby visible ordinary droids
  defend the commander and attack outside threats. If none remain,
  commanded units turn on each other. A lone commanded unit guards
  the owner. Armed units use their weapons; unarmed droids ram.
- Command models 819, 864 and 999 are immune to forced recruitment.
  The player is not forcibly controlled. NPC Overseers activate when
  threatened. Droids return to normal duties on release or expiry.
- Purple field circle, LINK markers, active/recharge gauge and unique
  portrait. Model 864 appears on Tactical Operations and Command decks.
  All original droid models remain, now 27 total; 999 remains unique.

PREVIOUS CHANGES — RANKED CLASSES
- Model serials have been reassigned to functional hundred-series:
  000: unique 001 Probe
  100: light workers (112 Courier, 115 Porter, 119 Cleaner, 174 Runner)
  200: medium workers (227 Technician, 231 Inspector, 254 Medic, 259 Maintenance)
  300: heavy workers (337 Loader, 342 Fabricator, 383 Reactor Hand, 395 Arc Welder)
  500: security / light combat (505 Sentry, 512 Sentinel, 528 Interceptor,
       543 Warden, 572 Containment)
  600: scanners (623 Surveyor, 646 Analyst)
  700: heavy combat (731 Bulwark, 754 Vanguard, 768 Bastion, 787 Enforcer)
  800: command (819 Command Core, 864 Overseer)
  900: unique 999 High Commander, as before
  400 remains reserved. Existing abilities, stats, deck populations and
  difficulty are unchanged. All portrait filenames and special behavior
  references have been migrated.
- All wall consoles offer a Droid classes registry with collapsible
  class groups, local portraits, duty, armament, HP, speed and security.
  Current droid information, HUD and test chassis menu show the class.
- Refined graphics: model-specific body shapes and role modules,
  class-colored chassis identification rails, metallic finishes,
  continuous multi-layer bulkheads replacing individual wall blocks,
  room lighting/reflections, LED floor inlays, improved station details,
  and clearance-colored room sign accents. Existing equipment and portrait
  assets are retained.

PREVIOUS CHANGES — LOCKWORK
- Each locked door has a local red access panel on its corridor side.
  Approach and press F / Interact. Required access codes are authorized
  automatically on pickup; engineering vaults still require
  both components. These prerequisites authorize the interlock, but the
  physical door opens only after the circuit puzzle.
- Local interlocks now use the circuit-routing puzzle described above.
  No timeout; Esc cancels and preserves progress.
- Model 623: 5 seconds of active scanning, then 3 seconds of recharge.
  Model 646: 3 seconds active, then 8 seconds of recharge. Both player
  and NPC scanners use these cycles. A successful mark, manual stop,
  or scan timeout starts a recharge. Space cannot bypass the cooldown.
  The scanner HUD and NPC status bars show scan duration/recharge.
- Floor maps show L for locked door panels.

PREVIOUS CHANGES — COMMAND SECURITY
- Transfer duel opens in a full-viewport overlay with a wider board,
  enlarged buttons and more readable labels; landscape phones use a
  side-by-side score panel and circuit board. Difficulty is unchanged.
- Command Core 819, Overseer 864 and High Commander 999 independently validate alarms.
  They ignore false marks applied to other droids and remain on patrol
  or attack the player as appropriate. Even a false mark on a command
  chassis does not cause it to flee. Ordinary armed droids still react
  to such marks. Genuine security alerts against the player still
  summon command-class droids.
- The 30-second mark gauge and expiry rules remain unchanged.

PREVIOUS CHANGES — ENHANCED SYSTEMS
- Security countdown: red HUD bar identifies the marked droid and displays
  remaining seconds. A red ring around the marked chassis depletes over
  the 30-second duration, with a visible numerical timer. The player
  countdown remains visible when visiting another deck.
- Marks on enemy droids and the player expire on all decks. Pursuit orders
  and pending targeted attacks are cleared; sentries return to guard posts.
  A five-second grace period prevents immediate re-marking.
- Easier signal duel: 40 seconds, 9–10 player pulses against 3–6 hostile
  pulses, slower and less exact AI, highlighted recommended injectors.
  A tie succeeds if at least one core is controlled by the player.
- Graphics: smoother original role-specific chassis, detailed metal panels,
  lighting strips, beveled bulkheads, room signage, door tracks, illuminated
  station screens and weapon tracers. All original level layouts and
  standalone equipment/portrait assets are retained.

PREVIOUS CHANGES — MOBILE & SIGNAL DUEL
- Mobile controls: automatically enabled on coarse-pointer devices and
  manually toggled by the Mobile controls button. Use the virtual joystick
  to move in any direction; hold Fire or use the chassis ability, Transfer,
  and Interact independently. Keyboard and mouse remain available.
- Portrait and landscape layouts; touch and keyboard menus.
- Transfer mini-game: a competitive original signal-control circuit board.
  Spend a limited number of green pulses on single-use injectors. Each
  injector lists its linked cores; the defender sends amber counter-pulses.
  Positive core charge belongs to you, negative charge to the defender,
  and zero is neutral. Control at least as many cores as the defender when
  the 40-second timer or both pulse reserves run out; at least one green
  core is required.
  Tap an injector or select with Up/Down and fire using Space or Enter.
  Stronger droids have more and smarter counter-pulses. A successful
  transfer still automatically disables transfer mode.
- All existing maps, deck rosters, special abilities and assets retained.

PREVIOUS CHANGES — TRAFFIC & DECK SPECIALIZATION
- Droids now treat other chassis as occupied space, steer around traffic,
  reserve separate destination tiles, and replan when their path is blocked.
  NPCs that overlap are separated into free floor space.
- 174 Runner: the phase-drive gauge displays live recharge percentage and
  time remaining, with an additional small gauge underneath the chassis.
- Deck populations favor deck-specific jobs: six of ten Reactor Services
  droids are 383 Reactor Hands; freight decks favor cargo and logistics,
  Engineering and Maintenance favor repair specialists, Research favors
  scanners, and the upper decks contain more armed security droids.
- Reactor Hands patrol local work stations instead of all targeting one
  reactor. All 26 hostile models are present across the ship; 999 is unique.

PREVIOUS CHANGES — PHASE & ENERGY
- Playfield scale: twice the previous displayed width and height (four times
  the rendered deck area), and twice the droid sprite size. Collision and door
  clearances scale together. The underlying themed maze layout is retained.
- Navigation: automatic doors open ahead of NPCs; droids retain their path
  through openings and yield to one another instead of bouncing in doorways.
- Every freight barricade has an assigned reachable cargo-handling droid.
  If the worker is absent and no other reachable worker remains, emergency
  pickup by the player's chassis prevents a permanent lockout.
- 731 Bulwark: hold Space to continuously attack the closest visible droid
  within medium range. 8 damage every 0.2 seconds (40 HP/s), stops when
  released. The beam does not pass through walls.
- 231 Inspector: unarmed; hold Space to activate the grey cloaking field.
  Other droids ignore the cloaked chassis, even during a security alert.
  Release Space to reveal it. Environmental radiation remains hazardous.
- 174 Runner: face a wall and press Space to phase across it into clear floor.
  Ten-second recharge after a successful jump. No jump across hull voids or
  the Habitation bridge breach.
- Security marks: expire after 30 active gameplay seconds even across deck
  changes; sentries return to their posts. A five-second immunity prevents
  immediate re-marking after expiration.

NEW DECK LAYOUTS
- The twelve decks retain their proportional ship-map sizes, clearance colors,
  elevator routes, puzzle locks and guard posts.
- Central corridors are interrupted by bulkheads, forcing travel through
  interconnected compartments. Direct room-to-room sliding doors, alternate
  routes and annex rooms produce winding layouts.
- 47 original standalone SVG equipment sprites furnish the ship, with room-
  specific flooring, multi-tile cover and functional equipment placement.
- Habitation: bunks, sleeping quarters, showers, toilets, galley kitchen,
  dining tables, recreation seating and planters.
- Armory: heavy cannons, weapons racks, missiles, ammunition, armor displays
  and target rigs.
- Other decks: cargo pallets, conveyors, pump machinery, reactors, tools,
  specimen pods, cryogenic tanks, security desks and command consoles.
- Props are solid cover; doorway clearances preserve traversable routes.
  Habitation's three-stage bridge remains mandatory between Lift A and Lift B.

HABITATION BRIDGE (DECK 2)
- Three individual full-width floor sections span the breach.
- Four striped DECK construction blocks are available on each bank.
- Approach a block and press F or Space to pick it up. (Scanners and the
  fabricator use F to pick up existing construction blocks, preserving Space
  for their special ability.)
- Drive to the broken edge and press Space or F to install one section. The
  highlighted floor span becomes immediately traversable. Drive onto it and
  repeat with another block until the bridge is complete. Ordinary cargo
  carried by a porter can also be installed.
- Model 342 can fabricate a new block with Space. Press Space again at the
  edge to install it, or on ordinary floor to put it down.

NEW CHASSIS ABILITIES
395 Arc Welder: short-range lightning attack (100 units, 65 damage when
controlled by the player). Space or mouse to fire in the facing direction.
383 Reactor Hand: passive visible green aura (58 units), damaging any
other droid in range for 8 HP every half second; walls block radiation.
254 Medic: regenerates 5 HP per second, up to maximum integrity.
342 Fabricator: produces construction blocks with Space.
623 / 646 Scanners: Space toggles the scanning circle. Keep a visible droid
inside for 2.4 seconds (623) or 0.65 seconds (646) to flag it. Ordinary armed
hostile droids on the deck pursue their nearest marked target until it is destroyed or its own 30-second mark expires.
Sentries then return to their posts. A droid leaving the circle resets its scan.
999 High Commander: one unique hostile on Deck 12, 360 HP, 225 units/s,
84-damage player-controlled explosive blast cannon with a 70-unit splash area.
The original portrait library now contains 27 unique model JPEGs.

TEST MODE
Header > Test mode > Enable test mode. Select any of the 27 models and
Apply chassis, or select a deck and Jump to deck. All clearance groups are
unlocked; environmental puzzles remain active. Selecting 999 temporarily
suspends the original High Commander to avoid a duplicate; switching models
restores it. Test-mode changes to the mission are otherwise not undone.

EXISTING CONTROLS
WASD / arrows: move. Space: fire or use special skill. E: transfer mode.
F: operate elevators, wall consoles, puzzle panels and nearby bridge materials.
Q: detach from current chassis, return to the 001 probe.
001 Space: place/remove numbered waypoint (or install carried bridge module).
P: pause. Left/right in console, up/down in elevator. 
Sound toggles all audio; Ambience separately toggles ship hum and computer noise.
The two Sentry droids on Deck 7 continue to guard Lift D.
