// pages/terms.tsx

import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Discover the Drama Mama Store's Terms and Conditions. Learn about our policies on purchases, shipping, returns, and customer rights to ensure a seamless shopping experience.",
}

const TermsOfUse = () => {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-10">
      <section id="terms-of-use">
        <h1 className="text-3xl font-bold mb-4">Terms of Use</h1>
        <p>
          Welcome to The Drama Mama (operated by Abhipraa Enterprises Private
          Limited). By accessing or using our website, you agree to comply with
          the following terms and conditions. If you do not agree with these
          terms, please refrain from using this site.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">1. Use of the Website</h2>
        <ul className="list-disc list-inside">
          <li>You must be at least 18 years old to use this website.</li>
          <li>
            You agree not to use the website for unlawful or prohibited
            activities.
          </li>
          <li>
            The Drama Mama (operated by Abhipraa Enterprises Private Limited)
            reserves the right to refuse service, terminate accounts, or cancel
            orders at its sole discretion.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">2. Intellectual Property</h2>
        <ul className="list-disc list-inside">
          <li>
            All content on this website, including text, graphics, logos,
            images, and software, is the property of The Drama Mama (operated by
            Abhipraa Enterprises Private Limited) and protected by copyright and
            other intellectual property laws.
          </li>
          <li>
            You may not reproduce, duplicate, or copy any portion of this
            website without express written consent from The Drama Mama
            (operated by Abhipraa Enterprises Private Limited).
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">3. Limitation of Liability</h2>
        <ul className="list-disc list-inside">
          <li>
            The Drama Mama (operated by Abhipraa Enterprises Private Limited) is
            not liable for any damages arising from the use of this website or
            from purchasing our products.
          </li>
          <li>
            We are not responsible for any incorrect information, product
            defects, or site errors that may affect your experience.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">4. Changes to Terms</h2>
        <ul className="list-disc list-inside">
          <li>
            We reserve the right to modify these terms at any time without prior
            notice. It is your responsibility to review these terms regularly.
          </li>
        </ul>
      </section>

      <section id="terms-of-sale">
        <h1 className="text-3xl font-bold mb-4">Terms of Sale</h1>
        <p>
          These terms govern the sale of products by The Drama Mama (operated by
          Abhipraa Enterprises Private Limited) through our website.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">1. Pricing and Payment</h2>
        <ul className="list-disc list-inside">
          <li>
            All prices are displayed in [INR], with applicable taxes added at
            checkout.
          </li>
          <li>
            Accepted payment methods include credit cards, debit cards, UPI,
            bank transfer and EMI.
          </li>
          <li>
            Prices may change without prior notice, though this will not affect
            orders already placed.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          2. Order Acceptance and Cancellation
        </h2>
        <ul className="list-disc list-inside">
          <li>
            Your order is an offer to purchase, subject to acceptance by The
            Drama Mama.
          </li>
          <li>
            We reserve the right to cancel any order due to issues with payment,
            stock, or other reasons.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">3. Shipping and Delivery</h2>
        <ul className="list-disc list-inside">
          <li>We ship to [list locations you serve].</li>
          <li>
            Delivery times are estimates and are not guaranteed but vary between
            3 to 45 days of the placement of order. Shipping fees are
            non-refundable once the item has been dispatched.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">4. Product Descriptions</h2>
        <ul className="list-disc list-inside">
          <li>
            The Drama Mama (operated by Abhipraa Enterprises Private Limited)
            strives to ensure that product descriptions are accurate, but we do
            not warrant that the product descriptions or any other content on
            the website are accurate, complete, reliable, current, or
            error-free.
          </li>
        </ul>
      </section>

      <section id="returns-policy">
        <h1 className="text-3xl font-bold mb-4">Returns Policy</h1>
        <p>
          At The Drama Mama (operated by Abhipraa Enterprises Private Limited),
          we want you to be completely satisfied with your purchase. If
          you&apos;re not, here&apos;s our returns policy:
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">1. Eligibility for Returns</h2>
        <ul className="list-disc list-inside">
          <li>
            Items can be returned within [7] days of receiving your order.
          </li>
          <li>
            Items must be unused, in the original packaging, and in the same
            condition that you received them.
          </li>
          <li>
            Certain types of items are non-returnable, such as [custom products,
            perishable goods, etc.].
          </li>
        </ul>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">2. Return Process</h2>
        <ul className="list-disc list-inside">
          <li>
            To initiate a return, please contact us at [customer service email]
            with your order details.
          </li>
          <li>
            Once your return is approved, you will receive instructions on how
            and where to send your item.
          </li>
          <li>
            You are responsible for return shipping costs unless the item was
            damaged or defective.
          </li>
        </ul>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">3. Refunds</h2>
        <ul className="list-disc list-inside">
          <li>
            Once we receive your returned item, we will inspect it and notify
            you of the approval or rejection of your refund.
          </li>
          <li>
            Approved refunds will be processed within [7 Working Days] and a
            credit will be applied to your original method of payment.
          </li>
          <li>Shipping fees are non-refundable.</li>
        </ul>
      </section>

      <section id="privacy-policy">
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <p>
          At The Drama Mama (operated by Abhipraa Enterprises Private Limited),
          we want you to be completely satisfied with your purchase. If
          you&apos;re not, here&apos;s our returns policy:
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">1. Information We Collect</h2>
        <ul className="list-disc list-inside">
          <li>
            We collect personal information such as your name, email address,
            billing and shipping address, and payment details when you place an
            order.
          </li>
          <li>
            We may collect non-personal information like your browser type, IP
            address, and browsing patterns for analytics purposes.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          2. How We Use Your Information
        </h2>
        <ul className="list-disc list-inside">
          <li>
            We use your personal information to process your orders, provide
            customer support, and communicate with you about your order.
          </li>
          <li>
            We do not share your personal information with third parties, except
            as necessary to complete your transaction (e.g., with shipping
            providers or payment processors).
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">3. Security </h2>
        <ul className="list-disc list-inside">
          <li>
            We take reasonable precautions to protect your information from
            unauthorized access, loss, misuse, or alteration.
          </li>
          <li>
            However, no method of transmission over the internet is 100% secure,
            and we cannot guarantee its absolute security.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">4. Cookies </h2>
        <ul className="list-disc list-inside">
          <li>
            Our website uses cookies to enhance your browsing experience. You
            can choose to accept or decline cookies through your browser
            settings.
          </li>
        </ul>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">5. Your Rights </h2>
        <ul className="list-disc list-inside">
          <li>
            You have the right to access, update, or delete your personal
            information. To exercise these rights, please contact us at [email
            address].
          </li>
        </ul>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">6. Changes to This Policy </h2>
        <ul className="list-disc list-inside">
          <li>
            The Drama Mama (operated by Abhipraa Enterprises Private Limited)
            may update this privacy policy from time to time. Any changes will
            be posted on this page.
          </li>
        </ul>
      </section>

      <footer className="mt-10 text-sm text-gray-500">
        <p>This document was last updated on 18th November 2024</p>
      </footer>
    </main>
  )
}

export default TermsOfUse
