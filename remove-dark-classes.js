const fs = require('fs');
const path = require('path');

const files = [
    path.join(__dirname, 'app', 'terms', 'page.tsx'),
    path.join(__dirname, 'app', 'privacy', 'page.tsx'),
    path.join(__dirname, 'app', 'refund', 'page.tsx')
];

for (const file of files) {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        // Remove all dark: classes
        content = content.replace(/dark:[A-Za-z0-9/-]+/g, '');
        // Clean up double spaces left behind in class names
        content = content.replace(/  +/g, ' ');
        // Clean up trailing spaces before quote
        content = content.replace(/ \/?>/g, '/>');
        content = content.replace(/ "/g, '"');

        fs.writeFileSync(file, content);
        console.log(`Cleaned up ${file}`);
    }
}
