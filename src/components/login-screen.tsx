import React from 'react';
import { LoaderCircle } from 'lucide-react';
import {
  signInWithEmailPassword,
  signUpWithEmailPassword,
} from '../services/auth-service';

type LoginScreenProps = {
  onAuthenticated: () => void | Promise<void>;
};

type LoginMode = 'sign-in' | 'sign-up';

function getAuthenticationErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : 'Unable to authenticate. Please try again.';
}

export function LoginScreen({ onAuthenticated }: LoginScreenProps) {
  const [loginMode, setLoginMode] = React.useState<LoginMode>('sign-in');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');
  const [statusMessage, setStatusMessage] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const isSignUpMode = loginMode === 'sign-up';

  const handleLoginModeChange = (nextMode: LoginMode) => {
    setLoginMode(nextMode);
    setErrorMessage('');
    setStatusMessage('');
  };

  const handleSubmitCredentials = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setErrorMessage('');
    setStatusMessage('');
    setIsSubmitting(true);

    try {
      if (isSignUpMode) {
        const session = await signUpWithEmailPassword(email.trim(), password);

        if (session) {
          await onAuthenticated();
        } else {
          handleLoginModeChange('sign-in');
          setStatusMessage(
            'Check your email to confirm your account, then sign in here.',
          );
        }
      } else {
        await signInWithEmailPassword(email.trim(), password);
        await onAuthenticated();
      }
    } catch (error) {
      setErrorMessage(getAuthenticationErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="h-screen w-screen overflow-hidden">
      <section className="onboarding-glass-background relative grid h-full w-full place-items-center">
        <div className="relative z-1 flex h-[calc(100%-60px)] w-[calc(100%-60px)] overflow-hidden rounded-[10px] bg-[#1c1c1e]">
          <div className="flex w-[min(420px,50%)] min-w-70 shrink-0 flex-col justify-center gap-6 p-8 text-white">
            <div className="flex flex-col gap-2">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
                Lamarin account
              </p>
              <h1 className="m-0 text-3xl font-bold">
                {isSignUpMode ? 'Create your account' : 'Welcome back'}
              </h1>
              <p className="m-0 text-sm leading-relaxed text-white/65">
                {isSignUpMode
                  ? 'Create an account to continue setting up your workspace.'
                  : 'Sign in to continue setting up your workspace.'}
              </p>
            </div>

            <form
              className="flex flex-col gap-4"
              onSubmit={handleSubmitCredentials}
            >
              <label className="flex flex-col gap-2 text-sm font-medium text-white/85">
                Email address
                <input
                  className="h-11 rounded-md border border-white/15 bg-white/5 px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/45 focus:ring-2 focus:ring-white/10"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.currentTarget.value)}
                  required
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-medium text-white/85">
                Password
                <input
                  className="h-11 rounded-md border border-white/15 bg-white/5 px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/45 focus:ring-2 focus:ring-white/10"
                  type="password"
                  name="password"
                  autoComplete={
                    isSignUpMode ? 'new-password' : 'current-password'
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.currentTarget.value)}
                  required
                />
              </label>

              {errorMessage && (
                <p className="m-0 text-sm text-red-300" role="alert">
                  {errorMessage}
                </p>
              )}
              {statusMessage && (
                <p className="m-0 text-sm text-emerald-200" role="status">
                  {statusMessage}
                </p>
              )}

              <button
                className="mt-1 h-11 rounded-md border-0 bg-(--theme-color,#55575e) px-4 text-sm font-semibold text-white cursor-pointer disabled:cursor-wait disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center justify-center gap-2">
                    <LoaderCircle
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    {isSignUpMode ? 'Creating account…' : 'Signing in…'}
                  </span>
                ) : isSignUpMode ? (
                  'Create account'
                ) : (
                  'Sign in'
                )}
              </button>
            </form>

            <p className="m-0 text-center text-sm text-white/60">
              {isSignUpMode ? 'Already have an account?' : 'New to Lamarin?'}{' '}
              <button
                className="border-0 bg-transparent p-0 font-semibold text-white underline underline-offset-4 cursor-pointer"
                type="button"
                onClick={() =>
                  handleLoginModeChange(isSignUpMode ? 'sign-in' : 'sign-up')
                }
              >
                {isSignUpMode ? 'Sign in' : 'Create an account'}
              </button>
            </p>
          </div>
          <div className="min-w-0 grow bg-[#2b2c36]" aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
