import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const source = resolve(".openai/hosting.json");
const destinationDirectory = resolve("dist/.openai");
const destination = resolve(destinationDirectory, "hosting.json");

await mkdir(destinationDirectory, { recursive: true });
await copyFile(source, destination);

console.log("Hosting metadata prepared.");
