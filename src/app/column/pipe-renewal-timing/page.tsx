import type { Metadata } from "next";
import Link from "next/link";
import { BarChart, Bullets, ColumnArticle, CtaButtons, H2, P, StepFlow } from "@/components/ColumnParts";
import { pageMeta } from "@/lib/seo";

const path = "/column/pipe-renewal-timing/";
const title = "配管の更新時期の目安は？｜「耐用年数15年」の意味と、工場配管で年数より先に見ること";
const description =
  "「配管の耐用年数は15年」とよく言われますが、これは税金の計算（減価償却）のための年数で、交換の時期を示すものではありません。国税庁・厚生労働省・国土交通省の資料をもとに、工場配管の更新時期を「年数」ではなく「状態」で判断する考え方を、尼崎の配管工事会社が解説します。";

export const metadata: Metadata = pageMeta({ title, description, path });

/** 出典 */
const NTA_TABLE = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/pdf/2100_01.pdf";
const MHLW_RENEWAL = "https://www.mhlw.go.jp/file/06-Seisakujouhou-10900000-Kenkoukyoku/kousinkijyun_2.pdf";
const MLIT_HOZEN = "https://www.mlit.go.jp/common/001124139.pdf";

/** 劣化の4つの形と、その原因（国土交通省「国家機関の建築物等の保全の現況」の整理をもとに、配管に当てはめた） */
const signs: [string, string][] = [
  ["腐食（さび）", "外面のさび、塗装のはがれ、配管を支える金具や架台のさび"],
  ["変形", "配管のたわみ、継手・フランジまわりのずれ"],
  ["変質", "塩ビ管などの樹脂の変色・硬くなる・ひびが入る"],
  ["破損", "継手まわりのにじみ、保温材の破れや濡れ"],
];

