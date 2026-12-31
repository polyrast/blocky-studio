# Voices and sound

## Voices
- One voice per character, clearly different: narrator confident and quick, loud one deep and rough, hero very calm (the less he cares, the cooler he gets), kind one young and soft, giant very deep.
- Give the user one block to paste, one line per speaker, with the tone in brackets: `[calm, bored] Back of the line.` In ElevenLabs (Text to Speech, Eleven v4, "Add speaker") the brackets are not read out loud.
- Write "..." where the caption changes, then the words can be moved apart later.
- The user saves the files in `reel/voices/`. `node voice.mjs ../voices/*.mp3` shows where somebody speaks: use it for from / to in `sound.json` and for the mouth (`tk`).
- Changing the voice later needs no new picture, if the words stay at the same time.

## sound.json (copy `sound.example.json`)
```
{"length":11.6,
 "voices":[{"file":"../voices/king.mp3","from":0.1,"to":0.9,"at":2.25,"room":"hall","pitch":0.95,"speed":1,"gain":1,"pan":0}],
 "fx":[{"do":"boom","at":6.7,"gain":0.9},{"file":"../sounds/cat.wav","at":3}],
 "slow":[[8.85,10.5]],
 "music":{"hits":[6.7,10.77]}}
```
- `room`: none, small (talk), hall (shout), giant.
- Effects made by code: boom hit crash rumble whoosh riser wind fire crack glass sparkle ring step cloth heart tick splat birds snore inhale sneeze freeze pop. `len`, `gain`, `pan`, `echo` where useful; `"dry":true` = not dulled in slow motion (heartbeat).
- `slow` = the slow part in real time, ending exactly on the hit.
- Every contact in the picture needs a sound that fits the real thing (wood, wool, metal, ice). Quiet shots need air: wind, birds, fire.

## Song (details of SKILL.md §9)
Normal case: only name the hits, everything else is automatic.
```
"music":{"hits":[6.7,10.77],"open":1.08,"gain":1}
```
- `open` = second of the first beat (put it on the first camera move). `gain` = louder or quieter, 1 = drop as loud as a voice line. No `hits`: the loudest booms of the effect list are taken. `"music":false` = no song.
- Works with any song that has clear drops. `node song.mjs` shows drops, how long they run and the calm parts.
- By hand, only if the user wants another cut: `"music":{"file":"../music/song.mp3","gain":0.5,"cuts":[{"from":20,"at":0,"len":6.7},{"from":41.2,"at":6.7,"len":4.9}]}` (`from` = second in the song, `at` = second in the film).
- Music, picture and effects meet on one frame: drop, boom, flash and shake.
