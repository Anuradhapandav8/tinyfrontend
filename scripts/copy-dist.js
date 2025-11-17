import { copyFile, mkdir, stat, readdir } from 'fs/promises';
import { join } from 'path';

async function copyDir(src, dest) {
  try {
    await mkdir(dest, { recursive: true });
    const entries = await readdir(src, { withFileTypes: true });
    for (const entry of entries) {
      const srcPath = join(src, entry.name);
      const destPath = join(dest, entry.name);
      if (entry.isDirectory()) {
        await copyDir(srcPath, destPath);
      } else if (entry.isFile()) {
        await copyFile(srcPath, destPath);
      }
    }
  } catch (err) {
    throw err;
  }
}

async function main() {
  const src = join(process.cwd(), 'client', 'dist');
  const dest = join(process.cwd(), 'dist');
  try {
    await stat(src);
  } catch (err) {
    console.warn('No client/dist found to copy:', err.message);
    return;
  }
  await copyDir(src, dest);
  console.log('Copied client/dist to ./dist');
}

main().catch((err) => {
  console.error('Error copying dist:', err);
  process.exitCode = 1;
});
