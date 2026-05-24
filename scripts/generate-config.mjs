import { config as loadEnv } from "dotenv";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

loadEnv();

const apiKey = process.env.API_KEY?.trim();

if (!apiKey) {
  console.error("Missing API_KEY in .env");
  process.exit(1);
}

const outputPath = resolve(process.cwd(), "src", "config.local.ts");
const escapedApiKey = JSON.stringify(apiKey);
const fileContent = `// Auto-generated from .env. Do not commit this file.\nexport const LOCAL_CONFIG = {\n  API_KEY: ${escapedApiKey}\n};\n`;

writeFileSync(outputPath, fileContent, "utf8");
console.log("Generated src/config.local.ts from .env");
