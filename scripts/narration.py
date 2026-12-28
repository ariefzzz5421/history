"""Offline build step. Only the MP3 files are served to visitors."""
import json
from pathlib import Path
import os
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
import lameenc
import numpy as np
from supertonic import TTS

root = Path(__file__).resolve().parents[1]
stories = json.loads((root / 'assets/js/stories.js').read_text().split('=', 1)[1].strip().rstrip(';'))
# Keep source order independent of the filters and chronological sort.
faith = (root / 'assets/js/faith.js').read_text().split('const records=`', 1)[1].split('`', 1)[0]
for index, row in enumerate(faith.splitlines()):
    fields = row.split('|')
    stories[f'faith-{index}'] = {'id': fields[6], 'en': fields[8]}

dest = root / 'assets/narration'
dest.mkdir(exist_ok=True)
model = TTS(model='supertonic-3', auto_download=True)
style = model.get_voice_style(voice_name='M4')
for year, row in stories.items():
    for lang in ('id', 'en'):
        text = row[lang]
        wave, _ = model.synthesize(text=text, lang=lang, voice_style=style, total_steps=10, speed=0.94)
        samples = np.asarray(wave).flatten()
        peak = np.abs(samples).max()
        if not (0.001 < peak and np.isfinite(peak) and 44100 < samples.size < 44100 * 50):
            raise ValueError(f'Unexpected audio for {year}/{lang}')
        pcm = np.asarray(samples * (29000 / peak), dtype='<i2')
        encoder = lameenc.Encoder()
        encoder.set_bit_rate(80)
        encoder.set_in_sample_rate(44100)
        encoder.set_channels(1)
        encoder.set_quality(2)
        data = encoder.encode(pcm.tobytes()) + encoder.flush()
        (dest / f'{year}-{lang}.mp3').write_bytes(data)
        print(year, lang, round(len(samples)/44100, 1), 'seconds', flush=True)
