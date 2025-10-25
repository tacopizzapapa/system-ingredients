#!/usr/bin/env node
/**
 * json-to-md.js
 * Convert the enhanced UX catalogue JSON into Markdown documentation.
 *
 * Usage:
 *   node json-to-md.js --in ux_catalog_enhanced.json --out catalog.md
 *   # or write to stdout:
 *   node json-to-md.js --in ux_catalog_enhanced.json
 */
import fs from 'fs';
import path from 'path';

function parseArgs(argv) {
  const args = { in: null, out: null };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--in' || a === '-i') { args.in = argv[++i]; }
    else if (a === '--out' || a === '-o') { args.out = argv[++i]; }
    else if (a === '--help' || a === '-h') { args.help = true; }
  }
  return args;
}

function mdEscape(s) {
  return String(s ?? '').replace(/\|/g, '\\|');
}

function renderHeading(level, text) {
  return `${'#'.repeat(level)} ${text}\n\n`;
}

function renderList(items, indent = 0) {
  if (!items || items.length === 0) return '';
  const pad = '  '.repeat(indent);
  return items.map(x => `${pad}- ${x}`).join('\n') + '\n\n';
}

function renderTable(headers, rows) {
  if (!rows || rows.length === 0) return '';
  const headerLine = `| ${headers.join(' | ')} |`;
  const sepLine = `| ${headers.map(() => '---').join(' | ')} |`;
  const rowLines = rows.map(r => `| ${r.map(c => mdEscape(c)).join(' | ')} |`);
  return [headerLine, sepLine, ...rowLines].join('\n') + '\n\n';
}

function truthyIcon(v) {
  if (v === true) return '✅';
  if (v === false) return '❌';
  return String(v);
}

function renderKeyVals(obj) {
  if (!obj || typeof obj !== 'object') return '';
  const lines = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    if (Array.isArray(v)) {
      lines.push(`- **${k}:** ${v.map(x => '`' + String(x) + '`').join(', ')}`);
    } else if (typeof v === 'object') {
      lines.push(`- **${k}:**`);
      for (const [k2, v2] of Object.entries(v)) {
        if (v2 === undefined || v2 === null) continue;
        if (Array.isArray(v2)) {
          lines.push(`  - **${k2}:** ${v2.map(x => '`' + String(x) + '`').join(', ')}`);
        } else if (typeof v2 === 'object') {
          lines.push(`  - **${k2}:**`);
          for (const [k3, v3] of Object.entries(v2)) {
            lines.push(`    - **${k3}:** ${Array.isArray(v3) ? v3.join(', ') : '`' + String(v3) + '`'}`);
          }
        } else {
          lines.push(`  - **${k2}:** \`${String(v2)}\``);
        }
      }
    } else if (typeof v === 'boolean') {
      lines.push(`- **${k}:** ${truthyIcon(v)}`);
    } else {
      lines.push(`- **${k}:** \`${String(v)}\``);
    }
  }
  return lines.join('\n') + '\n\n';
}

function inputsToRows(inputs = []) {
  return inputs.map(inp => {
    const name = inp.name ?? '';
    const type = inp.type ?? '';
    const required = inp.required ? 'yes' : (inp.optional ? 'no' : (inp.default !== undefined ? `default: ${inp.default}` : '—'));
    const details = [];
    if (inp.values) details.push(`values: ${inp.values.join(', ')}`);
    if (inp.shape) details.push(`shape: ${JSON.stringify(inp.shape)}`);
    if (inp.default !== undefined) details.push(`default: ${JSON.stringify(inp.default)}`);
    return [name, type, required, details.join('; ')];
  });
}

function groupBy(arr, keyFn) {
  const map = new Map();
  for (const item of arr) {
    const key = keyFn(item);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(item);
  }
  return map;
}

function renderDesignTokens(tokens) {
  if (!tokens) return '';
  let out = renderHeading(2, 'Design Tokens');
  for (const [k, v] of Object.entries(tokens)) {
    if (Array.isArray(v)) {
      out += renderHeading(3, k);
      out += renderList(v.map(x => '`' + x + '`'));
    } else if (typeof v === 'object') {
      out += renderHeading(3, k);
      const rows = [];
      for (const [k2, v2] of Object.entries(v)) {
        rows.push([k2, (Array.isArray(v2) ? v2.join(', ') : JSON.stringify(v2))]);
      }
      out += renderTable(['Token', 'Value'], rows);
    } else {
      out += `- **${k}:** \`${String(v)}\`\n\n`;
    }
  }
  return out;
}

