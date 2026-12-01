import { execSync } from "child_process";

const [year, day, part] = process.argv.slice(2);

if (!day || !part) {
  console.error("Usage: npm run sln <year> <day> <part>");
  process.exit(1);
}

const filePath = `${year}/day${day}/part${part}.ts`;

try {
  execSync(`tsx ${filePath}`, { stdio: "inherit" });
} catch (err) {
  console.error(`Failed to run ${filePath}`);
  process.exit(1);
}