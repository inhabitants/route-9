# Where each body bends, read off its front and side views. Model units: y up, z ahead, x to the character's left.
# m: metres per unit. tris: how many triangles to keep. curl: how far the fingers close (radians).
# head: everything above this height (and inside the box) belongs to the head. chest: boxes that never leave the chest.
BODY = {
 'dot':    dict(m=1.92, tris=7000, tex=1024, curl=1.5, hip=(.44,.0), chest=(.53,.0), neck=(.775,.02), sh=(.125,.705,0), el=(.25,.70,0), wr=(.358,.70,0), leg=(.085,.44,0), knee=(.10,.255,0), ank=(.11,.075,0), head=(.80,.16)),
 'bull':   dict(m=2.2,  tris=7000, tex=1024, curl=1.2, hip=(.34,.0), chest=(.43,.0), neck=(.75,.02), sh=(.175,.675,-.055), el=(.31,.60,-.06), wr=(.402,.487,-.012), leg=(.10,.33,-.01), knee=(.105,.18,-.01), ank=(.115,.06,0), head=(.77,.16)),
 'spike':  dict(m=2.25, tris=7000, tex=1024, curl=1.5, hip=(.51,.0), chest=(.59,.0), neck=(.805,.01), sh=(.095,.749,-.02), el=(.212,.747,-.015), wr=(.328,.747,-.01), leg=(.045,.50,0), knee=(.065,.275,0), ank=(.09,.07,0), head=(.825,.07)),
 'vesper': dict(m=2.08, tris=7000, tex=1024, curl=1.5, hip=(.54,.0), chest=(.61,.0), neck=(.84,.02), sh=(.105,.765,0), el=(.225,.762,0), wr=(.345,.762,0), leg=(.065,.53,0), knee=(.085,.29,0), ank=(.10,.08,0), head=(.885,.2)),
 'doc':    dict(m=2.0,  tris=7200, tex=1024, curl=1.2, hip=(.34,.08), chest=(.42,.07), neck=(.70,.09), sh=(.165,.655,.06), el=(.285,.592,.045), wr=(.352,.535,.06), leg=(.095,.33,.09), knee=(.10,.19,.09), ank=(.115,.07,.09), head=(.735,.18), headz=.005, chestbox=[(-.4,.4,.28,1.1,-.4,-.012)]),
 'walker1':dict(m=1.95, tris=4200, tex=512, curl=.3, hip=(.46,-.005), chest=(.55,-.01), neck=(.80,.01), sh=(.115,.742,-.025), el=(.265,.742,-.03), wr=(.415,.718,-.015), leg=(.06,.45,-.01), knee=(.095,.25,-.01), ank=(.125,.07,-.02), head=(.825,.1)),
 'walker2':dict(m=1.9,  tris=4200, tex=512, curl=.3, hip=(.48,0), chest=(.57,0), neck=(.80,.01), sh=(.09,.75,-.02), el=(.225,.748,-.02), wr=(.36,.745,-.02), leg=(.055,.47,0), knee=(.095,.265,-.01), ank=(.105,.07,-.04), head=(.82,.1)),
 'walker3':dict(m=2.0,  tris=4200, tex=512, curl=.3, hip=(.37,-.02), chest=(.46,-.02), neck=(.755,.0), sh=(.15,.69,-.045), el=(.285,.693,-.05), wr=(.415,.668,-.04), leg=(.08,.35,-.03), knee=(.11,.20,-.03), ank=(.11,.06,-.05), head=(.775,.11)),
 'runner': dict(m=1.95, tris=4200, tex=512, curl=.5, hip=(.51,-.01), chest=(.60,-.015), neck=(.845,.0), sh=(.08,.797,-.045), el=(.245,.797,-.05), wr=(.408,.785,-.035), leg=(.05,.50,-.01), knee=(.055,.275,-.02), ank=(.06,.06,-.045), head=(.865,.07)),
 'bloat':  dict(m=2.55, tris=5600, tex=1024, curl=.4, hip=(.29,-.03), chest=(.37,-.04), neck=(.665,.03), sh=(.185,.655,-.07), el=(.285,.635,-.09), wr=(.405,.594,-.045), leg=(.105,.27,-.04), knee=(.12,.155,-.045), ank=(.125,.07,-.05), head=(.63,.085), headz=.045),
 'stilt':  dict(m=3.65, tris=5600, tex=1024, curl=.2, hip=(.52,-.005), chest=(.60,-.01), neck=(.82,.01), sh=(.08,.77,-.03), el=(.25,.775,-.04), wr=(.405,.765,-.02), leg=(.05,.51,-.005), knee=(.06,.275,-.01), ank=(.065,.06,-.03), head=(.845,.08), stretch=1.5),
}
# Things: turned (degrees), then sized in metres (one number, or x y z), then moved so `at` (model units, before turning) is the origin.
# cut: boxes (model units, x0 x1 y0 y1 z0 z1) of the model that the rules of the game know nothing about.
THING = {
 'heap':     dict(size=4.1, tris=7000, tex=1024, sharp=180),
 'sedan':    dict(size=4.6, turn=90, tris=3400, tex=1024),
 'pickup':   dict(size=4.7, tris=3400, tex=1024),
 'rv':       dict(size=(5.9, 5.6, 5.4), tris=3400, tex=1024),
 'bus':      dict(size=(9.4, 7.2, 7.0), turn=90, tris=5600, tex=1024),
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
 # Guns: the grip is the origin and the barrel looks ahead (z).
 'pistol':   dict(size=.44, turn=-90, at=(-.31, .30, 0), tris=1000, tex=256),
 'smg':      dict(size=.66, turn=-90, at=(-.31, .26, 0), tris=1200, tex=256),
 'rifle':    dict(size=1.5, turn=-90, at=(-.20, .15, 0), tris=1400, tex=512),
 'shotgun':  dict(size=1.1, turn=-90, at=(-.22, .14, 0), tris=1400, tex=512),
}
