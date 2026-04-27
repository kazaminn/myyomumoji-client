import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/aria/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <p className="mb-2 text-sm font-medium text-muted">404</p>
      <h1 className="mb-4 text-2xl font-bold text-body">
        ページが見つかりませんでした
      </h1>
      <p className="mb-8 leading-relaxed text-muted">
        URLが間違っているか、ページが削除された可能性があります。
      </p>
      <Button
        variant="primary"
        onPress={() => navigate('/')}
        className="px-8 py-3 text-base"
      >
        ホームに戻る
      </Button>
    </div>
  );
}
