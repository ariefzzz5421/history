"""Offline build step. Only the MP3 files are served to visitors."""
import json
from pathlib import Path
import os
import re
from num2words import num2words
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
    stories[f'faith-{index}'] = dict(id=fields[6], en=fields[8], date=fields[0], evidence=fields[2])

eras = {
    'stone': ('Zaman Batu', 'The Stone Age'),
    'bronze': ('Zaman Perunggu', 'The Bronze Age'),
    'iron': ('Zaman Besi', 'The Iron Age'),
    'classical': ('Zaman Klasik', 'The Classical Age'),
    'medieval': ('Abad Pertengahan', 'The Middle Ages'),
    'early': ('Awal zaman modern', 'The early modern period'),
    'industrial': ('Zaman Industri', 'The Industrial Age'),
    'modern': ('Era Modern', 'The modern era'),
    'digital': ('Era Digital', 'The digital age')
}

def script(key, row, lang):
    english = lang == 'en'
    faith = 'date' in row
    date = row.get('date', key)
    bc = date.startswith('-') or date.endswith('BC')
    dates = [int(n) for n in re.findall(r'\d+', date)]
    approximate = date.startswith('~') or (not faith and (int(key) < -700 or int(key) in (-563, -261, 30, 830, 1440)))
    intro = ''
    if not faith:
        intro = eras[row['era']][english] + '. '
    elif row['evidence'] == 'T':
        intro = 'By traditional accounts, ' if english else 'Menurut tradisi, '
    if len(dates) > 1:
        intro += 'From ' if english else 'Dari tahun '
    elif approximate:
        intro += ('around ' if english else 'sekitar tahun ') if faith and intro else ('Around ' if english else 'Sekitar tahun ')
    else:
        intro += 'The year ' if english else 'Tahun '
    def spoken(n):
        form = 'year' if english and 1000 <= n <= 2026 else 'cardinal'
        return num2words(n, lang=lang, to=form).replace('-', ' ').replace(',', '')
    intro += (' to ' if english else ' hingga ').join(map(spoken, dates))
    if bc:
        intro += ' before the common era' if english else ' sebelum Masehi'
    elif dates[0] < 1000:
        intro += ' of the common era' if english else ' Masehi'
    text = re.sub(r'\d+', lambda m: spoken(int(m[0])), row[lang])
    return intro + '. ' + text


dest = root / os.environ.get('VOICE_OUTPUT', 'assets/narration')
dest.mkdir(exist_ok=True)
part = int(os.environ.get('VOICE_PART', '0'))
total = int(os.environ.get('VOICE_PARTS', '1'))
assert 0 <= part < total
model = TTS(model='supertonic-3', auto_download=True)
style = model.get_voice_style(voice_name='M4')
for year, row in list(stories.items())[part::total]:
    for lang in ('id', 'en'):
        text = script(year, row, lang)
        wave, _ = model.synthesize(text=text, lang=lang, voice_style=style, total_steps=9, speed=0.95, max_chunk_length=290)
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
        print(year, lang, text, round(len(samples)/44100, 1), 'seconds', flush=True)
