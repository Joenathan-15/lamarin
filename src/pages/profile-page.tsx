import React from 'react';
import { LoaderCircle } from 'lucide-react';
import { LoadingIndicator } from '../components/loading-indicator';
import { SuccessToast } from '../components/success-toast';
import { Button } from '../components/ui/button';
import { TextInput } from '../components/ui/text-input';
import {
  loadUserProfile,
  saveUserProfile,
  type UserProfile,
} from '../services/profile-service';

const emptyUserProfile: UserProfile = {
  fullName: '',
  preferredName: '',
  dateOfBirth: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  region: '',
  postalCode: '',
  country: '',
};

const profileFields: {
  name: keyof UserProfile;
  label: string;
  type?: 'date' | 'tel' | 'text';
  autoComplete?: string;
  isWide?: boolean;
}[] = [
  { name: 'fullName', label: 'Full name', autoComplete: 'name' },
  { name: 'preferredName', label: 'Preferred name' },
  { name: 'dateOfBirth', label: 'Date of birth', type: 'date' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  {
    name: 'addressLine1',
    label: 'Address line 1',
    autoComplete: 'address-line1',
    isWide: true,
  },
  {
    name: 'addressLine2',
    label: 'Address line 2',
    autoComplete: 'address-line2',
    isWide: true,
  },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'region', label: 'State / province', autoComplete: 'address-level1' },
  { name: 'postalCode', label: 'Postal code', autoComplete: 'postal-code' },
  { name: 'country', label: 'Country', autoComplete: 'country-name' },
];

function getProfileErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : 'Could not load your profile. Please try again.';
}

export function ProfilePage() {
  const [profile, setProfile] = React.useState<UserProfile>(emptyUserProfile);
  const [isLoadingProfile, setIsLoadingProfile] = React.useState(true);
  const [isSavingProfile, setIsSavingProfile] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState('');
  const [successMessage, setSuccessMessage] = React.useState('');
  const [reloadCount, setReloadCount] = React.useState(0);
  const handleDismissSuccessToast = React.useCallback(
    () => setSuccessMessage(''),
    [],
  );

  React.useEffect(() => {
    let isMounted = true;

    const loadProfileDetails = async () => {
      setIsLoadingProfile(true);
      setErrorMessage('');

      try {
        const savedProfile = await loadUserProfile();
        if (isMounted) setProfile(savedProfile);
      } catch (error) {
        if (isMounted) setErrorMessage(getProfileErrorMessage(error));
      } finally {
        if (isMounted) setIsLoadingProfile(false);
      }
    };

    void loadProfileDetails();
    return () => {
      isMounted = false;
    };
  }, [reloadCount]);

  const handleProfileFieldChange = (
    fieldName: keyof UserProfile,
    value: string,
  ) => {
    setProfile((currentProfile) => ({
      ...currentProfile,
      [fieldName]: value,
    }));
    setSuccessMessage('');
  };

  const handleSaveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setIsSavingProfile(true);

    try {
      await saveUserProfile(profile);
      setSuccessMessage('Profile saved.');
    } catch (error) {
      setErrorMessage(getProfileErrorMessage(error));
    } finally {
      setIsSavingProfile(false);
    }
  };

  return (
    <div className="relative flex min-h-0 min-w-0 grow flex-col overflow-hidden bg-white/75 text-slate-900">
      {successMessage && (
        <SuccessToast
          title="Profile saved"
          message="Your updates are ready to use in tailored CVs."
          onDismiss={handleDismissSuccessToast}
        />
      )}
      <div className="min-h-0 grow overflow-y-auto p-6 md:p-8">
        <div className="mx-auto w-full max-w-3xl">
          <header className="mb-6">
            <h1 className="m-0 text-2xl font-semibold">Profile</h1>
            <p className="mb-0 mt-2 text-sm text-slate-600">
              Add the personal details you want included in tailored CVs. Leave
              sensitive details blank if you don’t want to use them.
            </p>
          </header>

          {isLoadingProfile ? (
            <LoadingIndicator
              caption="Loading your profile…"
              className="py-12 text-slate-600"
            />
          ) : errorMessage && !profile.fullName && !profile.preferredName ? (
            <div className="flex flex-col items-start gap-3" role="alert">
              <p className="m-0 text-sm text-red-700">{errorMessage}</p>
              <Button
                variant="secondary"
                buttonSize="small"
                onClick={() => setReloadCount((count) => count + 1)}
              >
                Try again
              </Button>
            </div>
          ) : (
            <form className="flex flex-col gap-5" onSubmit={handleSaveProfile}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {profileFields.map((field) => (
                  <label
                    key={field.name}
                    className={`flex flex-col gap-2 text-sm font-medium text-slate-700${field.isWide ? ' md:col-span-2' : ''}`}
                    htmlFor={`profile-${field.name}`}
                  >
                    {field.label}
                    <TextInput
                      id={`profile-${field.name}`}
                      type={field.type ?? 'text'}
                      name={field.name}
                      autoComplete={field.autoComplete}
                      value={profile[field.name]}
                      onChange={(event) =>
                        handleProfileFieldChange(
                          field.name,
                          event.currentTarget.value,
                        )
                      }
                    />
                  </label>
                ))}
              </div>

              {errorMessage && (
                <p className="m-0 text-sm text-red-700" role="alert">
                  {errorMessage}
                </p>
              )}

              <div>
                <Button type="submit" disabled={isSavingProfile}>
                  {isSavingProfile ? (
                    <span className="inline-flex items-center gap-2">
                      <LoaderCircle
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      Saving profile…
                    </span>
                  ) : (
                    'Save profile'
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
