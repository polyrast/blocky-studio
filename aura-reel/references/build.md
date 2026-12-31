# Building own characters and places
One unit = about 14 cm. A person is about 13 high, a giant 22, a house 20-30.

## Materials: `mat(number,{cA:[r,g,b],kA:roughness,...})`
| Number | Surface |
|---|---|
| 1 | knitted wool |
| 2 | skin with a drawn face, kind of face = `kB` (below) |
| 3 | hair |
| 5 | gold |
| 6 | snow |
| 9 | plain: cloth, plastic, stone. `kA` roughness, `kB` softness |
| 10 | glows by itself |
| 12 | ice |
| 21 | own surface: `code:"{s.a=vec3(..);s.r=.8;}"` (s.a colour, s.r roughness, s.m metal, s.e glow) |
| 23 | toy parts, colour and kind come from the shape: `[r,g,b,1]` cloth, 2 gold, 3 leather, 4 gloss, 5 skin or matte |
| 24 | beard, moustache |
| 25 | big open mouth |

Houses and furniture: `townMat()` from `town.js`, kinds 1 wood, 2 cloth, 3 iron, 4 lamp (glows), 5 plaster and stone. Join many boxes with `merge([[geometry,matrix,[r,g,b,kind]],...])`.

## Faces: `mat(2,{vc:1,cA:skin,kA:1,kB:...})`
| kB | Face |
|---|---|
| -1 | Nox: half-closed yellow eyes and a plaster on the cheek (the plaster belongs to him, take another face for your hero) |
| 0 | large eyes with white, thin mouth |
| 1 | two dots and a line |
| 2 | king: huge round eyes |
| 3 | girl: big friendly eyes |

Move it with `H.expr({eye 0-1, brow, slant (angry +), smile, mouth 0-1 (only while speaking), look, wide})`.

## Moods: `mood(X.CB,{...})`
`sun` direction, `sc` sunlight, `hor` and `zen` light from horizon and sky, `gnd` and `bnc` light from below, `fog` and `fd` haze colour and strength, `rim` and `rimD` edge light and its direction, `sky:{...}` sky colours, `mt` mountain colours, `look:{vig,sat,con,bloom,exp}` dark corners, colour, contrast, glow, exposure.

## Rooms
- One wall needs a hole (window, door) on the side of the sun, otherwise it is dark. Outer walls and roof: `noCast:1`.
- One warm lamp: `G.uPL.value.set(x,y,z,34);G.uPLc.value.set(1,.58,.26)` after `X.base`.
- Dust in the air instead of leaves, a tall thing in the back (statue, shelf, skeleton) for depth.

## A front that changes everything (ice, fire, colour)
Give all materials of the place one number for the radius and set it in every frame (`city()` in `museum.js`):
```js
import{ICE}from"./museum.js";import{addU}from"./world.js";
const m=addU(mat(21,{vc:1,pre:"uniform float uIce;"+ICE,code:`{s.a=vC.rgb;s.r=.85;float d=uIce-length(vP.xz-vec2(0.,150.))+9.*(fbm2(vP.xz*.14)-.5);iced(s,on,o,V,smoothstep(0.,6.,d));s.e+=vec3(.45,1.05,1.9)*exp(-d*d*.07);}`}),{uIce:0});
m.U.uIce.value=radius;
```
Big flat walls need edges, icicles and light and shadow, otherwise the ice looks like wallpaper.
