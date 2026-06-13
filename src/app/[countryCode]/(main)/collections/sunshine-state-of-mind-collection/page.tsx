import Image from "next/image"
import BannerModel from "../../../../../../public/images/collection/Sunshine/CocktailModels.png"
import Banner from "../../../../../../public/images/collection/Sunshine/SunshineBanner.webp"
import LeafImage from "../../../../../../public/images/collection/Sunshine/leaf-image.png"

// Dynamically load the PromotionalCollection component to reduce initial load
import dynamic from "next/dynamic"
const PromotionalCollection = dynamic(
  () => import("@modules/home/components/Promotional-collections"),
  { ssr: false }
)
import SingleCollection from "@modules/collections/components/single-collection"
import { collections } from "../data"
import { Metadata } from "next"

const sunshineCollection = collections["sunshine"]

// Metadata configuration
export const metadata: Metadata = {
  title: `${sunshineCollection?.handle
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())} - The Drama Mama Store`,
  description: sunshineCollection.outfits[0].description,
}

export default function Sunshine() {
  // Pre-generate the image base URL to avoid repeated processing within render
  const imagebaseUrl = `${process.env.NEXT_PUBLIC_IMAGE_URL}/${sunshineCollection.handle}/`

  return (
    <div className="flex flex-col">
      {/* Header Section with Background Image */}
      <div
        className="min-h-[629px] w-full flex overflow-hidden relative z-0"
        style={{
          backgroundImage: `url(${Banner.src})`,
          backgroundSize: "cover",
        }}
      >
        {/* Lazy load the Leaf Image to reduce memory impact */}
        <div className="flex h-[350px] w-[460px] z-10 absolute bottom-0 left-0">
          <Image src={LeafImage.src} alt="left" fill loading="lazy" />
        </div>

        {/* Desktop Title */}
        <div className="hidden lg:flex justify-center items-center w-1/2 z-20">
          <h1
            className="font-preussische text-[75px] font-normal leading-[88.58px] tracking-[0.05em] text-left ml-[52px] text-white"
            style={{ WebkitTextStroke: "2px #414594" }}
          >
            SUNSHINE STATE OF MIND COLLECTION
          </h1>
        </div>

        {/* Mobile Title */}
        <div className="w-full lg:w-1/2 flex items-end justify-end mr-[50px]">
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 lg:hidden z-20">
            <h1
              className="font-preussische text-[50px] font-normal leading-[88.58px] tracking-[0.05em] text-left ml-[52px]"
              style={{ color: "transparent", WebkitTextStroke: "2px #fff" }}
            >
              SUNSHINE STATE OF MIND COLLECTION
            </h1>
          </div>

          {/* Lazy load the Banner Model Image */}
          <div className="flex z-10 w-full h-full md:w-[450px] lg:h-[570px] relative mb-[-90px]">
            <Image src={BannerModel.src} alt="left" fill loading="lazy" />
          </div>
        </div>
      </div>

      {/* Collection Items */}
      {sunshineCollection?.outfits?.map((item, index) => {
        // Dynamically generate image URLs for each outfit only once
        const images = Array.from(
          { length: item.totalimages },
          (_, i) => `${imagebaseUrl}${item.name}/${i + 1}.webp`
        )

        const isEven = index % 2 === 0

        // Render PromotionalCollection dynamically at specific index only
        return index === 2 ? (
          <div key={index}>
            <PromotionalCollection />
            <SingleCollection images={images} item={item} isEven={isEven} />
          </div>
        ) : (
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
