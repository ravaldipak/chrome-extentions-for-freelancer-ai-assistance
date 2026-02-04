#!/usr/bin/env node
/**
 * Lightweight JS beautifier (no dependencies).
 *
 * Goal: make minified/bundled extension JS readable by inserting line breaks
 * and indentation, without changing semantics.
 *
 * Notes:
 * - Only injects whitespace outside of strings/comments/regex/template raw text.
 * - Template literals are handled conservatively: no whitespace is inserted
 *   between the closing `}` of a `${...}` expression and the following raw
 *   template characters (doing so would change the string value).
 */

import fs from "node:fs/promises";
import path from "node:path";

const INDENT = "  ";
const DEFAULT_OUT_DIR = "formatted";

function isWhitespaceChar(char) {
  return char === " " || char === "\t" || char === "\n" || char === "\r";
}

function isIdentifierStart(char) {
  return (
    (char >= "a" && char <= "z") ||
    (char >= "A" && char <= "Z") ||
    char === "_" ||
    char === "$"
  );
}

function isIdentifierPart(char) {
  return isIdentifierStart(char) || (char >= "0" && char <= "9");
}

function isDigit(char) {
  return char >= "0" && char <= "9";
}

function peekNextNonWhitespace(source, startIndex) {
  for (let i = startIndex; i < source.length; i++) {
    const char = source[i];
    if (!isWhitespaceChar(char)) return char;
  }
  return "";
}

