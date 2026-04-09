import { removeBackground } from "@imgly/background-removal-node";
import fs from "node:fs/promises";
import path from "node:path";

const inputPath = path.resolve("public/profile-source.png");
const outputPath = path.resolve("public/profile.png");

const fileBuffer = await fs.readFile(inputPath);
const inputBlob = new Blob([fileBuffer], { type: "image/png" });
const blob = await removeBackground(inputBlob);
const arrayBuffer = await blob.arrayBuffer();
await fs.writeFile(outputPath, Buffer.from(arrayBuffer));

console.log(`Background removed: ${outputPath}`);
