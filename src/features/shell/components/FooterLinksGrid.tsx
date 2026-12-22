import { ArrowUpRight } from "lucide-react"
import { FOOTER_LINK_GROUPS } from "@/features/shell/data/footerData"
import { cn } from "@/shared/lib/utils"

const FooterLinksGrid = () => {
	return (
		<>
			{FOOTER_LINK_GROUPS.map((group, index) => {
				const isLast = index === FOOTER_LINK_GROUPS.length - 1
				return (
					<div
						key={group.heading}
						className={cn("space-y-3 sm:space-y-4", isLast && "col-span-2 sm:col-span-1")}
					>
						<h3 className="font-pixel text-[11px] tracking-[0.14em] text-amber uppercase">
							{group.heading}
						</h3>
						<ul
							className={cn(
								isLast
									? "grid grid-cols-2 gap-x-8 gap-y-0.5 sm:block sm:space-y-2.5"
									: "space-y-0.5 sm:space-y-2.5",
							)}
						>
							{group.links.map((link) => {
								if (link.external) {
									return (
										<li key={link.label}>
											<a
												href={link.href}
												target="_blank"
												rel="noreferrer"
												className="inline-flex min-h-8 items-center gap-1 text-sm text-cream-soft transition-colors hover:text-amber sm:min-h-0"
											>
												<span>{link.label}</span>
												<ArrowUpRight className="size-3.5 text-sage" aria-hidden="true" />
											</a>
										</li>
									)
								}
								return (
									<li key={link.label}>
										<a
											href={link.href}
											className="inline-flex min-h-8 items-center text-sm text-cream-soft transition-colors hover:text-amber sm:min-h-0"
										>
											{link.label}
										</a>
									</li>
								)
							})}
						</ul>
					</div>
				)
			})}
		</>
	)
}

export default FooterLinksGrid