function beautifyJs(source, { indent = INDENT } = {}) {
  const out = [];

  const State = {
    Normal: 0,
    SingleQuote: 1,
    DoubleQuote: 2,
    Template: 3,
    Regex: 4,
    LineComment: 5,
    BlockComment: 6,
  };

  let state = State.Normal;
  let atLineStart = true;

  let indentLevel = 0;
  let braceDepth = 0;
  let parenDepth = 0;
  let bracketDepth = 0;

  // For returning from `${ ... }` back to template raw text.
  /** @type {number[]} */
  const templateExpressionBraceDepthStack = [];

  // Regex parsing state.
  let regexEscaped = false;
  let regexInCharClass = false;

  // String/template escaping state.
  let escaped = false;

  // Heuristic to decide whether `/` begins a regex literal or division.
  let regexPossible = true;

  const controlKeywords = new Set([
    "if",
    "for",
    "while",
    "switch",
    "catch",
    "with",
  ]);
  const keywordsAllowRegexAfter = new Set([
    "return",
    "throw",
    "case",
    "else",
    "do",
    "typeof",
    "void",
    "delete",
    "in",
    "instanceof",
    "new",
    "await",
    "yield",
  ]);

  let pendingParenType = null;
  /** @type {("normal" | "control")[]} */
  const parenTypeStack = [];

  function append(char) {
    out.push(char);
    if (char === "\n") atLineStart = true;
    else atLineStart = false;
  }

  function appendRaw(str) {
    out.push(str);
    if (str.includes("\n")) {
      atLineStart = str.endsWith("\n");
    } else if (str.length > 0) {
      atLineStart = false;
    }
  }

  function ensureIndent() {
    if (!atLineStart) return;
    out.push(indent.repeat(Math.max(0, indentLevel)));
    atLineStart = false;
  }

  function newline() {
    if (out.length === 0 || out[out.length - 1] !== "\n") out.push("\n");
    atLineStart = true;
  }

  function newlineAndIndent() {
    newline();
    ensureIndent();
  }

  for (let i = 0; i < source.length; i++) {
    const char = source[i];

    // --- Comment states -----------------------------------------------------
    if (state === State.LineComment) {
      append(char);
      if (char === "\n") {
        state = State.Normal;
        regexPossible = true;
      }
      continue;
    }
    if (state === State.BlockComment) {
      append(char);
      if (char === "\n") continue;
      if (char === "*" && source[i + 1] === "/") {
        append("/");
        i++;
        state = State.Normal;
        regexPossible = true;
      }
      continue;
    }

    // --- String states ------------------------------------------------------
    if (state === State.SingleQuote) {
      append(char);
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === "'") {
        state = State.Normal;
        regexPossible = false;
      }
      continue;
    }
    if (state === State.DoubleQuote) {
      append(char);
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') {
        state = State.Normal;
        regexPossible = false;
      }
      continue;
    }

    // --- Template literal raw text state -----------------------------------
    if (state === State.Template) {
      append(char);
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === "\\") {
        escaped = true;
        continue;
      }
      if (char === "`") {
        state = State.Normal;
        regexPossible = false;
        continue;
      }
      if (char === "$" && source[i + 1] === "{") {
        // Enter `${ ... }` expression.
        append("{");
        i++;
        templateExpressionBraceDepthStack.push(braceDepth);
        braceDepth++;
        indentLevel++;
        state = State.Normal;
        regexPossible = true;
      }
      continue;
    }

    // --- Regex literal state ------------------------------------------------
    if (state === State.Regex) {
      append(char);
      if (regexEscaped) {
        regexEscaped = false;
        continue;
      }
      if (char === "\\") {
        regexEscaped = true;
        continue;
      }
      if (char === "[") {
        regexInCharClass = true;
        continue;
      }
      if (char === "]") {
        regexInCharClass = false;
        continue;
      }
      if (char === "/" && !regexInCharClass) {
        state = State.Normal;
        regexPossible = false;
      }
      continue;
    }

    // --- Normal state -------------------------------------------------------
    if (char === "\r") continue;
    if (char === "\n") {
      newline();
      continue;
    }

    // Drop leading indentation from the input; we re-indent ourselves.
    if (atLineStart && (char === " " || char === "\t")) continue;

    if (char === "'" && state === State.Normal) {
      ensureIndent();
      append(char);
      state = State.SingleQuote;
      escaped = false;
      continue;
    }
    if (char === '"' && state === State.Normal) {
      ensureIndent();
      append(char);
      state = State.DoubleQuote;
      escaped = false;
      continue;
    }
    if (char === "`") {
      ensureIndent();
      append(char);
      state = State.Template;
      escaped = false;
      regexPossible = false;
      continue;
    }

    // Identifiers / keywords.
    if (isIdentifierStart(char)) {
      ensureIndent();
      let j = i + 1;
      while (j < source.length && isIdentifierPart(source[j])) j++;
      const word = source.slice(i, j);
      appendRaw(word);
      i = j - 1;

      if (controlKeywords.has(word)) pendingParenType = "control";
      else pendingParenType = null;

      regexPossible = keywordsAllowRegexAfter.has(word);
      if (!keywordsAllowRegexAfter.has(word)) {
        // Identifiers typically end an expression.
        regexPossible = false;
      }
      continue;
    }

    // Numbers.
    if (isDigit(char)) {
      ensureIndent();
      let j = i + 1;
      while (j < source.length) {
        const c = source[j];
        if (
          isDigit(c) ||
          c === "." ||
          c === "e" ||
          c === "E" ||
          c === "x" ||
          c === "X" ||
          c === "o" ||
          c === "O" ||
          c === "b" ||
          c === "B" ||
          c === "_" ||
          (c >= "a" && c <= "f") ||
          (c >= "A" && c <= "F") ||
          c === "+" ||
          c === "-"
        ) {
          j++;
          continue;
        }
        break;
      }
      appendRaw(source.slice(i, j));
      i = j - 1;
      regexPossible = false;
      continue;
    }

    // Whitespace.
    if (char === " " || char === "\t") {
      append(char);
      continue;
    }

    // Slash: comment, regex, or division.
    if (char === "/") {
      ensureIndent();
      const next = source[i + 1];
      if (next === "/") {
        append("/");
        append("/");
        i++;
        state = State.LineComment;
        continue;
      }
      if (next === "*") {
        append("/");
        append("*");
        i++;
        state = State.BlockComment;
        continue;
      }

      if (regexPossible) {
        // Start regex literal.
        append("/");
        state = State.Regex;
        regexEscaped = false;
        regexInCharClass = false;
        continue;
      }

      // Division operator.
      append("/");
      regexPossible = true;
      continue;
    }

    // Braces / parens / brackets and statement separators.
    if (char === "{") {
      ensureIndent();
      append("{");
      braceDepth++;
      indentLevel++;
      regexPossible = true;
      newlineAndIndent();
      continue;
    }

    if (char === "}") {
      indentLevel = Math.max(0, indentLevel - 1);
      braceDepth = Math.max(0, braceDepth - 1);

      if (!atLineStart) newline();
      ensureIndent();
      append("}");

      // If this `}` closes a `${...}` template expression, return to template
      // raw text WITHOUT inserting any whitespace after it.
      const top =
        templateExpressionBraceDepthStack[
          templateExpressionBraceDepthStack.length - 1
        ];
      if (
        templateExpressionBraceDepthStack.length > 0 &&
        braceDepth === top
      ) {
        templateExpressionBraceDepthStack.pop();
        state = State.Template;
        // Keep regexPossible as-is; it won't matter inside template raw text.
        continue;
      }

      const nextNonWs = peekNextNonWhitespace(source, i + 1);
      if (!")],;.".includes(nextNonWs)) {
        newline();
      }
      regexPossible = true;
      continue;
    }

    if (char === "(") {
      ensureIndent();
      append("(");
      parenDepth++;
      parenTypeStack.push(pendingParenType === "control" ? "control" : "normal");
      pendingParenType = null;
      regexPossible = true;
      continue;
    }

    if (char === ")") {
      ensureIndent();
      append(")");
      parenDepth = Math.max(0, parenDepth - 1);
      const popped = parenTypeStack.pop() ?? "normal";
      regexPossible = popped === "control";
      continue;
    }

    if (char === "[") {
      ensureIndent();
      append("[");
      bracketDepth++;
      regexPossible = true;
      continue;
    }

    if (char === "]") {
      ensureIndent();
      append("]");
      bracketDepth = Math.max(0, bracketDepth - 1);
      regexPossible = false;
      continue;
    }

    if (char === ";") {
      ensureIndent();
      append(";");
      regexPossible = true;
      if (parenDepth === 0 && bracketDepth === 0) newline();
      continue;
    }

    if (char === ",") {
      ensureIndent();
      append(",");
      regexPossible = true;
      if (parenDepth === 0 && bracketDepth === 0) newlineAndIndent();
      continue;
    }

    // Operators & other punctuators.
    ensureIndent();
    append(char);

    if ("=:+-*!?&|^~<>%".includes(char)) {
      regexPossible = true;
    } else if (char === ".") {
      regexPossible = false;
    }
  }

  return out.join("");
}

