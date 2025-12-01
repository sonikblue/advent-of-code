import { readFile } from "node:fs/promises";

const numberOfValues = 100;
const initialValue = 50;

const incrementInstruction = "R";

try {
  const filePath = new URL("./input.txt", import.meta.url);
  const fileContent = await readFile(filePath, { encoding: "utf8" });
  const input = fileContent.trim().split("\n");

  let numberOfTimesZeroIsHit = 0;
  let currentValue = initialValue;

  for (const instruction of input) {
    const direction = instruction[0];
    const value = parseInt(instruction.slice(1), 10);
    console.group(`Processing instruction: ${instruction}`);
    console.log(`Current Value: ${currentValue}`);
    console.log(`Direction: ${direction}, Value: ${value}`);

    if (direction === incrementInstruction) {
      currentValue += value;
    } else {
      currentValue -= value;
    }

    if (currentValue < 0) {
      currentValue += numberOfValues;
    }
    if (currentValue >= numberOfValues) {
      currentValue -= numberOfValues;
    }
    currentValue = currentValue % numberOfValues;
    console.log(`New Value: ${currentValue}`);

    if (currentValue === 0) {
      numberOfTimesZeroIsHit += 1;
      console.log(`Zero hit! Total times zero hit: ${numberOfTimesZeroIsHit}`);
    }

    console.groupEnd();
  }

  console.log(`Number of times zero was hit: ${numberOfTimesZeroIsHit}`);
} catch (error) {
  console.error("Error reading input file:", error);
}
