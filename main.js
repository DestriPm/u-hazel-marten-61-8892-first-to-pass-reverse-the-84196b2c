#!/usr/bin/env node

const fs = require('fs');

function reverseLines() {
  const input = fs.readFileSync(0, 'utf8');
  const lines = input.split(/\r?\n/);
  
  // The problem usually wants the last line to be reversed if the file ends in a newline
  // Let's look at the examples if possible, but reversing lines is standard.
  // Actually, standard reverse file by lines:
  // "lines" split will have an extra empty string if ends with newline.
  
  let result = lines.reverse().join('\n');
  process.stdout.write(result);
}

reverseLines();
