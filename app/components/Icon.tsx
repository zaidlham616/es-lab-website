// Small inline SVG icons used in the "Components used" lists.

const PATHS: Record<string, string> = {
  arduino: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16"/>',
  rfid: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/><circle cx="12" cy="12" r="8"/>',
  servo: '<rect x="6" y="8" width="9" height="8" rx="1"/><path d="M15 10l4-2v8l-4-2"/>',
  led: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10c-1 1-1 2-1 3H9c0-1 0-2-1-3a6 6 0 0 1 4-10z"/>',
  button: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  board: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 6v12M11 6v12M15 6v12"/>',
  wave: '<path d="M3 12c3-6 5 6 8 0s5-6 8 0"/>',
  temp: '<path d="M14 14V5a2 2 0 0 0-4 0v9a4 4 0 1 0 4 0z"/>',
  resistor: '<path d="M3 12h3l2-4 4 8 4-8 2 4h3"/>',
  buzzer: '<circle cx="12" cy="12" r="6"/><path d="M12 6V3M19 9l2-2M5 9 3 7M12 12v0"/>',
};

export default function Icon({ name }: { name: string }) {
  const path = PATHS[name] ?? PATHS.board;
  return (
    <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: path }} />
  );
}
