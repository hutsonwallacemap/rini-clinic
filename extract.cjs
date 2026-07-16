const fs = require('fs');
const readline = require('readline');
const path = require('path');

const logPath = 'C:\\Users\\PC\\.gemini\\antigravity\\brain\\97ab526e-f344-4616-b652-76efdcec562e\\.system_generated\\logs\\transcript.jsonl';
const targetDir = 'c:\\Users\\PC\\Desktop\\rini clinic';

async function processLog() {
  const fileStream = fs.createReadStream(logPath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const filesWritten = new Set();

  for await (const line of rl) {
    try {
      const step = JSON.parse(line);
      if (step.tool_calls) {
        for (const tool of step.tool_calls) {
          if (tool.name === 'write_to_file' || tool.name === 'default_api:write_to_file') {
            const args = tool.arguments || {};
            const targetFile = args.TargetFile;
            if (targetFile && targetFile.includes('rini clinic\\src') && !filesWritten.has(targetFile)) {
              console.log('Restoring', targetFile);
              fs.mkdirSync(path.dirname(targetFile), { recursive: true });
              fs.writeFileSync(targetFile, args.CodeContent);
              filesWritten.add(targetFile);
            }
          }
        }
      }
    } catch (e) {
      // ignore JSON parse errors for lines that aren't valid
    }
  }
}

processLog().catch(console.error);
