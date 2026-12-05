// Next 16.5 static export writes prefetch segment files for nested routes into
// folders, e.g. out/projects/x/__next.projects/$d$slug/__PAGE__.txt, but the
// router requests the flat name __next.projects.$d$slug.__PAGE__.txt. Static
// hosts then answer 404 and every prefetch logs a console error. This copies
// each nested file to its flat name next to the folder. Remove once Next fixes it.
import { copyFile, readdir } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const root = process.argv[2] ?? "out";

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else yield path;
  }
}

async function walk(dir) {
  let copied = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for await (const file of files(path)) {
        const flat = [entry.name, ...relative(path, file).split(sep)].join(".");
        await copyFile(file, join(dir, flat));
        copied++;
      }
    } else {
      copied += await walk(path);
    }
  }
  return copied;
}

const count = await walk(root);
console.log(`flatten-segments: copied ${count} prefetch file(s) to flat names`);
