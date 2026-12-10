export type DishRarity = 'UR' | 'SSR' | 'SR' | 'R' | 'Basic';
export type IngredientRarity = 'SSR' | 'SR' | 'R' | 'W';

export interface CookbookStatBuff {
  stat: string;
  value: string;
}

export interface CookbookDishBuff {
  kingdom: string;
  rarity: DishRarity;
  combat: CookbookStatBuff[];
  permanent: CookbookStatBuff | null;
  ingredients: string[] | null;
}

export interface CookbookDish {
  id: number;
  name: string;
  image?: string;
  buff?: CookbookDishBuff;
}

export interface IngredientSource {
  type: 'Monster' | 'Shop' | 'Harvest' | 'Commissions' | 'Gathering' | string;
  monsters?: string[] | null;
  node?: string | null;
  nodeRarity?: string | null;
  dropChance?: number | null;
  chance?: number | null;
  amount?: number | null;
}

export interface CookbookIngredient {
  id: number;
  name: string;
  rarity: IngredientRarity;
  regions: string[];
  sources: IngredientSource[];
  image?: string;
}

export interface DishRecipeMeta {
  makes: number;
  mats: [number, number][];
  heal?: [number, number];
  recipe?: number;
}

export const INGREDIENT_RARITIES: IngredientRarity[] = [
  "W",
  "R",
  "SR",
  "SSR"
];

export const INGREDIENT_REGIONS: string[] = [
  "Verdantglade",
  "Aqualis",
  "Cinder Ridge",
  "Loong Haven",
  "Aethyris",
  "Harpadia"
];