function renderComponents(components) {
  const entries = Object.entries(components).map(([name, meta]) => ({ name, ...meta }));
  const byCat = groupBy(entries, x => x.category || 'uncategorized');
  let out = renderHeading(2, 'Components');
  for (const [cat, items] of [...byCat.entries()].sort((a,b) => a[0].localeCompare(b[0]))) {
    out += renderHeading(3, cat);
    const sorted = items.sort((a,b) => a.name.localeCompare(b.name));
    for (const comp of sorted) {
      out += renderHeading(4, comp.name || comp.title || '(unnamed)');
      out += `**Type:** \`${comp.type}\`  \n`;
      if (comp.purpose) out += `**Purpose:** ${comp.purpose.map(p => '`'+p+'`').join(', ')}  \n`;
      if (comp.attentionPriority !== undefined) out += `**Attention Priority:** \`${comp.attentionPriority}\`  \n`;
      if (comp.visualWeight) out += `**Visual Weight:** \`${comp.visualWeight}\`\n\n`;

      if (Array.isArray(comp.inputs) && comp.inputs.length) {
        out += renderTable(['Input', 'Type', 'Required', 'Details'], inputsToRows(comp.inputs));
      }

      if (comp.constraints) {
        out += renderHeading(5, 'Constraints');
        out += renderKeyVals(comp.constraints);
      }

      if (comp.composition) {
        out += renderHeading(5, 'Composition');
        out += renderKeyVals(comp.composition);
      }
    }
  }
  return out;
}

function renderAssemblyTemplates(templates) {
  if (!templates) return '';
  let out = renderHeading(2, 'Assembly Templates');
  for (const [name, t] of Object.entries(templates)) {
    out += renderHeading(3, name);
    if (t.journeyStage) out += `**Journey Stage:** \`${t.journeyStage}\`\n\n`;
    if (t.tone) out += `**Tone:** ${t.tone.map(x => '`'+x+'`').join(', ')}\n\n`;
    if (t.structure) {
      out += renderHeading(4, 'Structure');
      out += renderList(t.structure.map(x => '`'+x+'`'));
    }
    if (t.required) {
      out += renderHeading(4, 'Required Components');
      out += renderList(t.required.map(x => '`'+x+'`'));
    }
    if (t.optional) {
      out += renderHeading(4, 'Optional Components');
      out += renderList(t.optional.map(x => '`'+x+'`'));
    }
    if (t.substitutions) {
      out += renderHeading(4, 'Substitutions');
      for (const [k, arr] of Object.entries(t.substitutions)) {
        out += `- **${k}:** ${arr.map(x => '`'+x+'`').join(', ')}\n`;
      }
      out += '\n';
    }
    if (t.notes) {
      out += renderHeading(4, 'Notes');
      out += t.notes + '\n\n';
    }
  }
  return out;
}

function renderCompositionRules(rules) {
  if (!rules) return '';
  let out = renderHeading(2, 'Composition Rules');

  if (rules.sequencing && rules.sequencing.length) {
    out += renderHeading(3, 'Sequencing');
    const rows = rules.sequencing.map(s => [s.if, (s.then_recommend || []).join(', ')]);
    out += renderTable(['If Component', 'Then Recommend'], rows);
  }

  if (rules.exclusivity && rules.exclusivity.length) {
    out += renderHeading(3, 'Exclusivity');
    const rows = rules.exclusivity.map(s => [s.component, s.rule]);
    out += renderTable(['Component', 'Rule'], rows);
  }

  if (rules.fallbacks && rules.fallbacks.length) {
    out += renderHeading(3, 'Fallbacks');
    const rows = rules.fallbacks.map(s => [s.component, `If missing ${s.ifMissing?.join(', ')}`, s.then]);
    out += renderTable(['Component', 'Condition', 'Fallback'], rows);
  }
  return out;
}

function buildMarkdown(doc) {
  let md = '';
  md += renderHeading(1, 'UX Design System – Enhanced Catalogue');
  if (doc.version) md += `**Version:** \`${doc.version}\`\n\n`;
  if (doc.about) md += `${doc.about}\n\n`;

  if (doc.enums) {
    md += renderHeading(2, 'Enums');
    for (const [k, arr] of Object.entries(doc.enums)) {
      md += renderHeading(3, k);
      md += renderList(arr.map(x => '`'+x+'`'));
    }
  }

  md += renderDesignTokens(doc.designTokens);
  md += renderComponents(doc.components || {});
  md += renderAssemblyTemplates(doc.assemblyTemplates || {});
  md += renderCompositionRules(doc.compositionRules || {});
  return md;
}

async function main() {
  const args = parseArgs(process.argv);
  if (args.help || !args.in) {
    console.log(`Usage:
  node json-to-md.js --in <catalog.json> [--out <catalog.md>]

Description:
  Converts the enhanced UX catalogue JSON into Markdown documentation.
`);
    process.exit(args.help ? 0 : 1);
  }

  const inputPath = path.resolve(process.cwd(), args.in);
  const raw = fs.readFileSync(inputPath, 'utf-8');
  const doc = JSON.parse(raw);

  const md = buildMarkdown(doc);

  if (args.out) {
    const outPath = path.resolve(process.cwd(), args.out);
    fs.writeFileSync(outPath, md, 'utf-8');
    console.log(`Wrote Markdown to ${outPath}`);
  } else {
    process.stdout.write(md);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
