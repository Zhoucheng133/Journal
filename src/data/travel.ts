export type LocalizedText = { zh: string; en: string };

export interface TravelDay {
  slug: string;
  title: LocalizedText;
  cover?: string;
}

export interface TravelDestination {
  slug: string;
  title: LocalizedText;
  country: LocalizedText;
  cover?: string;
  days: TravelDay[];
}

export const travelDestinations: TravelDestination[] = [
  {
    slug: 'beijing',
    title: { zh: '北京', en: 'Beijing' },
    country: { zh: '中国', en: 'China' },
    cover: '/content/travel/beijing/day2/IMG_20190618_101939.webp',
    days: [
      {
        slug: 'day1',
        title: { zh: '第1天 · 抵达北京', en: 'Day 1 · Arrival in Beijing' },
        cover: '/content/travel/beijing/day1/IMG_20190617_124224.webp',
      },
      {
        slug: 'day2',
        title: { zh: '第2天 · 从故宫到南锣鼓巷', en: 'Day 2 · From the Palace Museum to Nanluoguxiang' },
        cover: '/content/travel/beijing/day2/IMG_20190618_101939.webp',
      },
    ],
  },
  {
    slug: 'hongkong',
    title: { zh: '香港', en: 'Hong Kong' },
    country: { zh: '中国', en: 'China' },
    cover: '/content/travel/hongkong/day3/assets/DSC_3310.webp',
    days: [
      {
        slug: 'day1',
        title: { zh: '第1天 · 初抵香港', en: 'Day 1 · Arriving in Hong Kong' },
        cover: '/content/travel/hongkong/day1/assets/IMG_6116.webp',
      },
      {
        slug: 'day2',
        title: { zh: '第2天 · 从星光大道出发', en: 'Day 2 · A morning on the Avenue of Stars' },
        cover: '/content/travel/hongkong/day2/assets/DSC_0155.webp',
      },
      {
        slug: 'day3',
        title: { zh: '第3天 · 漫步香港岛', en: 'Day 3 · Walking Hong Kong Island' },
        cover: '/content/travel/hongkong/day3/assets/DSC_0448.webp',
      },
    ],
  },
  {
    slug: 'macao',
    title: { zh: '澳门', en: 'Macao' },
    country: { zh: '中国', en: 'China' },
    cover: '/content/travel/macao/day1/assets/DSC_0710.webp',
    days: [
      {
        slug: 'day1',
        title: { zh: '第1天 · 横琴口岸到澳门街头', en: 'Day 1 · From Hengqin to the streets of Macao' },
        cover: '/content/travel/macao/day1/assets/DSC_0706.webp',
      },
    ],
  },
  {
    slug: 'tokyo',
    title: { zh: '东京', en: 'Tokyo' },
    country: { zh: '日本', en: 'Japan' },
    cover: '/content/travel/tokyo/day3/assets/DSC08171.webp',
    days: [
      {
        slug: 'day1',
        title: { zh: '第1天 · 初到东京', en: 'Day 1 · First impressions of Tokyo' },
        cover: '/content/travel/tokyo/day1/assets/IMG_1974.webp',
      },
      {
        slug: 'day2',
        title: { zh: '第2天 · 在东京街头漫步', en: 'Day 2 · Wandering through Tokyo' },
        cover: '/content/travel/tokyo/day2/assets/DSC08054.webp',
      },
      {
        slug: 'day3',
        title: { zh: '第3天 · 河口湖与富士山', en: 'Day 3 · Lake Kawaguchi and Mount Fuji' },
        cover: '/content/travel/tokyo/day3/assets/DSC08221.webp',
      },
      {
        slug: 'day4',
        title: { zh: '第4天 · 前往镰仓', en: 'Day 4 · A day in Kamakura' },
        cover: '/content/travel/tokyo/day4/assets/DSC08298.webp',
      },
      {
        slug: 'day5',
        title: { zh: '第5天 · 晴空塔下的散步', en: 'Day 5 · A walk beneath Tokyo Skytree' },
        cover: '/content/travel/tokyo/day5/assets/DSC08454.webp',
      },
    ],
  },
  {
    slug: 'osaka',
    title: { zh: '关西', en: 'Kansai' },
    country: { zh: '日本', en: 'Japan' },
    cover: '/content/travel/osaka/day3/assets/DSC_1475.webp',
    days: [
      {
        slug: 'day1',
        title: { zh: '第1天 · 抵达关西', en: 'Day 1 · Arrival in Kansai' },
        cover: '/content/travel/osaka/day1/assets/DSC_1209.webp',
      },
      {
        slug: 'day2',
        title: { zh: '第2天 · 大阪的一天', en: 'Day 2 · A day in Osaka' },
        cover: '/content/travel/osaka/day2/assets/DSC_1246.webp',
      },
      {
        slug: 'day3',
        title: { zh: '第3天 · 京都寺社巡礼', en: 'Day 3 · Exploring Kyoto’s temples' },
        cover: '/content/travel/osaka/day3/assets/DSC_1475.webp',
      },
      {
        slug: 'day4',
        title: { zh: '第4天 · 从金阁寺到宇治', en: 'Day 4 · From Kinkaku-ji to Uji' },
        cover: '/content/travel/osaka/day4/assets/DSC_1827.webp',
      },
      {
        slug: 'day5',
        title: { zh: '第5天 · 奈良与大阪', en: 'Day 5 · Nara and Osaka' },
        cover: '/content/travel/osaka/day5/assets/DSC_2192.webp',
      },
    ],
  },
];

const destinationsBySlug = new Map(travelDestinations.map(destination => [destination.slug, destination]));

export function getTravelDestination(slug: string): TravelDestination | undefined {
  return destinationsBySlug.get(slug);
}

export function getTravelDay(destinationSlug: string, daySlug: string): TravelDay | undefined {
  return getTravelDestination(destinationSlug)?.days.find(day => day.slug === daySlug);
}

export const featuredTravel = {
  destination: 'osaka',
  day: 'day3',
  cover: '/content/travel/osaka/day3/assets/DSC_1506.webp',
  alt: {
    zh: '京都清水寺的三重塔',
    en: 'The three-story pagoda at Kiyomizu-dera in Kyoto',
  },
  title: {
    zh: '漫步京都，从清水寺到鸭川',
    en: 'A Kyoto walk, from temple to river',
  },
  place: {
    zh: '日本 · 关西',
    en: 'Kansai, Japan',
  },
};