export const COOKBOOK_DISHES: CookbookDish[] = [
  {
    "id": 7500,
    "name": "Green Riceball",
    "image": "https://swordxstaff-compass.com/assets/food-7500-C4mTbgu6.webp"
  },
  {
    "id": 7501,
    "name": "Chargrilled Mushroom",
    "image": "https://swordxstaff-compass.com/assets/food-7501-B3FhGgvh.webp"
  },
  {
    "id": 7502,
    "name": "Verdant Dew",
    "image": "https://swordxstaff-compass.com/assets/food-7502-BIUR3u9J.webp"
  },
  {
    "id": 7503,
    "name": "Shepherd's Purse Pancake",
    "image": "https://swordxstaff-compass.com/assets/food-7503-B6t60ylb.webp"
  },
  {
    "id": 7504,
    "name": "Starlight Bread",
    "image": "https://swordxstaff-compass.com/assets/food-7504-Di1iEvJ5.webp"
  },
  {
    "id": 7505,
    "name": "Milky Popcorn",
    "image": "https://swordxstaff-compass.com/assets/food-7505-DjVDhtEJ.webp"
  },
  {
    "id": 7506,
    "name": "Vanilla Cream Bun",
    "image": "https://swordxstaff-compass.com/assets/food-7506-CYL11BeN.webp"
  },
  {
    "id": 7507,
    "name": "Fruity Galette",
    "image": "https://swordxstaff-compass.com/assets/food-7507-BwnvGp3h.webp"
  },
  {
    "id": 7520,
    "name": "Stir-Fried Cabbage",
    "buff": {
      "kingdom": "Limited",
      "rarity": "SR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1%"
      },
      "ingredients": null
    },
    "image": "https://swordxstaff-compass.com/assets/food-7520-DcLltWgV.webp"
  },
  {
    "id": 7521,
    "name": "Adventurer's Special Platter",
    "buff": {
      "kingdom": "Limited",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1.5%"
      },
      "ingredients": null
    },
    "image": "https://swordxstaff-compass.com/assets/food-7521-BP1AS5Uj.webp"
  },
  {
    "id": 7522,
    "name": "Wonder Skewers",
    "buff": {
      "kingdom": "Limited",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+25%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Hundred-Flavor Base x10",
        "Water x2",
        "Green Grain x2"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7522-Bd6CKrCA.webp"
  },
  {
    "id": 7523,
    "name": "Wonder Hotpot",
    "buff": {
      "kingdom": "Limited",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "Damage Resist",
          "value": "+35%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1.5%"
      },
      "ingredients": [
        "Fine Meat x2",
        "Thousand-Flavor Base x10",
        "Water x3"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7523-C07dxlOH.webp"
  },
  {
    "id": 7524,
    "name": "Skyreach Jelly",
    "buff": {
      "kingdom": "Limited",
      "rarity": "SR",
      "combat": [
        {
          "stat": "SPD",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1%"
      },
      "ingredients": [
        "Dudu Berry x10",
        "Lime Gel x2"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7524-DBBXuvJ-.webp"
  },
  {
    "id": 7550,
    "name": "Jelly Bean Pals",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "R",
      "combat": [
        {
          "stat": "DEF",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Water x1",
        "Flour x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7550-DPyc8l06.webp"
  },
  {
    "id": 7551,
    "name": "Cheerful Greens",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "R",
      "combat": [
        {
          "stat": "DEF",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Green Grain x2",
        "Potato x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7551-D_Iu-Kqo.webp"
  },
  {
    "id": 7552,
    "name": "Stewed Meat and Potatoes",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "R",
      "combat": [
        {
          "stat": "DEF",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Potato x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7552-Bux9mHC_.webp"
  },
  {
    "id": 7553,
    "name": "Meat & Veggie Pot",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Green Grain x2",
        "Flour x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7553-DluQreVT.webp"
  },
  {
    "id": 7554,
    "name": "Honeyed Roast",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "SR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Honey x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7554-BmdoHFF5.webp"
  },
  {
    "id": 7555,
    "name": "Kanstein Burger",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "SR",
      "combat": [
        {
          "stat": "DEF",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Sweet Potato x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7555-Bwk8I6WA.webp"
  },
  {
    "id": 7556,
    "name": "Sweet 'n' Sour Meat",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "SR",
      "combat": [
        {
          "stat": "SPD",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Dudu Berry x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7556-Zt1rzQs5.webp"
  },
  {
    "id": 7557,
    "name": "Rounberry Wine",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "SR",
      "combat": [
        {
          "stat": "SPD",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1%"
      },
      "ingredients": [
        "Water x2",
        "Dudu Berry x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7557-Bb_P49Og.webp"
  },
  {
    "id": 7558,
    "name": "Sunshine Scramble",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "Block",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1.5%"
      },
      "ingredients": [
        "Green Grain x2",
        "Hundred Flower Honey x7",
        "Bluebird Egg x3"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7558-Cqwuj0jB.webp"
  },
  {
    "id": 7559,
    "name": "Rounberry Cake",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "Healing Bonus",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1.5%"
      },
      "ingredients": [
        "Green Grain x2",
        "Juicy Dudu Berry x3",
        "Bluebird Egg x7"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7559-BKehOidP.webp"
  },
  {
    "id": 7560,
    "name": "Royal Meat Pizza",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "UR",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+3%"
      },
      "ingredients": [
        "Prime Meat x1",
        "Cobalt Bird Egg x4",
        "Pure White Truffle x6"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7560-Di_Sjzzl.webp"
  },
  {
    "id": 7561,
    "name": "Truffle Cake",
    "buff": {
      "kingdom": "Verdantglade",
      "rarity": "UR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+40%"
        },
        {
          "stat": "CRIT DMG",
          "value": "+60%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+7%"
      },
      "ingredients": [
        "Prime Meat x1",
        "Green Grain x2",
        "Royal Jelly x4",
        "Pure White Truffle x16"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7561-6RPGeM3N.webp"
  },
  {
    "id": 7600,
    "name": "Mushroom & Meat Skewers",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Mushroom x2",
        "Potato x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7600-Bebtit2-.webp"
  },
  {
    "id": 7601,
    "name": "Mushroom Soup",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "R",
      "combat": [
        {
          "stat": "ATK",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Water x1",
        "Mushroom x2",
        "Spiky Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7601-KG7HHh0i.webp"
  },
  {
    "id": 7602,
    "name": "Prickly Refresher",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "R",
      "combat": [
        {
          "stat": "ATK",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Water x1",
        "Spiky Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7602-B0UJRevK.webp"
  },
  {
    "id": 7603,
    "name": "Classic Steak",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "R",
      "combat": [
        {
          "stat": "ATK",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Pepper x1",
        "Spiky Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7603-OyLflr8R.webp"
  },
  {
    "id": 7604,
    "name": "Fruit-Glazed Stew",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "SR",
      "combat": [
        {
          "stat": "CRIT DMG",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Curry x5",
        "Sharp Spiky Fruit x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7604-CFm4ti9D.webp"
  },
  {
    "id": 7605,
    "name": "Tagine Pot Stew",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Damage Resist",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Sweet Potato x5",
        "Curry x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7605-BoJFO_XC.webp"
  },
  {
    "id": 7606,
    "name": "Roast Meat with Chestnuts",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "SR",
      "combat": [
        {
          "stat": "DEF",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Pepper x2",
        "Shelled Chestnut x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7606-B71YXaQN.webp"
  },
  {
    "id": 7607,
    "name": "Toasted Sweet Nut",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Block",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Butter x5",
        "Shelled Chestnut x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7607-NGjEL9Km.webp"
  },
  {
    "id": 7608,
    "name": "Solar Halo",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "Healing Bonus",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1.5%"
      },
      "ingredients": [
        "Salted Butter x4",
        "Iron Shell Chestnut x3",
        "Oasis Star x3"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7608-C-dozH5P.webp"
  },
  {
    "id": 7609,
    "name": "Curry Feast",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "SPD",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1.5%"
      },
      "ingredients": [
        "Fine Meat x2",
        "Rich Curry x4",
        "Iron Shell Chestnut x3",
        "Oasis Star x3"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7609-kS_m4cEL.webp"
  },
  {
    "id": 7610,
    "name": "Dance of Transcendence",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "UR",
      "combat": [
        {
          "stat": "Healing Bonus",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+3%"
      },
      "ingredients": [
        "Royal Jelly x2",
        "Oasis Nova x2",
        "Treasure Camel Milk x8"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7610-BshN9UVf.webp"
  },
  {
    "id": 7611,
    "name": "Moonlight Delight",
    "buff": {
      "kingdom": "Cinder Ridge",
      "rarity": "UR",
      "combat": [
        {
          "stat": "HP",
          "value": "+40%"
        },
        {
          "stat": "Damage Resist",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+7%"
      },
      "ingredients": [
        "Mushroom x2",
        "Cobalt Bird Egg x2",
        "Skim Butter x2",
        "Treasure Camel Milk x16"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7611-BwjRpnHR.webp"
  },
  {
    "id": 7650,
    "name": "Ocean Greens",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Water x1",
        "Water Dance Leaf x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7650-C8F7uzOP.webp"
  },
  {
    "id": 7651,
    "name": "Verdant Sushi",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Green Grain x2",
        "Water Dance Leaf x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7651-CvZa2ny4.webp"
  },
  {
    "id": 7652,
    "name": "Oden",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Water Dance Leaf x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7652-Dd6irq4B.webp"
  },
  {
    "id": 7654,
    "name": "Classic Ramen Bowl",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Healing Bonus",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Miso x5",
        "Petal Fish x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7654-CxL9Fovd.webp"
  },
  {
    "id": 7655,
    "name": "Ocean's Bounty Platter",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Block",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1%"
      },
      "ingredients": [
        "Miso x2",
        "Sky Dance Green Leaf x5",
        "Petal Fish x3"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7655-DNpLyLU6.webp"
  },
  {
    "id": 7656,
    "name": "Fish Tempura",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1%"
      },
      "ingredients": [
        "Sharp Spiky Fruit x5",
        "Sky Dance Green Leaf x2",
        "Petal Fish x3"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7656-CRNULYNm.webp"
  },
  {
    "id": 7658,
    "name": "Classic Takoyaki",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1.5%"
      },
      "ingredients": [
        "Juicy Dudu Berry x2",
        "Spicy Miso x3",
        "Octopus x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7658-B8k7h5C5.webp"
  },
  {
    "id": 7659,
    "name": "Lucky Sashimi",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1.5%"
      },
      "ingredients": [
        "Spicy Miso x2",
        "Fresh Petal Fish x5",
        "Octopus x3"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7659-B7ffCW6T.webp"
  },
  {
    "id": 7660,
    "name": "Ocean Gem Sashimi",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "UR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+3%"
      },
      "ingredients": [
        "Water x4",
        "Tidal Octopus x2",
        "Deep Blue Lobster x8"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7660-08CExdy_.webp"
  },
  {
    "id": 7661,
    "name": "Buttery Lobster Bake",
    "buff": {
      "kingdom": "Aqualis",
      "rarity": "UR",
      "combat": [
        {
          "stat": "DEF",
          "value": "+40%"
        },
        {
          "stat": "Block",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+7%"
      },
      "ingredients": [
        "Salt x4",
        "Skim Butter x2",
        "Oasis Nova x2",
        "Deep Blue Lobster x16"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7661-C_RB3Q46.webp"
  },
  {
    "id": 7700,
    "name": "Grilled Flatbread",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "R",
      "combat": [
        {
          "stat": "HP",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Salt x1",
        "Beans x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7700-sOgGf9OX.webp"
  },
  {
    "id": 7701,
    "name": "Braised Meat and Beans",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "R",
      "combat": [
        {
          "stat": "HP",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Beans x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7701-CrPuyJOd.webp"
  },
  {
    "id": 7702,
    "name": "Brined Tofu",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "R",
      "combat": [
        {
          "stat": "HP",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Salt x1",
        "Beans x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7702-DXnn_pxc.webp"
  },
  {
    "id": 7703,
    "name": "Emerald Noodles",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Salt x1",
        "Flour x5",
        "Water Dance Leaf x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7703-CHKIl1Oq.webp"
  },
  {
    "id": 7704,
    "name": "Honeyed Bean Cake",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1%"
      },
      "ingredients": [
        "Honey x5",
        "Crispy Beans x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7704-BhsoFssn.webp"
  },
  {
    "id": 7705,
    "name": "Soy-Braised Meat",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "SR",
      "combat": [
        {
          "stat": "HP",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Sugar x2",
        "Crispy Beans x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7705-Dgt_LSa1.webp"
  },
  {
    "id": 7706,
    "name": "Braised Meat & Tender Bamboo",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "SR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Bamboo Shoots x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7706-BPxweJ10.webp"
  },
  {
    "id": 7707,
    "name": "Braised Meatballs",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "SR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Chili x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7707-DNW_wMjf.webp"
  },
  {
    "id": 7708,
    "name": "Victory Feast",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "DEF",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1.5%"
      },
      "ingredients": [
        "Fine Meat x2",
        "Demon Chili x5",
        "Giant Pincer Crab x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7708-D97zXMkk.webp"
  },
  {
    "id": 7709,
    "name": "Crispy Gold",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1.5%"
      },
      "ingredients": [
        "Fine Meat x2",
        "Wild Bamboo Shoots x5",
        "Giant Pincer Crab x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7709-BMcpwx-S.webp"
  },
  {
    "id": 7710,
    "name": "Land & Sea Treasure Pot",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "UR",
      "combat": [
        {
          "stat": "Damage Resist",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+3%"
      },
      "ingredients": [
        "Prime Meat x1",
        "Giant Pincer Crab King x4",
        "Golden Reishi x6"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7710-DB3QCjym.webp"
  },
  {
    "id": 7711,
    "name": "Golden Dumplings",
    "buff": {
      "kingdom": "Loong Haven",
      "rarity": "UR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+40%"
        },
        {
          "stat": "Damage Bonus",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+7%"
      },
      "ingredients": [
        "Prime Meat x1",
        "Mustard Greens x2",
        "Tidal Octopus x4",
        "Golden Reishi x16"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7711-CBQrqQhH.webp"
  },
  {
    "id": 7750,
    "name": "Starlit Greens",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Amber Gel x2",
        "Water Dance Leaf x3",
        "Orchid Mushroom x7"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7750-CLhNXNQc.webp"
  },
  {
    "id": 7751,
    "name": "Cloud Sauté",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "R",
      "combat": [
        {
          "stat": "CRIT DMG",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Mustard Greens x2",
        "Flour x2",
        "Orchid Mushroom x8"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7751-DgLTqJBN.webp"
  },
  {
    "id": 7752,
    "name": "Fruit Soup",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "R",
      "combat": [
        {
          "stat": "ATK",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Spiky Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7752-tzwdbxe0.webp"
  },
  {
    "id": 7753,
    "name": "Sky Roll",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "R",
      "combat": [
        {
          "stat": "Healing Bonus",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Raw Meat x3",
        "Beans x3",
        "Orchid Mushroom x7"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7753-pHHcbTDk.webp"
  },
  {
    "id": 7754,
    "name": "Legion Roast",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "SR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Bamboo Shoots x2",
        "Sea Conch Meat x8"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7754-rsXv2LbR.webp"
  },
  {
    "id": 7755,
    "name": "Floral Meat Roll",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "SR",
      "combat": [
        {
          "stat": "SPD",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Thunder Oil x5",
        "Starnight Orchid Mushroom x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7755-fPGku30f.webp"
  },
  {
    "id": 7756,
    "name": "Magic Snail",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Damage Resist",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Chili x2",
        "Thunder Oil x4",
        "Sea Conch Meat x4"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7756-CAiWyak8.webp"
  },
  {
    "id": 7757,
    "name": "Cloudfruit Tart",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "SR",
      "combat": [
        {
          "stat": "SPD",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1%"
      },
      "ingredients": [
        "Dudu Berry x1",
        "Butter x2",
        "Starnight Orchid Mushroom x7"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7757-Dx0sRtDQ.webp"
  },
  {
    "id": 7758,
    "name": "Sunny Stew",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1.5%"
      },
      "ingredients": [
        "Pure Thunder Oil x2",
        "Windswept Sea Conch Meat x6",
        "Sunfruit x2"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7758-DpH5BPQ3.webp"
  },
  {
    "id": 7759,
    "name": "Holy Glaze",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1.5%"
      },
      "ingredients": [
        "Hundred Flower Honey x1",
        "Pure Thunder Oil x2",
        "Sunfruit x7"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7759-DVfibIXs.webp"
  },
  {
    "id": 7760,
    "name": "Sparkling Frost",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "UR",
      "combat": [
        {
          "stat": "HP",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+3%"
      },
      "ingredients": [
        "Treasure Camel Milk x1",
        "Golden Sunfruit x3",
        "Goddess Tears x6"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7760-CEd1ACR5.webp"
  },
  {
    "id": 7761,
    "name": "Dream Cake",
    "buff": {
      "kingdom": "Aethyris",
      "rarity": "UR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+40%"
        },
        {
          "stat": "Damage Bonus",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+7%"
      },
      "ingredients": [
        "Flour x4",
        "Cobalt Bird Egg x4",
        "Golden Sunfruit x4",
        "Goddess Tears x12"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7761-jj3oqU2P.webp"
  },
  {
    "id": 7800,
    "name": "Ocean Jelly Delight",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Sugar x2",
        "Water Dance Leaf x4",
        "Orchid Mushroom x6"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7800-C6VrZ2aL.webp"
  },
  {
    "id": 7801,
    "name": "Sweet Sandwich Biscuit",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "R",
      "combat": [
        {
          "stat": "Block",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Beans x2",
        "Pumpkin x8"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7801-FWEPkfR_.webp"
  },
  {
    "id": 7802,
    "name": "Golden Pumpkin Pie",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "R",
      "combat": [
        {
          "stat": "DEF",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Paradise Milk x2",
        "Pumpkin x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7802-IsQPv6Pt.webp"
  },
  {
    "id": 7803,
    "name": "Plush Pudding",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "R",
      "combat": [
        {
          "stat": "ATK",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Sugar x2",
        "Amber Gel x2",
        "Spiky Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7803-C_02QVt8.webp"
  },
  {
    "id": 7804,
    "name": "Molten Chocolate",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Healing Bonus",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Starnight Orchid Mushroom x2",
        "Rich Cocoa Butter x8"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7804-D3DKMmnl.webp"
  },
  {
    "id": 7805,
    "name": "Pop Soda",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "SR",
      "combat": [
        {
          "stat": "SPD",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1%"
      },
      "ingredients": [
        "Water x2",
        "Sugar x2",
        "Pop Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7805-CEgs9P47.webp"
  },
  {
    "id": 7806,
    "name": "Pumpkin Honey Jelly",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "SR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Amber Gel x2",
        "Honey x2",
        "Giant Pumpkin x8"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7806-udJhpjgD.webp"
  },
  {
    "id": 7807,
    "name": "Velvet Snow Cap",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Healing Bonus",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+1%"
      },
      "ingredients": [
        "Butter x2",
        "Rich Cocoa Butter x2",
        "Pop Fruit x6"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7807-DbHK4bZA.webp"
  },
  {
    "id": 7808,
    "name": "Crystal Milkshake",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1.5%"
      },
      "ingredients": [
        "Salted Butter x2",
        "Rich Cocoa Butter x4",
        "Crystal Pineapple x4"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7808-Cx9RPgHv.webp"
  },
  {
    "id": 7809,
    "name": "Pineapple Hot Dog",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "Block",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1.5%"
      },
      "ingredients": [
        "Fine Meat x2",
        "Windswept Sea Conch Meat x2",
        "Vital Pop Fruit x4",
        "Crystal Pineapple x4"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7809-CcBwI6rT.webp"
  },
  {
    "id": 7810,
    "name": "Meteor Special",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "UR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+3%"
      },
      "ingredients": [
        "Golden Sunfruit x2",
        "Sunlit Crystal Pineapple x4",
        "Starflow Fruit x4"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7810-takl8dJO.webp"
  },
  {
    "id": 7811,
    "name": "Starry Mousse",
    "buff": {
      "kingdom": "Harpadia",
      "rarity": "UR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+40%"
        },
        {
          "stat": "Damage Bonus",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+7%"
      },
      "ingredients": [
        "Paradise Milk x4",
        "Pure White Truffle x4",
        "Sunlit Crystal Pineapple x4",
        "Starflow Fruit x12"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7811-Bg1pDpER.webp"
  },
  {
    "id": 7850,
    "name": "Fire Dragon Fruit Salad",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "R",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Fresh Cream x2",
        "Spiky Fruit x4",
        "Fire Dragon Fruit x6"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7850-FEhYA_Xd.webp"
  },
  {
    "id": 7851,
    "name": "Fire Dragon Fruit Cream Soup",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "R",
      "combat": [
        {
          "stat": "HP",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Fresh Cream x2",
        "Glimmer Vanilla x4",
        "Fire Dragon Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7851-DpuP99iJ.webp"
  },
  {
    "id": 7852,
    "name": "Vanilla Ice Cream",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "R",
      "combat": [
        {
          "stat": "SPD",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Fresh Cream x2",
        "Glimmer Vanilla x4",
        "Orchid Mushroom x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7852-DIiEdmS_.webp"
  },
  {
    "id": 7853,
    "name": "Scorching Jam",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "R",
      "combat": [
        {
          "stat": "Block",
          "value": "+10%"
        }
      ],
      "permanent": null,
      "ingredients": [
        "Fresh Cream x2",
        "Potato x4",
        "Fire Dragon Fruit x6"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7853-1HukJijC.webp"
  },
  {
    "id": 7854,
    "name": "Spicy Shrimp",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "SR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Spicy Jam x2",
        "Frozen Sea Shrimp x8"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7854-BQd1yaLh.webp"
  },
  {
    "id": 7855,
    "name": "Spicy Meat Soup",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "SR",
      "combat": [
        {
          "stat": "CRIT",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1%"
      },
      "ingredients": [
        "Tender Meat x2",
        "Chili x5",
        "Spicy Jam x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7855-DHoLoXBQ.webp"
  },
  {
    "id": 7856,
    "name": "Golden Shrimp Omelet",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+1%"
      },
      "ingredients": [
        "Butter x3",
        "Frozen Sea Shrimp x7"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7856-CGGLqB7S.webp"
  },
  {
    "id": 7857,
    "name": "Grilled Shrimp with Fire Dragon Jam",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "SR",
      "combat": [
        {
          "stat": "Damage Bonus",
          "value": "+20%"
        }
      ],
      "permanent": {
        "stat": "HP",
        "value": "+1%"
      },
      "ingredients": [
        "Juicy Fire Dragon Fruit x7",
        "Frozen Sea Shrimp x3"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7857-BK3ZfikE.webp"
  },
  {
    "id": 7858,
    "name": "Polar Shrimp Dish",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "ATK",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1.5%"
      },
      "ingredients": [
        "Corn x4",
        "Extra Spicy Jam x5",
        "Flash-Frozen Sea Shrimp x5"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7858-BfmrDCax.webp"
  },
  {
    "id": 7859,
    "name": "Fruit Roll Cake",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "SSR",
      "combat": [
        {
          "stat": "DEF",
          "value": "+30%"
        }
      ],
      "permanent": {
        "stat": "DEF",
        "value": "+1.5%"
      },
      "ingredients": [
        "Fresh Cream x2",
        "Flour x2",
        "Ice Crystal Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7859-Dp7cu1Ri.webp"
  },
  {
    "id": 7860,
    "name": "Dance of Ice and Fire",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "UR",
      "combat": [
        {
          "stat": "Damage Resist",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "SPD",
        "value": "+3%"
      },
      "ingredients": [
        "Camel Milk x2",
        "Azure Ice Crystal Fruit x4",
        "Iceflame Fruit x4"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7860-B1uXhrSm.webp"
  },
  {
    "id": 7861,
    "name": "Union of Ice and Fire",
    "buff": {
      "kingdom": "Ignis",
      "rarity": "UR",
      "combat": [
        {
          "stat": "SPD",
          "value": "+40%"
        },
        {
          "stat": "Accuracy",
          "value": "+40%"
        }
      ],
      "permanent": {
        "stat": "ATK",
        "value": "+7%"
      },
      "ingredients": [
        "Rising Star of the Oasis x2",
        "Goddess Tears x2",
        "Azure Ice Crystal Fruit x6",
        "Iceflame Fruit x10"
      ]
    },
    "image": "https://swordxstaff-compass.com/assets/food-7861-CSogR_-f.webp"
  }
];

export const COOKBOOK_INGREDIENTS: CookbookIngredient[] = [
  {
    "id": 8000,
    "name": "Raw Meat",
    "rarity": "W",
    "regions": [
      "Verdantglade",
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Monster",
        "monsters": [
          "Boar",
          "Blue Boar"
        ],
        "node": null,
        "nodeRarity": null,
        "dropChance": 30,
        "chance": 86,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8000-DRW3Brp7.webp"
  },
  {
    "id": 8001,
    "name": "Tender Meat",
    "rarity": "R",
    "regions": [
      "Verdantglade",
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Monster",
        "monsters": [
          "Boar",
          "Blue Boar"
        ],
        "node": null,
        "nodeRarity": null,
        "dropChance": 30,
        "chance": 12,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8000-DRW3Brp7.webp"
  },
  {
    "id": 8002,
    "name": "Prime Meat",
    "rarity": "SR",
    "regions": [
      "Verdantglade",
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Monster",
        "monsters": [
          "Boar",
          "Blue Boar"
        ],
        "node": null,
        "nodeRarity": null,
        "dropChance": 30,
        "chance": 1.8,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8002-Bq3GYoux.png"
  },
  {
    "id": 8003,
    "name": "Exquisite Meat",
    "rarity": "SSR",
    "regions": [
      "Verdantglade",
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Monster",
        "monsters": [
          "Boar",
          "Blue Boar"
        ],
        "node": null,
        "nodeRarity": null,
        "dropChance": 30,
        "chance": 0.2,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8002-Bq3GYoux.png"
  },
  {
    "id": 8010,
    "name": "Wonder Broth Base",
    "rarity": "R",
    "regions": [],
    "sources": [
      {
        "type": "Shop",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": null,
        "amount": null
      }
    ]
  },
  {
    "id": 8011,
    "name": "Marvel Broth Base",
    "rarity": "SR",
    "regions": [],
    "sources": [
      {
        "type": "Shop",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": null,
        "amount": null
      }
    ]
  },
  {
    "id": 8050,
    "name": "Water",
    "rarity": "W",
    "regions": [],
    "sources": [
      {
        "type": "Shop",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": null,
        "amount": null
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8050-D2O4z7Kx.webp"
  },
  {
    "id": 8051,
    "name": "Pepper",
    "rarity": "W",
    "regions": [],
    "sources": [
      {
        "type": "Shop",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": null,
        "amount": null
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8051-BHEcqWNU.webp"
  },
  {
    "id": 8052,
    "name": "Sugar",
    "rarity": "W",
    "regions": [],
    "sources": [
      {
        "type": "Shop",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": null,
        "amount": null
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8052-D0DN1E79.webp"
  },
  {
    "id": 8053,
    "name": "Salt",
    "rarity": "W",
    "regions": [],
    "sources": [
      {
        "type": "Shop",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": null,
        "amount": null
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8053-BD-diywe.webp"
  },
  {
    "id": 8054,
    "name": "Woodfruit Powder",
    "rarity": "W",
    "regions": [],
    "sources": [
      {
        "type": "Shop",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": null,
        "amount": null
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8054-Ckzc11B0.webp"
  },
  {
    "id": 8101,
    "name": "Green Grains",
    "rarity": "W",
    "regions": [
      "Verdantglade",
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 1.5
      },
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Large Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 2.5
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8101-IvWxuRoC.webp"
  },
  {
    "id": 8102,
    "name": "Mushroom",
    "rarity": "W",
    "regions": [
      "Cinder Ridge"
    ],
    "sources": [
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 1.5
      },
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Large Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 2.5
      },
      {
        "type": "Monster",
        "monsters": [
          "Shroomon"
        ],
        "node": null,
        "nodeRarity": null,
        "dropChance": 50,
        "chance": 100,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8102-B9DJGzZx.webp"
  },
  {
    "id": 8104,
    "name": "Mustard Greens",
    "rarity": "W",
    "regions": [
      "Loong Haven"
    ],
    "sources": [
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 1.5
      },
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Large Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 2.5
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8104-DwiEMtc3.webp"
  },
  {
    "id": 8105,
    "name": "Amber Resin",
    "rarity": "W",
    "regions": [
      "Aethyris"
    ],
    "sources": [
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 1.5
      },
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Large Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 2.5
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8105-DXUvC3BP.png"
  },
  {
    "id": 8120,
    "name": "Flour",
    "rarity": "W",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 11.1,
        "amount": 8
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8120-NQheY3tK.webp"
  },
  {
    "id": 8121,
    "name": "Honey",
    "rarity": "R",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 16.7,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8121-B0Xzw3IB.webp"
  },
  {
    "id": 8122,
    "name": "Multiflora Honey",
    "rarity": "SR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 7.4,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8121-B0Xzw3IB.webp"
  },
  {
    "id": 8123,
    "name": "Royal Jelly",
    "rarity": "SSR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 1.9,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8121-B0Xzw3IB.webp"
  },
  {
    "id": 8124,
    "name": "Potato",
    "rarity": "W",
    "regions": [
      "Verdantglade"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Potato",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 70,
        "amount": 4
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 11.1,
        "amount": 8
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8124-CmjJum72.png"
  },
  {
    "id": 8125,
    "name": "Sweet Potato",
    "rarity": "R",
    "regions": [
      "Verdantglade"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Potato",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 30,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 16.7,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8124-CmjJum72.png"
  },
  {
    "id": 8126,
    "name": "Rounberry",
    "rarity": "R",
    "regions": [
      "Verdantglade"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Rounberry",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 16.7,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8126-D9er6JmF.webp"
  },
  {
    "id": 8127,
    "name": "Plump Rounberry",
    "rarity": "SR",
    "regions": [
      "Verdantglade"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Rounberry",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 7.4,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8126-D9er6JmF.webp"
  },
  {
    "id": 8128,
    "name": "Blue Bird Egg",
    "rarity": "SR",
    "regions": [
      "Verdantglade"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Blue Bird Egg",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 7.4,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8128-DS1T3Jdj.png"
  },
  {
    "id": 8129,
    "name": "Cobalt Bird Egg",
    "rarity": "SSR",
    "regions": [
      "Verdantglade"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Blue Bird Egg",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 1.9,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8128-DS1T3Jdj.png"
  },
  {
    "id": 8130,
    "name": "White Truffle",
    "rarity": "SSR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 1.9,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8130-CQBj2jnI.webp"
  },
  {
    "id": 8140,
    "name": "Butter",
    "rarity": "R",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 14.8,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8140-DfuR1N-P.webp"
  },
  {
    "id": 8141,
    "name": "Salted Butter",
    "rarity": "SR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 6.6,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8140-DfuR1N-P.webp"
  },
  {
    "id": 8142,
    "name": "Skimmed Butter",
    "rarity": "SSR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 1.6,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8140-DfuR1N-P.webp"
  },
  {
    "id": 8143,
    "name": "Curry",
    "rarity": "R",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 14.8,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8143-9kvGLird.webp"
  },
  {
    "id": 8144,
    "name": "Fragrant Curry",
    "rarity": "SR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 6.6,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8143-9kvGLird.webp"
  },
  {
    "id": 8145,
    "name": "Prickle Pear",
    "rarity": "W",
    "regions": [
      "Cinder Ridge"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Prickle Pear",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 70,
        "amount": 4
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 9.8,
        "amount": 8
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8145-BpZHESRU.webp"
  },
  {
    "id": 8146,
    "name": "Thorn Pear",
    "rarity": "R",
    "regions": [
      "Cinder Ridge"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Prickle Pear",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 30,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 14.8,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8145-BpZHESRU.webp"
  },
  {
    "id": 8147,
    "name": "Chestnut",
    "rarity": "R",
    "regions": [
      "Cinder Ridge"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Chestnut",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 14.8,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8147-BP0RfukZ.png"
  },
  {
    "id": 8148,
    "name": "Ferrous Chestnut",
    "rarity": "SR",
    "regions": [
      "Cinder Ridge"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Chestnut",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 6.6,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8147-BP0RfukZ.png"
  },
  {
    "id": 8149,
    "name": "Oasis Star",
    "rarity": "SR",
    "regions": [
      "Cinder Ridge"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Oasis Star",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 6.6,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8149-LEbuF4JQ.webp"
  },
  {
    "id": 8150,
    "name": "Oasis Nova",
    "rarity": "SSR",
    "regions": [
      "Cinder Ridge"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Oasis Star",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 1.6,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8149-LEbuF4JQ.webp"
  },
  {
    "id": 8151,
    "name": "Camel Milk",
    "rarity": "SSR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 1.6,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8151-Cizc68a2.webp"
  },
  {
    "id": 8160,
    "name": "Miso",
    "rarity": "R",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8160-DGVndfH9.webp"
  },
  {
    "id": 8161,
    "name": "Spicy Miso",
    "rarity": "SR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8160-DGVndfH9.webp"
  },
  {
    "id": 8162,
    "name": "Aqua Dancer",
    "rarity": "W",
    "regions": [
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Aqua Dancer",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 70,
        "amount": 4
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 12.8,
        "amount": 8
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8162-3bMRYETZ.png"
  },
  {
    "id": 8163,
    "name": "Dancing Leaf",
    "rarity": "R",
    "regions": [
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Aqua Dancer",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 30,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8162-3bMRYETZ.png"
  },
  {
    "id": 8164,
    "name": "Petal Fish",
    "rarity": "R",
    "regions": [
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Petal Fish",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8164-atD9lieB.webp"
  },
  {
    "id": 8165,
    "name": "Fresh Petal Fish",
    "rarity": "SR",
    "regions": [
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Petal Fish",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8164-atD9lieB.webp"
  },
  {
    "id": 8166,
    "name": "Octopus",
    "rarity": "SR",
    "regions": [
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Octopus",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8166-DZpSbh1v.webp"
  },
  {
    "id": 8167,
    "name": "Tidal Octopus",
    "rarity": "SSR",
    "regions": [
      "Aqualis"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Octopus",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 2.1,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8166-DZpSbh1v.webp"
  },
  {
    "id": 8168,
    "name": "Azure Lobster",
    "rarity": "SSR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 2.1,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8168-C5hNa_s9.webp"
  },
  {
    "id": 8180,
    "name": "Chili Pepper",
    "rarity": "R",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8180-HmmfWWXu.webp"
  },
  {
    "id": 8181,
    "name": "Devil's Chili",
    "rarity": "SR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8180-HmmfWWXu.webp"
  },
  {
    "id": 8182,
    "name": "Beans",
    "rarity": "W",
    "regions": [
      "Loong Haven"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Beans",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 70,
        "amount": 4
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 12.8,
        "amount": 8
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8182-1WodVlNC.webp"
  },
  {
    "id": 8183,
    "name": "Crunchy Beans",
    "rarity": "R",
    "regions": [
      "Loong Haven"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Beans",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 30,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8182-1WodVlNC.webp"
  },
  {
    "id": 8184,
    "name": "Bamboo Shoot",
    "rarity": "R",
    "regions": [
      "Loong Haven"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Bamboo Shoot",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8184-CX7lVdAl.webp"
  },
  {
    "id": 8185,
    "name": "Prime Bamboo Shoot",
    "rarity": "SR",
    "regions": [
      "Loong Haven"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Bamboo Shoot",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8184-CX7lVdAl.webp"
  },
  {
    "id": 8186,
    "name": "Giant Claws",
    "rarity": "SR",
    "regions": [
      "Loong Haven"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Giant Claws",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8186-CnGY3oIW.webp"
  },
  {
    "id": 8187,
    "name": "Archclaw Crab",
    "rarity": "SSR",
    "regions": [
      "Loong Haven"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Giant Claws",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 2.1,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8186-CnGY3oIW.webp"
  },
  {
    "id": 8188,
    "name": "Golden Ganoderma",
    "rarity": "SSR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 2.1,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8188-sa7CtsF9.webp"
  },
  {
    "id": 8200,
    "name": "Electro Oil",
    "rarity": "R",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8200-3Jryp7_d.png"
  },
  {
    "id": 8201,
    "name": "Pure Electro Oil",
    "rarity": "SR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8200-3Jryp7_d.png"
  },
  {
    "id": 8202,
    "name": "Orchid Spore",
    "rarity": "W",
    "regions": [
      "Aethyris"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Orchid Spore",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 70,
        "amount": 4
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 12.8,
        "amount": 8
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8202-JK2dLvfe.webp"
  },
  {
    "id": 8203,
    "name": "Starlit Orchid Spore",
    "rarity": "R",
    "regions": [
      "Aethyris"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Orchid Spore",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 30,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8202-JK2dLvfe.webp"
  },
  {
    "id": 8204,
    "name": "Cloud Conch Fillets",
    "rarity": "R",
    "regions": [
      "Aethyris"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Cloud Conch Fillets",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8204-DlqeP6Gg.webp"
  },
  {
    "id": 8205,
    "name": "Anemo Conch Fillets",
    "rarity": "SR",
    "regions": [
      "Aethyris"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Cloud Conch Fillets",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8204-DlqeP6Gg.webp"
  },
  {
    "id": 8206,
    "name": "Solberry",
    "rarity": "SR",
    "regions": [
      "Aethyris"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Solberry",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8206-DC22eGX5.webp"
  },
  {
    "id": 8207,
    "name": "Golden Solberry",
    "rarity": "SSR",
    "regions": [
      "Aethyris"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Solberry",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 2.1,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8206-DC22eGX5.webp"
  },
  {
    "id": 8208,
    "name": "Auroral Tear",
    "rarity": "SSR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 2.1,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8208-BXeBpRJL.webp"
  },
  {
    "id": 8055,
    "name": "Paradise Milk",
    "rarity": "W",
    "regions": [],
    "sources": [
      {
        "type": "Shop",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": null,
        "amount": null
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8055-C0utmA9T.webp"
  },
  {
    "id": 8106,
    "name": "Corn",
    "rarity": "W",
    "regions": [
      "Harpadia"
    ],
    "sources": [
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 1.5
      },
      {
        "type": "Harvest",
        "monsters": null,
        "node": "Large Harvest Point",
        "nodeRarity": null,
        "dropChance": null,
        "chance": 100,
        "amount": 2.5
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8106-D5ioxKAh.webp"
  },
  {
    "id": 8220,
    "name": "Rich Cocoa Butter",
    "rarity": "R",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8220-CpZOOSwz.webp"
  },
  {
    "id": 8221,
    "name": "Fragrant Cocoa Butter",
    "rarity": "SR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8220-CpZOOSwz.webp"
  },
  {
    "id": 8222,
    "name": "Pumpkin",
    "rarity": "W",
    "regions": [
      "Harpadia"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Pumpkin",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 70,
        "amount": 4
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 12.8,
        "amount": 8
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8222-pUH-dz4h.webp"
  },
  {
    "id": 8223,
    "name": "Giant Pumpkin",
    "rarity": "R",
    "regions": [
      "Harpadia"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Pumpkin",
        "nodeRarity": "W",
        "dropChance": null,
        "chance": 30,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8222-pUH-dz4h.webp"
  },
  {
    "id": 8224,
    "name": "Bounceberry",
    "rarity": "R",
    "regions": [
      "Harpadia"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Bounceberry",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 19.1,
        "amount": 4
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8224-CpYpjWIv.webp"
  },
  {
    "id": 8225,
    "name": "Bounceberry",
    "rarity": "SR",
    "regions": [
      "Harpadia"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Bounceberry",
        "nodeRarity": "R",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8224-CpYpjWIv.webp"
  },
  {
    "id": 8226,
    "name": "Crystal Pineapple",
    "rarity": "SR",
    "regions": [
      "Harpadia"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Crystal Pineapple",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 70,
        "amount": 2
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 8.5,
        "amount": 2
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8226-C18IJhgK.webp"
  },
  {
    "id": 8227,
    "name": "Sunlit Crystal Pineapple",
    "rarity": "SSR",
    "regions": [
      "Harpadia"
    ],
    "sources": [
      {
        "type": "Gathering",
        "monsters": null,
        "node": "Crystal Pineapple",
        "nodeRarity": "SR",
        "dropChance": null,
        "chance": 30,
        "amount": 1
      },
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 2.1,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8226-C18IJhgK.webp"
  },
  {
    "id": 8228,
    "name": "Starstream Fruit",
    "rarity": "SSR",
    "regions": [],
    "sources": [
      {
        "type": "Commissions",
        "monsters": null,
        "node": null,
        "nodeRarity": null,
        "dropChance": null,
        "chance": 2.1,
        "amount": 1
      }
    ],
    "image": "https://swordxstaff-compass.com/assets/ingredient-8228-Bhtb4F35.webp"
  }
];

export const COOKBOOK_RECIPES: Record<number, DishRecipeMeta> = {
  "7500": {
    "makes": 50,
    "mats": [
      [
        8050,
        2
      ],
      [
        8101,
        4
      ]
    ],
    "heal": [
      8,
      1000
    ]
  },
  "7501": {
    "makes": 50,
    "mats": [
      [
        8051,
        2
      ],
      [
        8102,
        4
      ]
    ],
    "heal": [
      8,
      5000
    ]
  },
  "7502": {
    "makes": 50,
    "mats": [
      [
        8052,
        2
      ],
      [
        8101,
        4
      ]
    ],
    "heal": [
      8,
      15000
    ]
  },
  "7503": {
    "makes": 50,
    "mats": [
      [
        8053,
        2
      ],
      [
        8104,
        4
      ]
    ],
    "heal": [
      8,
      45000
    ]
  },
  "7504": {
    "makes": 50,
    "mats": [
      [
        8054,
        2
      ],
      [
        8105,
        4
      ]
    ],
    "heal": [
      8,
      135000
    ]
  },
  "7505": {
    "makes": 50,
    "mats": [
      [
        8055,
        2
      ],
      [
        8106,
        4
      ]
    ],
    "heal": [
      8,
      400000
    ]
  },
  "7506": {
    "makes": 50,
    "mats": [
      [
        8056,
        2
      ],
      [
        8107,
        4
      ]
    ],
    "heal": [
      8,
      1200000
    ]
  },
  "7507": {
    "makes": 50,
    "mats": [
      [
        8057,
        2
      ],
      [
        8108,
        4
      ]
    ],
    "heal": [
      8,
      3600000
    ]
  },
  "7520": {
    "makes": 1,
    "mats": []
  },
  "7521": {
    "makes": 1,
    "mats": []
  },
  "7522": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8010,
        10
      ],
      [
        8050,
        2
      ],
      [
        8101,
        2
      ]
    ],
    "recipe": 7022
  },
  "7523": {
    "makes": 1,
    "mats": [
      [
        8002,
        2
      ],
      [
        8011,
        10
      ],
      [
        8050,
        3
      ]
    ],
    "recipe": 7023
  },
  "7524": {
    "makes": 1,
    "mats": [
      [
        8126,
        10
      ],
      [
        43001,
        2
      ]
    ],
    "recipe": 7024
  },
  "7526": {
    "makes": 1,
    "mats": []
  },
  "7527": {
    "makes": 1,
    "mats": []
  },
  "7550": {
    "makes": 1,
    "mats": [
      [
        8050,
        1
      ],
      [
        8120,
        10
      ]
    ]
  },
  "7551": {
    "makes": 1,
    "mats": [
      [
        8101,
        2
      ],
      [
        8124,
        10
      ]
    ],
    "recipe": 7051
  },
  "7552": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8124,
        10
      ]
    ],
    "recipe": 7052
  },
  "7553": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8101,
        2
      ],
      [
        8120,
        10
      ]
    ],
    "recipe": 7053
  },
  "7554": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8121,
        10
      ]
    ],
    "recipe": 7054
  },
  "7555": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8125,
        10
      ]
    ],
    "recipe": 7055
  },
  "7556": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8126,
        10
      ]
    ],
    "recipe": 7056
  },
  "7557": {
    "makes": 1,
    "mats": [
      [
        8050,
        2
      ],
      [
        8126,
        10
      ]
    ],
    "recipe": 7057
  },
  "7558": {
    "makes": 1,
    "mats": [
      [
        8101,
        2
      ],
      [
        8122,
        7
      ],
      [
        8128,
        3
      ]
    ],
    "recipe": 7058
  },
  "7559": {
    "makes": 1,
    "mats": [
      [
        8101,
        2
      ],
      [
        8127,
        3
      ],
      [
        8128,
        7
      ]
    ],
    "recipe": 7059
  },
  "7560": {
    "makes": 1,
    "mats": [
      [
        8003,
        1
      ],
      [
        8129,
        4
      ],
      [
        8130,
        6
      ]
    ],
    "recipe": 7060
  },
  "7561": {
    "makes": 1,
    "mats": [
      [
        8003,
        1
      ],
      [
        8101,
        2
      ],
      [
        8123,
        4
      ],
      [
        8130,
        16
      ]
    ],
    "recipe": 7061
  },
  "7600": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8102,
        2
      ],
      [
        8124,
        10
      ]
    ],
    "recipe": 7100
  },
  "7601": {
    "makes": 1,
    "mats": [
      [
        8050,
        1
      ],
      [
        8102,
        2
      ],
      [
        8145,
        10
      ]
    ],
    "recipe": 7101
  },
  "7602": {
    "makes": 1,
    "mats": [
      [
        8050,
        1
      ],
      [
        8145,
        10
      ]
    ],
    "recipe": 7102
  },
  "7603": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8051,
        1
      ],
      [
        8145,
        10
      ]
    ],
    "recipe": 7103
  },
  "7604": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8143,
        5
      ],
      [
        8146,
        5
      ]
    ],
    "recipe": 7104
  },
  "7605": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8125,
        5
      ],
      [
        8143,
        5
      ]
    ],
    "recipe": 7105
  },
  "7606": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8051,
        2
      ],
      [
        8147,
        10
      ]
    ],
    "recipe": 7106
  },
  "7607": {
    "makes": 1,
    "mats": [
      [
        8140,
        5
      ],
      [
        8147,
        5
      ]
    ],
    "recipe": 7107
  },
  "7608": {
    "makes": 1,
    "mats": [
      [
        8141,
        4
      ],
      [
        8148,
        3
      ],
      [
        8149,
        3
      ]
    ],
    "recipe": 7108
  },
  "7609": {
    "makes": 1,
    "mats": [
      [
        8002,
        2
      ],
      [
        8144,
        4
      ],
      [
        8148,
        3
      ],
      [
        8149,
        3
      ]
    ],
    "recipe": 7109
  },
  "7610": {
    "makes": 1,
    "mats": [
      [
        8123,
        2
      ],
      [
        8150,
        2
      ],
      [
        8151,
        8
      ]
    ],
    "recipe": 7110
  },
  "7611": {
    "makes": 1,
    "mats": [
      [
        8102,
        2
      ],
      [
        8129,
        2
      ],
      [
        8142,
        2
      ],
      [
        8151,
        16
      ]
    ],
    "recipe": 7111
  },
  "7650": {
    "makes": 1,
    "mats": [
      [
        8050,
        1
      ],
      [
        8162,
        10
      ]
    ],
    "recipe": 7150
  },
  "7651": {
    "makes": 1,
    "mats": [
      [
        8101,
        2
      ],
      [
        8162,
        10
      ]
    ],
    "recipe": 7151
  },
  "7652": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8162,
        10
      ]
    ],
    "recipe": 7152
  },
  "7654": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8160,
        5
      ],
      [
        8164,
        5
      ]
    ],
    "recipe": 7154
  },
  "7655": {
    "makes": 1,
    "mats": [
      [
        8160,
        2
      ],
      [
        8163,
        5
      ],
      [
        8164,
        3
      ]
    ],
    "recipe": 7155
  },
  "7656": {
    "makes": 1,
    "mats": [
      [
        8146,
        5
      ],
      [
        8163,
        2
      ],
      [
        8164,
        3
      ]
    ],
    "recipe": 7156
  },
  "7658": {
    "makes": 1,
    "mats": [
      [
        8127,
        2
      ],
      [
        8161,
        3
      ],
      [
        8166,
        5
      ]
    ],
    "recipe": 7158
  },
  "7659": {
    "makes": 1,
    "mats": [
      [
        8161,
        2
      ],
      [
        8165,
        5
      ],
      [
        8166,
        3
      ]
    ],
    "recipe": 7159
  },
  "7660": {
    "makes": 1,
    "mats": [
      [
        8050,
        4
      ],
      [
        8167,
        2
      ],
      [
        8168,
        8
      ]
    ],
    "recipe": 7160
  },
  "7661": {
    "makes": 1,
    "mats": [
      [
        8052,
        4
      ],
      [
        8142,
        2
      ],
      [
        8150,
        2
      ],
      [
        8168,
        16
      ]
    ],
    "recipe": 7161
  },
  "7700": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8053,
        1
      ],
      [
        8182,
        10
      ]
    ],
    "recipe": 7200
  },
  "7701": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8182,
        10
      ]
    ],
    "recipe": 7201
  },
  "7702": {
    "makes": 1,
    "mats": [
      [
        8053,
        1
      ],
      [
        8182,
        10
      ]
    ],
    "recipe": 7202
  },
  "7703": {
    "makes": 1,
    "mats": [
      [
        8053,
        1
      ],
      [
        8120,
        5
      ],
      [
        8162,
        5
      ]
    ],
    "recipe": 7203
  },
  "7704": {
    "makes": 1,
    "mats": [
      [
        8121,
        5
      ],
      [
        8183,
        5
      ]
    ],
    "recipe": 7204
  },
  "7705": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8052,
        2
      ],
      [
        8183,
        10
      ]
    ],
    "recipe": 7205
  },
  "7706": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8184,
        10
      ]
    ],
    "recipe": 7206
  },
  "7707": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8180,
        10
      ]
    ],
    "recipe": 7207
  },
  "7708": {
    "makes": 1,
    "mats": [
      [
        8002,
        2
      ],
      [
        8181,
        5
      ],
      [
        8186,
        5
      ]
    ],
    "recipe": 7208
  },
  "7709": {
    "makes": 1,
    "mats": [
      [
        8002,
        2
      ],
      [
        8185,
        5
      ],
      [
        8186,
        5
      ]
    ],
    "recipe": 7209
  },
  "7710": {
    "makes": 1,
    "mats": [
      [
        8003,
        1
      ],
      [
        8187,
        4
      ],
      [
        8188,
        6
      ]
    ],
    "recipe": 7210
  },
  "7711": {
    "makes": 1,
    "mats": [
      [
        8003,
        1
      ],
      [
        8104,
        2
      ],
      [
        8167,
        4
      ],
      [
        8188,
        16
      ]
    ],
    "recipe": 7211
  },
  "7750": {
    "makes": 1,
    "mats": [
      [
        8105,
        2
      ],
      [
        8162,
        3
      ],
      [
        8202,
        7
      ]
    ],
    "recipe": 7250
  },
  "7751": {
    "makes": 1,
    "mats": [
      [
        8104,
        2
      ],
      [
        8120,
        2
      ],
      [
        8202,
        8
      ]
    ],
    "recipe": 7251
  },
  "7752": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8145,
        10
      ]
    ],
    "recipe": 7252
  },
  "7753": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8182,
        3
      ],
      [
        8202,
        7
      ]
    ],
    "recipe": 7253
  },
  "7754": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8184,
        2
      ],
      [
        8204,
        8
      ]
    ],
    "recipe": 7254
  },
  "7755": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8200,
        5
      ],
      [
        8203,
        5
      ]
    ],
    "recipe": 7255
  },
  "7756": {
    "makes": 1,
    "mats": [
      [
        8180,
        2
      ],
      [
        8200,
        4
      ],
      [
        8204,
        4
      ]
    ],
    "recipe": 7256
  },
  "7757": {
    "makes": 1,
    "mats": [
      [
        8126,
        1
      ],
      [
        8140,
        2
      ],
      [
        8203,
        7
      ]
    ],
    "recipe": 7257
  },
  "7758": {
    "makes": 1,
    "mats": [
      [
        8201,
        2
      ],
      [
        8205,
        6
      ],
      [
        8206,
        2
      ]
    ],
    "recipe": 7258
  },
  "7759": {
    "makes": 1,
    "mats": [
      [
        8122,
        1
      ],
      [
        8201,
        2
      ],
      [
        8206,
        7
      ]
    ],
    "recipe": 7259
  },
  "7760": {
    "makes": 1,
    "mats": [
      [
        8151,
        1
      ],
      [
        8207,
        3
      ],
      [
        8208,
        6
      ]
    ],
    "recipe": 7260
  },
  "7761": {
    "makes": 1,
    "mats": [
      [
        8120,
        4
      ],
      [
        8129,
        4
      ],
      [
        8207,
        4
      ],
      [
        8208,
        12
      ]
    ],
    "recipe": 7261
  },
  "7800": {
    "makes": 1,
    "mats": [
      [
        8052,
        2
      ],
      [
        8162,
        4
      ],
      [
        8202,
        6
      ]
    ],
    "recipe": 7300
  },
  "7801": {
    "makes": 1,
    "mats": [
      [
        8182,
        2
      ],
      [
        8222,
        8
      ]
    ],
    "recipe": 7301
  },
  "7802": {
    "makes": 1,
    "mats": [
      [
        8055,
        2
      ],
      [
        8222,
        10
      ]
    ],
    "recipe": 7302
  },
  "7803": {
    "makes": 1,
    "mats": [
      [
        8052,
        2
      ],
      [
        8105,
        2
      ],
      [
        8145,
        10
      ]
    ],
    "recipe": 7303
  },
  "7804": {
    "makes": 1,
    "mats": [
      [
        8203,
        2
      ],
      [
        8220,
        8
      ]
    ],
    "recipe": 7304
  },
  "7805": {
    "makes": 1,
    "mats": [
      [
        8050,
        2
      ],
      [
        8052,
        2
      ],
      [
        8224,
        10
      ]
    ],
    "recipe": 7305
  },
  "7806": {
    "makes": 1,
    "mats": [
      [
        8105,
        2
      ],
      [
        8121,
        2
      ],
      [
        8223,
        8
      ]
    ],
    "recipe": 7306
  },
  "7807": {
    "makes": 1,
    "mats": [
      [
        8140,
        2
      ],
      [
        8220,
        2
      ],
      [
        8224,
        6
      ]
    ],
    "recipe": 7307
  },
  "7808": {
    "makes": 1,
    "mats": [
      [
        8141,
        2
      ],
      [
        8221,
        4
      ],
      [
        8226,
        4
      ]
    ],
    "recipe": 7308
  },
  "7809": {
    "makes": 1,
    "mats": [
      [
        8002,
        2
      ],
      [
        8205,
        2
      ],
      [
        8225,
        4
      ],
      [
        8226,
        4
      ]
    ],
    "recipe": 7309
  },
  "7810": {
    "makes": 1,
    "mats": [
      [
        8207,
        2
      ],
      [
        8227,
        4
      ],
      [
        8228,
        4
      ]
    ],
    "recipe": 7310
  },
  "7811": {
    "makes": 1,
    "mats": [
      [
        8055,
        4
      ],
      [
        8130,
        4
      ],
      [
        8227,
        4
      ],
      [
        8228,
        12
      ]
    ],
    "recipe": 7311
  },
  "7850": {
    "makes": 1,
    "mats": [
      [
        8056,
        2
      ],
      [
        8145,
        4
      ],
      [
        8242,
        6
      ]
    ],
    "recipe": 7350
  },
  "7851": {
    "makes": 1,
    "mats": [
      [
        8056,
        2
      ],
      [
        8107,
        4
      ],
      [
        8242,
        10
      ]
    ],
    "recipe": 7351
  },
  "7852": {
    "makes": 1,
    "mats": [
      [
        8056,
        2
      ],
      [
        8107,
        4
      ],
      [
        8202,
        10
      ]
    ],
    "recipe": 7352
  },
  "7853": {
    "makes": 1,
    "mats": [
      [
        8056,
        2
      ],
      [
        8124,
        4
      ],
      [
        8242,
        6
      ]
    ],
    "recipe": 7353
  },
  "7854": {
    "makes": 1,
    "mats": [
      [
        8240,
        2
      ],
      [
        8244,
        8
      ]
    ],
    "recipe": 7354
  },
  "7855": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8180,
        5
      ],
      [
        8240,
        5
      ]
    ],
    "recipe": 7355
  },
  "7856": {
    "makes": 1,
    "mats": [
      [
        8140,
        3
      ],
      [
        8244,
        7
      ]
    ],
    "recipe": 7356
  },
  "7857": {
    "makes": 1,
    "mats": [
      [
        8243,
        7
      ],
      [
        8244,
        3
      ]
    ],
    "recipe": 7357
  },
  "7858": {
    "makes": 1,
    "mats": [
      [
        8106,
        4
      ],
      [
        8241,
        5
      ],
      [
        8245,
        5
      ]
    ],
    "recipe": 7358
  },
  "7859": {
    "makes": 1,
    "mats": [
      [
        8056,
        2
      ],
      [
        8120,
        2
      ],
      [
        8246,
        10
      ]
    ],
    "recipe": 7359
  },
  "7860": {
    "makes": 1,
    "mats": [
      [
        8151,
        2
      ],
      [
        8247,
        4
      ],
      [
        8248,
        4
      ]
    ],
    "recipe": 7360
  },
  "7861": {
    "makes": 1,
    "mats": [
      [
        8150,
        2
      ],
      [
        8208,
        2
      ],
      [
        8247,
        6
      ],
      [
        8248,
        10
      ]
    ],
    "recipe": 7361
  },
  "7900": {
    "makes": 1,
    "mats": [
      [
        8056,
        1
      ],
      [
        8108,
        2
      ],
      [
        8242,
        10
      ]
    ],
    "recipe": 7400
  },
  "7901": {
    "makes": 1,
    "mats": [
      [
        8107,
        2
      ],
      [
        8108,
        2
      ],
      [
        8262,
        10
      ]
    ],
    "recipe": 7401
  },
  "7902": {
    "makes": 1,
    "mats": [
      [
        8000,
        3
      ],
      [
        8108,
        2
      ],
      [
        8262,
        10
      ]
    ],
    "recipe": 7402
  },
  "7903": {
    "makes": 1,
    "mats": [
      [
        8057,
        1
      ],
      [
        8262,
        10
      ]
    ],
    "recipe": 7403
  },
  "7904": {
    "makes": 1,
    "mats": [
      [
        8057,
        2
      ],
      [
        8260,
        10
      ]
    ],
    "recipe": 7404
  },
  "7905": {
    "makes": 1,
    "mats": [
      [
        8108,
        2
      ],
      [
        8260,
        2
      ],
      [
        8264,
        8
      ]
    ],
    "recipe": 7405
  },
  "7906": {
    "makes": 1,
    "mats": [
      [
        8001,
        2
      ],
      [
        8263,
        10
      ]
    ],
    "recipe": 7406
  },
  "7907": {
    "makes": 1,
    "mats": [
      [
        8057,
        2
      ],
      [
        8204,
        7
      ],
      [
        8260,
        3
      ]
    ],
    "recipe": 7407
  },
  "7908": {
    "makes": 1,
    "mats": [
      [
        8002,
        2
      ],
      [
        8261,
        5
      ],
      [
        8266,
        5
      ]
    ],
    "recipe": 7408
  },
  "7909": {
    "makes": 1,
    "mats": [
      [
        8261,
        1
      ],
      [
        8265,
        7
      ],
      [
        8266,
        2
      ]
    ],
    "recipe": 7409
  },
  "7910": {
    "makes": 1,
    "mats": [
      [
        8228,
        2
      ],
      [
        8267,
        4
      ],
      [
        8268,
        4
      ]
    ],
    "recipe": 7410
  },
  "7911": {
    "makes": 1,
    "mats": [
      [
        8207,
        2
      ],
      [
        8248,
        2
      ],
      [
        8267,
        8
      ],
      [
        8268,
        8
      ]
    ],
    "recipe": 7411
  }
};

export const COOKBOOK_MATERIAL_NAMES: Record<number, string> = {
  "7022": "Recipe: Wonder Skewers",
  "7023": "Recipe: Wonder Hotpot",
  "7024": "DNTqianxiaojie_0525227",
  "7051": "Recipe: Cheerful Greens",
  "7052": "Recipe: Stewed Meat and Potatoes",
  "7053": "Recipe: Meat & Veggie Pot",
  "7054": "Recipe: Honeyed Roast",
  "7055": "Recipe: Kanstein Burger",
  "7056": "Recipe: Sweet 'n' Sour Meat",
  "7057": "Recipe: Rounberry Wine",
  "7058": "Recipe: Sunshine Scramble",
  "7059": "Recipe: Rounberry Cake",
  "7060": "Recipe: Royal Meat Pizza",
  "7061": "Recipe: Truffle Cake",
  "7100": "Recipe: Mushroom & Meat Skewers",
  "7101": "Recipe: Mushroom Soup",
  "7102": "Recipe: Prickly Refresher",
  "7103": "Recipe: Classic Steak",
  "7104": "Recipe: Fruit-Glazed Stew",
  "7105": "Recipe: Tagine Pot Stew",
  "7106": "Recipe: Roast Meat with Chestnuts",
  "7107": "Recipe: Toasted Sweet Nut",
  "7108": "Recipe: Solar Halo",
  "7109": "Recipe: Curry Feast",
  "7110": "Recipe: Dance of Transcendence",
  "7111": "Recipe: Moonlight Delight",
  "7150": "Recipe: Ocean Greens",
  "7151": "Recipe: Verdant Sushi",
  "7152": "Recipe: Oden",
  "7154": "Recipe: Classic Ramen Bowl",
  "7155": "Recipe: Ocean's Bounty Platter",
  "7156": "Recipe: Fish Tempura",
  "7158": "Recipe: Classic Takoyaki",
  "7159": "Recipe: Lucky Sashimi",
  "7160": "Recipe: Ocean Gem Sashimi",
  "7161": "Recipe: Buttery Lobster Bake",
  "7200": "Recipe: Grilled Flatbread",
  "7201": "Recipe: Braised Meat and Beans",
  "7202": "Recipe: Brined Tofu",
  "7203": "Recipe: Emerald Noodles",
  "7204": "Recipe: Honeyed Bean Cake",
  "7205": "Recipe: Soy-Braised Meat",
  "7206": "Recipe: Braised Meat & Tender Bamboo",
  "7207": "Recipe: Braised Meatballs",
  "7208": "Recipe: Victory Feast",
  "7209": "Recipe: Crispy Gold",
  "7210": "Recipe: Surf & Turf Hotpot",
  "7211": "Recipe: Golden Dumplings",
  "7250": "Recipe: Starlit Greens",
  "7251": "Recipe: Cloud Sauté",
  "7252": "Recipe: Fruit Soup",
  "7253": "Recipe: Sky Roll",
  "7254": "Recipe: Legion Roast",
  "7255": "Recipe: Floral Meat Roll",
  "7256": "Recipe: Runic Conch Slices",
  "7257": "Recipe: Cloudfruit Tart",
  "7258": "Recipe: Sunny Stew",
  "7259": "Recipe: Caramelized Radiance",
  "7260": "Recipe: Radiant Parfait",
  "7261": "Recipe: Dream Cake",
  "7300": "Recipe: Ocean Jelly Delight",
  "7301": "Recipe: Sweet Sandwich Cookie",
  "7302": "Recipe: Golden Pumpkin Pie",
  "7303": "Recipe: Plush Pudding",
  "7304": "Recipe: Chocolate Lava Bites",
  "7305": "Recipe: Pop Soda",
  "7306": "Recipe: Pumpkin Honey Jelly",
  "7307": "Recipe: Snowcap Float",
  "7308": "Recipe: Crystal Milkshake",
  "7309": "Recipe: Pineapple Hot Dog",
  "7310": "Recipe: Meteor Splash",
  "7311": "Recipe: Starry Mousse",
  "7350": "Recipe: Dragon Fruit Salad",
  "7351": "Recipe: Dragon Fruit Bisque",
  "7352": "Recipe: Vanilla Ice Cream",
  "7353": "Recipe: Sizzling Fruit Jam",
  "7354": "Recipe: Spicy Prawns",
  "7355": "Recipe: Volcano Broth",
  "7356": "Recipe: Golden Shrimp Balls",
  "7357": "Recipe: Dragonfire Grilled Shrimp",
  "7358": "Recipe: Arctic Shrimp Medley",
  "7359": "Recipe: Crystal Fruit Roll",
  "7360": "Recipe: Frostflame Dance",
  "7361": "Recipe: Frostflame Fusion",
  "7400": "Recipe: Apple Tart",
  "7401": "Recipe: Prismo Platter",
  "7402": "Recipe: Diced Fruit Pilaf",
  "7403": "Recipe: Azurite Riceball",
  "7404": "Recipe: Amber Jam Cake",
  "7405": "Recipe: Amber Cucumber Soup",
  "7406": "Recipe: Blue Crystal Drops",
  "7407": "Recipe: Amber Cheese Casserole",
  "7408": "Recipe: Pink Diamond Pork",
  "7409": "Recipe: Pink Diamond Cucumber",
  "7410": "Recipe: Moon Amid Stars",
  "7411": "Recipe: Prismo Medley",
  "8000": "Raw Meat",
  "8001": "Tender Meat",
  "8002": "Prime Meat",
  "8003": "Exquisite Meat",
  "8010": "Wonder Broth Base",
  "8011": "Marvel Broth Base",
  "8050": "Water",
  "8051": "Pepper",
  "8052": "Sugar",
  "8053": "Salt",
  "8054": "Woodfruit Powder",
  "8055": "Paradise Milk",
  "8056": "Cream",
  "8057": "Topaz Cheese",
  "8101": "Green Grains",
  "8102": "Mushroom",
  "8104": "Mustard Greens",
  "8105": "Amber Resin",
  "8106": "Corn",
  "8107": "Shimmering Vanilla",
  "8108": "Crystal Apple",
  "8120": "Flour",
  "8121": "Honey",
  "8122": "Multiflora Honey",
  "8123": "Royal Jelly",
  "8124": "Potato",
  "8125": "Sweet Potato",
  "8126": "Rounberry",
  "8127": "Plump Rounberry",
  "8128": "Blue Bird Egg",
  "8129": "Cobalt Bird Egg",
  "8130": "White Truffle",
  "8140": "Butter",
  "8141": "Salted Butter",
  "8142": "Skimmed Butter",
  "8143": "Curry",
  "8144": "Fragrant Curry",
  "8145": "Prickle Pear",
  "8146": "Thorn Pear",
  "8147": "Chestnut",
  "8148": "Ferrous Chestnut",
  "8149": "Oasis Star",
  "8150": "Oasis Nova",
  "8151": "Camel Milk",
  "8160": "Miso",
  "8161": "Spicy Miso",
  "8162": "Aqua Dancer",
  "8163": "Dancing Leaf",
  "8164": "Petal Fish",
  "8165": "Fresh Petal Fish",
  "8166": "Octopus",
  "8167": "Tidal Octopus",
  "8168": "Azure Lobster",
  "8180": "Chili Pepper",
  "8181": "Devil's Chili",
  "8182": "Beans",
  "8183": "Crunchy Beans",
  "8184": "Bamboo Shoot",
  "8185": "Prime Bamboo Shoot",
  "8186": "Giant Claws",
  "8187": "Archclaw Crab",
  "8188": "Golden Ganoderma",
  "8200": "Electro Oil",
  "8201": "Pure Electro Oil",
  "8202": "Orchid Spore",
  "8203": "Starlit Orchid Spore",
  "8204": "Cloud Conch Fillets",
  "8205": "Anemo Conch Fillets",
  "8206": "Solberry",
  "8207": "Golden Solberry",
  "8208": "Auroral Tear",
  "8220": "Rich Cocoa Butter",
  "8221": "Fragrant Cocoa Butter",
  "8222": "Pumpkin",
  "8223": "Giant Pumpkin",
  "8224": "Bounceberry",
  "8225": "Bounceberry",
  "8226": "Crystal Pineapple",
  "8227": "Sunlit Crystal Pineapple",
  "8228": "Starstream Fruit",
  "8240": "Fiery Fruit Jam",
  "8241": "Inferno Fruit Jam",
  "8242": "Dragon Fruit",
  "8243": "Succulent Dragon Fruit",
  "8244": "Frozen Shrimp",
  "8245": "Deep-Frozen Shrimp",
  "8246": "Cryo Berry",
  "8247": "Azure Cryo Berry",
  "8248": "Frostflame Berry",
  "8261": "Aromatic Amber Sauce",
  "8262": "Azurite Blueberry",
  "8263": "Sweet Azurite Blueberry",
  "8264": "Obsidian Sea Cucumber",
  "8265": "Premium Obsidian Sea Cucumber",
  "8266": "Pink Diamond Fruit",
  "8267": "Radiant Pink Diamond Fruit",
  "43001": "Slime Gel"
};

export const COOKBOOK_MATERIAL_IMAGES: Record<number, string> = {
  "7022": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7023": "https://swordxstaff-compass.com/assets/item-7023-NCzeh5gP.webp",
  "7024": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7051": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7052": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7053": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7054": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7055": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7056": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7057": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7058": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7059": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7060": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7061": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7100": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7101": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7102": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7103": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7104": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7105": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7106": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7107": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7108": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7109": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7110": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7111": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7150": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7151": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7152": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7154": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7155": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7156": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7158": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7159": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7160": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7161": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7200": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7201": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7202": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7203": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7204": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7205": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7206": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7207": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7208": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7209": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7210": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7211": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7250": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7251": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7252": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7253": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7254": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7255": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7256": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7257": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7258": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7259": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7260": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7261": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7300": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7301": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7302": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7303": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7304": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7305": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7306": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7307": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7308": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7309": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7310": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7311": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7350": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7351": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7352": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7353": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7354": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7355": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7356": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7357": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7358": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7359": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7360": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7361": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7400": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7401": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7402": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7403": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7404": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7405": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7406": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7407": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7408": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7409": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7410": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "7411": "https://swordxstaff-compass.com/assets/item-7022-YRU1Ps3a.webp",
  "8000": "https://swordxstaff-compass.com/assets/item-8000-CWC3gNOV.webp",
  "8001": "https://swordxstaff-compass.com/assets/item-8000-CWC3gNOV.webp",
  "8002": "https://swordxstaff-compass.com/assets/item-8002-DWZqQbWw.webp",
  "8003": "https://swordxstaff-compass.com/assets/item-8002-DWZqQbWw.webp",
  "8010": "https://swordxstaff-compass.com/assets/item-8010-DtbND0e6.webp",
  "8011": "https://swordxstaff-compass.com/assets/item-8010-DtbND0e6.webp",
  "8050": "https://swordxstaff-compass.com/assets/item-8050-CVCalUxH.webp",
  "8051": "https://swordxstaff-compass.com/assets/item-8051-CxmYNObH.webp",
  "8052": "https://swordxstaff-compass.com/assets/item-8052-DWXmZK4W.webp",
  "8053": "https://swordxstaff-compass.com/assets/item-8053-Z4Pu09Dm.webp",
  "8054": "https://swordxstaff-compass.com/assets/item-8054-lQA9kzIG.webp",
  "8055": "https://swordxstaff-compass.com/assets/item-8055-DR-DYd4Q.webp",
  "8056": "https://swordxstaff-compass.com/assets/item-8056-D1AZnbi_.webp",
  "8057": "https://swordxstaff-compass.com/assets/item-8057-BK_QJx8A.webp",
  "8101": "https://swordxstaff-compass.com/assets/ingredient-8101-IvWxuRoC.webp",
  "8102": "https://swordxstaff-compass.com/assets/item-8102-BTIs2pvi.webp",
  "8104": "https://swordxstaff-compass.com/assets/ingredient-8104-DwiEMtc3.webp",
  "8105": "https://swordxstaff-compass.com/assets/ingredient-8105-DXUvC3BP.png",
  "8106": "https://swordxstaff-compass.com/assets/ingredient-8106-D5ioxKAh.webp",
  "8107": "https://swordxstaff-compass.com/assets/item-8107-LZ9r3Kxp.webp",
  "8108": "https://swordxstaff-compass.com/assets/item-8108-BzifdAuj.webp",
  "8120": "https://swordxstaff-compass.com/assets/item-8120-BgXpEUaT.webp",
  "8121": "https://swordxstaff-compass.com/assets/item-8121-BZpJw9xX.webp",
  "8122": "https://swordxstaff-compass.com/assets/item-8121-BZpJw9xX.webp",
  "8123": "https://swordxstaff-compass.com/assets/item-8121-BZpJw9xX.webp",
  "8124": "https://swordxstaff-compass.com/assets/item-8124-B-Yg0p0D.webp",
  "8125": "https://swordxstaff-compass.com/assets/item-8124-B-Yg0p0D.webp",
  "8126": "https://swordxstaff-compass.com/assets/item-8126-D7tjDMmD.webp",
  "8127": "https://swordxstaff-compass.com/assets/item-8126-D7tjDMmD.webp",
  "8128": "https://swordxstaff-compass.com/assets/item-8128-BT19I0g-.webp",
  "8129": "https://swordxstaff-compass.com/assets/item-8128-BT19I0g-.webp",
  "8130": "https://swordxstaff-compass.com/assets/item-8130-Be2FquBO.webp",
  "8140": "https://swordxstaff-compass.com/assets/item-8140-CeFEqCbB.webp",
  "8141": "https://swordxstaff-compass.com/assets/item-8140-CeFEqCbB.webp",
  "8142": "https://swordxstaff-compass.com/assets/item-8140-CeFEqCbB.webp",
  "8143": "https://swordxstaff-compass.com/assets/item-8143-CwmaTucL.webp",
  "8144": "https://swordxstaff-compass.com/assets/item-8143-CwmaTucL.webp",
  "8145": "https://swordxstaff-compass.com/assets/item-8145-B18lt3tY.webp",
  "8146": "https://swordxstaff-compass.com/assets/item-8145-B18lt3tY.webp",
  "8147": "https://swordxstaff-compass.com/assets/item-8147-CCyDAYS5.webp",
  "8148": "https://swordxstaff-compass.com/assets/item-8147-CCyDAYS5.webp",
  "8149": "https://swordxstaff-compass.com/assets/item-8149-DoUEJeQL.webp",
  "8150": "https://swordxstaff-compass.com/assets/item-8149-DoUEJeQL.webp",
  "8151": "https://swordxstaff-compass.com/assets/item-8151-BHikMN_Y.webp",
  "8160": "https://swordxstaff-compass.com/assets/item-8160-CKwzqDFA.webp",
  "8161": "https://swordxstaff-compass.com/assets/item-8160-CKwzqDFA.webp",
  "8162": "https://swordxstaff-compass.com/assets/item-8162-Bx60QwWi.webp",
  "8163": "https://swordxstaff-compass.com/assets/item-8162-Bx60QwWi.webp",
  "8164": "https://swordxstaff-compass.com/assets/item-8164-D_LP61X3.webp",
  "8165": "https://swordxstaff-compass.com/assets/item-8164-D_LP61X3.webp",
  "8166": "https://swordxstaff-compass.com/assets/item-8166-eUp8XZX8.webp",
  "8167": "https://swordxstaff-compass.com/assets/item-8166-eUp8XZX8.webp",
  "8168": "https://swordxstaff-compass.com/assets/item-8168-CCR85tVV.webp",
  "8180": "https://swordxstaff-compass.com/assets/item-8180-Cy7q9C-0.webp",
  "8181": "https://swordxstaff-compass.com/assets/item-8180-Cy7q9C-0.webp",
  "8182": "https://swordxstaff-compass.com/assets/item-8182-CwAdo65g.webp",
  "8183": "https://swordxstaff-compass.com/assets/item-8182-CwAdo65g.webp",
  "8184": "https://swordxstaff-compass.com/assets/item-8184-DwnXpXLB.webp",
  "8185": "https://swordxstaff-compass.com/assets/item-8184-DwnXpXLB.webp",
  "8186": "https://swordxstaff-compass.com/assets/item-8186-DOzdRVFM.webp",
  "8187": "https://swordxstaff-compass.com/assets/item-8186-DOzdRVFM.webp",
  "8188": "https://swordxstaff-compass.com/assets/item-8188-a5KyM_py.webp",
  "8200": "https://swordxstaff-compass.com/assets/item-8200-CtNH_DBp.webp",
  "8201": "https://swordxstaff-compass.com/assets/item-8200-CtNH_DBp.webp",
  "8202": "https://swordxstaff-compass.com/assets/item-8202-j7Ws48hL.webp",
  "8203": "https://swordxstaff-compass.com/assets/item-8202-j7Ws48hL.webp",
  "8204": "https://swordxstaff-compass.com/assets/item-8204-DMsmCBCD.webp",
  "8205": "https://swordxstaff-compass.com/assets/item-8204-DMsmCBCD.webp",
  "8206": "https://swordxstaff-compass.com/assets/item-8206-UmI6crsn.webp",
  "8207": "https://swordxstaff-compass.com/assets/item-8206-UmI6crsn.webp",
  "8208": "https://swordxstaff-compass.com/assets/item-8208-DET39F4t.webp",
  "8220": "https://swordxstaff-compass.com/assets/item-8220-D8OfhEbg.webp",
  "8221": "https://swordxstaff-compass.com/assets/item-8220-D8OfhEbg.webp",
  "8222": "https://swordxstaff-compass.com/assets/item-8222-B08tDUko.webp",
  "8223": "https://swordxstaff-compass.com/assets/item-8222-B08tDUko.webp",
  "8224": "https://swordxstaff-compass.com/assets/item-8224-B8RL8MaZ.webp",
  "8225": "https://swordxstaff-compass.com/assets/item-8224-B8RL8MaZ.webp",
  "8226": "https://swordxstaff-compass.com/assets/item-8226-Z_yRV0YN.webp",
  "8227": "https://swordxstaff-compass.com/assets/item-8226-Z_yRV0YN.webp",
  "8228": "https://swordxstaff-compass.com/assets/item-8228-RNOAKado.webp",
  "8240": "https://swordxstaff-compass.com/assets/item-8240-Bofe1S04.webp",
  "8241": "https://swordxstaff-compass.com/assets/item-8240-Bofe1S04.webp",
  "8242": "https://swordxstaff-compass.com/assets/item-8242-DS8PCqAD.webp",
  "8243": "https://swordxstaff-compass.com/assets/item-8242-DS8PCqAD.webp",
  "8244": "https://swordxstaff-compass.com/assets/item-8244-BDj80cGs.webp",
  "8245": "https://swordxstaff-compass.com/assets/item-8244-BDj80cGs.webp",
  "8246": "https://swordxstaff-compass.com/assets/item-8246-wMDLHvGu.webp",
  "8247": "https://swordxstaff-compass.com/assets/item-8246-wMDLHvGu.webp",
  "8248": "https://swordxstaff-compass.com/assets/item-8248-DeMchdS6.webp",
  "8261": "https://swordxstaff-compass.com/assets/item-8261-DEG2N5GO.webp",
  "8262": "https://swordxstaff-compass.com/assets/item-8262-Ca1NwJLT.webp",
  "8263": "https://swordxstaff-compass.com/assets/item-8262-Ca1NwJLT.webp",
  "8264": "https://swordxstaff-compass.com/assets/item-8264-Cf6Sp_3g.webp",
  "8265": "https://swordxstaff-compass.com/assets/item-8264-Cf6Sp_3g.webp",
  "8266": "https://swordxstaff-compass.com/assets/item-8266-W4zLyE-V.webp",
  "8267": "https://swordxstaff-compass.com/assets/item-8266-W4zLyE-V.webp",
  "43001": "https://swordxstaff-compass.com/assets/item-43001-CFZ1LFq4.webp"
};
