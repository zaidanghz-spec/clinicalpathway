#!/usr/bin/env node

/**
 * AUTO-MERGE RESPIRATORY PATHWAY
 * 
 * Script ini akan otomatis merge respiratory pathway ke dynamicPathways.ts
 * 
 * CARA PAKAI:
 * node merge-respiratory.js
 */

import { readFileSync, writeFileSync, copyFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

// ES Modules workaround for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DYNAMIC_PATHWAYS_FILE = join(__dirname, 'src/lib/dynamicPathways.ts');
const RESPIRATORY_FILE = join(__dirname, 'src/lib/dynamicPathways_respiratory.ts');

console.log('🚀 AUTO-MERGE RESPIRATORY PATHWAY\n');

// Step 1: Read files
console.log('📖 Reading files...');
let dynamicPathways = readFileSync(DYNAMIC_PATHWAYS_FILE, 'utf8');
const respiratoryFile = readFileSync(RESPIRATORY_FILE, 'utf8');

// Step 2: Extract respiratory nodes (skip first 9 lines and last 2 lines)
console.log('✂️  Extracting respiratory nodes...');
const respiratoryLines = respiratoryFile.split('\n');
const respiratoryNodes = respiratoryLines.slice(9, -2).join('\n');

// Step 3: Find placeholder and replace
console.log('🔍 Finding placeholder in dynamicPathways.ts...');

// Simple string replacement - find placeholder node and replace
const placeholderToFind = `      'respiratory-triage': {
        id: 'respiratory-triage',
        type: 'checklist',
        title: 'Placeholder',
        items: []
      }`;

if (dynamicPathways.includes(placeholderToFind)) {
  console.log('✅ Placeholder found! Replacing with FULL respiratory pathway...\n');
  
  // Replace placeholder with real respiratory nodes
  dynamicPathways = dynamicPathways.replace(placeholderToFind, respiratoryNodes.trim());
  
  // Step 4: Write back
  console.log('💾 Writing updated file...');
  
  // Backup original first
  const backupFile = DYNAMIC_PATHWAYS_FILE.replace('.ts', '_BACKUP.ts');
  copyFileSync(DYNAMIC_PATHWAYS_FILE, backupFile);
  console.log(`📦 Backup created: ${backupFile}`);
  
  // Write updated file
  writeFileSync(DYNAMIC_PATHWAYS_FILE, dynamicPathways, 'utf8');
  
  console.log('\n✅ SUCCESS! Respiratory pathway merged!');
  console.log('\n📋 Next steps:');
  console.log('1. Clear cache: rm -rf node_modules/.vite');
  console.log('2. Run dev: npm run dev');
  console.log('3. Test: Login → Clinical Pathways → ISPA Non-Pneumonia');
  console.log('\n🎉 DONE!\n');
  
} else {
  console.log('❌ ERROR: Placeholder not found in dynamicPathways.ts');
  console.log('\nExpected pattern:');
  console.log(`  'respiratory-triage': {`);
  console.log(`    id: 'respiratory-triage',`);
  console.log(`    type: 'checklist',`);
  console.log(`    title: 'Placeholder',`);
  console.log(`    items: []`);
  console.log(`  }`);
  console.log('\nPlease check the file manually.');
  process.exit(1);
}