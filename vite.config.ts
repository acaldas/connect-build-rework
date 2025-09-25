import { getConnectBaseViteConfig } from "@powerhousedao/builder-tools";
import { getConfig } from "@powerhousedao/config/node";
import { resolve } from "node:path";
import { defineConfig, loadEnv, mergeConfig, type UserConfig } from "vite";

const phConfig = getConfig("./powerhouse.config.json");

export default defineConfig(({ mode }) => {
  const projectRootPath = process.cwd();
  const viteConfigPath = import.meta.dirname;
  const env = loadEnv(mode, projectRootPath);
  const packageJsonPath = resolve(viteConfigPath, "./package.json");
  const baseConnectViteConfig = getConnectBaseViteConfig({
    env,
    packageJsonPath,
    packages: phConfig.packages ?? [],
    localPackage: viteConfigPath,
  });

  const additionalViteConfig: UserConfig = {
    // add your own vite config here
  };

  const config = mergeConfig(baseConnectViteConfig, additionalViteConfig);

  return config;
});
