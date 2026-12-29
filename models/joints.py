# Where each body bends, read off its front and side views. Model units: y up, z ahead, x to the character's left.
# m: metres per unit. tris: how many triangles to keep. curl: how far the fingers close (radians). hand: how much smaller the hands get, and how much of the fan between the fingers is left.
# head: everything above this height (and inside the box) belongs to the head. chestbox, hipbox, headbox: boxes that never leave that bone.
import numpy as np
BODY = {
 'dot':    dict(m=1.92, tris=7000, tex=1024, curl=1.5, hip=(.44,.0), chest=(.53,.0), neck=(.775,.02), sh=(.125,.705,0), el=(.25,.70,0), wr=(.358,.70,0), leg=(.085,.44,0), knee=(.10,.255,0), ank=(.11,.075,0), head=(.80,.16)),
 'bull':   dict(m=2.2,  tris=7000, tex=1024, curl=2.2, hand=(.85,.6), hip=(.34,.0), chest=(.43,.0), neck=(.75,.02), sh=(.175,.675,-.055), el=(.31,.60,-.06), wr=(.402,.487,-.012), leg=(.10,.33,-.01), knee=(.105,.18,-.01), ank=(.115,.06,0), head=(.77,.16)),
 'spike':  dict(m=2.25, tris=7000, tex=1024, curl=1.5, hip=(.51,.0), chest=(.59,.0), neck=(.805,.01), sh=(.095,.749,-.02), el=(.212,.747,-.015), wr=(.328,.747,-.01), leg=(.045,.50,0), knee=(.065,.275,0), ank=(.09,.07,0), head=(.825,.07)),
 'vesper': dict(m=2.08, tris=7000, tex=1024, curl=1.5, hip=(.54,.0), chest=(.61,.0), neck=(.84,.02), sh=(.105,.765,0), el=(.225,.762,0), wr=(.345,.762,0), leg=(.065,.53,0), knee=(.085,.29,0), ank=(.10,.08,0), head=(.885,.2)),
 'doc':    dict(m=2.0,  tris=7200, tex=1024, curl=2.3, hand=(.72,.6), hip=(.34,.08), chest=(.42,.07), neck=(.70,.09), sh=(.165,.655,.06), el=(.285,.592,.045), wr=(.352,.535,.06), leg=(.095,.33,.09), knee=(.10,.19,.09), ank=(.115,.07,.09), head=(.735,.18), headz=.005, chestbox=[(-.4,.4,.28,1.1,-.4,-.012)]),
 # The second five.
 'nana':   dict(m=1.72, tris=7000, tex=1024, curl=2.2, hand=(.95,.7), hip=(.36,.0), chest=(.45,.0), neck=(.655,.03), sh=(.135,.618,0), el=(.25,.612,-.005), wr=(.378,.592,-.01), leg=(.085,.27,0), knee=(.087,.15,0), ank=(.09,.06,0), head=(.675,.13)),
 'ash':    dict(m=1.95, tris=7200, tex=1024, curl=1.2, hip=(.46,.0), chest=(.55,.0), neck=(.80,.02), sh=(.12,.73,-.035), el=(.267,.618,-.013), wr=(.36,.56,.03), leg=(.085,.42,0), knee=(.095,.235,0), ank=(.11,.06,0), head=(.835,.14), chestbox=[(-.12,.12,.46,.80,-.4,-.07), (.12,.24,.34,.56,-.3,.3), (-.24,-.12,.34,.56,-.3,.3)]),
 'rook':   dict(m=1.98, tris=7000, tex=1024, curl=1.5, hip=(.55,.0), chest=(.63,.0), neck=(.845,.0), sh=(.095,.788,-.01), el=(.236,.785,-.013), wr=(.37,.783,-.01), leg=(.052,.51,0), knee=(.065,.264,0), ank=(.075,.06,0), head=(.872,.1), hipbox=[(-.2,-.088,.32,.66,-.3,.3)]),
 'volt':   dict(m=1.95, tris=7200, tex=1024, curl=1.3, hip=(.46,.01), chest=(.56,.01), neck=(.79,.03), sh=(.10,.715,.015), el=(.236,.712,.018), wr=(.365,.705,.018), leg=(.065,.44,.02), knee=(.075,.29,.02), ank=(.105,.065,.01), head=(.805,.09), headz=-.035, chestbox=[(-.17,.17,.54,.90,-.4,-.036)]),
 'azul':   dict(m=2.08, tris=7000, tex=1024, curl=1.7, hip=(.47,.0), chest=(.57,.0), neck=(.81,.02), sh=(.13,.748,-.01), el=(.25,.738,-.013), wr=(.355,.712,0), leg=(.07,.45,0), knee=(.09,.26,0), ank=(.11,.06,.0), head=(.825,.07), chestbox=[(-.26,.26,.2,.80,-.4,-.072)]),
 # The eleventh: Aria, a character of the studio. Her first body here was made for something else; this one was made like the others.
 # build: she came out broader than she is drawn, so the body is taken to the drawing's measures. See build() below.
 'aria':   dict(m=1.95, glb='aria-h35-light', face=(.8, -.02, .3), room=dict(at=(.838, .0), wide=.062, times=2.6, mid=-.0026, hairline=.93, eye=(-.0245, .9025, .0185, .0145), rub=[(-.0235, .8905, .003, .005)]), tris=9000, tex=2048, hair=(.69, .82, .15),
   build=dict(up=[(0, 0), (.13, .126), (.30, .291), (.43, .405), (.48, .455), (.772, .757), (.838, .824), (1, .996)],
              wide=[(.44, .88), (.52, .87), (.60, .89), (.80, .89), (.842, 1.06)],
              leg=[(.0, .111, .057, .92), (.06, .105, .056, .92), (.13, .101, .055, .88), (.18, .098, .054, .87), (.24, .089, .053, .79), (.30, .080, .051, .88), (.36, .068, .053, .90), (.42, .067, .056, .90), (.47, .065, .058, .89)],
              arm=[(.10, 1), (.20, .80), (.36, .78), (.42, .90)], reach=.035),
   curl=1.5, hip=(.531,.01), chest=(.61,.005), neck=(.822,-.015), sh=(.098,.772,-.02), el=(.241,.758,-.021), wr=(.379,.757,-.014), leg=(.06,.492,.0), knee=(.075,.305,-.005), ank=(.103,.069,-.015), head=(.85,.10)),
 'walker1':dict(m=1.95, tris=4200, tex=512, curl=.3, hip=(.46,-.005), chest=(.55,-.01), neck=(.80,.01), sh=(.115,.742,-.025), el=(.265,.742,-.03), wr=(.415,.718,-.015), leg=(.06,.45,-.01), knee=(.095,.25,-.01), ank=(.125,.07,-.02), head=(.825,.1)),
 'walker2':dict(m=1.9,  tris=4200, tex=512, curl=.3, hip=(.48,0), chest=(.57,0), neck=(.80,.01), sh=(.09,.75,-.02), el=(.225,.748,-.02), wr=(.36,.745,-.02), leg=(.055,.47,0), knee=(.095,.265,-.01), ank=(.105,.07,-.04), head=(.82,.1)),
 'walker3':dict(m=2.0,  tris=4200, tex=512, curl=.3, hip=(.37,-.02), chest=(.46,-.02), neck=(.755,.0), sh=(.15,.69,-.045), el=(.285,.693,-.05), wr=(.415,.668,-.04), leg=(.08,.35,-.03), knee=(.11,.20,-.03), ank=(.11,.06,-.05), head=(.775,.11)),
 'runner': dict(m=1.95, tris=4200, tex=512, curl=.5, hip=(.51,-.01), chest=(.60,-.015), neck=(.845,.0), sh=(.08,.797,-.045), el=(.245,.797,-.05), wr=(.408,.785,-.035), leg=(.05,.50,-.01), knee=(.055,.275,-.02), ank=(.06,.06,-.045), head=(.865,.07)),
 'bloat':  dict(m=2.55, tris=5600, tex=1024, curl=.4, hip=(.29,-.03), chest=(.37,-.04), neck=(.665,.03), sh=(.185,.655,-.07), el=(.285,.635,-.09), wr=(.405,.594,-.045), leg=(.105,.27,-.04), knee=(.12,.155,-.045), ank=(.125,.07,-.05), head=(.63,.085), headz=.045),
 'stilt':  dict(m=3.65, tris=5600, tex=1024, curl=.2, hip=(.52,-.005), chest=(.60,-.01), neck=(.82,.01), sh=(.08,.77,-.03), el=(.25,.775,-.04), wr=(.405,.765,-.02), leg=(.05,.51,-.005), knee=(.06,.275,-.01), ank=(.065,.06,-.03), head=(.845,.08), stretch=1.5),
 'surfer': dict(m=2.05, tris=4200, tex=512, curl=.3, hip=(.45,-.005), chest=(.54,-.01), neck=(.75,.0), sh=(.095,.705,-.02), el=(.236,.70,-.026), wr=(.372,.687,-.02), leg=(.052,.42,-.01), knee=(.066,.246,-.02), ank=(.10,.06,-.04), head=(.775,.1)),
 'diver':  dict(m=2.3,  tris=5600, tex=1024, curl=.4, hip=(.42,.0), chest=(.52,.0), neck=(.76,.02), sh=(.135,.69,-.02), el=(.283,.616,-.013), wr=(.398,.551,.02), leg=(.08,.37,0), knee=(.10,.235,0), ank=(.125,.09,-.01), head=(.775,.13), headbox=[(.13,.33,.745,.92,-.2,.2)]),
 'skier':  dict(m=1.95, voxel=.008, tris=4200, tex=512, curl=.4, hip=(.52,-.01), chest=(.62,-.015), neck=(.80,.0), sh=(.092,.775,-.026), el=(.236,.754,-.026), wr=(.354,.744,-.02), leg=(.047,.47,0), knee=(.073,.264,-.005), ank=(.10,.07,-.03), head=(.815,.075)),
 'climber':dict(m=2.65, tris=5600, tex=1024, curl=.3, hip=(.42,.0), chest=(.50,.0), neck=(.78,.03), sh=(.145,.737,-.045), el=(.30,.62,-.013), wr=(.40,.53,.04), leg=(.09,.36,0), knee=(.10,.20,0), ank=(.12,.07,0), head=(.81,.075), headz=-.05),
}
# Things: turned (degrees), then sized in metres (one number, or x y z), then moved so `at` (model units, before turning) is the origin.
# cut: boxes (model units, x0 x1 y0 y1 z0 z1) of the model that the rules of the game know nothing about.
THING = {
 'heap':     dict(size=4.1, tris=7000, tex=1024, sharp=180),
 'snowball': dict(size=4.1, at=(0, .46, 0), tris=7000, tex=1024, sharp=180),
 'hull':     dict(size=4.2, tris=7000, tex=1024, sharp=180),
 'sedan':    dict(size=4.6, turn=90, tris=3400, tex=1024),
 'pickup':   dict(size=4.7, tris=3400, tex=1024),
 'rv':       dict(size=(5.9, 5.6, 5.4), tris=3400, tex=1024),
 'bus':      dict(size=(9.4, 7.2, 7.0), turn=90, tris=5600, tex=1024),
 'tanker':   dict(size=5.9, turn=90, tris=7000, tex=1024, sharp=60),
 'pumps':    dict(size=(4.6, 2.75, 3.4), tris=2800, tex=768),
 'oak':      dict(size=4.6, at=(.0, 0, 0), tris=3400, tex=768, sharp=180),
 'cypress':  dict(size=(6.4, 5.2, 6.4), tris=1800, tex=512, sharp=180),
 'rocks':    dict(size=2.2, tris=1000, tex=512, sharp=50),
 'ruin':     dict(size=(6.2, 3.4, 3.75), turn=-90, tris=3400, tex=1024, sharp=35, cut=[(.36, .6, -1, 2, -.6, .37), (-.36, .6, -1, 2, -.6, -.40)]),
 'fence':    dict(size=3.8, tris=1000, tex=512),
 'barrel':   dict(size=1.05, tris=900, tex=512),
 'tires':    dict(size=1.45, tris=1100, tex=512),
 'crate':    dict(size=1.3, tris=1300, tex=512),
 'billboard':dict(size=5.4, tris=1500, tex=768),
 'bones':    dict(size=2.2, tris=2600, tex=512),
 'bush':     dict(size=1.25, tris=1500, tex=512, sharp=180),
 'cone':     dict(size=.72, tris=500, tex=256),
 'tent':     dict(size=3.3, tris=2600, tex=768),
 'medkit':   dict(size=.62, at=(0, .4, 0), tris=800, tex=256),
 # The shore.
 'palm':     dict(size=5.5, at=(-.07, 0, 0), tris=3000, tex=768, sharp=180),
 'boat':     dict(size=5.2, turn=90, tris=3600, tex=1024),
 'shack':    dict(size=(6.1, 3.0, 4.0), turn=180, tris=3400, tex=1024, sharp=35, cut=[(-.6, -.40, -1, 2, -.6, .36), (-.6, .36, -1, 2, -.6, -.40)]),
 'boards':   dict(size=2.7, tris=1500, tex=768),
 'driftwood':dict(size=3.0, turn=90, tris=1400, tex=512),
 'tower':    dict(size=4.7, at=(0, 0, -.25), tris=3200, tex=1024, sharp=35),
 'parasol':  dict(size=2.7, tris=2200, tex=768, sharp=60),
 # The pass.
 'snowrock': dict(size=2.4, tris=1000, tex=512, sharp=50),
 'sled':     dict(size=2.6, turn=90, tris=2400, tex=768),
 'pine':     dict(size=5.3, tris=3000, tex=768, sharp=180),
 'cabin':    dict(size=(6.1, 4.3, 4.2), tris=3400, tex=1024, sharp=50, cut=[(-.30, .7, -1, 2, -.30, .7)]),
 'plow':     dict(size=5.6, turn=90, tris=3400, tex=1024),
 'logs':     dict(size=2.9, at=(0, 0, -.12), tris=1900, tex=768, sharp=60),
 'snowman':  dict(size=1.9, tris=1800, tex=512, sharp=180),
 # Guns: the grip is the origin and the barrel looks ahead (z).
 'pistol':   dict(size=.44, turn=-90, at=(-.31, .30, 0), tris=1000, tex=256),
 'smg':      dict(size=.66, turn=-90, at=(-.31, .26, 0), tris=1200, tex=256),
 'rifle':    dict(size=1.5, turn=-90, at=(-.20, .15, 0), tris=1400, tex=512),
 'shotgun':  dict(size=1.1, turn=-90, at=(-.22, .14, 0), tris=1400, tex=512),
 'launcher': dict(size=.82, turn=-90, at=(-.31, .16, 0), tris=1500, tex=512),
 'flamer':   dict(size=1.05, turn=90, at=(.327, .12, 0), tris=1600, tex=512),
 'crossbow': dict(size=1.05, turn=-90, at=(-.20, .08, 0), tris=1500, tex=512),
 'coil':     dict(size=.85, turn=-90, at=(-.18, .22, 0), tris=1500, tex=512),
}

