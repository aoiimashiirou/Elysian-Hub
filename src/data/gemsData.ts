export interface GemFamily {
  name: string;
  effect: string;
  about: string;
  slots: string[];
  tiers: [number, number][];
  stats: [string, number][][];
}

export type GemMergeRule = [number, number, number, number, number];

export const GEM_FAMILIES: GemFamily[] = [
  {
    "name": "Ruby",
    "effect": "Inlay gear with it to amplify your ATK.",
    "about": "A bright red gem of energy, passion, and love.",
    "slots": [
      "Main",
      "Boots",
      "Off-Hand"
    ],
    "tiers": [
      [
        1,
        5001
      ],
      [
        2,
        5002
      ],
      [
        3,
        5003
      ],
      [
        4,
        5004
      ],
      [
        5,
        5005
      ],
      [
        6,
        5006
      ],
      [
        7,
        5007
      ],
      [
        8,
        5008
      ],
      [
        9,
        5009
      ],
      [
        10,
        5010
      ],
      [
        11,
        5011
      ],
      [
        12,
        5012
      ],
      [
        13,
        5013
      ],
      [
        14,
        5014
      ],
      [
        15,
        5015
      ]
    ],
    "stats": [
      [
        [
          "Base ATK",
          1.5
        ]
      ],
      [
        [
          "Base ATK",
          3
        ]
      ],
      [
        [
          "Base ATK",
          6
        ]
      ],
      [
        [
          "Base ATK",
          12
        ]
      ],
      [
        [
          "Base ATK",
          18
        ]
      ],
      [
        [
          "Base ATK",
          27
        ]
      ],
      [
        [
          "Base ATK",
          40.5
        ]
      ],
      [
        [
          "Base ATK",
          60.75
        ]
      ],
      [
        [
          "Base ATK",
          91.12
        ]
      ],
      [
        [
          "Base ATK",
          136.68
        ]
      ],
      [
        [
          "Base ATK",
          205.03
        ]
      ],
      [
        [
          "Base ATK",
          307.54
        ]
      ],
      [
        [
          "Base ATK",
          461.32
        ]
      ],
      [
        [
          "Base ATK",
          691.98
        ]
      ],
      [
        [
          "Base ATK",
          1037.97
        ]
      ]
    ]
  },
  {
    "name": "Obsidian",
    "effect": "Inlay gear with it to amplify your ATK and DMG Boost.",
    "about": "Obsidian represents mystery, power, and infinite potential.",
    "slots": [
      "Main",
      "Off-Hand"
    ],
    "tiers": [
      [
        1,
        5101
      ],
      [
        2,
        5102
      ],
      [
        3,
        5103
      ],
      [
        4,
        5104
      ],
      [
        5,
        5105
      ],
      [
        6,
        5106
      ],
      [
        7,
        5107
      ],
      [
        8,
        5108
      ],
      [
        9,
        5109
      ],
      [
        10,
        5110
      ],
      [
        11,
        5111
      ],
      [
        12,
        5112
      ],
      [
        13,
        5113
      ],
      [
        14,
        5114
      ],
      [
        15,
        5115
      ]
    ],
    "stats": [
      [
        [
          "Base ATK",
          1
        ],
        [
          "DMG Boost",
          0.1
        ]
      ],
      [
        [
          "Base ATK",
          2
        ],
        [
          "DMG Boost",
          0.2
        ]
      ],
      [
        [
          "Base ATK",
          4.5
        ],
        [
          "DMG Boost",
          0.3
        ]
      ],
      [
        [
          "Base ATK",
          10
        ],
        [
          "DMG Boost",
          0.4
        ]
      ],
      [
        [
          "Base ATK",
          15.5
        ],
        [
          "DMG Boost",
          0.5
        ]
      ],
      [
        [
          "Base ATK",
          24
        ],
        [
          "DMG Boost",
          0.6
        ]
      ],
      [
        [
          "Base ATK",
          37
        ],
        [
          "DMG Boost",
          0.7
        ]
      ],
      [
        [
          "Base ATK",
          56.75
        ],
        [
          "DMG Boost",
          0.8
        ]
      ],
      [
        [
          "Base ATK",
          86.62
        ],
        [
          "DMG Boost",
          0.9
        ]
      ],
      [
        [
          "Base ATK",
          131.68
        ],
        [
          "DMG Boost",
          1
        ]
      ],
      [
        [
          "Base ATK",
          199.53
        ],
        [
          "DMG Boost",
          1.1
        ]
      ],
      [
        [
          "Base ATK",
          301.54
        ],
        [
          "DMG Boost",
          1.2
        ]
      ],
      [
        [
          "Base ATK",
          454.82
        ],
        [
          "DMG Boost",
          1.3
        ]
      ],
      [
        [
          "Base ATK",
          684.98
        ],
        [
          "DMG Boost",
          1.4
        ]
      ],
      [
        [
          "Base ATK",
          1030.47
        ],
        [
          "DMG Boost",
          1.5
        ]
      ]
    ]
  },
  {
    "name": "Amethyst",
    "effect": "Inlay gear with it to amplify your SPD and Crit Rate.",
    "about": "A royal purple gem of love, loyalty, and wisdom.",
    "slots": [
      "Main",
      "Boots",
      "Off-Hand"
    ],
    "tiers": [
      [
        1,
        5201
      ],
      [
        2,
        5202
      ],
      [
        3,
        5203
      ],
      [
        4,
        5204
      ],
      [
        5,
        5205
      ],
      [
        6,
        5206
      ],
      [
        7,
        5207
      ],
      [
        8,
        5208
      ],
      [
        9,
        5209
      ],
      [
        10,
        5210
      ],
      [
        11,
        5211
      ],
      [
        12,
        5212
      ],
      [
        13,
        5213
      ],
      [
        14,
        5214
      ],
      [
        15,
        5215
      ]
    ],
    "stats": [
      [
        [
          "Base SPD",
          1
        ],
        [
          "Crit Rate",
          0.2
        ]
      ],
      [
        [
          "Base SPD",
          2
        ],
        [
          "Crit Rate",
          0.4
        ]
      ],
      [
        [
          "Base SPD",
          4.5
        ],
        [
          "Crit Rate",
          0.6
        ]
      ],
      [
        [
          "Base SPD",
          10
        ],
        [
          "Crit Rate",
          0.8
        ]
      ],
      [
        [
          "Base SPD",
          15.5
        ],
        [
          "Crit Rate",
          1
        ]
      ],
      [
        [
          "Base SPD",
          24
        ],
        [
          "Crit Rate",
          1.2
        ]
      ],
      [
        [
          "Base SPD",
          37
        ],
        [
          "Crit Rate",
          1.4
        ]
      ],
      [
        [
          "Base SPD",
          56.75
        ],
        [
          "Crit Rate",
          1.6
        ]
      ],
      [
        [
          "Base SPD",
          86.62
        ],
        [
          "Crit Rate",
          1.8
        ]
      ],
      [
        [
          "Base SPD",
          131.68
        ],
        [
          "Crit Rate",
          2
        ]
      ],
      [
        [
          "Base SPD",
          199.53
        ],
        [
          "Crit Rate",
          2.2
        ]
      ],
      [
        [
          "Base SPD",
          301.54
        ],
        [
          "Crit Rate",
          2.4
        ]
      ],
      [
        [
          "Base SPD",
          454.82
        ],
        [
          "Crit Rate",
          2.6
        ]
      ],
      [
        [
          "Base SPD",
          684.98
        ],
        [
          "Crit Rate",
          2.8
        ]
      ],
      [
        [
          "Base SPD",
          1030.47
        ],
        [
          "Crit Rate",
          3
        ]
      ]
    ]
  },
  {
    "name": "Beryl",
    "effect": "Inlay gear with it to amplify your HP.",
    "about": "Beryl represents insight, kindness, and hope.",
    "slots": [
      "Armor",
      "Helmet",
      "Off-Hand"
    ],
    "tiers": [
      [
        1,
        5301
      ],
      [
        2,
        5302
      ],
      [
        3,
        5303
      ],
      [
        4,
        5304
      ],
      [
        5,
        5305
      ],
      [
        6,
        5306
      ],
      [
        7,
        5307
      ],
      [
        8,
        5308
      ],
      [
        9,
        5309
      ],
      [
        10,
        5310
      ],
      [
        11,
        5311
      ],
      [
        12,
        5312
      ],
      [
        13,
        5313
      ],
      [
        14,
        5314
      ],
      [
        15,
        5315
      ]
    ],
    "stats": [
      [
        [
          "Base HP",
          1.5
        ]
      ],
      [
        [
          "Base HP",
          3
        ]
      ],
      [
        [
          "Base HP",
          6
        ]
      ],
      [
        [
          "Base HP",
          12
        ]
      ],
      [
        [
          "Base HP",
          18
        ]
      ],
      [
        [
          "Base HP",
          27
        ]
      ],
      [
        [
          "Base HP",
          40.5
        ]
      ],
      [
        [
          "Base HP",
          60.75
        ]
      ],
      [
        [
          "Base HP",
          91.12
        ]
      ],
      [
        [
          "Base HP",
          136.68
        ]
      ],
      [
        [
          "Base HP",
          205.03
        ]
      ],
      [
        [
          "Base HP",
          307.54
        ]
      ],
      [
        [
          "Base HP",
          461.32
        ]
      ],
      [
        [
          "Base HP",
          691.98
        ]
      ],
      [
        [
          "Base HP",
          1037.97
        ]
      ]
    ]
  },
  {
    "name": "Sapphire",
    "effect": "Inlay gear with it to amplify your DEF.",
    "about": "A bright blue gem of faith, strength, and truth.",
    "slots": [
      "Armor",
      "Helmet",
      "Off-Hand"
    ],
    "tiers": [
      [
        1,
        5401
      ],
      [
        2,
        5402
      ],
      [
        3,
        5403
      ],
      [
        4,
        5404
      ],
      [
        5,
        5405
      ],
      [
        6,
        5406
      ],
      [
        7,
        5407
      ],
      [
        8,
        5408
      ],
      [
        9,
        5409
      ],
      [
        10,
        5410
      ],
      [
        11,
        5411
      ],
      [
        12,
        5412
      ],
      [
        13,
        5413
      ],
      [
        14,
        5414
      ],
      [
        15,
        5415
      ]
    ],
    "stats": [
      [
        [
          "Base DEF",
          1.5
        ]
      ],
      [
        [
          "Base DEF",
          3
        ]
      ],
      [
        [
          "Base DEF",
          6
        ]
      ],
      [
        [
          "Base DEF",
          12
        ]
      ],
      [
        [
          "Base DEF",
          18
        ]
      ],
      [
        [
          "Base DEF",
          27
        ]
      ],
      [
        [
          "Base DEF",
          40.5
        ]
      ],
      [
        [
          "Base DEF",
          60.75
        ]
      ],
      [
        [
          "Base DEF",
          91.12
        ]
      ],
      [
        [
          "Base DEF",
          136.68
        ]
      ],
      [
        [
          "Base DEF",
          205.03
        ]
      ],
      [
        [
          "Base DEF",
          307.54
        ]
      ],
      [
        [
          "Base DEF",
          461.32
        ]
      ],
      [
        [
          "Base DEF",
          691.98
        ]
      ],
      [
        [
          "Base DEF",
          1037.97
        ]
      ]
    ]
  },
  {
    "name": "Moonstone",
    "effect": "Inlay gear with it to amplify your DEF and DMG RES.",
    "about": "A soft white gem of health, peace, and long life.",
    "slots": [
      "Helmet",
      "Off-Hand"
    ],
    "tiers": [
      [
        1,
        5501
      ],
      [
        2,
        5502
      ],
      [
        3,
        5503
      ],
      [
        4,
        5504
      ],
      [
        5,
        5505
      ],
      [
        6,
        5506
      ],
      [
        7,
        5507
      ],
      [
        8,
        5508
      ],
      [
        9,
        5509
      ],
      [
        10,
        5510
      ],
      [
        11,
        5511
      ],
      [
        12,
        5512
      ],
      [
        13,
        5513
      ],
      [
        14,
        5514
      ],
      [
        15,
        5515
      ]
    ],
    "stats": [
      [
        [
          "Base DEF",
          1
        ],
        [
          "DMG RES",
          0.1
        ]
      ],
      [
        [
          "Base DEF",
          2
        ],
        [
          "DMG RES",
          0.2
        ]
      ],
      [
        [
          "Base DEF",
          4.5
        ],
        [
          "DMG RES",
          0.3
        ]
      ],
      [
        [
          "Base DEF",
          10
        ],
        [
          "DMG RES",
          0.4
        ]
      ],
      [
        [
          "Base DEF",
          15.5
        ],
        [
          "DMG RES",
          0.5
        ]
      ],
      [
        [
          "Base DEF",
          24
        ],
        [
          "DMG RES",
          0.6
        ]
      ],
      [
        [
          "Base DEF",
          37
        ],
        [
          "DMG RES",
          0.7
        ]
      ],
      [
        [
          "Base DEF",
          56.75
        ],
        [
          "DMG RES",
          0.8
        ]
      ],
      [
        [
          "Base DEF",
          86.62
        ],
        [
          "DMG RES",
          0.9
        ]
      ],
      [
        [
          "Base DEF",
          131.68
        ],
        [
          "DMG RES",
          1
        ]
      ],
      [
        [
          "Base DEF",
          199.53
        ],
        [
          "DMG RES",
          1.1
        ]
      ],
      [
        [
          "Base DEF",
          301.54
        ],
        [
          "DMG RES",
          1.2
        ]
      ],
      [
        [
          "Base DEF",
          454.82
        ],
        [
          "DMG RES",
          1.3
        ]
      ],
      [
        [
          "Base DEF",
          684.98
        ],
        [
          "DMG RES",
          1.4
        ]
      ],
      [
        [
          "Base DEF",
          1030.47
        ],
        [
          "DMG RES",
          1.5
        ]
      ]
    ]
  },
  {
    "name": "Citrine",
    "effect": "Inlay gear with it to amplify your SPD.",
    "about": "A bright gold gem of friendship, fortune, and prosperity.",
    "slots": [
      "Armor",
      "Boots",
      "Off-Hand"
    ],
    "tiers": [
      [
        1,
        5601
      ],
      [
        2,
        5602
      ],
      [
        3,
        5603
      ],
      [
        4,
        5604
      ],
      [
        5,
        5605
      ],
      [
        6,
        5606
      ],
      [
        7,
        5607
      ],
      [
        8,
        5608
      ],
      [
        9,
        5609
      ],
      [
        10,
        5610
      ],
      [
        11,
        5611
      ],
      [
        12,
        5612
      ],
      [
        13,
        5613
      ],
      [
        14,
        5614
      ],
      [
        15,
        5615
      ]
    ],
    "stats": [
      [
        [
          "Base SPD",
          1.5
        ]
      ],
      [
        [
          "Base SPD",
          3
        ]
      ],
      [
        [
          "Base SPD",
          6
        ]
      ],
      [
        [
          "Base SPD",
          12
        ]
      ],
      [
        [
          "Base SPD",
          18
        ]
      ],
      [
        [
          "Base SPD",
          27
        ]
      ],
      [
        [
          "Base SPD",
          40.5
        ]
      ],
      [
        [
          "Base SPD",
          60.75
        ]
      ],
      [
        [
          "Base SPD",
          91.12
        ]
      ],
      [
        [
          "Base SPD",
          136.68
        ]
      ],
      [
        [
          "Base SPD",
          205.03
        ]
      ],
      [
        [
          "Base SPD",
          307.54
        ]
      ],
      [
        [
          "Base SPD",
          461.32
        ]
      ],
      [
        [
          "Base SPD",
          691.98
        ]
      ],
      [
        [
          "Base SPD",
          1037.97
        ]
      ]
    ]
  },
  {
    "name": "Amber",
    "effect": "Inlay gear with it to amplify your HP and Healing Boost.",
    "about": "Amber represents eternity, light, and protection.",
    "slots": [
      "Armor",
      "Boots",
      "Off-Hand"
    ],
    "tiers": [
      [
        1,
        5701
      ],
      [
        2,
        5702
      ],
      [
        3,
        5703
      ],
      [
        4,
        5704
      ],
      [
        5,
        5705
      ],
      [
        6,
        5706
      ],
      [
        7,
        5707
      ],
      [
        8,
        5708
      ],
      [
        9,
        5709
      ],
      [
        10,
        5710
      ],
      [
        11,
        5711
      ],
      [
        12,
        5712
      ],
      [
        13,
        5713
      ],
      [
        14,
        5714
      ],
      [
        15,
        5715
      ]
    ],
    "stats": [
      [
        [
          "Base HP",
          1
        ],
        [
          "Healing Boost",
          0.4
        ]
      ],
      [
        [
          "Base HP",
          2
        ],
        [
          "Healing Boost",
          0.8
        ]
      ],
      [
        [
          "Base HP",
          4.5
        ],
        [
          "Healing Boost",
          1.2
        ]
      ],
      [
        [
          "Base HP",
          10
        ],
        [
          "Healing Boost",
          1.6
        ]
      ],
      [
        [
          "Base HP",
          15.5
        ],
        [
          "Healing Boost",
          2
        ]
      ],
      [
        [
          "Base HP",
          24
        ],
        [
          "Healing Boost",
          2.4
        ]
      ],
      [
        [
          "Base HP",
          37
        ],
        [
          "Healing Boost",
          2.8
        ]
      ],
      [
        [
          "Base HP",
          56.75
        ],
        [
          "Healing Boost",
          3.2
        ]
      ],
      [
        [
          "Base HP",
          86.62
        ],
        [
          "Healing Boost",
          3.6
        ]
      ],
      [
        [
          "Base HP",
          131.68
        ],
        [
          "Healing Boost",
          4
        ]
      ],
      [
        [
          "Base HP",
          199.53
        ],
        [
          "Healing Boost",
          4.4
        ]
      ],
      [
        [
          "Base HP",
          301.54
        ],
        [
          "Healing Boost",
          4.8
        ]
      ],
      [
        [
          "Base HP",
          454.82
        ],
        [
          "Healing Boost",
          5.2
        ]
      ],
      [
        [
          "Base HP",
          684.98
        ],
        [
          "Healing Boost",
          5.6
        ]
      ],
      [
        [
          "Base HP",
          1030.47
        ],
        [
          "Healing Boost",
          6
        ]
      ]
    ]
  }
];

