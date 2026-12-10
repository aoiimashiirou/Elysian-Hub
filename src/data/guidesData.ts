export interface GuideTopic {
  id: string;
  title: string;
  icon: string;
  points: string[];
  links: string[];
}

export interface GuideGroup {
  id: string;
  icon: string;
  label: string;
  ids: string[];
}

export const GUIDE_GROUPS: GuideGroup[] = [
  {
    "id": "start",
    "icon": "compass",
    "label": "Getting started",
    "ids": [
      "start",
      "map",
      "seasons",
      "seasonprep",
      "classes"
    ]
  },
  {
    "id": "power",
    "icon": "swords",
    "label": "Getting stronger",
    "ids": [
      "stronger",
      "stats",
      "skills",
      "gems",
      "refine",
      "relics",
      "fantomons",
      "companions",
      "food",
      "pvp"
    ]
  },
  {
    "id": "daily",
    "icon": "calendar",
    "label": "Daily play and resources",
    "ids": [
      "daily",
      "dungeons",
      "stamina",
      "resources",
      "cart",
      "treasure",
      "events",
      "modes"
    ]
  },
  {
    "id": "spend",
    "icon": "coins",
    "label": "Spending and trading",
    "ids": [
      "dawnium",
      "buying"
    ]
  }
];

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    "id": "start",
    "title": "Your first weeks",
    "icon": "📖",
    "points": [
      "Follow the **main quests**. They take you to new regions and give the most EXP.",
      "New classes open with your level: **2nd at Lv.44**, **3rd at Lv.82**, **4th at Lv.106**, **5th at Lv.136**, **6th at Lv.172**, **7th at Lv.198** and **8th at Lv.230**.",
      "Pick the class line you want to keep playing. Any class can clear the early regions.",
      "Light every **Goddess Statue** you find. Each one raises your EXP for good.",
      "Don't let **Stamina** sit full, and claim the **cart** often. Both keep filling while you're away.",
      "Tap the small **animals** around your home. They give random rewards and come back later.",
      "Stuck on a fight? Get a bit stronger and check **older areas** for parts you skipped."
    ],
    "links": [
      "/xp-calculator",
      "/class-tier-list",
      "/calendar"
    ]
  },
  {
    "id": "map",
    "title": "Exploring the map",
    "icon": "🗺️",
    "points": [
      "Clear the numbered **stages** to lift the fog and open more of the map.",
      "**Goddess Statues** give lasting bonuses to EXP, idle income and stats. They also raise your Blessing Level, which lets the cart level higher.",
      "**Obstacles** like thorns, rocks and coral block the way. Clear them with items from that region's shop (Withering Potion, Drill, Mine), bought with the resources you pick up there.",
      "Answer the **Stone Tablet Quizzes** you find. A right answer gives free resources.",
      "**Herbs** cost no Stamina. Pick them up and cook them into healing food at home."
    ],
    "links": [
      "/cookbook",
      "/calendar"
    ]
  },
  {
    "id": "seasons",
    "title": "Seasons and regions",
    "icon": "🗓️",
    "points": [
      "A season lasts about **two months** and brings a new region, a new class tier and more.",
      "When a new season starts, anything above the old cap goes back down to it. The level cap is **Lv.100** in Season 1 and goes up **30** each season. Relics are capped at a tenth of that: **+10**, then +13, and so on.",
      "You **keep** everything you collected: relics, Fantomons, skills and their copies. Only the extra levels go away.",
      "Regions open by **server day**: Cinder Ridge day 4, Aqualis day 12, Loong Haven day 47, Aethyris day 114, Harpadia day 215 and Ignis day 316.",
      "Seasons 2 to 6 start on **server day** 47, 114, 215, 316 and 417.",
      "Near the end of a season, don't push things far past the cap. Those levels reset."
    ],
    "links": [
      "/calendar"
    ]
  },
  {
    "id": "seasonprep",
    "title": "Getting ready for a new season",
    "icon": "🚀",
    "points": [
      "Once you reach your goal for the season, **stop spending and start saving**.",
      "Save your **Material Realm** tools, and sell your **shards** before the season ends.",
      "Reach **Champion I** before you spend saved Stamina. A higher rank gives more from Stamina and Material Realms.",
      "**36 hours before**: stop claiming EXP from your **Bed** and turn off Quick Claim. That EXP is worth more once the new statues are lit.",
      "**One day before**: stop running dungeons. With the daily reset you start the new season with **six** runs.",
      "**Launch day**: claim your season rewards, spend all your **Primo Stars** in the Astral Pact and do your relic pulls.",
      "Use **Speed-Ups** and Temporal Crystals only to reach a level that unlocks something, like 4th class at Lv.106 or the Adult Fantomon at Lv.108."
    ],
    "links": [
      "/season-end",
      "/primostar-calculator",
      "/xp-calculator"
    ]
  },
  {
    "id": "classes",
    "title": "The four class lines",
    "icon": "⚔️",
    "points": [
      "Everyone starts as a **Warrior** or a **Mage**. At 2nd class, Warriors become Knights or Duelists, and Mages become Sorcerers or Sages.",
      "**Knight**: the tank. Takes hits and hits back with shields and block. Water or Light.",
      "**Duelist**: close-range damage. Fire or Dark.",
      "**Sorcerer**: area damage from range, great against groups. Light or Fire.",
      "**Sage**: healing, summons and damage over time. Dark.",
      "Each line gets a new name at every tier, but players still call it by its 2nd class name."
    ],
    "links": [
      "/class-tier-list",
      "/skills"
    ]
  },
  {
    "id": "stronger",
    "title": "Getting stronger: where to start",
    "icon": "💪",
    "points": [
      "**Gear** and **relics** give you the most power. Keep both upgraded.",
      "Enhance gear evenly: every piece to +5, then the next +5, in this order: weapon, helmet, armor, boots, off-hand.",
      "Level your **main Fantomon** first, then keep your four deployed Fantomons at the same level.",
      "Check the **tier lists** to see which classes and skills are strong right now."
    ],
    "links": [
      "/relics",
      "/fantomons",
      "/skills"
    ]
  },
  {
    "id": "stats",
    "title": "Stats in short",
    "icon": "📊",
    "points": [
      "**ATK, HP, DEF**: your base numbers, before anything multiplies them.",
      "**SPD**: more SPD means more turns.",
      "**Physical and Elemental Mastery**: multiply your ATK. The higher it gets, the less each point adds.",
      "**Affinity** is Mastery for one element. **Aegis** is RES for one element.",
      "**Accuracy** lowers the enemy's chance to block, and how much they block.",
      "**RES** cuts the damage you take. **Effect RES** lowers the chance of being hit by ailments and debuffs."
    ],
    "links": []
  },
  {
    "id": "skills",
    "title": "Getting skills",
    "icon": "📜",
    "points": [
      "Skills come from the **Goddess Prayer** banners.",
      "**Covenite** pulls only your class, with a guarantee. Use it for your main class. Its banner opens in Cinder Ridge.",
      "**Stellatie** pulls from every class. Don't buy it with Dawnium.",
      "Rates: **1% Legendary, 7% Epic, 22% Rare**. You get a Rare every 10 pulls, an Epic every 30 and a Legendary every 70. At **200 pulls** you pick a Legendary.",
      "Pity counts for your whole account, so switching class doesn't lose it.",
      "You equip **4 Techniques and 4 Charms**. Keep a few loadouts: single-target for the story, area skills for dungeons.",
      "Raising a skill's **quality** (Rare to Epic and up) is worth far more than adding **stars**, which only raise the flat number.",
      "Save **Skill Shard Vouchers** for 3rd class and later. Each new class tier brings new skills."
    ],
    "links": [
      "/skills"
    ]
  },
  {
    "id": "gems",
    "title": "Gems",
    "icon": "💠",
    "points": [
      "Gems drop from **Loong Haven** on. The gem tower opens at Lv.116.",
      "Each slot takes certain gems. **Weapon**: Ruby, Obsidian, Amethyst. **Helmet**: Beryl, Sapphire, Citrine, Amber. **Armor**: Beryl, Sapphire, Moonstone. **Boots**: Ruby, Amethyst, Citrine, Amber. **Off-hand**: any gem.",
      "**Basic gems** give one stat: Ruby ATK, Sapphire DEF, Citrine SPD, Beryl HP.",
      "**Premium gems** give two: Obsidian ATK and damage, Moonstone DEF and damage resistance, Amethyst SPD and crit, Amber HP and healing.",
      "By role: **damage** Obsidian and Amethyst, **tank** Moonstone and Sapphire, **healer** Amber and Beryl.",
      "The gem's **tier** matters most. Each tier is worth about 1.5× the one before.",
      "Combine gems with **Micaela** in Cinder Ridge. If it fails, you only lose the second gem."
    ],
    "links": []
  },
  {
    "id": "refine",
    "title": "Refining and moving gear stats",
    "icon": "🔨",
    "points": [
      "**Refining** rerolls the extra lines on Mythic or better gear. It costs **Divinecraft Stones**, which come from dismantling Mythic gear and shards.",
      "Lock the lines you want to keep. Each locked line makes a reroll cost more: **100** stones with none, then 300, 1,200 and 3,200.",
      "Stop once a piece is good enough. Chasing a perfect roll costs too much.",
      "**Affix transfer** moves the lines to another piece of the same type. The old piece is destroyed.",
      "Transfers are **free** within a season. Keeping lines into the next season costs 300, 1,200, 3,200 or 8,000 stones for 1 to 4 lines.",
      "Only one **Unique** line per piece counts, and the same Unique on two pieces counts once."
    ],
    "links": []
  },
  {
    "id": "relics",
    "title": "Relics and Destiny Fruits",
    "icon": "💎",
    "points": [
      "Relics come from the **relic banners**. Every relic you own adds stats, even when it isn't equipped.",
      "Go for your class element: **Duelist** Fire or Dark, **Knight** Water or Light, **Sorcerer** Light or Fire, **Sage** Dark.",
      "Each element has four **resonance relics**. Level those four together and the rest of that element follows, so finish one element first.",
      "Pull a region's banner until you have about **half** of its relics, then move on.",
      "Use **Destiny Fruits** on the map for random rewards. Tap a Goddess Statue to see which relics drop more in that area.",
      "Missing one relic? Its details show where it drops, so spend your Destiny Fruits there.",
      "Picking a Mythic relic: **Crit Rate** for Duelist, Sorcerer and Sage, **Block Rate** for Knight."
    ],
    "links": [
      "/relics"
    ]
  },
  {
    "id": "fantomons",
    "title": "Fantomons",
    "icon": "🐾",
    "points": [
      "Fantomons open at **Lv.50**, at the big tree in your home.",
      "Rates: **0.8% Legendary, 5% Epic**. Every 10 pulls give at least one **Summon Crystal**.",
      "**60 Summon Crystals** buy a Mythic in the shop: Nyxarchon or Aegiswing. You need **two copies** to evolve it.",
      "Your **main slot** gives 100% of its stats, the other three slots 50%, and every other Fantomon you own 20%. Put your rarest one in the main slot.",
      "The lowest level among your four deployed Fantomons counts for all the others, so keep those four even.",
      "Spend **Aptitude** only on your four deployed Fantomons. You can reset it if you swap them.",
      "At **Lv.108** a Mythic can evolve and fight in its battle form.",
      "Good picks: **Nyxarchon** (cuts enemy DEF), **Armopi** and **Boaro** (shields), **Falko** and **Zeioletus** (groups), **Herbote** and **Mandragora** (healing). **Kels** comes from the Arena shop."
    ],
    "links": [
      "/fantomons"
    ]
  },
  {
    "id": "companions",
    "title": "Companions",
    "icon": "💞",
    "points": [
      "Companions give stats at levels **20, 50, 70 and 100**. Level 70 repeats the level 20 stat, and 100 repeats 50.",
      "Get **everyone to 20** first, then the ones that fit your class to 50, 70 and 100.",
      "For your class: **Knight** Block, then Crit Rate. **Duelist and Sorcerer** Crit Rate, then Accuracy. **Sage** Accuracy, or Healing Boost (level 100) for healers.",
      "Only give gifts a companion **likes** (tap the exclamation mark). Affection is capped at 1,000 a week.",
      "Level 60 unlocks a skin. It gives no stats."
    ],
    "links": [
      "/companions"
    ]
  },
  {
    "id": "food",
    "title": "Food",
    "icon": "🍲",
    "points": [
      "**Healing food** is cheap to make. Eat it instead of walking home after every fight.",
      "**Buff food** lasts a number of battles and never expires.",
      "**Stat food** is permanent, but each dish gives less the more you eat: full value for the first 10, half up to 30, a fifth up to 50, then almost nothing.",
      "Recipes come from the auction house, the Arena shop, the Kingdom Shop, Guild Clash and commissions.",
      "Tap an ingredient on the cooking screen to see where it grows."
    ],
    "links": [
      "/cookbook"
    ]
  },
  {
    "id": "pvp",
    "title": "Arena, Void Rift and Chaos Invasion",
    "icon": "🏟️",
    "points": [
      "**Arena** resets every week. Save your tickets (up to 20) and use them all on the first day.",
      "Extra tickets cost more each time, so buy as few as you can.",
      "**Void Rift** and **Chaos Invasion** take turns on Sundays. Void Rift gives 10 tries within 24 hours, so use them all.",
      "A Void Rift run has up to 5 floors, and each next floor is a gamble. Aim for 3–4.",
      "Go as a group: one healer, one tank and two damage dealers.",
      "The day after Chaos Invasion, a merchant visits your home. Spend Chaos Crystals only on the **Primal Forge**, all the way to Immortal."
    ],
    "links": [
      "/class-tier-list",
      "/calendar"
    ]
  },
  {
    "id": "daily",
    "title": "Daily checklist",
    "icon": "✅",
    "points": [
      "**Daily Dungeon**: your 2 free runs.",
      "**Material Realms**: all your attempts.",
      "**Fantasia Ascent**: climb a little higher. It also gives 20 Stamina.",
      "**Arena** and **Crucible of Hieromon**: your daily attempts.",
      "**Guild**: donate and check the guild shop.",
      "Claim the **cart**, spend your **Stamina** and press Auto-select on **gifts**.",
      "**Daily shop** at home: before Aqualis, refresh it once and buy everything. In Loong Haven, refresh twice. After that, only buy items that are 80% off, with up to three refreshes.",
      "**Vendor Booth**: Wood, Stone and Quest Scrolls first. Its Vault has cheap Stellatie and tools."
    ],
    "links": []
  },
  {
    "id": "dungeons",
    "title": "Daily Dungeons and gear",
    "icon": "🏰",
    "points": [
      "Daily Dungeons give your **gear and gear shards**. You get 2 free runs a day, plus 2 more for 100 and 150 Dawnium.",
      "Unused runs **save up to 6**. Keep six for when a new dungeon opens.",
      "Your rank depends only on **how far you get**, and reaching the boss is S rank. A better rank gives a better end chest.",
      "**100 shards** make a gear piece of your choice. You can also sell shards in the auction house.",
      "Sell old shards **before** a new dungeon opens. After that they can only be dismantled.",
      "Mythic gear drops after **Mecha Summit**, and Divine after **Aquorigin Shrine Hard**.",
      "Equip the **Lucky Statue** relic before your runs for bigger chest rewards.",
      "**Gear resonance**: every 5 levels that all your gear reaches gives +2% to HP, ATK, DEF or SPD in turn."
    ],
    "links": []
  },
  {
    "id": "stamina",
    "title": "Stamina",
    "icon": "⚡",
    "points": [
      "Stamina is for **gathering** and **fighting monsters** on the map.",
      "It refills **5 an hour** up to **300**, so a full bar takes about two and a half days. Other sources can take you up to 1,200.",
      "Early on, spend it on **Rolla**. Rolla buys from the daily shop and pays for its refreshes.",
      "After that: **Ore** and **Chrono Sand**, then **Battle Essence**.",
      "**Big nodes** give more, and you can share them in chat for your guild. **Special nodes** give gems and cooking ingredients you can sell.",
      "Gather a node once by hand, then press **Auto** above the chat to keep gathering it.",
      "Fantasia Ascent and the Lucky Wheel give extra Stamina."
    ],
    "links": []
  },
  {
    "id": "resources",
    "title": "What to spend each resource on",
    "icon": "🎒",
    "points": [
      "**Ore**: gear, +5 at a time on every piece.",
      "**Chrono Sand**: relics, one element at a time.",
      "**Battle Essence**: skills. Auto-upgrade is fine.",
      "**Treats**: your main Fantomon to max, then the others +5 at a time.",
      "**Gifts**: press Auto-select once. It shares them between companions with the same taste.",
      "**Rolla**: rank advancement, then recipes and resources at the Vendor Booth.",
      "**Map resources**: the items in that region's shop that open up the map, like Withering Potion, Drill and Mine."
    ],
    "links": [
      "/companions"
    ]
  },
  {
    "id": "cart",
    "title": "Upgrading the cart",
    "icon": "🛒",
    "points": [
      "The cart makes resources every hour, even while you're offline.",
      "Upgrade **Wood** and **Stone** first, because every cart upgrade needs them.",
      "Then **Chrono Sand** and **Ore**. Raise **Rolla** only if you refresh the shop three or more times a day.",
      "**Battle Essence** and **Pet Feed** come last.",
      "Pick a focus and keep those resources **20–30% higher** than the rest. Levelling everything evenly spreads it too thin.",
      "The cart's max level rises with your Blessing Level, which comes from Goddess Statues."
    ],
    "links": []
  },
  {
    "id": "treasure",
    "title": "Grand Treasure Hunt",
    "icon": "🗝️",
    "points": [
      "A **weekly** event: spend Auroradrasil Energy to open reward tiers. You earn about **2,250** a week.",
      "The last tier costs **2,040**. Level 5 has extra items for up to 1,200 more, and one of them changes every week.",
      "Energy **carries over**. Save for 2 weeks to get two Level 5 items, or 3 weeks to get all of them.",
      "Good picks: **Basic Treats**, companion **gifts**, **Destiny Fruits** and the paid-only **Legendary Auroral Badges**. Skip Stellatie and Bond Trinkets.",
      "Get the **Lucky Statue** when it shows up. It makes daily dungeons pay more."
    ],
    "links": [
      "/calendar"
    ]
  },
  {
    "id": "events",
    "title": "Weekly events",
    "icon": "🎉",
    "points": [
      "**Guild Wars**: Monday, Wednesday and Friday.",
      "**4v4 Tournament**: Saturday.",
      "**Void Rift** or **Chaos Invasion**: Sunday.",
      "**Grand Treasure Hunt**: all week.",
      "**Bingo**, **Lucky Scratch** and **Fonik's Puzzle** take turns, in that order."
    ],
    "links": [
      "/calendar"
    ]
  },
  {
    "id": "modes",
    "title": "Split Mirage",
    "icon": "🪞",
    "points": [
      "Opens at the **Mirage Cauldron** in Loong Haven. You team up with a player from a **different class line**.",
      "Clear as many **waves** as you can. You keep the rewards for the waves you cleared, even if you leave early.",
      "**Endless Mode** keeps going for the team rankings, with a theme that changes over time."
    ],
    "links": [
      "/calendar"
    ]
  },
  {
    "id": "dawnium",
    "title": "Spending Dawnium every day",
    "icon": "✨",
    "points": [
      "**Dawnium** is your most important currency. Keep some for limited bonuses and for merchants that show up on the map.",
      "A good daily spend is about **1,500**:",
      "**Daily Dungeon**: both paid runs (250).",
      "**Material Realms**: extra attempts (about 680). Free players 2 on each, spenders 4 on Ore and Chrono Sand.",
      "**Guild**: donations plus the Gold Tool (about 270).",
      "**Vault**: limited items (about 300).",
      "Don't spend Dawnium on **Stellatie**."
    ],
    "links": []
  },
  {
    "id": "buying",
    "title": "What is worth buying",
    "icon": "🛍️",
    "points": [
      "Set a **spending limit** and stick to it. Free players do fine too.",
      "Best first buys: the **$1 Starter Pack**, the **$1 Welcome Gift**, the **Pilgrimage Pass**, the **Monthly Pass** (+5% EXP and cart) and the **7-Day Prayer** (10 extra skill pulls a day).",
      "Beginner packs can only be bought once, so decide early.",
      "Best value first: **passes**, then the **Pacts** (Relic Pact first), then packs for things you keep (relics, Fantomons, skills), then companion and resource packs. Plain **top-ups** are the worst value.",
      "A little every month beats one big burst. The best packs come back.",
      "**Pop-up packs** appear at most every 4 days, and only on days you pull or upgrade.",
      "Save **Luminium** for auction house deals, like recipes.",
      "**Vouchers** count toward Top-up Rewards only when you spend them.",
      "**Gear** comes from Daily Dungeons. The one paid exception is the **Pre-Purchase** pack before each season: it gives one random piece of gear from the new season. Otherwise money mostly buys **skills, relics and Fantomons**, plus Ore to upgrade gear."
    ],
    "links": [
      "/guides"
    ]
  }
];
