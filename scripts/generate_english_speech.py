"""Generate fixed, reusable MP3 audio using the Azure Speech REST API."""
import json
import os
import pathlib
import re
import sys
import time
import urllib.request
import urllib.error
from xml.sax.saxutils import escape

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "english" / "audio"
VOICE = "en-GB-SoniaNeural"
WORDS = {
    "a habit": "001.mp3",
    "good habits": "002.mp3",
    "bad habits": "003.mp3",
    "get up": "004.mp3",
    "go to bed": "005.mp3",
    "get up late": "006.mp3",
    "go to bed early": "007.mp3",
    "get up on time": "008.mp3",
    "have breakfast": "009.mp3",
    "eat fast food": "010.mp3",
    "have my phone in bed": "011.mp3",
    "a messy bedroom": "012.mp3",
    "be tired": "013.mp3",
    "be hungry": "014.mp3",
    "be late for school": "015.mp3",
    "in the morning": "016.mp3",
    "too": "017.mp3",
    "a bedroom": "018.mp3",
    "a living room": "019.mp3",
    "a kitchen": "020.mp3",
    "a dining room": "021.mp3",
    "a bathroom": "022.mp3",
    "a garden": "023.mp3",
    "a bed": "024.mp3",
    "a sofa": "025.mp3",
    "an armchair": "026.mp3",
    "a chair": "027.mp3",
    "a table": "028.mp3",
    "a coffee table": "029.mp3",
    "a bookcase": "030.mp3",
    "a wardrobe": "031.mp3",
    "a cupboard": "032.mp3",
    "a fridge": "033.mp3",
    "a bath": "034.mp3",
    "a mirror": "035.mp3",
    "a window": "036.mp3",
    "a book": "037.mp3",
    "a pen": "038.mp3",
    "a calculator": "039.mp3",
    "a rucksack": "040.mp3",
    "a present": "041.mp3",
    "a birthday card": "042.mp3",
    "a birthday cake": "043.mp3",
    "an apple": "044.mp3",
    "a flower": "045.mp3",
    "a tree": "046.mp3",
    "a mouse": "047.mp3",
    "a hamster": "048.mp3",
    "early": "049.mp3",
    "late": "050.mp3",
    "very": "051.mp3",
    "a lot of": "052.mp3",
    "some": "053.mp3",
    "any": "054.mp3",
    "in": "055.mp3",
    "on": "056.mp3",
    "next to": "057.mp3",
    "between": "058.mp3",
    "messy": "059.mp3",
    "on time": "060.mp3",
    "a wall": "061.mp3",
    "a gate": "062.mp3",
    "a soldier": "063.mp3",
    "a cadet": "064.mp3",
    "a captain": "065.mp3",
    "a uniform": "066.mp3",
    "a horse": "067.mp3",
    "a map": "068.mp3",
    "a scarf": "069.mp3",
    "a potato": "070.mp3",
    "a training camp": "071.mp3",
    "barracks": "072.mp3",
    "a dining hall": "073.mp3",
    "headquarters": "074.mp3",
    "a mission": "075.mp3",
    "train": "076.mp3",
    "clean the room": "077.mp3",
    "read a book": "078.mp3",
    "be ready": "079.mp3",
    "work together": "080.mp3",
    "determined": "081.mp3",
    "strong": "082.mp3",
    "clever": "083.mp3",
    "tidy": "084.mp3",
    "hungry": "085.mp3",
    "brave": "086.mp3",
    "a home": "087.mp3",
    "a house": "088.mp3",
    "a detached house": "089.mp3",
    "a semi-detached house": "090.mp3",
    "a terraced house": "091.mp3",
    "a country cottage": "092.mp3",
    "a flat": "093.mp3",
    "upstairs": "094.mp3",
    "downstairs": "095.mp3",
    "a hall": "096.mp3",
    "stairs": "097.mp3",
    "a sink": "098.mp3",
    "a cooker": "099.mp3",
    "a shower": "100.mp3",
    "a chest of drawers": "101.mp3",
    "a toilet": "102.mp3",
    "a washbasin": "103.mp3",
    "a kettle": "104.mp3",
    "a door": "105.mp3",
    "a clock": "106.mp3",
    "a picture": "107.mp3",
    "furniture": "108.mp3",
    "an iron": "109.mp3",
    "a hairdryer": "110.mp3",
    "a TV": "111.mp3",
    "a games console": "112.mp3",
    "a laptop": "113.mp3",
    "an electric shower": "114.mp3",
    "electricity": "115.mp3",
    "energy consumption": "116.mp3",
    "a watt": "117.mp3",
    "have a shower": "118.mp3",
    "brush my teeth": "119.mp3",
    "get dressed": "120.mp3",
    "go to school": "121.mp3",
    "start school": "122.mp3",
    "have lunch": "123.mp3",
    "finish school": "124.mp3",
    "get home": "125.mp3",
    "do my homework": "126.mp3",
    "in the afternoon": "127.mp3",
    "in the evening": "128.mp3",
    "at school": "129.mp3",
    "under": "130.mp3",
    "above": "131.mp3",
    "behind": "132.mp3",
    "in front of": "133.mp3",
    "near": "134.mp3",
    "opposite": "135.mp3",
    "homeless": "136.mp3",
    "cheap": "137.mp3",
    "expensive": "138.mp3",
    "valuable": "139.mp3",
    "a collection": "140.mp3",
    "famous for": "141.mp3",
    "the UK": "142.mp3",
    "a pound": "143.mp3",
    "milk": "144.mp3",
    "a birthday": "145.mp3",
    "a balloon": "146.mp3",
    "a shop": "147.mp3",
    "What's up?": "148.mp3",
    "Calm down!": "149.mp3",
    "Talk soon!": "150.mp3",
    "Awesome!": "151.mp3"
}

