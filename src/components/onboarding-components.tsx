import React from 'react';
import { LoaderCircle } from 'lucide-react';
import { motion, useAnimationControls } from 'motion/react';
import { jobPortals } from '../utils/job-portals';
import { convertHsvColorToHex, themeColorPresets } from '../utils/theme-color';

type WelcomeIntroProps = {
  onComplete: () => void;
};

export function WelcomeIntro({ onComplete }: WelcomeIntroProps) {
  const titleAnimationControls = useAnimationControls();
  const buttonAnimationControls = useAnimationControls();
  const [isAnimating, setIsAnimating] = React.useState(false);

  const handleStartOnboarding = async () => {
    if (isAnimating) return;

    setIsAnimating(true);
    await Promise.all([
      titleAnimationControls.start({
        y: '-110vh',
        opacity: 0,
        transition: { duration: 0.58, ease: 'easeIn' },
      }),
      buttonAnimationControls.start({
        y: '-110vh',
        opacity: 0,
        transition: { duration: 0.54, delay: 0.08, ease: 'easeIn' },
      }),
    ]);
    onComplete();
  };

  return (
    <>
      <motion.h1
        className="absolute left-[20.1667%] top-[31.25%] z-1 m-0 h-[22%] w-[59.5%] text-center text-[44px] font-bold leading-[1.12] text-white"
        id="welcome-title"
        initial={{ y: 0, opacity: 1 }}
        animate={titleAnimationControls}
      >
        One CV.
        <br />
        Tailored for Every Job.
      </motion.h1>
      <motion.button
        className="absolute left-[40%] top-[64%] z-1 grid h-[8.75%] w-[20%] place-items-center rounded-[5px] border-0 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--theme-color,#777980)_30%,transparent),color-mix(in_srgb,var(--theme-color,#777980)_18%,transparent))] p-0 text-xs font-bold text-white cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_6px_18px_rgba(10,20,45,0.18)] backdrop-blur-[10px] backdrop-saturate-[1.5]"
        type="button"
        initial={{ y: 0, opacity: 1 }}
        animate={buttonAnimationControls}
        onClick={handleStartOnboarding}
        disabled={isAnimating}
      >
        Dive In
      </motion.button>
    </>
  );
}

export type OnboardingStep =
  | 'onboarding-2'
  | 'onboarding-3'
  | 'onboarding-4'
  | 'onboarding-5';

type OnboardingStepCardProps = {
  step: OnboardingStep;
  onNext: () => void;
  onSkip?: () => void;
  onBack?: () => void;
  preview: React.ReactNode;
  actionError?: string;
  isSaving?: boolean;
};

const onboardingStepCopy: Record<
  OnboardingStep,
  { title: string; description: string }
> = {
  'onboarding-2': {
    title: 'Your space, your colors.',
    description: 'Personalise Your App by giving your own unique colors',
  },
  'onboarding-3': {
    title: 'Upload your current CV',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean efficitur,',
  },
  'onboarding-4': {
    title: 'Choose three you actively open',
    description: 'Select your favorite portal to open quickly',
  },
  'onboarding-5': {
    title: 'All Set Lets Get Going!',
    description:
      'You are all ready, click the button below and start job hunting with Lamarin.',
  },
};

const onboardingPreviewClassNames: Record<OnboardingStep, string> = {
  'onboarding-2':
    'grid min-w-0 grow place-items-center bg-[color-mix(in_srgb,#2f3030_94%,var(--theme-secondary-color,#2f3030))]',
  'onboarding-3':
    'grid min-h-0 min-w-0 grow place-items-center bg-[color-mix(in_srgb,#2f3030_94%,var(--theme-secondary-color,#2f3030))]',
  'onboarding-4':
    'grid min-h-0 min-w-0 grow place-items-center overflow-hidden bg-[#2b2c36] p-3.75 box-border',
  'onboarding-5': 'grid min-w-0 grow place-items-center bg-[#2b2c36]',
};

