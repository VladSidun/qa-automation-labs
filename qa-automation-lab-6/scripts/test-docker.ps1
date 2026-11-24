$ErrorActionPreference = 'Stop'

$project = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$evidence = New-Item -ItemType Directory -Force -Path (Join-Path $project 'output/docker')
$run = @'
set -eu
mkdir -p /tmp/lab6
cp -r /source/tests /source/package.json /source/package-lock.json /source/playwright.config.ts /tmp/lab6/
cd /tmp/lab6
npm ci
export PLAYWRIGHT_HTML_OUTPUT_DIR=/evidence/playwright-report
export PLAYWRIGHT_JSON_OUTPUT_FILE=/evidence/suite.json
npm test -- --workers=2 --output=/evidence/test-results --reporter=list,html,json
'@

docker run --rm --init --ipc=host `
  --mount "type=bind,src=$project,dst=/source,readonly" `
  --mount "type=bind,src=$($evidence.FullName),dst=/evidence" `
  mcr.microsoft.com/playwright:v1.65.1-noble bash -lc $run
exit $LASTEXITCODE
