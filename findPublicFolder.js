const path = require("path");
const fs = require("fs");

/**
 * Find the public folder from a list of candidate paths
 * @returns {string} The absolute path to the public folder
 * @throws {Error} If no public folder is found
 */
function findPublicFolder() {
  const candidates = [
    // when packaged with pkg, public is usually placed next to the executable
    path.join(path.dirname(process.execPath), 'public'),
    // when running from source
    path.join(__dirname, 'public'),
    // fallback to current working directory
    path.join(process.cwd(), 'public'),
  ];

  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
      return candidate;
    }
  }

  // If still not found, throw an error
  throw new Error('Could not locate a `public` folder to serve.');
}

module.exports = { findPublicFolder };
