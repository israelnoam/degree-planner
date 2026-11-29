# 💡 Course discovery cards

The app's 💡 popup (discover.js) shows cards from `cards.json` in this folder. A daily scheduled
Claude Code task writes a new stack of cards, so the app never calls the Anthropic API.

## Writing today's stack

1. `node scripts/discover-next.mjs 12 > _tmp/discover-batch.json`
   This prints the next 12 courses that have no card yet, with their syllabus, prerequisites and
   what they unlock. If `courses` is empty, there's nothing to do.
2. Write one card per course into `_tmp/discover-new.json`, using the shape and rules below.
3. `node scripts/discover-add.mjs _tmp/discover-new.json`
   This checks every card and merges them into `discover/cards.json`. If it reports errors, fix
   the cards and run it again.
4. Commit only `discover/cards.json` ("Discovery: N new course cards") and push to `main`.
   Don't bump the version; the app reads the file fresh from the network.

## Shape

```json
{
  "035050": {
    "name": "תכנון מערכות אופטיות",
    "kind": "elective",
    "card": {
      "hook": "...", "summary": "...",
      "topics": ["..."], "skills": ["..."],
      "industry": [{ "area": "...", "examples": "..." }],
      "research": "...", "projects": ["..."], "unlocks": "...",
      "workload": "...", "why": "...", "tags": ["..."]
    }
  }
}
```

`name` and `kind` are copied from the batch (`kind`: elective / mandatory / outside).

## Rules for the cards

The reader is a Mechanical Engineering undergraduate at the Technion. The card should help them
discover a course they could take, understand what is really learned in it, and see which doors
it opens. Write everything in natural Hebrew with short sentences. Course and company names may
stay in English.

- **What you learn** (`summary`, `topics`): base it on the official syllabus in the batch. Don't
  invent topics that aren't there. If there's no syllabus, keep it general and say so.
- **hook**: one punchy sentence, at most about 15 words: what this course lets you do in the real world.
- **summary**: 2–3 sentences. **topics**: 3–6 short items. **skills**: 3–5 things you'll be able to do.
- **industry**: 2–4 entries for Israel. Each entry has a sector and concrete examples (defense,
  medtech, semiconductors, energy, automotive/mobility, robotics startups and so on). Name a company
  only if it really works in that field.
- **research**: research directions and the path to a master's or PhD. Never invent Technion lab
  or professor names.
- **projects**: 2–3 ideas, such as a final project, a competition (Formula Technion, etc.), a startup or a side project.
- **unlocks**: the later courses, specializations or minors it leads into. Use the batch's
  `unlocks` list where relevant. For `outside` courses, say whether it might count as a list ה׳
  elective or toward a minor or "מרחיבים אופקים" track, without promising.
- **workload**: an honest estimate of difficulty and weekly load that starts with "הערכה:". There's no grade data.
- **why**: 1–2 sentences on whom the course fits and why it's worth it, from the course's status
  (elective, mandatory ahead, or outside the faculty). Be honest rather than salesy. The app adds a
  personal line (for example which list it completes) by itself.
- **tags**: 3–6 short Hebrew topic words for matching, such as "רובוטיקה", "בקרה" or "אנרגיה".
