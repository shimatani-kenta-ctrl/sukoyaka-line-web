import type { ColumnVisualKey } from "@/components/ColumnVisuals";

/**
 * コラムの一覧。一覧ページとサイトマップの両方で使う。
 * 新しいコラムを追加したら、ここに1件足すだけでサイトマップにも載る。
 * 新しいものを上に。published は「年-月-日」
 * audience は読む人：client（工事を依頼する方）／jobseeker（働きたい方）。記事下の「関連コラム」で使う
 * visuals は一覧のカードに並べる小さなグラフ・イラスト（components/ColumnVisuals.tsx の名前を3つ。なくても表示できる）
 */
export const columns: {
  href: string;
  published: string;
  date: string;
  title: string;
  summary: string;
  audience: "client" | "jobseeker";
  visuals?: ColumnVisualKey[];
}[] = [
  {
    href: "/column/pipe-renewal-timing/",
    published: "2027-01-01",
    date: "2027年1月1日",
    title: "配管の更新時期の目安は？｜「耐用年数15年」の意味と、工場配管で年数より先に見ること",
    summary: "「配管の耐用年数15年」は税金の計算のための年数です。国税庁・厚生労働省・国土交通省の資料をもとに、工場配管の更新時期を「今の状態」で判断する考え方を解説します。",
    audience: "client",
  },
  {
    href: "/column/pipefitter-safety/",
    published: "2026-12-15",
    date: "2026年12月15日",
    title: "配管工の仕事は危ない？｜労働災害のデータと、作業前に行う危険予知（KY）",
    summary: "厚生労働省の労働災害のデータで建設業の現状を整理し、配管の現場で行う危険予知（KY）・指差呼称・特別教育と、求人で確認したい安全のことを解説します。",
    audience: "jobseeker",
    visuals: ["constdeaths", "ky4", "pointcall"],
  },
  {
    href: "/column/pipe-material/",
    published: "2026-12-01",
    date: "2026年12月1日",
    title: "配管の材質の選び方｜鋼管・ステンレス・塩ビ管と、工場配管で考える3つの条件",
    summary: "配管の材質を決める「流体・温度・設置場所」の3つの条件と、国土交通省の標準仕様書にある系統ごとの管の種類を、施工事例をもとに解説します。",
    audience: "client",
    visuals: ["threeconds", "bysystem", "pipetypes"],
  },
  {
    href: "/column/overtime-cap/",
    published: "2026-11-15",
    date: "2026年11月15日",
    title: "建設業の残業上限規制（2024年4月〜）とは｜配管工の残業・休日と、求人で確認したいこと",
    summary: "2024年4月から建設業にも適用された残業の上限を厚生労働省の資料で整理し、配管工の求人を見るときに確認したいポイントを解説します。",
    audience: "jobseeker",
    visuals: ["overtimecap", "workdays", "dayclock"],
  },
  {
    href: "/column/pipe-support-frame/",
    published: "2026-11-05",
    date: "2026年11月5日",
    title: "配管架台とは｜役割と、製作から据付まで一社で頼むメリット",
    summary: "配管や機器を支える架台の役割と、ご相談から据付までの流れ、屋外配管での注意点を、施工事例をもとに解説します。",
    audience: "client",
    visuals: ["frame", "outdoor", "onestop"],
  },
  {
    href: "/column/tig-arc-welding/",
    published: "2026-10-29",
    date: "2026年10月29日",
    title: "TIG溶接とアーク溶接の違い｜配管での使われ方と、溶接工になるには",
    summary: "TIG溶接と被覆アーク溶接の違いを比較表で整理し、配管工事での使われ方や、溶接工に必要な特別教育・資格、求人データを紹介します。",
    audience: "jobseeker",
    visuals: ["arcfamily", "twohands", "weldratio"],
  },
  {
    href: "/column/shutdown-piping-work/",
    published: "2026-10-22",
    date: "2026年10月22日",
    title: "工場の休止期間に配管工事を終わらせるには｜段取りの流れとポイント",
    summary: "定期修理や長期休暇など、限られた休止期間のうちに配管の更新・改修を終わらせるための段取りを解説します。",
    audience: "client",
    visuals: ["flow", "spool", "calendar"],
  },
  {
    href: "/column/construction-aging/",
    published: "2026-10-22",
    date: "2026年10月22日",
    title: "建設業の高齢化と人手不足｜データで見る現状と、若手が育つ現場づくり",
    summary: "国土交通省のデータで、建設業の働き手の減少と高齢化を整理し、健やかラインの取り組みを紹介します。",
    audience: "jobseeker",
    visuals: ["workers", "age", "handover"],
  },
  {
    href: "/column/pipefitter-job/",
    published: "2026-10-22",
    date: "2026年10月22日",
    title: "配管工の仕事内容と年収｜未経験から一人前になるまで",
    summary: "配管工の仕事・年収・求人の多さを厚生労働省のデータで紹介し、未経験から一人前になるまでの目安を解説します。",
    audience: "jobseeker",
    visuals: ["income", "jobratio", "steps"],
  },
  {
    href: "/column/direct-contract/",
    published: "2026-10-22",
    date: "2026年10月22日",
    title: "多重下請と直接依頼の違い｜配管工事を直接頼むメリット",
    summary: "国土交通省のデータをもとに、多重下請構造の仕組みと、施工する会社へ直接ご依頼いただくメリットを解説します。",
    audience: "client",
    visuals: ["tiers", "deep", "direct"],
  },
];
