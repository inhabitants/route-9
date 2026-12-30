// The languages the game speaks. English is written where it is used; Portuguese lives here.
// The types keep it whole: a new line of text, card or person without its Portuguese does not compile.
import { CAST } from './cast'
import { read, write } from './keep'
import type { Perk, PerkId } from './perks'
import { type Place, STOP } from './places'
import type { Cls } from './sim'

export type Lang = 'en' | 'pt'
export const LANGS: Record<Lang, string> = { en: 'English', pt: 'Português' }
export const LANG = 'route9.lang'

const PT = {
  // the opening
  'You move. They shoot.': 'Você anda. O time atira.',
  'or drag anywhere': 'ou arraste em qualquer lugar',
  'Drag anywhere': 'Arraste em qualquer lugar',
  'Two players': 'Dois jogadores',
  'Today\'s road': 'A estrada de hoje',
  'Beat {n}': 'Passe de {n}',
  'Be the first today': 'Comece o placar de hoje',
  'You are {name}, {gun}': 'Você é {name}, {gun}',
  // the road
  'Today\'s road, {place}': 'A estrada de hoje, {at}',
  'The same for everyone, until midnight': 'Igual pra todo mundo, até meia-noite',
  'They shoot on their own': 'O time atira por conta própria',
  '{names} takes the empty place': '{names} ocupa o lugar vago',
  '{names} take the empty places': '{names} ocupam os lugares vagos',
  '{a} and {b}': '{a} e {b}',
  'On the way to {the}': 'A caminho {of}',
  'Steer the bus': 'O volante é seu',
  '{name} fell here': '{name} caiu aqui',
  'was {name}': 'era {name}',
  'It charges. Step aside': 'Ele vem com tudo. Saia da frente',
  'Supplies coming down': 'Suprimentos descendo',
  'Not today': 'Hoje não',
  '{place} is quieter now': 'Mais silêncio {at}',
  'A truck with no driver': 'Um caminhão desgovernado',
  'The sea is coming in': 'O mar está subindo',
  'The mountain is coming down': 'A montanha está descendo',
  'Get off the red': 'Saia do vermelho',
  '{name} is still out here': '{name} ainda anda por aqui',
  '{name} can rest now': 'Agora {name} descansa',
  'Someone': 'Alguém',
  'Too late for {name}': 'Tarde demais pra {name}',
  '{name} is down': '{name} caiu',
  'The bitten get back up': 'Quem leva mordida levanta de novo',
  'Blue smoke: someone is alive': 'Fumaça azul: tem gente viva',
  'You are full. See you on the bus': 'O time está cheio. Até o ônibus',
  'Everyone patched up': 'Todo mundo remendado',
  'Stand still and they fire faster': 'Fique no lugar e o time atira mais rápido',
  'Somebody beside you? They can drive too': 'Tem alguém do seu lado? Dá pra jogar junto',
  // the bus
  'Another bus is coming': 'Vem vindo outro ônibus',
  'The bus is coming': 'O ônibus está chegando',
  'Get to the bus': 'Corra pro ônibus',
  'That was the last one': 'Esse era o último',
  'You missed the bus': 'O ônibus foi embora',
  'Another is coming. Points are cut in half again': 'Vem outro. Os pontos caem pela metade de novo',
  'Another is coming. Points are worth half now': 'Vem outro. Agora os pontos valem metade',
  'On the bus': 'No ônibus',
  'Bus leaves in': 'Ônibus sai em',
  'Last bus': 'Último ônibus',
  'Next bus in': 'Próximo em',
  'Team bus in': 'Ônibus em',
  'gone': 'já foi',
  'Bus': 'Ônibus',
  '{n} more on the bus': 'Mais {n} no ônibus',
  // the wheel
  '{n} of you left': 'Restam {n}',
  'The last one left': 'Só resta você',
  'You are {name} now': 'Agora você é {name}',
  'Pass it on, or keep driving': 'Passe a vez ou continue',
  'one': '1',
  'two': '2',
  'Player two joins with the next rescue': 'Jogador 2 entra no próximo resgate',
  'Player {n} is back with the next rescue': 'Jogador {n} volta no próximo resgate',
  'Player {n} is {name}': 'Jogador {n} é {name}',
  'You both steer the bus': 'Vocês dois no volante',
  // cards
  'Pick one': 'Escolha uma',
  'Supplies. Pick one more': 'Suprimentos. Escolha mais uma',
  'Everyone': 'Todo mundo',
  // points
  'Streak lost': 'Sequência perdida',
  '{n} in a row': '{n} seguidos',
  '{n} in a row, ×{mult}': '{n} seguidos, ×{mult}',
  'On this board': 'Neste placar',
  'Nobody has scored more': 'Ninguém fez mais pontos',
  // the end of a stop
  'Nobody made the bus': 'Ninguém pegou o ônibus',
  'You made the bus': 'Você pegou o ônibus',
  'Two made the bus': 'Dois pegaram o ônibus',
  'Three made the bus': 'Três pegaram o ônibus',
  'Four made the bus': 'Quatro pegaram o ônibus',
  'All five made the bus': 'Os cinco pegaram o ônibus',
  'All eleven made the bus': 'Os onze pegaram o ônibus',
  'End of the line': 'Ponto final',
  'Inside': 'Lá dentro',
  'Safe on the bus': 'A salvo no ônibus',
  'Number {n} today': 'Número {n} de hoje',
  'Number {n} on the board': 'Número {n} do placar',
  'Not on the board': 'Fora do placar',
  'Best ever at {the}': 'Melhor marca até hoje {at}',
  '{n} got on the bus': '{n} no ônibus',
  'nobody missing': 'time completo',
  '{n} put down': '{n} derrubados',
  '{n} put down, {best} in a row': '{n} derrubados, {best} seguidos',
  '{name} at rest': '{name} em paz',
  '{n} found': '{n} resgates',
  'cans, crates and time': 'latas, caixas e tempo',
  '{name} gets back up. The next player at {the} meets them, wearing your name.': '{name} vai levantar com o seu nome no peito, à espera da próxima partida {at}.',
  'Move to ride on': 'Mova-se pra seguir viagem',
  'Move to try it again': 'Mova-se pra tentar de novo',
  'Move to play: {place}, as {name}': 'Mova-se pra jogar: {place}, com {name}',
  // the board
  'Hello, I am': 'Olá, eu sou',
  'Next': 'Próxima',
  'Last stop': 'Última',
  'Last stop: {the}': 'Última parada: {the}',
  'Route 9 board': 'Placar do Route 9',
  'The road is empty. Be the first.': 'A estrada está vazia. O placar começa com você.',
  'Best at each stop': 'O melhor de cada parada',
  'Open': 'Livre',
  '{n} on the bus today': '{n} no ônibus hoje',
  'Waiting for the next driver': 'À espera de quem vem agora',
  // the menu
  'Menu': 'Menu',
  'Paused': 'Pausa',
  'Continue': 'Continuar',
  'Back': 'Voltar',
  'Scoreboard': 'Placar',
  'The film': 'O filme',
  'Language': 'Idioma',
  'Picture': 'Imagem',
  'Auto': 'Auto',
  'Low': 'Baixa',
  'Medium': 'Média',
  'High': 'Alta',
  'Volume': 'Volume',
  'Music': 'Música',
  'Effects': 'Efeitos',
  'Exit': 'Sair',
  'Best trips': 'Melhores viagens',
  'On this browser': 'Neste navegador',
  // the end of the line
  'How far everybody got': 'Até onde cada um foi',
  'Play again': 'Jogar de novo',
  'Sign in to keep your badges': 'Entrar e guardar as conquistas',
  'Kept in your account': 'Guardado na sua conta',
  'Kept in your account, {name}': 'Guardado na sua conta, {name}',
  'Another game by {who}': 'Outro jogo da {who}',
  'One in 250 million': 'Um em 250 milhões',
  'Address copied': 'Endereço copiado',
  'What do you want in the game?': 'O que você quer no jogo?',
  'More stops': 'Mais paradas',
  'New enemies': 'Novos inimigos',
  'New cards': 'Novas cartas',
  'A line of my own': 'Uma fala minha',
  'Write it here, if you like': 'Se quiser, escreva aqui',
  'Write the line, and who says it': 'Escreva a fala e quem diz',
  'Send': 'Enviar',
  'Sending': 'Enviando',
  'Got it. Thank you!': 'Recebido, valeu!',
  'It did not go through. Try again': 'Não foi. Tente de novo',
  // the badges
  'Badges': 'Conquistas',
  'New badge': 'Nova conquista',
  'First stop': 'Primeira parada',
  'Catch the bus': 'Pegue o ônibus',
  'The whole road': 'A estrada inteira',
  'Ride through all three stops': 'Passe pelas três paradas',
  'Nobody left behind': 'Ninguém fica pra trás',
  'Five of you on the same bus': 'Os cinco no mesmo ônibus',
  'The next bus': 'O próximo ônibus',
  'Miss one and catch another': 'Perca um e pegue outro',
  'On a roll': 'No embalo',
  '40 in a row': '40 seguidos',
  'Side by side': 'Lado a lado',
  'Finish a trip with two players': 'Termine uma viagem em dois',
  'At rest': 'Em paz',
  'Lay five of the fallen to rest': 'Dê descanso a cinco que caíram',
  'Every day': 'Todo dia',
  'Catch the bus on today\'s road, on three days': 'Pegue o ônibus na estrada de hoje, em três dias',
  'Full house': 'Casa cheia',
  '100 people on the bus': '100 pessoas no ônibus',
  'All aboard': 'Todos a bordo',
  'All eleven on the same trip': 'Os onze na mesma viagem',
  'Everybody drives': 'Todo mundo dirige',
  'Start a trip with each of the eleven': 'Comece uma viagem com cada um dos onze',
  'Route driver': 'Motorista da linha',
  'Finish ten trips': 'Termine dez viagens',
  'Two players, one screen': 'Dois jogadores, uma tela',
  'One of you': 'Um de vocês',
  'The other': 'A outra pessoa',
  'A gamepad each works too. So does a finger each, on the same glass.': 'Também vale um controle pra cada um, ou um dedo de cada um na mesma tela.',
  'A finger each, on the same glass. Two gamepads work too.': 'Um dedo de cada um, na mesma tela. Também vale um controle pra cada um.',
  'Start with two': 'Começar com dois',
  'A finger each': 'Um dedo de cada',
  'Start together, or step in later: the other pair of hands moves, and the squad splits in two.': 'Comecem juntos, ou entre depois: a outra pessoa se mexe, e o time se divide em dois.',
  'With one person in the squad, move at the same time and somebody walks in, once a trip.': 'Com uma pessoa só no time, mexam-se juntos e chega mais alguém, uma vez por viagem.',
  'The two of you stay within eleven metres.': 'A distância máxima entre vocês é de onze metros.',
  'Fall, and you go on as somebody else, or come back at the next rescue.': 'Quem cai continua com outra pessoa do time, ou volta no próximo resgate.',
  'Hands off for six seconds, and one person drives them all again.': 'Seis segundos com as mãos paradas e o time volta pra uma pessoa só.',
} as const
export type Word = keyof typeof PT

