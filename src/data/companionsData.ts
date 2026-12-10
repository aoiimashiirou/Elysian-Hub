export type CompanionStatBoost =
  | 'Crit Rate + DMG Boost'
  | 'Accuracy + DMG Boost'
  | 'Block + DMG Res'
  | 'Healing Boost + Crit Res + DMG Res'
  | 'Crit Res + DMG Res'
  | 'Gods';

export type CompanionOrigin = 'NPC from in-game' | 'Collaborations';
export type CompanionClass = 'Warrior' | 'Knight' | 'Duelist' | 'Mage' | 'Sorcerer' | 'Sage';
export type CompanionGiftCategory = 'Flower' | 'Commodity' | 'Book' | 'Valuables';

export interface CompanionEntry {
  id: string;
  name: string;
  statBoost: CompanionStatBoost;
  companionClass: CompanionClass;
  origin: CompanionOrigin;
  favoriteGift: CompanionGiftCategory;
  portrait?: string;
}

export const COMPANION_STAT_GROUPS: CompanionStatBoost[] = [
  'Crit Rate + DMG Boost',
  'Accuracy + DMG Boost',
  'Block + DMG Res',
  'Healing Boost + Crit Res + DMG Res',
  'Crit Res + DMG Res',
  'Gods',
];

export const COMPANIONS: CompanionEntry[] = [
  // =========================================================================
  // 1. CRIT RATE + DMG BOOST (20 companions: 12 NPC, 8 Collaborations)
  // =========================================================================
  {
    id: 'comp-reina',
    name: 'Reina',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8401-1Fg3mMqB.webp',
  },
  {
    id: 'comp-qin',
    name: 'Qin',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8408-BJiMMFK5.webp',
  },
  {
    id: 'comp-naira',
    name: 'Naira',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8423-DdmYzgyG.webp',
  },
  {
    id: 'comp-mateo',
    name: 'Mateo',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8424-CY8zX8oW.webp',
  },
  {
    id: 'comp-karlos',
    name: 'Karlos',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8421-DE96i-Rc.webp',
  },
  {
    id: 'comp-mio',
    name: 'Mio',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8441-DXGhx023.webp',
  },
  {
    id: 'comp-eiichi',
    name: 'Eiichi',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8438-Cf_-cmXz.webp',
  },
  {
    id: 'comp-ming',
    name: 'Ming',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8452-MN4Ik5FK.webp',
  },
  {
    id: 'comp-wuji',
    name: 'Wuji',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8454-C3pNbFw6.webp',
  },
  {
    id: 'comp-sylvia',
    name: 'Sylvia',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10503-DXFsXIjW.webp',
  },
  {
    id: 'comp-freya',
    name: 'Freya',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10505-Buu38TG4.webp',
  },
  {
    id: 'comp-ruby',
    name: 'Ruby',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10606-D75HVmYw.webp',
  },
  // Collaborations
  {
    id: 'comp-yun-jong',
    name: 'Yun Jong',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'Collaborations',
    favoriteGift: 'Flower',
  },
  {
    id: 'comp-jo-gul',
    name: 'Jo Gul',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'Collaborations',
    favoriteGift: 'Commodity',
  },
  {
    id: 'comp-cheongmyeong',
    name: 'Cheongmyeong',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'Collaborations',
    favoriteGift: 'Valuables',
  },
  {
    id: 'comp-baekcheon',
    name: 'Baekcheon',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'Collaborations',
    favoriteGift: 'Book',
  },
  {
    id: 'comp-iseol-yu',
    name: 'Iseol Yu',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'Collaborations',
    favoriteGift: 'Book',
  },
  {
    id: 'comp-rimuru',
    name: 'Rimuru',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'Collaborations',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-11015-DVnEJ4hL.webp',
  },
  {
    id: 'comp-megumin',
    name: 'Megumin',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'Collaborations',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-11004-DyRw5rvI.webp',
  },
  {
    id: 'comp-milim',
    name: 'Milim',
    statBoost: 'Crit Rate + DMG Boost',
    companionClass: 'Duelist',
    origin: 'Collaborations',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-11016-Bt37hmOD.webp',
  },

  // =========================================================================
  // 2. ACCURACY + DMG BOOST (7 companions: 6 NPC, 1 Collaboration)
  // =========================================================================
  {
    id: 'comp-akane',
    name: 'Akane',
    statBoost: 'Accuracy + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8402-BfFsLJd8.webp',
  },
  {
    id: 'comp-hermes',
    name: 'Hermes',
    statBoost: 'Accuracy + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8406-jGZSURqm.webp',
  },
  {
    id: 'comp-carol',
    name: 'Carol',
    statBoost: 'Accuracy + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8407-CvAgiEZx.webp',
  },
  {
    id: 'comp-jiangwang',
    name: 'Jiangwang',
    statBoost: 'Accuracy + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8455-B9SpVW_j.webp',
  },
  {
    id: 'comp-ophelia',
    name: 'Ophelia',
    statBoost: 'Accuracy + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10506-BrUuo4B1.webp',
  },
  {
    id: 'comp-liang',
    name: 'Liang',
    statBoost: 'Accuracy + DMG Boost',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10604-Ix3BEnWA.webp',
  },
  // Collaborations
  {
    id: 'comp-kazuma',
    name: 'Kazuma',
    statBoost: 'Accuracy + DMG Boost',
    companionClass: 'Duelist',
    origin: 'Collaborations',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-11001-Clveztrm.webp',
  },

  // =========================================================================
  // 3. BLOCK + DMG RES (10 companions: 8 NPC, 2 Collaborations)
  // =========================================================================
  {
    id: 'comp-molly',
    name: 'Molly',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8411-D9v4rSia.webp',
  },
  {
    id: 'comp-braulio',
    name: 'Braulio',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8427-C21-g1Wp.webp',
  },
  {
    id: 'comp-mayoi',
    name: 'Mayoi',
    statBoost: 'Block + DMG Res',
    companionClass: 'Duelist',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8442-D-bj4vJb.webp',
  },
  {
    id: 'comp-juube',
    name: 'Juube',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8440-B_1F9sUF.webp',
  },
  {
    id: 'comp-hui',
    name: 'Hui',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8451-DnNHguXN.webp',
  },
  {
    id: 'comp-vigard',
    name: 'Vigard',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'NPC from in-game',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10507-DEMpKZD4.webp',
  },
  {
    id: 'comp-gerald',
    name: 'Gerald',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10501-2wuB1gcH.webp',
  },
  {
    id: 'comp-lucille',
    name: 'Lucille',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10607-D9znCZhJ.webp',
  },
  // Collaborations
  {
    id: 'comp-darkness',
    name: 'Darkness',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'Collaborations',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-11003-BxXJY4WI.webp',
  },
  {
    id: 'comp-benimaru',
    name: 'Benimaru',
    statBoost: 'Block + DMG Res',
    companionClass: 'Knight',
    origin: 'Collaborations',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-11018-DhRYxteU.webp',
  },

  // =========================================================================
  // 4. HEALING BOOST + CRIT RES + DMG RES (5 companions: 3 NPC, 2 Collaborations)
  // =========================================================================
  {
    id: 'comp-mysterious-merchant',
    name: 'Mysterious Merchant',
    statBoost: 'Healing Boost + Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8416-B9NM8bOF.webp',
  },
  {
    id: 'comp-suzu',
    name: 'Suzu',
    statBoost: 'Healing Boost + Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8439-C93tTDB7.webp',
  },
  {
    id: 'comp-suimo',
    name: 'Suimo',
    statBoost: 'Healing Boost + Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8453-CC0Ud7rx.webp',
  },
  // Collaborations
  {
    id: 'comp-aqua',
    name: 'Aqua',
    statBoost: 'Healing Boost + Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'Collaborations',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-11002-qRp6ehrL.webp',
  },
  {
    id: 'comp-shuna',
    name: 'Shuna',
    statBoost: 'Healing Boost + Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'Collaborations',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-11017-Cm2XF_yA.webp',
  },

  // =========================================================================
  // 5. CRIT RES + DMG RES (6 companions: 6 NPC, 0 Collaborations)
  // =========================================================================
  {
    id: 'comp-killian',
    name: 'Killian',
    statBoost: 'Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8409-DPNREtl8.webp',
  },
  {
    id: 'comp-chief',
    name: 'Chief',
    statBoost: 'Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Commodity',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8404-BKirh0cV.webp',
  },
  {
    id: 'comp-micaela',
    name: 'Micaela',
    statBoost: 'Crit Res + DMG Res',
    companionClass: 'Knight',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-8422-XKtQNI4X.webp',
  },
  {
    id: 'comp-isla',
    name: 'Isla',
    statBoost: 'Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10504-DCLYPP0s.webp',
  },
  {
    id: 'comp-astrid',
    name: 'Astrid',
    statBoost: 'Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10502-92Ba8_HW.webp',
  },
  {
    id: 'comp-xixi',
    name: 'XiXi',
    statBoost: 'Crit Res + DMG Res',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Book',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10603-BcNkgQWV.webp',
  },

  // =========================================================================
  // 6. GODS (2 companions: 2 NPC, 0 Collaborations)
  // =========================================================================
  {
    id: 'comp-dora',
    name: 'Dora',
    statBoost: 'Gods',
    companionClass: 'Sage',
    origin: 'NPC from in-game',
    favoriteGift: 'Valuables',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10608-z_Nq_e_e.webp',
  },
  {
    id: 'comp-ymir',
    name: 'Ymir',
    statBoost: 'Gods',
    companionClass: 'Sorcerer',
    origin: 'NPC from in-game',
    favoriteGift: 'Flower',
    portrait: 'https://swordxstaff-compass.com/assets/companion-10701-CrlIHegn.webp',
  },
];
