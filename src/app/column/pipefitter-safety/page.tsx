import type { Metadata } from "next";
import Link from "next/link";
import { BarChart, Bullets, ColumnArticle, CtaButtons, H2, P, StatTiles, StepFlow } from "@/components/ColumnParts";
import { daySchedule, dayScheduleNote, job } from "@/data/jobs";
import { pageMeta } from "@/lib/seo";

const path = "/column/pipefitter-safety/";
const title = "配管工の仕事は危ない？｜労働災害のデータと、現場で毎朝行う危険予知（KY）";
const description =
  "建設業は、労働災害による死亡者数が業種別でもっとも多い産業です。厚生労働省「令和6年 労働災害発生状況」のデータで現状を整理し、配管の現場で行われている危険予知（KY）・指差呼称・特別教育などの安全の仕組みと、求人で確認したいことを解説します。";

const MHLW_R6 = "https://www.mhlw.go.jp/content/11302000/001543320.pdf";
const ANZEN_KYT = "https://anzeninfo.mhlw.go.jp/yougo/yougo40_1.html";
const ANZEN_YUBISASHI = "https://anzeninfo.mhlw.go.jp/yougo/yougo72_1.html";
const MHLW_HARNESS = "https://www.mhlw.go.jp/content/11302000/000473567.pdf";
const ANZEN_ARC = "https://anzeninfo.mhlw.go.jp/yougo/yougo81_1.html";
const ANZEN_EDU = "https://anzeninfo.mhlw.go.jp/yougo/yougo50_1.html";

export const metadata: Metadata = pageMeta({ title, description, path });

/** 現場の安全の仕組み（各出典の説明をもとに整理） */
const safetyRows: [string, string, string][] = [
  ["危険予知（KY）", "作業の前に、ひそんでいる危険をみんなで出し合い、対策と行動目標を決める", "厚生労働省 職場のあんぜんサイト"],
  ["指差呼称", "確認するものを指で差し、名前と状態を声に出して確かめる", "厚生労働省 職場のあんぜんサイト"],
  ["フルハーネスの特別教育", "高さ2m以上で作業床を設けにくい場所で、フルハーネス型の墜落制止用器具を使う作業には特別教育が必要（学科4.5時間・実技1.5時間）", "厚生労働省（2019年2月施行）"],
  ["アーク溶接の特別教育", "アーク溶接の業務につくには、労働安全衛生法にもとづく特別教育が必要", "厚生労働省 職場のあんぜんサイト"],
];

/** 健やかラインの朝礼（src/data/jobs.ts の「ある1日の流れ」より） */
const morning = daySchedule.find((d) => d.time === "8:00");
const benefits = job.rows.find((r) => r.label === "待遇・福利厚生")?.value ?? "";
const providesGear = benefits.includes("作業着・ヘルメット・工具は全て支給");

