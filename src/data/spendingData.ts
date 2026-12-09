export interface ValueItem {
  id: number;
  name: string;
  value: number;
  per?: string;
}

export interface ValueGroup {
  id: string;
  title: string;
  note?: string;
  items: ValueItem[];
}

export interface StellarisRewardItem {
  id: number;
  name: string;
  amount: number;
  kind: string;
  quality: string;
  description: string;
}

export interface StellarisTier {
  level: number;
  group: number;
  major: boolean;
  usdCents: number;
  core: StellarisRewardItem[];
  extras: StellarisRewardItem[];
}

export const ITEM_VALUE_GROUPS: ValueGroup[] = [
  {
    "id": "tickets",
    "title": "Tickets and pulls",
    "items": [
      {
        "id": 110,
        "name": "Stellatie",
        "value": 100
      },
      {
        "id": 118,
        "name": "Covenite",
        "value": 1000
      },
      {
        "id": 107,
        "name": "Bond Trinket",
        "value": 160
      },
      {
        "id": 25,
        "name": "Summon Crystal",
        "value": 1600
      },
      {
        "id": 301,
        "name": "Rare Auroral Badge",
        "value": 8
      },
      {
        "id": 302,
        "name": "Epic Auroral Badge",
        "value": 15
      },
      {
        "id": 303,
        "name": "Legendary Auroral Badge",
        "value": 56
      },
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "value": 74
      },
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "value": 72
      }
    ]
  },
  {
    "id": "cart",
    "title": "Cart and home resources",
    "note": "Resources come in boxes by tier; a tier 1 box of any of them is worth about 40 Dawnium.",
    "items": [
      {
        "id": 1,
        "name": "Rolla",
        "value": 40,
        "per": "tier 1 box"
      },
      {
        "id": 42001,
        "name": "Wood",
        "value": 40,
        "per": "tier 1 box"
      },
      {
        "id": 42000,
        "name": "Stone",
        "value": 40,
        "per": "tier 1 box"
      },
      {
        "id": 41400,
        "name": "Chrono Sand",
        "value": 40,
        "per": "tier 1 box"
      },
      {
        "id": 42200,
        "name": "Battle Essence",
        "value": 40,
        "per": "tier 1 box"
      },
      {
        "id": 41300,
        "name": "Raw Ore",
        "value": 40,
        "per": "tier 1 box"
      },
      {
        "id": 57,
        "name": "Stamina",
        "value": 4.8
      }
    ]
  },
  {
    "id": "tools",
    "title": "Material Realm tools",
    "items": [
      {
        "id": 100,
        "name": "Iron Hammer",
        "value": 20
      },
      {
        "id": 101,
        "name": "Gold Pickaxe",
        "value": 20
      },
      {
        "id": 102,
        "name": "Worn Knuckles",
        "value": 20
      },
      {
        "id": 103,
        "name": "Sand Shovel",
        "value": 20
      }
    ]
  },
  {
    "id": "shards",
    "title": "Skill and relic shards",
    "note": "Random shards are valued by what they turn into on average.",
    "items": [
      {
        "id": 740,
        "name": "Random Rare Skill Shard",
        "value": 33.3
      },
      {
        "id": 741,
        "name": "Random Epic Skill Shard",
        "value": 33.3
      },
      {
        "id": 742,
        "name": "Random Legendary Skill Shard",
        "value": 46.1
      },
      {
        "id": 720,
        "name": "Random Rare Relic Shard",
        "value": 32.1
      },
      {
        "id": 721,
        "name": "Random Epic Relic Shard",
        "value": 40.1
      },
      {
        "id": 722,
        "name": "Random Legendary Relic Shard",
        "value": 84.1
      },
      {
        "id": 723,
        "name": "Random Mythic Relic Shard",
        "value": 66
      },
      {
        "id": 732,
        "name": "Universal Legendary Relic Shard",
        "value": 361
      },
      {
        "id": 733,
        "name": "Universal Mythic Relic Shard",
        "value": 214
      }
    ]
  },
  {
    "id": "fantomon",
    "title": "Fantomon materials",
    "items": [
      {
        "id": 1552,
        "name": "Silver Egg",
        "value": 320
      },
      {
        "id": 1551,
        "name": "Bronze Egg",
        "value": 80
      },
      {
        "id": 1550,
        "name": "Brown Egg",
        "value": 20
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "value": 320
      },
      {
        "id": 1541,
        "name": "Bronze Wool",
        "value": 80
      },
      {
        "id": 1540,
        "name": "Magic Wool",
        "value": 20
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "value": 320
      },
      {
        "id": 1531,
        "name": "Focus Essence",
        "value": 80
      },
      {
        "id": 1530,
        "name": "Fresh Essence",
        "value": 20
      }
    ]
  },
  {
    "id": "companion",
    "title": "Companion gifts",
    "items": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "value": 450
      },
      {
        "id": 53001,
        "name": "Random Epic Gift",
        "value": 150
      },
      {
        "id": 53000,
        "name": "Random Rare Gift",
        "value": 30
      }
    ]
  },
  {
    "id": "other",
    "title": "Everything else",
    "items": [
      {
        "id": 112,
        "name": "Lucky Ticket",
        "value": 360
      },
      {
        "id": 117,
        "name": "Quest Scroll",
        "value": 120
      },
      {
        "id": 119,
        "name": "Shapeshifting Mirror",
        "value": 100
      },
      {
        "id": 115,
        "name": "Destiny Fruit",
        "value": 60
      },
      {
        "id": 325,
        "name": "Golden Beetle",
        "value": 50
      }
    ]
  }
];

