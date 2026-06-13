import { Github } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"
import Image from "next/image"
import banner1 from "../../../../../public/images/banner/banner-1.webp"
import banner2 from "../../../../../public/images/banner/banner-2.webp"
import bannerMiddle1 from "../../../../../public/images/banner/banner-middle-1.webp"
import bannerMiddle2 from "../../../../../public/images/banner/banner-middle-2.webp"
import YourStyle from "../../../../../public/images/svg/Your Style.png"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <div className="w-full  pt-4 flex justify-center items-center overflow-hidden">
      <div className="w-full content-container flex flex-row justify-center items-center text-center gap-[37px] bg-white py-6 md:px-4 md:pt-0 md:pb-[96px]">
        <div className=" h-[695px] w-[30%] rounded-[30px]  hidden lg:flex  justify-end ">
          <Image
            src={banner1}
            alt="banner 1"
            height={695}
            quality={100}
            width={366}
            style={{
              objectFit: "cover",
            }}
          />
        </div>
        <div className="h-[695px] w-full lg:w-[40%] rounded-[30px] flex flex-col gap-4">
          <div className="h-1/3 relative overflow-hidden rounded-[30px]">
            <Image
              src={bannerMiddle1}
              quality={100}
              alt="banner middle 1"
              fill
              className="rounded-t-[30px] object-cover"
            />
          </div>
          <div className="h-1/3 flex flex-col justify-center gap-4 m-3">
            <h1 className="text-5xl font-normal font-reem">Your Motherhood,</h1>
            {/* <h1
              className="text-[48px] lg:text-[70px] font-normal font-sacramento text-white"
              style={{
                WebkitTextStroke: "1.5px #FF0080",
              }}
            >
              Your Style
            </h1> */}
            {/* <YourStyle> */}
            <div className="flex justify-center">
              <Image
                src={YourStyle.src}
                alt="your style"
                quality={100}
                height={97}
                width={299}
                // style={{
                //   objectFit: "cover",
                // }}
              />
            </div>
            <div className="flex justify-center">
              <LocalizedClientLink href="/store" passHref>
                <button className="py-[10px] px-[16px] border border-black w-[120px] text-[16px] font-medium">
                  Shop Now
                </button>
              </LocalizedClientLink>
            </div>
          </div>
          <div className="h-1/3 relative overflow-hidden rounded-[30px]">
            <Image
              src={bannerMiddle2}
              quality={100}
              alt="banner middle 2"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className=" h-[695px] w-[30%] rounded-[30px]  hidden lg:flex  justify-start ">
          <Image
            src={banner2}
            quality={100}
            alt="banner 2"
            height={695}
            width={366}
            style={{
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Hero
