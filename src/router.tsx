import { createRouter } from "@tanstack/react-router"
import NotFoundView from "@/shared/components/errors/NotFoundView"
import { routeTree } from "./routeTree.gen"

export const getRouter = () => {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		defaultNotFoundComponent: NotFoundView,
	})
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>
	}
}
