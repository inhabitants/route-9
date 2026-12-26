// What this browser remembers between visits. In a private window it forgets, and the game goes on.
export const read = <T>(k: string, or: T): T => { try { return (JSON.parse((localStorage.getItem(k) ?? '').replace(/"plate":/g, '"name":')) as T) ?? or } catch { return or } }
export const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private window: it just does not persist */ } }
