import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cn } from "@/shared/lib/utils"

const TabsRoot = ({ className, ...props }: TabsPrimitive.Root.Props) => {
	return <TabsPrimitive.Root data-slot="tabs" className={cn("min-w-0", className)} {...props} />
}

const TabsList = ({ className, ...props }: TabsPrimitive.List.Props) => {
	return (
		<TabsPrimitive.List
			data-slot="tabs-list"
			className={cn(
				"relative isolate inline-flex items-center gap-0.5 rounded-md border border-forest-edge-hi/75 bg-forest-void/85 p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.55)]",
				className,
			)}
			{...props}
		/>
	)
}

const TabsTab = ({ className, ...props }: TabsPrimitive.Tab.Props) => {
	return (
		<TabsPrimitive.Tab
			data-slot="tabs-tab"
			className={cn(
				"group relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[5px] px-3 py-2 font-pixel text-xs whitespace-nowrap text-sage transition-colors duration-150 outline-none select-none hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber aria-selected:text-amber",
				className,
			)}
			{...props}
		/>
	)
}

const TabsPanel = ({ className, ...props }: TabsPrimitive.Panel.Props) => {
	return (
		<TabsPrimitive.Panel
			data-slot="tabs-panel"
			className={cn("min-w-0 outline-none", className)}
			{...props}
		/>
	)
}

export { TabsRoot, TabsList, TabsTab, TabsPanel }
