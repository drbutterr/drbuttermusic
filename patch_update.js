
const fs = require('fs');

const path = 'index.html';
const text = fs.readFileSync(path, 'utf8');
const startMarker = '    function playNextTrack()';
const endMarker = '    function formatTime';
const start = text.indexOf(startMarker);
const end = text.indexOf(endMarker, start);
if (start === -1 || end === -1) {
  throw new Error('markers not found');
}

const newBlockLines = [
