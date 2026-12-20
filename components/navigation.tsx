"use client"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import Image from "next/image"
import { AddFragranceDrawer } from "./add-fragrance-drawer"

import Link from "next/link"

export function Navigation() {
  return (
    <div className="bg-r sticky top-0 z-50 mx-4 flex w-full max-w-5xl items-center justify-between bg-background px-4 pt-4 pb-4 shadow-lg shadow-background md:px-6 lg:px-6">
      <NavigationMenu>
        <NavigationMenuList>
          <div className="flex flex-row items-center gap-2">
            <Image
              src="/flower_logo.svg"
              alt="Fragrance"
              width={24}
              height={24}
            />
            <h1 className="font-medium">Scent Journal</h1>
          </div>

          <span className="w-8"></span>
          <NavigationMenuItem>
            <NavigationMenuLink render={<Link href="/" />}>
              Fragrances
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink render={<Link href="/" />}>
              Inventory
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink render={<Link href="/" />}>
              Usage
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger className="font-normal">
              Insights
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
          <NavigationMenuItem>
            <NavigationMenuLink render={<Link href="/" />}>
              Lists
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <AddFragranceDrawer />
    </div>
  )
}
