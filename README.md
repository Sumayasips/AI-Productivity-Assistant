## MayaDesk: AI-Powered Workplace Productivity Assistant

### Problem statement

Office workers and small teams often spend too much time drafting routine emails, reading lengthy meeting notes, and deciding which task to do first. These repetitive administrative tasks reduce the time available for focused, high-value work.

### Solution overview

MayaDesk is a web-based AI productivity assistant prototype that helps a user complete three everyday workplace tasks:

1. **Email Generator:** creates a professional email draft. The user selects a formal, friendly, or persuasive tone and chooses an audience: manager, client, or team.
2. **Meeting Notes Summariser:** turns meeting notes into key points, decisions, action items, and next steps.
3. **Task Planner:** ranks a list of tasks by urgency and importance, then provides a focused work tip.

The prototype also shows the structured prompt behind each response. This demonstrates prompt engineering by setting a role, a clear task, expected output, constraints, and the user's supplied context.

### Tools used

- HTML for the page structure
- CSS for responsive visual design
- JavaScript for the interactive prototype and response logic
- ChatGPT (used manually during the live demo; no API key required)

### Sample prompt

> Role: You are a precise meeting-notes assistant. Task: Summarise the notes below. Separate key points, decisions, action items, owners and deadlines. Never invent missing information; mark it for confirmation.

### Productivity impact

MayaDesk reduces the time needed to create a first draft, identify meeting follow-ups, and order a daily workload. Rather than starting from a blank page, users receive a clear draft they can review and improve.

### Responsible AI and limitations

The assistant provides drafts, not final decisions. Users must check names, dates, facts, deadlines and tone before sending or acting on a result. Sensitive, personal and confidential company information should never be entered. If the notes do not contain a clear owner or deadline, MayaDesk flags that information for confirmation instead of inventing it.

### How to demonstrate the project

1. Open `index.html` in a web browser.
2. Select **Email Generator**, enter an email request, change the tone and audience, then generate a response.
3. Select **Meeting Summariser**, paste short sample notes, then show the decisions and action items it extracts.
4. Select **Task Planner**, enter tasks on separate lines and demonstrate its priority order.
5. Open **View the AI prompt strategy** and point out the prompt structure and responsible-AI notice.
6. Select **Copy AI prompt**, choose **Open ChatGPT**, paste the prompt into ChatGPT, and show the real AI-generated result. This proves the project uses an AI tool without exposing an API key.
