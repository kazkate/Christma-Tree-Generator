import { writeFile, mkdir } from "fs/promises";
import { dirname } from "path";

function generateTree(levels: number): string[] {
  if (levels <= 0) {
    throw new Error("Число уровней должно быть положительным числом");
  }
  const treeLines: string[] = [];

  const maxWidth = 4 * levels + 1;

  const topPadding = " ".repeat((maxWidth - 1) / 2 + 3);
  treeLines.push(topPadding + "W");
  treeLines.push(topPadding + "*");

  for (let i = 1; i < levels; i++) {
    const currentWidth = 4 * i + 1;

    const padding = " ".repeat((maxWidth - currentWidth) / 2 + 2);

    const numStars = currentWidth;

    let line = "";
    const stars = "*".repeat(numStars);

    if (i % 2 === 1) {
      line = "@" + stars;
    } else {
      line = " " + stars + "@";
    }
    treeLines.push(padding + line);
  }

  const trunkWidth = 5;
  const trunkPadding = " ".repeat((maxWidth - trunkWidth) / 2 + 3);
  const trunk = "T".repeat(trunkWidth);
  treeLines.push(trunkPadding + trunk);
  treeLines.push(trunkPadding + trunk);

  return treeLines;
}

async function writeTreeToFile(
  tree: string[],
  filePath: string,
): Promise<void> {
  const content = tree.join("\n");
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, content, "utf-8");
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error("Ошибка: Недостаточно аргументов.");
    console.error(
      "Использование: node dist/main.js <количество_уровней> <путь_к_файлу>",
    );
    process.exit(1);
  }

  const levels = parseInt(args[0], 10);
  const filePath = args[1];

  if (isNaN(levels) || levels <= 0) {
    console.error(
      "Ошибка: Количество уровней должно быть положительным целым числом.",
    );
    process.exit(1);
  }

  try {
    const tree = generateTree(levels);
    await writeTreeToFile(tree, filePath);
    console.log(`Елка успешно сгенерирована и сохранена в файл: ${filePath}`);
  } catch (error) {
    console.error("Произошла ошибка во время выполнения:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
