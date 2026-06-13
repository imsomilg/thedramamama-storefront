import Image from "next/image"
import Sunshine from "../../../../../public/images/background/Sunshine.png"
import SunshineModels from "../../../../../public/images/background/people/sunshinemodels.webp"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

function PromotionalCollection() {
  return (
    <>
      <div
        className="bg-cover bg-center w-full flex justify-center items-center max-h-[900px] min-h-[500px]"
        style={{ backgroundImage: `url(${Sunshine.src})` }}
      >
        <div className="w-full h-full flex max-w-[1920px] items-center justify-center md:items-start md:justify-start">
          <div className="w-[50%] h-[100%] hidden justify-center items-end md:flex mt-[45px]">
            <div className=" flex z-10 w-[450px] h-[570px] relative   ">
              <Image src={SunshineModels.src} alt="left" fill />
            </div>
          </div>
          <div className="w-full h-[100%] md:w-[50%] max-w-[520px] flex flex-col justify-center items-center md:items-start md:mt-[194px]">
            <h1 className="font-sacramento text-[30px]  md:text-[50px] font-normal text-primary-main">
              Sunshine state of mind collection
            </h1>
            <p className="text-center md:text-left">
              Made with 100% Pure, breathable cottonIkat stripes reimagined in a
              modern wayBump friendly
            </p>
            <LocalizedClientLink href="/store" passHref>
              <button className="bg-primary-main text-white py-[10px] px-[16px] mt-[40px] rounded-[8px] border border-black-transparent">
                Buy Now
              </button>
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </>
  )
}

export default PromotionalCollection
