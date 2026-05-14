export function formatDuration(minutes: number): string {
  if (minutes % 60 === 0) {
    const hours = minutes / 60;
    return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  }
  return `${minutes} minutes`;
}

export function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function letterFor(index: number): string {
  return String.fromCharCode(65 + index);
}

export function indexFromLetter(letter: string): number {
  if (letter.length !== 1) return -1;
  return letter.charCodeAt(0) - 65;
}
