import { connectViteConfig } from "@powerhousedao/connect/vite";
import { getConfig } from "@powerhousedao/config/node";

const phConfig = getConfig("./powerhouse.config.json");

export default connectViteConfig({
  packages: phConfig.packages,
  localPackage: import.meta.dirname,
});
