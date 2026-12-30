// js/commands.js
import { state, resolvePath, cdUp } from "./state.js";
import { FS, isDir, isFile, list, read } from "./fs.js";
import { appendOutput, updateStatusBar, clearTerminal } from "./ui.js";

export function welcome() {
  appendOutput([
    "Welcome to my terminal. Inside is all of my information. Have fun! Type 'help' to get started."
  ]);
}

export function processCommand(input) {
  updateStatusBar();

  const command = input.trim();

  if (command === "") return; // ignore blank lines

  // sudo easter egg
  if (/^sudo(\s|$)/i.test(command)) {
    appendOutput(["Nice try lil bro"]);
    return;
  }

  // go to [site]
  if (command.toLowerCase().startsWith("go to ")) {
    const site = command.substring(6).trim().toLowerCase();
    switch (site) {
      case "github":
        window.open("https://github.com/noahie-valk");
        break;
      case "blog":
        window.location.href = "https://noahie.xyz/blog/";
        break;
      case "link log":
        window.location.href = "https://noahie.xyz/link-log/";
        break;
      case "somnia":
        window.location.href = "https://noahie.xyz/somnia/";
        break;
      case "hasty":
        window.open("https://hastiesthandi.work");
        break;
      case "didntask":
        window.open("https://inpieces.rip");
        break;
      case "mtk":
        window.open("https://mtk538.carrd.co/");
        break;
      default:
        appendOutput([`Unknown site: ${site}`, "Try 'help' to see available commands."]);
    }
    return;
  }

  // ls
  if (/^ls(\s|$)/i.test(command)) {
    const parts = command.split(" ").filter(Boolean);
    let dir = state.currentDirectory;
    if (parts.length > 1) dir = resolvePath(parts[1]);

    if (isDir(dir)) {
      appendOutput([list(dir).join("  ")]);
    } else if (isFile(dir)) {
      appendOutput([`${parts[1]} is a file`]);
    } else {
      appendOutput([
        `No such directory: ${parts[1] || ""}`,
        "Try 'ls' or 'help' to see available options."
      ]);
    }
    return;
  }

  // cd
  if (command.toLowerCase().startsWith("cd ")) {
    const dir = command.substring(3).trim();
    if (dir === "..") {
      if (cdUp()) {
        appendOutput([`Changed directory to ${state.currentDirectory}`]);
      } else {
        appendOutput(["Already at root directory."]);
      }
    } else {
      const target = resolvePath(dir);
      if (isDir(target)) {
        state.currentDirectory = target;
        appendOutput([`Changed directory to ${state.currentDirectory}`]);
      } else if (isFile(target)) {
        appendOutput([`${dir} is a file, not a directory.`, "Try 'ls' to see directories."]);
      } else {
        appendOutput([`No such directory: ${dir}`, "Try 'ls' or 'help' to see available directories."]);
      }
    }
    updateStatusBar();
    return;
  }

  // cat
  if (command.toLowerCase().startsWith("cat ")) {
    const file = command.substring(4).trim();
    const filePath = resolvePath(file);
    if (isFile(filePath)) {
      appendOutput([].concat(read(filePath)));
    } else if (isDir(filePath)) {
      appendOutput([`${file} is a directory, not a file.`, "Try 'ls [dir]' to see its contents."]);
    } else {
      appendOutput([`No such file: ${file}`, "Try 'ls' or 'help' to see available files."]);
    }
    return;
  }

  // builtin switch
  switch (command.toLowerCase()) {
    case "help":
      appendOutput([
        "Use 'ls' to list; 'cd' to navigate; 'cat' to read; 'go to' to open links; 'clear' to wipe screen.",
        "Tip: a file is denoted with an extension [.txt, .jpg] while a directory does NOT have an extension.",
        "If you don't know where to start, use 'ls' to print the current directory (AKA the root directory.)"
      ]);
      break;

    case "clear":
      clearTerminal();
      break;

    default:
      appendOutput([`Command not found: ${command}`, "Try 'help' to see available commands."]);
  }
}
