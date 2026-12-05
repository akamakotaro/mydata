#!/usr/bin/env node
// Generates themes/*.json from a single palette definition.
// Edit the palettes below, then run `npm run build`.
const fs = require("fs");
const path = require("path");

// Base colors are taken from the Flight Radar web app (public/style.css).
const palettes = {
  "flight-radar": {
    name: "Flight Radar",
    frame: "#0c2042", // outer window chrome (title / activity / status bar)
    bg: "#0b1220", // --bg
    panel: "#121b2e", // --panel
    panel2: "#1a2740", // --panel-2
    border: "#23324f", // --border
    text: "#e8eefb", // --text
    muted: "#8ba0c4", // --muted
    accent: "#38bdf8", // --accent (sky)
    accent2: "#22d3ee", // --accent-2 (cyan)
    danger: "#f87171", // --danger
    ok: "#34d399", // --ok
  },
  "flight-radar-midnight": {
    name: "Flight Radar Midnight",
    frame: "#0a1934",
    bg: "#060b16",
    panel: "#0b1220",
    panel2: "#121b2e",
    border: "#1a2740",
    text: "#e8eefb",
    muted: "#8ba0c4",
    accent: "#38bdf8",
    accent2: "#22d3ee",
    danger: "#f87171",
    ok: "#34d399",
  },
};

// Syntax colors shared by all variants (tuned for contrast on the navy bg).
const syn = {
  comment: "#6479a0",
  keyword: "#c4a7ff", // violet
  storage: "#38bdf8", // sky
  func: "#22d3ee", // cyan
  type: "#7dd3fc", // light sky
  string: "#86efac", // green
  number: "#fbbf24", // amber (like radar blips)
  constant: "#fb923c", // orange
  variable: "#e8eefb",
  property: "#a5c8ff",
  param: "#fcd9a8",
  tag: "#f87171",
  attr: "#fbbf24",
  operator: "#8ba0c4",
  regexp: "#f472b6",
  escape: "#f472b6",
};

const a = (hex, alpha) => hex + alpha; // append 2-digit alpha

