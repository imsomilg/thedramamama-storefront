import Image from "next/image"
import BannerModel from "../../../../../../public/images/collection/Pea/PeaModel.webp"
import Banner from "../../../../../../public/images/collection/Pea/Banner.webp"
import SingleLady from "../../../../../../public/images/collection/Pea/SingleLady.webp"
import ThreeFrames from "../../../../../../public/images/collection/Pea/ThreeFrames.webp"
import SingleCollection from "@modules/collections/components/single-collection"
import { collections } from "../data"
import { Metadata } from "next"
import { memo, useMemo } from "react"

const peaInPodCollection = collections["pea"]

export const metadata: Metadata = {
  title: `${peaInPodCollection?.handle
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())} - The Drama Mama Store`,
  description: peaInPodCollection.outfits[0].description,
}

const OptimizedSingleCollection = memo(SingleCollection)

export default function PeaInaPod() {
  const imagebaseUrl =
    process.env.NEXT_PUBLIC_IMAGE_URL + `/${peaInPodCollection.handle}/`

  const outfits = useMemo(() => {
    return peaInPodCollection?.outfits?.map((item, index) => {
      const images = Array.from(
        { length: item.totalimages },
        (_, i) => `${imagebaseUrl}${item.name}/${i + 1}.webp`
      )
      const isEven = index % 2 === 0

      if (index === 2) {
        return (
          <div key={index}>
            <div
              className="h-[629px] w-full bg-cover bg-center sm:bg-top md:bg-center"
              style={{
                backgroundImage: `url(${ThreeFrames.src})`,
              }}
            ></div>
            <OptimizedSingleCollection
              images={images}
              item={item}
              isEven={isEven}
            />
          </div>
        )
      }

      if (index === 4) {
        return (
          <div key={index}>
            <div
              className="h-[629px] w-full bg-cover bg-center sm:bg-top md:bg-center"
              style={{
                backgroundImage: `url(${SingleLady.src})`,
              }}
            ></div>
            <OptimizedSingleCollection
              images={images}
              item={item}
              isEven={isEven}
            />
          </div>
        )
      }

      return (
        <OptimizedSingleCollection
          images={images}
          item={item}
          isEven={isEven}
          key={index}
        />
      )
    })
  }, [peaInPodCollection, imagebaseUrl])

  return (
    <div className="flex flex-col">
      <div
        className="h-[629px] w-full flex"
        style={{
          backgroundImage: `url(${Banner.src})`,
          backgroundSize: "cover",
        }}
      >
        <div className="content-container-paddingless flex h-full w-full">
          <div className="w-full lg:w-1/2 flex items-end relative">
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 lg:hidden z-20">
              <h1
                className="font-preussische text-[50px] font-normal leading-[88.58px] tracking-[0.05em] text-left ml-[52px]"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "2px #fff",
                }}
              >
                A PEA IN THE POD
              </h1>
            </div>
            <div className="flex z-10 h-[495px] w-[366px] lg:w-[695px] lg:h-[532px] relative">
              <Image src={BannerModel.src} alt="left" fill priority />
            </div>
          </div>
          <div className="justify-center items-center w-1/2 hidden md:flex">
            <h1
              className="font-preussische text-[123px] font-normal leading-[123px] text-left w-[426px] text-transparent"
              style={{
                WebkitTextStroke: "2px #FAFAFA",
              }}
            >
              A PEA IN THE POD
            </h1>
          </div>
        </div>
      </div>
      {outfits}
    </div>
  )
}
