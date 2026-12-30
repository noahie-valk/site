// js/ui.js
import { state } from "./state.js";

let $terminal, $input, $status, $prompt;

let outputQueue = [];
let isPrinting = false;

export function initUI() {
  $terminal = document.getElementById("terminal");
  $input    = document.getElementById("input");
  $status   = document.getElementById("status-bar");
  $prompt   = document.getElementById("prompt");
  updateStatusBar();
  setPrompt();
}

export function focusInput() {
  $input?.focus();
}

export function onInput(handler) {
  $input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handler($input.value.trim());
  });
}

export function clearInput() {
  if ($input) $input.value = "";
}

export function setPrompt() {
  if ($prompt) $prompt.textContent = `${state.userHandle}@${state.hostname}:$`;
}

export function updateStatusBar() {
  if (!$status) return;
  $status.textContent =
    `Current directory: ${state.currentDirectory}   |   ` +
    `Commands: help, ls [dir], cd [dir], cd .., cat [file], go to [site], clear   |   ` +
    `User: ${state.userHandle ? state.userHandle : "?"}@${state.hostname}`;
}

export function appendOutput(lines) {
  outputQueue = outputQueue.concat(lines);
  if (!isPrinting) {
    processQueue();
  }
}

function processQueue() {
  if (outputQueue.length === 0) {
    isPrinting = false;
    return;
  }
  isPrinting = true;
  const line = outputQueue.shift();
  const lineEl = document.createElement("div");
  if ($terminal) {
    $terminal.insertBefore(lineEl, $terminal.firstChild);
  }
  typeWriter(lineEl, line, 0, () => {
    setTimeout(processQueue, 300);
  });
}

function typeWriter(node, text, i, cb) {
  if (i < text.length) {
    node.textContent += text.charAt(i);
    setTimeout(() => typeWriter(node, text, i + 1, cb), 30);
  } else if (cb) cb();
}

export function clearTerminal() {
  if ($terminal) $terminal.innerHTML = "";
  outputQueue = [];
  isPrinting = false;
}
