import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

import Link from "next/link"
import { Flower } from "lucide-react"

export function Navigation() {
  return (
    <div className="bg-r sticky top-0 z-70 mx-4 flex w-full max-w-5xl flex-row items-center bg-background px-4 pt-4 pb-4 shadow-lg shadow-background md:px-6 lg:px-6">
      <NavigationMenu>
        <NavigationMenuList>
          <Flower className="text-rose-600"></Flower>{" "}
          <span className="w-2"></span>
          <NavigationMenuItem>
            <NavigationMenuLink>Fragrances</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>AI Taste Analysis</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink>Brian</NavigationMenuLink>
              <NavigationMenuLink>Cathy</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}
