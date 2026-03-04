import { useNavigate } from "react-router-dom";
import { Button } from "@/components/aria/Button";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="mb-4 text-3xl font-bold text-body">MyYomuMoji</h1>
      <p className="mb-8 leading-relaxed text-muted">
        あなたの「読みやすさ」をカードにして、大切な人に伝えましょう。
        <br />
        フォント・文字サイズ・配色の設定をカードにまとめて共有できます。
      </p>
      <Button
        variant="primary"
        onPress={() => navigate("/create")}
        className="px-8 py-3 text-base"
      >
        新しいカードを作成する
      </Button>
    </div>
  );
}
