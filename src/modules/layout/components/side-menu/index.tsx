"use client"

import { Popover, Transition } from "@headlessui/react"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { Region } from "@medusajs/medusa"
import { Text, clx, useToggleState } from "@medusajs/ui"
import { Fragment, useState } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import { GiHamburgerMenu } from "react-icons/gi"
import ChevronDown from "@modules/common/icons/chevron-down"

const SideMenuItems = {
  Home: "/",
  Store: "/store",
  Search: "/search",
  Account: "/account",
  Cart: "/cart",
  Collections: {
    href: "/collections",
    icon: <ChevronDown size={25} />,
    subItems: [
      {
        name: "Cocktail Affairs",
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
}

const SideMenu = ({ regions }: { regions: Region[] | null }) => {
  const toggleState = useToggleState()
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false)

  const toggleCollections = () => {
    setIsCollectionsOpen(!isCollectionsOpen)
  }

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center transition-all ease-out duration-200 focus:outline-none hover:text-ui-fg-base"
                >
                  <GiHamburgerMenu style={{ fontSize: "20px" }} />
                </Popover.Button>
              </div>

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0"
                enterTo="opacity-100 backdrop-blur-2xl"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 backdrop-blur-2xl"
                leaveTo="opacity-0"
              >
                <Popover.Panel className="flex flex-col absolute w-full pr-4 sm:pr-0 sm:w-1/3 2xl:w-1/4 sm:min-w-min h-[calc(100vh-1rem)] z-30 inset-x-0 text-sm text-ui-fg-on-color m-2 backdrop-blur-2xl">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-[rgba(255,255,255,0.52)] rounded-rounded justify-between p-6"
                  >
                    <div className="flex" id="xmark">
                      <button data-testid="close-menu-button" onClick={close}>
                        <XMark fill="#ff0080" color="#ff0080" />
                      </button>
                    </div>
                    <ul className="flex flex-col gap-6 items-start justify-start">
                      {Object.entries(SideMenuItems).map(([name, item]) => {
                        const isCollections = name === "Collections"
                        const href =
                          !isCollections && typeof item === "string"
                            ? item
                            : "#"
                        const subItems =
                          typeof item === "object" && item.subItems
                            ? item.subItems
                            : null
                        const icon =
                          typeof item === "object" && item.icon
                            ? item.icon
                            : null

                        return (
                          <li key={name} className="relative">
                            <LocalizedClientLink
                              href={href}
                              className="text-3xl leading-10 text-primary-main flex items-center"
                              onClick={() =>
                                isCollections ? toggleCollections() : close()
                              }
                              data-testid={`${name.toLowerCase()}-link`}
                            >
                              <span>{name}</span>
                              {isCollections && icon && (
                                <span
                                  className={`ml-2 transition-transform duration-200 ${
                                    isCollectionsOpen ? "rotate-180" : ""
                                  }`}
                                >
                                  {icon}
                                </span>
                              )}
                            </LocalizedClientLink>
                            {isCollections && subItems && isCollectionsOpen && (
                              <ul className="ml-6 mt-2 flex flex-col gap-4">
                                {subItems.map((subItem) => (
                                  <li key={subItem.name}>
                                    <LocalizedClientLink
                                      href={subItem.href}
                                      className="text-lg text-gray-700 hover:text-ui-fg-disabled"
                                      onClick={close}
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
                    <div className="flex flex-col gap-y-6">
                      <div
                        className="flex justify-between"
                        onMouseEnter={toggleState.open}
                        onMouseLeave={toggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={toggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150",
                            toggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>
                      <Text className="flex justify-between txt-compact-small">
                        © {new Date().getFullYear()} The Drama Mama Store. All
                        rights reserved.
                      </Text>
                    </div>
                  </div>
                </Popover.Panel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
