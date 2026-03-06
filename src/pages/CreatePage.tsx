import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApiError } from '@/api/http';
import { createProfile } from '@/api/profiles';
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
} from '@/components/aria/Tabs';
import { toastQueue } from '@/components/aria/ToastQueue';
import { CreateForm, type PreviewState } from '@/components/form/CreateForm';
import { CardPreview } from '@/components/ui/CardPreview';
import { colorPresets } from '@/domain/presets/colorPresets';
import { getFontPresetById } from '@/domain/presets/typographyPresets';
import type { CreateProfileInput } from '@/types/profile';

const defaultPreview: PreviewState = {
  fontFamily: getFontPresetById('gothic-os')!.fontFamily,
  fontDisplayName: 'ゴシック体',
  fontSize: 18,
  bold: false,
  lineHeight: 1.6,
  fg: colorPresets[0].foreground,
  bg: colorPresets[0].background,
  nickname: '',
};

export default function CreatePage() {
  const navigate = useNavigate();
  const [preview, setPreview] = useState<PreviewState>(defaultPreview);
  const [isPending, setIsPending] = useState(false);
  const previewRef = useRef(preview);

  const handleStateChange = useCallback((state: PreviewState) => {
    previewRef.current = state;
    setPreview(state);
  }, []);

  const handleSubmit = useCallback(
    async (payload: CreateProfileInput) => {
      if (isPending) return;
      setIsPending(true);
      try {
        const result = await createProfile(payload);
        toastQueue.add({ title: 'カードを作成しました' }, { timeout: 3000 });
        navigate(`/p/${result.profileId}`);
      } catch (err) {
        if (err instanceof ApiError) {
          toastQueue.add({
            title: 'エラーが発生しました',
            description: err.details?.[0]?.message ?? err.message,
          });
        } else {
          toastQueue.add({ title: 'エラーが発生しました' });
        }
      } finally {
        setIsPending(false);
      }
    },
    [isPending, navigate]
  );

  const cardProps = {
    fontFamily: preview.fontFamily,
    fontDisplayName: preview.fontDisplayName,
    fontSize: preview.fontSize,
    bold: preview.bold,
    lineHeight: preview.lineHeight,
    fg: preview.fg,
    bg: preview.bg,
    nickname: preview.nickname,
  };

  return (
    <div className="mx-auto max-w-280 px-4 py-5">
      {/* モバイル: Tabs */}
      <div className="md:hidden">
        <h1 className="mb-1 text-[22px] font-bold text-body">
          あなたの読みやすさカードをつくる
        </h1>
        <p className="mb-5 text-[13px] leading-relaxed text-muted">
          設定を選んで「プレビュー」タブで確認できます。
        </p>
        <Tabs>
          <TabList aria-label="表示切替">
            <Tab id="settings">設定</Tab>
            <Tab id="preview">プレビュー</Tab>
          </TabList>
          <TabPanels>
            <TabPanel id="settings">
              <CreateForm
                onStateChange={handleStateChange}
                onSubmit={handleSubmit}
                isPending={isPending}
              />
            </TabPanel>
            <TabPanel id="preview">
              <CardPreview {...cardProps} compact />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </div>

      <div className="hidden gap-7 md:flex md:items-start">
        <div className="min-w-75 flex-[1_1_420px]">
          <h1 className="mb-1 text-[22px] font-bold text-body">
            あなたの読みやすさカードをつくる
          </h1>
          <p className="mb-6 text-[13px] leading-relaxed text-muted">
            設定を選んで右のカードで確認できます。
          </p>
          <CreateForm
            onStateChange={handleStateChange}
            onSubmit={handleSubmit}
            isPending={isPending}
          />
        </div>
        <div className="sticky top-5 min-w-75 flex-[1_1_380px]">
          <CardPreview {...cardProps} />
        </div>
      </div>
    </div>
  );
}
