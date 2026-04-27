export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold text-body">プライバシーポリシー</h1>
      <p className="mb-6 leading-relaxed text-body">
        MyYomuMoji（以下「本サービス」）では、以下のとおり利用者情報を扱います。
      </p>
      <ul className="mb-8 list-disc space-y-3 pl-6 leading-relaxed text-body">
        <li>
          本サービスは診断ジェネレーター型のサービスです。利用者が入力した名前（任意）およびフォント設定は、共有用URL発行のためサーバーに保存され、期限なく保持されます。
        </li>
        <li>
          共有URLはランダムな識別子で生成されますが、URLを知っている方は該当の設定にアクセスできます。公開される前提でご利用ください。
        </li>
        <li>設定のセルフ削除機能はありません。削除をご希望の場合は下記連絡先までご連絡ください。</li>
        <li>お使いのブラウザにも設定を保存します。</li>
        <li>サーバーで不具合が起きた際の調査用に、エラーの記録を一時的に残す場合があります。利用者を特定する目的では使いません。</li>
        <li>Cookieおよびアクセス解析ツール（Google Analytics等）は使用していません。</li>
        <li>
          連絡先：contact@kazamitte.com
        </li>
      </ul>
      <p className="text-sm text-muted">最終更新日：2026年4月27日</p>
    </div>
  );
}
