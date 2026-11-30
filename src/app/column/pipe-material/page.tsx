import type { Metadata } from "next";
import Link from "next/link";
import { Bullets, ColumnArticle, CtaButtons, H2, P } from "@/components/ColumnParts";
import { pageMeta } from "@/lib/seo";

const path = "/column/pipe-material/";
const title = "配管の材質の選び方｜鋼管・ステンレス・塩ビ管と、工場配管で考える3つの条件";
const description =
  "配管の材質は「何を流すか」「温度」「どこに置くか」で決まります。国土交通省の標準仕様書で系統ごとの管の種類を整理し、尼崎の配管工事会社が施工事例をもとに、工場配管の材質選びで考えることを解説します。";

export const metadata: Metadata = pageMeta({ title, description, path });

/** 出典：国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版」 */
const MLIT_SPEC = "https://www.mlit.go.jp/gobuild/content/001879267.pdf";
const MLIT_PRESS = "https://www.mlit.go.jp/report/press/eizen04_hh_000039.html";

/**
 * 系統ごとの管の例。出典の表に用途がはっきり書かれている行だけを抜き出した（一部）。
 * [系統, 管の例, 出典の表]
 */
const bySystem: [string, string[], string][] = [
  [
    "冷却水",
    ["配管用炭素鋼鋼管（白管）JIS G 3452", "配管用ステンレス鋼鋼管 JIS G 3459"],
    "表2.2.1",
  ],
  [
    "蒸気",
    [
      "配管用炭素鋼鋼管（黒管）JIS G 3452（蒸気給気管）",
      "圧力配管用炭素鋼鋼管（黒管）JIS G 3454（蒸気給気管・蒸気還管）",
      "一般配管用ステンレス鋼鋼管 JIS G 3448（蒸気還管）",
    ],
    "表2.2.3",
  ],
  [
    "給水",
    ["水道用硬質ポリ塩化ビニル管（VP・HIVP）JIS K 6742", "水道用硬質塩化ビニルライニング鋼管 JWWA K 116"],
    "表2.2.6",
  ],
  [
    "排水",
    ["硬質ポリ塩化ビニル管（VP・VU）JIS K 6741", "排水用硬質塩化ビニルライニング鋼管 WSP 042"],
    "表2.2.8",
  ],
];

/** 材質を決める3つの条件。例はサイト掲載済みの施工事例・よくある質問の事実だけ */
const conditions = [
  [
    "何を流すか（流体）",
    "水・蒸気・エア・薬剤など、流すものによって使える管が変わります。尼崎市内の金属加工工場では、電解槽まわりの薬剤配管を、耐熱塩ビ管とHIVP管（50A）で更新しました。",
  ],
  [
    "温度はどのくらいか",
    "同じ水でも、温度によって使う管が変わります。国の標準仕様書でも、給水には塩ビライニング鋼管（SGP-VA）、給湯には耐熱性の塩ビライニング鋼管（SGP-HVA）と分けられています。上の金属加工工場の配管は、薬剤と熱の影響で傷んでいたため、入れ替えることになりました。",
  ],
  [
    "どこに置くか（屋内・屋外）",
    "屋外の配管は雨にさらされます。奈良県内の化学工場では、屋外の冷却水配管に白管（亜鉛めっき鋼管）を使い、架台の材料や塗装、配管の勾配の付け方まで考えて、水はけとさびに気を配りました。",
  ],
];

