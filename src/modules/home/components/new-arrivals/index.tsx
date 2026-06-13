import LocalizedClientLink from "@modules/common/components/localized-client-link"
import slider1 from "../../../../../public/images/slider/slider1.webp"
import slider2 from "../../../../../public/images/slider/slider2.webp"
import slider3 from "../../../../../public/images/slider/slider3.webp"

import ImageSlider from "../home-slider"

function NewArrivals() {
  const images = [slider1.src, slider2.src, slider3.src]
  return (
    <div className=" w-full bg-[#EBD4D5] flex justify-center items-center overflow-x-clip py-5">
      <div className=" flex flex-col md:flex-row h-full w-full md:gap-[30px] content-container overflow-hidden">
        <div className="lg:w-[436px] md:max-w-[400px] flex items-center justify-center lg:justify-normal p-4 md:pl-[31px]">
          <div className="flex flex-col justify-center items-center lg:items-start lg:justify-start gap-y-2">
            <h1 className="text-[32px] font-reem md:text-[40px] font-normal text-primary-main mt-[20px] md:mt-[30px] text-center md:text-left">
              New Arrivals
            </h1>
            <p className="max-w-[400px] text-[14px] md:text-[16px] font-normal text-black text-center md:text-left">
            From flattering dresses to cozy loungewear, our collection is tailored to embrace your bump with elegance. Explore the latest trends designed for your changing body, only at The Drama Mama Store.
            </p>
            <LocalizedClientLink href="/store" passHref>
              <button className="bg-primary-main w-[119px] text-white py-[8px] md:py-[10px] px-[12px] md:px-[16px] mt-[20px] md:mt-[40px] rounded-[8px]">
                Buy Now
              </button>
            </LocalizedClientLink>
          </div>
        </div>
        <div className="lg:w-[60%] flex justify-center items-center ">
          <ImageSlider images={images} />
        </div>
      </div>
    </div>
  )
}

export default NewArrivals
