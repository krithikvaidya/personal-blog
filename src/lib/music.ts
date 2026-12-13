export const music = {
  href: '/music/',
  recordings: [
    { id: 'wonderwall', title: 'Wonderwall', artist: 'Oasis', recordedOn: '2026-11-29', mediaVersion: 2 },
    { id: 'californication', title: 'Californication', artist: 'Red Hot Chili Peppers', recordedOn: '2026-11-29' },
  ],
} as const;

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

export function formatRecordingDate(date: string) {
  return dateFormat.format(new Date(date));
}
