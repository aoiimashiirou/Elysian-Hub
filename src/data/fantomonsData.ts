export type FantomonRarity = 'Mythic' | 'Legendary' | 'Epic' | 'Rare';
export type FantomonRole = 'Tank' | 'DPS' | 'Support' | 'Attacker';

export interface FantomonSkill {
  id?: string;
  name: string;
  description: string;
  type?: string;
  cooldown?: number | null;
}

export interface FantomonEntry {
  id: string;
  originalId?: number;
  name: string;
  rarity: FantomonRarity;
  role: FantomonRole;
  status?: string;
  babySkills: FantomonSkill[];
  adultSkills: FantomonSkill[];
  image?: string;
  adultImage?: string;
  adultUnlockLevel?: number;
  stats?: { hp: number; attack: number; defence: number; speed: number };
  maxStats?: { hp: number; attack: number; defence: number; speed: number };
}

export const FANTOMONS: FantomonEntry[] = [
  {
    "id": "fan-1600",
    "originalId": 1600,
    "name": "Falko",
    "rarity": "Epic",
    "role": "Attacker",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1600-CGiYGcV8.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-33-B-BVR5JC.webp",
    "babySkills": [
      {
        "id": "16000",
        "name": "Golden Flash",
        "description": "When a damaging Technique is used on enemies, deals Physical DMG once to one of the targets and all enemies 1 grid around.",
        "type": "Passive",
        "cooldown": -1
      }
    ],
    "adultSkills": [
      {
        "id": "16000",
        "name": "Golden Flash",
        "description": "When a damaging Technique is used on enemies, deals Physical DMG once to one of the targets and all enemies 1 grid around.",
        "type": "Passive",
        "cooldown": -1
      },
      {
        "id": "16400",
        "name": "Golden Feather",
        "description": "Deals Physical DMG once to 1 enemy within 4 grids of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16401",
        "name": "Golden Storm",
        "description": "Selects a grid within 4 grids of the caster. Deals Physical DMG 3 times to all enemies within a 1-grid square area around the target grid.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 28,
      "attack": 5,
      "defence": 5,
      "speed": 4
    },
    "maxStats": {
      "hp": 6746,
      "attack": 1349,
      "defence": 1349,
      "speed": 1079
    }
  },
  {
    "id": "fan-1601",
    "originalId": 1601,
    "name": "Boaro",
    "rarity": "Epic",
    "role": "Tank",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1601-57SIXrSM.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-34-BqYY0SzR.webp",
    "babySkills": [
      {
        "id": "16001",
        "name": "Mountain Protection",
        "description": "Triggers when the caster cumulatively loses 15% of max HP, granting a shield based on the caster's DEF. Can trigger up to 5 times per battle.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16001",
        "name": "Mountain Protection",
        "description": "Triggers when the caster cumulatively loses 15% of max HP, granting a shield based on the caster's DEF. Can trigger up to 5 times per battle.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16402",
        "name": "Crash",
        "description": "Deals Physical DMG once to 1 enemy within 1 grid of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16403",
        "name": "Mountain Charge",
        "description": "Deals Physical DMG once to 1 enemy within 1 grid of the caster, with a 100% base chance to knock them back by 1 grid.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 28,
      "attack": 5,
      "defence": 5,
      "speed": 4
    },
    "maxStats": {
      "hp": 6746,
      "attack": 1349,
      "defence": 1349,
      "speed": 1079
    }
  },
  {
    "id": "fan-1602",
    "originalId": 1602,
    "name": "Mandragora",
    "rarity": "Epic",
    "role": "Support",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1602-hpdymmG4.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-35-DHHbjcsF.webp",
    "babySkills": [
      {
        "id": "16002",
        "name": "Natural Power",
        "description": "When a Technique is used on allies, heals 1 target once.",
        "type": "Passive",
        "cooldown": -1
      }
    ],
    "adultSkills": [
      {
        "id": "16002",
        "name": "Natural Power",
        "description": "When a Technique is used on allies, heals 1 target once.",
        "type": "Passive",
        "cooldown": -1
      },
      {
        "id": "16404",
        "name": "Flying Leaf",
        "description": "Deals Wind DMG once to 1 enemy within 4 grids of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16405",
        "name": "Wakening of Vitality",
        "description": "Heals 1 ally (caster excluded) within 4 grids of the caster once.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 28,
      "attack": 5,
      "defence": 5,
      "speed": 4
    },
    "maxStats": {
      "hp": 6746,
      "attack": 1349,
      "defence": 1349,
      "speed": 1079
    }
  },
  {
    "id": "fan-1603",
    "originalId": 1603,
    "name": "Zeioletus",
    "rarity": "Legendary",
    "role": "Attacker",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1603-CkKbBHF1.png",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-1-BaNoETUK.webp",
    "babySkills": [
      {
        "id": "16003",
        "name": "Lotus Step",
        "description": "When a damaging Technique is used on enemies, deals Light DMG once to one of the targets and all enemies 1 grid around, knocking them airborne. Can trigger only twice every 2 turns. (Deals 20% more DMG to large targets.)",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16003",
        "name": "Lotus Step",
        "description": "When a damaging Technique is used on enemies, deals Light DMG once to one of the targets and all enemies 1 grid around, knocking them airborne. Can trigger only twice every 2 turns. (Deals 20% more DMG to large targets.)",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16406",
        "name": "Aura Shot",
        "description": "Deals Light DMG once to 1 enemy within 4 grids of the caster. (Deals 20% more DMG to large targets.)",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16407",
        "name": "Bolt from the Blue",
        "description": "Selects a grid within 6 grids of the caster. Deals Light DMG once to all enemies within a 1-grid square area around the target grid and knocks them airborne. (Deals 20% more DMG to large targets.)",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1604",
    "originalId": 1604,
    "name": "Terragon",
    "rarity": "Legendary",
    "role": "Tank",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1604-CV_CcaGg.png",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-2-B3giq-MO.webp",
    "babySkills": [
      {
        "id": "16004",
        "name": "Sandstone Shot",
        "description": "When a damaging Technique is used on enemies, deals Physical DMG once to one of the targets, with a 50% base chance to reduce their ATK by 25% for 1 turn. Can trigger only once per turn.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16004",
        "name": "Sandstone Shot",
        "description": "When a damaging Technique is used on enemies, deals Physical DMG once to one of the targets, with a 50% base chance to reduce their ATK by 18% for 1 turn. Can trigger only once per turn.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16408",
        "name": "Tail Lash",
        "description": "Deals Physical DMG once to 1 enemy within 1 grid of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16409",
        "name": "Falling Sand",
        "description": "Deals Physical DMG once to all enemies within a 3×2 grid area in front of you, with a 50% base chance to reduce their DMG by 15% for 2 turns.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1605",
    "originalId": 1605,
    "name": "Sylvaerie",
    "rarity": "Legendary",
    "role": "Support",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1605-DAIyrqlf.png",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-3-CIIhPBhy.webp",
    "babySkills": [
      {
        "id": "16005",
        "name": "Wind Embrace",
        "description": "Increases the caster's ATK and SPD for 1 turn after the caster's turn ends.",
        "type": "Technique",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16005",
        "name": "Wind Embrace",
        "description": "Increases the caster's ATK and SPD for 1 turn after the caster's turn ends.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16410",
        "name": "Glow Glob",
        "description": "Deals Wind DMG once to 1 enemy within 4 grids of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16411",
        "name": "Slow Wind Shot",
        "description": "Deals Wind DMG once to 1 enemy within 4 grids of the caster, with a 60% base chance to delay the target's action by 15%.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1606",
    "originalId": 1606,
    "name": "Kels",
    "rarity": "Legendary",
    "role": "Attacker",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1606-Dq_oC6gW.png",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-4-CZApL246.webp",
    "babySkills": [
      {
        "id": "16006",
        "name": "Purging Spell",
        "description": "When a damaging Technique is used on enemies, deals Water DMG once to one of the targets and randomly dispels 1 buff. Can trigger only once per turn.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16006",
        "name": "Purging Spell",
        "description": "When a damaging Technique is used on enemies, deals Water DMG once to one of the targets and randomly dispels 1 buff. Can trigger only once per turn.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16412",
        "name": "Water Orb",
        "description": "Deals Water DMG once to 1 enemy within 4 grids of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16413",
        "name": "Water Drill",
        "description": "Deals Water DMG once to all enemies in a 1×4 grid area in front of the caster, with a 50% base chance to reduce their DEF by 20% for 2 turns.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1607",
    "originalId": 1607,
    "name": "Armopi",
    "rarity": "Legendary",
    "role": "Tank",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1607-Cogw9rdc.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-5-DfAHmJIA.webp",
    "babySkills": [
      {
        "id": "16007",
        "name": "Armor Protection",
        "description": "Grants 1 stack of DEF Up at the end of the caster's turn. At 3 stacks, removes all stacks to grant a shield based on the caster's DEF.",
        "type": "Technique",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16007",
        "name": "Armor Protection",
        "description": "Grants 1 stack of DEF Up at the end of the caster's turn. At 3 stacks, removes all stacks to grant a shield based on the caster's DEF.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16414",
        "name": "Dash",
        "description": "Deals Physical DMG once to 1 enemy within 1 grid of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16415",
        "name": "Heavy Protection",
        "description": "Grants a shield based on the Fantomon's DEF to the owner within 2 grids of the caster, lasting 2 turns.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1608",
    "originalId": 1608,
    "name": "Herbote",
    "rarity": "Legendary",
    "role": "Support",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1608-CZdO1uKv.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-6-DciiAuim.webp",
    "babySkills": [
      {
        "id": "16008",
        "name": "Emergency Aid",
        "description": "If the caster starts a turn with HP below 80%, heals the caster once, with a 50% chance to randomly dispel 1 status ailment or debuff.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16008",
        "name": "Emergency Aid",
        "description": "If the caster starts a turn with HP below 80%, heals the caster once, with a 50% chance to randomly dispel 1 status ailment or debuff.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16416",
        "name": "Quick Fix",
        "description": "Heals 1 ally within 2 grids of the caster once.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16417",
        "name": "Cure All",
        "description": "Heals the owner within 2 grids of the caster once, and grants 1 random buff (+10% ATK, +10% DEF, or +10% SPD) to them for 1 turn.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1609",
    "originalId": 1609,
    "name": "Nyxarchon",
    "rarity": "Mythic",
    "role": "Attacker",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1609-gFvYJ4Jo.png",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-7-CMn4OB4g.webp",
    "babySkills": [
      {
        "id": "16009",
        "name": "Requiem Blast",
        "description": "When a damaging Technique is used on enemies, deals Dark DMG once to one of the targets and all enemies 2 grids around, with a 100% chance to inflict 1 stack of 10% DEF Reduction (max 3 stacks) for 2 turns. Can trigger only twice every 2 turns. (Large targets may take multiple hits.)",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16009",
        "name": "Requiem Blast",
        "description": "When a damaging Technique is used on enemies, deals Dark DMG once to one of the targets and all enemies 2 grids around, with a 100% chance to inflict 1 stack of 10% DEF Reduction (max 3 stacks) for 2 turns. Can trigger only twice every 2 turns. (Large targets may take multiple hits.)",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16420",
        "name": "Shadow Sweep",
        "description": "Deals Dark DMG once to all enemies within a 3×2 grid area in front of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16421",
        "name": "Nightshade Blast",
        "description": "Deals Dark DMG once to 1 enemy within 2 grids of the caster. For every 5% HP lost by an enemy, this skill deals 5% more DMG to that enemy, up to a max of 50% increase. Skill cooldown resets upon materialization.",
        "type": "Technique",
        "cooldown": 2
      },
      {
        "id": "16422",
        "name": "Death Star Scatter",
        "description": "Killing an enemy deals additional Dark DMG once to all enemies within 2 grids of the target.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "stats": {
      "hp": 56,
      "attack": 11,
      "defence": 11,
      "speed": 8
    },
    "maxStats": {
      "hp": 13492,
      "attack": 2698,
      "defence": 2698,
      "speed": 2158
    }
  },
  {
    "id": "fan-1610",
    "originalId": 1610,
    "name": "Aegiswing",
    "rarity": "Mythic",
    "role": "Tank",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1610-CG3ADnKz.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/fantomon-adult-1610-DAm4ZnHD.webp",
    "babySkills": [
      {
        "id": "16010",
        "name": "Radiant Sanctuary",
        "description": "At the start of battle, grants the character Guardian Angel for 3 turns. When this status expires, restores 50% of their lost HP and grants them Power Unsealed for the entire battle.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16010",
        "name": "Radiant Sanctuary",
        "description": "At the start of battle, grants the character Guardian Angel for 3 turns. When this status expires, restores 50% of their lost HP and grants them Power Unsealed for the entire battle.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16423",
        "name": "Radiant Halo",
        "description": "Selects a grid within 3 grids of the caster. Deals Light DMG once to all enemies within a 1-grid square area around the target grid, with a 50% base chance to inflict Taunt for 2 turns.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16424",
        "name": "Divine Retribution",
        "description": "Selects a grid within 3 grids of the caster. Deals Light DMG once to all enemies within a 1-grid square area around the target grid, with a 50% base chance to inflict Retribution for 2 turns.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16425",
        "name": "Bright Conviction",
        "description": "Reduces DMG taken from Taunted enemies.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "stats": {
      "hp": 56,
      "attack": 11,
      "defence": 11,
      "speed": 8
    },
    "maxStats": {
      "hp": 13492,
      "attack": 2698,
      "defence": 2698,
      "speed": 2158
    }
  },
  {
    "id": "fan-1611",
    "originalId": 1611,
    "name": "Pandarial",
    "rarity": "Mythic",
    "role": "Support",
    "status": "Core roster",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1611-Dv1MOx1x.png",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-9-BWwcUBb5.webp",
    "babySkills": [
      {
        "id": "16011",
        "name": "Ink Burst",
        "description": "At the start of battle, reduces the CD of all Techniques by 1 turn for the character, and grants a DMG Boost for the entire battle.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16011",
        "name": "Ink Burst",
        "description": "At the start of battle, reduces the CD of all Techniques by 1 turn for the character, and grants a DMG Boost for the entire battle.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16426",
        "name": "Bamboo Gale",
        "description": "Deals Physical DMG once to 1 enemy within 4 grids of the caster, with a 50% chance to deal 1.5x DMG.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16427",
        "name": "Verdant Spikes",
        "description": "Selects a target within 4 grids of the caster, and deals Physical DMG once to all enemies within a 1-grid square area of that target, with a 100% base chance to inflict Fragility for 1 turn.",
        "type": "Technique",
        "cooldown": 1
      },
      {
        "id": "16428",
        "name": "Emerald Dew",
        "description": "Heals allies within 4 grids of the caster once at turn start. (If an ally is within multiple Emerald Dew ranges from Pandarial, only the newest effect applies.)",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "stats": {
      "hp": 56,
      "attack": 11,
      "defence": 11,
      "speed": 8
    },
    "maxStats": {
      "hp": 13492,
      "attack": 2698,
      "defence": 2698,
      "speed": 2158
    }
  },
  {
    "id": "fan-1612",
    "originalId": 1612,
    "name": "Chomusuke",
    "rarity": "Epic",
    "role": "Support",
    "status": "KonoSuba collaboration",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1612-CqPDBVZ8.webp",
    "babySkills": [
      {
        "id": "16012",
        "name": "Just a Kitty?",
        "description": "Chomusuke instinctively provides support. When a character casts a damaging Technique on enemy targets, Chomusuke enables the character to launch an extra attack, dealing Physical DMG once to all enemies within 1 grid of a hit target , with a 50% base chance to reduce their DEF by 15% for 1 turn. Can trigger only once per turn.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [],
    "stats": {
      "hp": 28,
      "attack": 5,
      "defence": 5,
      "speed": 4
    },
    "maxStats": {
      "hp": 6746,
      "attack": 1349,
      "defence": 1349,
      "speed": 1079
    }
  },
  {
    "id": "fan-1613",
    "originalId": 1613,
    "name": "Cabbage Dog",
    "rarity": "Legendary",
    "role": "Tank",
    "status": "Collaboration Fantomon",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1613-CzXoLl-_.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-10-w2WjiiEm.webp",
    "babySkills": [
      {
        "id": "16013",
        "name": "Just Nap",
        "description": "At the end of the caster's turn, inflicts 1 stack of Sleep, up to 7 stacks. Sleep stacks cannot be dispelled and can trigger 7 times per battle. When 7 stacks of Sleep are reached, removes all stacks to inflict Pava, which cannot be dispelled.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16013",
        "name": "Just Nap",
        "description": "At the end of the caster's turn, inflicts 1 stack of Sleep, up to 7 stacks. Sleep stacks cannot be dispelled and can trigger 7 times per battle. When 7 stacks of Sleep are reached, removes all stacks to inflict Pava, which cannot be dispelled.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16429",
        "name": "Breather",
        "description": "Heals the caster once.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16430",
        "name": "Golden Cabbage Strike",
        "description": "Deals Physical DMG once to all enemies within a 3-grid area of the caster, with a 50% chance to inflict Taunt for 1 turn. Skill cooldown resets upon materialization.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1614",
    "originalId": 1614,
    "name": "Prismora",
    "rarity": "Mythic",
    "role": "Support",
    "status": "Limited Fantomon",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1614-B4yxl8X2.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-11-50IXLCre.webp",
    "babySkills": [
      {
        "id": "16014",
        "name": "Clear Heart",
        "description": "At battle start, grants Purity to the caster. Each time the caster casts a healing or buff Technique, gains 1 stack of Prismatic Gleam, stacking up to 4 times. At 4 stacks, gains Clear Heart once per battle.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16014",
        "name": "Clear Heart",
        "description": "At battle start, grants Purity to the caster. Each time the caster casts a healing or buff Technique, gains 1 stack of Prismatic Gleam, stacking up to 4 times. At 4 stacks, gains Clear Heart once per battle.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16432",
        "name": "Crystal Energy",
        "description": "Heals 1 ally within 4 grids of the caster once, and grants Purity.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16433",
        "name": "Prismatic Flow",
        "description": "Heals 1 ally within 4 grids of the caster once. The effect then chains to 1 random ally within 4 grids of the target, up to 3 times.",
        "type": "Technique",
        "cooldown": 1
      },
      {
        "id": "16434",
        "name": "Purity Power",
        "description": "Enhances the materialized Fantomon's healing effects.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "stats": {
      "hp": 56,
      "attack": 11,
      "defence": 11,
      "speed": 8
    },
    "maxStats": {
      "hp": 13492,
      "attack": 2698,
      "defence": 2698,
      "speed": 2158
    }
  },
  {
    "id": "fan-1615",
    "originalId": 1615,
    "name": "Luminarch Steed",
    "rarity": "Legendary",
    "role": "Tank",
    "status": "Spring 2026 event",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1615-Ba8MbWId.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-12-BeD1MZcY.webp",
    "babySkills": [
      {
        "id": "16015",
        "name": "Yearward Cloud",
        "description": "At battle start, reduces DMG taken for 3 turns. Cannot be dispelled. Also increases the caster's Block Rate for the entire battle. Cannot be dispelled.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16015",
        "name": "Yearward Cloud",
        "description": "At battle start, reduces DMG taken for 3 turns. Cannot be dispelled. Also increases the caster's Block Rate for the entire battle. Cannot be dispelled.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16435",
        "name": "Cloudstep Hoof",
        "description": "Deals Physical DMG once to all enemies within 1-grid square area of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16436",
        "name": "Luminous Ward",
        "description": "Reduces DMG taken by all allied units within 3 grids of the caster for 1 turn. (Zero Initial CD)",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1616",
    "originalId": 1616,
    "name": "Chick Flyer",
    "rarity": "Legendary",
    "role": "Attacker",
    "status": "Future collaboration data",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-31-Bj76TbR1.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-13-CpuZ0kmA.webp",
    "babySkills": [
      {
        "id": "16017",
        "name": "Aerial Transit",
        "description": "At the end of the caster's turn, increases ATK for 1 turn with a 20% chance to advance the action bar by 10%.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16017",
        "name": "Aerial Transit",
        "description": "At the end of the caster's turn, increases ATK for 1 turn with a 20% chance to advance the action bar by 10%.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16437",
        "name": "Clobber",
        "description": "Deals Physical DMG once to 1 enemy within 1 grid of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16438",
        "name": "Voltwyrm Drill",
        "description": "Leaps to any empty space within 4 grids of the caster, dealing Physical DMG once to all enemies within 1 grid of the caster, with a 30% base chance to inflict Armor Break 2 for 2 turns.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1617",
    "originalId": 1617,
    "name": "Adventure Duck",
    "rarity": "Legendary",
    "role": "Tank",
    "status": "Future event · partial localization",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-32-4gnxVuLZ.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/pet-14-CKZGUyFF.webp",
    "babySkills": [
      {
        "id": "16018",
        "name": "Quack Strike",
        "description": "When a damaging Technique is cast on enemies, summons a Giant Rubber Duck to deal Physical DMG once to 1 target and all enemies within 2 grids of the caster, with a 100% base chance to inflict Quacked for 1 turn. Can trigger only once per turn.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16018",
        "name": "Quack Strike",
        "description": "When a damaging Technique is cast on enemies, summons a Giant Rubber Duck to deal Physical DMG once to 1 target and all enemies within 2 grids of the caster, with a 100% base chance to inflict Quacked for 1 turn. Can trigger only once per turn.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16439",
        "name": "Duck Charge",
        "description": "Deals Physical DMG once to 1 enemy within 1 grid of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16440",
        "name": "DNTBDUCK-2607300050",
        "description": "Reduces the owner's DMG taken for 2 turns. If the target's HP falls below 50%, they additionally gain a shield based on the caster's DEF, lasting for 2 turns.",
        "type": "Technique",
        "cooldown": 1
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1619",
    "originalId": 1619,
    "name": "Yordra",
    "rarity": "Legendary",
    "role": "Support",
    "status": "Config-only · incomplete assets",
    "adultUnlockLevel": 100,
    "babySkills": [
      {
        "id": "16019",
        "name": "Icefall",
        "description": "Jodra will support Ymir's attack, causing 1 water element damage to 1 target and all enemy targets within 1 grid. Triggered at most once per round.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  },
  {
    "id": "fan-1620",
    "originalId": 1620,
    "name": "Hexitty",
    "rarity": "Mythic",
    "role": "Attacker",
    "status": "Coming soon (in the game files)",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1620-DrBid_en.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/fantomon-adult-1620-B2XxUtef.webp",
    "babySkills": [
      {
        "id": "16020",
        "name": "Growing Ghostfire",
        "description": "At the end of the Character's turn, deals Fire DMG once to the nearest enemy within 8 grids of Hexitty. Hexitty gains 1 stack of Ghostfire Growth, up to 10 stacks. At 4 stacks of Ghostfire Growth, grants the Character a DMG Boost that cannot be dispelled.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16020",
        "name": "Growing Ghostfire",
        "description": "At the end of the Character's turn, deals Fire DMG once to the nearest enemy within 8 grids of Hexitty. Hexitty gains 1 stack of Ghostfire Growth, up to 10 stacks. At 4 stacks of Ghostfire Growth, grants the Character a DMG Boost that cannot be dispelled.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16441",
        "name": "Impish Ghostfire",
        "description": "Deals Fire DMG once to 1 enemy within 4 grids of the caster, then ricochets to 1 random enemy within 4 grids of that target, ricocheting up to 7 times. (Large targets may take multiple hits.)",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16442",
        "name": "Wraithfire Haunt",
        "description": "Deals Fire DMG once to all enemies within 3 grids of the caster and its owner, with a 50% chance to inflict Burn on grids within range. (Can only be cast once per Materialization.)",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16443",
        "name": "Evanescent Phantom",
        "description": "Greatly reduces the Fantasmia required for Materialization, but the caster can remain on the battlefield for only 3 turns. Upon death or disappearance, deals Fire DMG once to all enemies within 3 grids of the caster, with a 100% base chance to inflict Armor Break 2 for 2 turns.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "stats": {
      "hp": 56,
      "attack": 11,
      "defence": 11,
      "speed": 8
    },
    "maxStats": {
      "hp": 13492,
      "attack": 2698,
      "defence": 2698,
      "speed": 2158
    }
  },
  {
    "id": "fan-1622",
    "originalId": 1622,
    "name": "Mumpkin",
    "rarity": "Legendary",
    "role": "Attacker",
    "status": "Halloween 2026 event",
    "adultUnlockLevel": 100,
    "image": "https://swordxstaff-compass.com/assets/pet-1622-De2I4et9.webp",
    "adultImage": "https://swordxstaff-compass.com/assets/fantomon-adult-1622-DtLsR7up.webp",
    "babySkills": [
      {
        "id": "16021",
        "name": "Bandages & Pumpkins",
        "description": "When the Character casts a damaging Technique on enemies, the caster deals Physical DMG to one of the targets and all enemies within 1 grid of the target, while healing the Character once, triggering up to 2 times every 2 turns.",
        "type": "Passive",
        "cooldown": null
      }
    ],
    "adultSkills": [
      {
        "id": "16021",
        "name": "Bandages & Pumpkins",
        "description": "When the Character casts a damaging Technique on enemies, the caster deals Physical DMG to one of the targets and all enemies within 1 grid of the target, while healing the Character once, triggering up to 2 times every 2 turns.",
        "type": "Passive",
        "cooldown": null
      },
      {
        "id": "16444",
        "name": "Soulbreak Impact",
        "description": "Deals Physical DMG once to 1 enemy within 1 grid of the caster.",
        "type": "Technique",
        "cooldown": null
      },
      {
        "id": "16445",
        "name": "Grave Lament",
        "description": "Deals Physical DMG once to all enemies within 2 grids of the caster, with an 80% base chance to inflict Blood Source for 1 turn.",
        "type": "Technique",
        "cooldown": null
      }
    ],
    "stats": {
      "hp": 42,
      "attack": 8,
      "defence": 8,
      "speed": 6
    },
    "maxStats": {
      "hp": 10119,
      "attack": 2023,
      "defence": 2023,
      "speed": 1619
    }
  }
];