/** A place in the middle of a sentence. */
interface Spot { place: string; the: string; at: string; of: string }
const STOP_PT: Record<Place, Spot & { line: string }> = {
  meadow: { place: 'O Campo', the: 'o Campo', at: 'no Campo', of: 'pro Campo', line: 'Capim alto, e tem coisa dentro' },
  shore: { place: 'A Praia', the: 'a Praia', at: 'na Praia', of: 'pra Praia', line: 'O mar segura os seus pés' },
  snow: { place: 'A Serra', the: 'a Serra', at: 'na Serra', of: 'pra Serra', line: 'Cuidado com o gelo' },
}
const CAST_PT: Record<Cls, { gun: string; joins: string[]; loses: string[] }> = {
  pistol: { gun: 'Pistola', joins: ['Demorou, hein.'], loses: ['Um dos nossos. De novo, não.'] },
  shotgun: { gun: 'Escopeta', joins: ['Fiquem atrás de mim, crianças.', 'Alguém me deve um caminhão.'], loses: ['Essa eles vão pagar.'] },
  smg: { gun: 'Metralhadora', joins: ['Estava tudo sob controle.', 'Até que enfim, plateia.'], loses: ['Ei. Ei, levanta.'] },
  rifle: { gun: 'Rifle', joins: ['Vi vocês chegando faz uma hora.'], loses: ['Eu devia ter visto.'] },
  medic: { gun: 'Curativos', joins: ['Quem está sangrando? Todo mundo. Ótimo.'], loses: ['Eu só tinha duas mãos.'] },
  launcher: { gun: 'Granadas', joins: ['Tapa os ouvidos, meu bem.', 'Trouxe biscoito. E isto aqui.'], loses: ['Era tão boa gente.'] },
  flamer: { gun: 'Lança-chamas', joins: ['Dez anos apagando incêndio.', 'Tem fogo? Eu tenho.'], loses: ['Eu devia ter chegado antes.'] },
  crossbow: { gun: 'Balestra', joins: ['Silêncio. Eles ouvem até respiração.'], loses: ['Descansa. Eu acho quem fez isso.'] },
  coil: { gun: 'Bobina', joins: ['Não encosta na parte azul.', 'Só explodiu duas vezes!'], loses: ['Não, não, não. Volta.'] },
  fists: { gun: 'Punhos', joins: ['Agora virou espetáculo.', 'Arma é pra quem não tem amigos.'], loses: ['Lutou bem. Palmas.'] },
  needles: { gun: 'Agulhas', joins: ['Eu só estava esperando o ônibus.', 'Ninguém sangra na camiseta.'], loses: ['Eu ainda devia uma jaqueta pra essa pessoa.'] },
}
const PERK_PT: Record<PerkId, [name: string, text: string]> = {
  hollow: ['Ponta oca', 'A pistola bate 60% mais forte'],
  both: ['Uma em cada mão', 'A pistola atira duas de cada vez'],
  shells: ['Cartucho cheio', 'A escopeta solta mais 3 chumbos'],
  slam: ['Coice', 'A escopeta bate 30% mais forte e empurra o dobro'],
  belt: ['Fita comprida', 'A metralhadora atira 40% mais rápido'],
  through: ['Lado a lado', 'O rifle atravessa mais 2, 25% mais forte'],
  hands: ['Mãos ligeiras', 'Doc cura o dobro de vezes'],
  bang: ['Estrondo maior', 'As granadas alcançam 30% mais e batem mais forte'],
  tube: ['Segundo cano', 'O lançador manda duas de cada vez'],
  jet: ['Jato longo', 'As chamas alcançam 30% mais longe'],
  tar: ['Combustível grudento', 'O fogo dura o dobro neles'],
  bolts: ['Duas na corda', 'A balestra dispara mais uma flecha'],
  barbs: ['Flecha farpada', '40% mais forte, e eles ficam mais tempo pregados no chão'],
  jump: ['Faísca comprida', 'A faísca pula pra mais 2'],
  volts: ['Alta tensão', 'A faísca bate 40% mais forte'],
  iron: ['Mãos de ferro', 'Os socos batem 50% mais forte'],
  cape: ['Braço aberto', 'Os socos vão mais longe, em toda a volta'],
  cushion: ['Alfineteiro cheio', 'Mais duas agulhas em cada arremesso'],
  hem: ['Ponto duplo', 'As agulhas prendem o dobro do tempo, 25% mais fortes'],
  firebolt: ['Flechas de fogo', 'Ash acende cada flecha que Rook solta'],
  livewire: ['Fio desencapado', 'Volt eletrifica as luvas de Azul: cada soco pula pra mais 2'],
  oven: ['Saindo do forno', 'As granadas de Nana põem fogo em quem está em volta'],
  cover: ['Me dá cobertura', 'Com os dois de pé, Bull e Spike atiram 40% mais rápido'],
  spot: ['Aquele ali', 'Em quem Dot acerta, Vesper bate o dobro'],
  asnew: ['Médico de ringue', 'Cada cura joga pra trás quem estiver perto'],
  shock: ['Granada de choque', 'Quem a explosão deixa de pé fica sem se mexer'],
  cross: ['Fogo cruzado', 'Dot e Spike atravessam mais um corpo'],
  seam: ['Quietinho, meu bem', 'Em quem Aria pregou, a granada de Nana bate o dobro'],
  wetfeet: ['Pé molhado', 'No mar, a faísca acha todo mundo que está na água'],
  drygrass: ['Capim seco', 'No Campo, o fogo passa de um pro outro'],
  thinair: ['Ar rarefeito', 'Na Serra, o rifle alcança 40% mais longe e atravessa mais um'],
  life: ['Casca grossa', 'Mais uma vida pra cada um, e todo mundo curado'],
  rate: ['Dedo nervoso', 'Todas as armas atiram 20% mais rápido'],
  range: ['Vista longa', 'Todas as armas alcançam 20% mais longe'],
  hard: ['Bala quente', 'Todas as armas batem 20% mais forte'],
  legs: ['Pés leves', 'O time anda 12% mais rápido'],
  steady: ['Mãos firmes', 'Atirar andando rende mais'],
  magnet: ['Ímã', 'As latas vêm do dobro da distância'],
  streak: ['Embalo', 'As sequências duram 40% mais'],
  second: ['Hoje não', 'Uma vez por parada, quem cai levanta'],
  patch: ['Remendo', 'Todo mundo de volta à vida cheia'],
}

