const fs = require("fs");
const path = require("path");

function printTree(dir, exclude = [], prefix = "") {
  const files = fs.readdirSync(dir);

  files.forEach((file, index) => {
    if (exclude.includes(file)) return;

    const fullPath = path.join(dir, file);
    const isLast = index === files.length - 1;
    const connector = isLast ? "└── " : "├── ";

    console.log(prefix + connector + file);

    if (fs.statSync(fullPath).isDirectory()) {
      printTree(fullPath, exclude, prefix + (isLast ? "    " : "│   "));
    }
  });
}

printTree(".", ["node_modules", ".next", "dist", "out", ".git", "public"]);
