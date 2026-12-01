// @ts-nocheck
import { zodToJsonSchema } from 'zod-to-json-schema';
import { allSchemas } from '../src/mcp/tools/schemas';
import * as fs from 'fs';
import * as path from 'path';

const output = allSchemas.map(({ schema, meta }) => ({
  name: meta.name,
  description: meta.description,
  inputSchema: zodToJsonSchema(schema, { target: 'openApi3_1' }),
}));

const outDir = path.join(__dirname, '..', 'prototype', 'js');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'tool-schemas.json'), JSON.stringify(output, null, 2));

console.log(`Generated ${output.length} tool schemas to prototype/js/tool-schemas.json`);
