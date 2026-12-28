// What a full bar of canisters buys: the game stops and offers three of these. Rules only, no screen.
import type { Place } from './places'
import type { Cls } from './sim'

export type PerkId = 'hollow' | 'both' | 'shells' | 'slam' | 'belt' | 'through' | 'hands' | 'life' | 'rate' | 'range' | 'hard' | 'legs' | 'steady' | 'magnet' | 'patch'
  | 'bang' | 'tube' | 'jet' | 'tar' | 'bolts' | 'barbs' | 'jump' | 'volts' | 'iron' | 'cape' | 'cushion' | 'hem' | 'streak' | 'second'
  | 'firebolt' | 'livewire' | 'oven' | 'cover' | 'spot' | 'asnew' | 'shock' | 'cross' | 'seam' | 'wetfeet' | 'drygrass' | 'thinair'
/** `cls` cards belong to one gun and only show up while its owner is alive. `max` is how many times it can be taken.
 *  `mate` cards belong to two people at once: they work for as long as both are standing. `place` cards only work there. */
export interface Perk { id: PerkId; name: string; text: string; cls?: Cls; mate?: Cls; place?: Place; max: number }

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
  { id: 'cushion', cls: 'needles', name: 'Full pincushion', text: 'Two more needles in every throw', max: 2 },
  { id: 'hem', cls: 'needles', name: 'Double stitch', text: 'Needles hold them twice as long, 25% harder', max: 2 },
  { id: 'firebolt', cls: 'crossbow', mate: 'flamer', name: 'Fire arrows', text: 'Ash lights every bolt Rook lets go', max: 1 },
  { id: 'livewire', cls: 'fists', mate: 'coil', name: 'Live wire', text: 'Volt wires his gloves: every punch jumps to 2 more', max: 1 },
  { id: 'oven', cls: 'launcher', mate: 'flamer', name: 'Hot from the oven', text: 'Nana\'s grenades set everyone around on fire', max: 1 },
  { id: 'cover', cls: 'shotgun', mate: 'smg', name: 'Cover me', text: 'Bull and Spike fire 40% faster while both stand', max: 1 },
  { id: 'spot', cls: 'pistol', mate: 'rifle', name: 'That one', text: 'Whoever Dot hits, Vesper hits twice as hard', max: 1 },
  { id: 'asnew', cls: 'medic', mate: 'fists', name: 'Ringside doctor', text: 'Every heal throws back whoever is close', max: 1 },
  { id: 'shock', cls: 'launcher', mate: 'coil', name: 'Shock grenades', text: 'Whoever the blast leaves standing cannot move', max: 1 },
  { id: 'cross', cls: 'pistol', mate: 'smg', name: 'Crossfire', text: 'Dot and Spike shoot through one more body', max: 1 },
  { id: 'seam', cls: 'needles', mate: 'launcher', name: 'Hold still, dear', text: 'Whoever Aria pins down, Nana\'s grenades hit twice as hard', max: 1 },
  { id: 'wetfeet', cls: 'coil', place: 'shore', name: 'Wet feet', text: 'In the sea, the spark finds everyone standing in it', max: 1 },
  { id: 'drygrass', cls: 'flamer', place: 'meadow', name: 'Dry grass', text: 'In the meadow, fire spreads from one to the next', max: 1 },
  { id: 'thinair', cls: 'rifle', place: 'snow', name: 'Thin air', text: 'Up in the pass, the rifle reaches 40% further, through one more', max: 1 },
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

export const PERK = Object.fromEntries([...PERKS, PATCH].map(p => [p.id, p])) as Record<PerkId, Perk>

/** Three different cards: one or two for guns the squad has, the rest for everyone. Half the time, if two of them get along, one is about that. */
export function deal(r: () => number, team: Cls[], taken: Taken, place: Place): Perk[] {
  const all1 = PERKS.filter(p => (taken[p.id] ?? 0) < p.max && (!p.cls || team.includes(p.cls)) && (!p.mate || team.includes(p.mate)) && (!p.place || p.place === place))
  const open = all1.filter(p => !p.mate && !p.place), rare = all1.filter(p => p.mate || p.place)
  const mix = (l: Perk[]) => l.map(p => [r(), p] as const).sort((a, b) => a[0] - b[0]).map(q => q[1])
  const guns = mix(open.filter(p => p.cls)), all = mix(open.filter(p => !p.cls))
  const hand = rare.length && r() < 0.55 ? [mix(rare)[0]!] : []
  hand.push(...guns.slice(0, !hand.length && r() < 0.5 && team.length > 1 ? 2 : 1))
  hand.push(...all.slice(0, 3 - hand.length))
  if (hand.length < 3) hand.push(...guns.filter(p => !hand.includes(p)).slice(0, 3 - hand.length))
  while (hand.length < 3) hand.push(PATCH)
  return mix(hand)
}
