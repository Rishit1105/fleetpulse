$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$clientPython = Join-Path $root '.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $clientPython)) {
    python -m venv (Join-Path $root '.venv')
    if ($LASTEXITCODE -ne 0) { throw 'Could not create the local Python environment.' }
}
& $clientPython -m pip --disable-pip-version-check install --only-binary=:all: --retries 1 --timeout 8 confluent-kafka
if ($LASTEXITCODE -ne 0) { throw 'The Kafka SDK installation needs a reachable Python package index. Run this script again when it is available.' }
& $clientPython -c "import confluent_kafka; print('Kafka client ready:', confluent_kafka.version()[0])"
if ($LASTEXITCODE -ne 0) { throw 'Kafka SDK import failed.' }
