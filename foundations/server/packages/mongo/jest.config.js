// The test scripts in package.json run jest with --experimental-vm-modules: the mongodb 7 driver
// loads 'os' with a dynamic import(), which jest's CommonJS sandbox rejects without that flag. The
// driver then sends empty client metadata and the server refuses the handshake with
// "Missing required sub-document 'driver'" (code 183).
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)'],
  roots: ['./src'],
  collectCoverage: true,
  coverageReporters: ['text-summary', 'html', 'lcov'],
  coverageDirectory: 'coverage'
}
