export type EventCategory = 'Seasonal' | 'Raid' | 'Update' | 'Treasure';

export interface DatedEvent {
  id: number;
  name: string;
  category: EventCategory;
  description: string;
  rewardLabel: string;
  rewards: string[];
  start: string;
  end: string;
  image?: string;
}

export interface RoadmapMilestone {
  id: number;
  name: string;
  category: EventCategory;
  description: string;
  day: number;
}

export const EVENT_CATEGORIES: EventCategory[] = ["Seasonal", "Raid", "Update", "Treasure"];

export const NEXUS_SERVER_NAMES: (string | null)[][] = [["First Dawn","Runestone","Stormwall","Silvercrest","Solaria","Lunaria","Sequoia Grove","Aether Spring","Sky-Reach","Arcsteel","Emberfall","Eclipse Veil","Elyndor","Kryndal","Orvexis","Gemini Fortress"],["Gildstone Mine","Bronze Ruins","Octopus Tablet","Dream Sea","Temple Ruins","Auroradrasil","Mushroom Woods","Mechcrest","Gnoll Vale","Icebound Trail","Stilt Watch","Mistgrove","Vine Jungle","Bridge Riddle","Windless Cliff","Eden Hollow"],["Hidden Tablet","Skyrealm","Warfield","Broken Spear","Moonveil Woods","Sunshower Isle","Zephyr Vale","Stonecape","Gloam Vale","Warship Shore","Kumoryu Vortex","Celestship","Key Vault","Jadeworn","Sakura Tablet","Dreammire"],["Oldroad Barrow","Pier of Yore","Nether Gorge","Ashen Watch","Hidden Camp","Oasis Throne","Whisper Trail","Gourd Vale","Skyfire Cliff","Titan Mine","Reed Wild","Vine Peninsula","Beetle Cay","Frigid Land","Leafy Corridor","Tidecrown Hall"],["Kelpwood","Demonwood","Spider Queen","Monster Bounty","Lakeside Camp","Mangrove Isle","Drasilgard","Luminwood","Dawn Isle","Hurricane Cliff","Frostveil","Volcano Rift","Biting Icefield","Enigma Abyss","Tanuki Reach","Lake Spirit"],["Serene Isles","Ember Springs","Shadow Chasm","Whaleback","Martial Ring","Wardpeak","Ravenmoor","Bamboo Shade","Demonseal","Rabbit Vault","Iron Peak","Enigma Gorge","Sweetfin Isle","Nimbuville","Crimson Maples","Demonbind Tower"],["Leafy Camp","Siren Isle","Amber Gorge","Lumiriver","Wildbloom Coast","Steam Lobster","Salamander Bay","Mount Molten","Grand Arena","Sunbreak Vale","Passion Orchard","Autumnglow","Azure Temple","Warbreak Peaks","Goldstone Cliff","Moonlit Hall"],["Dragoncall","Acme Nexus","Lightcrest","Golden Bough","Lucky Statue","Primal Gem","Mecha Key","Fategear","Stormcall","Sage Stone","Gleam Vale","Dragon Flame","Sage Pouch","Light Oracle","Celestial Chime","Phonobox"],["Flawless Band","Thundercleft","Demon Scroll","Celestial Board","Dream Verse","Chronoflute","Alchemist Mist","Crimson Agate","Wildfire Wrath","Ashen Hoop","Sylvan Warrior","Golden Beetle","Slime Belle","Memory Tide","Dune Skiff","Lucky Dewdrop"],["Starspin","Shimmer Shade","Fantasia Ascent","Windchaser","Flamoenix","Wreath of Peace","Leaf Windmill","Crystal Coil","Tempest Sphere","Starlight Burst","Tide Dragon","Starflash","Lion Combo","Flash Dash","Moontide Silk","Radiant Mend"],["Arcshield","Chain Bolt","Flame Halo","Tempest Roar","Sacred Trail","Water to Ice","Frosty Nova","Frostblossom","Guardian Ring","Aegis Leap","Blade of Lament","Warfervor","Sunset Sword","Phantom Assault","Heart of Trial","Void Blessing"],["Aqua Vortex","Battle Hymn","Doom Blade","Storm Arcana","Flame Jet","Light Incarnate","Shadow Impact","Mystic Trader","Holy Purge","Swirling Blade","Sokoban Puzzle","Phantom Blade","Feline Dance","Spiral Gale","Riptide Wrath","Blazeblade"],["Insightful Eye","Meteoric Flames","Light of Dawn","Energy Circuits","Gale Shield","Victory Chase","Element Rite","Heart of Flame","Ruin Tablet","Radiant Blades","Battlewraith","Blaze Valor","Eye for an Eye","Strength Rules","Riposte Blade","Pure Protection"],["Guardstrike","Rebound","Life Blessing","Flarestar Path","Mana Surge","Iron Will","Divine Wrath","Flaming Path","Blade Tempest","Ripple Impact","Blazing Clash","Repelling Wind","Mirrorplate","Element Link","Overhealing","Iron Fortress"],["Judgement Blade","Aberrancy","Oath of Aegis","Rapid Cast","Frost Guard","Warcraft Shift","Mech Puppet","Colossal Golem","Beetle Samurai","Fallen Guard","Shardsun","Bovine Titan","Nine-Tailed Fox","Bronze Blademon","Dusty Arbiter","Oathbound Guard"],["Aether Chime","Blessed Divider","Surging Dust","Cyclone Gryph","Terragon","Sylvaerie","Destiny Fruit","Stellatie","Bond Trinket","Stone Blade","Tide Katana","Thunder Rend","Gear Codex","Frost Phoenix","Raimei Gem","Sylvan Amber"],["Split Mirage","Nocturne Bloom","Brandscar","Worldwhisper","Otherworld Hero","Lotus Flame","Blissfield","Enigma","Green Riceball","Charcap","Braised Leaf","Jelly Bean Pals","Cheerful Greens","Honeyed Roast","Rounberry Wine","Rounberry Cake"],["Crown Slice","Moonlit Night","Curry Mash","Ascendant Waltz","Truffle Cake","Brined Tofu","Emerald Noodles","Victory Feast","Bamboo Delicacy","Oasis Star","Gilded Reishi","Dragon Ascends","Verdant Wonders","Myriad Marshes","Wild Isle Trek","Skill Honing"],["Fluxspring","Ode to Zephyr","Idle Afternoon","Gleam Memory","Nocturne Grace","Pristine Waters","Fiery Heartbeat","Lightchase","Winds of Aegis","Starlit Verse","Truth Unveiled","First Wyrm","Starfall Vale","Mistveil Fjord","Sunblaze Dune","Emeraldwood"],["Prismfall","Gleam Corridor","Sealspire","Void Prism","Phantom Maze","Everwell","Ashen Domain","Elderwyrm Ruin","Starfall Peaks","Runepillar","Mermaid Coast","Drakefang Ridge","Blazewaltz","Thunderstep","Tidal Aria","Sacred Spiral"],["Frost Matrix","Starflare Path","Frostwhisper","Dragonflame","Glowstar Vale","Coral Whisper","Golden Chorus","Chrono Skip","Chaos Stair","Hall of Echoes","Starsea Chart","Quantum Wave","Fate Echo","Future Shard","Dragonfang","Holyblade"],["Skygate","Everbond","Dream Verge","Silvermoon","Misty Isle","Witch Tea","Otherworld Inn","Alchemy Den","Blade Academy","Astral Void","Element Vortex","Thorncrown","Void Rift","Chaos Rift","Sacred Rings","Moonwatch"],["Lotus Bloom","Wyrd Loom","Starwrath","Darkraven Keep","Lumititan","Mirage Spire","Thunder Gorge","Dream Isle","Storm Coast","Azure Vale","Starglow Spire","Phoenix Rise","Moonstar Hymn","Dune Blast","Tidal Fury","Frost Barrage"],["Purity Court","Wavechaser","Frost Verdict","Violet Thunder","Dragonfield","Crimson Cavern","Firefly Nook","Crystal Spiral","Glimmer Gorge","Miracle Realm","First Ember","Starshard Coast","Spellblade","Mercenary Inn","Mecha Ascend","All Cosmos"],["Heroic Hymn","Cosmic Voyage","Golden Age","Highland Wrath","Ark of Dawn","Shattermoon","Dragonfrost","Thunderwood","Eternal Garden","Crownspire","Ordercore","Thunderlash","Windsong Vale","Moonhare Den","Jungle Fables","Prism Galaxy"],["White Hollow","Ironheart","Immortal Path","Soul of War","Spirit Tea","Abundance Leaf","Gilded Wheel","Dragonbane","Primostar","Aeonic Gacha","Stellar Grace","Lunar Heart","Sakura Shrine","Goddess Veil","Otherwhere","Unbound Fate"],["Frost Sigil","Auspice","Moonracer","Dragonlord","Golden Dew","Dawnwind","Jade Mirage","Crimson Rose","Evernight","Last Oath","Golden Feast","Night Sovereign","Hopeful Bud","Hyper Gem","Tempest Crystal","Flame Sigil"],["Primal Ray","Goddess Statue","Silent Deep","Arborisfatum","Roaring Gale","Flame Crash","Tidal Surge","Wild Zephyr","Cyclonic Vortex","Arcane Vines","Mana Blossom","Astral Destiny","Whirlwind Dash","Shieldwall","Bolt Slash","Greatblade Flux"],["Blazing Claw","Ash Wolf","Leaf Arrow","Toxic Flame","Nightmare Vale","Cyclone Wheel","Stellar Descent","Windward Grace","Cyclone Gaze","Thunder Spirit","Flamebane","World in Flames","Phoenix Dive","Heatwave","Ashes to Ashes","Festival Crown"],["Abyssal Realm","Holo Dominion","Torque Echo","Fragrant Path","Searing Stomp","Earthshaker","Armor Crusher","Ruinwave","Dynamic Spin","Phantom Realm","Meteor Swarm","Blackflare","Demonwhirl","Starry Legend","Chaos Chain","Utopia Prime"],["Mirage Hymn","Sacred March","Vanguard Hold","Astral Wilds","Grace of Axis","One True Arc","Silk Dream","Frontier Hymn","Star of Dusk","Warcry March","Charming Glance","Elysian Vale","Starfall Stage","Kitsune Double","Front Smasher","Dewflash"],["Divine Grace","Eldritch Kin","Adamant Stance","Unshakable","Rampage On","Karmic Judgment","Verdant Rise","Blaze Tango","Supreme Will","Starward Rite","Absolute Zero","Twin Cosmos","Starguard","Omni Glow","Windless Vale","Windrider"],["Sea of Dawn","Holy Radiance","Thunder Samba","Sovereign Sky","Night Requiem","Blade Saint","Crystal Tide","Stormborn","Liquid Mirror","Volcanic Fury","Shattered Light","Howling Gale","Dune Sail","Gleam Gloom","Ethereal Path","Free Horizon"],["Rootless Tide","Fire in Heart","Whirling Leaves","Golden Surge","Vale Echo","Gale Shard","Cicada Bloom","Flicker Blink","Sky of Wonders","Global Grace","Auspice Beasts","Endless Romance","Formless Waters","Eternal Flame","Lantern Rise","Ink Elegance"],["Spring Ascend","Moon Clarity","Prime Dynamo","Wisdomfruit","Harvest Grace","Celestial Hex","Arcane Pagoda","Maneki","Astral Sea","Calamity Box","Endless Hour","Lunar Pursuit","Law of Balance","Skyfeather","Endless Gust","Cloudrend"],["Skylord Gale","Jade Tide","Maelstrom","Genesis Dew","Elder Tortoise","Oceanbinder","Mystic Trick","Fatebreaker","Sunblade","Ignis Oculus","Dragonheart","Ember Throne","Shell Cosmos","Loong Flame","Hellbloom","Godsmith Anvil"],["Unbound Seal","Skygarden","Thunder Wraith","Octave Mirage","Heartspring","Heartspark","Lotus Lantern","Golden Cleaver","Crowned Grace","Demon Idol","Ragnarök","Phantom Hour","Abyssal Glyph","Arcane Clash","Spellbane Arrow","Waterfowl"],["Rain Swift","Heat Propulsor","Sunset Hill","Slumber Vale","Mirror Still","Tempest Spin","Blue Enigma","Dreamlord","Falls of Wyrm","Celestial Haori","Ember Scale","Star Shatter","Corestone","Blazing Dynamo","Spring Drop","Draconic Orb"],["Ancient Tablet","Goldwyrm Edict","Glowcap Grove","Prismwing","Folded Time","Mechaclysm","Deepdelve","Arcane Doll","Sky City","Mirage Gem","Iron Bastion","Bloomtide","Sweetheart","Arcane Pulse","Windrend Shell","Clockwork Bolt"],["Stirring Mallet","Divine Banner","Memory Crust","Hollowgaze","Stonecleaver","Ember Halo","Blade Saw","Gildleaf Vale","Star Mirage","Radiant Orb","Trail of Dawn","Storm Leaf","Blinkstep","Oasis Pass","Searing Volcano","Ruin Gear"],["Explosive Charm","Moonshroud","Frostriver","Verdant Crest","Sunmist Vale","Flame Dancer","Snowlotus","Mapledawn","Wistergrove","Moonpool","Jadegrove Isle","Azure Path","Golden Osman","Bamboo Court","Cranecall","Mirror Mere"],["Autumn Sky","Jadespring","Amber Crag","Snowfir Vale","Spirit Vale","Starlight Hut","Starbound Wyrm","Black Tortoise","Pyrecrown","Wyrmstar Court","Jade Hall","Driftsand","Mystic Glare","Bamboo Song","Starabyss","Ivory Tundra"],["Moonfrost Dune","Bamboo Trail","Starloom","Duskmire Vale","Starflow Waltz","Skybound Oath","Silverwing","Twilight Keep","Wyrmlord","Flame Horn","Hammercrag","Fallen Moon","Crimson Fort","Ancient Ruin","Mistwaste","Godspire"],["All as One","Dragonfang Keep","Mistwood","Frosthold","Golden Rose","Melody Lamp","Miracle Dawn","A New Face","Bubbling Spring","Starfish Isle","Twistrock","Meteor Realm","Jade Mine","Riddle Tablet","Temple Quest","Shell Cavern"],["Beyond Dawn","Victory Hall","Justice Blade","Strange Drift","Wonder Realm","Dawntrail","Astral Chart","Wingcloud","Eldertree Song","Wavechant Isle","Prism Falls","Griffinwood","Beacon Peaks","Wind Whisperer","Dragonback Sky","Mystic Bridge"],["Ember Caravan","Goldsheaf Wild","Whalefall Bay","Scholar Spire","Firefly Grove","Forgehall","Cloudwold","Dewcrown","Pegastar","Northwind Post","Faithfire","Rainbow Run","Sunwatch Post","Wind Voyage","Emerald Grove","Berry Realm"],["Cloudwhale","Amber Shoal","Feather Spire","Vale Festival","Shellshore","Eternal Crown","Skyhorn","Starherd Plain","Hearthome","Dawn Bazaar","Koi River","Faerie Inn",null,null,null,null]];