function makeTheme(p) {
  return {
    $schema: "vscode://schemas/color-theme",
    name: p.name,
    type: "dark",
    semanticHighlighting: true,
    colors: {
      // Base
      focusBorder: a(p.accent, "99"),
      foreground: p.text,
      descriptionForeground: p.muted,
      errorForeground: p.danger,
      "icon.foreground": p.muted,
      "selection.background": a(p.accent, "40"),
      "widget.shadow": "#00000080",
      "textLink.foreground": p.accent,
      "textLink.activeForeground": p.accent2,
      "textPreformat.foreground": syn.number,
      "textBlockQuote.background": p.panel,
      "textBlockQuote.border": p.accent,
      "textCodeBlock.background": p.panel,

      // Window / title / activity / side bar
      "titleBar.activeBackground": p.frame,
      "titleBar.activeForeground": p.text,
      "titleBar.inactiveBackground": p.panel,
      "titleBar.inactiveForeground": p.muted,
      "titleBar.border": p.border,
      "activityBar.background": p.frame,
      "activityBar.foreground": p.accent,
      "activityBar.inactiveForeground": a(p.muted, "99"),
      "activityBar.border": p.border,
      "activityBar.activeBorder": p.accent,
      "activityBar.activeBackground": a(p.accent, "14"),
      "activityBarBadge.background": p.accent,
      "activityBarBadge.foreground": p.bg,
      "sideBar.background": p.panel,
      "sideBar.foreground": p.text,
      "sideBar.border": p.border,
      "sideBarTitle.foreground": p.muted,
      "sideBarSectionHeader.background": p.panel,
      "sideBarSectionHeader.foreground": p.text,
      "sideBarSectionHeader.border": p.border,

      // Lists & trees
      "list.activeSelectionBackground": a(p.accent, "33"),
      "list.activeSelectionForeground": p.text,
      "list.inactiveSelectionBackground": a(p.accent, "1f"),
      "list.hoverBackground": a(p.panel2, "cc"),
      "list.focusOutline": a(p.accent, "80"),
      "list.highlightForeground": p.accent2,
      "list.errorForeground": p.danger,
      "list.warningForeground": syn.number,
      "tree.indentGuidesStroke": p.border,

      // Editor groups & tabs
      "editorGroup.border": p.border,
      "editorGroupHeader.tabsBackground": p.panel,
      "editorGroupHeader.tabsBorder": p.border,
      "tab.activeBackground": p.bg,
      "tab.activeForeground": p.text,
      "tab.activeBorderTop": p.accent,
      "tab.inactiveBackground": p.panel,
      "tab.inactiveForeground": p.muted,
      "tab.border": p.border,
      "tab.hoverBackground": p.panel2,
      "tab.unfocusedActiveBorderTop": a(p.accent, "66"),
      "breadcrumb.foreground": p.muted,
      "breadcrumb.focusForeground": p.text,
      "breadcrumb.activeSelectionForeground": p.accent,

      // Editor
      "editor.background": p.bg,
      "editor.foreground": p.text,
      "editorLineNumber.foreground": "#3b4e72",
      "editorLineNumber.activeForeground": p.accent,
      "editorCursor.foreground": p.accent2,
      "editor.selectionBackground": a(p.accent, "40"),
      "editor.inactiveSelectionBackground": a(p.accent, "22"),
      "editor.selectionHighlightBackground": a(p.accent2, "22"),
      "editor.wordHighlightBackground": a(p.accent, "26"),
      "editor.wordHighlightStrongBackground": a(p.accent2, "33"),
      "editor.findMatchBackground": a(syn.number, "55"),
      "editor.findMatchHighlightBackground": a(syn.number, "26"),
      "editor.lineHighlightBackground": a(p.panel2, "80"),
      "editor.lineHighlightBorder": "#00000000",
      "editor.rangeHighlightBackground": a(p.accent, "14"),
      "editorWhitespace.foreground": a(p.border, "cc"),
      "editorIndentGuide.background1": a(p.border, "99"),
      "editorIndentGuide.activeBackground1": a(p.accent, "80"),
      "editorRuler.foreground": p.border,
      "editorBracketMatch.background": a(p.accent2, "26"),
      "editorBracketMatch.border": a(p.accent2, "99"),
      "editorBracketHighlight.foreground1": p.accent,
      "editorBracketHighlight.foreground2": syn.keyword,
      "editorBracketHighlight.foreground3": syn.number,
      "editorBracketHighlight.foreground4": syn.string,
      "editorBracketHighlight.foreground5": syn.regexp,
      "editorBracketHighlight.foreground6": p.accent2,
      "editorError.foreground": p.danger,
      "editorWarning.foreground": syn.number,
      "editorInfo.foreground": p.accent,
      "editorHint.foreground": p.ok,
      "editorGutter.addedBackground": p.ok,
      "editorGutter.modifiedBackground": p.accent,
      "editorGutter.deletedBackground": p.danger,
      "editorOverviewRuler.border": p.border,
      "editorCodeLens.foreground": syn.comment,
      "editorInlayHint.background": a(p.panel2, "cc"),
      "editorInlayHint.foreground": p.muted,
      "editorWidget.background": p.panel,
      "editorWidget.border": p.border,
      "editorSuggestWidget.background": p.panel,
      "editorSuggestWidget.border": p.border,
      "editorSuggestWidget.selectedBackground": a(p.accent, "33"),
      "editorSuggestWidget.highlightForeground": p.accent2,
      "editorHoverWidget.background": p.panel,
      "editorHoverWidget.border": p.border,
      "peekView.border": p.accent,
      "peekViewEditor.background": p.panel,
      "peekViewResult.background": p.panel,
      "peekViewTitle.background": p.panel2,
      "minimap.selectionHighlight": a(p.accent, "66"),
      "scrollbarSlider.background": a(p.border, "80"),
      "scrollbarSlider.hoverBackground": a(p.border, "cc"),
      "scrollbarSlider.activeBackground": a(p.accent, "66"),

      // Diff
      "diffEditor.insertedTextBackground": a(p.ok, "22"),
      "diffEditor.removedTextBackground": a(p.danger, "22"),

      // Inputs & buttons
      "input.background": p.bg,
      "input.foreground": p.text,
      "input.border": p.border,
      "input.placeholderForeground": a(p.muted, "aa"),
      "inputOption.activeBorder": p.accent,
      "inputOption.activeBackground": a(p.accent, "33"),
      "inputValidation.errorBorder": p.danger,
      "inputValidation.errorBackground": p.panel,
      "dropdown.background": p.panel,
      "dropdown.border": p.border,
      "button.background": p.accent,
      "button.foreground": p.bg,
      "button.hoverBackground": p.accent2,
      "button.secondaryBackground": p.panel2,
      "button.secondaryForeground": p.text,
      "badge.background": p.accent,
      "badge.foreground": p.bg,
      "checkbox.background": p.panel,
      "checkbox.border": p.border,
      "progressBar.background": p.accent,

      // Panel & terminal
      "panel.background": p.panel,
      "panel.border": p.border,
      "panelTitle.activeForeground": p.text,
      "panelTitle.activeBorder": p.accent,
      "panelTitle.inactiveForeground": p.muted,
      "terminal.background": p.bg,
      "terminal.foreground": p.text,
      "terminalCursor.foreground": p.accent2,
      "terminal.ansiBlack": p.panel2,
      "terminal.ansiRed": p.danger,
      "terminal.ansiGreen": p.ok,
      "terminal.ansiYellow": syn.number,
      "terminal.ansiBlue": p.accent,
      "terminal.ansiMagenta": syn.keyword,
      "terminal.ansiCyan": p.accent2,
      "terminal.ansiWhite": p.text,
      "terminal.ansiBrightBlack": syn.comment,
      "terminal.ansiBrightRed": "#fca5a5",
      "terminal.ansiBrightGreen": syn.string,
      "terminal.ansiBrightYellow": "#fde68a",
      "terminal.ansiBrightBlue": syn.type,
      "terminal.ansiBrightMagenta": "#ddd6fe",
      "terminal.ansiBrightCyan": "#67e8f9",
      "terminal.ansiBrightWhite": "#ffffff",

      // Status bar
      "statusBar.background": p.frame,
      "statusBar.foreground": p.muted,
      "statusBar.border": p.border,
      "statusBar.debuggingBackground": syn.constant,
      "statusBar.debuggingForeground": p.bg,
      "statusBar.noFolderBackground": p.frame,
      "statusBarItem.remoteBackground": p.accent,
      "statusBarItem.remoteForeground": p.bg,
      "statusBarItem.hoverBackground": a(p.accent, "26"),
      "statusBarItem.errorBackground": p.danger,
      "statusBarItem.warningBackground": syn.number,
      "statusBarItem.warningForeground": p.bg,

      // Misc
      "notifications.background": p.panel,
      "notifications.border": p.border,
      "notificationCenterHeader.background": p.panel2,
      "quickInput.background": p.panel,
      "quickInputList.focusBackground": a(p.accent, "33"),
      "pickerGroup.foreground": p.accent,
      "pickerGroup.border": p.border,
      "menu.background": p.panel,
      "menu.foreground": p.text,
      "menu.selectionBackground": a(p.accent, "33"),
      "menu.separatorBackground": p.border,
      "gitDecoration.addedResourceForeground": p.ok,
      "gitDecoration.modifiedResourceForeground": p.accent,
      "gitDecoration.deletedResourceForeground": p.danger,
      "gitDecoration.untrackedResourceForeground": syn.string,
      "gitDecoration.ignoredResourceForeground": syn.comment,
      "gitDecoration.conflictingResourceForeground": syn.constant,
      "debugToolBar.background": p.panel2,
      "welcomePage.tileBackground": p.panel,
      "walkThrough.embeddedEditorBackground": p.panel,
    },
    tokenColors: [
      { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: syn.comment, fontStyle: "italic" } },
      { scope: ["keyword", "keyword.control", "storage.modifier"], settings: { foreground: syn.keyword } },
      { scope: ["keyword.operator", "punctuation.separator", "punctuation.terminator"], settings: { foreground: syn.operator } },
      { scope: ["keyword.operator.new", "keyword.operator.expression", "keyword.operator.logical.python"], settings: { foreground: syn.keyword } },
      { scope: ["storage", "storage.type"], settings: { foreground: syn.storage } },
      { scope: ["entity.name.function", "support.function", "meta.function-call entity.name.function"], settings: { foreground: syn.func } },
      { scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "entity.other.inherited-class"], settings: { foreground: syn.type } },
      { scope: ["string", "string.quoted", "string.template"], settings: { foreground: syn.string } },
      { scope: ["punctuation.definition.template-expression", "punctuation.section.embedded"], settings: { foreground: syn.keyword } },
      { scope: ["constant.character.escape", "constant.other.placeholder"], settings: { foreground: syn.escape } },
      { scope: ["string.regexp"], settings: { foreground: syn.regexp } },
      { scope: ["constant.numeric"], settings: { foreground: syn.number } },
      { scope: ["constant.language", "constant.other", "support.constant", "variable.other.constant"], settings: { foreground: syn.constant } },
      { scope: ["variable", "variable.other.readwrite"], settings: { foreground: syn.variable } },
      { scope: ["variable.language", "variable.language.this", "variable.language.self"], settings: { foreground: syn.tag, fontStyle: "italic" } },
      { scope: ["variable.parameter", "meta.parameters variable"], settings: { foreground: syn.param, fontStyle: "italic" } },
      { scope: ["variable.other.property", "variable.other.object.property", "support.variable.property", "meta.object-literal.key"], settings: { foreground: syn.property } },
      { scope: ["entity.name.tag", "punctuation.definition.tag"], settings: { foreground: syn.tag } },
      { scope: ["entity.other.attribute-name"], settings: { foreground: syn.attr, fontStyle: "italic" } },
      { scope: ["entity.other.attribute-name.class.css", "entity.other.attribute-name.id.css"], settings: { foreground: syn.func, fontStyle: "" } },
      { scope: ["support.type.property-name.css", "support.type.property-name.json"], settings: { foreground: syn.property } },
      { scope: ["support.type.property-name.json.comments"], settings: { foreground: syn.property } },
      { scope: ["meta.decorator", "entity.name.function.decorator", "punctuation.decorator"], settings: { foreground: syn.constant } },
      { scope: ["entity.name.namespace", "entity.name.module"], settings: { foreground: syn.type } },
      // Markdown
      { scope: ["markup.heading", "entity.name.section.markdown", "punctuation.definition.heading.markdown"], settings: { foreground: syn.storage, fontStyle: "bold" } },
      { scope: ["markup.bold"], settings: { foreground: syn.number, fontStyle: "bold" } },
      { scope: ["markup.italic"], settings: { foreground: syn.keyword, fontStyle: "italic" } },
      { scope: ["markup.inline.raw", "markup.fenced_code.block"], settings: { foreground: syn.string } },
      { scope: ["markup.underline.link", "string.other.link"], settings: { foreground: syn.func } },
      { scope: ["markup.quote"], settings: { foreground: syn.comment, fontStyle: "italic" } },
      { scope: ["markup.list punctuation.definition.list.begin"], settings: { foreground: syn.storage } },
      // Diff
      { scope: ["markup.inserted"], settings: { foreground: p.ok } },
      { scope: ["markup.deleted"], settings: { foreground: p.danger } },
      { scope: ["markup.changed"], settings: { foreground: p.accent } },
      { scope: ["invalid", "invalid.illegal"], settings: { foreground: p.danger } },
    ],
    semanticTokenColors: {
      namespace: syn.type,
      class: syn.type,
      interface: syn.type,
      enum: syn.type,
      typeParameter: syn.type,
      type: syn.type,
      function: syn.func,
      method: syn.func,
      parameter: { foreground: syn.param, italic: true },
      property: syn.property,
      enumMember: syn.constant,
      "variable.readonly": syn.constant,
      "variable.defaultLibrary": syn.type,
      decorator: syn.constant,
    },
  };
}

const outDir = path.join(__dirname, "..", "themes");
fs.mkdirSync(outDir, { recursive: true });
for (const [id, p] of Object.entries(palettes)) {
  const file = path.join(outDir, `${id}-color-theme.json`);
  fs.writeFileSync(file, JSON.stringify(makeTheme(p), null, 2) + "\n");
  console.log("wrote", path.relative(process.cwd(), file));
}
