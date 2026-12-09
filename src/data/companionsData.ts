export type CompanionStatBoost = string;
export type CompanionOrigin = 'Collaboration' | 'In-game NPC' | string;
export type CompanionClass = 'Warrior' | 'Mage' | 'Ranger' | string;
export type CompanionGiftCategory = string;

export interface CompanionEntry {
  id: string;
  name: string;
  statBoost: string;
  companionClass: string;
  origin: string;
  favoriteGift: string;
  portrait?: string;
}

export const COMPANION_STAT_GROUPS: string[] = ['All', 'Attack', 'Defense', 'HP', 'Speed', 'Crit'];

export const COMPANIONS: CompanionEntry[] = Array.from({ length: 50 }, (_, i) => {
  const names = [
    'Reina', 'Mysterious Merchant', 'Dora', 'Akane', 'Benimaru', 'Rimuru', 'Milim', 'Shuna',
    'Aqua', 'Megumin', 'Darkness', 'Kazuma', 'Cheongmyeong', 'Baek Cheon', 'Yu Iseol', 'Yoon Jong',
    'Jo Gol', 'Pera', 'Mumpkin', 'Zeus', 'Aurelius', 'Valeria', 'Kaelen', 'Lyra',
    'Orion', 'Sylvia', 'Thorne', 'Vesper', 'Ignis', 'Aeloria', 'Cyrus', 'Rowan',
    'Talia', 'Gideon', 'Selene', 'Atlas', 'Cassia', 'Darius', 'Eowyn', 'Fenrir',
    'Gwyneira', 'Helios', 'Isolde', 'Jarek', 'Kira', 'Lucius', 'Morgana', 'Nyx', 'Oberon', 'Pyra'
  ];
  return {
    id: `comp-${i + 1}`,
    name: names[i] || `Companion ${i + 1}`,
    statBoost: i % 2 === 0 ? '+15% Attack' : '+15% HP & Defense',
    companionClass: i % 3 === 0 ? 'Warrior' : i % 3 === 1 ? 'Mage' : 'Ranger',
    origin: i < 12 ? 'Collaboration' : 'In-game NPC',
    favoriteGift: i % 4 === 0 ? 'Tea Leaf' : i % 4 === 1 ? 'Honey Roast' : i % 4 === 2 ? 'Magic Wool' : 'Rounberry Cake',
    portrait: '/src/assets/images/showcase_companions_1796713585353.jpg',
  };
});
