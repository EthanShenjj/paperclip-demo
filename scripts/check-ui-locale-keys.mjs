#!/usr/bin/env node
/**
 * Ensures zh-CN and en locale JSON under ui/src/locales share the same key set
 * (per merged translation namespace: layout + settings + pages + common).
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localesRoot = path.resolve(__dirname, "../ui/src/locales");

function readJsonKeys(dir, lang) {
  const langDir = path.join(dir, lang);
  const keys = new Set();
  for (const name of readdirSync(langDir)) {
    if (!name.endsWith(".json")) continue;
    const raw = readFileSync(path.join(langDir, name), "utf8");
    const obj = JSON.parse(raw);
    if (obj === null || typeof obj !== "object" || Array.isArray(obj)) continue;
    for (const k of Object.keys(obj)) keys.add(k);
  }
  return keys;
}

const zh = readJsonKeys(localesRoot, "zh-CN");
const en = readJsonKeys(localesRoot, "en");

const onlyZh = [...zh].filter((k) => !en.has(k)).sort();
const onlyEn = [...en].filter((k) => !zh.has(k)).sort();

if (onlyZh.length || onlyEn.length) {
  console.error("Locale key mismatch between zh-CN and en:\n");
  if (onlyZh.length) {
    console.error("Only in zh-CN:", onlyZh.join(", "));
  }
  if (onlyEn.length) {
    console.error("Only in en:", onlyEn.join(", "));
  }
  process.exit(1);
}

console.log(`OK: ${zh.size} keys match in zh-CN and en.`);
