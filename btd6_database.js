// BTD6 CHIMPS Database v52.0
// Last updated: 2026-01-15

const DATABASE = {
  "version": "52.0",
  "lastUpdated": "2026-01-15",
  "excludedHeroes": ["Corvus"],

  "strategies": [
    {
      "id": "gm_ninja",
      "name": "Grandmaster Ninja + Shinobi Spam",
      "tier": "S",
      "difficulty": "Easy",
      "approxCost": "$35k",
      "hero": "Pat Fusty",
      "heroAlternatives": ["Obyn"],
      "coreSetup": [
        "1x Grandmaster Ninja (5-0-2)",
        "12-20x Shinobi Tactics (0-3-2)",
        "2x Alchemist (4-0-2)",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Each Shinobi buffs all ninjas +8% attack speed. Alchemist-buffed Caltrops create Perma-Spike effect. Extremely forgiving and scalable.",
      "mapTypes": ["single-lane", "multi-lane", "water", "land-only"],
      "strengths": ["Works on 95% of maps", "Very forgiving", "Scales well", "Minimal micro"],
      "weaknesses": ["Requires tower spam", "Needs space"],
      "criticalRounds": "Strong throughout. Save Pat's abilities for R63, R76, R95+",
      "notes": "Most versatile strategy in the game. Default choice when unsure."
    },
    {
      "id": "obyn_avatar",
      "name": "Obyn Avatar of Wrath",
      "tier": "S",
      "difficulty": "Easy",
      "approxCost": "$40k",
      "hero": "Obyn Greenfoot",
      "heroAlternatives": [],
      "coreSetup": [
        "1x Avatar of Wrath (0-2-5)",
        "5-7x Poplust Druids (0-1-4)",
        "1x Alchemist (5-0-2 or 4-0-2)",
        "1x MIB Village (2-5-0)",
        "Optional: Perma-Spike (0-2-5)"
      ],
      "whyItWorks": "Avatar scales with RBE on screen. Obyn provides +pierce, attack speed, and Wall of Trees. Dominates ceramics and BAD.",
      "mapTypes": ["single-lane", "multi-lane", "water", "land-only"],
      "strengths": ["Excellent BAD damage", "Very strong late game", "Forgiving", "Low micro"],
      "weaknesses": ["Needs alch buff management", "Weaker without Obyn"],
      "criticalRounds": "Strong throughout. Wall of Trees critical for R76, R78, R98",
      "notes": "Extremely reliable. Avatar is strongest when most RBE is on screen."
    },
    {
      "id": "sauda_moab",
      "name": "Sauda MOAB Eliminator",
      "tier": "S",
      "difficulty": "Medium",
      "approxCost": "$35k",
      "hero": "Sauda",
      "heroAlternatives": [],
      "coreSetup": [
        "Sauda (placed early, central)",
        "1x MOAB Eliminator (0-5-2 Bomb)",
        "1x Perma-Spike (0-2-5)",
        "1x Alchemist (4-0-2)",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Sauda destroys ceramics. MOAB Elim one-shots MOABs/BFBs. Perma-Spike handles DDTs and cleanup.",
      "mapTypes": ["single-lane", "short"],
      "strengths": ["One of cheapest strats", "Excellent single-lane", "Very strong midgame"],
      "weaknesses": ["Map-dependent", "Sauda needs good placement", "Can struggle R98-100"],
      "criticalRounds": "Save Sauda's Leaping Sword for R63, R76. MOAB Elim for R95+",
      "notes": "Best on shorter, single-lane maps with central Sauda spot."
    },
    {
      "id": "permaspike",
      "name": "Perma-Spike Carry",
      "tier": "S",
      "difficulty": "Easy",
      "approxCost": "$35k",
      "hero": "Sauda",
      "heroAlternatives": ["Pat Fusty", "Etienne"],
      "coreSetup": [
        "1x Perma-Spike (0-2-5)",
        "1x Alchemist (4-0-2 buffing Perma-Spike)",
        "Early defense (Sauda or Pat + basic towers)",
        "1x MIB Village (2-5-0)",
        "Optional: 4-2-0 Alch for faster spike gen"
      ],
      "whyItWorks": "Perma-Spike builds up massive spike piles that destroy everything. Alch buff makes it exponentially faster.",
      "mapTypes": ["single-lane", "multi-lane", "long", "short"],
      "strengths": ["Works on almost any map", "Very forgiving", "Handles DDTs well", "Low micro"],
      "weaknesses": ["Slow early-mid without support", "Needs time to build spikes"],
      "criticalRounds": "Let spikes build before R95. Use hero abilities for R98-100 support",
      "notes": "One of the most reliable CHIMPS strategies. Place Perma-Spike at track end."
    },
    {
      "id": "apache_prime",
      "name": "Apache Prime",
      "tier": "A",
      "difficulty": "Medium",
      "approxCost": "$50k",
      "hero": "Etienne",
      "heroAlternatives": ["Sauda", "Pat Fusty"],
      "coreSetup": [
        "1x Apache Prime (5-2-0 Heli)",
        "1x Alchemist (4-0-2)",
        "Support towers for early game",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Apache Prime has extreme DPS against all bloon types. Pursuit targeting + alch buff = destruction.",
      "mapTypes": ["water", "land-only", "single-lane", "multi-lane"],
      "strengths": ["Works on any map", "Global range", "Excellent all-around DPS", "Good BAD damage"],
      "weaknesses": ["Expensive", "Needs early defense", "Pursuit can be inefficient on some maps"],
      "criticalRounds": "Ability is powerful for R95+. Save for grouped MOABs/ZOMGs",
      "notes": "Very strong but expensive. Needs solid early game support."
    },
    {
      "id": "archmage",
      "name": "Archmage + Support",
      "tier": "A",
      "difficulty": "Medium",
      "approxCost": "$45k",
      "hero": "Obyn Greenfoot",
      "heroAlternatives": ["Pat Fusty"],
      "coreSetup": [
        "1x Archmage (5-0-2 Wizard)",
        "1x Prince of Darkness (0-2-5 Wizard)",
        "1x Alchemist (4-0-2)",
        "1x MIB Village (2-5-0)",
        "Wall of Trees spam"
      ],
      "whyItWorks": "Archmage has excellent ceramic popping and shimmer for DDTs. PoD adds massive cleanup. Obyn buffs magic towers.",
      "mapTypes": ["single-lane", "multi-lane", "water", "land-only"],
      "strengths": ["Strong all-around", "Good DDT defense", "PoD provides excellent cleanup"],
      "weaknesses": ["Archmage lacks raw BAD damage", "Needs alch buff uptime", "PoD needs corpses"],
      "criticalRounds": "PoD shines R95-99. Archmage ability for R98-100 cleanup",
      "notes": "Solid all-around strategy. Works on most maps."
    },
    {
      "id": "tack_zone",
      "name": "Tack Zone + Overdrive",
      "tier": "A",
      "difficulty": "Medium",
      "approxCost": "$42k",
      "hero": "Pat Fusty",
      "heroAlternatives": ["Obyn"],
      "coreSetup": [
        "1x The Tack Zone (2-0-5)",
        "2-3x Overdrive (4-0-2 Tack)",
        "1x Alchemist (4-0-2 on Tack Zone)",
        "1x MIB Village (2-5-0)",
        "1x Perma-Spike (0-2-5) for cleanup"
      ],
      "whyItWorks": "Tack Zone has insane ceramic destruction. Overdrives handle MOABs. Perma-Spike cleans up DDTs/BAD.",
      "mapTypes": ["single-lane", "short"],
      "strengths": ["Destroys ceramics", "Cheap", "Straightforward"],
      "weaknesses": ["Map-dependent", "Needs good tack placements", "Weak vs DDTs without support"],
      "criticalRounds": "Pat abilities for R63, R76, R95+",
      "notes": "Best on maps with good curved sections for tack placement."
    },
    {
      "id": "solver",
      "name": "The Bloon Solver",
      "tier": "A",
      "difficulty": "Easy",
      "approxCost": "$40k",
      "hero": "Pat Fusty",
      "heroAlternatives": ["Etienne", "Sauda"],
      "coreSetup": [
        "1x The Bloon Solver (5-0-2 Glue)",
        "1x MOAB Glue (0-1-3 Glue)",
        "1x Alchemist (4-0-2)",
        "1x Perma-Spike (0-2-5)",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Solver melts ceramics instantly. MOAB Glue slows blimps. Perma-Spike handles cleanup.",
      "mapTypes": ["single-lane", "multi-lane"],
      "strengths": ["Destroys ceramics", "Good MOAB slowdown", "Reliable", "Forgiving"],
      "weaknesses": ["Weaker vs super ceramics", "Needs MOAB/DDT support"],
      "criticalRounds": "Solver shines R63-79. Use Pat abilities for R95+",
      "notes": "Very reliable strategy. Solver is underrated for ceramic rounds."
    },
    {
      "id": "pbrew",
      "name": "Permabrew + Flagship",
      "tier": "A",
      "difficulty": "Hard",
      "approxCost": "$75k+",
      "hero": "Etienne",
      "heroAlternatives": ["Pat Fusty"],
      "coreSetup": [
        "1x Permanent Brew (5-2-0 Alchemist)",
        "1x Carrier Flagship (5-2-0 Buccaneer)",
        "4-6x Monkey Pirates (4-2-0 Bucc)",
        "1x MIB Village (2-5-0)",
        "Support: Sub Commander or other DPS"
      ],
      "whyItWorks": "Permabrew gives permanent +1 damage, +11% attack speed, +15 range to all towers in range. Flagship buffs water towers massively.",
      "mapTypes": ["water"],
      "strengths": ["Extremely powerful late game", "Works on any water map", "Pirates trivialize MOABs"],
      "weaknesses": ["Very expensive", "Water-only", "Needs strong early game"],
      "criticalRounds": "Pirates can instantly destroy BFBs/ZOMGs. Use abilities wisely R95+",
      "notes": "Most expensive but also one of strongest strategies. Only for water maps."
    },
    {
      "id": "sky_shredder",
      "name": "Sky Shredder + Support",
      "tier": "A",
      "difficulty": "Medium",
      "approxCost": "$48k",
      "hero": "Etienne",
      "heroAlternatives": ["Obyn"],
      "coreSetup": [
        "1x Sky Shredder (5-0-2 Monkey Ace)",
        "1x Alchemist (4-0-2)",
        "Support DPS towers",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Sky Shredder has excellent all-around DPS. Centered Path + alch buff = strong popping power.",
      "mapTypes": ["single-lane", "multi-lane", "water", "land-only"],
      "strengths": ["Works on any map", "Good all-around", "Handles ceramics well"],
      "weaknesses": ["Can miss DDTs", "Needs support for BAD", "Centered Path sometimes misses"],
      "criticalRounds": "Ability helps with R95-99 grouped bloons",
      "notes": "Solid strategy. Works best on maps with good central placement."
    },
    {
      "id": "sub_commander",
      "name": "Sub Commander + Pre-Emptive",
      "tier": "A",
      "difficulty": "Easy",
      "approxCost": "$55k",
      "hero": "Etienne",
      "heroAlternatives": ["Obyn", "Pat Fusty"],
      "coreSetup": [
        "1x Sub Commander (5-2-0 Sub)",
        "4-6x Ballistic Missile Subs (2-0-4)",
        "1x Pre-Emptive Strike (0-4-2 Sub)",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Sub Commander buffs all subs massively. Ballistic missiles destroy MOABs. Pre-Emptive auto-kills first MOAB layer each round.",
      "mapTypes": ["water"],
      "strengths": ["Extremely reliable", "Auto-wins many rounds", "Great MOAB damage", "Low micro"],
      "weaknesses": ["Water-only", "Expensive", "Weaker vs DDTs without support"],
      "criticalRounds": "Pre-Emptive trivializes R95-99. Watch DDTs on R90, 93, 95+",
      "notes": "One of the strongest water strategies. Very reliable."
    },
    {
      "id": "superstorm",
      "name": "Superstorm + Avatar",
      "tier": "B",
      "difficulty": "Medium",
      "approxCost": "$60k",
      "hero": "Obyn Greenfoot",
      "heroAlternatives": [],
      "coreSetup": [
        "1x Superstorm (5-0-2 Druid)",
        "1x Avatar of Wrath (0-2-5 Druid)",
        "5-7x Poplust Druids (0-1-4)",
        "1x MIB Village (2-5-0)",
        "Wall of Trees spam"
      ],
      "whyItWorks": "Superstorm pushes back and damages all bloons including BADs. Avatar provides main DPS. Obyn buffs both.",
      "mapTypes": ["single-lane", "multi-lane"],
      "strengths": ["Unique BAD pushback", "Strong late game", "Works well together"],
      "weaknesses": ["Very expensive", "Needs both to be effective", "Weaker early-mid"],
      "criticalRounds": "Superstorm ability for R98-100 BAD pushback",
      "notes": "Fun and powerful but expensive. Needs Obyn to shine."
    },
    {
      "id": "pmfc",
      "name": "Plasma Monkey Fan Club",
      "tier": "B",
      "difficulty": "Hard",
      "approxCost": "$35k",
      "hero": "Etienne",
      "heroAlternatives": ["Obyn"],
      "coreSetup": [
        "1x PMFC (5-2-0 Dart Monkey)",
        "10x Triple Shot Darts (0-3-2) near PMFC",
        "1x Alchemist (4-0-2)",
        "Support towers",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "PMFC ability transforms 10 darts into Plasma Monkeys briefly. Massive DPS burst when activated.",
      "mapTypes": ["single-lane", "short"],
      "strengths": ["Cheap", "Insane burst DPS", "Good for ability micro"],
      "weaknesses": ["Requires precise ability timing", "Weak between abilities", "Map-dependent"],
      "criticalRounds": "Save ability for R63, R76, R95, R98, R99, R100",
      "notes": "High skill ceiling. Requires excellent ability management."
    },
    {
      "id": "prince_darkness",
      "name": "Prince of Darkness Army",
      "tier": "B",
      "difficulty": "Medium",
      "approxCost": "$40k",
      "hero": "Obyn Greenfoot",
      "heroAlternatives": ["Pat Fusty"],
      "coreSetup": [
        "1x Prince of Darkness (0-2-5 Wizard)",
        "1x Archmage (5-0-2 Wizard)",
        "1x Alchemist (4-0-2)",
        "1x MIB Village (2-5-0)",
        "Wall of Trees (if Obyn)"
      ],
      "whyItWorks": "PoD spawns Necro bloons for cleanup. Archmage provides main DPS and shimmer. Obyn buffs both.",
      "mapTypes": ["single-lane", "multi-lane"],
      "strengths": ["Excellent cleanup", "Good ceramic handling", "Scales with bloon count"],
      "weaknesses": ["Needs corpses to be effective", "Weaker vs BAD", "Requires both towers"],
      "criticalRounds": "PoD shines R95-99 with corpse generation",
      "notes": "Fun strategy that gets stronger as bloons pop."
    },
    {
      "id": "elite_defender",
      "name": "Elite Defender",
      "tier": "B",
      "difficulty": "Easy",
      "approxCost": "$30k",
      "hero": "Etienne",
      "heroAlternatives": ["Sauda"],
      "coreSetup": [
        "1x Elite Defender (2-5-0 Sniper)",
        "1-2x Maim MOAB (3-2-0 Sniper)",
        "1x Alchemist (4-0-2)",
        "Support towers",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Elite Defender gets faster as lives are lost. Maim MOAB stuns MOABs. Both have global range.",
      "mapTypes": ["multi-lane", "long"],
      "strengths": ["Cheap", "Global range", "Works on any map", "Scales with lives lost"],
      "weaknesses": ["Weak without lives lost", "Single target", "Struggles with grouped bloons"],
      "criticalRounds": "Stronger as you leak. Use Maim MOAB to control key rounds",
      "notes": "Budget option. Works best when you can afford to leak a few lives."
    },
    {
      "id": "subcom_flagship",
      "name": "Sub Commander + Carrier Flagship",
      "tier": "A",
      "difficulty": "Medium",
      "approxCost": "$70k",
      "hero": "Etienne",
      "heroAlternatives": ["Pat Fusty"],
      "coreSetup": [
        "1x Sub Commander (5-2-0 Sub)",
        "1x Carrier Flagship (5-2-0 Buccaneer)",
        "4x Ballistic Missile Subs (2-0-4)",
        "2-3x Destroyer Buccaneers (4-0-2)",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Sub Commander and Flagship both buff water towers. Double synergy creates extremely powerful water defense.",
      "mapTypes": ["water"],
      "strengths": ["Extremely powerful", "Excellent all-around", "Strong late game", "Low micro"],
      "weaknesses": ["Very expensive", "Water-only", "Needs strong early game"],
      "criticalRounds": "Strong throughout once set up. Use abilities for R98-100",
      "notes": "One of the strongest water strategies when you can afford both."
    },
    {
      "id": "comanche",
      "name": "Comanche Commander",
      "tier": "B",
      "difficulty": "Medium",
      "approxCost": "$45k",
      "hero": "Etienne",
      "heroAlternatives": ["Pat Fusty"],
      "coreSetup": [
        "1x Comanche Commander (5-0-2 Heli)",
        "1x Alchemist (4-0-2)",
        "Support towers",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Comanche spawns mini-helis that scale with bloon count. Good all-around DPS.",
      "mapTypes": ["single-lane", "multi-lane", "water", "land-only"],
      "strengths": ["Works on any map", "Global range", "Scales with bloon count", "Flexible"],
      "weaknesses": ["More expensive than Apache", "Weaker BAD damage than Apache", "Mini-helis can be inefficient"],
      "criticalRounds": "Mini-helis help with R95-99 grouped bloons",
      "notes": "Solid but Apache Prime is usually stronger for similar cost."
    },
    {
      "id": "homeland",
      "name": "Homeland Defense + DPS",
      "tier": "A",
      "difficulty": "Hard",
      "approxCost": "$60k+",
      "hero": "Etienne",
      "heroAlternatives": ["Pat Fusty", "Obyn"],
      "coreSetup": [
        "1x Homeland Defense (5-0-0 Village)",
        "Multiple T4/T5 DPS towers",
        "1x MIB Village (2-5-0)",
        "Alchemist support"
      ],
      "whyItWorks": "Homeland buffs ALL towers with +50% attack speed and +100% ability cooldown. Massive power spike.",
      "mapTypes": ["single-lane", "multi-lane", "water", "land-only"],
      "strengths": ["Works with any DPS", "Extremely powerful ability", "Flexible", "Scales with other towers"],
      "weaknesses": ["Very expensive", "Requires good DPS towers", "Ability timing critical"],
      "criticalRounds": "Save Homeland for R98, R99, R100. Game-changing ability",
      "notes": "Expensive but extremely powerful. Best with multiple T5 DPS towers."
    },
    {
      "id": "rayofdom",
      "name": "Ray of Doom",
      "tier": "B",
      "difficulty": "Medium",
      "approxCost": "$70k+",
      "hero": "Etienne",
      "heroAlternatives": ["Pat Fusty"],
      "coreSetup": [
        "1x Ray of Doom (5-2-0 Dartling)",
        "1x Alchemist (4-0-2)",
        "Support towers for early-mid",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "Ray of Doom has continuous high-damage beam. Excellent against grouped bloons and MOABs.",
      "mapTypes": ["single-lane", "straight"],
      "strengths": ["Insane single-line DPS", "No targeting needed", "Destroys grouped bloons"],
      "weaknesses": ["Very expensive", "Map-dependent", "Weak vs split paths", "Poor vs BAD"],
      "criticalRounds": "Strong R95-99 if maps suits it",
      "notes": "Fun but very map-dependent. Best on maps with long straight sections."
    },
    {
      "id": "tsg",
      "name": "True Sun God",
      "tier": "B",
      "difficulty": "Very Hard",
      "approxCost": "$160k+",
      "hero": "Any",
      "heroAlternatives": [],
      "coreSetup": [
        "1x True Sun God (5-X-X Super Monkey with $50k+ sacrifices)",
        "Support/Monkey Knowledge sacrifices",
        "Early-mid game must be completely solved"
      ],
      "whyItWorks": "True Sun God is the strongest single tower. With proper sacrifices, it can solo late game.",
      "mapTypes": ["single-lane", "multi-lane", "water", "land-only"],
      "strengths": ["Strongest single tower", "Works on any map", "Can solo R95-100"],
      "weaknesses": ["Extremely expensive", "Requires perfect early-mid", "CHIMPS limits sacrifice value"],
      "criticalRounds": "If you can afford TSG, R95-100 is easy",
      "notes": "Usually too expensive for CHIMPS. Possible on some maps with perfect execution."
    },
    {
      "id": "moab_dom",
      "name": "MOAB Domination",
      "tier": "B",
      "difficulty": "Medium",
      "approxCost": "$45k",
      "hero": "Pat Fusty",
      "heroAlternatives": ["Obyn"],
      "coreSetup": [
        "1x MOAB Domination (0-2-5 Boomerang)",
        "1x Alchemist (4-0-2)",
        "Support towers",
        "1x MIB Village (2-5-0)"
      ],
      "whyItWorks": "MOAB Dom has high MOAB damage and excellent ceramic cleanup. Turbo Charge ability helps key rounds.",
      "mapTypes": ["single-lane", "water", "land-only"],
      "strengths": ["Good MOAB damage", "Destroys ceramics", "Turbo Charge ability is powerful"],
      "weaknesses": ["Needs good placement", "Weaker vs BAD", "Ability timing required"],
      "criticalRounds": "Use Turbo Charge for R63, R76, R95, R98-100",
      "notes": "Solid but requires good placement and ability management."
    }
  ],

  "heroes": [
    {"name": "Sauda", "tier": "S", "notes": "Best for single-lane maps. Destroys ceramics."},
    {"name": "Pat Fusty", "tier": "S", "notes": "Universal buffer. Knockback helps any strategy."},
    {"name": "Obyn Greenfoot", "tier": "S", "notes": "Best for magic towers. Wall of Trees is critical."},
    {"name": "Etienne", "tier": "S", "notes": "Gives global camo. Excellent with any strategy."},
    {"name": "Geraldo", "tier": "A", "notes": "Very powerful but complex. Requires micro."},
    {"name": "Benjamin", "tier": "F", "notes": "Banned in CHIMPS (generates cash)."},
    {"name": "Gwendolin", "tier": "A", "notes": "Good for fire towers. Heat It Up is powerful."},
    {"name": "Striker Jones", "tier": "B", "notes": "Good for bombs/mortars. Situational."},
    {"name": "Adora", "tier": "B", "notes": "High damage but expensive. Sacrifice mechanic weak in CHIMPS."},
    {"name": "Ezili", "tier": "A", "notes": "MOAB hex is excellent vs BADs. Late game specialist."},
    {"name": "Psi", "tier": "A", "notes": "Strong leveling. Psionic Scream destroys MOABs."},
    {"name": "Brickell", "tier": "A", "notes": "Water maps only. Excellent buffs for water towers."},
    {"name": "Churchill", "tier": "B", "notes": "Strong late but slow leveling. Expensive."},
    {"name": "Corvus", "tier": "EXCLUDED", "notes": "Banned from CHIMPS due to ability mechanics."}
  ],

  "criticalRounds": {
    "r28": "First camo bloons. Need camo detection or Etienne.",
    "r40": "First MOAB. Need MOAB damage or abilities.",
    "r59": "Ceramic rush. Need good ceramic popping.",
    "r63": "HUGE ceramic rush. Most common fail point. Save abilities.",
    "r76": "Grouped ceramics + regrow. Wall of Trees, Pat stun, or abilities.",
    "r78": "All-out ceramic onslaught. Need strong ceramic defense.",
    "r80": "First ZOMG. Ramp up is real. Need good MOAB DPS.",
    "r90": "First DDT. Need camo + lead popping. MIB is critical.",
    "r95": "Many DDTs. MIB + strong DPS required.",
    "r98": "Fortified BFBs + ZOMGs. Very dense. Use abilities.",
    "r99": "Fortified DDTs + Fortified ZOMGs. Hardest pre-BAD round.",
    "r100": "BAD. Need massive single-target damage or late-game setup."
  },

  "maps": {
    "intermediate": [
      {
        "name": "Cornfield",
        "difficulty": 4,
        "characteristics": ["multi-lane", "land-only", "LoS-blocks"],
        "recommendedStrategies": ["gm_ninja", "obyn_avatar", "permaspike"],
        "notes": "Corn stalks block LoS. Use ninjas or global range towers."
      },
      {
        "name": "End of the Road",
        "difficulty": 3,
        "characteristics": ["single-lane", "short", "land-only"],
        "recommendedStrategies": ["sauda_moab", "gm_ninja", "tack_zone"],
        "notes": "Short track. Sauda excels here."
      },
      {
        "name": "Winter Park",
        "difficulty": 4,
        "characteristics": ["single-lane", "water", "LoS-blocks"],
        "recommendedStrategies": ["sub_commander", "gm_ninja", "permaspike"],
        "notes": "Trees block LoS. Water allows subs."
      },
      {
        "name": "Cargo",
        "difficulty": 5,
        "characteristics": ["multi-lane", "water", "LoS-blocks", "tight-space"],
        "recommendedStrategies": ["sub_commander", "apache_prime", "permaspike"],
        "notes": "Containers block LoS. Limited space. Water strats work well."
      },
      {
        "name": "Peninsula",
        "difficulty": 4,
        "characteristics": ["single-lane", "water", "short"],
        "recommendedStrategies": ["sub_commander", "permaspike", "sauda_moab"],
        "notes": "Mostly water. Short track. Subs dominate."
      },
      {
        "name": "Haunted",
        "difficulty": 5,
        "characteristics": ["multi-lane", "land-only", "LoS-blocks"],
        "recommendedStrategies": ["gm_ninja", "obyn_avatar", "apache_prime"],
        "notes": "Dense LoS blocks. Split paths. Challenging."
      },
      {
        "name": "Downstream",
        "difficulty": 3,
        "characteristics": ["single-lane", "water", "long"],
        "recommendedStrategies": ["sub_commander", "permaspike", "gm_ninja"],
        "notes": "Long track with water. Very beginner-friendly."
      },
      {
        "name": "Firing Range",
        "difficulty": 4,
        "characteristics": ["single-lane", "land-only"],
        "recommendedStrategies": ["gm_ninja", "tack_zone", "permaspike"],
        "notes": "Straight sections. Good for tacks and ninjas."
      },
      {
        "name": "Cracked",
        "difficulty": 5,
        "characteristics": ["multi-lane", "land-only", "split-paths"],
        "recommendedStrategies": ["gm_ninja", "apache_prime", "permaspike"],
        "notes": "Multiple split paths. Need good coverage."
      },
      {
        "name": "Streambed",
        "difficulty": 3,
        "characteristics": ["single-lane", "water", "long"],
        "recommendedStrategies": ["sub_commander", "gm_ninja", "permaspike"],
        "notes": "Easy intermediate map. Long track with water."
      },
      {
        "name": "Chutes",
        "difficulty": 6,
        "characteristics": ["multi-lane", "short", "land-only"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Very short track. Challenging. Need strong early game."
      },
      {
        "name": "Rake",
        "difficulty": 4,
        "characteristics": ["multi-lane", "land-only"],
        "recommendedStrategies": ["gm_ninja", "obyn_avatar", "apache_prime"],
        "notes": "Rake shape creates split paths. Moderate difficulty."
      },
      {
        "name": "Spice Islands",
        "difficulty": 4,
        "characteristics": ["single-lane", "water", "land-only"],
        "recommendedStrategies": ["sub_commander", "gm_ninja", "permaspike"],
        "notes": "Islands with water. Balanced map."
      },
      {
        "name": "Adora's Temple",
        "difficulty": 4,
        "characteristics": ["single-lane", "land-only", "LoS-blocks"],
        "recommendedStrategies": ["gm_ninja", "obyn_avatar", "permaspike"],
        "notes": "Temple blocks LoS. Moderate difficulty."
      },
      {
        "name": "Spring Spring",
        "difficulty": 5,
        "characteristics": ["multi-lane", "land-only", "alternating"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Paths alternate by round. Challenging."
      },
      {
        "name": "KartsNDarts",
        "difficulty": 5,
        "characteristics": ["multi-lane", "land-only", "tight-space"],
        "recommendedStrategies": ["gm_ninja", "apache_prime", "permaspike"],
        "notes": "Limited space. Multiple lanes."
      },
      {
        "name": "Moon Landing",
        "difficulty": 4,
        "characteristics": ["single-lane", "land-only", "LoS-blocks"],
        "recommendedStrategies": ["gm_ninja", "tack_zone", "permaspike"],
        "notes": "Moon rocks block LoS."
      },
      {
        "name": "Bazaar",
        "difficulty": 5,
        "characteristics": ["multi-lane", "land-only", "LoS-blocks"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Market stalls block LoS. Multiple paths."
      },
      {
        "name": "Balance",
        "difficulty": 5,
        "characteristics": ["multi-lane", "land-only", "alternating"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Scales alternate. Challenging path management."
      },
      {
        "name": "Encrypted",
        "difficulty": 6,
        "characteristics": ["multi-lane", "land-only", "split-paths"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "obyn_avatar"],
        "notes": "Complex split paths. Challenging."
      },
      {
        "name": "Bloonarius Prime",
        "difficulty": 6,
        "characteristics": ["multi-lane", "land-only", "boss-themed"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Named after Bloonarius boss. Multiple paths."
      },
      {
        "name": "Quiet Street",
        "difficulty": 5,
        "characteristics": ["multi-lane", "land-only", "split-paths"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Roundabout with split paths. Moderate-hard."
      },
      {
        "name": "Quarry",
        "difficulty": 6,
        "characteristics": ["multi-lane", "water", "split-paths", "speed-variation"],
        "recommendedStrategies": ["apache_prime", "sub_commander", "gm_ninja"],
        "notes": "MOAB lane separate. Water rapids speed up bloons. Challenging."
      },
      {
        "name": "Covered Garden",
        "difficulty": 6,
        "characteristics": ["multi-lane", "land-only", "rotating", "LoS-blocks"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Glass panels rotate. Unique mechanic. Hard."
      },
      {
        "name": "Polyphemus",
        "difficulty": 5,
        "characteristics": ["multi-lane", "water", "removable-obstacles"],
        "recommendedStrategies": ["sub_commander", "apache_prime", "gm_ninja"],
        "notes": "Boat-shaped island. Removable ceramic tiles."
      },
      {
        "name": "Water Park",
        "difficulty": 6,
        "characteristics": ["multi-lane", "water", "alternating", "LoS-blocks"],
        "recommendedStrategies": ["apache_prime", "sub_commander", "permaspike"],
        "notes": "Paths alternate by round. Water slides. Challenging."
      },
      {
        "name": "Sulfur Springs",
        "difficulty": 5,
        "characteristics": ["multi-lane", "lava", "land-only"],
        "recommendedStrategies": ["gm_ninja", "apache_prime", "permaspike"],
        "notes": "Lava theme. Multiple platforms."
      },
      {
        "name": "Luminous Cove",
        "difficulty": 6,
        "characteristics": ["multi-lane", "water", "alternating"],
        "recommendedStrategies": ["sub_commander", "apache_prime", "permaspike"],
        "notes": "Mermonkey cove. Paths alternate, exit different sides. Hard."
      },
      {
        "name": "Lost Crevasse",
        "difficulty": 6,
        "characteristics": ["multi-lane", "land-only", "split-paths", "slow-speed"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Ice cave. Multiple splitting lanes. Bloons move slowly. Challenging."
      }
    ],
    "advanced": [
      {
        "name": "Dark Castle",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "LoS-blocks", "tight-space"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Castle blocks LoS. Intricate paths. Challenging."
      },
      {
        "name": "High Finance",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "vertical", "tight-space"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Vertical layout. Limited space. Challenging."
      },
      {
        "name": "Geared",
        "difficulty": 8,
        "characteristics": ["multi-lane", "land-only", "rotating", "LoS-blocks"],
        "recommendedStrategies": ["apache_prime", "permaspike", "obyn_avatar"],
        "notes": "Rotating platform. Very challenging. Formerly True Expert."
      },
      {
        "name": "X Factor",
        "difficulty": 8,
        "characteristics": ["multi-lane", "land-only", "split-paths", "alternating"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "4 paths, 2 active per round. Hardest Advanced map. Formerly True Expert."
      },
      {
        "name": "Flooded Valley",
        "difficulty": 7,
        "characteristics": ["multi-lane", "water", "short", "LoS-blocks"],
        "recommendedStrategies": ["sub_commander", "pbrew", "apache_prime"],
        "notes": "Mostly water. Bridges block LoS. Short paths. Expert-level difficulty."
      },
      {
        "name": "Sanctuary",
        "difficulty": 8,
        "characteristics": ["multi-lane", "water", "LoS-blocks", "tight-space"],
        "recommendedStrategies": ["apache_prime", "sub_commander", "permaspike"],
        "notes": "Dense LoS blocks. Water areas. Very challenging. Expert-level difficulty."
      },
      {
        "name": "Ravine",
        "difficulty": 9,
        "characteristics": ["multi-lane", "water", "short", "LoS-blocks", "split-paths"],
        "recommendedStrategies": ["apache_prime", "sub_commander", "permaspike"],
        "notes": "Extremely short paths. Bridges block LoS. True Expert difficulty."
      },
      {
        "name": "Mesa",
        "difficulty": 6,
        "characteristics": ["multi-lane", "land-only"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Desert theme. Double paths."
      },
      {
        "name": "Midnight Mansion",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "LoS-blocks", "tight-space"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Haunted mansion. Dense LoS blocks."
      },
      {
        "name": "Scrapyard",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "gizmo", "LoS-blocks"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Crusher gizmo affects gameplay. Metal blocks LoS."
      },
      {
        "name": "Lotus Island",
        "difficulty": 6,
        "characteristics": ["multi-lane", "water", "land-only"],
        "recommendedStrategies": ["sub_commander", "apache_prime", "gm_ninja"],
        "notes": "Island map with water areas."
      },
      {
        "name": "Sunset Gulch",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "split-paths"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Canyon theme. Multiple paths."
      },
      {
        "name": "Spa Pits",
        "difficulty": 7,
        "characteristics": ["multi-lane", "water", "land-only"],
        "recommendedStrategies": ["sub_commander", "apache_prime", "permaspike"],
        "notes": "Hot spring theme. Water and land areas."
      },
      {
        "name": "Tinkerton",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "gizmo", "tight-space"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Factory theme. Gizmos affect gameplay."
      },
      {
        "name": "Resort",
        "difficulty": 6,
        "characteristics": ["multi-lane", "water", "land-only"],
        "recommendedStrategies": ["sub_commander", "apache_prime", "gm_ninja"],
        "notes": "Resort theme. Water and land balanced."
      }
    ],
    "expert": [
      {
        "name": "Bloody Puddles",
        "difficulty": 10,
        "characteristics": ["multi-lane", "water", "short", "LoS-blocks", "split-paths"],
        "recommendedStrategies": ["apache_prime", "sub_commander", "permaspike"],
        "notes": "Hardest map in the game. Extremely short left path. Bridges block LoS. True Expert."
      },
      {
        "name": "#Ouch",
        "difficulty": 10,
        "characteristics": ["multi-lane", "land-only", "short", "reverse", "tight-space"],
        "recommendedStrategies": ["apache_prime", "permaspike", "gm_ninja"],
        "notes": "Third shortest track. Reverse motors. Extremely challenging. True Expert."
      },
      {
        "name": "Quad",
        "difficulty": 10,
        "characteristics": ["multi-lane", "land-only", "split-paths", "LoS-blocks"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "4 separate paths. Dense LoS blocks. Extremely hard. True Expert."
      },
      {
        "name": "Muddy Puddles",
        "difficulty": 9,
        "characteristics": ["multi-lane", "water", "short", "split-paths"],
        "recommendedStrategies": ["apache_prime", "sub_commander", "permaspike"],
        "notes": "Multiple short paths. Water areas. Very hard. Formerly True Expert."
      },
      {
        "name": "Infernal",
        "difficulty": 8,
        "characteristics": ["multi-lane", "lava", "land-only", "gizmo"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Lava theme. Volcano gizmo affects track. Challenging."
      },
      {
        "name": "Spillway",
        "difficulty": 7,
        "characteristics": ["multi-lane", "water", "land-only", "curves"],
        "recommendedStrategies": ["sub_commander", "apache_prime", "permaspike"],
        "notes": "Curved paths around water. Expert-level."
      },
      {
        "name": "Workshop",
        "difficulty": 8,
        "characteristics": ["multi-lane", "land-only", "gizmo", "split-paths"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Gizmo forces longer path. Challenging. Formerly True Expert."
      },
      {
        "name": "Dark Dungeons",
        "difficulty": 9,
        "characteristics": ["multi-lane", "land-only", "LoS-blocks", "split-paths", "gizmo"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "6 rooms with walls. 4 lanes. Traps as gizmos. Community contest winner. True Expert."
      },
      {
        "name": "Sunken Columns",
        "difficulty": 7,
        "characteristics": ["multi-lane", "water", "land-only", "LoS-blocks"],
        "recommendedStrategies": ["sub_commander", "apache_prime", "permaspike"],
        "notes": "Underwater theme. Columns block LoS."
      },
      {
        "name": "Glacial Trail",
        "difficulty": 8,
        "characteristics": ["multi-lane", "land-only", "split-paths"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Ice cave theme. Multiple splitting paths."
      },
      {
        "name": "The Cabin",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "LoS-blocks"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Cabin and forest block LoS."
      },
      {
        "name": "One Two Tree",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "LoS-blocks"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Tree shape. Dense LoS blocks."
      },
      {
        "name": "Skates",
        "difficulty": 7,
        "characteristics": ["multi-lane", "land-only", "curves"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Figure skate shape. Curved paths."
      },
      {
        "name": "Tricky Tracks",
        "difficulty": 8,
        "characteristics": ["multi-lane", "land-only", "split-paths"],
        "recommendedStrategies": ["apache_prime", "gm_ninja", "permaspike"],
        "notes": "Railroad theme. Tricky path splits."
      }
    ]
  }
};