async function walkFiles(rootDir) {
  /** @type {string[]} */
  const files = [];
  const deny = new Set([".git", "node_modules", "formatted", "tools"]);

  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (deny.has(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.isFile() && entry.name.endsWith(".js")) {
        files.push(full);
      }
    }
  }

  await walk(rootDir);
  return files;
}

function parseArgs(argv) {
  const args = { inDir: ".", outDir: DEFAULT_OUT_DIR };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") args.help = true;
    else if (arg === "--in") args.inDir = argv[++i] ?? ".";
    else if (arg === "--out") args.outDir = argv[++i] ?? DEFAULT_OUT_DIR;
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    // eslint-disable-next-line no-console
    console.log(
      [
        "Usage: node tools/beautify-js.mjs [--in <dir>] [--out <dir>]",
        "",
        "Formats all .js files under --in and writes to --out, preserving paths.",
      ].join("\n"),
    );
    return;
  }

  const inDir = path.resolve(process.cwd(), args.inDir);
  const outDir = path.resolve(process.cwd(), args.outDir);

  const files = await walkFiles(inDir);
  await fs.mkdir(outDir, { recursive: true });

  let ok = 0;
  for (const filePath of files) {
    const rel = path.relative(inDir, filePath);
    const dest = path.join(outDir, rel);
    await fs.mkdir(path.dirname(dest), { recursive: true });

    const src = await fs.readFile(filePath, "utf8");
    const formatted = beautifyJs(src);
    await fs.writeFile(dest, formatted, "utf8");
    ok++;
  }

  // eslint-disable-next-line no-console
  console.log(`Formatted ${ok} file(s) into ${path.relative(process.cwd(), outDir)}`);
}

await main();

