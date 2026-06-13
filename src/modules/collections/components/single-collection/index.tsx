"use client"
import Image from "next/image"
import ImageSlider from "../image-slider"
import { badgeSet } from "app/[countryCode]/(main)/collections/data"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function SingleCollection({
  item,
  images,
  isEven,
}: {
  item: any
  images: any
  isEven: boolean
}) {
  return (
    // h-screen lg:h-[629px]
    <div
      key={item.name}
      className={`w-full flex flex-col lg:content-container-paddingless ${
        isEven ? "lg:flex-row" : "lg:flex-row-reverse "
      }`}
      style={{
        padding: "14px 32px",
      }}
    >
      <div className="w-full lg:w-1/2 lg:h-[629px] my-10">
        <div className="lg:mx-[32px] mt-[10px] lg:mt-[50px] flex flex-col items-center md:block">
          <h1
            className={`font-sacramento text-[30px] md:text-[50px] font-medium md:leading-[96px]`}
            style={{ color: item.headerColor, textTransform: "capitalize" }}
          >
            {item.name.replace(/-/g, " ")}
          </h1>
          <p className="font-reem text-[16px] md:text-[16px] font-medium leading-[30.2px] text-center lg:text-left lg:mt-[25px]">
            {item.description}
          </p>
          <div className="h-[72px] lg:mt-[25px] flex items-center gap-4 p-4">
            {item.tags.map((tag: any) => {
              const badgeImage = badgeSet[tag as keyof typeof badgeSet]
              return (
                badgeImage && (
                  <Image
                    key={tag}
                    src={badgeImage}
                    alt={tag}
                    width={50}
                    height={50}
                  />
                )
              )
            })}
          </div>
          <LocalizedClientLink href={`/products/${item?.name}`} passHref>
            <button className="w-[179px] h-[56px] rounded-[10px] bg-primary-main text-white text-[16px] font-normal mt-[46px]">
              Buy Now
            </button>
          </LocalizedClientLink>
        </div>
      </div>
      <div className="w-full lg:w-[656px] h-[629px] rounded-[16px]">
        <ImageSlider images={images} />
      </div>
    </div>
  )
}