/** ?lang=pt fixes it for an event. Then whatever was chosen in the menu, then the language of the browser. */
function first(): Lang {
  const ask = new URLSearchParams(location.search).get('lang') ?? read<string>(LANG, '')
  return ask in LANGS ? ask as Lang : /^pt/i.test(navigator.language) ? 'pt' : 'en'
}
let now: Lang = first()
export const lang = (): Lang => now
export function speak(l: Lang, keep = true): void { now = l; if (keep) write(LANG, l); dress() }

const fill = (text: string, with_: Partial<Record<string, string | number>>) => text.replace(/\{(\w+)\}/g, (all, k: string) => `${with_[k] ?? all}`)
export const t = (w: Word, with_: Partial<Record<string, string | number>> = {}): string => fill(now === 'pt' ? PT[w] : w, with_)
const numbers = { en: new Intl.NumberFormat('en-US'), pt: new Intl.NumberFormat('pt-BR') }
export const num = (n: number): string => numbers[now].format(n)
/** How this language says a place: on its own, after "the", where you are, where you are going. */
export function spot(p: Place): Record<keyof Spot, string> {
  if (now === 'pt') return STOP_PT[p]
  const place = STOP[p].name, the = place.replace('The', 'the')
  return { place, the, at: `at ${the}`, of: `to ${the}` }
}
export const placeLine = (p: Place): string => now === 'pt' ? STOP_PT[p].line : STOP[p].line
export const gun = (c: Cls): string => now === 'pt' ? CAST_PT[c].gun : CAST[c].gun
export const joins = (c: Cls): string[] => now === 'pt' ? CAST_PT[c].joins : CAST[c].joins
export const loses = (c: Cls): string[] => now === 'pt' ? CAST_PT[c].loses : CAST[c].loses
export const perk = (p: Perk): { name: string; text: string } => { if (now !== 'pt') return p; const [name, text] = PERK_PT[p.id]; return { name, text } }

/** The words that are written in the page itself: `data-w` holds the English. */
export function dress(root: ParentNode = document): void {
  document.documentElement.lang = now === 'pt' ? 'pt-BR' : 'en'
  for (const el of root.querySelectorAll<HTMLElement>('[data-w]')) el.textContent = t(el.dataset['w'] as Word)
}
dress()
