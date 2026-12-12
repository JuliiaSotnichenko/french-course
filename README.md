# Petit à petit — French A1 → B1

A 10-minutes-a-day French course you can install on iPhone (no App Store).

- 26 units (12 × A1, 8 × A2, 6 × B1), each with 3 lessons: **Words**, **Conversation**, **Read & speak**
- Listening with the phone's French voice (normal and slow speed)
- Speaking practice with speech recognition (score + what it heard), role-play dialogues, answer-out-loud prompts
- Spaced-repetition review of every word and phrase you've met
- Streak, daily goal, progress saved on the device, backup/restore code, works offline

## Install on iPhone
1. Open the site in **Safari**.
2. Tap **Share** (square with arrow) → **Add to Home Screen** → **Add**.
3. Open it from the Home Screen. Allow the microphone the first time you tap 🎤.

Better voice: Settings → Accessibility → Spoken Content → Voices → French → download an "Enhanced" voice.
Speaking practice needs Dictation on: Settings → General → Keyboard → Enable Dictation.

## Edit the course
All lessons live in `content.js`. Add a unit by copying an existing block. After changing files, bump `VERSION` in `sw.js` so phones pick up the update.

No build step: plain HTML, CSS and JavaScript.
