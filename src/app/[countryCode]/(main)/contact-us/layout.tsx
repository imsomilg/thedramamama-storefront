import { Metadata } from "next"

export const metadata: Metadata = {
    title: `Contact Us - The Drama Mama Store`,
    description: `Get in touch with the Drama Mama Store! Contact us for inquiries, support, or feedback. We're here to assist you with your shopping experience."`,
  }

export default async function PageLayout(props: { children: React.ReactNode }) {
  return (
    <>
      {props.children}
    </>
  )
}
