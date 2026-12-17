import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import Image from "next/image"

import Link from "next/link"
import { Flower, Flower2 } from "lucide-react"

export function Navigation() {
  return (
    <div className="bg-r sticky top-0 z-50 mx-4 flex w-full max-w-5xl items-center bg-background px-4 pt-4 pb-4 shadow-lg shadow-background md:px-6 lg:px-6">
      <NavigationMenu>
        <NavigationMenuList>
          <Flower2
            className="size-9 rounded-full bg-rose-600/10 p-1.5 text-rose-700"
            strokeWidth={1.6}
          ></Flower2>{" "}
          <span className="w-1"></span>
          <NavigationMenuItem>
            <NavigationMenuLink render={<Link href="/" />}>
              Fragrances
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger className="font-normal">
              Taste Insights
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                render={<Link href="/taste-insights/brian" />}
              >
                Brian
              </NavigationMenuLink>
              <NavigationMenuLink
                render={<Link href="/taste-insights/cathy" />}
              >
                Cathy
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}
