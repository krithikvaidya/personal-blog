export const music = {
  href: '/music/',
  recordings: [
    { id: 'wonderwall', title: 'Wonderwall', recordedOn: '2026-11-29', mediaVersion: 2 },
    { id: 'californication', title: 'Californication', recordedOn: '2026-11-29' },
  ],
} as const;

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

export function formatRecordingDate(date: string) {
  return dateFormat.format(new Date(date));
}
