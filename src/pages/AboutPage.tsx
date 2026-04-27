import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold text-body">使い方</h1>

      <p className="mb-8 leading-relaxed text-body">
        MyYomuMoji は、自分にとって読みやすいフォント・文字サイズ・配色の設定をカードにまとめ、共有できるサービスです。
      </p>

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-bold text-body">基本の流れ</h2>
        <ol className="list-decimal space-y-2 pl-6 leading-relaxed text-body">
          <li>
            ホームの「新しいカードを作成する」、または
            <Link to="/create" className="ml-1 text-primary underline">
              作成ページ
            </Link>
            を開きます。
          </li>
          <li>フォント・文字サイズ・行間・太字・配色を選び、プレビューで確認します。</li>
          <li>必要に応じて名前（任意）を入力し、カードを作成します。</li>
          <li>発行された共有URLを、伝えたい相手に送ります。</li>
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-bold text-body">こんなときに</h2>
        <ul className="list-disc space-y-2 pl-6 leading-relaxed text-body">
          <li>家族や同僚に「自分が読みやすい文字」の見本を渡したいとき</li>
          <li>資料やチャットの文字設定について希望を伝えたいとき</li>
          <li>自分用のメモとして、好みの読みやすさを保存しておきたいとき</li>
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-body">注意事項</h2>
        <p className="leading-relaxed text-body">
          共有URLを知っている人は誰でもカードを閲覧できます。情報の取り扱いについては
          <Link to="/privacy" className="mx-1 text-primary underline">
            プライバシーポリシー
          </Link>
          をご確認ください。
        </p>
      </section>
    </div>
  );
}
