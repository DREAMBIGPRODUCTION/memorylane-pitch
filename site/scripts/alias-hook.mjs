import { pathToFileURL } from "node:url";

const root = "/home/dbsu33/repos/photobooths/site/";

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    return {
      url: pathToFileURL(`${root}${specifier.slice(2)}.ts`).href,
      shortCircuit: true,
    };
  }
  return nextResolve(specifier, context);
}