def main():
    key = os.environ.get("AZURE_SPEECH_KEY", "").strip()
    region = os.environ.get("AZURE_SPEECH_REGION", "").strip().lower()
    if not key or not re.fullmatch(r"[a-z0-9]+", region):
        sys.exit("Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION (e.g. westeurope).")
    endpoint = f"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1"
    OUT.mkdir(parents=True, exist_ok=True)
    for i, (word, filename) in enumerate(WORDS.items(), 1):
        path = OUT / filename
        if path.is_file() and path.stat().st_size > 512:
            print(f"{i}/{len(WORDS)}: cached {filename}", flush=True)
            continue
        ssml = f'<speak version="1.0" xml:lang="en-GB" xmlns="http://www.w3.org/2001/10/synthesis"><voice name="{VOICE}"><prosody rate="-10%">{escape(word)}</prosody></voice></speak>'
        req = urllib.request.Request(endpoint, data=ssml.encode("utf-8"), headers={
            "Ocp-Apim-Subscription-Key": key,
            "Content-Type": "application/ssml+xml",
            "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
            "User-Agent": "Academia-Vocabulary"
        }, method="POST")
        for attempt in range(5):
            try:
                with urllib.request.urlopen(req, timeout=30) as resp:
                    data = resp.read()
                    if len(data) < 512 or not (data.startswith(b"ID3") or (data[0] == 255 and data[1] & 224 == 224)):
                        raise ValueError("Azure did not return valid MP3 audio.")
                break
            except urllib.error.HTTPError as e:
                if e.code not in (429, 500, 502, 503, 504) or attempt == 4:
                    sys.exit(f"Azure Speech returned HTTP {e.code} for {filename}. Check the key, region, resource access and quota.")
                time.sleep(2 ** attempt * 3)
        temp = path.with_suffix(".tmp")
        temp.write_bytes(data)
        temp.replace(path)
        print(f"{i}/{len(WORDS)}: {filename}", flush=True)
        time.sleep(0.8)
    (OUT / "manifest.json").write_text(json.dumps({"voice": VOICE, "files": WORDS}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Generated and verified {len(WORDS)} audio files.")

if __name__ == "__main__":
    main()
