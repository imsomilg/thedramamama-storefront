import Image, { StaticImageData } from "next/image"
import TopBanner from "../../../../../../public/images/collection/LoveInFullSwing/TopBanner.webp"
import BottomBanner from "../../../../../../public/images/collection/LoveInFullSwing/BottomBanner.webp"

import Bump from "../../../../../../public/images/Badges/bump.png"
import Feeding from "../../../../../../public/images/Badges/feeding.png"
import Party from "../../../../../../public/images/Badges/party.png"
import Silk from "../../../../../../public/images/Badges/silk.png"
import type { Metadata } from "next"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "Love in Full Swing - The Drama Mama Store",
  description:
    "This outfit balances elegance and comfort, making it perfect for a date night while celebrating her pregnancy. A chic and stylish choice for an expecting mother, the red color beautifully highlights her glow while ensuring comfort. ",
}

const TopWave = () => {
  return (
    <div className="custom-shape-divider-top-1730096020">
      <svg
        data-name="Layer 1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
          opacity=".25"
          className="shape-fill"
        ></path>
        <path
          d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
          opacity=".5"
          className="shape-fill"
        ></path>
        <path
          d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
          className="shape-fill"
        ></path>
      </svg>
    </div>
  )
}

const BottomWave = () => {
  return (
    <div className="custom-shape-divider-bottom-1730096754">
      <svg
        data-name="Layer 1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
          opacity=".25"
          className="shape-fill"
        ></path>
        <path
          d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
          opacity=".5"
          className="shape-fill"
        ></path>
        <path
          d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
          className="shape-fill"
        ></path>
      </svg>
    </div>
  )
}

export default function LoveInFullSwing() {
  const badgeSet: Record<
    "feeding-friendly" | "partywear" | "bump-friendly" | "organza-silk",
    StaticImageData
  > = {
    "feeding-friendly": Feeding,
    partywear: Party,
    "bump-friendly": Bump,
    "organza-silk": Silk,
  }

  const imagebaseUrl =
    "https://wiredlynk.com/thedramamama/cocktail-affair-collection/"
  const collections = [
    {
      name: "cool-matcha-cocktail-affair",
      description:
        "Lorem ipsum dolor sit amet consectetur. Justo augue vitae commodo nulla.",
      tags: [
        "feeding-friendly",
        "bump-friendly",
        "partywear",
        "organza-silk",
      ] as Array<keyof typeof badgeSet>,
      totalimages: 18,
    },
    {
      name: "apricot-crush-cocktail-affair",
      description:
        "Lorem ipsum dolor sit amet consectetur. Justo augue vitae commodo nulla.",
      tags: [
        "feeding-friendly",
        "bump-friendly",
        "partywear",
        "organza-silk",
      ] as Array<keyof typeof badgeSet>,
      totalimages: 8,
    },
  ]

  const tags = ["bump-friendly", "partywear", "organza-silk"]

  return (
    <div className="flex flex-col">
      <div
        className="relative h-[629px] w-full flex"
        style={{
          backgroundImage: `url(${TopBanner.src})`,
          backgroundSize: "cover",
        }}
      >
        <div className="h-full w-full flex items-center lg:items-start">
          <div className="lg:w-1/2"></div>
          <div className="lg:flex justify-center items-center lg:w-1/2">
            <h1
              className="font-preussische  text-[40px] sm:text-[60px] md:text-[80px] lg:text-[107px] font-normal leading-[88.58px] tracking-[0.05em] text-left text-transparent mt-[30%] lg:mt-[150] px-4"
              style={{
                WebkitTextStroke: "2px #FAFAFA",
                color: "white",
                lineHeight: "128.4px",
                position: "relative",
                zIndex: 10,
              }}
            >
              LOVE IN FULL SWING
            </h1>
          </div>
        </div>
      </div>

      <div className="w-full min-h-[629px] flex flex-col justify-between relative">
        <div className="mb-11">
          <TopWave />
        </div>

        <div className="h-[629px] w-full flex justify-center items-center my-auto px-4 md:px-0">
          <div className="flex flex-col items-center justify-centers text-center lg:text-start">
            <h1 className="text-[30px] md:text-[40px] lg:text-[50px] font-normal font-sacramento text-[#D61319]">
              Love in Full Swing
            </h1>
            <p className="font-reem text-[14px] md:text-[16px] font-medium leading-[24px] md:leading-[30.2px] w-full md:w-6/12">
              This outfit balances elegance and comfort, making it perfect for a
              date night while celebrating her pregnancy. A chic and stylish
              choice for an expecting mother, the red color beautifully
              highlights her glow while ensuring comfort.
            </p>
            <div className="flex gap-x-[10px] md:gap-x-[22px] mt-[15px] md:mt-[25px]">
              {tags.map((tag) => {
                const badgeImage = badgeSet[tag as keyof typeof badgeSet]
                return (
                  badgeImage && (
                    <Image
                      key={tag}
                      src={badgeImage}
                      alt={tag}
                      width={40}
                      height={40}
                      className="md:w-[50px] md:h-[50px]"
                    />
                  )
                )
              })}
            </div>
            <LocalizedClientLink href={`/products/love-in-full-swing`} passHref>
              <button className="w-[150px] md:w-[179px] h-[50px] md:h-[56px] bg-primary-main rounded-[10px] text-white mt-[36px] md:mt-[46px]">
                Buy Now
              </button>
            </LocalizedClientLink>
          </div>
        </div>

        <div className="mt-11">
          <BottomWave />
        </div>
      </div>

      <div
        className="relative h-[629px] w-full flex"
        style={{
          backgroundImage: `url(${BottomBanner.src})`,
          backgroundSize: "cover",
        }}
      ></div>
    </div>
  )
}
