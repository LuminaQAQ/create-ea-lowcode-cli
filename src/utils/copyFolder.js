import fs from "fs";
import path from "path";

/**
 * 复制文件夹
 * @param {string} sourceDir 
 * @param {string} targetDir 
 */
export function copyFolder(sourceDir, targetDir) {
    // 检查目标文件夹是否存在，如果不存在则创建
    if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir);
    }

    // 读取源文件夹中的所有文件和子文件夹
    const files = fs.readdirSync(sourceDir);

    // 遍历源文件夹中的内容
    files.forEach((file) => {
        const sourcePath = path.join(sourceDir, file);
        const targetPath = path.join(targetDir, file);

        const stats = fs.statSync(sourcePath);

        // 判断是否为文件夹
        if (stats.isDirectory()) {
            // 如果是文件夹，则递归调用复制文件夹函数
            copyFolder(sourcePath, targetPath);
        } else {
            // 如果是文件，则直接复制到目标文件夹
            fs.copyFileSync(sourcePath, targetPath);
        }
    });
}