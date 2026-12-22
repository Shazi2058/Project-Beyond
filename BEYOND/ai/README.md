# AI Use in BEYOND

> Group **Undefined Behavior** · DH2642 / ID2216

This document describes which AI tools we used, what we used them for, how we checked their output, and what we learned.

---

## 1. Tools

| Tool | Main use |
|---|---|
| **ChatGPT** | Planning, task division and folder/file structure |
| **Claude** | Code generation, code review, merging everyone's work, repetitive code |
| **GitHub Copilot** | Code assistance, code review and fixing specific bugs |

---

## 2. What we used AI for

| Task | Tool | How we used it |
|---|---|---|
| Planning and task division | ChatGPT | Dividing the tasks equally between us, suggesting a folder and file structure, and outlining what needed to be done in each file. |
| Coding and review | Claude, Copilot | Helping us write code, generating certain parts, and reviewing our work for flaws and bugs. |
| Merging work | Claude | Helping us merge everyone's contributions and consolidate duplicate files into one. |
| Repetitive code | Claude | Generating code blocks that follow an existing pattern. |
| Bug fixing | Copilot | Fixing specific bugs that we found while testing. |
| User feedback | AI tools | Helping us implement fixes based on feedback from our user evaluation. |

**Example:** In the achievements section we wrote one achievement ourselves, described the others, and asked Claude to generate six more with the same structure.

---

## 3. Prompts

The prompts below are representative of how we worked. The short ones are reworded examples, not exact copies. The longer ones are close to what we actually wrote.

### Typical prompts by task

| Task | Tool | Prompt |
|---|---|---|
| Planning | ChatGPT | "Divide the tasks for this project equally between us, suggest a folder and file structure, and outline what needs to be done in each file." |
| Code review | Claude, Copilot | "Review this code for flaws and bugs." |
| Merging | Claude | "Help us merge our work and consolidate the duplicate files into one." |
| Repetitive code | Claude | "Here is one achievement we wrote and the details of the others. Generate six more following the same structure." |
| Bug fixing | Copilot | "This part of the website is not working as expected. Help us fix this bug." |
| User feedback | AI tools | "Help us implement a fix for this feedback from our user evaluation." |
| Learning | Any | "Explain how to do this instead of doing it for us." |

### Longer example prompts

**UI and 3D explorer fixes**

1. **Button spacing:** The Reset View and Grand Tour buttons are spaced too far apart. Please tighten their positioning.
2. **Initial camera zoom:** The default camera view is zoomed out too far on page load, making everything look too small. Adjust the initial zoom to a balanced level.
3. **"Discovery of the Day" alignment:** The section is positioned too far from the left side and looks awkward. Please align it properly.
4. **Sun label:** The Sun is missing a label. Please add one.
5. **Planet hover labels:** The planet name labels in the 3D explorer are not working on hover. Please fix it.
6. **Saved cards design:** The saving/saved cards look poor right now. Please redesign them to look cleaner and more polished.
7. **"See credits" link:** On the homepage the "See credits" text is not clickable. Please make it navigate to the Credits page.
8. **"About & Credits" design:** Please redesign the About & Credits page to look cleaner and more polished.

**Discoveries, quiz and accounts**

9. **Missing "Load more" button:** There is no Load more button on the Discoveries page. Please add it.
10. **Card text overflow:** When I open some cards, the text is too long and overflows the card. Please fix this, either by making the content scrollable or with another clean layout.
11. **Daily quiz reset:** The quiz should automatically reset every day at midnight (00:00) Stockholm time.
12. **Login errors:** Please fix the errors I get when logging in.

**Profile**

13. **Profile design:** The Profile page does not look attractive. Please redesign it to look cleaner and more polished.
14. **Account name:** Allow users to change their account name directly from the Profile page.

---

## 4. What we did without AI

Almost every file contains some AI-assisted code, but we also wrote code ourselves. We often asked the AI to explain how to do something instead of having it do the work for us. We also stepped in to fix the design and refactor the code, and we tested the website manually.

---

## 5. How we verified the AI output

- **Manual testing:** We navigated through all the pages and clicked the buttons to check that everything worked.
- **Targeted fixes:** When we found an issue, we asked Copilot to help fix that specific bug and then tested again.
- **Cleanup:** Where AI output was cluttered or overly complex, we fixed the design and refactored the code to keep it clean and readable.

---

## 6. What we learned

- Relying entirely on AI produced cluttered, overly complex code, "AI slop".
- AI was most useful for planning, explanations, repetitive code and targeted bug fixes.
- We still had to make sure that the design was good and that the code was understandable to humans.
- Personally, we feel that AI has changed web development dramatically, since it is now so much easier and faster to have it generate a website and even deploy it.