export const KINGDOM_RANGES: { name: string; from: number }[] = [];

export const DATED_EVENTS: DatedEvent[] = [];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    "id": 4,
    "name": "Witching Hours (Season 1)",
    "category": "Seasonal",
    "description": "Day 1: your server opens",
    "day": 1
  },
  {
    "id": 5,
    "name": "Verdantglade",
    "category": "Update",
    "description": "First region",
    "day": 1
  },
  {
    "id": 6,
    "name": "Auroradrasil",
    "category": "Raid",
    "description": "Hard mode needs 36K Power",
    "day": 1
  },
  {
    "id": 7,
    "name": "Cinder Ridge opens, with job 2",
    "category": "Update",
    "description": "Needs level 44, class level 20 and job 1 at level 18",
    "day": 4
  },
  {
    "id": 8,
    "name": "Mecha Summit",
    "category": "Raid",
    "description": "Hard mode needs 180K Power",
    "day": 4
  },
  {
    "id": 1000,
    "name": "Grand Treasure Hunt #1",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days)",
    "day": 8
  },
  {
    "id": 9,
    "name": "Aqualis & 3rd Job",
    "category": "Update",
    "description": "Needs level 82, class level 48 and job 2 at level 16",
    "day": 12
  },
  {
    "id": 10,
    "name": "Ocean Palace Ruins",
    "category": "Raid",
    "description": "Hard mode needs 580K Power",
    "day": 12
  },
  {
    "id": 1001,
    "name": "Grand Treasure Hunt #2",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 1)",
    "day": 15
  },
  {
    "id": 1002,
    "name": "Grand Treasure Hunt #3",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 1)",
    "day": 22
  },
  {
    "id": 11,
    "name": "Aquorigin Shrine",
    "category": "Raid",
    "description": "Power needed: Normal 930K (level 100), Hard 1.45M, Nightmare 2.05M",
    "day": 24
  },
  {
    "id": 12,
    "name": "Whaleback",
    "category": "Update",
    "description": "Seasonal map",
    "day": 26
  },
  {
    "id": 1003,
    "name": "Grand Treasure Hunt #4",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 1)",
    "day": 29
  },
  {
    "id": 13,
    "name": "Hellhold",
    "category": "Raid",
    "description": "Power needed: Normal 2.25M, Hard 2.75M, Nightmare 3.9M, Purgatory 6.2M",
    "day": 33
  },
  {
    "id": 1004,
    "name": "Grand Treasure Hunt #5",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 2)",
    "day": 36
  },
  {
    "id": 1005,
    "name": "Grand Treasure Hunt #6",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 2)",
    "day": 43
  },
  {
    "id": 14,
    "name": "Crossed Paths (Season 2)",
    "category": "Seasonal",
    "description": "Loong Haven opens",
    "day": 47
  },
  {
    "id": 15,
    "name": "Loong Haven opens, with job 4",
    "category": "Update",
    "description": "Needs level 106, class level 89 and job 3 at level 19",
    "day": 47
  },
  {
    "id": 16,
    "name": "Phantasm Manifestation and Dual Shadow Realm",
    "category": "Update",
    "description": "Lv108 · Lv116",
    "day": 47
  },
  {
    "id": 17,
    "name": "Demonseal Gorge",
    "category": "Raid",
    "description": "Hard mode needs 2.35M Power",
    "day": 47
  },
  {
    "id": 1006,
    "name": "Grand Treasure Hunt #7",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 2)",
    "day": 50
  },
  {
    "id": 1007,
    "name": "Grand Treasure Hunt #8",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 3)",
    "day": 57
  },
  {
    "id": 18,
    "name": "Warlord's Rest",
    "category": "Raid",
    "description": "Power needed: Normal 3.55M (level 130), Hard 5M, Nightmare 6M",
    "day": 60
  },
  {
    "id": 19,
    "name": "Acme Nexus",
    "category": "Update",
    "description": "Seasonal map · Lv130",
    "day": 61
  },
  {
    "id": 1008,
    "name": "Grand Treasure Hunt #9",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 3)",
    "day": 64
  },
  {
    "id": 1009,
    "name": "Grand Treasure Hunt #10",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 3)",
    "day": 71
  },
  {
    "id": 20,
    "name": "Cloudcrest Temple",
    "category": "Raid",
    "description": "Power needed: Normal 6.2M, Hard 7.7M, Nightmare 9.8M",
    "day": 73
  },
  {
    "id": 21,
    "name": "Yin Yang Engine",
    "category": "Update",
    "description": "Loong Haven: Ancient Relic, part 2",
    "day": 78
  },
  {
    "id": 1010,
    "name": "Grand Treasure Hunt #11",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 4)",
    "day": 78
  },
  {
    "id": 1011,
    "name": "Grand Treasure Hunt #12",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 4)",
    "day": 85
  },
  {
    "id": 22,
    "name": "Bladeshire",
    "category": "Raid",
    "description": "Power needed: Normal 10M, Hard 12.5M, Nightmare 15.8M",
    "day": 86
  },
  {
    "id": 23,
    "name": "Pandarial, the Bamboo Immortal",
    "category": "Update",
    "description": "New Mythic Fantomon: the panda healer",
    "day": 92
  },
  {
    "id": 1012,
    "name": "Grand Treasure Hunt #13",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 4)",
    "day": 92
  },
  {
    "id": 24,
    "name": "Celestship",
    "category": "Raid",
    "description": "Power needed: Normal 16.5M, Hard 20M, Nightmare 24.5M, Purgatory 40M",
    "day": 99
  },
  {
    "id": 1013,
    "name": "Grand Treasure Hunt #14",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 5)",
    "day": 99
  },
  {
    "id": 1014,
    "name": "Grand Treasure Hunt #15",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 5)",
    "day": 106
  },
  {
    "id": 1015,
    "name": "Grand Treasure Hunt #16",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 5)",
    "day": 113
  },
  {
    "id": 25,
    "name": "Season 3",
    "category": "Seasonal",
    "description": "Aethyris opens",
    "day": 114
  },
  {
    "id": 26,
    "name": "Aethyris & 5th Job",
    "category": "Update",
    "description": "Needs level 136, class level 180 and job 4 at level 40",
    "day": 114
  },
  {
    "id": 27,
    "name": "Crystal Spiral Tree",
    "category": "Raid",
    "description": "Hard mode needs 9M Power",
    "day": 114
  },
  {
    "id": 1016,
    "name": "Grand Treasure Hunt #17",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 6)",
    "day": 120
  },
  {
    "id": 28,
    "name": "Eternal Garden",
    "category": "Raid",
    "description": "Power needed: Normal 12.5M (level 160), Hard 15M, Nightmare 18M, Purgatory 28.5M",
    "day": 127
  },
  {
    "id": 1017,
    "name": "Grand Treasure Hunt #18",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 6)",
    "day": 127
  },
  {
    "id": 29,
    "name": "Cosmic Voyage",
    "category": "Update",
    "description": "Seasonal map",
    "day": 128
  },
  {
    "id": 1018,
    "name": "Grand Treasure Hunt #19",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 6)",
    "day": 134
  },
  {
    "id": 30,
    "name": "Riftwatch Fortress",
    "category": "Raid",
    "description": "Power needed: Normal 20M, Hard 26M, Nightmare 30M, Purgatory 46M",
    "day": 141
  },
  {
    "id": 1019,
    "name": "Grand Treasure Hunt #20",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 7)",
    "day": 141
  },
  {
    "id": 31,
    "name": "Celestial Covenant",
    "category": "Update",
    "description": "Aethyris: Ancient Relic, part 2",
    "day": 144
  },
  {
    "id": 1020,
    "name": "Grand Treasure Hunt #21",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 7)",
    "day": 148
  },
  {
    "id": 32,
    "name": "Court of Purification",
    "category": "Raid",
    "description": "Power needed: Normal 32.5M, Hard 43M, Nightmare 50.5M, Purgatory 75M",
    "day": 155
  },
  {
    "id": 1021,
    "name": "Grand Treasure Hunt #22",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 7)",
    "day": 155
  },
  {
    "id": 33,
    "name": "Prismora, the Rainbow Star Spirit",
    "category": "Update",
    "description": "New Mythic Fantomon: the crystal fox healer",
    "day": 160
  },
  {
    "id": 1022,
    "name": "Grand Treasure Hunt #23",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 8)",
    "day": 162
  },
  {
    "id": 34,
    "name": "Temple of Order",
    "category": "Raid",
    "description": "Power needed: Normal 55M, Hard 65M, Nightmare 82M, Purgatory 115M",
    "day": 169
  },
  {
    "id": 1023,
    "name": "Grand Treasure Hunt #24",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 8)",
    "day": 169
  },
  {
    "id": 35,
    "name": "Azure Radiance Codex",
    "category": "Update",
    "description": "Aethyris: Ancient Relic, part 3",
    "day": 174
  },
  {
    "id": 1024,
    "name": "Grand Treasure Hunt #25",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 8)",
    "day": 176
  },
  {
    "id": 36,
    "name": "Sunspire",
    "category": "Raid",
    "description": "Power needed: Normal 84.5M, Hard 100M, Nightmare 120M, Purgatory 180M",
    "day": 183
  },
  {
    "id": 1025,
    "name": "Grand Treasure Hunt #26",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 9)",
    "day": 183
  },
  {
    "id": 1026,
    "name": "Grand Treasure Hunt #27",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 9)",
    "day": 190
  },
  {
    "id": 37,
    "name": "Regal Lair",
    "category": "Raid",
    "description": "Power needed: Normal 125M, Hard 145M, Nightmare 180M, Purgatory 250M",
    "day": 197
  },
  {
    "id": 1027,
    "name": "Grand Treasure Hunt #28",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 9)",
    "day": 197
  },
  {
    "id": 38,
    "name": "Regal Lair · Abyss",
    "category": "Raid",
    "description": "Power needed: Abyss 350M",
    "day": 203
  },
  {
    "id": 1028,
    "name": "Grand Treasure Hunt #29",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 10)",
    "day": 204
  },
  {
    "id": 1029,
    "name": "Grand Treasure Hunt #30",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 10)",
    "day": 211
  },
  {
    "id": 39,
    "name": "Season 4",
    "category": "Seasonal",
    "description": "Harpadia opens",
    "day": 215
  },
  {
    "id": 40,
    "name": "Harpadia & 6th Job",
    "category": "Update",
    "description": "Needs level 172, class level 280 and job 5 at level 50",
    "day": 215
  },
  {
    "id": 41,
    "name": "Phantasm Bond & Dora",
    "category": "Update",
    "description": "Lv180 · Lv186",
    "day": 215
  },
  {
    "id": 42,
    "name": "Clockwork Spire",
    "category": "Raid",
    "description": "Hard mode needs 27M Power",
    "day": 215
  },
  {
    "id": 1030,
    "name": "Grand Treasure Hunt #31",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 10)",
    "day": 218
  },
  {
    "id": 1031,
    "name": "Grand Treasure Hunt #32",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 11)",
    "day": 225
  },
  {
    "id": 43,
    "name": "Pirate's Plunder",
    "category": "Raid",
    "description": "Power needed: Normal 35M (level 190), Hard 48M, Nightmare 57M, Purgatory 84M",
    "day": 228
  },
  {
    "id": 44,
    "name": "Whimsy World",
    "category": "Update",
    "description": "Seasonal map",
    "day": 229
  },
  {
    "id": 1032,
    "name": "Grand Treasure Hunt #33",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 11)",
    "day": 232
  },
  {
    "id": 1033,
    "name": "Grand Treasure Hunt #34",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 11)",
    "day": 239
  },
  {
    "id": 45,
    "name": "Thalasson Abyss",
    "category": "Raid",
    "description": "Power needed: Normal 62M, Hard 72M, Nightmare 87M, Purgatory 130M",
    "day": 242
  },
  {
    "id": 46,
    "name": "Harpadia: Ancient Relic, part 2",
    "category": "Update",
    "description": "Ancient Relic unlock",
    "day": 245
  },
  {
    "id": 1034,
    "name": "Grand Treasure Hunt #35",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 12)",
    "day": 246
  },
  {
    "id": 1035,
    "name": "Grand Treasure Hunt #36",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 12)",
    "day": 253
  },
  {
    "id": 47,
    "name": "Clockwork Fortress",
    "category": "Raid",
    "description": "Power needed: Normal 91M, Hard 110M, Nightmare 135M, Purgatory 190M",
    "day": 256
  },
  {
    "id": 1036,
    "name": "Grand Treasure Hunt #37",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 12)",
    "day": 260
  },
  {
    "id": 1037,
    "name": "Grand Treasure Hunt #38",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 13)",
    "day": 267
  },
  {
    "id": 48,
    "name": "Observatory",
    "category": "Raid",
    "description": "Power needed: Normal 145M, Hard 175M, Nightmare 210M, Purgatory 305M",
    "day": 270
  },
  {
    "id": 1038,
    "name": "Grand Treasure Hunt #39",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 13)",
    "day": 274
  },
  {
    "id": 49,
    "name": "Harpadia: Ancient Relic, part 3",
    "category": "Update",
    "description": "Ancient Relic unlock",
    "day": 275
  },
  {
    "id": 1039,
    "name": "Grand Treasure Hunt #40",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 13)",
    "day": 281
  },
  {
    "id": 50,
    "name": "Titan's Balloon",
    "category": "Raid",
    "description": "Power needed: Normal 220M, Hard 256M, Nightmare 300M, Purgatory 460M",
    "day": 284
  },
  {
    "id": 1040,
    "name": "Grand Treasure Hunt #41",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 14)",
    "day": 288
  },
  {
    "id": 1041,
    "name": "Grand Treasure Hunt #42",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 14)",
    "day": 295
  },
  {
    "id": 51,
    "name": "Starfall City",
    "category": "Raid",
    "description": "Power needed: Normal 315M, Hard 385M, Nightmare 435M, Purgatory 630M, Abyss 880M",
    "day": 298
  },
  {
    "id": 1042,
    "name": "Grand Treasure Hunt #43",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 14)",
    "day": 302
  },
  {
    "id": 1043,
    "name": "Grand Treasure Hunt #44",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 15)",
    "day": 309
  },
  {
    "id": 52,
    "name": "Season 5",
    "category": "Seasonal",
    "description": "Ignis opens",
    "day": 316
  },
  {
    "id": 53,
    "name": "Ignis & 7th Job",
    "category": "Update",
    "description": "Needs level 198, class level 380 and job 6 at level 55",
    "day": 316
  },
  {
    "id": 54,
    "name": "Frostprism Spire",
    "category": "Raid",
    "description": "Hard mode needs 82M Power",
    "day": 316
  },
  {
    "id": 1044,
    "name": "Grand Treasure Hunt #45",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 15)",
    "day": 316
  },
  {
    "id": 1045,
    "name": "Grand Treasure Hunt #46",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 15)",
    "day": 323
  },
  {
    "id": 55,
    "name": "Blackrock Ruins",
    "category": "Raid",
    "description": "Power needed: Normal 110M (level 220), Hard 130M, Nightmare 156M, Purgatory 230M",
    "day": 329
  },
  {
    "id": 56,
    "name": "Gate of Frostflame",
    "category": "Update",
    "description": "Seasonal map",
    "day": 330
  },
  {
    "id": 1046,
    "name": "Grand Treasure Hunt #47",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 16)",
    "day": 330
  },
  {
    "id": 1047,
    "name": "Grand Treasure Hunt #48",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 16)",
    "day": 337
  },
  {
    "id": 57,
    "name": "Everfrost Sanctum",
    "category": "Raid",
    "description": "Power needed: Normal 166M, Hard 192M, Nightmare 230M, Purgatory 350M",
    "day": 343
  },
  {
    "id": 1048,
    "name": "Grand Treasure Hunt #49",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 16)",
    "day": 344
  },
  {
    "id": 58,
    "name": "Ignis: Ancient Relic, part 2",
    "category": "Update",
    "description": "Ancient Relic unlock",
    "day": 346
  },
  {
    "id": 1049,
    "name": "Grand Treasure Hunt #50",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 17)",
    "day": 351
  },
  {
    "id": 59,
    "name": "Infernal Throne",
    "category": "Raid",
    "description": "Power needed: Normal 240M, Hard 280M, Nightmare 340M, Purgatory 500M",
    "day": 357
  },
  {
    "id": 1050,
    "name": "Grand Treasure Hunt #51",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 17)",
    "day": 358
  },
  {
    "id": 1051,
    "name": "Grand Treasure Hunt #52",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 17)",
    "day": 365
  },
  {
    "id": 60,
    "name": "Lunar Palace",
    "category": "Raid",
    "description": "Power needed: Normal 358M, Hard 415M, Nightmare 500M, Purgatory 750M",
    "day": 371
  },
  {
    "id": 1052,
    "name": "Grand Treasure Hunt #53",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 18)",
    "day": 372
  },
  {
    "id": 61,
    "name": "Ignis: Ancient Relic, part 3",
    "category": "Update",
    "description": "Ancient Relic unlock",
    "day": 376
  },
  {
    "id": 1053,
    "name": "Grand Treasure Hunt #54",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 18)",
    "day": 379
  },
  {
    "id": 62,
    "name": "Scarlet Wedge",
    "category": "Raid",
    "description": "Power needed: Normal 514M, Hard 588M, Nightmare 720M, Purgatory 1.08B",
    "day": 385
  },
  {
    "id": 1054,
    "name": "Grand Treasure Hunt #55",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 18)",
    "day": 386
  },
  {
    "id": 1055,
    "name": "Grand Treasure Hunt #56",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 19)",
    "day": 393
  },
  {
    "id": 63,
    "name": "Gate of Genesis",
    "category": "Raid",
    "description": "Power needed: Normal 680M, Hard 780M, Nightmare 950M, Purgatory 1.36B, Abyss 1.8B",
    "day": 399
  },
  {
    "id": 1056,
    "name": "Grand Treasure Hunt #57",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 19)",
    "day": 400
  },
  {
    "id": 1057,
    "name": "Grand Treasure Hunt #58",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 19)",
    "day": 407
  },
  {
    "id": 1058,
    "name": "Grand Treasure Hunt #59",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 20)",
    "day": 414
  },
  {
    "id": 64,
    "name": "Season 6",
    "category": "Seasonal",
    "description": "Aeperis opens · Lv250 Primostar baseline",
    "day": 417
  },
  {
    "id": 200,
    "name": "Aeperis & 8th Job",
    "category": "Update",
    "description": "Needs level 230, class level 480 and job 7 at level 55",
    "day": 417
  },
  {
    "id": 201,
    "name": "Tempest Spire",
    "category": "Raid",
    "description": "Hard mode needs 220M Power",
    "day": 417
  },
  {
    "id": 1059,
    "name": "Grand Treasure Hunt #60",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 20)",
    "day": 421
  },
  {
    "id": 1060,
    "name": "Grand Treasure Hunt #61",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 20)",
    "day": 428
  },
  {
    "id": 202,
    "name": "Tidal Shrine",
    "category": "Raid",
    "description": "Power needed: Normal 290M (level 250), Hard 350M, Nightmare 420M, Purgatory 620M",
    "day": 430
  },
  {
    "id": 203,
    "name": "Echo Realm",
    "category": "Update",
    "description": "Seasonal map",
    "day": 431
  },
  {
    "id": 1061,
    "name": "Grand Treasure Hunt #62",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 21)",
    "day": 435
  },
  {
    "id": 1062,
    "name": "Grand Treasure Hunt #63",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 21)",
    "day": 442
  },
  {
    "id": 204,
    "name": "Ember Citadel",
    "category": "Raid",
    "description": "Power needed: Normal 420M, Hard 510M, Nightmare 610M, Purgatory 900M",
    "day": 445
  },
  {
    "id": 205,
    "name": "Aeperis: Ancient Relic, part 2",
    "category": "Update",
    "description": "Ancient Relic unlock",
    "day": 449
  },
  {
    "id": 1063,
    "name": "Grand Treasure Hunt #64",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 21)",
    "day": 449
  },
  {
    "id": 1064,
    "name": "Grand Treasure Hunt #65",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 22)",
    "day": 456
  },
  {
    "id": 206,
    "name": "Terra Colosseum",
    "category": "Raid",
    "description": "Power needed: Normal 650M, Hard 780M, Nightmare 950M, Purgatory 1.4B",
    "day": 459
  },
  {
    "id": 1065,
    "name": "Grand Treasure Hunt #66",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 22)",
    "day": 463
  },
  {
    "id": 1066,
    "name": "Grand Treasure Hunt #67",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 22)",
    "day": 470
  },
  {
    "id": 207,
    "name": "Dawn Sanctum",
    "category": "Raid",
    "description": "Power needed: Normal 1B, Hard 1.2B, Nightmare 1.45B, Purgatory 2.15B",
    "day": 473
  },
  {
    "id": 1067,
    "name": "Grand Treasure Hunt #68",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 23)",
    "day": 477
  },
  {
    "id": 208,
    "name": "Aeperis: Ancient Relic, part 3",
    "category": "Update",
    "description": "Ancient Relic unlock",
    "day": 479
  },
  {
    "id": 1068,
    "name": "Grand Treasure Hunt #69",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 23)",
    "day": 484
  },
  {
    "id": 209,
    "name": "Eclipsed Hollow",
    "category": "Raid",
    "description": "Power needed: Normal 1.5B, Hard 1.8B, Nightmare 2.17B, Purgatory 3.22B",
    "day": 487
  },
  {
    "id": 1069,
    "name": "Grand Treasure Hunt #70",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Feneck's Puzzle (run 23)",
    "day": 491
  },
  {
    "id": 1070,
    "name": "Grand Treasure Hunt #71",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Bingo Draw (run 24)",
    "day": 498
  },
  {
    "id": 210,
    "name": "Meteorfall Fortress",
    "category": "Raid",
    "description": "Power needed: Normal 2.07B, Hard 2.4B, Nightmare 2.9B, Purgatory 4.2B, Abyss 5.5B",
    "day": 501
  },
  {
    "id": 1071,
    "name": "Grand Treasure Hunt #72",
    "category": "Treasure",
    "description": "Recurring reward window (every 7 days) · Mini-game: Lucky Scratch (run 24)",
    "day": 505
  }
];
