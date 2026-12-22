import { createFileRoute } from "@tanstack/react-router"
import NotFoundView from "@/shared/components/errors/NotFoundView"

export const Route = createFileRoute("/404")({
	component: NotFoundView,
})
