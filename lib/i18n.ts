import { locale as localeParam } from "next/root-params"
import {
  Area,
  AREAS,
  CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_TITLES,
  Category,
  GOURMET_GENRES,
  GourmetArea,
  GourmetGenre,
  HotelTheme,
  PLACE_TYPES,
  PlaceType,
} from "./types"
import { CHEAP_MAX, HIGH_RATED_MIN, NEAR_METERS } from "./hotels"
import { Locale } from "./i18n-config"

export * from "./i18n-config"

// 日本語ページ((ja)ルートグループ)には[locale]が無くundefinedになる
export const getLocale = async (): Promise<Locale> =>
  ((await localeParam()) as Locale | undefined) ?? "ja"

const ja = {
  siteName: "浅草ライブ",
  siteDescription:
    "浅草エリアのイベント・新店舗・閉店・セール・POP UP・公演・祭り・地域ニュースを届ける浅草地域メディア",
  nav: {
    latest: "最新情報",
    events: "イベント",
    today: "今日",
    thisWeek: "今週",
    weekend: "今週末",
    nextWeek: "来週",
    thisMonth: "今月",
    festival: "祭り・季節行事",
    performance: "公演・演芸",
    newOpening: "新店舗",
    closing: "閉店",
    sale: "セール",
    popup: "POP UP",
    exhibition: "展示・アート",
    places: "施設",
    gourmet: "グルメ",
    spots: "スポット",
    areas: "エリア",
    news: "ニュース",
    guide: "紹介記事",
  },
  breadcrumbLabel: "パンくずリスト",
  languageLabel: "言語",
  home: {
    title: "浅草のイベント・祭り情報【毎日更新】今日・今週末の予定｜浅草ライブ",
    description:
      "浅草で今日・今週末・今月に開催されるイベントを毎日更新。浅草寺・浅草神社の祭りや伝統行事、浅草公会堂・浅草演芸ホールの公演・演芸、展示・POP UP、新店舗・地域ニュースまで浅草の今がわかる地域メディア。",
    heading: "浅草のイベント・祭り・公演・新店舗・地域ニュース",
    today: "今日の浅草",
    thisWeek: "今週の浅草",
    weekend: "今週末の浅草イベント",
    newOpening: "浅草の新店舗",
    sale: "現在開催中のセール",
    latest: "浅草の最新情報",
    places: "施設から探す",
    gourmet: "浅草グルメ・名店",
    hero: "浅草の今を、見つける。",
    heroAlt: "仲見世から望む浅草寺の宝蔵門",
    todayLead: "浅草で、今日なにする？",
    featured: "注目記事",
    weekendLead: "週末に訪れたい、写真で選ぶイベント",
    newOpeningLead: "新しくオープンした店舗・施設",
    latestLead: "街の動きを新着順で",
    byCategory: "カテゴリーから読む",
    viewAll: "すべて見る",
  },
  search: {
    label: "サイト内検索",
    placeholder: "記事を検索",
    submit: "検索",
    title: "検索結果",
    count: "{n}件",
    empty: "該当する記事はありません。",
  },
  interstitial: { label: "広告", close: "閉じる", top: "トップへ" },
  footer: {
    about: "サイトについて",
    aboutText:
      "浅草ライブ（ASAKUSA JOURNAL）は、浅草エリアのイベント・祭り・公演・新店舗・地域ニュースを毎日更新で届ける地域メディアです。",
    operator: "運営者",
    operatorName: "株式会社リロード",
    contact: "お問い合わせ",
    contactText: "運営会社サイトよりご連絡ください",
  },
  carousel: {
    label: "開催中・近日開催のイベント",
    ongoing: "開催中",
    tomorrow: "明日から",
    dayAfter: "明後日から",
    today: "本日開催",
    endsToday: "本日まで",
    endsTomorrow: "明日まで",
    daysLeft: (days: number) => `あと${days}日`,
  },
  card: {
    held: (period: string) => `開催 ${period}`,
    published: (date: string) => `公開 ${date}`,
    empty: "現在情報はありません。",
  },
  imageAlt: (place: string, title: string) => `${place}の${title}`,
  themes: {
    free: {
      label: "無料イベント",
      title: "浅草の無料イベント・入場無料の催し",
      description:
        "浅草で開催中・開催予定の入場無料・参加無料のイベントをまとめています。祭り・展示・コンサート・体験企画など、お金をかけずに浅草を楽しめる催しを開催日順に掲載。",
    },
    kids: {
      label: "子連れ・親子",
      title: "浅草の子連れ・親子で楽しめるイベント",
      description:
        "浅草で開催中・開催予定の子ども向け・親子向けイベントをまとめています。七五三などの行事やキッズ向け体験・ワークショップなど、家族で楽しめる催しを開催日順に掲載。",
    },
    workshop: {
      label: "体験・ワークショップ",
      title: "浅草の体験・ワークショップイベント",
      description:
        "浅草で開催中・開催予定の体験イベント・ワークショップをまとめています。伝統文化体験やものづくり、収穫体験など、見るだけでなく参加して楽しめる催しを開催日順に掲載。",
    },
    night: {
      label: "夜・ライトアップ",
      title: "夜の浅草イベント・ライトアップ情報",
      description:
        "浅草で開催中・開催予定の夜のイベント・ライトアップ・夜公演をまとめています。灯籠祭や夜景を楽しめる催し、夜の部のある公演など、夜の浅草の楽しみ方を開催日順に掲載。",
    },
  },
  hub: {
    byPeriod: "期間から探す",
    byGenre: "ジャンルから探す",
    byTheme: "テーマから探す",
    periodTitle: (label: string, period: string) =>
      `${label}の浅草イベント｜${period}`,
    periodMetaTitle: (label: string) =>
      `${label}の浅草イベント・祭り情報【毎日更新】`,
    thisMonthTitle: (month: string) => `${month}の浅草イベント・祭り・公演`,
    periodDescription: (period: string) =>
      `${period}に浅草で開催されるイベント・祭り・公演・演芸・展示・POP UP情報を一覧でまとめています。浅草寺・浅草公会堂・浅草ROXなど施設別の開催情報も掲載。`,
    periodLead: (period: string, count: number, updated: string) =>
      `${period}に浅草で開催中・開催予定のイベント ${count}件（${updated}更新）`,
  },
  events: {
    title: "浅草のイベント情報｜祭り・公演・演芸・展示・POP UP｜浅草ライブ",
    description:
      "浅草で開催中・開催予定のイベントを開催日順に掲載。浅草寺・浅草神社の祭りや伝統行事、浅草公会堂・浅草演芸ホールの公演・演芸、展示やPOP UPまで、今日・今週末・今月の予定から探せます。",
    heading: "浅草のイベント情報",
    lead: (count: number) => `浅草で開催中・開催予定のイベント ${count}件`,
    archive: "月別アーカイブ",
    schedule: "開催スケジュール",
    upcoming: "開催中・開催予定のイベント一覧",
    monthTitle: (month: string) =>
      `${month}の浅草イベント・祭り・公演一覧｜浅草ライブ`,
    monthDescription: (month: string, count: number) =>
      `${month}に浅草で開催された・開催されるイベント${count}件の一覧。祭り・伝統行事、公演・演芸、展示、POP UPなどの開催日・会場をまとめています。`,
    monthHeading: (month: string) => `${month}の浅草イベント`,
    monthLead: (month: string, count: number) =>
      `${month}に浅草で開催のイベント ${count}件`,
  },
  festivals: {
    label: "祭り年間カレンダー",
    title:
      "浅草の祭り・年中行事カレンダー｜三社祭・ほおずき市・羽子板市・酉の市｜浅草ライブ",
    description:
      "浅草の祭り・年中行事を月別にまとめた年間カレンダー。浅草寺の節分会・ほおずき市・羽子板市、浅草神社の三社祭、隅田川花火大会、浅草サンバカーニバル、酉の市まで、例年の開催時期と会場を掲載。",
    heading: "浅草の祭り・年中行事カレンダー",
    lead: "日程は例年の目安です。開催予定が発表済みの行事は「次回」から詳細を確認できます。",
    month: (month: number) => `${month}月`,
    next: "次回",
    detail: {
      title: (name: string, year: string) =>
        `${name}${year && ` ${year}年`}の日程・見どころ・アクセス`,
      description: (name: string, date: string, venue: string) =>
        `${name}の日程（${date}）、会場（${venue}）、見どころ、アクセスを紹介。関連する浅草の最新情報や周辺のグルメ・ホテルも掲載。`,
      usual: "例年の時期",
      announced: "次回の日程",
      expected: "次回の日程（見込み）",
      expectedNote:
        "見込みの日程は例年の決まり方から算出したもので、公式発表ではありません。お出かけ前に主催者の最新情報をご確認ください。",
      venue: "会場",
      highlights: "見どころ",
      access: "アクセス",
      news: (name: string) => `${name}の関連記事`,
      gourmet: "会場周辺のグルメ",
      hotels: "会場周辺のホテル",
      others: "浅草のほかの祭り・年中行事",
      more: (name: string) => `${name}の日程・見どころを見る →`,
    },
  },
  hotels: {
    label: "ホテル・旅館",
    title: (count: number) => `浅草のホテル・旅館${count}軒｜雷門・浅草寺周辺`,
    description: (count: number) =>
      `浅草のホテル・旅館・ゲストハウス${count}軒を一覧で紹介。最低料金の目安、レビュー評価、最寄り駅、雷門からの距離を比較できます。`,
    note: "このページは楽天トラベルのアフィリエイト広告（PR）を含みます。料金と評価は情報取得時点の目安で、日程・人数により変わります。最新情報はリンク先でご確認ください。",
    byTheme: "条件からホテルを探す",
    viewAll: "浅草のホテル・旅館をすべて見る",
    distance: (meters: number) => `雷門から直線で約${meters}m`,
    themes: {
      cheap: {
        label: "安いホテル",
        title: "浅草の安いホテル・ゲストハウス",
        description: `最低料金の目安が${CHEAP_MAX.toLocaleString("en")}円以下の浅草のホテル・ゲストハウスを、料金の安い順に掲載。`,
      },
      "high-rated": {
        label: "高評価のホテル",
        title: "浅草の高評価ホテル・旅館",
        description: `楽天トラベルのレビュー平均が${HIGH_RATED_MIN}以上の浅草のホテル・旅館を、評価の高い順に掲載。`,
      },
      ryokan: {
        label: "旅館",
        title: "浅草の旅館",
        description:
          "名称に「旅館」を掲げる浅草の宿をまとめて掲載。下町らしい和の滞在先を探す方に。",
      },
      kaminarimon: {
        label: "雷門周辺",
        title: "雷門周辺のホテル・旅館",
        description: `雷門から直線距離${NEAR_METERS}m以内のホテル・旅館を、近い順に掲載。仲見世や浅草駅へ歩いて行ける立地です。`,
      },
      sensoji: {
        label: "浅草寺周辺",
        title: "浅草寺周辺のホテル・旅館",
        description: `浅草寺本堂から直線距離${NEAR_METERS}m以内のホテル・旅館を、近い順に掲載。早朝や夜の参拝にも便利な立地です。`,
      },
      tawaramachi: {
        label: "田原町駅周辺",
        title: "田原町駅周辺のホテル・旅館",
        description:
          "銀座線の田原町駅を最寄りとするホテル・旅館を掲載。浅草の中心部にも、かっぱ橋道具街にも歩いて行けるエリアです。",
      },
    } as Record<
      HotelTheme,
      { label: string; title: string; description: string }
    >,
  },
  newYear: {
    label: "年末年始特集",
    homeLead:
      "除夜の鐘・初詣・初席・初売りなど、編集部おすすめの年末年始イベント。",
    viewAll: "年末年始特集を見る",
    title: (years: string) =>
      `浅草の年末年始おすすめイベント${years}｜除夜の鐘・初詣・初席・初売り`,
    heading: (years: string) => `浅草の年末年始おすすめイベント${years}`,
    description:
      "大晦日の除夜の鐘やカウントダウン、浅草寺・浅草神社の初詣、寄席の初席や新春浅草歌舞伎、初売り・福袋まで、浅草ライブ編集部が選んだ年末年始のおすすめイベントをまとめています。",
    lead: (updated: string) =>
      `終了したイベントは順次掲載を終了します（${updated}更新）。日時・内容は各記事の出典で最新情報をご確認ください。`,
    sections: {
      eve: {
        title: "大晦日・年越し",
        description: "除夜の鐘や年越の大祓、カウントダウンなど大晦日の行事。",
      },
      hatsumode: {
        title: "初詣・正月行事",
        description: "浅草寺・浅草神社の初詣と、新年の法要・祈禱。",
      },
      events: {
        title: "お正月イベント",
        description: "初日の出や獅子舞、遊園地のお正月企画など。",
      },
      stage: {
        title: "寄席・新春公演",
        description: "年末の特別寄席から初席、新春浅草歌舞伎まで。",
      },
      workshop: {
        title: "年末年始の体験",
        description: "餅つきや門松づくり、書き初め、かるた取りなど。",
      },
      shopping: {
        title: "初売り・福袋・お年賀",
        description: "初売りや福袋、年末の食品催事、お年賀向けの銘菓。",
      },
      info: {
        title: "営業時間・交通情報",
        description: "年末年始の営業時間や初詣に伴う交通規制・迂回運行。",
      },
    },
  },
  category: {
    description: (base: string, count: number) =>
      `${base}。掲載${count}件を開催日・公開日順に紹介。`,
  },
  content: {
    ended: "開催終了",
    endedNotice: "このイベントは終了しました。",
    endedAlternatives: "開催中・開催予定のイベントはこちら",
    next: "浅草のイベントを日程から探す",
    published: (date: string) => `${date} 公開`,
    period: "開催期間",
    place: "場所",
    address: "住所",
    source: "情報源",
    placeLink: (place: string) => `${place}のイベント・施設情報を見る →`,
    categoryLink: (category: string) => `浅草の${category}情報一覧 →`,
    official: "公式情報を見る →",
    related: "関連する浅草の情報",
    share: {
      label: "この記事をシェア",
      copy: "リンクをコピー",
      copied: "コピーしました",
      copyFailed: "コピーできませんでした",
    },
  },
  place: {
    listTitle: "浅草の観光スポット・施設情報｜寺社・劇場・商業施設｜浅草ライブ",
    listDescription: (count: number) =>
      `浅草寺・浅草神社などの寺社、浅草公会堂・浅草演芸ホールなどの劇場、浅草ROX・松屋浅草などの商業施設まで、浅草の施設${count}件の基本情報と開催中・今後のイベントをまとめています。`,
    listHeading: "浅草の観光スポット・施設",
    listLead: "施設ごとに開催中・今後のイベントや関連ニュースを掲載",
    typeTitle: (type: string) => `浅草の${type}一覧`,
    typeDescription: (type: string, count: number) =>
      `浅草エリアの${type}${count}件の基本情報と開催中・今後のイベントをまとめています。`,
    more: (type: string) => `${type}をすべて見る`,
    eventCount: (count: number) => `開催中・今後のイベント ${count}件`,
    title: (name: string, type: string, area: string) =>
      `${name}のイベント・最新情報｜${type}・${area}｜浅草ライブ`,
    descriptionSuffix: (count: number) =>
      ` 開催中・今後のイベント${count}件を掲載。`,
    imageAlt: (name: string) => `${name}の外観`,
    address: "住所",
    hours: "営業時間",
    updated: "情報更新日",
    map: (name: string) => `${name}の地図`,
    googleMaps: "Googleマップで開く →",
    hotels: "周辺のホテルを探す（楽天トラベル） →",
    nearbyHotels: (name: string) => `${name}周辺のホテル`,
    minCharge: (yen: number) => `${yen.toLocaleString()}円〜`,
    phone: "電話",
    photoCredit: (author: string) => `写真: ${author}`,
    osmCredit: "位置・店舗情報: © OpenStreetMap contributors",
    official: "公式サイト →",
    ongoing: (name: string) => `${name}で開催中のイベント`,
    upcoming: (name: string) => `${name}の今後のイベント・行事`,
    others: (name: string) => `${name}の関連ニュース・過去のイベント`,
    courses: (name: string) => `${name}を巡るモデルコース`,
    otherPlaces: (type: string) => `浅草のほかの${type}`,
    viewAll: "スポット一覧",
    typeLink: (type: string) => `浅草の${type}一覧を見る →`,
    nearbySpots: (name: string) => `${name}周辺のスポット`,
    nearbyGourmet: (name: string) => `${name}周辺のグルメ`,
  },
  categories: CATEGORIES as Record<Category, string>,
  categoryTitles: CATEGORY_TITLES,
  categoryDescriptions: CATEGORY_DESCRIPTIONS,
  placeTypes: PLACE_TYPES as Record<PlaceType, string>,
  gourmetGenres: GOURMET_GENRES as Record<GourmetGenre, string>,
  gourmet: {
    listTitle:
      "浅草グルメ・名店一覧｜すき焼・天ぷら・ラーメン・甘味｜浅草ライブ",
    listHeading: "浅草グルメ・名店",
    listDescription: (count: number) =>
      `すき焼・天ぷら・蕎麦・ラーメン・洋食・甘味・喫茶など、浅草の老舗・有名店${count}件をジャンル別にまとめています。`,
    genreTitle: (genre: string) => `浅草の${genre}の名店`,
    genreDescription: (genre: string, count: number) =>
      `浅草エリアの${genre}の老舗・有名店${count}件の住所・電話番号などの基本情報をまとめています。`,
    more: (genre: string) => `${genre}をすべて見る`,
    viewAll: "グルメ一覧",
    placeTitle: (name: string, genre: string, area: string) =>
      `${name}｜浅草の${genre}の名店（${area}）｜浅草ライブ`,
    byArea: "エリアからグルメを探す",
    areaTitle: (area: string, count: number) =>
      `${area}のグルメ・飲食店${count}選`,
    areaDescription: (area: string, count: number, genres: string) =>
      `${area}の飲食店・食品店${count}件を、${genres}などのジャンル別に紹介。住所・電話番号などの基本情報を掲載しています。`,
    areaLink: (area: string) => `${area}のグルメ一覧 →`,
    areaIntros: {
      kaminarimon:
        "浅草の玄関口、雷門の周辺エリア。浅草駅からすぐで、観光の前後に立ち寄りやすい立地です。",
      "hoppy-street":
        "浅草寺の西側に大衆酒場が並ぶ通り。店先に席を出す店も多く、煮込みとホッピーで昼から飲める場所として知られます。",
      "hisago-street":
        "浅草六区の北側から言問通りへ抜けるアーケード商店街。老舗から気軽な店までが並びます。",
      "sensoji-area":
        "浅草寺の境内を囲むエリア。参拝とあわせて食事や甘味を楽しめます。",
      "asakusa-rokku":
        "演芸場や劇場が集まる興行街。寄席や公演の前後の食事に便利なエリアです。",
      "hatsune-koji":
        "藤棚のある細い路地に小さな飲み屋が集まる一角。昔ながらの横丁の雰囲気が残ります。",
      kannonura:
        "浅草寺の北、言問通りの向こう側に広がるエリア。観光客の多い表側に比べて落ち着いた街並みに飲食店が点在します。",
      hanakawado:
        "浅草駅の北側、隅田川沿いのエリア。隅田公園の散策とあわせて利用できます。",
      "nishi-asakusa":
        "国際通りの西側、かっぱ橋道具街にもほど近いエリア。道具街での買い物とあわせて立ち寄れます。",
      komagata:
        "雷門の南、隅田川にかかる駒形橋のたもとに広がるエリア。浅草駅と蔵前の間に位置します。",
      kuramae:
        "浅草の南、隅田川沿いのエリア。ものづくりの街として知られ、カフェや雑貨店も集まります。",
      asakusabashi:
        "人形や手芸材料の問屋で知られる街。JR総武線と都営浅草線が利用できます。",
      mukojima:
        "隅田川の東岸、花街としての歴史を持つエリア。桜の季節には墨堤の花見客でにぎわいます。",
      oshiage:
        "東京スカイツリーのお膝元。浅草からは隅田川を渡って東側に位置します。",
    } as Record<GourmetArea, string>,
    sameGenre: (genre: string) => `浅草のほかの${genre}の名店`,
  },
  areas: AREAS as Record<Area, string>,
  area: {
    title: (area: string) => `${area}のイベント・新店舗・地域ニュース`,
    description: (area: string, count: number) =>
      `${area}エリアのイベント・新店舗・地域ニュースなど${count}件を公開日順に掲載。`,
    link: (area: string) => `${area}エリアの情報一覧 →`,
    listTitle: "エリアから探す｜浅草周辺のイベント・新店舗・ニュース",
    listHeading: "エリアから探す",
    listDescription:
      "浅草・蔵前・浅草橋・押上など浅草周辺のエリア別に、イベント・新店舗・地域ニュースをまとめています。",
  },
}

