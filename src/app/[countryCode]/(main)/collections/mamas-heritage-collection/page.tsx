import Image from "next/image"
import dynamic from "next/dynamic"
import { collections } from "../data"
import { Metadata } from "next"

const SingleCollection = dynamic(
  () => import("@modules/collections/components/single-collection"),
  { ssr: false, loading: () => <div>Loading...</div> }
)

import Banner from "../../../../../../public/images/collection/Heritage/Banner.webp"
import ThreeFrames from "../../../../../../public/images/collection/Heritage/ThreeFrames.webp"
import TwoModals from "../../../../../../public/images/collection/Heritage/TwoModals.webp"
import HeritageModel from "../../../../../../public/images/collection/Heritage/HeritageModel.png"

const mamasHeritageCollection = collections["mamasHeritage"]

export const metadata: Metadata = {
  title: `${mamasHeritageCollection?.handle
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())} - The Drama Mama Store`,
  description: mamasHeritageCollection.outfits[0]?.description || "", // Added fallback
}

export default function MamasHeritage() {
  const imageBaseUrl = `${process.env.NEXT_PUBLIC_IMAGE_URL}/${mamasHeritageCollection.handle}/`

  return (
    <div className="flex flex-col">
      {/* Banner Section */}
      <div
        className="h-[629px] w-full flex justify-center bg-cover bg-center relative overflow-hidden"
        style={{
          backgroundImage: `url(${Banner.src})`,
        }}
      >
        {/* Overlay for Mobile */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 lg:hidden z-20">
          <h1
            className="font-preussische text-[50px] font-normal leading-[88.58px] tracking-[0.05em] text-left ml-[52px]"
            style={{
              color: "transparent",
              WebkitTextStroke: "2px #fff",
            }}
          >
            MAMA’S HERITAGE
          </h1>
        </div>

        {/* Text for Desktop */}
        <div className="hidden lg:flex flex-col items-end mt-[50px]">
          <h1
            className="font-preussische text-[100px] medium:text-[130px] font-normal leading-[176.4px] tracking-[0.05em] text-left"
            style={{
              color: "white",
              WebkitTextStroke: "2px #FAFAFA",
            }}
          >
            MAMA’S HERITAGE
          </h1>
          <h2
            className="font-preussische text-[50px] medium:text-[79px] font-normal leading-[88.58px] tracking-[0.05em] text-left"
            style={{
              color: "white",
              WebkitTextStroke: "2px #FAFAFA",
            }}
          >
            COLLECTIONS
          </h2>
        </div>

        {/* HeritageModel Image */}
        <div className="h-[495px] w-[400px] lg:w-[595px] lg:h-[474px] absolute left-auto md:left-[20%] large:left-[25%] 2xlarge:left[30%] 4xlarge:left-[35%] bottom-[0] z-10">
          <Image src={HeritageModel} alt="left" fill priority />
        </div>
      </div>

      {/* Collection Items */}
      {mamasHeritageCollection?.outfits?.map((item, index) => {
        const images = Array.from(
          { length: item.totalimages },
          (_, i) => `${imageBaseUrl}${item.name}/${i + 1}.webp`
        )

        const isEven = index % 2 === 0

        if (index === 2) {
          return (
            <>
              <div
                key={`frame-${index}`}
                className="h-[629px] w-full bg-cover bg-center sm:bg-top md:bg-center"
                style={{
                  backgroundImage: `url(${ThreeFrames.src})`,
                }}
              ></div>
              <SingleCollection
                images={images}
                item={item}
                isEven={isEven}
                key={index}
              />
            </>
          )
        }

        if (index === 5) {
          return (
            <>
              <div
                key={`modal-${index}`}
                className="h-[629px] w-full bg-cover bg-center sm:bg-top md:bg-center"
                style={{
                  backgroundImage: `url(${TwoModals.src})`,
                }}
              ></div>
              <SingleCollection
                images={images}
                item={item}
                isEven={isEven}
                key={index}
              />
            </>
          )
        }

        return (
          <SingleCollection
            images={images}
            item={item}
            isEven={isEven}
            key={index}
          />
        )
      })}
    </div>
  )
}
