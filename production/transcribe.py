import json, re, subprocess, difflib, sys
from faster_whisper import WhisperModel
raw = subprocess.run(["ffmpeg","-v","error","-i","public/voiceover.mp3","-ac","1","-ar","16000","-f","s16le","-"], capture_output=True, check=True).stdout
import numpy as np
audio = np.frombuffer(raw, np.int16).astype(np.float32)/32768.0
model = WhisperModel("small.en", device="cpu", compute_type="int8")
segs, _ = model.transcribe(audio, word_timestamps=True, vad_filter=False, language="en")
heard=[w for s in segs for w in s.words]
norm=lambda s: re.sub(r"[^a-z0-9']","",s.lower().replace("’","'"))
script=[w for w in open("production/script.txt",encoding="utf-8").read().split() if norm(w)]
a,b=[norm(w) for w in script],[norm(w.word) for w in heard]
times=[None]*len(script)
for tag,i0,i1,j0,j1 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
    if tag=="equal":
        for k in range(i1-i0): times[i0+k]=(heard[j0+k].start, heard[j0+k].end)
    elif tag=="replace" and i1-i0==j1-j0:
        for k in range(i1-i0): times[i0+k]=(heard[j0+k].start, heard[j0+k].end)
missing=[i for i,t in enumerate(times) if t is None]
for i in missing:
    p=next((k for k in range(i-1,-1,-1) if times[k]),None); n=next((k for k in range(i+1,len(times)) if times[k] and k not in missing),None)
    t0=times[p][1] if p is not None else 0.0; t1=times[n][0] if n is not None else len(audio)/16000
    run=[k for k in missing if (p is None or k>p) and (n is None or k<n)]
    j=run.index(i); step=(t1-t0)/len(run); times[i]=(t0+j*step,t0+(j+1)*step)
win=320; n=len(audio)//win
rms=np.sqrt((audio[:n*win].reshape(n,win)**2).mean(axis=1)+1e-12)
loud=np.nonzero(20*np.log10(rms)>-40)[0]
speech_end=float((loud[-1]+1)*win/16000) if len(loud) else len(audio)/16000
json.dump({"speech_end":round(speech_end,3),"words":[{"w":w,"t":round(t[0],3),"end":round(t[1],3)} for w,t in zip(script,times)]}, open("production/voice.json","w"), indent=1)
print(len(script),"words;",len(heard),"heard; missing:",missing,"; speech_end",round(speech_end,2))
print("LAST:", script[-3:], times[-1])
