const handler = require('serve-handler');
const http = require('http');

const { getNetworkAddress } = require('./networkUtils');
const { findPublicFolder } = require('./findPublicFolder');

let folder;
try {
  folder = findPublicFolder();
} catch (error) {
  console.error('Public folder not found!');
  console.error('Please create a "public" folder next to the executable file.');
  process.exit(1);
}

const server = http.createServer((request, response) => {
  // You pass two more arguments for config and middleware
  // More details here: https://github.com/vercel/serve-handler#options
  return handler(request, response, { public: folder });
});

server.listen(8080, () => {
  console.log('\nSimple File Server - by ZaDark\n');
  console.log('Server is running at:\n');
  console.log('- Local:   http://localhost:8080');

  const networkAddress = getNetworkAddress();
  if (networkAddress) {
    console.log(`- Network: http://${networkAddress}:8080`);
  }
});
