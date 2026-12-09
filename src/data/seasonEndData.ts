export type PlayTierId = 'f2p' | 'light' | 'mid' | 'whale';

export interface PlayTier {
  id: PlayTierId;
  name: string;
  tag: string;
  description: string;
}

export interface SeasonEndStep {
  id: string;
  impact: 1 | 2 | 3;
  who?: PlayTierId[];
  text: string;
  to?: string[];
}

export interface SeasonEndPhase {
  id: string;
  title: string;
  when: string;
  from: number;
  steps: SeasonEndStep[];
}

export interface PrimostarGoalSeason {
  season: number;
  name: string;
  goals: [number, string, PlayTierId[]][];
}

export const PLAY_TIERS: PlayTier[] = [
  {
    "id": "f2p",
    "name": "Free to play",
    "tag": "",
    "description": ""
  },
  {
    "id": "light",
    "name": "Light spender",
    "tag": "",
    "description": ""
  },
  {
    "id": "mid",
    "name": "Mid spender",
    "tag": "",
    "description": ""
  },
  {
    "id": "whale",
    "name": "Whale",
    "tag": "",
    "description": ""
  }
];

export const SEASON_END_PHASES: SeasonEndPhase[] = [
  {
    "id": "weeks",
    "title": "The last two weeks",
    "when": "Once you have reached your goal for the season",
    "from": 14,
    "steps": [
      {
        "id": "goal",
        "impact": 3,
        "text": "Pick your **Primostar goal** for this season from the table below and plan to reach it. Astral Pact bonuses are permanent, so this is the one thing from the season you keep forever.",
        "to": [
          "/primostar-calculator"
        ]
      },
      {
        "id": "save",
        "impact": 3,
        "text": "**Stop spending and start saving** Material Realm tools, Speed-Ups and Temporal Crystals. They are worth more next season, with new Goddess Statues and a higher rank. Stamina only refills by itself up to **300** (you can hold up to 1,200 from rewards), so let it reach 300 before the season ends, but keep using anything that would go over.",
        "to": [
          "/xp-calculator"
        ]
      },
      {
        "id": "gameplay",
        "impact": 3,
        "text": "Push your **Gameplay Rating** (see below): your best daily dungeon rating, Fantasia Ascent floor, Arena rank, Nexus ranking and map exploration all count. SSS needs **27,200** points and pays **80 Stellatie, 800 Rare Auroral Badges, 80 Bond Trinkets and 1,200 Fatum Sigils**.",
        "to": [
          "/guides",
          "/world-map"
        ]
      },
      {
        "id": "f2pspend",
        "impact": 3,
        "who": [
          "f2p"
        ],
        "text": "Spend Dawnium only on what gives the most: **dungeon refreshes first, then the Guild donations**. Keep the rest for the new season, where it buys more.",
        "to": [
          "/guides",
          "/calendar"
        ]
      },
      {
        "id": "arena",
        "impact": 3,
        "who": [
          "whale"
        ],
        "text": "Aim for the top of **Arena** and **Nexus** rankings. Each is worth up to **5,000** Gameplay Rating points, which carries you most of the way to SSS.",
        "to": [
          "/guides"
        ]
      },
      {
        "id": "keep",
        "impact": 3,
        "who": [
          "mid",
          "whale"
        ],
        "text": "Spend on things you **keep across seasons**: relics first, then Fantomons, then skills. Season Levels reset, so level packs late in the season give the least.",
        "to": [
          "/relics",
          "/fantomons",
          "/skills"
        ]
      },
      {
        "id": "pass",
        "impact": 2,
        "who": [
          "light",
          "mid",
          "whale"
        ],
        "text": "Do not buy a new **Battle Pass** or Monthly Pass in the last days. They give their full value only when bought at the start of a season.",
        "to": []
      },
      {
        "id": "stop",
        "impact": 2,
        "who": [
          "light",
          "mid"
        ],
        "text": "Stop at your **stop point** in the Primostar table. Past it, every extra Primostar costs a lot more for a 1% bonus.",
        "to": [
          "/primostar-calculator"
        ]
      },
      {
        "id": "trial",
        "impact": 2,
        "text": "Finish your **Season Trial** quests and **season badges**. Anything not done when the season ends is gone for good."
      },
      {
        "id": "explore",
        "impact": 2,
        "text": "Reach **100% exploration** of the seasonal map. It is worth up to **3,000** Gameplay points, plus a bonus that gets smaller every day after the target day.",
        "to": [
          "/world-map"
        ]
      },
      {
        "id": "stones",
        "impact": 2,
        "text": "Pick the Mythic or better gear whose affixes you want to keep, and save **Divinecraft Stones**. Carrying lines into the next season costs **300** for one line, **1,200** for two, **3,200** for three and **8,000** for four.",
        "to": [
          "/gear"
        ]
      },
      {
        "id": "levels",
        "impact": 2,
        "who": [
          "f2p",
          "light"
        ],
        "text": "Do not burn resources on Season Levels in the last days just for points. They reset and only add a little to your Primostars.",
        "to": [
          "/xp-calculator"
        ]
      },
      {
        "id": "top",
        "impact": 1,
        "who": [
          "whale"
        ],
        "text": "The **top 10** of the season ranking get extra end-of-season rewards, so check how close you are.",
        "to": [
          "/guides"
        ]
      }
    ]
  },
  {
    "id": "days",
    "title": "The last three days",
    "when": "The game shows the countdown from 7 days before the end",
    "from": 3,
    "steps": [
      {
        "id": "gear",
        "impact": 3,
        "text": "**Wear your best season gear** and keep it on. Your Gear Rating (D to SSS) is taken from the gear you wear when the season ends and gives up to **+5% HP, ATK, DEF and SPD** and **+2% DMG RES and DMG Boost**. Changes after that do not count.",
        "to": [
          "/gear"
        ]
      },
      {
        "id": "shards",
        "impact": 3,
        "text": "**Sell your gear shards** in the Trading House. Season gear shards are taken off the trade list when the season ends and can no longer be listed.",
        "to": [
          "/guides"
        ]
      },
      {
        "id": "retrieve",
        "impact": 2,
        "text": "Claim **Reward Retrieval** (Akane). EXP and Stamina waiting there are wiped when the season ends.",
        "to": [
          "/xp-calculator"
        ]
      },
      {
        "id": "bp",
        "impact": 2,
        "text": "Claim every **Battle Pass** level you have reached. The pass ends with the season.",
        "to": []
      },
      {
        "id": "finish",
        "impact": 2,
        "who": [
          "mid",
          "whale"
        ],
        "text": "If a relic or Fantomon is close to its next star, finish it now. Stars and relics stay; only the extra levels reset.",
        "to": [
          "/relics",
          "/fantomons"
        ]
      },
      {
        "id": "lines",
        "impact": 2,
        "who": [
          "whale"
        ],
        "text": "Choose the pieces worth carrying **all four affix lines** (8,000 Divinecraft Stones each) and have the stones ready.",
        "to": [
          "/gear"
        ]
      },
      {
        "id": "events",
        "impact": 1,
        "text": "Use up event currencies from events that end with the season. Leftovers are turned into other items, usually worth less.",
        "to": [
          "/calendar"
        ]
      }
    ]
  },
  {
    "id": "hours",
    "title": "The last 36 hours",
    "when": "Set your server’s start date on the Calendar to see the exact day",
    "from": 1.5,
    "steps": [
      {
        "id": "bed",
        "impact": 3,
        "text": "**Stop claiming EXP from your Bed** and turn off Quick Claim. It is worth more after the new statues are lit. The free daily 2-hour speed-up lands in the Bed too, so it is saved with the rest. Bed EXP over the storage limit is not lost: the game turns it into Primostars when the season ends.",
        "to": [
          "/xp-calculator"
        ]
      },
      {
        "id": "dungeon",
        "impact": 2,
        "text": "**One day before**, stop claiming dungeon rewards and save **4** reward attempts (the most you can hold). The daily reset adds 2, so you start the new season with **6**.",
        "to": [
          "/boss-simulator"
        ]
      },
      {
        "id": "hold",
        "impact": 2,
        "who": [
          "f2p",
          "light"
        ],
        "text": "Keep every **Speed-Up and Temporal Crystal** for the new season.",
        "to": [
          "/xp-calculator"
        ]
      },
      {
        "id": "hunt",
        "impact": 1,
        "text": "**Grand Treasure Hunt** energy carries over to the next season, so you do not need to burn it now."
      }
    ]
  },
  {
    "id": "launch",
    "title": "Launch day of the new season",
    "when": "In this order",
    "from": 0,
    "steps": [
      {
        "id": "claim",
        "impact": 3,
        "text": "Claim your **season rewards**: Primostars, rating rewards, Arena and Guild Clash.",
        "to": [
          "/primostar-calculator"
        ]
      },
      {
        "id": "pact",
        "impact": 3,
        "text": "Spend **all your Primostars** in the Astral Pact. Those bonuses are permanent.",
        "to": [
          "/primostar-calculator"
        ]
      },
      {
        "id": "push",
        "impact": 3,
        "text": "Light the new statues, claim your Bed EXP, and push as far as you can **before** using Speed-Ups.",
        "to": [
          "/xp-calculator"
        ]
      },
      {
        "id": "buy",
        "impact": 3,
        "who": [
          "light"
        ],
        "text": "Now buy the **Monthly Pass** and the new **Battle Pass**. Bought on day one they give their full value.",
        "to": []
      },
      {
        "id": "buymore",
        "impact": 3,
        "who": [
          "mid",
          "whale"
        ],
        "text": "Now buy the new **Battle Pass** and passes, then packs in this order: passes, relics, Fantomons, skills, companions, resources.",
        "to": [
          "/relics",
          "/fantomons"
        ]
      },
      {
        "id": "relic",
        "impact": 2,
        "text": "Do your **relic pulls** before the day ends.",
        "to": [
          "/item-values"
        ]
      },
      {
        "id": "speed",
        "impact": 2,
        "text": "Use Speed-Ups only to reach a level that unlocks something, like a new class tier or the Adult Fantomon.",
        "to": [
          "/xp-calculator",
          "/skills"
        ]
      },
      {
        "id": "gems",
        "impact": 2,
        "text": "**Recycle** your gems from the old season (they turn into Rolla) and move the affixes you kept onto your new gear.",
        "to": [
          "/gear"
        ]
      },
      {
        "id": "runs",
        "impact": 2,
        "who": [
          "f2p",
          "light"
        ],
        "text": "Use your six banked **dungeon reward attempts**.",
        "to": [
          "/boss-simulator"
        ]
      },
      {
        "id": "badges",
        "impact": 1,
        "text": "Keep some Auroral Badges: the kingdom’s **second relic gacha** opens around season day 31 and the **third** around day 61.",
        "to": [
          "/item-values",
          "/relics"
        ]
      },
      {
        "id": "refresh",
        "impact": 1,
        "who": [
          "mid",
          "whale"
        ],
        "text": "Refresh **Arena** fights a lot for the first two days, while everyone is close in power.",
        "to": [
          "/guides"
        ]
      }
    ]
  }
];

