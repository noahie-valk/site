// js/main.js
import { state, setUserHandle } from "./state.js";
import { initUI, onInput, clearInput, setPrompt, updateStatusBar, appendOutput, focusInput } from "./ui.js";
import { processCommand, welcome } from "./commands.js";

function showHandlePrompt() {
  // switch to login mode and prompt
  state.mode = "login";
  updateStatusBar();
  setPrompt();
  appendOutput(["Enter your handle (username) and hit enter:"]);
}

function handleLineSubmit(line) {
  const value = line.trim();
  clearInput();

  if (state.mode === "login") {
    setUserHandle(value || "guest");
    setPrompt();
    updateStatusBar();
    appendOutput([`Welcome, ${state.userHandle}@${state.hostname}!`]);
    welcome();
    return;
  }

  // command mode
  processCommand(value);
}

document.addEventListener("DOMContentLoaded", () => {
  initUI();
  onInput(handleLineSubmit);
  focusInput();

  if (!state.userHandle) {
    showHandlePrompt();
  } else {
    welcome();
  }

  const artImg = document.getElementById("noahie-art");
  if (artImg) {
    artImg.addEventListener("click", () => {
      // 1. If user is in login mode, log them in as guest first
      if (state.mode === "login") {
        setUserHandle("guest");
        setPrompt();
        updateStatusBar();
        appendOutput([`Welcome, guest@${state.hostname}!`]);
        welcome();
      }

      // 2. Change directory to /about if not already there
      if (state.currentDirectory !== "/about") {
        state.currentDirectory = "/about";
        setPrompt();
        updateStatusBar();
      }

      // 3. Print the prompt + command, and execute cat bio.txt in the pseudo-terminal
      const promptLine = `${state.userHandle}@${state.hostname}:${state.currentDirectory}$ cat bio.txt`;
      appendOutput([promptLine]);
      processCommand("cat bio.txt");

      focusInput();
    });
  }
});
