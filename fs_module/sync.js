const fs = require('fs');

// Write file
fs.writeFileSync('example.txt', 'Hello, World!', 'utf8');

console.log('File written successfully.');

// Read file
const data = fs.readFileSync('example.txt', 'utf8');

console.log('File content is given as:', data);

// Append data
fs.appendFileSync(
    'example.txt',
    '\nThis is a new added line in the file.',
    'utf8'
);

console.log('Data appended successfully.');

// Delete new.txt only if it exists
if (fs.existsSync('new.txt')) {
    fs.unlinkSync('new.txt');
    console.log('File deleted successfully.');
} else {
    console.log('new.txt does not exist.');
}

// Create folder
fs.mkdirSync('newFolder');

console.log('Folder created successfully.');

// Delete folder
fs.rmdirSync('newFolder');

console.log('Folder deleted successfully.');

// Check if example.txt exists
if (fs.existsSync('example.txt')) {
    console.log('File exists.');
} else {
    console.log('File not found, need to create it.');
}