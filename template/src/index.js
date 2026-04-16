import ComponentName from "./components/ComponentName.vue";

export { ComponentName };

export default {
  install: (app) => {
    app.component("ComponentName", ComponentName);
  }
};