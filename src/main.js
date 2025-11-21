import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";
import FontAwesomeIcon from "./components/FontAwesome";

createApp(App)
	.use(router)
	.component("FontAwesome", FontAwesomeIcon)
	.mount("#app");
