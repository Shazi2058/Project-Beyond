# How We Used AI in This Project

## AI tooling

We used **ChatGPT**, **Claude** and **GitHub Copilot**.

## What we used AI for

| Task                       | Tool            | How we used it                                                                                                                   |
| -------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Planning and task division | ChatGPT         | Dividing the tasks equally between us, suggesting a folder and file structure, and outlining what needed to be done in each file |
| Coding and review          | Claude, Copilot | Helping us write code, generating certain parts, and reviewing our work for flaws and bugs                                       |
| Merging work               | Claude          | Helping us merge everyone's contributions and consolidate duplicate files into one                                               |
| Repetitive code            | Claude          | Generating code blocks that follow an existing pattern                                                                           |
| Bug fixing                 | Copilot         | Fixing specific bugs that we found while testing                                                                                 |
| User feedback              | AI tools        | Helping us implement fixes based on feedback from our user evaluation                                                            |

For example, in the achievements section we wrote one achievement ourselves, described the others, and asked Claude to generate six more with the same structure.

## Prompts

### About these prompts

These are most of the types of prompts we used. They are reworded examples based on how we used the tools, not exact copies.

- **Planning (ChatGPT):** "Divide the tasks for this project equally between us, suggest a folder and file structure, and outline what needs to be done in each file."
- **Code review (Claude, Copilot):** "Review this code for flaws and bugs."
- **Merging (Claude):** "Help us merge our work and consolidate the duplicate files into one."
- **Repetitive code (Claude):** "Here is one achievement we wrote and the details of the others. Generate six more following the same structure."
- **Bug fixing (Copilot):** "This part of the website is not working as expected. Help us fix this bug."
- **User feedback (AI tools):** "Help us implement a fix for this feedback from our user evaluation."
- **Learning:** "Explain how to do this instead of doing it for us."

### More Example Propmts

Please make the following UI and 3D explorer fixes:
1. Button Spacing: The Reset View and Grand Tour buttons are spaced too far apart—please tighten their positioning.
2. Initial Camera Zoom: The default camera view is zoomed out way too far on page load, making everything look too small. Adjust the initial zoom to a balanced level so it's neither too big nor too small.
3. 'Discovery of the Day' Alignment: The Discovery of the Day section ("Solstice: A Year of California Sunsets – Aaron Wilhelm") is positioned too far from the left side and looks awkward. Please align it properly.
4. Sun Label: The Sun is missing a label—please add one.
5. Planet Hover Labels: The "Planet labels in the explorer (Names next to the planets in the 3D view)" feature isn't working on hover. Please fix it.
6. Saved Cards Design: The saving/saved cards look awful right now—please redesign them to look cleaner and more polished.
7. 'See credits' Link: On the homepage, the See credits text isn't clickable. Please make it clickable so it navigates to the Credits page.
8. 'About & Credits' Design: I don't like the current design of the About & Credits page—please redesign it to look cleaner and more polished."
9. Missing 'Load More' Button: There is currently no Load More button on the Discovery page—please add it.
10. Card Text Overflow: When I click on some cards on, the text is too long and overflows beyond the card boundaries. Please fix this—either by making the content scrollable or by using another clean layout solution.
11. The quiz should then automatically reset daily at midnight (00:00) Stockholm time.
12. I want you to log in yourself and i want you to fix all the erros im getting when loggin in.
13. The Profile page doesn't look very attractive right now—please redesign it to look cleaner and more polished.
14. Allow users to update/change their account name directly from the Profile page.

These are some of the propmts used 

## What we did without AI

Almost every file contains some AI-assisted code, but we also wrote code ourselves. We often asked the AI to explain how to do something instead of having it do it for us. We also stepped in to fix the design and refactor the code, and we tested the website manually.

## How we verified the AI output

We tested the website by hand, navigating through the different pages and clicking the buttons to check that everything worked. When we found an issue, we asked Copilot to help fix that specific bug.

Where AI output was cluttered or overly complex, we fixed the design and refactored the code to keep it clean and readable.

## What we learned

Relying entirely on AI resulted in cluttered, overly complex "AI slop". AI was useful for planning, explanations, repetitive code and targeted bug fixes, but we still had to make sure that the design was good and the code was understandable to humans.

To be very honest, we feel that AI has almost killed the web industry, since it is now so much easier and faster to have it generate a website and even deploy it for us.
