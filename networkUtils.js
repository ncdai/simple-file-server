const { networkInterfaces: getNetworkInterfaces } = require('os');

const networkInterfaces = getNetworkInterfaces();

/**
 * Returns the IP address of the host.
 *
 * @returns The address of the host.
 */
const getNetworkAddress = () => {
  for (const interfaceDetails of Object.values(networkInterfaces)) {
    if (!interfaceDetails) continue;

    for (const details of interfaceDetails) {
      const { address, family, internal } = details;

      if (family === 'IPv4' && !internal) return address;
    }
  }
};

module.exports = {
  getNetworkAddress
};