export const GEM_MERGES: GemMergeRule[] = [[2,1,2,100,2],[3,2,2,100,2],[4,3,1,100,1],[5,4,1,100,1],[6,5,1,100,1],[7,5,1,36,2],[8,5,1,18,5],[9,5,1,8,11],[10,5,1,4,23],[11,10,1,100,1],[12,10,1,36,2],[13,10,1,32,3],[14,10,1,24,5],[15,10,1,15,8]];

export const GEM_TIER_NAMES: Record<number, string> = {
  "5001": "T1 Ruby",
  "5002": "T2 Ruby",
  "5003": "T3 Ruby",
  "5004": "T4 Ruby",
  "5005": "T5 Ruby",
  "5006": "T6 Ruby",
  "5007": "T7 Ruby",
  "5008": "T8 Ruby",
  "5009": "T9 Ruby",
  "5010": "T10 Ruby",
  "5011": "T11 Ruby",
  "5012": "T12 Ruby",
  "5013": "T13 Ruby",
  "5014": "T14 Ruby",
  "5015": "T15 Ruby",
  "5101": "T1 Obsidian",
  "5102": "T2 Obsidian",
  "5103": "T3 Obsidian",
  "5104": "T4 Obsidian",
  "5105": "T5 Obsidian",
  "5106": "T6 Obsidian",
  "5107": "T7 Obsidian",
  "5108": "T8 Obsidian",
  "5109": "T9 Obsidian",
  "5110": "T10 Obsidian",
  "5111": "T11 Obsidian",
  "5112": "T12 Obsidian",
  "5113": "T13 Obsidian",
  "5114": "T14 Obsidian",
  "5115": "T15 Obsidian",
  "5201": "T1 Amethyst",
  "5202": "T2 Amethyst",
  "5203": "T3 Amethyst",
  "5204": "T4 Amethyst",
  "5205": "T5 Amethyst",
  "5206": "T6 Amethyst",
  "5207": "T7 Amethyst",
  "5208": "T8 Amethyst",
  "5209": "T9 Amethyst",
  "5210": "T10 Amethyst",
  "5211": "T11 Amethyst",
  "5212": "T12 Amethyst",
  "5213": "T13 Amethyst",
  "5214": "T14 Amethyst",
  "5215": "T15 Amethyst",
  "5301": "T1 Beryl",
  "5302": "T2 Beryl",
  "5303": "T3 Beryl",
  "5304": "T4 Beryl",
  "5305": "T5 Beryl",
  "5306": "T6 Beryl",
  "5307": "T7 Beryl",
  "5308": "T8 Beryl",
  "5309": "T9 Beryl",
  "5310": "T10 Beryl",
  "5311": "T11 Beryl",
  "5312": "T12 Beryl",
  "5313": "T13 Beryl",
  "5314": "T14 Beryl",
  "5315": "T15 Beryl",
  "5401": "T1 Sapphire",
  "5402": "T2 Sapphire",
  "5403": "T3 Sapphire",
  "5404": "T4 Sapphire",
  "5405": "T5 Sapphire",
  "5406": "T6 Sapphire",
  "5407": "T7 Sapphire",
  "5408": "T8 Sapphire",
  "5409": "T9 Sapphire",
  "5410": "T10 Sapphire",
  "5411": "T11 Sapphire",
  "5412": "T12 Sapphire",
  "5413": "T13 Sapphire",
  "5414": "T14 Sapphire",
  "5415": "T15 Sapphire",
  "5501": "T1 Moonstone",
  "5502": "T2 Moonstone",
  "5503": "T3 Moonstone",
  "5504": "T4 Moonstone",
  "5505": "T5 Moonstone",
  "5506": "T6 Moonstone",
  "5507": "T7 Moonstone",
  "5508": "T8 Moonstone",
  "5509": "T9 Moonstone",
  "5510": "T10 Moonstone",
  "5511": "T11 Moonstone",
  "5512": "T12 Moonstone",
  "5513": "T13 Moonstone",
  "5514": "T14 Moonstone",
  "5515": "T15 Moonstone",
  "5601": "T1 Citrine",
  "5602": "T2 Citrine",
  "5603": "T3 Citrine",
  "5604": "T4 Citrine",
  "5605": "T5 Citrine",
  "5606": "T6 Citrine",
  "5607": "T7 Citrine",
  "5608": "T8 Citrine",
  "5609": "T9 Citrine",
  "5610": "T10 Citrine",
  "5611": "T11 Citrine",
  "5612": "T12 Citrine",
  "5613": "T13 Citrine",
  "5614": "T14 Citrine",
  "5615": "T15 Citrine",
  "5701": "T1 Amber",
  "5702": "T2 Amber",
  "5703": "T3 Amber",
  "5704": "T4 Amber",
  "5705": "T5 Amber",
  "5706": "T6 Amber",
  "5707": "T7 Amber",
  "5708": "T8 Amber",
  "5709": "T9 Amber",
  "5710": "T10 Amber",
  "5711": "T11 Amber",
  "5712": "T12 Amber",
  "5713": "T13 Amber",
  "5714": "T14 Amber",
  "5715": "T15 Amber"
};

