import PromoPopup from "@modules/home/components/PromoPopup"
import "styles/globals.css"
import Banner from "../../public/images/contact/Banner.webp"
import { getRegion } from "@lib/data"
import WhatsAppIcon from "@modules/home/components/whatsapp-popup"

export default async function ClientRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const regionData = await getRegion("in")

  return (
    <>
      <PromoPopup
        imageSrc={(regionData?.metadata?.popup_image as string) || Banner.src}
        popUpText={(regionData?.metadata?.popup_text as string) || ""}
      />
      <WhatsAppIcon />
      <main className="relative">{children}</main>
    </>
  )
}