export const ITEM_VALUES_FLAT: ValueItem[] = ITEM_VALUE_GROUPS.flatMap((g) => g.items);

export function evaluatePackValue(
  rows: { id: number; n: number }[],
  priceDawnium: number
): { totalDawniumValue: number; multiplier: number; verdict: "great" | "fair" | "poor" } {
  const byId = new Map(ITEM_VALUES_FLAT.map((it) => [it.id, it.value]));
  const totalDawniumValue = rows.reduce(
    (sum, r) => sum + (byId.get(r.id) ?? 0) * Math.max(0, r.n || 0),
    0
  );
  const multiplier = priceDawnium > 0 ? totalDawniumValue / priceDawnium : 0;
  const verdict = multiplier >= 1.5 ? "great" : multiplier >= 1 ? "fair" : "poor";
  return { totalDawniumValue, multiplier, verdict };
}

export const STELLARIS_TIERS: StellarisTier[] = [
  {
    "level": 1,
    "group": 1,
    "major": false,
    "usdCents": 500,
    "core": [
      {
        "id": 110,
        "name": "Stellatie",
        "amount": 3,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills."
      }
    ],
    "extras": [
      {
        "id": 301,
        "name": "Rare Auroral Badge",
        "amount": 10,
        "kind": "Badge",
        "quality": "Blue",
        "description": "Use 10 to get a capsule from the Rare Aeonic Gacha."
      },
      {
        "id": 57,
        "name": "Stamina",
        "amount": 10,
        "kind": "Item",
        "quality": "Blue",
        "description": "Spend Stamina in Terrain Quest's Blessed Lands to mine ores and defeat monsters for resources.\\nRestores 5 Stamina per hour. Passive recovery stops at 300 Stamina. You can hold up to 1,200 Stamina. Any excess Stamina will be discarded."
      }
    ]
  },
  {
    "level": 2,
    "group": 1,
    "major": false,
    "usdCents": 1000,
    "core": [
      {
        "id": 115,
        "name": "Destiny Fruit",
        "amount": 2,
        "kind": "Item",
        "quality": "Purple",
        "description": "Search the world map for mysterious rewards.\\nRemember, uncollected destiny resources will disappear after a while."
      }
    ],
    "extras": [
      {
        "id": 119,
        "name": "Shapeshifting Mirror",
        "amount": 1,
        "kind": "Item",
        "quality": "Purple",
        "description": "Visit Black Cat Carol in Drasilgard to customize your appearance."
      },
      {
        "id": 53000,
        "name": "Random Rare Gift",
        "amount": 5,
        "kind": "Gift",
        "quality": "Blue",
        "description": "Open it to get a Rare gift of a random type."
      }
    ]
  },
  {
    "level": 3,
    "group": 1,
    "major": true,
    "usdCents": 1500,
    "core": [
      {
        "id": 110,
        "name": "Stellatie",
        "amount": 5,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills."
      }
    ],
    "extras": [
      {
        "id": 41301,
        "name": "Refined Ore",
        "amount": 200,
        "kind": "Material",
        "quality": "Blue",
        "description": "Use them for gear enhancement."
      },
      {
        "id": 57,
        "name": "Stamina",
        "amount": 20,
        "kind": "Item",
        "quality": "Blue",
        "description": "Spend Stamina in Terrain Quest's Blessed Lands to mine ores and defeat monsters for resources.\\nRestores 5 Stamina per hour. Passive recovery stops at 300 Stamina. You can hold up to 1,200 Stamina. Any excess Stamina will be discarded."
      }
    ]
  },
  {
    "level": 4,
    "group": 1,
    "major": false,
    "usdCents": 3000,
    "core": [
      {
        "id": 303,
        "name": "Legendary Auroral Badge",
        "amount": 10,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule from the Legendary Aeonic Gacha."
      }
    ],
    "extras": [
      {
        "id": 53001,
        "name": "Random Epic Gift",
        "amount": 2,
        "kind": "Gift",
        "quality": "Purple",
        "description": "Open it to get a Epic gift of a random type."
      },
      {
        "id": 53000,
        "name": "Random Rare Gift",
        "amount": 3,
        "kind": "Gift",
        "quality": "Blue",
        "description": "Open it to get a Rare gift of a random type."
      }
    ]
  },
  {
    "level": 5,
    "group": 1,
    "major": false,
    "usdCents": 5000,
    "core": [
      {
        "id": 7558,
        "name": "Sunshine Scramble",
        "amount": 1,
        "kind": "Dish",
        "quality": "Orange",
        "description": "Permanent when consumed: HP +1.5%. Temporary in Kingdom Map battles: Block Rate +30% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 53001,
        "name": "Random Epic Gift",
        "amount": 2,
        "kind": "Gift",
        "quality": "Purple",
        "description": "Open it to get a Epic gift of a random type."
      },
      {
        "id": 1540,
        "name": "Magic Wool",
        "amount": 20,
        "kind": "Fantomon",
        "quality": "Blue",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 6,
    "group": 1,
    "major": true,
    "usdCents": 7500,
    "core": [
      {
        "id": 61718,
        "name": "Divine Staff Charm",
        "amount": 1,
        "kind": "Relic",
        "quality": "Orange",
        "description": "Relic — grants Wind Affinity and PvE Bonus DMG. At Lv1 its extracted base effects are 1.2% elemental Affinity/Aegis and 4.8% PvE/PvP damage bonus or resistance."
      }
    ],
    "extras": [
      {
        "id": 112,
        "name": "Lucky Ticket",
        "amount": 1,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it to spin the Wheel of Destiny for rewards."
      },
      {
        "id": 41301,
        "name": "Refined Ore",
        "amount": 300,
        "kind": "Material",
        "quality": "Blue",
        "description": "Use them for gear enhancement."
      }
    ]
  },
  {
    "level": 7,
    "group": 1,
    "major": false,
    "usdCents": 10000,
    "core": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 5,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      }
    ],
    "extras": [
      {
        "id": 1531,
        "name": "Focus Essence",
        "amount": 10,
        "kind": "Fantomon",
        "quality": "Purple",
        "description": "Activates Aptitudes for Support Fantomons."
      },
      {
        "id": 115,
        "name": "Destiny Fruit",
        "amount": 4,
        "kind": "Item",
        "quality": "Purple",
        "description": "Search the world map for mysterious rewards.\\nRemember, uncollected destiny resources will disappear after a while."
      }
    ]
  },
  {
    "level": 8,
    "group": 1,
    "major": false,
    "usdCents": 12500,
    "core": [
      {
        "id": 7559,
        "name": "Rounberry Cake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Orange",
        "description": "Permanent when consumed: HP +1.5%. Temporary in Kingdom Map battles: Healing Boost +30% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 53001,
        "name": "Random Epic Gift",
        "amount": 3,
        "kind": "Gift",
        "quality": "Purple",
        "description": "Open it to get a Epic gift of a random type."
      },
      {
        "id": 57,
        "name": "Stamina",
        "amount": 50,
        "kind": "Item",
        "quality": "Blue",
        "description": "Spend Stamina in Terrain Quest's Blessed Lands to mine ores and defeat monsters for resources.\\nRestores 5 Stamina per hour. Passive recovery stops at 300 Stamina. You can hold up to 1,200 Stamina. Any excess Stamina will be discarded."
      }
    ]
  },
  {
    "level": 9,
    "group": 1,
    "major": true,
    "usdCents": 15000,
    "core": [
      {
        "id": 36201,
        "name": "Feathered Divinity",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your sword (main weapon)."
      },
      {
        "id": 36301,
        "name": "Feathered Authority",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your staff (main weapon)."
      }
    ],
    "extras": [
      {
        "id": 4,
        "name": "Skill Shard Voucher",
        "amount": 1,
        "kind": "Item",
        "quality": "Orange",
        "description": "Exchange it for skill shards at the Goddess Statue."
      },
      {
        "id": 110,
        "name": "Stellatie",
        "amount": 2,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills."
      }
    ]
  },
  {
    "level": 10,
    "group": 2,
    "major": false,
    "usdCents": 18000,
    "core": [
      {
        "id": 61818,
        "name": "Celestial Armor Charm",
        "amount": 1,
        "kind": "Relic",
        "quality": "Orange",
        "description": "Relic — grants Water Aegis and PvE DMG RES. At Lv1 its extracted base effects are 1.2% elemental Affinity/Aegis and 4.8% PvE/PvP damage bonus or resistance."
      }
    ],
    "extras": [
      {
        "id": 303,
        "name": "Legendary Auroral Badge",
        "amount": 10,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule from the Legendary Aeonic Gacha."
      },
      {
        "id": 1530,
        "name": "Fresh Essence",
        "amount": 40,
        "kind": "Fantomon",
        "quality": "Blue",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 11,
    "group": 2,
    "major": false,
    "usdCents": 22000,
    "core": [
      {
        "id": 330,
        "name": "Membership Badge",
        "amount": 1,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use it to unlock membership perks including extra inventory slots and reduced fees."
      }
    ],
    "extras": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 1,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      },
      {
        "id": 110,
        "name": "Stellatie",
        "amount": 3,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills."
      }
    ]
  },
  {
    "level": 12,
    "group": 2,
    "major": true,
    "usdCents": 26000,
    "core": [
      {
        "id": 36801,
        "name": "Listen to the World",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 36901,
        "name": "Listen to the World",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 37001,
        "name": "Radiant Plume",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your headwear."
      },
      {
        "id": 37101,
        "name": "Radiant Plume",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your headwear."
      }
    ],
    "extras": [
      {
        "id": 110,
        "name": "Stellatie",
        "amount": 5,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills."
      },
      {
        "id": 321,
        "name": "Withering Potion",
        "amount": 1,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it to clear a vine blockade."
      }
    ]
  },
  {
    "level": 13,
    "group": 2,
    "major": false,
    "usdCents": 30000,
    "core": [
      {
        "id": 61617,
        "name": "Dark Blade Charm",
        "amount": 1,
        "kind": "Relic",
        "quality": "Orange",
        "description": "Relic — grants Dark Affinity and PvP Bonus DMG. At Lv1 its extracted base effects are 1.2% elemental Affinity/Aegis and 4.8% PvE/PvP damage bonus or resistance."
      }
    ],
    "extras": [
      {
        "id": 112,
        "name": "Lucky Ticket",
        "amount": 1,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it to spin the Wheel of Destiny for rewards."
      },
      {
        "id": 115,
        "name": "Destiny Fruit",
        "amount": 2,
        "kind": "Item",
        "quality": "Purple",
        "description": "Search the world map for mysterious rewards.\\nRemember, uncollected destiny resources will disappear after a while."
      }
    ]
  },
  {
    "level": 14,
    "group": 2,
    "major": false,
    "usdCents": 40000,
    "core": [
      {
        "id": 7609,
        "name": "Curry Feast",
        "amount": 1,
        "kind": "Dish",
        "quality": "Orange",
        "description": "Permanent when consumed: SPD +1.5%. Temporary in Kingdom Map battles: SPD +30% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 1,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      },
      {
        "id": 1550,
        "name": "Brown Egg",
        "amount": 40,
        "kind": "Fantomon",
        "quality": "Blue",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 15,
    "group": 2,
    "major": true,
    "usdCents": 50000,
    "core": [
      {
        "id": 61211,
        "name": "Hero's Handbook",
        "amount": 1,
        "kind": "Relic",
        "quality": "Gold",
        "description": "Gold relic — grants Wind Affinity and EXP Gain Boost. At Lv1 it starts at 2% Wind Affinity and 5% EXP Gain Boost; at 6★ those values become 4% and 20%."
      }
    ],
    "extras": [
      {
        "id": 4,
        "name": "Skill Shard Voucher",
        "amount": 1,
        "kind": "Item",
        "quality": "Orange",
        "description": "Exchange it for skill shards at the Goddess Statue."
      },
      {
        "id": 1531,
        "name": "Focus Essence",
        "amount": 10,
        "kind": "Fantomon",
        "quality": "Purple",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 16,
    "group": 3,
    "major": false,
    "usdCents": 60000,
    "core": [
      {
        "id": 61618,
        "name": "Dark Armor Charm",
        "amount": 1,
        "kind": "Relic",
        "quality": "Orange",
        "description": "Relic — grants Dark Aegis and PvP DMG RES. At Lv1 its extracted base effects are 1.2% elemental Affinity/Aegis and 4.8% PvE/PvP damage bonus or resistance."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 20,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 10,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      }
    ]
  },
  {
    "level": 17,
    "group": 3,
    "major": false,
    "usdCents": 70000,
    "core": [
      {
        "id": 7658,
        "name": "Classic Takoyaki",
        "amount": 1,
        "kind": "Dish",
        "quality": "Orange",
        "description": "Permanent when consumed: ATK +1.5%. Temporary in Kingdom Map battles: Crit +30% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 10,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 4,
        "name": "Skill Shard Voucher",
        "amount": 1,
        "kind": "Item",
        "quality": "Orange",
        "description": "Exchange it for skill shards at the Goddess Statue."
      }
    ]
  },
  {
    "level": 18,
    "group": 3,
    "major": true,
    "usdCents": 80000,
    "core": [
      {
        "id": 36001,
        "name": "Pristine Formal Attire",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      },
      {
        "id": 36101,
        "name": "Pristine Formal Attire",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      }
    ],
    "extras": [
      {
        "id": 303,
        "name": "Legendary Auroral Badge",
        "amount": 20,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule from the Legendary Aeonic Gacha."
      },
      {
        "id": 322,
        "name": "Magic Drill",
        "amount": 1,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it to clear a boulder blockade."
      }
    ]
  },
  {
    "level": 19,
    "group": 3,
    "major": false,
    "usdCents": 90000,
    "core": [
      {
        "id": 61817,
        "name": "Divine Codex Charm",
        "amount": 1,
        "kind": "Relic",
        "quality": "Orange",
        "description": "Relic — grants Water Affinity and PvE Bonus DMG. At Lv1 its extracted base effects are 1.2% elemental Affinity/Aegis and 4.8% PvE/PvP damage bonus or resistance."
      }
    ],
    "extras": [
      {
        "id": 53001,
        "name": "Random Epic Gift",
        "amount": 10,
        "kind": "Gift",
        "quality": "Purple",
        "description": "Open it to get a Epic gift of a random type."
      },
      {
        "id": 115,
        "name": "Destiny Fruit",
        "amount": 5,
        "kind": "Item",
        "quality": "Purple",
        "description": "Search the world map for mysterious rewards.\\nRemember, uncollected destiny resources will disappear after a while."
      }
    ]
  },
  {
    "level": 20,
    "group": 3,
    "major": false,
    "usdCents": 100000,
    "core": [
      {
        "id": 7659,
        "name": "Lucky Sashimi",
        "amount": 1,
        "kind": "Dish",
        "quality": "Orange",
        "description": "Permanent when consumed: ATK +1.5%. Temporary in Kingdom Map battles: DMG Boost +30% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 10,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1541,
        "name": "Bronze Wool",
        "amount": 20,
        "kind": "Fantomon",
        "quality": "Purple",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 21,
    "group": 3,
    "major": true,
    "usdCents": 120000,
    "core": [
      {
        "id": 63211,
        "name": "Hero's Handbook Shard",
        "amount": 60,
        "kind": "Relic shard",
        "quality": "Gold",
        "description": "Evolution material for the Hero's Handbook relic. This bundle covers 0★ → 1★ and raises EXP Gain Boost from 5% to 7% at the same relic level."
      }
    ],
    "extras": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 3,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      },
      {
        "id": 118,
        "name": "Covenite",
        "amount": 3,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      }
    ]
  },
  {
    "level": 22,
    "group": 4,
    "major": false,
    "usdCents": 140000,
    "core": [
      {
        "id": 61518,
        "name": "Divine Shield Charm",
        "amount": 1,
        "kind": "Relic",
        "quality": "Orange",
        "description": "Relic — grants Light Aegis and PvE DMG RES. At Lv1 its extracted base effects are 1.2% elemental Affinity/Aegis and 4.8% PvE/PvP damage bonus or resistance."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 30,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 1551,
        "name": "Bronze Egg",
        "amount": 20,
        "kind": "Fantomon",
        "quality": "Purple",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 23,
    "group": 4,
    "major": false,
    "usdCents": 160000,
    "core": [
      {
        "id": 7560,
        "name": "Royal Meat Pizza",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: ATK +3%. Temporary in Kingdom Map battles: DMG Boost +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 20,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 322,
        "name": "Magic Drill",
        "amount": 1,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it to clear a boulder blockade."
      }
    ]
  },
  {
    "level": 24,
    "group": 4,
    "major": true,
    "usdCents": 190000,
    "core": [
      {
        "id": 36401,
        "name": "Divine Winguard",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your shield (off-hand weapon)."
      },
      {
        "id": 36501,
        "name": "Skybreaker Plume",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your gloves (off-hand weapon)."
      },
      {
        "id": 36601,
        "name": "Feathered Hymnal",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your spellbook (off-hand weapon)."
      },
      {
        "id": 36701,
        "name": "Feathered Star",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your orb (off-hand weapon)."
      }
    ],
    "extras": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 5,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      },
      {
        "id": 118,
        "name": "Covenite",
        "amount": 5,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      }
    ]
  },
  {
    "level": 25,
    "group": 4,
    "major": false,
    "usdCents": 220000,
    "core": [
      {
        "id": 61917,
        "name": "Wand Charm",
        "amount": 1,
        "kind": "Relic",
        "quality": "Orange",
        "description": "Relic — grants Fire Affinity and PvP Bonus DMG. At Lv1 its extracted base effects are 1.2% elemental Affinity/Aegis and 4.8% PvE/PvP damage bonus or resistance."
      }
    ],
    "extras": [
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 50,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      },
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 30,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      }
    ]
  },
  {
    "level": 26,
    "group": 4,
    "major": false,
    "usdCents": 260000,
    "core": [
      {
        "id": 7561,
        "name": "Truffle Cake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: ATK +7%. Temporary in Kingdom Map battles: Crit Rate +40% and Crit DMG +60% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 53001,
        "name": "Random Epic Gift",
        "amount": 10,
        "kind": "Gift",
        "quality": "Purple",
        "description": "Open it to get a Epic gift of a random type."
      },
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 15,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      }
    ]
  },
  {
    "level": 27,
    "group": 4,
    "major": true,
    "usdCents": 300000,
    "core": [
      {
        "id": 37401,
        "name": "Majestic Plume",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Gold",
        "description": "Equip it in the Visage Wardrobe to change your back accessory."
      }
    ],
    "extras": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 5,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      },
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 20,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      }
    ]
  },
  {
    "level": 28,
    "group": 5,
    "major": false,
    "usdCents": 360000,
    "core": [
      {
        "id": 61918,
        "name": "Ward Charm",
        "amount": 1,
        "kind": "Relic",
        "quality": "Orange",
        "description": "Relic — grants Fire Aegis and PvP DMG RES. At Lv1 its extracted base effects are 1.2% elemental Affinity/Aegis and 4.8% PvE/PvP damage bonus or resistance."
      }
    ],
    "extras": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 5,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      },
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 30,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      }
    ]
  },
  {
    "level": 29,
    "group": 5,
    "major": false,
    "usdCents": 420000,
    "core": [
      {
        "id": 7610,
        "name": "Dance of Transcendence",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: HP +3%. Temporary in Kingdom Map battles: Healing Boost +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 20,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 30,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      }
    ]
  },
  {
    "level": 30,
    "group": 5,
    "major": true,
    "usdCents": 480000,
    "core": [
      {
        "id": 36205,
        "name": "Sacred Sword",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your sword (main weapon)."
      },
      {
        "id": 36305,
        "name": "Sacred Staff",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your staff (main weapon)."
      }
    ],
    "extras": [
      {
        "id": 4,
        "name": "Skill Shard Voucher",
        "amount": 3,
        "kind": "Item",
        "quality": "Orange",
        "description": "Exchange it for skill shards at the Goddess Statue."
      },
      {
        "id": 115,
        "name": "Destiny Fruit",
        "amount": 50,
        "kind": "Item",
        "quality": "Purple",
        "description": "Search the world map for mysterious rewards.\\nRemember, uncollected destiny resources will disappear after a while."
      }
    ]
  },
  {
    "level": 31,
    "group": 5,
    "major": false,
    "usdCents": 560000,
    "core": [
      {
        "id": 63211,
        "name": "Hero's Handbook Shard",
        "amount": 120,
        "kind": "Relic shard",
        "quality": "Gold",
        "description": "Evolution material for the Hero's Handbook relic. This bundle covers 1★ → 2★ and raises EXP Gain Boost from 7% to 9% at the same relic level."
      }
    ],
    "extras": [
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 50,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      },
      {
        "id": 41301,
        "name": "Refined Ore",
        "amount": 1500,
        "kind": "Material",
        "quality": "Blue",
        "description": "Use them for gear enhancement."
      }
    ]
  },
  {
    "level": 32,
    "group": 5,
    "major": false,
    "usdCents": 640000,
    "core": [
      {
        "id": 7611,
        "name": "Moonlight Delight",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: HP +7%. Temporary in Kingdom Map battles: HP +40% and DMG RES +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 20,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      }
    ]
  },
  {
    "level": 33,
    "group": 5,
    "major": true,
    "usdCents": 720000,
    "core": [
      {
        "id": 36805,
        "name": "Otherworld Warrior",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 36905,
        "name": "Otherworld Warrior",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      }
    ],
    "extras": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 5,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      },
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      }
    ]
  },
  {
    "level": 34,
    "group": 6,
    "major": false,
    "usdCents": 800000,
    "core": [
      {
        "id": 7660,
        "name": "Ocean Gem Sashimi",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: DEF +3%. Temporary in Kingdom Map battles: Crit +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 5,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      },
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 30,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      }
    ]
  },
  {
    "level": 35,
    "group": 6,
    "major": false,
    "usdCents": 880000,
    "core": [
      {
        "id": 63211,
        "name": "Hero's Handbook Shard",
        "amount": 180,
        "kind": "Relic shard",
        "quality": "Gold",
        "description": "Evolution material for the Hero's Handbook relic. This bundle covers 2★ → 3★ and raises EXP Gain Boost from 9% to 11% at the same relic level."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 100,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 4,
        "name": "Skill Shard Voucher",
        "amount": 3,
        "kind": "Item",
        "quality": "Orange",
        "description": "Exchange it for skill shards at the Goddess Statue."
      }
    ]
  },
  {
    "level": 36,
    "group": 6,
    "major": true,
    "usdCents": 960000,
    "core": [
      {
        "id": 36005,
        "name": "High-Tech Combat Suit",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      },
      {
        "id": 36105,
        "name": "High-Tech Combat Suit",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      }
    ],
    "extras": [
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 200,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      },
      {
        "id": 41301,
        "name": "Refined Ore",
        "amount": 1500,
        "kind": "Material",
        "quality": "Blue",
        "description": "Use them for gear enhancement."
      }
    ]
  },
  {
    "level": 37,
    "group": 7,
    "major": false,
    "usdCents": 1050000,
    "core": [
      {
        "id": 7561,
        "name": "Truffle Cake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: ATK +7%. Temporary in Kingdom Map battles: Crit Rate +40% and Crit DMG +60% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 38,
    "group": 7,
    "major": false,
    "usdCents": 1150000,
    "core": [
      {
        "id": 63211,
        "name": "Hero's Handbook Shard",
        "amount": 240,
        "kind": "Relic shard",
        "quality": "Gold",
        "description": "Evolution material for the Hero's Handbook relic. This bundle covers 3★ → 4★ and raises EXP Gain Boost from 11% to 13% at the same relic level."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 39,
    "group": 7,
    "major": true,
    "usdCents": 1250000,
    "core": [
      {
        "id": 36405,
        "name": "Limited Edition Cassette",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your shield (off-hand weapon)."
      },
      {
        "id": 36505,
        "name": "Button Gloves",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your gloves (off-hand weapon)."
      },
      {
        "id": 36605,
        "name": "Deluxe Console",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your spellbook (off-hand weapon)."
      },
      {
        "id": 36705,
        "name": "Smart Sidekick",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your orb (off-hand weapon)."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 5,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      }
    ]
  },
  {
    "level": 40,
    "group": 8,
    "major": false,
    "usdCents": 1350000,
    "core": [
      {
        "id": 7711,
        "name": "Golden Dumplings",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: SPD +7%. Temporary in Kingdom Map battles: ATK +40% and DMG Boost +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 4,
        "name": "Skill Shard Voucher",
        "amount": 6,
        "kind": "Item",
        "quality": "Orange",
        "description": "Exchange it for skill shards at the Goddess Statue."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 41,
    "group": 8,
    "major": false,
    "usdCents": 1500000,
    "core": [
      {
        "id": 63211,
        "name": "Hero's Handbook Shard",
        "amount": 300,
        "kind": "Relic shard",
        "quality": "Gold",
        "description": "Evolution material for the Hero's Handbook relic. This bundle covers 4★ → 5★ and raises EXP Gain Boost from 13% to 15% at the same relic level."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 100,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 41301,
        "name": "Refined Ore",
        "amount": 3000,
        "kind": "Material",
        "quality": "Blue",
        "description": "Use them for gear enhancement."
      }
    ]
  },
  {
    "level": 42,
    "group": 8,
    "major": false,
    "usdCents": 1650000,
    "core": [
      {
        "id": 7661,
        "name": "Buttery Lobster Bake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: DEF +7%. Temporary in Kingdom Map battles: DEF +40% and Block +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 200,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 43,
    "group": 8,
    "major": true,
    "usdCents": 1800000,
    "core": [
      {
        "id": 37405,
        "name": "Luminous Wings",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your back accessory."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 100,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 53002,
        "name": "Random Legendary Gift",
        "amount": 10,
        "kind": "Gift",
        "quality": "Orange",
        "description": "Open it to get a Legendary gift of a random type."
      }
    ]
  },
  {
    "level": 44,
    "group": 9,
    "major": false,
    "usdCents": 2050000,
    "core": [
      {
        "id": 7611,
        "name": "Moonlight Delight",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: HP +7%. Temporary in Kingdom Map battles: HP +40% and DMG RES +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 45,
    "group": 9,
    "major": true,
    "usdCents": 2300000,
    "core": [
      {
        "id": 36209,
        "name": "The Final Revelation",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your sword (main weapon)."
      },
      {
        "id": 36309,
        "name": "Stellar Chronicle",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your staff (main weapon)."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 46,
    "group": 9,
    "major": false,
    "usdCents": 2550000,
    "core": [
      {
        "id": 7561,
        "name": "Truffle Cake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: ATK +7%. Temporary in Kingdom Map battles: Crit Rate +40% and Crit DMG +60% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 47,
    "group": 9,
    "major": true,
    "usdCents": 2800000,
    "core": [
      {
        "id": 36809,
        "name": "Starlit Serenade",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 36909,
        "name": "Starlit Serenade",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 37009,
        "name": "Dawnstar Band",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your headwear."
      },
      {
        "id": 37109,
        "name": "Dawnstar Band",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your headwear."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 48,
    "group": 10,
    "major": false,
    "usdCents": 3050000,
    "core": [
      {
        "id": 7711,
        "name": "Golden Dumplings",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: SPD +7%. Temporary in Kingdom Map battles: ATK +40% and DMG Boost +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 200,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 49,
    "group": 10,
    "major": true,
    "usdCents": 3300000,
    "core": [
      {
        "id": 63211,
        "name": "Hero's Handbook Shard",
        "amount": 360,
        "kind": "Relic shard",
        "quality": "Gold",
        "description": "Evolution material for the Hero's Handbook relic. This bundle covers 5★ → 6★ and raises EXP Gain Boost from 15% to 20% at the same relic level."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 100,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 50,
    "group": 10,
    "major": false,
    "usdCents": 3550000,
    "core": [
      {
        "id": 7661,
        "name": "Buttery Lobster Bake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: DEF +7%. Temporary in Kingdom Map battles: DEF +40% and Block +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 51,
    "group": 10,
    "major": true,
    "usdCents": 3800000,
    "core": [
      {
        "id": 36009,
        "name": "Oath of Valor",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      },
      {
        "id": 36109,
        "name": "Oath of Valor",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 52,
    "group": 11,
    "major": false,
    "usdCents": 4100000,
    "core": [
      {
        "id": 7611,
        "name": "Moonlight Delight",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: HP +7%. Temporary in Kingdom Map battles: HP +40% and DMG RES +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 53,
    "group": 11,
    "major": true,
    "usdCents": 4400000,
    "core": [
      {
        "id": 36409,
        "name": "Eternal Bastion",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your shield (off-hand weapon)."
      },
      {
        "id": 36509,
        "name": "Grip of the Divine",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your gloves (off-hand weapon)."
      },
      {
        "id": 36609,
        "name": "The Gateway to Truth",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your spellbook (off-hand weapon)."
      },
      {
        "id": 36709,
        "name": "Glory Core",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your orb (off-hand weapon)."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 54,
    "group": 11,
    "major": false,
    "usdCents": 4700000,
    "core": [
      {
        "id": 7561,
        "name": "Truffle Cake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: ATK +7%. Temporary in Kingdom Map battles: Crit Rate +40% and Crit DMG +60% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 200,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 55,
    "group": 11,
    "major": true,
    "usdCents": 5000000,
    "core": [
      {
        "id": 37409,
        "name": "Judgment Wings",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your back accessory."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 100,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 56,
    "group": 12,
    "major": false,
    "usdCents": 5300000,
    "core": [
      {
        "id": 7711,
        "name": "Golden Dumplings",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: SPD +7%. Temporary in Kingdom Map battles: ATK +40% and DMG Boost +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 57,
    "group": 12,
    "major": true,
    "usdCents": 5700000,
    "core": [
      {
        "id": 36215,
        "name": "Astral Sever",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your sword (main weapon)."
      },
      {
        "id": 36315,
        "name": "Galactic Might",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your staff (main weapon)."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 58,
    "group": 12,
    "major": false,
    "usdCents": 6100000,
    "core": [
      {
        "id": 7661,
        "name": "Buttery Lobster Bake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: DEF +7%. Temporary in Kingdom Map battles: DEF +40% and Block +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 59,
    "group": 12,
    "major": true,
    "usdCents": 6500000,
    "core": [
      {
        "id": 36816,
        "name": "Starlit Grace",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 36916,
        "name": "Starlit Grace",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 37015,
        "name": "Celestial Crown",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your headwear."
      },
      {
        "id": 37116,
        "name": "Celestial Crown",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your headwear."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 60,
    "group": 13,
    "major": false,
    "usdCents": 7000000,
    "core": [
      {
        "id": 7611,
        "name": "Moonlight Delight",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: HP +7%. Temporary in Kingdom Map battles: HP +40% and DMG RES +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 200,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 61,
    "group": 13,
    "major": true,
    "usdCents": 7500000,
    "core": [
      {
        "id": 36016,
        "name": "Stellar Rite",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      },
      {
        "id": 36116,
        "name": "Stellar Rite",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 100,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 62,
    "group": 13,
    "major": false,
    "usdCents": 8000000,
    "core": [
      {
        "id": 7561,
        "name": "Truffle Cake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: ATK +7%. Temporary in Kingdom Map battles: Crit Rate +40% and Crit DMG +60% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 63,
    "group": 13,
    "major": true,
    "usdCents": 8500000,
    "core": [
      {
        "id": 36415,
        "name": "Cosmic Path",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your shield (off-hand weapon)."
      },
      {
        "id": 36515,
        "name": "Starry Echoes",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your gloves (off-hand weapon)."
      },
      {
        "id": 36615,
        "name": "Astral Codex",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your spellbook (off-hand weapon)."
      },
      {
        "id": 36715,
        "name": "Everglow Nova",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your orb (off-hand weapon)."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 64,
    "group": 13,
    "major": false,
    "usdCents": 9000000,
    "core": [
      {
        "id": 7711,
        "name": "Golden Dumplings",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: SPD +7%. Temporary in Kingdom Map battles: ATK +40% and DMG Boost +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 65,
    "group": 13,
    "major": true,
    "usdCents": 9500000,
    "core": [
      {
        "id": 37415,
        "name": "Nebula Wings",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your back accessory."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 66,
    "group": 14,
    "major": false,
    "usdCents": 10000000,
    "core": [
      {
        "id": 7661,
        "name": "Buttery Lobster Bake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: DEF +7%. Temporary in Kingdom Map battles: DEF +40% and Block +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 67,
    "group": 14,
    "major": true,
    "usdCents": 10500000,
    "core": [
      {
        "id": 36231,
        "name": "Lumi Cleaver",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your sword (main weapon)."
      },
      {
        "id": 36331,
        "name": "Astral Pulse",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your staff (main weapon)."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 68,
    "group": 14,
    "major": false,
    "usdCents": 11000000,
    "core": [
      {
        "id": 7611,
        "name": "Moonlight Delight",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: HP +7%. Temporary in Kingdom Map battles: HP +40% and DMG RES +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 69,
    "group": 14,
    "major": true,
    "usdCents": 11500000,
    "core": [
      {
        "id": 36831,
        "name": "Quantum Tether",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 36931,
        "name": "Quantum Tether",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your hairstyle."
      },
      {
        "id": 37231,
        "name": "Holo Goggles",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your face accessory."
      },
      {
        "id": 37331,
        "name": "Holo Goggles",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your face accessory."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 70,
    "group": 15,
    "major": false,
    "usdCents": 12000000,
    "core": [
      {
        "id": 7561,
        "name": "Truffle Cake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: ATK +7%. Temporary in Kingdom Map battles: Crit Rate +40% and Crit DMG +60% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 311,
        "name": "Auroral Elemental Badge",
        "amount": 200,
        "kind": "Badge",
        "quality": "Orange",
        "description": "Use 10 to get a capsule of your chosen element from the Aeonic Gacha."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 71,
    "group": 15,
    "major": true,
    "usdCents": 12600000,
    "core": [
      {
        "id": 36031,
        "name": "Aether Mecha",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      },
      {
        "id": 36131,
        "name": "Aether Mecha",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your outfit."
      }
    ],
    "extras": [
      {
        "id": 304,
        "name": "Mythic Auroral Badge",
        "amount": 100,
        "kind": "Badge",
        "quality": "Gold",
        "description": "Use 10 to get a capsule from the Mythic Aeonic Gacha."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 72,
    "group": 15,
    "major": false,
    "usdCents": 13200000,
    "core": [
      {
        "id": 7711,
        "name": "Golden Dumplings",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: SPD +7%. Temporary in Kingdom Map battles: ATK +40% and DMG Boost +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  },
  {
    "level": 73,
    "group": 15,
    "major": true,
    "usdCents": 13800000,
    "core": [
      {
        "id": 36431,
        "name": "Psionic Matrix",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your shield (off-hand weapon)."
      },
      {
        "id": 36531,
        "name": "Photon Blade",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your gloves (off-hand weapon)."
      },
      {
        "id": 36631,
        "name": "Fusion Panel",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your spellbook (off-hand weapon)."
      },
      {
        "id": 36731,
        "name": "Type-0 Core",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your orb (off-hand weapon)."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1542,
        "name": "Silver Wool",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for DPS Fantomons."
      }
    ]
  },
  {
    "level": 74,
    "group": 15,
    "major": false,
    "usdCents": 14400000,
    "core": [
      {
        "id": 7661,
        "name": "Buttery Lobster Bake",
        "amount": 1,
        "kind": "Dish",
        "quality": "Gold",
        "description": "Permanent when consumed: DEF +7%. Temporary in Kingdom Map battles: DEF +40% and Block +40% for 1 battle. Permanent gain is at full efficiency for uses 1–10, then 50% from use 11, 20% from use 31, 5% from use 51."
      }
    ],
    "extras": [
      {
        "id": 107,
        "name": "Bond Trinket",
        "amount": 50,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Use it at Arborisfatum to summon Fantomons."
      },
      {
        "id": 1552,
        "name": "Silver Egg",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Tank Fantomons."
      }
    ]
  },
  {
    "level": 75,
    "group": 15,
    "major": true,
    "usdCents": 15000000,
    "core": [
      {
        "id": 37431,
        "name": "Warp Wings",
        "amount": 1,
        "kind": "Appearance",
        "quality": "Red",
        "description": "Equip it in the Visage Wardrobe to change your back accessory."
      }
    ],
    "extras": [
      {
        "id": 118,
        "name": "Covenite",
        "amount": 50,
        "kind": "Item",
        "quality": "Orange",
        "description": "Use it for Goddess Prayer to gain skills of your current class."
      },
      {
        "id": 1532,
        "name": "Inspiration Essence",
        "amount": 3,
        "kind": "Fantomon",
        "quality": "Orange",
        "description": "Activates Aptitudes for Support Fantomons."
      }
    ]
  }
];

export interface StellarisGroup {
  name: string;
  tiers: StellarisTier[];
  pieces: StellarisRewardItem[];
}

export const STELLARIS_GROUPS: StellarisGroup[] = (() => {
  const out: StellarisGroup[] = [];
  let bucket: StellarisTier[] = [];
  const lastTier = STELLARIS_TIERS[STELLARIS_TIERS.length - 1];
  for (const tier of STELLARIS_TIERS) {
    bucket.push(tier);
    const hasWingEnd = [...tier.core, ...tier.extras].some(
      (x) => x.kind === "Appearance" && x.id >= 37400 && x.id < 37500
    );
    if (hasWingEnd || tier === lastTier) {
      const pieceMap = new Map<string, StellarisRewardItem>();
      for (const t of bucket) {
        for (const item of [...t.core, ...t.extras]) {
          if (item.kind === "Appearance" && !pieceMap.has(item.name)) {
            pieceMap.set(item.name, item);
          }
        }
      }
      const pieces = [...pieceMap.values()];
      const mainPiece = pieces.find((p) => p.id >= 36000 && p.id < 36200) ?? pieces[0];
      out.push({
        name: mainPiece?.name ?? `Tier Group ${out.length + 1}`,
        tiers: bucket,
        pieces,
      });
      bucket = [];
    }
  }
  return out;
})();
