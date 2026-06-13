import { Text, clx } from "@medusajs/ui"
import { getCategoriesList, getCollectionsList } from "@lib/data"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import MedusaCTA from "@modules/layout/components/medusa-cta"
import Logo from "../../../../../public/images/Logo.png"
import Image from "next/image"
import { AiFillInstagram } from "react-icons/ai"
import Link from "next/link"

export default async function Footer() {
  const { collections } = await getCollectionsList(0, 6)
  const { product_categories } = await getCategoriesList(0, 6)
  const NavMenuItems = {
    Home: "/",
    Shop: "/store",
    "Contact Us": "/contact-us",
    "Site Map": "/sitemap.xml",
  }

  return (
    <footer className="border-t border-ui-border-base w-full">
      <div className="content-container flex flex-col w-full">
        <div className="flex flex-col gap-y-2 sm:flex-row items-start justify-between py-5 sm:py-20">
          <div className="flex flex-col justify-center sm:justify-start w-full sm:w-auto">
            <LocalizedClientLink
              href="/"
              className="txt-compact-xlarge-plus text-ui-fg-subtle hover:text-ui-fg-base uppercase"
            >
              <Image alt="logo" src={Logo.src} width={152} height={92} />
            </LocalizedClientLink>
            <p className="txt-small-plus txt-ui-fg-base">
              Phone Number: +91 77991 22883
            </p>
            <p className="txt-small-plus txt-ui-fg-base">
              Email Address: support@thedramamama.in
            </p>
            <Link
              href={process.env.NEXT_PUBLIC_INSTA_URL ?? ""}
              className="mt-4"
            >
              <AiFillInstagram style={{ height: "30px", width: "30px" }} />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 w-full sm:w-auto text-small-regular">
            <div className="flex flex-col gap-y-2">
              <span className="txt-small-plus txt-ui-fg-base">
                Customer Policies
              </span>
              <ul>
                <li>
                  <LocalizedClientLink
                    className="hover:text-ui-fg-base"
                    href="/terms#terms-of-use"
                  >
                    Terms of Use
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    className="hover:text-ui-fg-base"
                    href="/terms#terms-of-sale"
                  >
                    Terms of Sale
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    className="hover:text-ui-fg-base"
                    href="/terms#returns-policy"
                  >
                    Returns Policy
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    className="hover:text-ui-fg-base"
                    href="/terms#privacy-policy"
                  >
                    Privacy Policy
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>

            {product_categories && product_categories.length > 0 && (
              <div className="flex flex-col gap-y-2">
                <span className="txt-small-plus txt-ui-fg-base">
                  Categories
                </span>
                <ul className="space-y-2" data-testid="footer-categories">
                  {product_categories.slice(0, 6).map((c) => {
                    if (c.parent_category) return null
                    const children =
                      c.category_children?.map((child) => ({
                        name: child.name,
                        handle: child.handle,
                        id: child.id,
                      })) || null
                    return (
                      <li
                        className="flex flex-col gap-1 text-ui-fg-subtle txt-small"
                        key={c.id}
                      >
                        <LocalizedClientLink
                          className={clx(
                            "hover:text-ui-fg-base",
                            children && "txt-small-plus"
                          )}
                          href={`/categories/${c.handle}`}
                          data-testid="category-link"
                        >
                          {c.name}
                        </LocalizedClientLink>
                        {children && (
                          <ul className="ml-3 space-y-1">
                            {children.map((child) => (
                              <li key={child.id}>
                                <LocalizedClientLink
                                  className="hover:text-ui-fg-base"
                                  href={`/categories/${child.handle}`}
                                  data-testid="category-link"
                                >
                                  {child.name}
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
            )}

            {collections && collections.length > 0 && (
              <div className="flex flex-col gap-y-2">
                <span className="txt-small-plus txt-ui-fg-base">
                  Collections
                </span>
                <ul className="space-y-2">
                  {collections.slice(0, 6).map((c) => (
                    <li key={c.id}>
                      <LocalizedClientLink
                        className="hover:text-ui-fg-base"
                        href={`/collections/${c.handle}`}
                      >
                        {c.title}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {NavMenuItems && (
              <div className="flex flex-col gap-y-2">
                <span className="txt-small-plus txt-ui-fg-base">Pages</span>
                <ul className="space-y-2">
                  {Object.entries(NavMenuItems).map(([name, item]) => (
                    <li key={name}>
                      <LocalizedClientLink
                        className="hover:text-ui-fg-base"
                        href={typeof item === "string" ? item : ""}
                      >
                        {name}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row w-full mb-8 sm:mb-16 justify-center text-center text-ui-fg-muted">
          <Text className="txt-compact-small">
            © {new Date().getFullYear()} The Drama Mama Store.
            <br />
            Operated by Abhipraa Enterprises Private Limited.
            <br />
            All rights reserved.
          </Text>
        </div>
      </div>
    </footer>
  )
}