export const PRIMOSTAR_GOALS: PrimostarGoalSeason[] = [
  {
    "season": 1,
    "name": "Witching Hours",
    "goals": [
      [
        128,
        "Free and light",
        [
          "f2p",
          "light"
        ]
      ],
      [
        152,
        "Light and mid",
        [
          "light",
          "mid"
        ]
      ],
      [
        176,
        "Mid",
        [
          "mid"
        ]
      ],
      [
        200,
        "Mid and whale",
        [
          "mid",
          "whale"
        ]
      ],
      [
        230,
        "Whale",
        [
          "whale"
        ]
      ]
    ]
  },
  {
    "season": 2,
    "name": "Crossed Paths",
    "goals": [
      [
        800,
        "Free and light",
        [
          "f2p",
          "light"
        ]
      ],
      [
        920,
        "Light and mid",
        [
          "light",
          "mid"
        ]
      ],
      [
        1060,
        "Light and mid: stop here",
        [
          "light",
          "mid"
        ]
      ],
      [
        1200,
        "Whale",
        [
          "whale"
        ]
      ],
      [
        1280,
        "Whale: stop here",
        [
          "whale"
        ]
      ]
    ]
  },
  {
    "season": 3,
    "name": "Finale of Chaos",
    "goals": [
      [
        2880,
        "Free and light",
        [
          "f2p",
          "light"
        ]
      ],
      [
        3160,
        "Free: stop here",
        [
          "f2p"
        ]
      ],
      [
        3300,
        "Light and mid",
        [
          "light",
          "mid"
        ]
      ],
      [
        3590,
        "Light: stop here",
        [
          "light"
        ]
      ],
      [
        3740,
        "Mid and whale",
        [
          "mid",
          "whale"
        ]
      ],
      [
        3890,
        "Mid: stop here",
        [
          "mid"
        ]
      ],
      [
        4040,
        "Biggest spenders",
        [
          "whale"
        ]
      ]
    ]
  },
  {
    "season": 4,
    "name": "Bizarre Spectacle",
    "goals": [
      [
        7080,
        "Free",
        [
          "f2p"
        ]
      ],
      [
        7560,
        "Light",
        [
          "light"
        ]
      ],
      [
        8040,
        "Mid",
        [
          "mid"
        ]
      ],
      [
        9080,
        "Mid to big",
        [
          "mid",
          "whale"
        ]
      ],
      [
        10200,
        "Big spenders",
        [
          "whale"
        ]
      ]
    ]
  },
  {
    "season": 5,
    "name": "Frostfire Anthem",
    "goals": [
      [
        15480,
        "Free and light",
        [
          "f2p",
          "light"
        ]
      ],
      [
        16280,
        "Mid starts here",
        [
          "mid"
        ]
      ],
      [
        17080,
        "Mid",
        [
          "mid"
        ]
      ],
      [
        17960,
        "Mid, weaker class",
        [
          "mid"
        ]
      ],
      [
        18840,
        "Mid to big",
        [
          "mid",
          "whale"
        ]
      ],
      [
        19800,
        "Big spenders start here",
        [
          "whale"
        ]
      ],
      [
        20760,
        "Big spenders",
        [
          "whale"
        ]
      ],
      [
        22840,
        "Top spenders",
        [
          "whale"
        ]
      ]
    ]
  }
];
export const GEAR_RATING_GRADES: [string, number, string][] = [["C",5600,"+5% HP"],["B",7200,"+5% ATK"],["A",10200,"+5% DEF"],["S",12000,"+5% SPD"],["SS",16800,"+2% DMG RES"],["SSS",21200,"+2% DMG Boost"]];
export const GAMEPLAY_RATING_ROWS: (string | number)[][] = [["D",0,20,200,20,300],["C",8200,30,300,30,450],["B",13000,40,400,40,600],["A",17700,50,500,50,750],["S",22500,60,600,60,900],["SS",24800,70,700,70,1050],["SSS",27200,80,800,80,1200]];
export const GAMEPLAY_REWARD_LABELS: string[] = ["Stellatie","Rare Auroral Badge","Bond Trinket","Fatum Sigil"];
export const GAMEPLAY_POINT_SOURCES: [string, number][] = [["Arena rank (1,500 even far down)",5000],["Nexus ranking",5000],["Seasonal map exploration (plus an early bonus)",3000],["Fantasia Ascent floor",3000],["Best daily dungeon rating",1650]];
export const SEASON_POINT_SOURCES: [string, number][] = [["Character level",100],["Relic level",35],["Gear enhancement level",20],["Fantomon level",12],["Skill level",6]];
export const SEASON_CAP_LEVELS: number[] = [100,130,160,190,220,250,280];
export const SEASON_CAP_RELICS: number[] = [10,13,16,19,22,25];
export const PTS_PER_PRIMOSTAR: number = 2.6;
export const NEXT_SEASON_TIMELINE: [number, string][] = [[1,"New kingdom and its first raid open. Higher level cap and a new class tier."],[14,"Second raid. Season Levels start counting."],[15,"The new season map opens."],[28,"Third raid."],[31,"Second relic gacha."],[42,"Fourth raid."],[56,"Fifth raid."],[61,"Third relic gacha."],[70,"Sixth raid."],[84,"The season’s final raid, with Abyss difficulty."]];
export const SEASON_RESETS: string[] = ["Season Levels: levels go back to the season’s cap and relics to its relic floor (+22 in Season 5, +25 in Season 6). They turn into Primostars.","Season Trial quests and season badges you have not finished","Clear records for dungeons and Fantasia Ascent","EXP and Stamina waiting in Reward Retrieval","Trading of the old season’s gear shards","Guild Clash points (your guild moves to a new League)","Old-season gems (recycle them for Rolla)"];
export const SEASON_KEEPS: string[] = ["Relics, Fantomons, skills and companions, with their stars","Primostars and your Astral Pact bonuses","Your Gear Rating bonus, taken from the gear you wear at the end","Gear affixes you pay Divinecraft Stones to carry over","Grand Treasure Hunt energy","Bed EXP up to the storage limit (anything over it becomes Primostars)"];
