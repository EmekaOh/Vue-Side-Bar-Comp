import { createRouter, createWebHistory } from "vue-router";

// export const isLoggedIn = () => {
// 	return localStorage.getItem("token");
// };

const routes = [
	// Wildcard route for 404
	{
		path: "/:catchAll(.*)",
		component: () => import("../views/404Page.vue"),
	},

	{
		path: "/404",
		name: "404-Page",
		component: () => import("../views/404Page.vue"),
	},

	{
		path: "/private",
		component: () => import("../views/private/PrivatePage.vue"),
		// beforeEnter(to, from, next) {
		// 	if (isLoggedIn()) {
		// 		next();
		// 	} else {
		// 		next("/login");
		// 	}
		// },

		children: [
			{
				path: "/",
				name: "DashBoard-Page",
				component: () =>
					import("../views/private/pages/DashboardPage.vue"),
			},

			{
				path: "/users",
				name: "Users-Page",
				component: () => import("../views/private/pages/UsersPage.vue"),
			},

			{
				path: "/settings",
				name: "Settings-Page",
				component: () =>
					import("../views/private/pages/SettingsPage.vue"),
			},

			// Wildcard route for 404
			{
				path: "/:catchAll(.*)",
				component: () => import("../views/404Page.vue"),
			},
		],
	},
];

const router = createRouter({
	history: createWebHistory(),
	routes,
});

export default router;
