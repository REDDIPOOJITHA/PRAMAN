# Praman: a voice witness for spoken agreements

Two people make a spoken deal (a wage, a deposit, a small loan). Praman listens in Telugu, Hindi or English, reads the deal back, asks **both** people to confirm by voice, and saves a timestamped record they can hear again later.

*Praman* (ప్రమాణం) means "proof" and "oath" in Telugu.

## Run it (no secret keys needed)

```
docker compose up --build
```

Open http://localhost:8080 in **Chrome**.

No Docker? Any static server works:

```
python3 -m http.server 8080
```

There are no API keys, no environment variables and no backend. Speech uses the browser's built-in Web Speech API (Chrome needs an internet connection for it).

## The core flow

1. The app asks the language by voice (Telugu, Hindi, English) and listens; the three big buttons also work. Browsers only allow sound after one tap, so if sound is blocked a single "Tap to start" button appears first.
2. It then goes straight into the agreement: both people say yes to being recorded.
3. It asks, one by one: the first person's name (the one giving or paying), the second person's name (the one receiving), the amount, what it is for, and the period or return date. Each answer fills a live card on screen.
4. It reads the amount back, then the second person and the first person each say yes (or tap Yes). Any "no" restarts the questions.
5. After a 4-digit PIN, the agreement is saved and shown as a formal **Agreement** page: agreement number, date and time, both parties, amount in figures and words, purpose, period, both voice confirmations with times, signature lines, and a SHA-256 fingerprint of the record. **Print / Save as PDF** and **Share on WhatsApp** are on that page.
6. **Saved agreements** (behind the PIN) lists records; open any one as the formal page, hear it again, or delete it (needs both people's yes).

## When things go wrong

- No speech for ~12 seconds: it says so and asks again (3 tries), and a typed box is available.
- Missing amount: it asks one follow-up for the amount only.
- Unclear yes/no: it asks again; large Yes/No buttons always work too.
- Mic denied or no speech support: a message is shown and typing still works.
- Nothing is saved unless both people confirm.
- Every summary is read back and shown in large text so mishearings are caught before saving.

## Install on a phone (no app store)

Praman is an installable web app. Open it in Chrome on an Android phone and choose **Add to Home screen** (or **Install app**): it gets its own icon and opens full screen, and the screens work offline after the first visit. Installing needs the app to be served over **https** (localhost works for testing on your computer), so for phones it must be hosted, for example on any static host.

## Recorded voice (works on any device, no keys, no fees)

Praman only ever says a small fixed set of lines, so its voice is **pre-recorded audio files** instead of a device voice. Every phone browser can play them, so Telugu sounds the same everywhere, with no language packs, no API keys and no per-use cost.

- Run the app and open http://localhost:8080/record.html in Chrome.
- Pick a language, then for each line: Record, Stop, Play, Download.
- Put the downloaded files in the `audio/` folder (names like `te-consent.wav`) and rebuild: `docker compose up --build`.
- The spoken summary is assembled from short clips (the words plus each digit, so 600 is read "six, zero, zero"); the full amount is also shown in large digits on screen.
- If any needed clip is missing, that line falls back to the browser's own voice, or shows on screen only.

## Honest limits of this prototype

- Extraction is rule-based: it finds the amount, days and per-day wording, not names. The full transcript is saved.
- Numbers are understood as digits (Latin, Devanagari, Telugu) and as number words in English, Hindi and Telugu (for example "ఆరువందలు" = 600, "ढाई हज़ार" = 2500, "two lakh"). It reads one amount per agreement; a deal with several amounts (rent plus deposit) keeps the full transcript but the summary shows only the main amount. Per-month deals are saved with their transcript but the spoken summary does not yet work out months.
- Records are encrypted in the browser (AES-GCM, key derived from your PIN) and the PIN is needed to save, open or delete. If the PIN is forgotten the records cannot be recovered. Encryption needs a secure page (https or localhost); without one, records are saved unencrypted.
- Records stay on one device, so a lost or cleared phone loses them. Encrypted backup on a server is the planned paid feature and is not built.
- Deleting a record needs the PIN and a spoken (or tapped) yes from both people, so one person alone cannot destroy shared proof. There is no access log yet.
- Telugu and Hindi recognition quality depends on Chrome and the phone. Recorded clips need no voice on the device; without clips, the browser's own voice is used, and replies show on screen only if the device has none. Understanding the user's spoken deal still relies on the browser's speech recognition (best on Android Chrome), with Yes/No buttons and a typed box as fallbacks.
- Records are stored in the browser (localStorage), so they stay on one device.
- This is a clear record to help in disputes, not a legal guarantee.

## Files

- `index.html`, `app.js`: the app, the voice flow and the formal agreement page
- `extract.js`: amount, days and yes/no parsing (also runs in Node for tests)
- `clips.js`, `record.html`: the list of spoken lines and a page to record them
- `audio/`: the recorded voice clips (add yours here)
- `Dockerfile`, `docker-compose.yml`: static server on port 8080
