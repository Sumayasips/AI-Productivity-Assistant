const modes = {
  email: {
    help: "Describe the email you need to send, including its purpose and key details.",
    label: "What would you like the email to say?",
    placeholder: "Example: Request annual leave from 12 to 16 August because I am travelling."
  },
  meeting: {
    help: "Paste meeting notes. MayaDesk will identify the summary, decisions, owners and deadlines.",
    label: "Paste your meeting notes",
    placeholder: "Example: Thandi will send the budget by Friday. The team agreed to launch the campaign on 1 September."
  },
  tasks: {
    help: "List your tasks, one per line. Add a deadline or words such as urgent where possible.",
    label: "What tasks do you need to complete?",
    placeholder: "Example:\nSend client proposal — urgent, due today\nReply to team emails\nPrepare slides for Friday"
  }
};

let currentMode = "email";
const input = document.getElementById("userInput");
const responseBox = document.getElementById("response");
const promptPreview = document.getElementById("promptPreview");

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => setMode(card.dataset.mode));
});
document.getElementById("generateButton").addEventListener("click", generateResponse);
document.getElementById("clearButton").addEventListener("click", clearAssistant);
document.getElementById("copyButton").addEventListener("click", copyResponse);
document.getElementById("copyPromptButton").addEventListener("click", copyPrompt);
document.getElementById("openChatButton").addEventListener("click", () => window.open("https://chatgpt.com/", "_blank", "noopener"));

function setMode(mode) {
  currentMode = mode;
  const config = modes[mode];
  document.querySelectorAll(".card").forEach((card) => card.classList.toggle("active", card.dataset.mode === mode));
  document.getElementById("modeHelp").textContent = config.help;
  document.getElementById("inputLabel").textContent = config.label;
  input.placeholder = config.placeholder;
  document.getElementById("emailOptions").hidden = mode !== "email";
  input.value = "";
  responseBox.textContent = "Add your details, then select “Generate response”.";
  promptPreview.textContent = "Your prompt will appear here when you generate a response.";
}

function generateResponse() {
  const text = input.value.trim();
  if (!text) {
    responseBox.textContent = "Please add some details first so MayaDesk can create a useful response.";
    return;
  }
  responseBox.textContent = "MayaDesk is preparing your response…";
  window.setTimeout(() => {
    const result = currentMode === "email" ? makeEmail(text) : currentMode === "meeting" ? summariseMeeting(text) : planTasks(text);
    responseBox.textContent = result.response;
    promptPreview.textContent = result.prompt;
  }, 450);
}

function makeEmail(details) {
  const tone = document.getElementById("tone").value;
  const audience = document.getElementById("audience").value;
  const greetings = { manager: "Dear Manager,", client: "Dear Valued Client,", team: "Dear Team," };
  const openings = {
    formal: "I hope you are well. I am writing to",
    informal: "I hope you are doing well. I wanted to",
    persuasive: "I would like to recommend that we consider"
  };
  const closings = { formal: "Kind regards,", informal: "Thanks,", persuasive: "Thank you for your consideration," };
  const subject = details.split(/[.!?]/)[0].slice(0, 72) || "Workplace update";
  return {
    response: `Subject: ${subject}\n\n${greetings[audience]}\n\n${openings[tone]} ${lowercaseFirst(details)}\n\nPlease let me know if you need any further information.\n\n${closings[tone]}\n[Your name]`,
    prompt: `Role: You are a professional workplace assistant. Task: Draft a ${tone} email for a ${audience}. Use the user's facts only, write a clear subject line, and do not invent dates or commitments. User details: ${details}`
  };
}

function summariseMeeting(notes) {
  const sentences = notes.split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
  const decisionWords = /agreed|decided|approved|confirmed|will launch|chosen/i;
  const actionWords = /will |to send|to prepare|to share|to contact|to complete|due|deadline/i;
  const decisions = sentences.filter((s) => decisionWords.test(s));
  const actions = sentences.filter((s) => actionWords.test(s));
  const summary = sentences.slice(0, 3).map((s) => `• ${s}`).join("\n");
  return {
    response: `MEETING SUMMARY\n${summary || "• Review the notes and add more detail for a stronger summary."}\n\nDECISIONS\n${listOrFallback(decisions, "No clear decisions found — please verify the notes.")}\n\nACTION ITEMS & DEADLINES\n${listOrFallback(actions, "No clear action items found — assign an owner and due date.")}\n\nNEXT STEP\nShare this summary with attendees and confirm each action owner and deadline.`,
    prompt: `Role: You are a precise meeting-notes assistant. Task: Summarise the notes below. Separate key points, decisions, action items, owners and deadlines. Never invent missing information; mark it for confirmation. Notes: ${notes}`
  };
}

function planTasks(text) {
  const tasks = text.split(/\n|;+/).map((task) => task.trim()).filter(Boolean);
  const ranked = tasks.map((task) => ({ task, score: priorityScore(task) })).sort((a, b) => b.score - a.score);
  const plan = ranked.map((item, index) => `${index + 1}. ${item.task} ${item.score >= 3 ? "— High priority" : item.score >= 1 ? "— Medium priority" : "— Normal priority"}`).join("\n");
  return {
    response: `TODAY'S PRIORITISED PLAN\n${plan || "Add one task per line to create a plan."}\n\nTIME TIP\nStart with the highest-priority task. Work in a focused 25–45 minute block, then take a short break. Review your plan at the end of the day.`,
    prompt: `Role: You are a productivity planner. Task: Prioritise the user's tasks by urgency and importance. Return a realistic daily plan, flag deadlines, and give one time-management suggestion. Do not assume deadlines that are not provided. Tasks: ${text}`
  };
}

function listOrFallback(items, fallback) { return items.length ? items.map((item) => `• ${item}`).join("\n") : `• ${fallback}`; }
function lowercaseFirst(value) { return value.charAt(0).toLowerCase() + value.slice(1); }
function priorityScore(task) { return (/urgent|asap|today|overdue|important/i.test(task) ? 3 : 0) + (/tomorrow|deadline|due|client|manager/i.test(task) ? 1 : 0); }

function clearAssistant() {
  input.value = "";
  responseBox.textContent = "Conversation cleared. Add new details when you are ready.";
  promptPreview.textContent = "Your prompt will appear here when you generate a response.";
}

async function copyResponse() {
  try {
    await navigator.clipboard.writeText(responseBox.textContent);
    document.getElementById("copyButton").textContent = "Copied!";
    window.setTimeout(() => { document.getElementById("copyButton").textContent = "Copy"; }, 1500);
  } catch { responseBox.focus(); }
}

async function copyPrompt() {
  const prompt = promptPreview.textContent;
  if (prompt.startsWith("Your prompt will")) {
    responseBox.textContent = "Generate a response first, then copy the AI prompt.";
    return;
  }
  try {
    await navigator.clipboard.writeText(prompt);
    const button = document.getElementById("copyPromptButton");
    button.textContent = "Prompt copied!";
    window.setTimeout(() => { button.textContent = "Copy AI prompt"; }, 1500);
  } catch { responseBox.textContent = "Please select and copy the prompt manually."; }
}
