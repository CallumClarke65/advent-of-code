import { execSync } from "child_process";

const [year, day] = process.argv.slice(2);

if (!day) {
  console.error("Usage: npm run sln <year> <day>");
  process.exit(1);
}

const filePath = `${year}/day${day}/debug.ts`;

try {
  execSync(`tsx ${filePath}`, { stdio: "inherit" });
} catch (err) {
  console.error(`Failed to run ${filePath}`);
  process.exit(1);
}