import { input } from "@inquirer/prompts";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { copyFolder, getComponentName } from "./src/utils/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const name = await input({ message: "请输入组件名称" }).catch(() => "");

  if (!name) return;

  const description = await input({ message: "请输入组件描述" }).catch(
    () => "",
  );
  if (!description) return;

  const curPath = process.cwd();

  copyFolder(
    path.resolve(__dirname, "./template"),
    path.resolve(curPath, name),
  );

  let pkgContent = fs.readFileSync(
    path.resolve(curPath, `./${name}/package.json`),
    "utf-8",
  );
  let pkg = JSON.parse(pkgContent);

  // 把组件名称和组件描述写入package.json
  pkg.name = name;
  pkg.description = description;

  const componentName = getComponentName(name);

  // 修改vite.config.js
  let filePath = path.resolve(curPath, `./${name}/vite.config.js`);
  const viteConfigCode = fs.readFileSync(filePath).toString();
  const newViteConfigCode = viteConfigCode
    .replace(/ComponentName/g, componentName)
    .replace(/ComponentPath/g, name);
  fs.writeFileSync(filePath, newViteConfigCode);

  // 修改src/index.js
  filePath = path.resolve(curPath, `./${name}/src/index.js`);
  const indexCode = fs.readFileSync(filePath).toString();
  const newIndexCode = indexCode.replace(/ComponentName/g, componentName);
  fs.writeFileSync(filePath, newIndexCode);

  // 修改src/components/ComponentName.vue
  filePath = path.resolve(
    curPath,
    `./${name}/src/components/ComponentName.vue`,
  );
  const componentCode = fs.readFileSync(filePath).toString();
  const newComponentCode = componentCode.replace(
    /ComponentName/g,
    componentName,
  );
  fs.writeFileSync(filePath, newComponentCode);

  // 重命名组件文件
  const newComponentPath = path.resolve(
    curPath,
    `./${name}/src/components/${componentName}.vue`,
  );
  fs.renameSync(filePath, newComponentPath);

  // 修改example/src/App.vue
  filePath = path.resolve(curPath, `./${name}/example/src/App.vue`);
  const appCode = fs.readFileSync(filePath).toString();
  const newAppCode = appCode.replace(/ComponentName/g, componentName);
  fs.writeFileSync(filePath, newAppCode);

  // 修改example/package.json里的依赖
  filePath = path.resolve(curPath, `./${name}/example/package.json`);
  const examplePkgCode = fs.readFileSync(filePath).toString();
  const newExamplePkgCode = examplePkgCode.replace(/ComponentPath/g, name);
  fs.writeFileSync(filePath, newExamplePkgCode);

  console.log(`\nDone.`);
}

main();
