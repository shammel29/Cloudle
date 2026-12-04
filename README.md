# Cloudle ☁️
**The cloud isn't in the sky.**

A Weightle-style guessing game about where the cloud really lives. Guess the numbers behind data centers, AI, energy, and water, score points for getting close, and learn what a data center is and what's coming next.

Play: https://shammel29.github.io/Cloudle/

## Why
Made for Colby College CS232 (Computer Organization) after visiting the data center in Miller Library. Most people walk past it every day without knowing it's there. Cloudle is for people who don't think of themselves as "tech people" but want to understand data centers and AI well enough to form their own opinion.

## How it works
- 9 rounds, each a stop on a tour from your phone to the server rack to the future of the grid
- Log-scale slider for guesses that span huge ranges; score by how many powers of 10 you're off
- Every round shows its math, assumptions, and dated sources

## Files
- `index.html`, `style.css`: page and design
- `rounds.js`: all questions, answers, explanations, and sources (edit numbers here)
- `app.js`: game logic and scoring

## AI use
I used Claude (Anthropic) to help find and summarize sources, suggest comparisons and wording options, and write the code. I chose the concept, comparisons, definitions, and design, and checked every number against its source.
