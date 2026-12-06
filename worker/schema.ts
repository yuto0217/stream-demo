/**
 * データベース（D1）のテーブル。初回のアクセスで作る（すでにあれば何もしない）。
 * 既存のテーブルに列を足すときは、下の statements の最後に ALTER TABLE を追記する（書き換えない）。
 */
const statements = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'confirmed',
    plan_id TEXT NOT NULL,
    room_type TEXT NOT NULL,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    arrival TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    lang TEXT NOT NULL DEFAULT 'ja',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    cancelled_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_room_dates ON bookings (room_type, status, check_in, check_out)`,
  `CREATE TABLE IF NOT EXISTS closed_dates (date TEXT PRIMARY KEY)`,

  // 宿泊プラン（宿の方が管理画面で変える）。削除はせず active = 0 で非表示にする（過去の予約が plan_id で参照するため）
  `CREATE TABLE IF NOT EXISTS plans (
    id TEXT PRIMARY KEY,
    room_type TEXT NOT NULL,
    price INTEGER NOT NULL,
    name_ja TEXT NOT NULL, name_en TEXT, name_zh TEXT, name_ko TEXT,
    desc_ja TEXT NOT NULL DEFAULT '', desc_en TEXT, desc_zh TEXT, desc_ko TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT
  )`,
  // 最初から入れておくプラン（楽天トラベルの1泊2食付き、2名1室のいちばん安い大人1名の料金・税込み。公式は「じゃらんの価格」として料金を載せていない。すでにあれば何もしない。宿の方が変えた内容は上書きしない）
  `INSERT OR IGNORE INTO plans (id, room_type, price, name_ja, name_en, desc_ja, desc_en, sort_order) VALUES
    ('roten', 'roten', 16200, '露天風呂付きのお部屋 1泊2食付き', 'Room with open-air bath, dinner and breakfast',
      'お部屋専用の露天岩風呂のあるお部屋のプランです。夕食と朝食のバイキングが付きます。2名1室のときの大人1名の料金です（税込み）。日にち・人数で料金が変わります（5名以上は1名12,800円から）。',
      'A room with its own open-air rock bath, with dinner and a breakfast buffet. Price per adult for two people sharing a room (tax included). Prices vary by date and number of guests (from ¥12,800 per person for 5 or more).', 10),
    ('standard', 'standard', 11800, '1泊2食付き', 'Dinner and breakfast',
      '露天風呂の付いていないお部屋のプランです。庭付きの貸切露天風呂は24時間お入りいただけます。夕食と朝食のバイキングが付きます。2名1室のときの大人1名の料金です（税込み）。日にち・人数で料金が変わります（5名以上は1名8,800円から）。',
      'A room without its own open-air bath; the private open-air garden baths are open 24 hours. With dinner and a breakfast buffet. Price per adult for two people sharing a room (tax included). Prices vary by date and number of guests (from ¥8,800 per person for 5 or more).', 20)`,

  // お知らせ（写真は下の images テーブルに保存し、image_key にそのキーを入れる）
  `CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    title_ja TEXT NOT NULL, title_en TEXT, title_zh TEXT, title_ko TEXT,
    body_ja TEXT NOT NULL, body_en TEXT, body_zh TEXT, body_ko TEXT,
    image_key TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_news_published_date ON news (published, date)`,

  // お知らせの写真（ブラウザで縮小した WebP など。D1 の1件あたりの上限は 2MB なので、1.5MB までにしている）
  `CREATE TABLE IF NOT EXISTS images (
    key TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
]

let ready: Promise<unknown> | null = null

export function ensureSchema(db: D1Database) {
  ready ??= db.batch(statements.map((sql) => db.prepare(sql))).catch((err) => {
    ready = null // 失敗したら次のアクセスでやり直す
    throw err
  })
  return ready
}
