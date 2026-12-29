import React from 'react';
import { Check, FileText, LoaderCircle } from 'lucide-react';

import { LoadingIndicator } from '../components/loading-indicator';
import {
  loadUserResumes,
  setPrimaryResume,
  type UserResume,
} from '../services/resume-service';

function formatResumeDate(createdAt: string) {
  const createdDate = new Date(createdAt);
  if (Number.isNaN(createdDate.getTime())) return 'Recently added';

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
  }).format(createdDate);
}

export function DashboardPage() {
  const [resumes, setResumes] = React.useState<UserResume[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState('');
  const [updatingResumeId, setUpdatingResumeId] = React.useState<string | null>(
    null,
  );
  const [primaryResumeError, setPrimaryResumeError] = React.useState('');

  const handleSetPrimaryResume = async (resumeId: string) => {
    setUpdatingResumeId(resumeId);
    setPrimaryResumeError('');

    try {
      await setPrimaryResume(resumeId);
      setResumes((currentResumes) =>
        currentResumes.map((resume) => ({
          ...resume,
          isDefault: resume.id === resumeId,
        })),
      );
    } catch (error) {
      setPrimaryResumeError(
        error instanceof Error
          ? error.message
          : 'Could not change the primary CV.',
      );
    } finally {
      setUpdatingResumeId(null);
    }
  };

  React.useEffect(() => {
    let isMounted = true;

    const loadSavedResumes = async () => {
      try {
        const savedResumes = await loadUserResumes();
        if (isMounted) setResumes(savedResumes);
      } catch (error) {
        if (isMounted) {
          setErrorMessage(
            error instanceof Error ? error.message : 'Could not load your CVs.',
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void loadSavedResumes();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="flex min-h-0 min-w-0 grow flex-col overflow-y-auto p-[clamp(20px,4vw,40px)] text-[#20232d]">
      <header className="mb-7 flex flex-col gap-1">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-[#777b86]">
          Workspace
        </p>
        <h1 className="m-0 text-2xl font-semibold">Dashboard</h1>
        <p className="m-0 text-sm text-[#777b86]">
          Your saved CVs and extracted text.
        </p>
      </header>

      <section
        className="flex flex-col gap-3"
        aria-labelledby="saved-cvs-heading"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="saved-cvs-heading" className="m-0 text-base font-semibold">
            Saved CVs
          </h2>
          {!isLoading && !errorMessage && (
            <span className="text-xs text-[#777b86]">
              {resumes.length} {resumes.length === 1 ? 'CV' : 'CVs'}
            </span>
          )}
        </div>

        {primaryResumeError && (
          <p
            className="m-0 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            role="alert"
          >
            {primaryResumeError}
          </p>
        )}

        {isLoading ? (
          <div className="grid min-h-40 place-items-center text-[#777b86]">
            <LoadingIndicator caption="Loading your saved CVs…" />
          </div>
        ) : errorMessage ? (
          <p
            className="m-0 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            role="alert"
          >
            {errorMessage}
          </p>
        ) : resumes.length === 0 ? (
          <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#d6d8df] bg-white/65 p-6 text-center">
            <FileText className="size-6 text-[#858995]" aria-hidden="true" />
            <p className="m-0 text-sm font-medium">No CVs saved yet</p>
            <p className="m-0 max-w-md text-sm text-[#777b86]">
              Upload a PDF during setup and its extracted text will show up
              here.
            </p>
          </div>
        ) : (
          <ul className="m-0 grid list-none gap-3 p-0">
            {resumes.map((resume) => (
              <li
                key={resume.id}
                className="rounded-xl border border-[#e2e4e9] bg-white/75 p-4 shadow-sm"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#f0f1f5] text-[#505562]">
                    <FileText className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 grow">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="m-0 max-w-full text-sm font-semibold wrap-anywhere">
                        {resume.title}
                      </h3>
                      <button
                        className={`inline-flex min-h-7 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition-colors cursor-pointer disabled:cursor-default disabled:opacity-70 ${resume.isDefault ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-[#d6d8df] bg-white text-[#505562] hover:border-[#9b9eaa] hover:bg-[#f5f6f8]'}`}
                        type="button"
                        aria-label={
                          resume.isDefault
                            ? `${resume.title} is the primary CV`
                            : `Set ${resume.title} as the primary CV`
                        }
                        aria-pressed={resume.isDefault}
                        disabled={resume.isDefault || updatingResumeId !== null}
                        onClick={() => void handleSetPrimaryResume(resume.id)}
                      >
                        {updatingResumeId === resume.id ? (
                          <LoaderCircle
                            className="size-3.5 animate-spin"
                            aria-hidden="true"
                          />
                        ) : resume.isDefault ? (
                          <Check className="size-3.5" aria-hidden="true" />
                        ) : null}
                        {updatingResumeId === resume.id
                          ? 'Setting…'
                          : resume.isDefault
                            ? 'Primary CV'
                            : 'Set as primary'}
                      </button>
                    </div>
                    <p className="mb-3 mt-1 text-xs text-[#777b86]">
                      Added {formatResumeDate(resume.createdAt)}
                    </p>
                    <details className="group">
                      <summary className="w-fit text-xs font-medium text-[#505562] cursor-pointer hover:text-black">
                        View extracted text
                      </summary>
                      <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap wrap-anywhere rounded-lg bg-[#f5f6f8] p-3 font-sans text-xs leading-relaxed text-[#3f424b]">
                        {resume.extractedText}
                      </pre>
                    </details>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
