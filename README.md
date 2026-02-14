# Mental Math Cards

Touch-first mental math web app designed for iPad and Mac.

## What it is

A fast, card-style mental math trainer built for **tutor-guided practice**.

Students use the app to practice and log real attempts (right/wrong, timing, misses). A tutor uses the same session and stats to spot patterns, teach strategies, and assign targeted follow-ups—so **the app and tutor work together** to help the student strengthen weak areas and level up.

## Tutor-in-the-loop workflow

1. **Student practices in the app** (timed or untimed) while the tutor observes.
2. The app captures performance signals (accuracy, speed, repeated misses, operation/number difficulty).
3. **Tutor uses the signals** to:
   - identify weak points (e.g., division facts, regrouping, specific number families)
   - teach strategies and shortcuts
   - choose the next best focus area (levels, depth, number focus, mixed operations)
4. Student repeats short practice bursts to reinforce improvements and build confidence.

> Goal: practice → insight → instruction → targeted practice.

## Guided progression (planned)

This project is designed to support a **guided progression** that helps students improve step-by-step using insights from their practice.

High-level idea (details to come later):
- The app and tutor use student input and results to **focus on weak points**
- Practice is organized into a **clear progression** (skills build on prior skills)
- Students “level up” based on demonstrated mastery, not just time spent

## Features

- Classic operation cards: addition, subtraction, multiplication, division
- Extra cards menu with mixed operations
- Level selection, number focus selection, depth selection, shuffle toggle
- Timed and untimed modes
- On-screen keypad plus keyboard entry
- If answer is incorrect, correct answer pops up for 1 second and automatically advances
- Stats hub with Scoreboard, Trends, Progress Board, Misses, and History tabs
- Journey Base Camp screen with weekly check-in strip and streak tracking
- Account signup/signin with email/password, Google, and Apple
- Installable PWA shell for tablet/desktop web app usage

## Run locally

Use any static server from this folder, for example:

```bash
python3 -m http.server 8080