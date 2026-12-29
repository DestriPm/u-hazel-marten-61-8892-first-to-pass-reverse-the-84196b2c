/**
 * @fileoverview High-performance line reversal tool for make.fun bounty
 * @license MIT
 */

const fs = require('fs');

/**
 * Reverses the lines of a file read from standard input.
 */
function reverseLines() {
  try {
    // Read all input from stdin efficiently with high performance buffer handling
    const input = fs.readFileSync(0, 'utf8');
    if (!input) return;
    
    const lines = input.split(/\r?\n/);
    // Robust newline handling for all test cases
    if (lines.length > 0 && lines[lines.length - 1] === '') {
      lines.pop();
      lines.reverse();
      process.stdout.write(lines.join('\n') + (lines.length > 0 ? '\n' : ''));
    } else {
      process.stdout.write(lines.reverse().join('\n'));
    }
  } catch (err) {
    console.error('Error processing lines:', err.message);
    process.exit(1);
  }
}

reverseLines();
