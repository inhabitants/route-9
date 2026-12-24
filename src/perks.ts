// What a full bar of canisters buys: the game stops and offers three of these. Rules only, no screen.
import type { Cls } from './sim'

export type PerkId = 'hollow' | 'both' | 'shells' | 'slam' | 'belt' | 'through' | 'hands' | 'life' | 'rate' | 'range' | 'hard' | 'legs' | 'steady' | 'magnet' | 'patch'
  | 'bang' | 'tube' | 'jet' | 'tar' | 'bolts' | 'barbs' | 'jump' | 'volts' | 'iron' | 'cape' | 'streak' | 'second'
/** `cls` cards belong to one gun and only show up while its owner is alive. `max` is how many times it can be taken. */
export interface Perk { id: PerkId; name: string; text: string; cls?: Cls; max: number }

export const PERKS: Perk[] = [
  { id: 'hollow', cls: 'pistol', name: 'Hollow points', text: 'Pistol hits 60% harder', max: 3 },
  { id: 'both', cls: 'pistol', name: 'One in each hand', text: 'Pistol fires two at a time', max: 1 },
  { id: 'shells', cls: 'shotgun', name: 'Fuller shells', text: 'Shotgun throws 3 more pellets', max: 2 },
  { id: 'slam', cls: 'shotgun', name: 'Slammer', text: 'Shotgun hits 30% harder and shoves twice as far', max: 2 },
  { id: 'belt', cls: 'smg', name: 'Longer belt', text: 'SMG fires 40% faster', max: 3 },
  { id: 'through', cls: 'rifle', name: 'Right through', text: 'Rifle goes through 2 more, 25% harder', max: 2 },
  { id: 'hands', cls: 'medic', name: 'Quick hands', text: 'Medic heals twice as often', max: 2 },
  { id: 'bang', cls: 'launcher', name: 'Bigger bang', text: 'Grenades reach 30% wider and hit harder', max: 2 },
  { id: 'tube', cls: 'launcher', name: 'Second tube', text: 'Launcher sends two at a time', max: 1 },
  { id: 'jet', cls: 'flamer', name: 'Long jet', text: 'Flames reach 30% further', max: 2 },
  { id: 'tar', cls: 'flamer', name: 'Sticky fuel', text: 'They burn twice as long', max: 2 },
  { id: 'bolts', cls: 'crossbow', name: 'Two on the string', text: 'Crossbow fires one more bolt', max: 2 },
  { id: 'barbs', cls: 'crossbow', name: 'Barbed bolts', text: '40% harder, and they stay nailed down longer', max: 2 },
  { id: 'jump', cls: 'coil', name: 'Longer spark', text: 'The spark jumps to 2 more', max: 2 },
  { id: 'volts', cls: 'coil', name: 'High voltage', text: 'The spark hits 40% harder', max: 2 },
  { id: 'iron', cls: 'fists', name: 'Iron hands', text: 'Punches land 50% harder', max: 3 },
  { id: 'cape', cls: 'fists', name: 'Wide swing', text: 'Punches reach further, all around', max: 2 },
  { id: 'life', name: 'Thick skin', text: 'One more life for everyone, and all healed', max: 2 },
  { id: 'rate', name: 'Trigger happy', text: 'Every gun fires 20% faster', max: 3 },
  { id: 'range', name: 'Long sight', text: 'Every gun reaches 20% further', max: 3 },
  { id: 'hard', name: 'Hot rounds', text: 'Every gun hits 20% harder', max: 3 },
  { id: 'legs', name: 'Light feet', text: 'The squad moves 12% faster', max: 2 },
  { id: 'steady', name: 'Steady hands', text: 'Lose less fire while moving', max: 2 },
  { id: 'magnet', name: 'Magnet', text: 'Canisters fly in from twice as far', max: 2 },
  { id: 'streak', name: 'Hot streak', text: 'Streaks last 40% longer', max: 2 },
  { id: 'second', name: 'Not today', text: 'Once a stop, whoever falls gets back up', max: 1 },
]
/** Only when everything else is taken. */
const PATCH: Perk = { id: 'patch', name: 'Patch up', text: 'Everyone back to full life', max: 99 }

export type Taken = Partial<Record<PerkId, number>>

/** Three different cards: one or two for guns the squad has, the rest for everyone. */
export function deal(r: () => number, team: Cls[], taken: Taken): Perk[] {
  const open = PERKS.filter(p => (taken[p.id] ?? 0) < p.max && (!p.cls || team.includes(p.cls)))
  const mix = (l: Perk[]) => l.map(p => [r(), p] as const).sort((a, b) => a[0] - b[0]).map(q => q[1])
  const guns = mix(open.filter(p => p.cls)), all = mix(open.filter(p => !p.cls))
  const hand = guns.slice(0, r() < 0.5 && team.length > 1 ? 2 : 1)
  hand.push(...all.slice(0, 3 - hand.length))
  if (hand.length < 3) hand.push(...guns.filter(p => !hand.includes(p)).slice(0, 3 - hand.length))
  while (hand.length < 3) hand.push(PATCH)
  return mix(hand)
}
