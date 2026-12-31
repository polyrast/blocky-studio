# Which code makes which effect
Search the number (`// ---- 14`) in the file and read only that shot.

| Effect | File | Shot |
|---|---|---|
| hook, hero at the front of a crowd, perfect loop | ex_king | 1, 2; ex_ending 40 |
| face close-up, object moves in the mouth | ex_king | 3 |
| heavy walk with dust and shake at every step | ex_king | 8 |
| shouting face, spit-close, wind in the clothes | ex_king | 9, 10, 12 |
| kind character talks with her hand | ex_king | 11 |
| hero takes the object out of the mouth | ex_king | 13 |
| slow touch: ring waves, sparks, body wobbles | ex_king | 14 |
| somebody slides back through the whole field and leaves a track | ex_king | 15 |
| sky changes colour, something breaks through the clouds | ex_comet | 18 |
| everybody looks up at a huge thing | ex_comet | 19 |
| slow jump against the sky with an open hand | ex_comet | 21 |
| explosion over the town, hole in the sky, pieces rain down | ex_comet | 22 |
| snow falls, everything turns white | ex_comet | 23, 24 |
| shadow, then a foot as big as a house | ex_giant | 25 |
| giant shouts with his head in the clouds | ex_giant | 26 |
| storm of breath: people fly, the hero stands | ex_giant | 27 |
| eyes open in slow motion | ex_giant | 30 |
| take-off that breaks the ground | ex_giant | 30b |
| above the clouds, one finger touches a forehead | ex_giant | 31 |
| three black and white ink frames | ex_giant | 32 |
| light ring opens the whole sky | ex_giant | 33 |
| slow landing, the coat falls last | ex_giant | 34 |
| giant sits down and says sorry | ex_ending | 36 |
| horned monster rises behind a town, fire sky | ex_wild | 1 |
| handshake with shock wave, then a planet breaks in two | ex_wild | 2 |
| steps: grass lies down, houses fly, mountains fall, sky swirls | ex_wild | 3 |

| indoor set, sleep bubble, feather lands on a nose | film_guard | 1, 2 |
| slow breath in, sneeze, window bursts, camera is blown out | film_guard | 3 |
| ice runs down a street over cars and people | film_guard | 4 |

## Small helpers on X
- `X.base(mood,"b"|"f",...things)`: reset; "b" camera looks at the hills, "f" at the castle, "none" = empty stage for your own place (only ground and sky stay, `X.gr.visible=false` hides the ground too).
- `X.own(name,thing)`: adds your character or place, see SKILL.md §8.
- `X.crowd(ts,i=>({...}),n)`: people in a line, `scare` 0-1, `hx` look up or down, `smile`, `bowl:false` (they hold a soup bowl otherwise).
- `X.nox / X.girl / X.kingAt / X.gst`: pose of hero, girl, king, giant. `N.expr({eye,brow,mouth,smile,slant})`.
- `X.arm(character, side, target, fingers, palm, {h:"open"|"fist"|"relax"|"point"|"cup"})`, `X.armW` the same with world points.
- `X.rod(character,thing,side,grip,direction,palm)`: a fist holds any stick, torch or tool. `X.world(thing,[x,y,z])`: where a point of a body part is in the world.
- `X.mixCam(time,[[time,camera],...])`: moves softly from one camera to the next.
- `X.jump(N,ts,{a:take-off,T:air time,h:height})`, `X.land(ts,time,point,size)`.
- `X.leaf`, `X.flakes`, `X.steam`, `X.wave`, `rg` (light rings), `flare` (star), `X.kick` (shake), `X.vor` (sky swirl), `X.comet`.
- Particles `X.E.<name>.set({...})`: C place, Box size of the cloud, V speed, Vr spread, S / E start and end, Once:1 one burst, Life, Sz, G gravity, Drag, Turb, Col, Col2. The number of pieces is fixed; only the leaves (`X.leaf`) have `n`.
- `key(t,[[time,value],...])` soft keyframes, `pulse(t,hit)` flash, `tk(s,ts,[[from,to]])` mouth, `bl(s,time)` blink.
- Moods: `X.GB` gold, `X.GF` gold other side, `X.KB` red gold, `X.CB` ice blue, `X.SB` winter, `X.PB` purple, `X.SUN` pink evening. New one: `mood(X.GB,{sun,sc,sky:{...},look:{...}})`; `X.lerpM(a,b,0-1)` mixes two (light and sky only; exposure and contrast come from the `mood:` of the shot).
- Options of a shot in `add(from,to,{...})`: `cast` (who has cloth), `mood`, `look`, `wind`, `slow`, `R` and `skyR` (size of the area with sharp shadow: 16 face, 44 body, 78 street), `N` (light samples), `sunSize` (soft shadow edge). In a slow shot `s` and `ts` are story time, `q` runs in real time.
- Planet: `space()` in `space.js`; another planet: other number in `earthTex(seed)`.