type Dictionary = typeof ja

const en: Dictionary = {
  siteName: "Asakusa Live",
  siteDescription:
    "Local media covering Asakusa, Tokyo: events, festivals, performances, new shops, closures, sales, pop-ups and neighborhood news.",
  nav: {
    latest: "Latest",
    events: "Events",
    today: "Today",
    thisWeek: "This Week",
    weekend: "This Weekend",
    nextWeek: "Next Week",
    thisMonth: "This Month",
    festival: "Festivals",
    performance: "Performances",
    newOpening: "New Shops",
    closing: "Closures",
    sale: "Sales",
    popup: "Pop-ups",
    exhibition: "Exhibitions",
    places: "Places",
    gourmet: "Food",
    spots: "Spots",
    areas: "Areas",
    news: "News",
    guide: "Guides",
  },
  breadcrumbLabel: "Breadcrumb",
  languageLabel: "Language",
  home: {
    title: "Asakusa Events & Festivals Today, This Weekend | Asakusa Live",
    description:
      "Daily-updated guide to events in Asakusa, Tokyo: festivals at Senso-ji and Asakusa Shrine, performances and rakugo, exhibitions, pop-ups, new shops and local news.",
    heading:
      "Events, festivals, performances, new shops and local news in Asakusa, Tokyo",
    today: "Today in Asakusa",
    thisWeek: "This Week in Asakusa",
    weekend: "Asakusa Events This Weekend",
    newOpening: "New Shops in Asakusa",
    sale: "Sales Now On",
    latest: "Latest from Asakusa",
    places: "Browse by Place",
    gourmet: "Asakusa Food",
    hero: "Discover Asakusa, right now.",
    heroAlt: "Senso-ji's Hozomon Gate seen from Nakamise street",
    todayLead: "What to do in Asakusa today?",
    featured: "Featured",
    weekendLead: "Pick your weekend in pictures",
    newOpeningLead: "Newly opened shops and venues",
    latestLead: "What's happening around town, newest first",
    byCategory: "Browse by Category",
    viewAll: "View all",
  },
  search: {
    label: "Search this site",
    placeholder: "Search articles",
    submit: "Search",
    title: "Search results",
    count: "{n} results",
    empty: "No matching articles.",
  },
  interstitial: { label: "Advertisement", close: "Close", top: "Home" },
  footer: {
    about: "About",
    aboutText:
      "Asakusa Live (ASAKUSA JOURNAL) is a local media covering events, festivals, performances, new shops and news in Asakusa, Tokyo — updated daily.",
    operator: "Operator",
    operatorName: "Reload, Inc.",
    contact: "Contact",
    contactText: "Please reach us via our company website",
  },
  carousel: {
    label: "Ongoing and upcoming events",
    ongoing: "Ongoing",
    tomorrow: "From tomorrow",
    dayAfter: "In 2 days",
    today: "Today only",
    endsToday: "Ends today",
    endsTomorrow: "Ends tomorrow",
    daysLeft: (days) => `${days} days left`,
  },
  card: {
    held: (period) => `Dates: ${period}`,
    published: (date) => `Published ${date}`,
    empty: "No information at the moment.",
  },
  imageAlt: (place, title) => `${title} at ${place}`,
  themes: {
    free: {
      label: "Free Events",
      title: "Free Events in Asakusa",
      description:
        "Free-admission and free-to-join events ongoing or coming up in Asakusa, including festivals, exhibitions, concerts and hands-on activities, listed by date.",
    },
    kids: {
      label: "Kids & Families",
      title: "Family-Friendly Events in Asakusa",
      description:
        "Events for kids and families ongoing or coming up in Asakusa, from traditional rites such as Shichi-Go-San to children's workshops, listed by date.",
    },
    workshop: {
      label: "Experiences & Workshops",
      title: "Hands-on Experiences & Workshops in Asakusa",
      description:
        "Hands-on cultural experiences, crafts and workshops ongoing or coming up in Asakusa, listed by date.",
    },
    night: {
      label: "Night & Illuminations",
      title: "Asakusa at Night: Evening Events & Illuminations",
      description:
        "Evening events, illuminations and night performances ongoing or coming up in Asakusa, listed by date.",
    },
  },
  hub: {
    byPeriod: "Browse by Date",
    byGenre: "Browse by Genre",
    byTheme: "Browse by Theme",
    periodTitle: (label, period) => `Asakusa Events ${label} | ${period}`,
    periodMetaTitle: (label) =>
      `Asakusa Events ${label} | Festivals & Shows, Updated Daily`,
    thisMonthTitle: (month) =>
      `Asakusa Events, Festivals & Performances in ${month}`,
    periodDescription: (period) =>
      `Events, festivals, performances, rakugo, exhibitions and pop-ups in Asakusa on ${period}, including listings by venue such as Senso-ji, Asakusa Public Hall and Asakusa ROX.`,
    periodLead: (period, count, updated) =>
      `${count} events ongoing or scheduled in Asakusa on ${period} (updated ${updated})`,
  },
  events: {
    title:
      "Asakusa Events | Festivals, Performances, Rakugo, Exhibitions & Pop-ups | Asakusa Live",
    description:
      "Ongoing and upcoming events in Asakusa, sorted by date: festivals and traditional rituals at Senso-ji and Asakusa Shrine, shows at Asakusa Public Hall and Asakusa Engei Hall, exhibitions and pop-ups. Browse by today, this weekend or this month.",
    heading: "Asakusa Events",
    lead: (count) => `${count} ongoing and upcoming events in Asakusa`,
    archive: "Monthly Archive",
    schedule: "Schedule",
    upcoming: "All Ongoing & Upcoming Events",
    monthTitle: (month) =>
      `Asakusa Events, Festivals & Performances in ${month} | Asakusa Live`,
    monthDescription: (month, count) =>
      `A list of ${count} events held in Asakusa in ${month}, including festivals, traditional rituals, performances, exhibitions and pop-ups, with dates and venues.`,
    monthHeading: (month) => `Asakusa Events in ${month}`,
    monthLead: (month, count) => `${count} events in Asakusa in ${month}`,
  },
  festivals: {
    label: "Festival Calendar",
    title:
      "Asakusa Festival Calendar: Sanja Matsuri, Hozuki Market, Hagoita-Ichi and More | Asakusa Live",
    description:
      "A month-by-month calendar of festivals and annual events in Asakusa, Tokyo: Setsubun, the Hozuki Market and Hagoita-Ichi at Senso-ji, Sanja Matsuri, the Sumida River Fireworks, the Samba Carnival and Tori-no-Ichi, with usual dates and venues.",
    heading: "Asakusa Festival & Annual Events Calendar",
    lead: 'Dates are typical for each year. Where this year\'s dates are announced, follow "Next" for details.',
    month: (month) =>
      new Date(Date.UTC(2000, month - 1)).toLocaleString("en", {
        month: "long",
        timeZone: "UTC",
      }),
    next: "Next",
    detail: {
      title: (name, year) =>
        `${name}${year && ` ${year}`}: Dates, Highlights & Access`,
      description: (name, date, venue) =>
        `${name} in Asakusa, Tokyo: dates (${date}), venue (${venue}), highlights and access, plus related news and nearby food and hotels.`,
      usual: "Usual dates",
      announced: "Next dates",
      expected: "Next dates (expected)",
      expectedNote:
        "Expected dates are calculated from the usual pattern and are not an official announcement. Please check with the organizer before you go.",
      venue: "Venue",
      highlights: "Highlights",
      access: "Access",
      news: (name) => `Articles about ${name}`,
      gourmet: "Food near the Venue",
      hotels: "Hotels near the Venue",
      others: "Other Festivals & Annual Events in Asakusa",
      more: (name) => `${name}: dates and highlights →`,
    },
  },
  hotels: {
    label: "Hotels",
    title: (count) => `${count} Hotels & Ryokan in Asakusa, Tokyo`,
    description: (count) =>
      `Compare ${count} hotels, ryokan and guesthouses in Asakusa by lowest price, review score, nearest station and distance from Kaminarimon Gate.`,
    note: "This page contains Rakuten Travel affiliate links (advertising). Prices and ratings are a guide as of when the data was collected and vary by date and number of guests. Check the linked page for current details.",
    byTheme: "Find Hotels by Type",
    viewAll: "See all hotels in Asakusa",
    distance: (meters) => `About ${meters} m from Kaminarimon (straight line)`,
    themes: {
      cheap: {
        label: "Budget Hotels",
        title: "Budget Hotels & Guesthouses in Asakusa",
        description: `Asakusa hotels and guesthouses with lowest prices of ¥${CHEAP_MAX.toLocaleString("en")} or less, cheapest first.`,
      },
      "high-rated": {
        label: "Top-Rated Hotels",
        title: "Top-Rated Hotels & Ryokan in Asakusa",
        description: `Asakusa hotels and ryokan with an average Rakuten Travel review score of ${HIGH_RATED_MIN} or higher, best first.`,
      },
      ryokan: {
        label: "Ryokan",
        title: "Ryokan in Asakusa",
        description:
          "Places to stay in Asakusa that go by the name ryokan, for travelers looking for a Japanese-style stay in Tokyo's old downtown.",
      },
      kaminarimon: {
        label: "Near Kaminarimon",
        title: "Hotels near Kaminarimon Gate",
        description: `Hotels and ryokan within ${NEAR_METERS} m (straight line) of Kaminarimon, nearest first, all walkable to Nakamise and Asakusa Station.`,
      },
      sensoji: {
        label: "Near Senso-ji",
        title: "Hotels near Senso-ji Temple",
        description: `Hotels and ryokan within ${NEAR_METERS} m (straight line) of Senso-ji's Main Hall, nearest first. Handy for early-morning or evening visits.`,
      },
      tawaramachi: {
        label: "Near Tawaramachi Station",
        title: "Hotels near Tawaramachi Station",
        description:
          "Hotels and ryokan whose nearest station is Tawaramachi on the Ginza Line, within walking distance of central Asakusa and Kappabashi kitchenware street.",
      },
    },
  },
  newYear: {
    label: "New Year Guide",
    homeLead:
      "Our picks for the holidays: New Year's Eve bells, hatsumode, New Year shows and sales.",
    viewAll: "See the New Year guide",
    title: (years) =>
      `Best Year-End & New Year Events in Asakusa ${years}: Joya no Kane, Hatsumode & More`,
    heading: (years) => `Year-End & New Year Events in Asakusa ${years}`,
    description:
      "Our picks for the year-end and New Year holidays in Asakusa: New Year's Eve bell ringing and countdowns, the first shrine and temple visit (hatsumode) at Senso-ji and Asakusa Shrine, New Year rakugo shows and Shinshun Asakusa Kabuki, and New Year sales and lucky bags.",
    lead: (updated) =>
      `Events are removed once they end (updated ${updated}). Please check each article's source for the latest dates and details.`,
    sections: {
      eve: {
        title: "New Year's Eve",
        description:
          "Bell ringing, year-end purification rites and countdowns on December 31.",
      },
      hatsumode: {
        title: "Hatsumode & New Year Rites",
        description:
          "First visits and New Year prayer services at Senso-ji and Asakusa Shrine.",
      },
      events: {
        title: "New Year Events",
        description:
          "First sunrise viewings, lion dances and New Year specials at amusement spots.",
      },
      stage: {
        title: "Rakugo & New Year Shows",
        description:
          "Special year-end shows, New Year opening programs and Shinshun Asakusa Kabuki.",
      },
      workshop: {
        title: "Seasonal Experiences",
        description:
          "Mochi pounding, kadomatsu making, New Year calligraphy and karuta.",
      },
      shopping: {
        title: "New Year Sales & Gifts",
        description:
          "New Year sales, lucky bags, year-end food fairs and New Year gift sweets.",
      },
      info: {
        title: "Opening Hours & Transport",
        description:
          "Holiday opening hours, hatsumode traffic restrictions and bus detours.",
      },
    },
  },
  category: {
    description: (base, count) =>
      `${base}. ${count} listings sorted by event or publication date.`,
  },
  content: {
    ended: "Ended",
    endedNotice: "This event has ended.",
    endedAlternatives: "Ongoing and upcoming events:",
    next: "Find Asakusa Events by Date",
    published: (date) => `Published ${date}`,
    period: "Dates",
    place: "Venue",
    address: "Address",
    source: "Source",
    placeLink: (place) => `Events and info for ${place} →`,
    categoryLink: (category) => `All ${category} in Asakusa →`,
    official: "Official information →",
    related: "Related in Asakusa",
    share: {
      label: "Share this article",
      copy: "Copy link",
      copied: "Copied",
      copyFailed: "Could not copy",
    },
  },
  place: {
    listTitle:
      "Asakusa Sightseeing Spots & Venues | Temples, Theaters & Shopping | Asakusa Live",
    listDescription: (count) =>
      `Basic information and ongoing/upcoming events for ${count} venues in Asakusa, from temples and shrines such as Senso-ji and Asakusa Shrine to theaters and shopping complexes.`,
    listHeading: "Asakusa Sightseeing Spots & Venues",
    listLead: "Ongoing and upcoming events and news for each venue",
    typeTitle: (type) => `${type} List in Asakusa`,
    typeDescription: (type, count) =>
      `Basic information and ongoing/upcoming events for ${count} places (${type}) in the Asakusa area.`,
    more: (type) => `See all: ${type}`,
    eventCount: (count) => `${count} ongoing/upcoming events`,
    title: (name, type, area) =>
      `${name} Events & News | ${type}, ${area} | Asakusa Live`,
    descriptionSuffix: (count) => ` ${count} ongoing and upcoming events.`,
    imageAlt: (name) => `Exterior of ${name}`,
    address: "Address",
    hours: "Hours",
    updated: "Last updated",
    map: (name) => `Map of ${name}`,
    googleMaps: "Open in Google Maps →",
    hotels: "Find nearby hotels (Rakuten Travel) →",
    nearbyHotels: (name: string) => `Hotels near ${name}`,
    minCharge: (yen: number) => `From ¥${yen.toLocaleString()}`,
    phone: "Phone",
    photoCredit: (author) => `Photo: ${author}`,
    osmCredit: "Location and venue data: © OpenStreetMap contributors",
    official: "Official website →",
    ongoing: (name) => `Ongoing Events at ${name}`,
    upcoming: (name) => `Upcoming Events at ${name}`,
    others: (name) => `News & Past Events at ${name}`,
    courses: (name) => `Walking Routes via ${name}`,
    otherPlaces: (type) => `More in Asakusa: ${type}`,
    viewAll: "All places",
    typeLink: (type) => `See all places in Asakusa: ${type} →`,
    nearbySpots: (name) => `Places near ${name}`,
    nearbyGourmet: (name) => `Food near ${name}`,
  },
  categories: {
    event: "Events",
    festival: "Festivals & Seasonal Events",
    performance: "Performances & Rakugo",
    theater: "Theater",
    concert: "Concerts",
    new_opening: "New Openings",
    closing: "Closures",
    renewal: "Renewals",
    sale: "Sales",
    campaign: "Campaigns",
    popup: "Pop-ups",
    new_product: "New Products",
    exhibition: "Exhibitions",
    facility_news: "Venue News",
    local_news: "Local News",
    guide: "Spot Guides",
  },
  categoryTitles: {
    event: "Asakusa Events & Experiences",
    festival: "Asakusa Festivals, Traditional & Seasonal Events",
    performance: "Asakusa Performances, Rakugo & Variety Shows",
    theater: "Asakusa Theater & Stage Shows",
    concert: "Asakusa Concerts & Live Music",
    new_opening: "New Shops & Openings in Asakusa",
    closing: "Closures in Asakusa",
    renewal: "Renewals in Asakusa",
    sale: "Sales in Asakusa",
    campaign: "Campaigns in Asakusa",
    popup: "Pop-up & Limited-time Shops in Asakusa",
    new_product: "New & Limited Products in Asakusa",
    exhibition: "Exhibitions in Asakusa",
    facility_news: "Asakusa Venue News",
    local_news: "Asakusa Local News",
    guide: "Asakusa Guides: Streets, Shopping Arcades & Famous Spots",
  },
  categoryDescriptions: {
    event: "Events happening around Asakusa",
    festival: "Festivals and seasonal events in Asakusa",
    performance: "Performances and rakugo in Asakusa",
    theater: "Theater performances in Asakusa",
    concert: "Concerts around Asakusa",
    new_opening: "Newly opened shops and venues around Asakusa",
    closing: "Shop closures around Asakusa",
    renewal: "Renewals around Asakusa",
    sale: "Sales happening around Asakusa",
    campaign: "Campaigns around Asakusa",
    popup: "Pop-up shops around Asakusa",
    new_product: "New products around Asakusa",
    exhibition: "Exhibitions around Asakusa",
    facility_news: "News from venues around Asakusa",
    local_news: "Local news from around Asakusa",
    guide:
      "Guides to Asakusa streets, shopping arcades, izakaya alleys and famous spots",
  },
  gourmetGenres: {
    sukiyaki: "Sukiyaki & Gyunabe",
    tempura: "Tempura & Tendon",
    soba: "Soba",
    washoku: "Japanese, Sushi & Eel",
    ramen: "Ramen",
    yoshoku: "Yoshoku (Western-style)",
    okonomiyaki: "Okonomiyaki & Yakisoba",
    yakiniku: "Yakiniku (Japanese BBQ)",
    world: "Chinese & World Cuisine",
    sweets: "Japanese Sweets",
    cafe: "Cafés, Coffee & Bakeries",
    bar: "Izakaya & Bars",
  },
  gourmet: {
    listTitle: "Asakusa Food Guide: Famous Restaurants by Genre | Asakusa Live",
    listHeading: "Asakusa Food & Famous Restaurants",
    listDescription: (count) =>
      `${count} long-established and famous restaurants and food shops in Asakusa, by genre: sukiyaki, tempura, soba, ramen, yoshoku, sweets, cafés and more.`,
    genreTitle: (genre) => `Famous ${genre} in Asakusa`,
    genreDescription: (genre, count) =>
      `Addresses, phone numbers and basic information for ${count} long-established and famous ${genre} spots in Asakusa.`,
    more: (genre) => `See all ${genre}`,
    viewAll: "All food spots",
    placeTitle: (name, genre, area) =>
      `${name} | Famous ${genre} in Asakusa (${area}) | Asakusa Live`,
    byArea: "Find Food by Area",
    areaTitle: (area, count) => `${area} Food Guide: ${count} Places to Eat`,
    areaDescription: (area, count, genres) =>
      `${area}, Tokyo: ${count} restaurants and food shops by genre — ${genres} and more, with addresses, phone numbers and basic information.`,
    areaLink: (area) => `${area} food guide →`,
    areaIntros: {
      kaminarimon:
        "The area around Kaminarimon Gate, the entrance to Asakusa. It is steps from Asakusa Station and easy to visit before or after sightseeing.",
      "hoppy-street":
        "A street of casual taverns west of Senso-ji. Many put seats outside, and it is known for daytime drinking with stew and Hoppy, a beer-like mixer.",
      "hisago-street":
        "A covered shopping arcade running from the north side of Asakusa Rokku to Kototoi-dori, with both long-established and casual shops.",
      "sensoji-area":
        "The area surrounding the grounds of Senso-ji, handy for a meal or something sweet along with a temple visit.",
      "asakusa-rokku":
        "The entertainment district of variety halls and theaters, convenient for a meal before or after a show.",
      "hatsune-koji":
        "Small bars packed into narrow alleys under a wisteria trellis, keeping the feel of an old-time drinking lane.",
      kannonura:
        "The area north of Senso-ji, across Kototoi-dori. Restaurants are scattered through streets quieter than the tourist side.",
      hanakawado:
        "The area north of Asakusa Station along the Sumida River, easily combined with a stroll in Sumida Park.",
      "nishi-asakusa":
        "West of Kokusai-dori and close to Kappabashi kitchenware street, handy for a stop while shopping there.",
      komagata:
        "South of Kaminarimon by Komagatabashi Bridge on the Sumida River, between Asakusa Station and Kuramae.",
      kuramae:
        "A riverside area south of Asakusa, known for craftsmanship and home to many cafés and design shops.",
      asakusabashi:
        "A district known for wholesalers of dolls and craft supplies, served by the JR Sobu and Toei Asakusa lines.",
      mukojima:
        "On the east bank of the Sumida River, with a history as a geisha district. Crowds come for the riverside cherry blossoms in spring.",
      oshiage:
        "The neighborhood at the foot of Tokyo Skytree, across the Sumida River to the east of Asakusa.",
    },
    sameGenre: (genre) => `More ${genre} in Asakusa`,
  },
  areas: {
    asakusa: "Asakusa",
    kuramae: "Kuramae",
    tawaramachi: "Tawaramachi",
    inaricho: "Inaricho",
    asakusabashi: "Asakusabashi",
    honjoazumabashi: "Honjo-azumabashi",
    oshiage: "Oshiage",
  },
  area: {
    title: (area) => `${area} Events, New Shops & Local News`,
    description: (area, count) =>
      `${count} listings of events, new shops and local news in the ${area} area, sorted by publication date.`,
    link: (area) => `All listings in ${area} →`,
    listTitle: "Browse by Area | Events, New Shops & News around Asakusa",
    listHeading: "Browse by Area",
    listDescription:
      "Events, new shops and local news around Asakusa, organized by area: Asakusa, Kuramae, Asakusabashi, Oshiage and more.",
  },
  placeTypes: {
    store: "Shop",
    facility: "Facility",
    temple: "Temple",
    shrine: "Shrine",
    museum: "Museum",
    theater: "Theater",
    park: "Park",
    tourist_spot: "Sightseeing Spot",
    restaurant: "Restaurant",
    other: "Other",
  },
}

