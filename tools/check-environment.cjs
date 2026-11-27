const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
const { join } = require('node:path');
const root = join(__dirname, '..');
const envFile = join(root, '.env');
const settings = {};
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const match = /^([A-Z_]+)=(.*)$/.exec(line.trim());
    if (match) settings[match[1]] = match[2].trim();
  }
}
const python = spawnSync('python', ['--version'], { encoding: 'utf8' });
console.log('Static preview runtime:', python.status === 0 ? python.stdout.trim() : 'Python unavailable');
console.log('Frontend assets:', fs.existsSync(join(root, 'web', 'index.html')) ? 'present' : 'missing');
const clientPython = join(root, '.venv', 'Scripts', 'python.exe');
const sdk = fs.existsSync(clientPython) && spawnSync(clientPython, ['-c', 'import confluent_kafka; print(confluent_kafka.version()[0])'], { encoding: 'utf8' });
console.log('Local Kafka SDK:', sdk && sdk.status === 0 ? sdk.stdout.trim() : 'not installed; optional for the portal environment check');
for (const key of ['CONDENSE_WORKSPACE','KAFKA_PORTAL_URL','KAFKA_TEAM_PREFIX','KAFKA_BOOTSTRAP_SERVERS']) {
  console.log(key, process.env[key] || settings[key] ? 'provided locally' : 'awaiting organizer details');
}
console.log('Managed workspace, sample pipeline and topic permissions require the organizer portal check. This local check does not authenticate or contact a broker.');
