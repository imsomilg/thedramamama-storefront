import { Suspense } from "react"
import { listRegions } from "@lib/data"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import Image from "next/image"
import logo from "../../../../../public/images/Logo.png"
import { FaMagnifyingGlass } from "react-icons/fa6"
import User from "@modules/common/icons/user"
import ChevronDown from "@modules/common/icons/chevron-down"

const NavMenuItems = {
  Home: "/",
  Shop: "/store",
  Collections: {
    href: "/collections",
    icon: <ChevronDown size={16} />,
    subItems: [
      {
        name: "Cocktail Affair",
        href: "/collections/cocktail-affair-collection",
      },
      {
        name: "Sunshine State of Mind",
        href: "/collections/sunshine-state-of-mind-collection",
      },
      {
        name: "A Pea in the Pod",
        href: "/collections/a-pea-in-the-pod-collection",
      },
      {
        name: "Mama's Heritage",
        href: "/collections/mamas-heritage-collection",
      },
      { name: "Love in Full Swing", href: "/collections/love-in-full-swing" },
    ],
  },
  "Contact Us": "/contact-us",
}

export default async function Nav() {
  const regions = await listRegions().then((regions) => regions)

  return (
    <div className="sticky top-0 inset-x-0 z-50 ">
      <header className="relative h-[113px] mx-auto border-b duration-200 bg-baseWhite border-ui-border-base">
        <nav className="content-container txt-xsmall-plus text-ui-fg-subtle flex items-center justify-between w-full h-full text-small-regular">
          <div className="flex-1 basis-0 h-full flex items-center">
            <div className="h-full">
              <div className="flex-1 basis-0 h-full flex items-center small:hidden">
                <SideMenu regions={regions} />
              </div>

              <div className="flex-1 basis-0 h-full hidden small:flex items-center">
                <LocalizedClientLink
                  href="/"
                  className="txt-compact-xlarge-plus hover:text-ui-fg-base uppercase"
                  data-testid="nav-store-link"
                >
                  <Image
                    src={logo}
                    alt="logo"
                    height={30}
                    width={101}
                    quality={100}
                  />
                </LocalizedClientLink>
              </div>
            </div>
          </div>
          <div className="h-full md:hidden items-center">
            <LocalizedClientLink
              href="/"
              className="txt-compact-xlarge-plus hover:text-ui-fg-base uppercase"
              data-testid="nav-store-link"
            >
              <Image
                src={logo}
                alt="The drama mamma"
                width={100}
                height={100}
                quality={100}
                style={{
                  objectFit: "none",
                }}
              />
            </LocalizedClientLink>
          </div>
          <div className="hidden md:block">
            <ul className="flex flex-row gap-6 items-start justify-start">
              {Object.entries(NavMenuItems).map(([name, item]) => {
                const isCollections = name === "Collections"
                const href =
                  !isCollections && typeof item === "string" ? item : "#"

                const icon = typeof item === "object" ? item.icon : null
                const subItems = typeof item === "object" ? item.subItems : null

                return (
                  <li
                    key={name}
                    className={`relative flex items-center ${
                      name == "Collections" ? "group" : ""
                    }`}
                  >
                    <LocalizedClientLink
                      href={href}
                      className={`text-[18px] font-semibold text-primary-main ${
                        isCollections ? "pointer-events-none" : ""
                      }`}
                      data-testid={`${name.toLowerCase()}-link`}
                    >
                      <div className="flex items-center">
                        {name}
                        {icon && <span className="ml-1">{icon}</span>}
                      </div>
                    </LocalizedClientLink>
                    {subItems && (
                      <ul className="absolute top-full left-0 hidden group-hover:flex flex-col bg-white shadow-lg border rounded-md w-40 py-2">
                        {subItems.map((subItem) => (
                          <li
                            key={subItem.name}
                            className="px-4 py-2 hover:bg-gray-100"
                          >
                            <LocalizedClientLink
                              href={subItem.href}
                              className="text-sm text-gray-700"
                            >
                              {subItem.name}
                            </LocalizedClientLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="flex items-center gap-x-2 md:gap-x-6 h-full flex-1 basis-0 justify-end">
            <div className="flex items-center gap-x-6 h-full">
              {process.env.FEATURE_SEARCH_ENABLED && (
                <LocalizedClientLink
                  className="hover:text-ui-fg-base"
                  href="/search"
                  scroll={false}
                  data-testid="nav-search-link"
                >
                  <FaMagnifyingGlass size={18} />
                </LocalizedClientLink>
              )}
            </div>
            <div className="md:flex items-center gap-x-6 h-full hidden ">
              <LocalizedClientLink
                className="hover:text-ui-fg-base"
                href="/account"
                scroll={false}
                data-testid="nav-search-link"
              >
                <User size={24} />
              </LocalizedClientLink>
            </div>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-ui-fg-base flex gap-2"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