def build(P, c):
    """Takes a body in its T to other measures. Points near the bones move with them, so the joints go through here too.
    up: from this height to that one. wide: how wide and deep the trunk and the head are kept, by height. leg: by height, where the middle of a leg is, where it goes,
    how thick it is kept. arm: how thick, by distance from the middle. reach: how much of the arm's length is given back."""
    b, P = c.get('build'), np.array(P, 'f8')
    if not b: return P
    ease = lambda t: (lambda t: t * t * (3 - 2 * t))(np.clip(t, 0, 1)); by = lambda k, at, i=1: np.interp(at, [r[0] for r in b[k]], [r[i] for r in b[k]])
    line = lambda at, axis, keys, i: np.interp(at, *zip(*sorted((c[k][axis], c[k][i]) for k in keys)))
    s, x, y, z = np.where(P[:, 0] < 0, -1, 1), np.abs(P[:, 0]), P[:, 1], P[:, 2]; w = by('wide', y); X, Z = x * w, (z + .01) * w - .01
    k = ease((.50 - y) / .07); t = by('leg', y, 3); mid = line(y, 1, ('leg', 'knee', 'ank'), 2)
    X += k * (by('leg', y, 2) + (x - by('leg', y)) * t - X); Z += k * (mid + (z - mid) * t - Z)
    k = ease((x - .10) / .08) * ease((y - .55) / .05); t = by('arm', x) * k + 1 - k; h, d = line(x, 0, ('sh', 'el', 'wr'), 1), line(x, 0, ('sh', 'el', 'wr'), 2)
    X += k * (x - .10) * b['reach']; Z += k * (d + (z - d) * t - Z); y = y + k * (h - y) * (1 - t)
    return np.stack([s * X, np.interp(y, *zip(*b['up'])), Z], 1)

def bones(c):
    """The same body, with its joints where build() took them."""
    if 'build' not in c: return c
    return {**c, **{k: tuple(build([(0, *c[k])], c)[0][1:]) for k in ('hip', 'chest', 'neck')}, **{k: tuple(build([c[k]], c)[0]) for k in ('sh', 'el', 'wr', 'leg', 'knee', 'ank')}}
