// Just enough of node for the checks, so the game itself needs nothing extra installed.
declare module 'node:fs' { export function mkdirSync(p: string, o?: { recursive?: boolean }): void; export function writeFileSync(p: string, d: Uint8Array | string): void }
