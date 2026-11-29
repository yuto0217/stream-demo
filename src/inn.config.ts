/**
 * ★宿の設定ファイル（営業用の見本は、このファイルだけを書き換えて作る）
 *
 * 営業用の見本は「ヒーロー＋タブだけ」。ヒーローの下に宿の魅力（points、写真の枠つき）・アクセス（access と address の地図）・予約ボタン（電話で予約／空室を見る）を出す
 * 客室・お料理・アクセスはタブ（メニュー）だけ出し、中身は作らない
 * - 宿名・地名・電話・アクセスは、出典をたどれる公開情報（予約サイト・観光協会など）の事実だけを書く。出典は CLAUDE.md に残す
 * - 宿の魅力は口コミで多く褒められている点から選ぶ。口コミの文は写さず、宿の立場の短い言葉にする。誇張（絶品・最高級など）はしない
 * - 分からないものは null のまま（仮の値で埋めない）
 * - 写真は使わない。ヒーローはラベル付きの色の枠（label にどんな写真を入れるかを書く）
 * - 書き終えたら npm run check
 */
import type { InnConfig } from './content/schema'

export const inn: InnConfig = {
  slug: 'stream',
  kind: 'ペンション',
  name: 'ペンション ストリーム',
  area: '那須高原',
  description: '那須高原のペンション「ペンション ストリーム」。',
  intro: null,
  catchcopy: ['那須高原の真ん中にある、天然温泉の貸切露天風呂がある洋館のペンションです。'],
  theme: 'yama',
  tabs: [
    { to: '/rooms', label: '客室' },
    { to: '/cuisine', label: 'お料理' },
    { to: '/access', label: 'アクセス' },
  ],
  logoChar: 'ス',
  phone: '0287-76-2882',
  phoneButton: true,
  hero: [
    { label: '庭付きの貸切露天風呂の写真', alt: '庭付きの貸切露天風呂', tone: 'moss' },
    { label: '那須高原の洋館風の宿の外観の写真', alt: '那須高原に建つ洋館風のペンション ストリーム', tone: 'wood' },
    { label: '手作りケーキが並ぶデザートの写真', alt: '手作りのケーキやババロア', tone: 'kaki' },
  ],
  points: [
    {
      text: '24時間入れる天然温泉の貸切露天風呂',
      description: '庭付きの貸切露天風呂が2つあり、中から鍵をかけて24時間お入りいただけます。屋根付きなので雨の日も入れます。泉質は含硫黄-カルシウム・マグネシウム-硫酸塩温泉です。',
      photos: [
        { label: '庭付きの貸切露天風呂の写真', alt: '庭付きの貸切露天風呂', tone: 'moss' },
        { label: '屋根付きの露天風呂の写真', alt: '屋根付きの貸切露天風呂', tone: 'sky' },
      ],
    },
    {
      text: '手作りケーキが食べ放題の夕食',
      description: '夕食は、栃木県産の豚を使った料理が中心です。デザートには、チョコやチーズのケーキ、ババロア、プリンなどの手作りのケーキが食べ放題で、コーヒー・紅茶も飲み放題です。',
      photos: [
        { label: '手作りケーキが並ぶデザートの写真', alt: '手作りのケーキやババロア', tone: 'kaki' },
        { label: '夕食の写真', alt: '栃木県産の豚を使った夕食', tone: 'wood' },
      ],
    },
    {
      text: 'お子さま・ペットと一緒に泊まれます',
      description: 'ペットとご一緒にお泊まりいただけます（ケージをお持ちください）。お子さま用の椅子や、おもちゃのあるプレイコーナー、絵本もご用意しています。ミルク用のお湯と電子レンジは24時間お使いいただけます。',
      photos: [
        { label: 'プレイコーナーの写真', alt: 'おもちゃのあるプレイコーナー', tone: 'sky' },
        { label: 'ペットと過ごすお部屋の写真', alt: 'ペットと一緒に過ごすお部屋', tone: 'wood' },
      ],
    },
  ],
  pointsTitle: 'ストリームの特徴',
  // お部屋はどの宿でも書く。お食事は食事を出す宿は書く。温泉は宿の強みのときだけ書き、そうでなければ null
  rooms: {
    title: 'お部屋',
    lead: '洋室・和室・和洋室と、山小屋風のロフトのあるお部屋があります。どのお部屋にもバス・トイレが付いています。季節限定で、自然の中の大型テントに泊まる素泊まりのプランもございます。',
    features: [
      { title: '広さ', text: '6〜12畳' },
      { title: 'ベッドタイプ', text: '洋室はセミダブルとシングル。和洋室・ロフト室はベッド2台とお布団' },
      { title: '定員', text: 'お部屋により2〜6名' },
      { title: '設備', text: null, items: ['Wi-Fi あり', '全室バス・トイレ付き', '冷暖房・テレビ・ドライヤー', 'タオル・歯ブラシあり'] },
    ],
    photos: [
      { label: '和洋室の写真', alt: 'ベッドと和室のある和洋室', tone: 'moss' },
      { label: '和洋ロフト室の写真', alt: '和洋ロフト室', tone: 'wood' },
    ],
  },
  cuisine: {
    title: 'お料理',
    lead: '吹き抜けのダイニングで、夕食と朝食をお出しします。',
    features: [
      { title: '朝食', text: null, items: ['内容：近郊の農家から直接購入した有機米のご飯と、那須牛乳がつく和洋のバイキング', '開始時間：8:00'] },
      { title: '夕食', text: null, items: ['内容：栃木県産の豚の料理を中心にした和洋中の料理。手作りケーキは食べ放題', '開始時間：18:00'] },
    ],
    photos: [
      { label: '吹き抜けのダイニングの写真', alt: '吹き抜けのダイニング', tone: 'kaki' },
      { label: '朝食のバイキングの写真', alt: '和洋の朝食バイキング', tone: 'wood' },
    ],
  },
  bath: null,
  access: 'JR那須塩原駅からバスで約30分「守子坂」下車、徒歩5分。東北自動車道 那須ICから那須街道で約7km',
  address: '栃木県那須郡那須町湯本766',
  bookingUrl: 'https://www.jalan.net/yad319411/plan/',
  bookingLabel: '空室を見る',
  heroBooking: true,
  en: {
    name: 'Pension Stream',
    area: 'Nasu Highlands',
    description: 'Pension Stream, a pension in the Nasu Highlands.',
    intro: null,
    catchcopy: ['A Western-style pension in the heart of the Nasu Highlands, with private natural hot spring open-air baths.'],
    tabs: { '/rooms': 'Rooms', '/cuisine': 'Cuisine', '/access': 'Access' },
    hero: [
      { label: 'Photo of the private open-air bath with a garden', alt: 'A private open-air bath with a garden' },
      { label: 'Photo of the Western-style building in the Nasu Highlands', alt: 'Pension Stream, a Western-style building in the Nasu Highlands' },
      { label: 'Photo of homemade cakes for dessert', alt: 'Homemade cakes and bavarois' },
    ],
    points: [
      {
        text: 'Private natural hot spring baths, open 24 hours',
        description: 'There are two private open-air baths with gardens. You can lock the door from inside and use them 24 hours a day. They have roofs, so you can use them on rainy days. The spring is a sulfur-containing calcium-magnesium-sulfate spring.',
        photos: [
          { label: 'Photo of the private open-air bath with a garden', alt: 'A private open-air bath with a garden' },
          { label: 'Photo of the roofed open-air bath', alt: 'A private open-air bath with a roof' },
        ],
      },
      {
        text: 'Dinner with all-you-can-eat homemade cakes',
        description: 'Dinner centers on dishes made with pork from Tochigi. For dessert, you can enjoy as many homemade cakes as you like, such as chocolate cake, cheesecake, bavarois and pudding, with free coffee and tea.',
        photos: [
          { label: 'Photo of homemade cakes for dessert', alt: 'Homemade cakes and bavarois' },
          { label: 'Photo of dinner', alt: 'A dinner with pork from Tochigi' },
        ],
      },
      {
        text: 'Stay with your children and pets',
        description: 'You can stay with your pet (please bring a cage). We have chairs for children, a play corner with toys, and picture books. Hot water for baby formula and a microwave are available 24 hours a day.',
        photos: [
          { label: 'Photo of the play corner', alt: 'A play corner with toys' },
          { label: 'Photo of a room with a pet', alt: 'A guest room with a pet' },
        ],
      },
    ],
    pointsTitle: 'Features of Stream',
    access: 'About 30 minutes by bus from JR Nasushiobara Station, get off at "Morikozaka", then a 5-minute walk. About 7 km from Nasu IC on the Tohoku Expressway via Nasu Kaido',
    bookingLabel: 'Check Availability',
    rooms: {
      title: 'Rooms',
      lead: 'We have Western-style, Japanese-style and Japanese-Western rooms, and cabin-style rooms with a loft. Every room has its own bath and toilet. For a limited season, we also offer a room-only plan in a large tent surrounded by nature.',
      features: [
        { title: 'Size', text: '6 to 12 tatami mats' },
        { title: 'Beds', text: 'Western-style rooms have a semi-double and a single bed. Japanese-Western and loft rooms have two beds and futons' },
        { title: 'Capacity', text: '2 to 6 guests, depending on the room' },
        { title: 'Facilities', text: null, items: ['Wi-Fi available', 'Private bath and toilet in every room', 'Air conditioning, TV and hair dryer', 'Towels and toothbrushes provided'] },
      ],
      photos: [
        { label: 'Photo of a Japanese-Western room', alt: 'A Japanese-Western room with beds and a tatami area' },
        { label: 'Photo of a Japanese-Western loft room', alt: 'A Japanese-Western loft room' },
      ],
    },
    cuisine: {
      title: 'Cuisine',
      lead: 'Dinner and breakfast are served in the dining room with a high ceiling.',
      features: [
        { title: 'Breakfast', text: null, items: ['Menu: A Japanese and Western buffet with organic rice bought directly from nearby farms, and Nasu milk', 'Starts at: 8:00'] },
        { title: 'Dinner', text: null, items: ['Menu: Japanese, Western and Chinese dishes, mainly with pork from Tochigi. Homemade cakes are all-you-can-eat', 'Starts at: 18:00'] },
      ],
      photos: [
        { label: 'Photo of the dining room with a high ceiling', alt: 'The dining room with a high ceiling' },
        { label: 'Photo of the breakfast buffet', alt: 'A Japanese and Western breakfast buffet' },
      ],
    },
  },
}
