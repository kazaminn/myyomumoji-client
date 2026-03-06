import { useCallback, useEffect, useRef, useState } from 'react';
import { Copy, Download, Plus, Share2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ApiError } from '@/api/http';
import { getProfile } from '@/api/profiles';
import { Button } from '@/components/aria/Button';
import { toastQueue } from '@/components/aria/ToastQueue';
import { CardPreview } from '@/components/ui/CardPreview';
import { fontPresets } from '@/domain/presets/typographyPresets';
import type { ProfileResponse } from '@/types/profile';

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getProfile(id)
      .then((data) => {
        setProfile(data);
        setError(null);
      })
      .catch((err) => {
        if (err instanceof ApiError && err.status === 404) {
          setError('プロフィールが見つかりませんでした。');
        } else {
          setError('データの取得に失敗しました。');
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleCopy = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toastQueue.add({ title: `${label}をコピーしました` }, { timeout: 3000 });
    } catch {
      toastQueue.add({ title: 'コピーに失敗しました' });
    }
  }, []);

  const handleSaveImage = useCallback(async () => {
    if (!cardRef.current) return;
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: null,
      });
      const link = document.createElement('a');
      link.download = `myyomumoji-${id}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      toastQueue.add({ title: '画像の保存に失敗しました' });
    }
  }, [id]);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'MyYomuMoji Card', url });
      } catch {
        // User cancelled
      }
    } else {
      await handleCopy(url, 'URL');
    }
  }, [handleCopy]);

  if (loading) {
    return (
      <div className="mx-auto max-w-140 px-4 py-7">
        <div className="flex h-85 items-center justify-center rounded-2xl border border-main bg-surface">
          <span className="text-sm text-muted">読み込み中...</span>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="mx-auto max-w-140 px-4 py-7 text-center">
        <p className="mb-4 text-body">{error}</p>
        <Link
          to="/create"
          className="text-sm font-medium text-link underline hover:text-link-hover"
        >
          新しいカードを作成する
        </Link>
      </div>
    );
  }

  const { preferences, nickname } = profile;
  const publicUrl = profile.metadata.publicUrl;

  // フォント表示名を推定
  const fontDisplayName =
    fontPresets.find((p) =>
      preferences.typography.fontFamily.includes(
        p.fontFamily.split(',')[0].replace(/"/g, '').trim()
      )
    )?.name ??
    preferences.typography.fontFamily.split(',')[0].replace(/"/g, '').trim();

  return (
    <div className="mx-auto max-w-140 px-4 py-7">
      {/* カードプレビュー */}
      <CardPreview
        cardRef={cardRef}
        fontFamily={preferences.typography.fontFamily}
        fontDisplayName={fontDisplayName}
        fontSize={preferences.typography.fontSize}
        bold={preferences.typography.fontWeight >= 700}
        lineHeight={preferences.typography.lineHeight}
        fg={preferences.colors.foreground}
        bg={preferences.colors.background}
        nickname={nickname}
      />

      {/* ID/URL セクション */}
      <div className="mt-5 rounded-xl border border-main bg-surface p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold tracking-wide text-muted">
              ID
            </span>
            <div className="font-mono text-base font-bold text-body">
              {profile.profileId}
            </div>
          </div>
          <Button
            variant="secondary"
            onPress={() => handleCopy(profile.profileId, 'ID')}
          >
            <Copy className="h-3.5 w-3.5" />
            IDをコピー
          </Button>
        </div>
        <div className="flex items-center gap-2 rounded-md bg-base p-2">
          <code className="flex-1 overflow-hidden font-mono text-[11px] text-ellipsis whitespace-nowrap text-muted">
            {publicUrl}
          </code>
          <Button
            variant="primary"
            onPress={() => handleCopy(publicUrl, 'URL')}
          >
            <Copy className="h-3.5 w-3.5" />
            URLをコピー
          </Button>
        </div>
      </div>

      {/* アクションボタン */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button
          variant="secondary"
          onPress={handleSaveImage}
          className="w-full"
        >
          <Download className="h-3.5 w-3.5" />
          画像で保存
        </Button>
        <Button variant="secondary" onPress={handleShare} className="w-full">
          <Share2 className="h-3.5 w-3.5" />
          SNSでシェア
        </Button>
      </div>
      <div className="mt-2">
        <Button
          variant="secondary"
          onPress={() => {
            window.location.href = '/create';
          }}
          className="w-full"
        >
          <Plus className="h-3.5 w-3.5" />
          新しいカードを作成する
        </Button>
      </div>
    </div>
  );
}
