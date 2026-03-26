// Use CommonJS `require` syntax for inquirer
const fs = require('fs');
const path = require('path');
const inquirer = require('inquirer');

// ✅ Escaped Windows path
const folderPath = 'C:\\Users\\aansh\\OneDrive\\Desktop\\Anshul\\Projects\\JS Project\\Bulk Renamer';

async function main() {
  // Use inquirer correctly with async/await
  const { findStr, replaceStr, previewOnly } = await inquirer.prompt([
    {
      type: 'input',
      name: 'findStr',
      message: 'Text to find in filenames:'
    },
    {
      type: 'input',
      name: 'replaceStr',
      message: 'Text to replace it with:'
    },
    {
      type: 'confirm',
      name: 'previewOnly',
      message: 'Do you want to preview only (no actual renaming)?',
      default: true
    }
  ]);

  const files = fs.readdirSync(folderPath);
  const renamed = [];

  for (const file of files) {
    if (file.includes(findStr)) {
      const newName = file.replaceAll(findStr, replaceStr);
      const oldPath = path.join(folderPath, file);
      const newPath = path.join(folderPath, newName);

      if (previewOnly) {
        console.log(`[PREVIEW] "${file}" will be renamed to "${newName}"`);
      } else {
        fs.renameSync(oldPath, newPath);
        console.log(`[RENAMED] "${file}" => "${newName}"`);
        renamed.push({ old: file, new: newName });
      }
    }
  }

  if (!previewOnly && renamed.length > 0) {
    console.log(`✅ Successfully renamed ${renamed.length} file(s).`);
  } else if (previewOnly && renamed.length === 0) {
    console.log(`ℹ️ No matching files found for preview.`);
  }
}

// Run the main function
main();