export function OnboardingStepCard({
  step,
  onNext,
  onSkip,
  onBack,
  preview,
  actionError,
  isSaving = false,
}: OnboardingStepCardProps) {
  const { title, description } = onboardingStepCopy[step];
  const isFinalSteps = step === 'onboarding-4' || step === 'onboarding-5';
  const copyClassName = `flex w-[32.73%] shrink-0 basis-[32.73%] flex-col items-center justify-end ${isFinalSteps ? 'gap-2.5 px-3.75 py-3' : 'gap-3.75 p-3.75'}`;
  const spacerClassName = isFinalSteps
    ? 'min-h-3 w-full grow basis-auto'
    : 'h-[46%] w-[150px] shrink-0 basis-[46%]';
  const actionButtonBaseClassName =
    'grid w-[96%] shrink-0 place-items-center p-0 text-white font-bold cursor-pointer';
  const actionButtonSizeClassName = isFinalSteps
    ? 'h-8.75 basis-8.75'
    : 'h-[10%] basis-[10%]';

  return (
    <motion.div
      className="relative z-1 flex h-[calc(100%-60px)] w-[calc(100%-60px)] overflow-hidden rounded-[10px] bg-[#1c1c1e]"
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className={copyClassName}>
        <h2 className="m-0 w-full text-xl font-bold text-white">{title}</h2>
        <p className="m-0 w-full text-sm font-bold text-[#a4a4a5]">
          {description}
        </p>
        {actionError && (
          <p className="m-0 w-full text-sm text-red-300" role="alert">
            {actionError}
          </p>
        )}
        <div className={spacerClassName} />
        <button
          className={`${actionButtonBaseClassName} ${actionButtonSizeClassName} rounded-md border-0 bg-(--theme-color,#55575e) text-lg disabled:cursor-wait disabled:opacity-60`}
          type="button"
          onClick={onNext}
          disabled={isSaving}
        >
          {isSaving ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle
                className="size-4 animate-spin"
                aria-hidden="true"
              />
              Saving…
            </span>
          ) : step === 'onboarding-5' ? (
            'Start'
          ) : (
            'Next'
          )}
        </button>
        {step === 'onboarding-4' && onSkip && (
          <button
            className={`${actionButtonBaseClassName} ${actionButtonSizeClassName} rounded-md border border-white/15 bg-transparent text-sm text-white/80 hover:border-white/35 hover:text-white`}
            type="button"
            onClick={onSkip}
            disabled={isSaving}
          >
            Skip for now
          </button>
        )}
        {step === 'onboarding-5' && onBack && (
          <button
            className={`${actionButtonBaseClassName} ${actionButtonSizeClassName} rounded-md border border-white/15 bg-transparent text-sm text-white/80 hover:border-white/35 hover:text-white`}
            type="button"
            onClick={onBack}
          >
            Back
          </button>
        )}
      </div>
      <div className={onboardingPreviewClassNames[step]}>{preview}</div>
    </motion.div>
  );
}

type ThemeColorPickerProps = {
  themeColor: string | null;
  hue: number;
  saturation: number;
  brightness: number;
  onPointerUpdate: (event: React.PointerEvent<HTMLDivElement>) => void;
  onAdjustBrightness: (saturation: number, brightness: number) => void;
  onSelectPreset: (color: string) => void;
  onSelectAdjacentPreset: (direction: -1 | 1) => void;
  onReset: () => void;
};

