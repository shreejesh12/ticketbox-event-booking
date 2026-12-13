# prompts/

Every AI session used on this assessment goes in this folder, exactly as the tool exported or saved it.

The assessment's rule, word for word: "Include every session you used on this assessment. Do not summarise, edit or convert it; summarised or edited history may lead to immediate rejection."

## What goes in here

- One file per session, named `<tool>-<date>-<short-topic>`, for example `claude-code-2026-12-12-auth.md` or `cursor-2026-12-12-events.jsonl`.
- The file exactly as the tool saved it. If it exported `.jsonl`, leave it `.jsonl`. Do not convert, reformat, tidy or merge files.
- Every tool you used, not just the main one. Two tools means two sets of files.
- You may redact credentials, personal information and local file paths. Nothing else.
- If a tool cannot export or store its history, paste a complete copy of each conversation into its own file here and name the tool at the top of the file.

## How to export

**Claude Code**
Sessions are stored as JSONL transcripts on your machine:
- macOS / Linux: `~/.claude/projects/<project-folder>/*.jsonl`
- Windows: `C:\Users\<you>\.claude\projects\<project-folder>\*.jsonl`

Copy the files for this project into `prompts/` unchanged. If you only want one session, use `/export` inside the session and save the output here.

**Cursor**
- In the chat panel, open the chat, use the menu and choose the export or copy option if your version has one, then paste the full conversation into a `.md` file here.
- If your version has no export, copy each conversation in full, including your prompts, into `cursor-<date>-<topic>.md`. Do not shorten it.
- Do not use Cursor's inline tab completion as your main tool: it leaves no history, so this folder cannot show it.

**ChatGPT / Gemini / Claude web**
Export the account data (ChatGPT: Settings, Data controls, Export data) and copy the conversations you used into this folder, one file per conversation. A public share link is also accepted by the assessment, but keep a local copy too.

## Before you submit

Open this folder and check three things:
1. There is a file for every session you can remember having.
2. None of the files is a summary. Each one reads like the real conversation, including your own messages.
3. The tools named in `README.md` under "My AI Usage" match the files here.
