# Test scripts: speech-to-learning-concept.html

Version tested: the version that includes the preview step ("Check your words"), December 15, 2026.

**Setup for all scripts**
- Use a phone with Chrome (Android) or Safari (iPhone). The page must be served over HTTPS, for example from GitHub Pages, or the microphone will not work.
- Turn the sound on. Allow microphone access when the browser asks.
- Reload the page before each script so the word list starts empty.

**Result codes:** P = pass, F = fail (note what happened), B = blocked (could not run the step).

The steps marked **[auto-checked]** were run in a desktop browser at phone width on December 15 and passed. Steps that use the microphone or audio can only be checked on a real device.

---

## Script 1: Typed English words from the phrase bank

**Purpose:** Typed words in the bank are found, and the separators, duplicate check and place filter work.

| # | Step | Expected result | Result |
|---|------|-----------------|--------|
| 1.1 | Load the page. | "Make sentences" is greyed out. No "Check your words" box is shown. **[auto-checked]** | |
| 1.2 | Type `shovel, gloves and day off` and press Enter (or ＋). | The text box clears. "Check your words" lists 3 rows, each with ✓: shovel / pala, gloves / guantes, day off / día libre. "Make sentences" is active. **[auto-checked]** | |
| 1.3 | Tap 🔊 on the "day off" row. | You hear "day off" in an English voice. | |
| 1.4 | Type `pala` and press Enter. | No new row is added. The hint reads "Already in your list / Ya está en su lista: pala". **[auto-checked]** | |
| 1.5 | Tap **Work**, then **Make sentences**. | The page scrolls to the cards: 2 for shovel, 1 for gloves, 1 for day off. Key words are highlighted, and each card has a Spanish line. **[auto-checked]** | |
| 1.6 | Tap **Clinic**. | The cards are redrawn. None of these words has a clinic sentence, so you see sentences from any place (2 per word). This is the intended fallback. **[auto-checked]** | |
| 1.7 | On one card, tap ▶ Listen, then 🐢 Slow, then ▶ Español. | You hear the English sentence at normal speed, then slowly, then the Spanish sentence in a Spanish voice. | |

## Script 2: Spoken Spanish words

**Purpose:** A Spanish speaker can say words in Spanish and get English sentences.

| # | Step | Expected result | Result |
|---|------|-----------------|--------|
| 2.1 | Under "I will speak in", tap **Español**. | Español is highlighted. | |
| 2.2 | Tap 🎤 and say "cita y receta". | The mic button turns red while it listens, then goes back to normal. The list shows ✓ cita (appointment · cita) and ✓ receta (prescription · receta). The same words typed were **[auto-checked]**. | |
| 2.3 | If the mic heard something else, check for suggestion buttons under the row. | Other possible words the mic heard appear as buttons. Tapping one replaces the word. | |
| 2.4 | Tap 🔊 on the "cita" row. | You hear "cita" in Spanish, then "appointment" in English. | |
| 2.5 | Tap **Clinic**, then **Make sentences**. | Cards appear for appointment and prescription, with sentences set in the clinic. | |
| 2.6 | On an appointment card, tap 🎤 Say it and read the English sentence aloud. | Under the card you see "You said: …". The words you said correctly are green; missed words are orange with a wavy underline. | |

## Script 3: Misspellings and corrections

**Purpose:** The "did you mean" check, the fix (✏️) button and the remove (✕) button work.

| # | Step | Expected result | Result |
|---|------|-----------------|--------|
| 3.1 | Type `shovle, apointment, glovs` and press Enter. | 3 rows, each with **?** and "Did you mean…? / ¿Quiso decir…?". The suggestions are: shovel, shovels / appointment, appointments / gloves, glove. **[auto-checked]** | |
| 3.2 | Tap the **shovel** suggestion. | The row changes to ✓ shovel / pala, and the other rows are unchanged. **[auto-checked]** | |
| 3.3 | Tap ✏️ on "apointment", correct it to `appointment` and press Enter. | The row changes to ✓ appointment / cita. | |
| 3.4 | Tap ✏️ on "glovs", delete all the text and press Enter. | The row is removed. | |
| 3.5 | Tap ✕ on one of the remaining rows. | That row is removed. When no rows are left, the box disappears and "Make sentences" is greyed out. | |

## Script 4: New words, verbs and empty input

**Purpose:** Words that are not in the bank get flagged template sentences, and empty input does nothing.

| # | Step | Expected result | Result |
|---|------|-----------------|--------|
| 4.1 | Type `ladder, fix` and press Enter. | 2 rows, each with ✎ and "new word / palabra nueva". **[auto-checked]** | |
| 4.2 | Leave **Anywhere** selected and tap **Make sentences**. | 2 cards per word, each marked with an orange **template** tag. Example: "Excuse me, where can I find ladder?" **[auto-checked]** | |
| 4.3 | Read the "fix" cards. | **Known limitation, not a failure:** "where can I find fix?" makes no sense for a verb, "ladder" has no "a" in front of it, and the Spanish line keeps the English word. Note any other wording that sounds wrong. | |
| 4.4 | Type `  ,  , ` (spaces and commas only) and press Enter. | Nothing is added and nothing changes. **[auto-checked]** | |
| 4.5 | Tap 🎤 and say nothing for about 8 seconds. | The mic stops listening and nothing is added. | |
| 4.6 | Switch to **Blanks**, then tap a blank. | Each key word is hidden behind a grey blank. Tapping a blank shows the word, and tapping it again hides it. | |
| 4.7 | Switch to **Listen only**, then tap **Español**. | The sentences are hidden and "Listen, then say it" appears on each card. Tapping Español hides or shows the Spanish line in Show mode. | |

---

**Report template** (copy into your notes)

```
Date / device / browser:
Script  Step  Result  Note
```