export const GEM_TIER_IMAGES: Record<number, string> = {
  "5001": "https://swordxstaff-compass.com/assets/item-5001-BWxa8K5X.webp",
  "5002": "https://swordxstaff-compass.com/assets/item-5002-BDV_GXq_.webp",
  "5003": "https://swordxstaff-compass.com/assets/item-5003-DZTDDPDb.webp",
  "5004": "https://swordxstaff-compass.com/assets/item-5004-tppaxLHM.webp",
  "5005": "https://swordxstaff-compass.com/assets/item-5005-D0by7qfl.webp",
  "5006": "https://swordxstaff-compass.com/assets/item-5006-Mlf2clQc.webp",
  "5007": "https://swordxstaff-compass.com/assets/item-5007-CLT8Wvaq.webp",
  "5008": "https://swordxstaff-compass.com/assets/item-5008-Du5I31Mm.webp",
  "5009": "https://swordxstaff-compass.com/assets/item-5009-txx_PzUt.webp",
  "5010": "https://swordxstaff-compass.com/assets/item-5010-Bagv2RDk.webp",
  "5011": "https://swordxstaff-compass.com/assets/item-5011-naBtiAYt.webp",
  "5012": "https://swordxstaff-compass.com/assets/item-5012-D3Z1iuAA.webp",
  "5013": "https://swordxstaff-compass.com/assets/item-5013-B_PT5rUV.webp",
  "5014": "https://swordxstaff-compass.com/assets/item-5014-DkK_5-IP.webp",
  "5015": "https://swordxstaff-compass.com/assets/item-5015-BXfK5ZG8.webp",
  "5101": "https://swordxstaff-compass.com/assets/item-5101-DB4Y9wr_.webp",
  "5102": "https://swordxstaff-compass.com/assets/item-5102-BsZ6XCL6.webp",
  "5103": "https://swordxstaff-compass.com/assets/item-5103-B7tr7qWT.webp",
  "5104": "https://swordxstaff-compass.com/assets/item-5104-Cuc4qD6A.webp",
  "5105": "https://swordxstaff-compass.com/assets/item-5105-BOioKL8I.webp",
  "5106": "https://swordxstaff-compass.com/assets/item-5106-DsMSHHEL.webp",
  "5107": "https://swordxstaff-compass.com/assets/item-5107-BtyTSBtW.webp",
  "5108": "https://swordxstaff-compass.com/assets/item-5108-BmMgDM1I.webp",
  "5109": "https://swordxstaff-compass.com/assets/item-5109-DOLlrThF.webp",
  "5110": "https://swordxstaff-compass.com/assets/item-5110-CukhmfCf.webp",
  "5111": "https://swordxstaff-compass.com/assets/item-5111-C72fpyHX.webp",
  "5112": "https://swordxstaff-compass.com/assets/item-5112-B_XOQj8k.webp",
  "5113": "https://swordxstaff-compass.com/assets/item-5113-CUrf3Dhm.webp",
  "5114": "https://swordxstaff-compass.com/assets/item-5114-8DcrjNFZ.webp",
  "5115": "https://swordxstaff-compass.com/assets/item-5115-Cp_ysolu.webp",
  "5201": "https://swordxstaff-compass.com/assets/item-5201-VcLCgRUi.webp",
  "5202": "https://swordxstaff-compass.com/assets/item-5202-BqGNzCa1.webp",
  "5203": "https://swordxstaff-compass.com/assets/item-5203-B5yLpMVv.webp",
  "5204": "https://swordxstaff-compass.com/assets/item-5204-CC3zTXAg.webp",
  "5205": "https://swordxstaff-compass.com/assets/item-5205-BgpsHMQr.webp",
  "5206": "https://swordxstaff-compass.com/assets/item-5206-D6oft3vE.webp",
  "5207": "https://swordxstaff-compass.com/assets/item-5207-dRratsOO.webp",
  "5208": "https://swordxstaff-compass.com/assets/item-5208-_jj_hgAa.webp",
  "5209": "https://swordxstaff-compass.com/assets/item-5209-C7JuQN3s.webp",
  "5210": "https://swordxstaff-compass.com/assets/item-5210-DVncEjBK.webp",
  "5211": "https://swordxstaff-compass.com/assets/item-5211-sLTtWQvJ.webp",
  "5212": "https://swordxstaff-compass.com/assets/item-5212-DQNJKmTm.webp",
  "5213": "https://swordxstaff-compass.com/assets/item-5213-Cp1u60u_.webp",
  "5214": "https://swordxstaff-compass.com/assets/item-5214-CmPBn3Th.webp",
  "5215": "https://swordxstaff-compass.com/assets/item-5215-BS9Lmafn.webp",
  "5301": "https://swordxstaff-compass.com/assets/item-5301-BJ_I0W-_.webp",
  "5302": "https://swordxstaff-compass.com/assets/item-5302-Dg8glL9j.webp",
  "5303": "https://swordxstaff-compass.com/assets/item-5303-CRIApeUF.webp",
  "5304": "https://swordxstaff-compass.com/assets/item-5304-AvDgzikR.webp",
  "5305": "https://swordxstaff-compass.com/assets/item-5305-W3wpxCAD.webp",
  "5306": "https://swordxstaff-compass.com/assets/item-5306-PREzgd61.webp",
  "5307": "https://swordxstaff-compass.com/assets/item-5307-DjylwRPs.webp",
  "5308": "https://swordxstaff-compass.com/assets/item-5308--oDiZnb1.webp",
  "5309": "https://swordxstaff-compass.com/assets/item-5309-C1zhHW13.webp",
  "5310": "https://swordxstaff-compass.com/assets/item-5310-DD0mXKZI.webp",
  "5311": "https://swordxstaff-compass.com/assets/item-5311-DWwwXCIB.webp",
  "5312": "https://swordxstaff-compass.com/assets/item-5312-DThtYl3k.webp",
  "5313": "https://swordxstaff-compass.com/assets/item-5313-dd2-4eIv.webp",
  "5314": "https://swordxstaff-compass.com/assets/item-5314-j6MZWmhC.webp",
  "5315": "https://swordxstaff-compass.com/assets/item-5315-8x4wENG5.webp",
  "5401": "https://swordxstaff-compass.com/assets/item-5401-abnaPtTN.webp",
  "5402": "https://swordxstaff-compass.com/assets/item-5402-o4pxBTRN.webp",
  "5403": "https://swordxstaff-compass.com/assets/item-5403-LgIfAazn.webp",
  "5404": "https://swordxstaff-compass.com/assets/item-5404-BTVhJCM8.webp",
  "5405": "https://swordxstaff-compass.com/assets/item-5405-Bw4pHCoJ.webp",
  "5406": "https://swordxstaff-compass.com/assets/item-5406-mf0vJccP.webp",
  "5407": "https://swordxstaff-compass.com/assets/item-5407-BZdThvkK.webp",
  "5408": "https://swordxstaff-compass.com/assets/item-5408-anoeC3pk.webp",
  "5409": "https://swordxstaff-compass.com/assets/item-5409-CQi5xSn_.webp",
  "5410": "https://swordxstaff-compass.com/assets/item-5410-DUIxMd60.webp",
  "5411": "https://swordxstaff-compass.com/assets/item-5411-CodhZqZA.webp",
  "5412": "https://swordxstaff-compass.com/assets/item-5412-3i7DN53D.webp",
  "5413": "https://swordxstaff-compass.com/assets/item-5413-72r_KIeY.webp",
  "5414": "https://swordxstaff-compass.com/assets/item-5414-DnFOgrN6.webp",
  "5415": "https://swordxstaff-compass.com/assets/item-5415-BosMLbIB.webp",
  "5501": "https://swordxstaff-compass.com/assets/item-5501-Bt_4jW6e.webp",
  "5502": "https://swordxstaff-compass.com/assets/item-5502-DePXSViZ.webp",
  "5503": "https://swordxstaff-compass.com/assets/item-5503-But5C5S-.webp",
  "5504": "https://swordxstaff-compass.com/assets/item-5504-B2A6YBzH.webp",
  "5505": "https://swordxstaff-compass.com/assets/item-5505-B5McOk3V.webp",
  "5506": "https://swordxstaff-compass.com/assets/item-5506-CNHS9uHv.webp",
  "5507": "https://swordxstaff-compass.com/assets/item-5507-DjjYGGhV.webp",
  "5508": "https://swordxstaff-compass.com/assets/item-5508-zfCWyryw.webp",
  "5509": "https://swordxstaff-compass.com/assets/item-5509-GbXhK57-.webp",
  "5510": "https://swordxstaff-compass.com/assets/item-5510-Bqs1uViN.webp",
  "5511": "https://swordxstaff-compass.com/assets/item-5511-DQiysz-M.webp",
  "5512": "https://swordxstaff-compass.com/assets/item-5512-Dc2_tzAs.webp",
  "5513": "https://swordxstaff-compass.com/assets/item-5513-DvAgLC6E.webp",
  "5514": "https://swordxstaff-compass.com/assets/item-5514-TzMIfcbu.webp",
  "5515": "https://swordxstaff-compass.com/assets/item-5515-B_LKEGhC.webp",
  "5601": "https://swordxstaff-compass.com/assets/item-5601-DVbmFhby.webp",
  "5602": "https://swordxstaff-compass.com/assets/item-5602-CcLgXXTI.webp",
  "5603": "https://swordxstaff-compass.com/assets/item-5603-BarGhPVN.webp",
  "5604": "https://swordxstaff-compass.com/assets/item-5604-BRO9dMmN.webp",
  "5605": "https://swordxstaff-compass.com/assets/item-5605-CGA66LUP.webp",
  "5606": "https://swordxstaff-compass.com/assets/item-5606-VsHgIuJ8.webp",
  "5607": "https://swordxstaff-compass.com/assets/item-5607-C2Fs1f9a.webp",
  "5608": "https://swordxstaff-compass.com/assets/item-5608-CNdQZRQp.webp",
  "5609": "https://swordxstaff-compass.com/assets/item-5609-i6CvLZ1L.webp",
  "5610": "https://swordxstaff-compass.com/assets/item-5610-a0Zbj-u_.webp",
  "5611": "https://swordxstaff-compass.com/assets/item-5611-D8tHf0L_.webp",
  "5612": "https://swordxstaff-compass.com/assets/item-5612-DIoysB0z.webp",
  "5613": "https://swordxstaff-compass.com/assets/item-5613-ClbC6C8G.webp",
  "5614": "https://swordxstaff-compass.com/assets/item-5614-KOzs_hPi.webp",
  "5615": "https://swordxstaff-compass.com/assets/item-5615-RPm0WyJp.webp",
  "5701": "https://swordxstaff-compass.com/assets/item-5701-ITVJgeTO.webp",
  "5702": "https://swordxstaff-compass.com/assets/item-5702-x7sSjoRs.webp",
  "5703": "https://swordxstaff-compass.com/assets/item-5703-BV-GpJ6K.webp",
  "5704": "https://swordxstaff-compass.com/assets/item-5704-CTTBftc9.webp",
  "5705": "https://swordxstaff-compass.com/assets/item-5705-FEyyDA0J.webp",
  "5706": "https://swordxstaff-compass.com/assets/item-5706-B61tGAHH.webp",
  "5707": "https://swordxstaff-compass.com/assets/item-5707-E8wkdpZu.webp",
  "5708": "https://swordxstaff-compass.com/assets/item-5708-CcuuzUq4.webp",
  "5709": "https://swordxstaff-compass.com/assets/item-5709-D04L2hwH.webp",
  "5710": "https://swordxstaff-compass.com/assets/item-5710-86bMskiz.webp",
  "5711": "https://swordxstaff-compass.com/assets/item-5711-BmCCY5yB.webp",
  "5712": "https://swordxstaff-compass.com/assets/item-5712-BdBHKwGb.webp",
  "5713": "https://swordxstaff-compass.com/assets/item-5713-C1O_dP-J.webp",
  "5714": "https://swordxstaff-compass.com/assets/item-5714-DB-t-mWk.webp",
  "5715": "https://swordxstaff-compass.com/assets/item-5715-qLXpVnJK.webp"
};
