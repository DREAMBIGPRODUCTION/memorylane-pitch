import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./alias-hook.mjs", {
  parentURL: pathToFileURL(new URL("./", import.meta.url).pathname),
});
