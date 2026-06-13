import pie from "../../../../../public/images/background/pie.png"
import RedYellow from "../../../../../public/images/background/RedYellow.png"

import PeaText from "../../../../../public/images/background/text/Pea.png"
import PromotionalBanner1 from "../../../../../public/images/background/PromotionBanner1.png"
import MarigoldBanner from "../../../../../public/images/background/MarigoldBanner.png"

import TypographyBanner1 from "../../../../../public/images/background/Typography.png"

import ModelImage1 from "../../../../../public/images/background/people/PeaInPodModel2.webp"
import ModelImage2 from "../../../../../public/images/background/people/PeaInPodModel1.webp"
import Red from "../../../../../public/images/background/people/red.webp"
import Yellow from "../../../../../public/images/background/people/yellow.webp"

import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

function PromotionalPage() {
  return (
    <>
      <div
        className="w-full  md:max-h-[900px] overflow-y-hidden"
        style={{
          backgroundImage: `url(${PromotionalBanner1.src})`,
          backgroundSize: "cover",
        }}
      >
        <div className="bg-cover bg-center w-full flex relative overflow-hidden content-container ">
          <div className="flex items-end">
            <div className="">
              <Image
                src={ModelImage2.src}
                alt="center"
                width={662}
                height={619}
              />
            </div>

            <div className=" hidden md:block ml-[-300px]">
              <Image
                alt="center"
                src={ModelImage1.src}
                height={886}
                width={591}
              />
            </div>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 lg:hidden z-20">
            <h1
              className="font-preussische text-[60px] text-transparent text-center leading-3"
              style={{ lineHeight: "70px", WebkitTextStroke: "3px #fff" }}
            >
              A PEA
            </h1>
            <h1
              className="font-preussische text-[60px] text-transparent text-center leading-3"
              style={{ lineHeight: "70px", WebkitTextStroke: "3px #fff" }}
            >
              IN THE
            </h1>
            <h1
              className="font-preussische text-[60px] text-transparent text-center leading-3"
              style={{ lineHeight: "70px", WebkitTextStroke: "3px #fff" }}
            >
              POD
            </h1>
            <LocalizedClientLink
              href="/products/the-sky-is-blue-outfit"
              passHref
            >
              <button className="bg-white text-black py-[10px] px-[16px] mt-[20px] rounded-[8px] border border-black-transparent">
                Buy Now
              </button>
            </LocalizedClientLink>
          </div>

          <div className="mr-6 mt-5 lg:mt-15 between-1146-1280:mt-15 xl:mt-20 hidden lg:block">
            <h1
              className="font-preussische text-[40px] sm:text-[60px] md:text-[60px] xl:text-[100px] 2xl:text-[123px] md:leading-[80px]  xl:leading-[100px]  2xl:leading-[150px] text-transparent"
              style={{
                WebkitTextStroke: "3px #fff",
              }}
            >
              A PEA
            </h1>
            <h1
              className="font-preussische text-[40px] sm:text-[60px] md:text-[60px] xl:text-[100px] 2xl:text-[123px] md:leading-[80px] xl:leading-[100px] 2xl:leading-[150px] text-transparent"
              style={{
                WebkitTextStroke: "3px #fff",
              }}
            >
              IN THE
            </h1>
            <h1
              className="font-preussische text-[40px] sm:text-[60px] md:text-[60px] xl:text-[100px] 2xl:text-[123px] md:leading-[80px] xl:leading-[100px] 2xl:leading-[150px] text-transparent"
              style={{
                WebkitTextStroke: "3px #fff",
              }}
            >
              POD
            </h1>
            <LocalizedClientLink
              href="/products/the-sky-is-blue-outfit"
              passHref
            >
              <button className="bg-white text-black py-[10px] px-[16px]  mt-[10px] lg:mt-[0px]  rounded-[8px] border border-black-transparent">
                Buy Now
              </button>
            </LocalizedClientLink>
          </div>
        </div>
      </div>
      <div
        className="w-full  md:max-h-[900px] overflow-y-hidden"
        style={{
          backgroundImage: `url(${MarigoldBanner.src})`,
          backgroundSize: "cover",
        }}
      >
        <div className="bg-cover bg-center w-full h-full flex relative overflow-hidden  content-container ">
          <div className="flex-col items-end hidden lg:flex justify-center ml-[20px]">
            <h1
              className="font-preussische md:text-[50px] xl:text-[62px] text-transparent  "
              style={{
                WebkitTextStroke: "2px #FF0080",
                lineHeight: "70px",
                letterSpacing: "5px",
              }}
            >
              MARIGOLD
            </h1>
            <h1
              className="font-preussische text-[62px] text-transparent md:text-[50px] xl:text-[62px]"
              style={{
                WebkitTextStroke: "2px #FF0080",
                lineHeight: "70px",
                letterSpacing: "5px",
              }}
            >
              MELODY
            </h1>
            <h1
              className="font-preussische text-[62px] text-transparent md:text-[50px] xl:text-[62px]"
              style={{
                WebkitTextStroke: "2px #FF0080",
                lineHeight: "70px",
                letterSpacing: "5px",
              }}
            >
              ATTIRE
            </h1>
            <LocalizedClientLink
              href="/products/marigold-melody-attire"
              passHref
            >
              <button className="bg-white text-black py-[10px] px-[16px] mt-[40px] rounded-[8px] border border-black-transparent">
                Buy Now
              </button>{" "}
            </LocalizedClientLink>
          </div>
          <div className="flex items-end">
            <div className="z-20">
              <Image src={Yellow.src} alt="left" height={568} width={460} />
            </div>
            <div className="ml-[-100px]">
              <Image src={Red.src} alt="right" height={491} width={338} />
            </div>
          </div>
          <div className=" hidden lg:flex  flex-col justify-center">
            <h1
              className="font-preussische md:text-[50px] xl:text-[62px] text-transparent  "
              style={{
                WebkitTextStroke: "2px #FF0080",
                lineHeight: "70px",
                letterSpacing: "5px",
              }}
            >
              RED
            </h1>
            <h1
              className="font-preussische md:text-[50px] xl:text-[62px] text-transparent "
              style={{
                WebkitTextStroke: "2px #FF0080",
                lineHeight: "70px",
                letterSpacing: "5px",
              }}
            >
              HERITAGE
            </h1>
            <h1
              className="font-preussische md:text-[50px] xl:text-[62px] text-transparent "
              style={{
                WebkitTextStroke: "2px #FF0080",
                lineHeight: "70px",
                letterSpacing: "5px",
              }}
            >
              HARMONY
            </h1>
            <LocalizedClientLink href="/products/red-heritage-harmony" passHref>
              <button className="bg-white text-black py-[10px] px-[16px] mt-[40px] rounded-[8px] border border-black-transparent w-[119px]">
                Buy Now
              </button>
            </LocalizedClientLink>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 lg:hidden z-20">
            <h1
              className="font-preussische text-[60px] text-transparent text-center"
              style={{
                lineHeight: "70px",
                WebkitTextStroke: "3px #fff",
                letterSpacing: "5px",
              }}
            >
              MARIGOLD
            </h1>
            <h1
              className="font-preussische text-[60px] text-transparent text-center"
              style={{
                lineHeight: "70px",
                WebkitTextStroke: "3px #fff",
                letterSpacing: "5px",
              }}
            >
              MELODY
            </h1>
            <h1
              className="font-preussische text-[60px] text-transparent text-center"
              style={{
                lineHeight: "70px",
                WebkitTextStroke: "3px #fff",
                letterSpacing: "5px",
              }}
            >
              ATTIRE
            </h1>
            <LocalizedClientLink
              href="/products/marigold-melody-attire"
              passHref
            >
              <button className="bg-white text-black py-[10px] px-[16px] mt-[20px] rounded-[8px] border border-black-transparent">
                Buy Now
              </button>
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </>
  )
}

export default PromotionalPage