function SafetyTable() {
  return (
    <div data-reveal className="mt-8 overflow-hidden rounded-[16px] bg-white">
      <dl>
        {safetyRows.map(([k, v, src], i) => (
          <div key={k} className={`grid gap-1 px-5 py-4 md:grid-cols-[200px_1fr] md:gap-4 md:px-8 ${i > 0 ? "border-t border-line" : ""}`}>
            <dt className="text-[13px] font-bold text-ai md:text-[14px]">{k}</dt>
            <dd className="text-[15px] leading-relaxed text-ink">
              {v}
              <span className="mt-0.5 block text-[12px] text-steel">{src}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Page() {
  return (
    <ColumnArticle
      title={title}
      heroTitle="配管工の仕事は危ない？"
      lead="建設業の労働災害のデータと、配管の現場で毎日行っている安全の仕組みを、正直に整理します。"
      path={path}
      published="2026-12-15"
      publishedLabel="2026年12月15日"
      description={description}
      sources={[
        { label: "厚生労働省「令和6年 労働災害発生状況について」（令和7年5月30日）", url: MHLW_R6 },
        { label: "厚生労働省 職場のあんぜんサイト 安全衛生キーワード「危険予知訓練（KYT）」", url: ANZEN_KYT },
        { label: "厚生労働省 職場のあんぜんサイト 安全衛生キーワード「指差呼称」", url: ANZEN_YUBISASHI },
        { label: "厚生労働省・都道府県労働局・労働基準監督署「安全帯が『墜落制止用器具』に変わります！」", url: MHLW_HARNESS },
        { label: "厚生労働省 職場のあんぜんサイト 安全衛生キーワード「アーク溶接」", url: ANZEN_ARC },
        { label: "厚生労働省 職場のあんぜんサイト 安全衛生キーワード「特別教育」", url: ANZEN_EDU },
      ]}
      summary={
        <p>
          正直にいうと、建設業は危険のある仕事です。厚生労働省によると、令和6年に労働災害で亡くなった方は全産業で746人、そのうち
          <strong className="text-ai">建設業は232人で、業種別でもっとも多い</strong>
          数字でした。だからこそ配管の現場では、作業前に危ないポイントを確認する
          <strong className="text-ai">危険予知（KY）</strong>
          や指差呼称、高い所や溶接の作業に必要な特別教育など、けがをしないための仕組みを毎日の仕事に組み込んでいます。求人を見るときは、こうした安全の取り組みと、新人が誰と組んで現場に出るのかを確認するのがおすすめです。
        </p>
      }
    >
      <H2>建設業の労働災害は、どのくらい起きている？</H2>
      <P>
        厚生労働省の「令和6年 労働災害発生状況」では、労働災害による死亡者数は全産業で746人（前年より9人減少）と、長期的には減って過去最少になりました。一方で業種別に見ると、建設業は232人（前年は223人）で、もっとも多くなっています。
      </P>
      <BarChart
        caption="労働災害による死亡者数（令和6年・主な業種）"
        note="厚生労働省「令和6年 労働災害発生状況について」より"
        unit="人"
        rows={[
          { label: "建設業", value: 232, highlight: true },
          { label: "第三次産業", value: 194 },
          { label: "製造業", value: 142 },
          { label: "陸上貨物運送", value: 108 },
        ]}
        legend="建設業は業種別でもっとも多い"
      />
      <StatTiles
        items={[
          { label: "建設業の死亡者数", value: "232人", sub: "令和6年（前年223人）" },
          { label: "建設業の死傷者数", value: "13,849人", sub: "休業4日以上・前年比3.9%減" },
        ]}
        note="厚生労働省「令和6年 労働災害発生状況について」より"
      />
      <P>
        同じ資料では、死亡災害は建設業・製造業・陸上貨物運送事業の3業種で全体の6割強を占め、過去10年間も同じ傾向だとされています。また全産業では、死亡災害の事故の型は「墜落・転落」「交通事故（道路）」「はさまれ・巻き込まれ」が多く、この3つで全体の56％を占めています。
      </P>
      <P>
        配管の仕事も、高い所での配管の取付けや、重い管・機器の運搬、溶接など、気をつけるべき作業があります。「危なくない仕事」ではないからこそ、決まった手順で危険を減らすことが大切です。
      </P>

      <H2>現場で行われている、けがをしないための仕組み</H2>
      <P>建設・製造の現場では、法律で決められた教育と、毎日の確認の習慣を組み合わせて安全を守ります。代表的なものは次のとおりです。</P>
      <SafetyTable />

      <H2>危険予知（KY）は、どうやって進める？</H2>
      <P>
        危険予知訓練（KYT）は、作業や職場にひそむ危険を見つけて解決する力を高める方法です。厚生労働省の職場のあんぜんサイトでは、次の「4ラウンド法」が紹介されています。
      </P>
      <StepFlow
        steps={[
          { title: "どんな危険がひそんでいるか", body: "作業の様子から危険を見つけ、チームで出し合います。" },
          { title: "これが危険のポイントだ", body: "とくに大事な危険を1〜2つにしぼり、指差し唱和で確認します。" },
          { title: "あなたならどうする", body: "危険のポイントへの具体的な対策を出し合います。" },
          { title: "私たちはこうする", body: "やることを決めて「チーム行動目標」にし、みんなで唱和します。" },
        ]}
      />
      <P>
        あわせて行われることが多いのが指差呼称です。同じサイトで紹介されている実験（1994年・鉄道総合技術研究所）では、操作ボタンの押し間違いは、何もしない場合の2.38％に対し、指差しと声出しの両方を行うと0.38％と、約6分の1になりました。指差呼称だけでミスがなくなるわけではありませんが、確認の精度を上げる方法とされています。
      </P>

      <H2>求人で確認したい「安全」のこと</H2>
      <P>安全への考え方は、求人票だけではわかりにくい部分です。応募の前や面接で、次の点を聞いてみると安心です。</P>
      <Bullets
        items={[
          "朝礼や危険予知（KY）を、毎日行っているか",
          "入社したばかりのうちは、誰と組んで、どんな作業から始めるのか",
          "ヘルメットや作業着、安全帯（墜落制止用器具）などの装備は、会社が用意するのか",
          "高い所の作業や溶接に必要な特別教育・資格を、会社で受けられるか",
        ]}
      />

      <H2>健やかラインの場合</H2>
      {morning && (
        <P>
          健やかラインでは、朝8:00に朝礼と危険予知（KY）を行います。{morning.body}
        </P>
      )}
      <P>
        {dayScheduleNote}
        {providesGear && "作業着・ヘルメット・工具は、すべて会社が支給します。"}
        溶接は、1年目を目安に資格の取得をめざし、費用は会社が負担します。
      </P>
      <P>
        どんな現場で、どんな作業をするのかは
        <Link href="/works/" className="text-ai underline underline-offset-4">
          施工事例
        </Link>
        で、溶接の特別教育や資格については
        <Link href="/column/tig-arc-welding/" className="text-ai underline underline-offset-4">
          TIG溶接とアーク溶接の違い（コラム）
        </Link>
        でも紹介しています。安全や働き方で気になることは、面接（1回のみ）の前でも、フォームから気軽に聞いてください。
      </P>

      <CtaButtons primary={{ href: "/recruit/", label: "採用情報を見る" }} secondary={{ href: "/contact/?type=recruit", label: "応募・質問する" }} />
    </ColumnArticle>
  );
}
