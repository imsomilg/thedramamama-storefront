import Image from "next/image";
import dynamic from "next/dynamic";
import BannerModel from "../../../../../../public/images/collection/CocktailAffair/BannerModels.webp";
import Banner from "../../../../../../public/images/collection/CocktailAffair/Banner.webp";
import { collections } from "../data";
import { Metadata } from "next";

// Dynamically import SingleCollection to defer loading
const SingleCollection = dynamic(() => import("@modules/collections/components/single-collection"), {
  ssr: false, // Disable server-side rendering to reduce initial memory usage
});

const cocktailCollection = collections["cocktail"];

export const metadata: Metadata = {
  title: `${cocktailCollection?.handle
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())} - The Drama Mama Store`,
  description: cocktailCollection.outfits[0].description,
};

export default function CocktailAffair() {
  const imagebaseUrl =
    process.env.NEXT_PUBLIC_IMAGE_URL + `/${cocktailCollection.handle}/`;

  return (
    <div className="flex flex-col">
      <div
        className="relative h-[629px] w-full flex"
        style={{
          backgroundImage: `url(${Banner.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="content-container-paddingless">
          <div className="h-full w-full flex">
            <div className="w-full lg:w-1/2 h-full flex items-end relative">
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 lg:hidden z-20">
                <h1
                  className="font-preussische text-[50px] font-normal leading-[88.58px] tracking-[0.05em] text-left ml-[52px]"
                  style={{
                    color: "transparent",
                    WebkitTextStroke: "2px #fff",
                  }}
                >
                  COCKTAIL AFFAIR COLLECTION
                </h1>
              </div>
              <div className="flex z-10 w-[646px] h-[632px] relative ml-[59px]">
                <Image src={BannerModel.src} alt="left" fill priority />
              </div>
            </div>
            <div className="hidden lg:flex justify-center items-center lg:w-1/2">
              <h1
                className="font-preussische text-[75px] font-normal leading-[88.58px] tracking-[0.05em] text-left ml-[52px]"
                style={{
                  WebkitTextStroke: "1px #FAFAFA",
                  color: "white",
                  position: "relative",
                  zIndex: 10,
                }}
              >
                COCKTAIL AFFAIR COLLECTION
              </h1>
            </div>
          </div>
        </div>
      </div>
      {cocktailCollection?.outfits?.map((item, index) => {
        // Generate image URLs lazily to save memory
        const images = Array.from(
          { length: item.totalimages },
          (_, i) => `${imagebaseUrl}${item.name}/${i + 1}.webp`
        );

        const isEven = index % 2 === 0;

        return (
          <SingleCollection
            images={images}
            item={item}
            isEven={isEven}
            key={index}
          />
        );
      })}
    </div>
  );
}