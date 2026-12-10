export interface DungeonDifficulty {
  key: string;
  name: string;
  recommendedLevel: number;
}

export interface DungeonEntry {
  id: string;
  name: string;
  kingdom: string;
  rank: string;
  description: string;
  image?: string;
  difficulties: DungeonDifficulty[];
}

export const DUNGEONS_DATA: DungeonEntry[] = [
  {
    "id": "11",
    "name": "Auroradrasil",
    "kingdom": "Verdantglade",
    "rank": "Blackiron",
    "description": "Monsters hide in the shadows of this colossal tree. Venture deep into its branches to root them out!",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-11-1-Bqt0NzvD.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 25 },
      { "key": "1", "name": "Hard", "recommendedLevel": 40 }
    ]
  },
  {
    "id": "21",
    "name": "Mecha Summit",
    "kingdom": "Cinder Ridge",
    "rank": "Bronze",
    "description": "Face the trials of this ancient testing ground. Only the mightiest will claim ultimate victory!",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-12-1-BNMLC2Hx.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 28 },
      { "key": "1", "name": "Hard", "recommendedLevel": 43 }
    ]
  },
  {
    "id": "31",
    "name": "Ocean Palace Ruins",
    "kingdom": "Aqualis",
    "rank": "Silver",
    "description": "Once a tale from ancient scrolls. This submerged palace now beckons with countless hidden treasures!",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-13-1-DPMKsHQ0.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 31 },
      { "key": "1", "name": "Hard", "recommendedLevel": 46 }
    ]
  },
  {
    "id": "32",
    "name": "Aquorigin Shrine",
    "kingdom": "Aqualis",
    "rank": "Silver",
    "description": "A sacred shrine for river deities. In its depths an ancient entity stands eternal watch.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-13-2-lWEoMNp0.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 34 },
      { "key": "1", "name": "Hard", "recommendedLevel": 49 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 69 }
    ]
  },
  {
    "id": "33",
    "name": "Hellhold",
    "kingdom": "Aqualis",
    "rank": "Silver",
    "description": "A ruined ancient city, built overnight. It stands like a ghost-infested gateway, leading straight into the underworld.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-13-3-BadskaV3.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 37 },
      { "key": "1", "name": "Hard", "recommendedLevel": 52 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 72 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 92 }
    ]
  },
  {
    "id": "41",
    "name": "Demonseal Gorge",
    "kingdom": "Loong Haven",
    "rank": "Gold",
    "description": "A gorge that once imprisoned legions of monsters. Its seal now falters.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-14-1-lirZGiFU.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 40 },
      { "key": "1", "name": "Hard", "recommendedLevel": 55 }
    ]
  },
  {
    "id": "42",
    "name": "Warlord's Rest",
    "kingdom": "Loong Haven",
    "rank": "Gold",
    "description": "Famed generals rest in peace here. The place is now overrun by monsters.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-14-2-DOBn1l5d.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 43 },
      { "key": "1", "name": "Hard", "recommendedLevel": 58 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 78 }
    ]
  },
  {
    "id": "43",
    "name": "Cloudcrest Temple",
    "kingdom": "Loong Haven",
    "rank": "Gold",
    "description": "A temple embraced by lush greenery and drifting clouds. Now in ruins, its former grandeur still lingers.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-14-3-BahybWEC.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 46 },
      { "key": "1", "name": "Hard", "recommendedLevel": 61 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 81 }
    ]
  },
  {
    "id": "44",
    "name": "Bladeshire",
    "kingdom": "Loong Haven",
    "rank": "Gold",
    "description": "The shire stands firm atop a spiritual leyline. A guardian of time, watching over the ancient kingdom.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-14-4-CRzJTADw.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 49 },
      { "key": "1", "name": "Hard", "recommendedLevel": 64 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 84 }
    ]
  },
  {
    "id": "45",
    "name": "Celestship",
    "kingdom": "Loong Haven",
    "rank": "Gold",
    "description": "A massive warship, shaped like a fortress. Once a legendary \"weapon\" in the Loong Haven's conquest.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-14-5-Ca_84joV.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 52 },
      { "key": "1", "name": "Hard", "recommendedLevel": 67 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 87 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 105 }
    ]
  },
  {
    "id": "51",
    "name": "Crystal Spiral Tree",
    "kingdom": "Aethyris",
    "rank": "Saint",
    "description": "An ancient tree rises into the heavens, its spiral ascent embodying the very essence of life.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-17-1-Cy7mKqav.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 55 },
      { "key": "1", "name": "Hard", "recommendedLevel": 70 }
    ]
  },
  {
    "id": "52",
    "name": "Eternal Garden",
    "kingdom": "Aethyris",
    "rank": "Saint",
    "description": "The ever-blossoming divine garden, gathers every shade of the kingdom within its bounds.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-17-2-BHu74zr0.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 58 },
      { "key": "1", "name": "Hard", "recommendedLevel": 73 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 93 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 112 }
    ]
  },
  {
    "id": "53",
    "name": "Riftwatch Fortress",
    "kingdom": "Aethyris",
    "rank": "Saint",
    "description": "Though now scarred from fending off Chaos, the fortress still stands unyielding.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-17-3-C0kIJdyh.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 61 },
      { "key": "1", "name": "Hard", "recommendedLevel": 76 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 96 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 116 }
    ]
  },
  {
    "id": "54",
    "name": "Court of Purification",
    "kingdom": "Aethyris",
    "rank": "Saint",
    "description": "A sacred spring where life and hope converge offering warriors a place to cleanse their souls.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-17-4-DJHpaSx_.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 64 },
      { "key": "1", "name": "Hard", "recommendedLevel": 79 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 99 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 120 }
    ]
  },
  {
    "id": "55",
    "name": "Temple of Order",
    "kingdom": "Aethyris",
    "rank": "Saint",
    "description": "The sacred heart of the Aethyris's faith, said to have once been the Goddess's dwelling.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-17-5-DfXF9VRK.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 67 },
      { "key": "1", "name": "Hard", "recommendedLevel": 82 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 102 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 124 }
    ]
  },
  {
    "id": "56",
    "name": "Sunspire",
    "kingdom": "Aethyris",
    "rank": "Saint",
    "description": "The land of glory has long faded, yet the guardian spire still stands tall.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-17-6-CinAmNm3.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 70 },
      { "key": "1", "name": "Hard", "recommendedLevel": 85 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 105 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 128 }
    ]
  },
  {
    "id": "57",
    "name": "Regal Lair",
    "kingdom": "Aethyris",
    "rank": "Saint",
    "description": "Despair descended amid the ruins. Upon the throne, the tyrant took his rest.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-17-7-CDaM3hOF.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 73 },
      { "key": "1", "name": "Hard", "recommendedLevel": 88 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 108 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 132 },
      { "key": "4", "name": "Abyss", "recommendedLevel": 150 }
    ]
  },
  {
    "id": "61",
    "name": "Clockwork Spire",
    "kingdom": "Harpadia",
    "rank": "Legend",
    "description": "Here, time bends to the turning of the gears. Rewind everything to the beginning.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-19-1-BfDntGRz.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 76 },
      { "key": "1", "name": "Hard", "recommendedLevel": 91 }
    ]
  },
  {
    "id": "62",
    "name": "Pirate's Plunder",
    "kingdom": "Harpadia",
    "rank": "Legend",
    "description": "The Salty Pirate Ship has run aground here, where wealth and legend await.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-19-2-DIIJ-n6q.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 79 },
      { "key": "1", "name": "Hard", "recommendedLevel": 94 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 114 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 136 }
    ]
  },
  {
    "id": "63",
    "name": "Thalasson Abyss",
    "kingdom": "Harpadia",
    "rank": "Legend",
    "description": "The underwater world stretches infinitely. Only the Thalasson can truly reign over it.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-19-3-DJ8-lV8H.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 82 },
      { "key": "1", "name": "Hard", "recommendedLevel": 97 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 117 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 140 }
    ]
  },
  {
    "id": "64",
    "name": "Clockwork Fortress",
    "kingdom": "Harpadia",
    "rank": "Legend",
    "description": "The gears turn, the war machine awakens, ready for adventurers to take on the challenge.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-19-4-3OOn5xAY.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 85 },
      { "key": "1", "name": "Hard", "recommendedLevel": 100 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 120 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 144 }
    ]
  },
  {
    "id": "65",
    "name": "Observatory",
    "kingdom": "Harpadia",
    "rank": "Legend",
    "description": "Unidentified flying object spotted! Everyone, prepare for combat!",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-19-5-DWb7hbSO.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 88 },
      { "key": "1", "name": "Hard", "recommendedLevel": 103 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 123 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 148 }
    ]
  },
  {
    "id": "66",
    "name": "Titan's Balloon",
    "kingdom": "Harpadia",
    "rank": "Legend",
    "description": "A giant balloon that can carry any dream, even a castle soaring through the skies.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-19-6-2bj4ciL8.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 91 },
      { "key": "1", "name": "Hard", "recommendedLevel": 106 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 126 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 152 }
    ]
  },
  {
    "id": "67",
    "name": "Starfall City",
    "kingdom": "Harpadia",
    "rank": "Legend",
    "description": "The dragon sleeps, but a dark shadow hangs over the sky. Brave adventurer, your final journey begins now!",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-19-7-DGCzQQ5n.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 94 },
      { "key": "1", "name": "Hard", "recommendedLevel": 109 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 129 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 156 },
      { "key": "4", "name": "Abyss", "recommendedLevel": 180 }
    ]
  },
  {
    "id": "71",
    "name": "Frostprism Spire",
    "kingdom": "Harpadia",
    "rank": "Angel",
    "description": "A crystalline spire piercing the heavens, where the breath of eternal frost lies forever sealed.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-21-1-3HAfmYSl.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 97 },
      { "key": "1", "name": "Hard", "recommendedLevel": 112 }
    ]
  },
  {
    "id": "72",
    "name": "Blackrock Ruins",
    "kingdom": "Harpadia",
    "rank": "Angel",
    "description": "Magma-scorched ruins where a searing pulse still courses through the rock fissures.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-21-2-K8yZYApl.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 100 },
      { "key": "1", "name": "Hard", "recommendedLevel": 115 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 135 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 160 }
    ]
  },
  {
    "id": "73",
    "name": "Everfrost Sanctum",
    "kingdom": "Harpadia",
    "rank": "Angel",
    "description": "An ancient, ice-bound hall where eternal frost blooms in deathly silence.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-21-3-DI1tS1wu.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 103 },
      { "key": "1", "name": "Hard", "recommendedLevel": 118 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 138 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 164 }
    ]
  },
  {
    "id": "74",
    "name": "Infernal Throne",
    "kingdom": "Harpadia",
    "rank": "Angel",
    "description": "A tyrant's seat forged from molten rock, where undying hellfire rages without end.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-21-4-D6NgAbWx.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 106 },
      { "key": "1", "name": "Hard", "recommendedLevel": 121 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 141 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 168 }
    ]
  },
  {
    "id": "75",
    "name": "Lunar Palace",
    "kingdom": "Harpadia",
    "rank": "Angel",
    "description": "A tranquil courtyard suspended above the tundra, where pale moonlight calms the raging tempest below.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-21-5-pIKwDoJt.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 109 },
      { "key": "1", "name": "Hard", "recommendedLevel": 124 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 144 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 172 }
    ]
  },
  {
    "id": "76",
    "name": "Scarlet Wedge",
    "kingdom": "Harpadia",
    "rank": "Angel",
    "description": "A blazing core driven into the scorched earth, the linchpin holding the world's balance, or the spark of its doom.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-21-6-DW048DLg.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 112 },
      { "key": "1", "name": "Hard", "recommendedLevel": 127 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 147 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 176 }
    ]
  },
  {
    "id": "77",
    "name": "Gate of Genesis",
    "kingdom": "Harpadia",
    "rank": "Angel",
    "description": "The cradle of frost and flame. Every swing of its gates reshapes the very fabric of the world.",
    "image": "https://swordxstaff-compass.com/assets/ui-dd-21-7-BNIF-R5i.webp",
    "difficulties": [
      { "key": "0", "name": "Normal", "recommendedLevel": 115 },
      { "key": "1", "name": "Hard", "recommendedLevel": 130 },
      { "key": "2", "name": "Nightmare", "recommendedLevel": 150 },
      { "key": "3", "name": "Purgatory", "recommendedLevel": 180 },
      { "key": "4", "name": "Abyss", "recommendedLevel": 210 }
    ]
  }
];