function SystemTable() {
  return (
    <>
      {/* スマホ：系統ごとのカード */}
      <ul data-reveal-stagger="90" className="mt-8 space-y-4 md:hidden">
        {bySystem.map(([sys, pipes, table]) => (
          <li key={sys} className="rounded-[12px] bg-white p-5">
            <p className="text-[15px] font-bold text-ai">{sys}</p>
            <ul className="mt-2 space-y-1">
              {pipes.map((p) => (
                <li key={p} className="text-[14px] leading-relaxed text-ink">・{p}</li>
              ))}
            </ul>
            <p className="mt-2 text-[12px] text-steel">標準仕様書 {table}</p>
          </li>
        ))}
      </ul>
      {/* PC：表 */}
      <div data-reveal className="mt-8 hidden md:block">
        <table className="w-full border-collapse text-left text-[14px] leading-relaxed">
          <thead>
            <tr>
              <th className="w-[16%] border-b-2 border-pipe py-3 pr-3 font-bold text-ai">系統</th>
              <th className="border-b-2 border-pipe px-3 py-3 font-bold text-ai">管の種類の例（規格）</th>
              <th className="w-[14%] border-b-2 border-pipe px-3 py-3 font-bold text-ai">出典の表</th>
            </tr>
          </thead>
          <tbody>
            {bySystem.map(([sys, pipes, table]) => (
              <tr key={sys}>
                <th className="border-b border-line py-3 pr-3 font-bold text-ink">{sys}</th>
                <td className="border-b border-line px-3 py-3 text-ink">
                  {pipes.map((p) => (
                    <span key={p} className="block">{p}</span>
                  ))}
                </td>
                <td className="border-b border-line px-3 py-3 text-steel">{table}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-steel">
        ※ 出典：国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版」の管の表から、用途がはっきり書かれている行の一部を抜き出したものです。国の建物（官庁営繕）の設備工事のための基準です。工場・プラントの配管では、設計図や発注者の仕様に合わせて材質を決めます。
      </p>
    </>
  );
}

export default function Page() {
  return (
    <ColumnArticle
      title={title}
      heroTitle="配管の材質の選び方"
      lead="鋼管、ステンレス、塩ビ管。工場の配管を新しくするとき、材質はどう決めればよいのか。国の標準仕様書と、私たちの施工事例をもとに解説します。"
      path={path}
      published="2026-12-01"
      publishedLabel="2026年12月1日"
      description={description}
      sources={[
        { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版」表2.2.1・2.2.3・2.2.6・2.2.8", url: MLIT_SPEC },
        { label: "国土交通省「公共建築工事標準仕様書等の改定について」（令和7年3月27日）", url: MLIT_PRESS },
      ]}
      summary={
        <p>
          配管の材質は、<strong className="text-ai">「何を流すか」「温度」「どこに置くか」の3つの条件</strong>
          で決まります。国の標準仕様書でも、冷却水・蒸気・給水・排水といった系統ごとに、使う管の種類が分けて定められています。薬剤の配管のように、系統と温度の組み合わせが現場ごとに違う場合は、今の配管の傷み方も見たうえで決めるのが確実です。
        </p>
      }
    >
      <H2>材質を決める3つの条件</H2>
      <ol className="mt-8 space-y-8">
        {conditions.map(([t, b], i) => (
          <li key={t} data-reveal className="grid gap-2 md:grid-cols-[72px_1fr] md:gap-6">
            <p className="font-display text-[36px] font-light leading-none text-pipe">0{i + 1}</p>
            <div>
              <h3 className="text-[18px] leading-relaxed text-ink md:text-[20px]">{t}</h3>
              <p className="mt-2 text-[15px] leading-[2.1] text-steel md:text-base">{b}</p>
            </div>
          </li>
        ))}
      </ol>

      <H2>国の標準仕様書では、系統ごとに管が決まっている</H2>
      <P>
        国土交通省の「公共建築工事標準仕様書（機械設備工事編）」では、冷温水・冷却水、蒸気、給水・給湯、排水といった系統ごとに、使う管の種類と規格（JIS など）が表で定められています。主なものを抜き出すと、次のとおりです。
      </P>
      <SystemTable />
      <P>
        同じ「配管用炭素鋼鋼管（JIS G 3452）」でも、冷却水には白管、蒸気には黒管と、使い分けられています。標準仕様書では、蒸気・高温水・油の管に使う鋼管の継手について「亜鉛めっきを施さないものとする」とされています。
      </P>

      <H2>事例：薬剤と熱で傷んだ配管を、耐熱塩ビ管で更新</H2>
      <P>
        尼崎市内の金属加工工場で、電解槽まわりの薬剤配管を、耐熱塩ビ管とHIVP管（50A）で更新しました。2名で3日間の工事です。「電解槽の蓋を開け閉めするので、配管支持を取らないでほしい」というご要望に、継手とフランジの配置を工夫してお応えしています。
      </P>
      <p className="mt-4 text-[15px]">
        <Link href="/works/amagasaki-electrolytic-cell-piping-2026-04/" className="text-ai underline underline-offset-4">
          この施工事例を詳しく見る
        </Link>
      </p>

      <H2>事例：屋外の冷却水配管に白管を使用</H2>
      <P>
        奈良県内の化学工場の新築工事で、屋外に設置する冷却水配管を白管（亜鉛めっき鋼管）で施工し、配管を支える架台も製作しました。屋外のため、水はけとさびに気を配っています。
      </P>
      <p className="mt-4 text-[15px]">
        <Link href="/works/nara-chemical-plant-cooling-water-2025-08/" className="text-ai underline underline-offset-4">
          この施工事例を詳しく見る
        </Link>
      </p>

      <H2>ご相談のときに教えていただきたいこと</H2>
      <P>材質のご提案には、次のことがわかると話が早く進みます。わからない項目があっても、現場を拝見してご提案します。</P>
      <Bullets
        items={[
          "流すもの（水・蒸気・エア・薬剤など。薬剤なら名前）",
          "おおよその温度と圧力",
          "配管を置く場所（屋内・屋外、まわりの機器や作業スペース）",
          "今の配管の材質と、傷んでいる場所の写真",
          "工事できる期間（工場の休止期間など）",
        ]}
      />
      <P>
        健やかラインは、鋼管・塩ビ管の配管工事に加え、ステンレス配管のTIG溶接にも対応しています。配管の製作から取付け、配管を支える架台まで一社で行います。兵庫県尼崎市を拠点に、関西一円でお受けしています。お見積りは無料です。
      </P>

      <CtaButtons primary={{ href: "/request/", label: "配管の更新を相談する" }} secondary={{ href: "/works/", label: "施工事例を見る" }} />
    </ColumnArticle>
  );
}
