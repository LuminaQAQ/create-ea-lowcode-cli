/**
 * 将组件名称转换为驼峰命名
 * @param {string} name 
 * @returns {string}
 */
export function getComponentName(name) {
    return name
        .split('-')
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join('');
}