export function ThemeColorPicker({
  themeColor,
  hue,
  saturation,
  brightness,
  onPointerUpdate,
  onAdjustBrightness,
  onSelectPreset,
  onSelectAdjacentPreset,
  onReset,
}: ThemeColorPickerProps) {
  const handleColorFieldPointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (event.target !== event.currentTarget) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    onPointerUpdate(event);
  };

  const handleColorFieldPointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      onPointerUpdate(event);
    }
  };

  return (
    <div className="flex h-[min(440px,calc(100%-36px))] min-h-75 w-[min(360px,calc(100%-36px))] flex-col gap-2.5 rounded-xl border border-white/[0.035] bg-[#232428] p-1.75 shadow-[0_14px_34px_rgba(0,0,0,0.24)]">
      <div
        className="picker-color-field relative min-h-0 grow overflow-hidden rounded-[7px] cursor-crosshair"
        role="slider"
        aria-label="Choose color saturation and brightness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(saturation * 100)}
        aria-valuetext={themeColor ?? 'No theme color selected'}
        style={{ '--picker-hue': hue } as React.CSSProperties}
        onPointerDown={handleColorFieldPointerDown}
        onPointerMove={handleColorFieldPointerMove}
      >
        <div
          className="absolute z-1 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white shadow-[0_2px_8px_rgba(0,0,0,0.38)] pointer-events-none"
          style={{
            left: `${saturation * 100}%`,
            top: `${(1 - brightness) * 100}%`,
            backgroundColor: convertHsvColorToHex(hue, saturation, brightness),
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-3 flex justify-center gap-5"
          aria-label="Adjust brightness"
        >
          <button
            className="grid h-6 w-6.5 place-items-center border-0 bg-transparent text-xl leading-none text-white/60 cursor-pointer hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            type="button"
            aria-label="Decrease brightness"
            onClick={() =>
              onAdjustBrightness(saturation, Math.max(0.08, brightness - 0.08))
            }
          >
            −
          </button>
          <button
            className="grid h-6 w-6.5 place-items-center border-0 bg-transparent text-xl leading-none text-white/60 cursor-pointer hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            type="button"
            aria-label="Increase brightness"
            onClick={() =>
              onAdjustBrightness(saturation, Math.min(1, brightness + 0.08))
            }
          >
            +
          </button>
        </div>
      </div>
      <div className="flex h-7.5 shrink-0 basis-7.5 items-center justify-between gap-1.75">
        <button
          className="grid h-7 w-4.75 shrink-0 basis-4.75 place-items-center border-0 bg-transparent text-[26px] leading-none text-white/70 cursor-pointer hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          type="button"
          aria-label="Previous colors"
          onClick={() => onSelectAdjacentPreset(-1)}
        >
          ‹
        </button>
        <div
          className="flex min-w-0 grow items-center justify-between gap-1.25 overflow-hidden"
          role="group"
          aria-label="Color presets"
        >
          {themeColorPresets.map((preset) => (
            <button
              key={preset.name}
              className={`h-6.25 w-6.25 shrink-0 basis-6.25 rounded-full border-0 p-0 shadow-[inset_0_1px_2px_rgba(255,255,255,0.42)] transition-[transform,outline-color] duration-140 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white ${themeColor === preset.color ? 'outline-2 outline-white/90 outline-offset-2' : ''}`}
              type="button"
              aria-label={`${preset.name} color`}
              aria-pressed={themeColor === preset.color}
              style={{ backgroundColor: preset.color }}
              onClick={() => onSelectPreset(preset.color)}
            />
          ))}
        </div>
        <button
          className="grid h-7 w-4.75 shrink-0 basis-4.75 place-items-center border-0 bg-transparent text-[26px] leading-none text-white/70 cursor-pointer hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          type="button"
          aria-label="Next colors"
          onClick={() => onSelectAdjacentPreset(1)}
        >
          ›
        </button>
      </div>
      <button
        className="h-8 shrink-0 basis-8 rounded-md border border-white/10 bg-transparent p-0 text-xs text-white/70 cursor-pointer transition-colors hover:border-[color-mix(in_srgb,var(--theme-secondary-color,#a9a9b0)_55%,transparent)] hover:bg-white/5 hover:text-white focus-visible:border-[color-mix(in_srgb,var(--theme-secondary-color,#a9a9b0)_55%,transparent)] focus-visible:bg-white/5 focus-visible:text-white"
        type="button"
        onClick={onReset}
      >
        Reset color
      </button>
    </div>
  );
}

type CvUploadProps = {
  onUploadPdf: (file: File) => Promise<unknown>;
};

export function CvUpload({ onUploadPdf }: CvUploadProps) {
  const [selectedCvFile, setSelectedCvFile] = React.useState<File | null>(null);
  const [fileErrorMessage, setFileErrorMessage] = React.useState('');
  const [isDraggingFile, setIsDraggingFile] = React.useState(false);
  const [isSavingResume, setIsSavingResume] = React.useState(false);
  const [isResumeSaved, setIsResumeSaved] = React.useState(false);

  const validateAndSaveCvFile = async (file: File | undefined) => {
    if (!file) return;

    if (!/\.pdf$/i.test(file.name)) {
      setSelectedCvFile(null);
      setIsResumeSaved(false);
      setFileErrorMessage('Choose a PDF file.');
      return;
    }

    setSelectedCvFile(file);
    setFileErrorMessage('');
    setIsResumeSaved(false);
    setIsSavingResume(true);

    try {
      await onUploadPdf(file);
      setIsResumeSaved(true);
    } catch (error) {
      setFileErrorMessage(
        error instanceof Error ? error.message : 'Could not save this CV.',
      );
    } finally {
      setIsSavingResume(false);
    }
  };

  const handleCvFileDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDraggingFile(false);
    void validateAndSaveCvFile(event.dataTransfer.files[0]);
  };

  const handleCvFileDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDraggingFile(true);
  };

  const handleCvFileInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    void validateAndSaveCvFile(event.currentTarget.files?.[0]);
    event.currentTarget.value = '';
  };

  return (
    <label
      className={`relative flex min-h-65 w-[min(70%,620px)] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/30 bg-[rgba(20,21,24,0.38)] p-8 text-center text-white cursor-pointer transition-[border-color,background-color,transform] duration-150 hover:border-(--theme-secondary-color,#a9a9b0) hover:bg-[rgba(20,21,24,0.58)] focus-within:border-(--theme-secondary-color,#a9a9b0) focus-within:bg-[rgba(20,21,24,0.58)] ${isDraggingFile ? 'scale-[1.015] border-(--theme-secondary-color,#a9a9b0) bg-[rgba(20,21,24,0.58)]' : ''}`}
      onDragOver={handleCvFileDragOver}
      onDragLeave={() => setIsDraggingFile(false)}
      onDrop={handleCvFileDrop}
    >
      <input
        className="absolute h-px w-px overflow-hidden [clip-path:inset(50%)] whitespace-nowrap"
        type="file"
        accept=".pdf,application/pdf"
        disabled={isSavingResume}
        onChange={handleCvFileInputChange}
      />
      <span
        className="grid size-12 place-items-center rounded-full border border-[color-mix(in_srgb,var(--theme-secondary-color,#a9a9b0)_54%,transparent)] text-[26px] leading-none text-(--theme-secondary-color,#a9a9b0)"
        aria-hidden="true"
      >
        {isSavingResume ? (
          <LoaderCircle className="size-6 animate-spin" />
        ) : (
          '↑'
        )}
      </span>
      <span className="max-w-full text-xl font-bold wrap-anywhere">
        {selectedCvFile ? selectedCvFile.name : 'Drop Here'}
      </span>
      <span className="text-[13px] text-[#a4a4a5]">
        {isSavingResume
          ? 'Extracting text and saving your CV…'
          : selectedCvFile
            ? 'Click to choose a different PDF'
            : 'or click to upload · PDF'}
      </span>
      {isResumeSaved && (
        <span className="text-[13px] text-emerald-200" role="status">
          CV extracted and saved. It will appear on your dashboard.
        </span>
      )}
      {fileErrorMessage && (
        <span className="text-[13px] text-[#ff9b9b]" role="alert">
          {fileErrorMessage}
        </span>
      )}
    </label>
  );
}

