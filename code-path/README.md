# Code Path

A self-paced app for learning the basics of **Python, C, C#, C++ and R**, then planning and building your own project.

- 10 lessons per language, each with an explanation, a worked example and its expected output, a quiz and a coding challenge (with a hint and a model solution)
- Python code runs right in the page (via Pyodide); the other languages link to free online compilers
- A project planner with Starter, Intermediate and Stretch ideas, milestones you can tick off and a "copy plan" button
- A ready check with an "I can…" checklist and a readiness score

Progress is saved in your browser (localStorage).

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The app: layout, styles and logic |
| `python.js`, `c.js`, `csharp.js`, `cpp.js`, `r.js` | Lesson content for each language |

To add or edit a lesson, change the matching language file. Each lesson has a title (`t`), minutes (`m`), body HTML (`b`), example `code` and `out`, a `quiz` and a `task`.

Open `index.html` through a web server (for example GitHub Pages) rather than double-clicking it, so the lesson files load.
