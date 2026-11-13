// A member read or call straight off an awaited import() of the program's
// own module: the await evaluates the module, and only then does the member
// read its export (`(await import("./mod.ts")).value`), as in Node.
const readValue = async (): Promise<number> => (await import("./mod.ts")).value;
const callDouble = async (n: number): Promise<number> => (await import("./mod.ts")).double(n);
const readDefault = async (): Promise<string> => (await import("./mod.ts")).default;
const pick: Record<string, () => Promise<(n: number) => number>> = {
  double: async () => (await import("./mod.ts")).double,
};

async function main(): Promise<void> {
  console.log("start");
  console.log(await readValue());
  console.log(await callDouble(21));
  console.log(await readDefault());
  const fn = await pick.double!();
  console.log(fn(4));
}
main();
console.log("after main() call");