type JobPortalGridProps = {
  selectedPortals: string[];
  onToggle: (portalId: string) => void;
};

const portalMarkClassNames: Record<string, string> = {
  indeed: 'text-[#6da8ff]',
  seek: 'text-[#15a6df]',
  glassdoor: 'text-[#7ac143]',
  'google-jobs': 'text-[#8ab4f8] text-[clamp(10px,1.5vw,16px)]',
  monster:
    'grid size-9.5 place-items-center rounded-full bg-[#6b48d8] text-2xl',
  ziprecruiter: 'text-[#58a7ff] text-[clamp(10px,1.5vw,16px)]',
};

export function JobPortalGrid({
  selectedPortals,
  onToggle,
}: JobPortalGridProps) {
  return (
    <div className="grid h-full min-h-0 w-full grid-cols-3 grid-rows-3 gap-2.5">
      {jobPortals.map((portal) => {
        const isSelected = selectedPortals.includes(portal.id);
        return (
          <button
            key={portal.id}
            className={`relative grid min-h-0 min-w-0 place-items-center overflow-hidden rounded-[10px] border-2 p-3 cursor-pointer transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-[#25262a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isSelected ? 'border-(--theme-color,#777980) bg-[color-mix(in_srgb,#1c1c1e_88%,var(--theme-color,#777980))]' : 'border-transparent bg-[#1c1c1e]'}`}
            type="button"
            aria-label={portal.name}
            aria-pressed={isSelected}
            onClick={() => onToggle(portal.id)}
          >
            {portal.logo ? (
              <img
                className="block max-h-full max-w-full object-contain"
                src={portal.logo}
                alt=""
              />
            ) : (
              <span
                className={`max-w-full text-center text-[clamp(12px,2vw,22px)] font-extrabold text-white wrap-anywhere ${portalMarkClassNames[portal.id] ?? ''}`}
              >
                {portal.mark}
              </span>
            )}
            {isSelected && (
              <span
                className="absolute right-1.75 top-1.75 grid size-5.5 place-items-center rounded-full bg-(--theme-color,#777980) text-[13px] font-bold text-white"
                aria-hidden="true"
              >
                ✓
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
