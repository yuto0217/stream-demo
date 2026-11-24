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
  catchcopy: null,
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
    { label: 'デザートが並ぶ夕食の写真', alt: 'ケーキやババロアが並ぶ夕食', tone: 'kaki' },
  ],
  points: [
    {
      text: '24時間入れる天然温泉の貸切露天風呂',
      description: '庭付きの貸切露天風呂が2つあり、中から鍵をかけて24時間お入りいただけます。露天風呂付きのお部屋もございます。',
      photos: [
        { label: '貸切露天風呂の写真', alt: '庭付きの貸切露天風呂', tone: 'moss' },
        { label: '露天風呂付きの客室の写真', alt: '露天風呂付きの客室', tone: 'wood' },
      ],
    },
    {
      text: 'ケーキが食べ放題の夕食',
      description: '夕食では、ケーキやババロアなどを食べ放題でお楽しみいただけます。朝食は那須の牛乳つきの和洋バイキングです。',
      photos: [
        { label: '夕食のデザートの写真', alt: 'ケーキやババロアのデザート', tone: 'kaki' },
        { label: '朝食バイキングの写真', alt: '和洋の朝食バイキング', tone: 'sky' },
      ],
    },
  ],
  pointsTitle: 'ストリームの魅力',
  access: 'JR那須塩原駅からバスで約30分「守子坂」下車、徒歩5分。東北自動車道 那須ICから那須街道で約7km',
  address: '栃木県那須郡那須町湯本766',
  bookingUrl: null,
  bookingLabel: '空室を見る',
  heroBooking: true,
  en: null,
}