const zh: Dictionary = {
  siteName: "浅草Live",
  siteDescription:
    "介绍东京浅草地区活动、节庆、演出、新店、闭店、促销、快闪店及地区新闻的本地媒体",
  nav: {
    latest: "最新资讯",
    events: "活动",
    today: "今天",
    thisWeek: "本周",
    weekend: "本周末",
    nextWeek: "下周",
    thisMonth: "本月",
    festival: "祭典・节庆",
    performance: "演出・曲艺",
    newOpening: "新店",
    closing: "闭店",
    sale: "促销",
    popup: "快闪店",
    exhibition: "展览・艺术",
    places: "设施",
    gourmet: "美食",
    spots: "景点",
    areas: "地区",
    news: "新闻",
    guide: "特色介绍",
  },
  breadcrumbLabel: "面包屑导航",
  languageLabel: "语言",
  home: {
    title: "浅草活动・祭典信息【每日更新】今天・本周末的活动｜浅草Live",
    description:
      "每日更新东京浅草今天・本周末・本月举办的活动。浅草寺・浅草神社的祭典和传统节庆、浅草公会堂・浅草演艺厅的演出、展览・快闪店、新店及地区新闻。",
    heading: "东京浅草的活动・祭典・演出・新店・地区新闻",
    today: "今天的浅草",
    thisWeek: "本周的浅草",
    weekend: "本周末浅草活动",
    newOpening: "浅草新店",
    sale: "正在进行的促销",
    latest: "浅草最新资讯",
    places: "按设施查找",
    gourmet: "浅草美食・名店",
    hero: "发现此刻的浅草。",
    heroAlt: "从仲见世眺望浅草寺宝藏门",
    todayLead: "今天在浅草做什么？",
    featured: "精选文章",
    weekendLead: "用照片挑选周末活动",
    newOpeningLead: "新开业的店铺与设施",
    latestLead: "按时间顺序了解街区动态",
    byCategory: "按分类阅读",
    viewAll: "查看全部",
  },
  search: {
    label: "站内搜索",
    placeholder: "搜索文章",
    submit: "搜索",
    title: "搜索结果",
    count: "{n}条结果",
    empty: "没有找到相关文章。",
  },
  interstitial: { label: "广告", close: "关闭", top: "首页" },
  footer: {
    about: "关于本站",
    aboutText:
      "浅草Live（ASAKUSA JOURNAL）是每日更新浅草地区活动、祭典、演出、新店与地区新闻的地方媒体。",
    operator: "运营者",
    operatorName: "株式会社Reload",
    contact: "联系我们",
    contactText: "请通过运营公司网站联系",
  },
  carousel: {
    label: "正在举办・即将举办的活动",
    ongoing: "举办中",
    tomorrow: "明天开始",
    dayAfter: "后天开始",
    today: "仅限今天",
    endsToday: "今天结束",
    endsTomorrow: "明天结束",
    daysLeft: (days) => `还剩${days}天`,
  },
  card: {
    held: (period) => `举办 ${period}`,
    published: (date) => `发布 ${date}`,
    empty: "目前暂无信息。",
  },
  imageAlt: (place, title) => `${place}的${title}`,
  themes: {
    free: {
      label: "免费活动",
      title: "浅草免费活动・免费入场活动",
      description:
        "汇总浅草正在举办和即将举办的免费入场・免费参加活动，包括祭典、展览、音乐会和体验活动，按日期排列。",
    },
    kids: {
      label: "亲子・带孩子",
      title: "浅草亲子活动・适合带孩子的活动",
      description:
        "汇总浅草正在举办和即将举办的儿童・亲子活动，从七五三等传统仪式到儿童工作坊，按日期排列。",
    },
    workshop: {
      label: "体验・工作坊",
      title: "浅草体验活动・工作坊",
      description:
        "汇总浅草正在举办和即将举办的传统文化体验、手工制作和工作坊活动，按日期排列。",
    },
    night: {
      label: "夜晚・灯光秀",
      title: "浅草夜间活动・灯光秀信息",
      description:
        "汇总浅草正在举办和即将举办的夜间活动、灯光秀和夜场演出，按日期排列。",
    },
  },
  hub: {
    byPeriod: "按日期查找",
    byGenre: "按类别查找",
    byTheme: "按主题查找",
    periodTitle: (label, period) => `${label}浅草活动｜${period}`,
    periodMetaTitle: (label) => `${label}浅草活动・祭典信息【每日更新】`,
    thisMonthTitle: (month) => `${month}浅草活动・祭典・演出`,
    periodDescription: (period) =>
      `汇总${period}在浅草举办的活动、祭典、演出、曲艺、展览及快闪店信息，并按浅草寺、浅草公会堂、浅草ROX等设施分类介绍。`,
    periodLead: (period, count, updated) =>
      `${period}在浅草举办中・即将举办的活动 ${count}项（${updated}更新）`,
  },
  events: {
    title: "浅草活动信息｜祭典・演出・曲艺・展览・快闪店｜浅草Live",
    description:
      "按日期介绍浅草正在举办和即将举办的活动。从浅草寺、浅草神社的祭典与传统仪式，到浅草公会堂、浅草演艺厅的演出与曲艺，以及展览和快闪店，可按今天、本周末、本月查找。",
    heading: "浅草活动信息",
    lead: (count) => `浅草正在举办・即将举办的活动 ${count}项`,
    archive: "按月归档",
    schedule: "举办日程",
    upcoming: "正在举办・即将举办的活动一览",
    monthTitle: (month) => `${month}浅草活动・祭典・演出一览｜浅草Live`,
    monthDescription: (month, count) =>
      `${month}在浅草举办的${count}项活动一览，汇总祭典、传统仪式、演出、曲艺、展览、快闪店等的日期与会场。`,
    monthHeading: (month) => `${month}浅草活动`,
    monthLead: (month, count) => `${month}在浅草举办的活动 ${count}项`,
  },
  festivals: {
    label: "祭典年历",
    title: "浅草祭典・年度活动日历｜三社祭・酸浆市・羽子板市・酉之市｜浅草Live",
    description:
      "按月份整理的浅草祭典与年度活动日历。浅草寺的节分会、酸浆市、羽子板市，浅草神社的三社祭，隅田川烟花大会，浅草桑巴嘉年华及酉之市等，介绍往年的举办时间与会场。",
    heading: "浅草祭典・年度活动日历",
    lead: "日期为往年的大致时间。已公布举办日期的活动可通过「下次」查看详情。",
    month: (month) => `${month}月`,
    next: "下次",
    detail: {
      title: (name, year) => `${name}${year && ` ${year}年`}日期・看点・交通`,
      description: (name, date, venue) =>
        `介绍${name}的日期（${date}）、会场（${venue}）、看点与交通，并汇总浅草相关资讯及周边美食・酒店。`,
      usual: "往年时间",
      announced: "下次日期",
      expected: "下次日期（预计）",
      expectedNote:
        "预计日期根据往年惯例推算，并非官方公布。出行前请确认主办方的最新信息。",
      venue: "会场",
      highlights: "看点",
      access: "交通",
      news: (name) => `${name}相关文章`,
      gourmet: "会场周边美食",
      hotels: "会场周边酒店",
      others: "浅草的其他祭典・年度活动",
      more: (name) => `查看${name}的日期・看点 →`,
    },
  },
  hotels: {
    label: "酒店・旅馆",
    title: (count) => `浅草酒店・旅馆${count}家｜雷门・浅草寺周边`,
    description: (count) =>
      `汇总浅草的酒店、旅馆、民宿共${count}家，可比较最低价格、评分、最近车站及与雷门的距离。`,
    note: "本页包含乐天旅游的联盟广告（PR）。价格与评分为获取信息时的参考，会因日期和人数而变化，最新信息请在链接页面确认。",
    byTheme: "按条件查找酒店",
    viewAll: "查看浅草全部酒店・旅馆",
    distance: (meters) => `距雷门直线约${meters}米`,
    themes: {
      cheap: {
        label: "平价酒店",
        title: "浅草平价酒店・旅舍",
        description: `最低价格在${CHEAP_MAX.toLocaleString("en")}日元以下的浅草酒店・旅舍，按价格从低到高排列。`,
      },
      "high-rated": {
        label: "高评分酒店",
        title: "浅草高评分酒店・旅馆",
        description: `乐天旅游平均评分${HIGH_RATED_MIN}以上的浅草酒店・旅馆，按评分从高到低排列。`,
      },
      ryokan: {
        label: "日式旅馆",
        title: "浅草的日式旅馆",
        description:
          "汇总名称中带有「旅馆」的浅草住宿，适合想在东京下町体验和风住宿的旅客。",
      },
      kaminarimon: {
        label: "雷门周边",
        title: "雷门周边的酒店・旅馆",
        description: `距雷门直线${NEAR_METERS}米以内的酒店・旅馆，由近到远排列，步行即可前往仲见世与浅草站。`,
      },
      sensoji: {
        label: "浅草寺周边",
        title: "浅草寺周边的酒店・旅馆",
        description: `距浅草寺本堂直线${NEAR_METERS}米以内的酒店・旅馆，由近到远排列，方便清晨或夜间参拜。`,
      },
      tawaramachi: {
        label: "田原町站周边",
        title: "田原町站周边的酒店・旅馆",
        description:
          "最近车站为银座线田原町站的酒店・旅馆，步行即可前往浅草中心区与合羽桥道具街。",
      },
    },
  },
  newYear: {
    label: "年末年初特辑",
    homeLead:
      "除夜钟声、新年参拜、新春演出、新年促销等编辑部推荐的年末年初活动。",
    viewAll: "查看年末年初特辑",
    title: (years) =>
      `浅草年末年初推荐活动${years}｜除夕钟声・新年参拜・新春演出・新年促销`,
    heading: (years) => `浅草年末年初推荐活动${years}`,
    description:
      "浅草Live编辑部精选的年末年初推荐活动：除夕的除夜钟声与跨年倒数、浅草寺・浅草神社的新年参拜、寄席新春公演与新春浅草歌舞伎、新年促销与福袋等。",
    lead: (updated) =>
      `已结束的活动将陆续下架（${updated}更新）。日期与内容请以各文章的信息来源为准。`,
    sections: {
      eve: {
        title: "除夕・跨年",
        description: "除夜钟声、年终大祓、跨年倒数等除夕活动。",
      },
      hatsumode: {
        title: "新年参拜・正月仪式",
        description: "浅草寺・浅草神社的新年参拜与新春法会、祈祷。",
      },
      events: {
        title: "新年活动",
        description: "新年日出、舞狮、游乐园的新年企划等。",
      },
      stage: {
        title: "寄席・新春公演",
        description: "从年末特别寄席到新春初席、新春浅草歌舞伎。",
      },
      workshop: {
        title: "年末年初体验",
        description: "捣年糕、制作门松、新春书法、百人一首纸牌等。",
      },
      shopping: {
        title: "新年促销・福袋・新年礼品",
        description: "新年首卖、福袋、年末食品市集与新年伴手礼点心。",
      },
      info: {
        title: "营业时间・交通信息",
        description: "年末年初营业时间、新年参拜交通管制与绕行信息。",
      },
    },
  },
  category: {
    description: (base, count) =>
      `${base}。共${count}条，按举办日・发布日排序。`,
  },
  content: {
    ended: "已结束",
    endedNotice: "本活动已结束。",
    endedAlternatives: "正在举办及即将举办的活动：",
    next: "按日期查找浅草活动",
    published: (date) => `${date} 发布`,
    period: "举办期间",
    place: "地点",
    address: "地址",
    source: "信息来源",
    placeLink: (place) => `查看${place}的活动・设施信息 →`,
    categoryLink: (category) => `浅草${category}信息一览 →`,
    official: "查看官方信息 →",
    related: "浅草相关信息",
    share: {
      label: "分享本文",
      copy: "复制链接",
      copied: "已复制",
      copyFailed: "复制失败",
    },
  },
  place: {
    listTitle: "浅草观光景点・设施信息｜寺社・剧场・商业设施｜浅草Live",
    listDescription: (count) =>
      `汇总浅草寺、浅草神社等寺社，浅草公会堂、浅草演艺厅等剧场，以及浅草ROX、松屋浅草等商业设施共${count}处的基本信息与正在举办・即将举办的活动。`,
    listHeading: "浅草观光景点・设施",
    listLead: "按设施介绍正在举办・即将举办的活动及相关新闻",
    typeTitle: (type) => `浅草${type}一览`,
    typeDescription: (type, count) =>
      `汇总浅草地区${type}共${count}处的基本信息与正在举办・即将举办的活动。`,
    more: (type) => `查看全部${type}`,
    eventCount: (count) => `举办中・即将举办的活动 ${count}项`,
    title: (name, type, area) =>
      `${name}的活动・最新资讯｜${type}・${area}｜浅草Live`,
    descriptionSuffix: (count) => ` 收录举办中・即将举办的活动${count}项。`,
    imageAlt: (name) => `${name}外观`,
    address: "地址",
    hours: "营业时间",
    updated: "信息更新日",
    map: (name) => `${name}地图`,
    googleMaps: "在Google地图中打开 →",
    hotels: "查找附近酒店（乐天旅游） →",
    nearbyHotels: (name: string) => `${name}附近的酒店`,
    minCharge: (yen: number) => `${yen.toLocaleString()}日元起`,
    phone: "电话",
    photoCredit: (author) => `照片: ${author}`,
    osmCredit: "位置・店铺信息: © OpenStreetMap contributors",
    official: "官方网站 →",
    ongoing: (name) => `${name}正在举办的活动`,
    upcoming: (name) => `${name}即将举办的活动・仪式`,
    others: (name) => `${name}的相关新闻・往期活动`,
    courses: (name) => `途经${name}的推荐路线`,
    otherPlaces: (type) => `浅草的其他${type}`,
    viewAll: "设施一览",
    typeLink: (type) => `查看浅草的${type}一览 →`,
    nearbySpots: (name) => `${name}附近的景点・设施`,
    nearbyGourmet: (name) => `${name}附近的美食`,
  },
  categories: {
    event: "活动",
    festival: "祭典・节庆",
    performance: "演出・曲艺",
    theater: "戏剧",
    concert: "音乐会",
    new_opening: "新店开业",
    closing: "闭店",
    renewal: "重新装修",
    sale: "促销",
    campaign: "优惠活动",
    popup: "快闪店",
    new_product: "新品",
    exhibition: "展览",
    facility_news: "设施新闻",
    local_news: "地区新闻",
    guide: "特色介绍",
  },
  categoryTitles: {
    event: "浅草活动・体验信息",
    festival: "浅草祭典・传统仪式・节庆活动",
    performance: "浅草演出・曲艺・落语信息",
    theater: "浅草戏剧・舞台演出信息",
    concert: "浅草音乐会・现场演出信息",
    new_opening: "浅草新店・新开业信息",
    closing: "浅草闭店信息",
    renewal: "浅草重新装修信息",
    sale: "浅草促销信息",
    campaign: "浅草优惠活动信息",
    popup: "浅草快闪店・限时店铺信息",
    new_product: "浅草新品・限定商品信息",
    exhibition: "浅草展览・展会信息",
    facility_news: "浅草设施新闻",
    local_news: "浅草地区新闻",
    guide: "浅草特色介绍・街区与名店指南",
  },
  categoryDescriptions: {
    event: "汇总浅草地区举办的活动信息",
    festival: "汇总浅草的祭典・节庆活动信息",
    performance: "汇总浅草的演出・曲艺信息",
    theater: "汇总浅草的戏剧演出信息",
    concert: "汇总浅草地区的音乐会信息",
    new_opening: "汇总浅草地区新开业的店铺・设施信息",
    closing: "汇总浅草地区的闭店信息",
    renewal: "汇总浅草地区的重新装修信息",
    sale: "汇总浅草地区正在进行的促销信息",
    campaign: "汇总浅草地区的优惠活动信息",
    popup: "汇总浅草地区的快闪店信息",
    new_product: "汇总浅草地区的新品信息",
    exhibition: "汇总浅草地区的展览信息",
    facility_news: "汇总浅草地区的设施新闻",
    local_news: "汇总浅草地区的地区新闻",
    guide: "汇总浅草街区、商店街与名店的特色介绍文章",
  },
  gourmetGenres: {
    sukiyaki: "寿喜烧・牛锅",
    tempura: "天妇罗・天丼",
    soba: "荞麦面",
    washoku: "日料・寿司・鳗鱼",
    ramen: "拉面",
    yoshoku: "日式西餐",
    okonomiyaki: "御好烧・炒面",
    yakiniku: "日式烤肉",
    world: "中餐・各国料理",
    sweets: "甜品・和果子",
    cafe: "咖啡馆・面包",
    bar: "居酒屋・酒吧",
  },
  gourmet: {
    listTitle: "浅草美食・名店一览｜寿喜烧・天妇罗・拉面・甜品｜浅草Live",
    listHeading: "浅草美食・名店",
    listDescription: (count) =>
      `按类别汇总寿喜烧、天妇罗、荞麦面、拉面、日式西餐、甜品、咖啡馆等浅草老字号・名店共${count}家。`,
    genreTitle: (genre) => `浅草的${genre}名店`,
    genreDescription: (genre, count) =>
      `汇总浅草地区${genre}老字号・名店共${count}家的地址、电话等基本信息。`,
    more: (genre) => `查看全部${genre}`,
    viewAll: "美食一览",
    placeTitle: (name, genre, area) =>
      `${name}｜浅草${genre}名店（${area}）｜浅草Live`,
    byArea: "按区域查找美食",
    areaTitle: (area, count) => `${area}美食・餐饮店${count}选`,
    areaDescription: (area, count, genres) =>
      `按${genres}等类别介绍${area}的餐饮店・食品店共${count}家，提供地址、电话等基本信息。`,
    areaLink: (area) => `${area}美食一览 →`,
    areaIntros: {
      kaminarimon: "浅草的门户——雷门周边区域。紧邻浅草站，观光前后都方便前往。",
      "hoppy-street":
        "位于浅草寺西侧、大众酒馆林立的街道。许多店在门前设座，以白天就能配着炖煮小菜喝Hoppy而闻名。",
      "hisago-street":
        "从浅草六区北侧通往言问通的拱廊商店街，老字号与平价小店并存。",
      "sensoji-area": "环绕浅草寺的区域，可在参拜的同时享用餐点与甜品。",
      "asakusa-rokku": "演艺场与剧场聚集的娱乐街区，方便在观看演出前后用餐。",
      "hatsune-koji":
        "紫藤架下的狭窄小巷中聚集着小酒馆，保留着昔日横丁的氛围。",
      kannonura:
        "位于浅草寺北侧、言问通对面的区域。与游客众多的一侧相比更为幽静，餐饮店散布其间。",
      hanakawado:
        "位于浅草站北侧、隅田川沿岸的区域，可与隅田公园散步一同安排。",
      "nishi-asakusa": "位于国际通西侧，靠近合羽桥道具街，购物途中可顺道前往。",
      komagata: "位于雷门以南、隅田川驹形桥畔的区域，介于浅草站与藏前之间。",
      kuramae:
        "位于浅草以南的隅田川沿岸，以手工制作之街闻名，也聚集了咖啡馆与杂货店。",
      asakusabashi:
        "以人偶和手工材料批发商闻名的街区，可搭乘JR总武线与都营浅草线。",
      mukojima:
        "位于隅田川东岸，有着花街历史的区域。樱花季节墨堤赏花游客众多。",
      oshiage: "东京晴空塔脚下的区域，从浅草渡过隅田川即到东侧。",
    },
    sameGenre: (genre) => `浅草的其他${genre}名店`,
  },
  areas: {
    asakusa: "浅草",
    kuramae: "藏前",
    tawaramachi: "田原町",
    inaricho: "稻荷町",
    asakusabashi: "浅草桥",
    honjoazumabashi: "本所吾妻桥",
    oshiage: "押上",
  },
  area: {
    title: (area) => `${area}的活动・新店・地区新闻`,
    description: (area, count) =>
      `按发布日期介绍${area}地区的活动、新店及地区新闻等共${count}条信息。`,
    link: (area) => `${area}地区信息一览 →`,
    listTitle: "按地区查找｜浅草周边的活动・新店・新闻",
    listHeading: "按地区查找",
    listDescription:
      "按浅草、藏前、浅草桥、押上等浅草周边地区，汇总活动、新店及地区新闻。",
  },
  placeTypes: {
    store: "店铺",
    facility: "设施",
    temple: "寺院",
    shrine: "神社",
    museum: "博物馆",
    theater: "剧场",
    park: "公园",
    tourist_spot: "观光景点",
    restaurant: "餐饮店",
    other: "其他",
  },
}

export const DICTIONARIES: Record<Locale, Dictionary> = { ja, en, zh }

export const getDictionary = async () => {
  const locale = await getLocale()
  return { locale, t: DICTIONARIES[locale] }
}
