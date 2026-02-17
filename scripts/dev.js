const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

// Remove lock file if it exists
const lockPath = path.join(process.cwd(), '.next', 'dev', 'lock');
try {
  if (fs.existsSync(lockPath)) {
    fs.unlinkSync(lockPath);
    console.log('🧹 Cleaned up lock file');
  }
} catch (err) {
  // Ignore errors
}

// Start Next.js dev server
const isWindows = process.platform === 'win32';

if (isWindows) {
  // On Windows, use cmd.exe to run npx next dev
  const child = spawn('cmd.exe', ['/c', 'npx', 'next', 'dev'], {
    stdio: 'inherit'
  });

  child.on('error', (err) => {
    console.error('Failed to start dev server:', err);
    process.exit(1);
  });

  child.on('exit', (code) => {
    process.exit(code);
  });
} else {
  // On Unix-like systems
  const child = spawn('next', ['dev'], {
    stdio: 'inherit'
  });

  child.on('error', (err) => {
    console.error('Failed to start dev server:', err);
    process.exit(1);
  });

  child.on('exit', (code) => {
    process.exit(code);
  });
}
