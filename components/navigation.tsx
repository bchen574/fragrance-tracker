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
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { useState } from "react"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

import Link from "next/link"

const navMenuItems = [
  { label: "Fragrances", href: "/" },
  {
    label: "Insights",
    nestedLinks: [
      { label: "Brian", href: "/taste-insights/brian" },
      { label: "Cathy", href: "/taste-insights/cathy" },
    ],
  },
  { label: "Inventory", href: "/" },
] as const

type NaveMenuItem = typeof navMenuItems

function MobileNavLinks({
  navMenuItems,
  onNavigate,
}: {
  navMenuItems: NaveMenuItem
  onNavigate: () => void
}) {
  return (
    <NavigationMenu>
      <NavigationMenuList className="flex flex-col">
        {navMenuItems.map((item) => {
          if ("nestedLinks" in item) {
            return (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuTrigger className="font-normal">
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  {item.nestedLinks.map((nestedItem) => {
                    return (
                      <NavigationMenuLink
                        key={nestedItem.label}
                        render={
                          <Link href={nestedItem.href} onClick={onNavigate} />
                        }
                      >
                        {nestedItem.label}
                      </NavigationMenuLink>
                    )
                  })}
                </NavigationMenuContent>
              </NavigationMenuItem>
            )
          } else {
            return (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink
                  render={<Link href={item.href} onClick={onNavigate} />}
                >
                  {item.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            )
          }
        })}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const navMenu = (
  <span>
    {" "}
    <NavigationMenu>
      <NavigationMenuList className="flex">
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
            <NavigationMenuLink render={<Link href="/taste-insights/brian" />}>
              Brian
            </NavigationMenuLink>
            <NavigationMenuLink render={<Link href="/taste-insights/cathy" />}>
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
  </span>
)

function MobileNav() {
  const [open, setOpen] = useState(false)
  return (
    <Drawer swipeDirection="left" open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button variant="ghost">
            <Menu />
          </Button>
        }
      ></DrawerTrigger>
      <DrawerContent className="w-50 items-start px-2 pt-3">
        <MobileNavLinks
          navMenuItems={navMenuItems}
          onNavigate={() => setOpen(false)}
        />
      </DrawerContent>
    </Drawer>
  )
}

export function Navigation() {
  return (
    <div className="flex w-full justify-center">
      {/* desktop nav */}
      <div className="bg-r sticky top-0 z-50 mx-4 hidden w-full max-w-5xl items-center justify-between bg-background px-4 pt-4 pb-4 shadow-lg shadow-background md:flex md:px-6 lg:px-6">
        {navMenu}
        <AddFragranceDrawer />
      </div>
      {/* mobile nav */}
      <div className="sticky top-0 z-50 flex flex-1 flex-row items-center justify-between px-4 pt-4 pb-4 shadow-lg shadow-background md:hidden">
        <div className="flex flex-row items-center gap-2">
          <Image
            src="/flower_logo.svg"
            alt="Fragrance"
            width={24}
            height={24}
          />
          <h1 className="font-medium">Scent Journal</h1>
        </div>
        <MobileNav />
      </div>
    </div>
  )
}
