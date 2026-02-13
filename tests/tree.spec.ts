import { test, expect } from "@playwright/test";
import { execSync } from "child_process";
import { readFile } from "fs/promises";
import { existsSync } from "fs";
import { rmSync } from "fs";

const SCRIPT_PATH = "./dist/main.js";

test.beforeAll(async () => {
  if (!existsSync(SCRIPT_PATH)) {
    console.log("Сборка проекта перед тестами...");
    execSync("npm run build");
  }
});

test.beforeEach(async ({}, testInfo) => {
  const outputDir = testInfo.outputDir;
  console.log(`Чистим: ${outputDir}`);
  rmSync(outputDir, { recursive: true, force: true });
});

test("Должна генерироваться елка с 4 уровнями, соответствующая эталону", async ({}, testInfo) => {
  const levels = 4;
  const outputFile = `${testInfo.outputDir}/tree_4.txt`;
  const fixtureFile = "./tests/fixtures/tree_4.txt";

  execSync(`node ${SCRIPT_PATH} ${levels} ${outputFile}`);

  const generatedContent = await readFile(outputFile, "utf-8");

  const expectedContent = await readFile(fixtureFile, "utf-8");

  expect(generatedContent).toBe(expectedContent);
});

test("Должна генерироваться елка с 2 уровнями, соответствующая эталону", async ({}, testInfo) => {
  const levels = 2;
  const outputFile = `${testInfo.outputDir}/tree_2.txt`;
  const fixtureFile = "./tests/fixtures/tree_2.txt";

  execSync(`node ${SCRIPT_PATH} ${levels} ${outputFile}`);

  const generatedContent = await readFile(outputFile, "utf-8");
  const expectedContent = await readFile(fixtureFile, "utf-8");

  expect(generatedContent).toBe(expectedContent);
});