export default function Page() {
  return (
    <ColumnArticle
      title={title}
      heroTitle="配管の更新時期の目安は？"
      lead="「配管の耐用年数は15年」は、本当に交換の目安なのか。国の資料と、私たちの施工事例をもとに整理します。"
      path={path}
      published="2027-01-01"
      publishedLabel="2027年1月1日"
      description={description}
      sources={[
        { label: "国税庁「主な減価償却資産の耐用年数表」（建物附属設備：給排水・衛生設備、ガス設備）", url: NTA_TABLE },
        { label: "厚生労働省「参考資料 実使用年数に基づく更新基準の設定例」表-1・表-4（水道の管路）", url: MHLW_RENEWAL },
        { label: "国土交通省 大臣官房官庁営繕部「国家機関の建築物等の保全の現況」（平成28年3月）", url: MLIT_HOZEN },
      ]}
      summary={
        <p>
          よく聞く「配管の耐用年数15年」は、税金の計算（減価償却）のために国が決めた年数で、
          <strong className="text-ai">配管がいつ傷むかを示すものではありません</strong>
          。実際の傷み方は、何を流すか・温度・置く場所で大きく変わります。水道の管路でも、法定耐用年数の40年に対して、管の種類や継手によって40〜80年の「実使用年数」の設定例が示されています。工場配管の更新は、
          <strong className="text-ai">年数ではなく、さび・変形・変質・破損といった今の状態を見て決める</strong>
          のが確実です。
        </p>
      }
    >
      <H2>「耐用年数15年」は、交換の時期ではない</H2>
      <P>
        国税庁の「主な減価償却資産の耐用年数表」では、建物附属設備のうち「給排水・衛生設備、ガス設備」の耐用年数は15年とされています。これは、設備にかかったお金を何年に分けて経費にするか（減価償却）を決めるための年数です。
      </P>
      <P>
        そのため、15年を過ぎたからすぐに替えなければいけない、15年たっていないから大丈夫、ということにはなりません。帳簿の上の年数と、現場の配管の状態は、分けて考える必要があります。
      </P>

      <H2>同じ「配管」でも、年数は目的と条件で変わる</H2>
      <P>
        たとえば水道の管路について、厚生労働省の資料では、更新の基準の初期設定値（法定耐用年数）を40年としています。一方で、実際に使われてきた年数をもとにした「実使用年数」の設定例は、管の種類や継手によって40〜80年と幅があり、地質や土壌の腐食性など、管が置かれた環境も考えて決めるとされています。
      </P>
      <BarChart
        caption="配管・管路に関わる「年数」の例"
        note="国税庁「主な減価償却資産の耐用年数表」、厚生労働省「実使用年数に基づく更新基準の設定例」より"
        unit="年"
        rows={[
          { label: "税法上", value: 15, highlight: true },
          { label: "水道 法定", value: 40 },
          { label: "水道 実使用", value: 80 },
        ]}
      />
      <p className="mt-3 text-[13px] leading-relaxed text-steel">
        ※「税法上」は建物附属設備（給排水・衛生設備、ガス設備）の耐用年数です。「水道 法定」「水道 実使用」は、地中に埋める水道の管路の例です。「水道 実使用」の設定例は管の種類・継手によって40〜80年で、グラフはその最も長い例です。工場の中の配管の寿命を示すものではありません。
      </p>
      <P>
        工場やプラントの配管は、水道管よりも条件の幅が広く、薬剤や蒸気、熱いお湯を流すこともあれば、屋外で雨にさらされることもあります。何を流すか・温度・どこに置くかによって、傷み方は大きく変わります。
      </P>
      <p className="mt-4 text-[15px]">
        <Link href="/column/pipe-material/" className="text-ai underline underline-offset-4">
          配管の材質の選び方（流体・温度・設置場所の3つの条件）
        </Link>
      </p>

      <H2>年数より先に見たい、配管の4つの状態</H2>
      <P>
        国土交通省の資料では、建築設備の劣化を「腐食（さび等）」「変形」「変質」「破損」に分け、その原因として水・熱・薬品・外からの力をあげています。点検は、主に目で見ることや動作の確認、測定で行うとされています。配管に当てはめると、次のような状態が更新を考えるきっかけになります。
      </P>
      <div data-reveal className="mt-8 overflow-hidden rounded-[16px] bg-white">
        <dl>
          {signs.map(([k, v], i) => (
            <div key={k} className={`grid gap-1 px-5 py-4 md:grid-cols-[160px_1fr] md:gap-4 md:px-8 ${i > 0 ? "border-t border-line" : ""}`}>
              <dt className="text-[13px] font-bold text-ai md:text-[14px]">{k}</dt>
              <dd className="text-[15px] leading-relaxed text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <P>
        気になる場所があれば、写真を撮っておくと、ご相談のときに話が早く進みます。配管だけでなく、配管を支える金具や架台の状態もあわせて見ておくのがおすすめです。
      </P>

      <H2>事例：薬剤と熱で傷んだ配管を更新</H2>
      <P>
        尼崎市内の金属加工工場で、電解槽まわりの薬剤配管を更新しました。古い配管が薬剤と熱の影響で傷んでいたため、耐熱塩ビ管とHIVP管（50A）に入れ替えています。2名で3日間の工事です。「電解槽の蓋を開け閉めするので、配管支持を取らないでほしい」というご要望に、継手とフランジの配置を工夫してお応えしました。
      </P>
      <p className="mt-4 text-[15px]">
        <Link href="/works/amagasaki-electrolytic-cell-piping-2026-04/" className="text-ai underline underline-offset-4">
          この施工事例を詳しく見る
        </Link>
      </p>

      <H2>更新を決めたら：工場を止める時間を短くする段取り</H2>
      <P>工場の配管の更新は、操業を止められる期間が限られることがほとんどです。次の順で準備すると、止める時間を短くできます。</P>
      <StepFlow
        steps={[
          { title: "今の状態を見る", body: "傷んでいる場所と範囲、流しているもの、温度を確認します。図面がなくても、現場を拝見して確認します。" },
          { title: "材質と配管のルートを見直す", body: "同じ材質で替えるか、条件に合った材質に変えるかを決めます。使う人の目線で、バルブの操作や点検のしやすさも考えます。" },
          { title: "休止期間の前に、配管を製作しておく", body: "現場の寸法に合わせて、できるところまで先に作っておけば、休止中は取付けと接続が中心になり、作業時間を短くできます。" },
          { title: "休止期間に取付け・接続", body: "製作から取付けまで一社で行うことで、寸法の行き違いや連絡の待ち時間を減らせます。" },
        ]}
      />
      <p className="mt-4 text-[15px]">
        <Link href="/column/shutdown-piping-work/" className="text-ai underline underline-offset-4">
          工場の休止期間に配管工事を終わらせるには
        </Link>
      </p>

      <H2>ご相談のときに教えていただきたいこと</H2>
      <Bullets
        items={[
          "気になっている配管の場所と、写真",
          "流しているもの（水・蒸気・エア・薬剤など）と、おおよその温度",
          "今の配管の材質と、使い始めたおおよその時期（わかれば）",
          "工事できる期間（工場の休止期間など）",
        ]}
      />
      <P>
        健やかラインは、兵庫県尼崎市を拠点に、関西一円で工場・プラントの配管工事を行っています。配管の製作から取付け、配管を支える架台まで一社でお受けします。お見積りは無料です。
      </P>

      <CtaButtons primary={{ href: "/request/", label: "配管の更新を相談する" }} secondary={{ href: "/works/", label: "施工事例を見る" }} />
    </ColumnArticle>
  );
}
