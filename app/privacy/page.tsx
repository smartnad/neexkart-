import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | NeexkartX",
  description: "Privacy Policy for NeexkartX",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-[80vh] py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="inline-block p-2 px-4 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold tracking-wide uppercase mb-6">
          Legal
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8 text-slate-900">
          Privacy Policy
        </h1>

        <div className="prose prose-lg max-w-none text-slate-600">
          <p className="lead text-xl mb-8">
            This Privacy Policy describes Our policies and procedures on the
            collection, use and disclosure of Your information when You use the
            Service and tells You about Your privacy rights and how the law
            protects You.
          </p>

          <p className="mb-6">
            We use Your Personal data to provide and improve the Service. By
            using the Service, You agree to the collection and use of
            information in accordance with this Privacy Policy.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Collecting and Using Your Personal Data
          </h2>

          <h3 className="text-xl font-semibold mt-6 mb-3 text-slate-800">
            Types of Data Collected
          </h3>

          <h4 className="text-lg font-medium mt-4 mb-2 text-slate-700">
            Personal Data
          </h4>
          <p className="mb-4">
            While using Our Service, We may ask You to provide Us with certain
            personally identifiable information that can be used to contact or
            identify You. Personally identifiable information may include, but
            is not limited to:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Email address</li>
            <li>First name and last name</li>
            <li>Phone number</li>
            <li>Usage Data</li>
          </ul>

          <h4 className="text-lg font-medium mt-4 mb-2 text-slate-700">
            Usage Data
          </h4>
          <p className="mb-4">
            Usage Data is collected automatically when using the Service. It may
            include information such as Your Device&#39;s Internet Protocol
            address (e.g. IP address), browser type, browser version, the pages
            of our Service that You visit, the time and date of Your visit, the
            time spent on those pages, unique device identifiers and other
            diagnostic data.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Tracking Technologies and Cookies
          </h2>
          <p className="mb-4">
            We use Cookies and similar tracking technologies to track the
            activity on Our Service and store certain information. Tracking
            technologies used are beacons, tags, and scripts to collect and
            track information and to improve and analyze Our Service. The
            technologies We use may include:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              <strong>Cookies or Browser Cookies.</strong> A cookie is a small
              file placed on Your Device. You can instruct Your browser to
              refuse all Cookies or to indicate when a Cookie is being sent.
              However, if You do not accept Cookies, You may not be able to use
              some parts of our Service.
            </li>
            <li>
              <strong>Web Beacons.</strong> Certain sections of our Service and
              our emails may contain small electronic files known as web beacons
              (also referred to as clear gifs, pixel tags, and single-pixel
              gifs) that permit the Company, for example, to count users who
              have visited those pages or opened an email and for other related
              website statistics.
            </li>
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Use of Your Personal Data
          </h2>
          <p className="mb-4">
            The Company may use Personal Data for the following purposes:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              <strong>To provide and maintain our Service</strong>, including to
              monitor the usage of our Service.
            </li>
            <li>
              <strong>To manage Your Account:</strong> to manage Your
              registration as a user of the Service. The Personal Data You
              provide can give You access to different functionalities of the
              Service that are available to You as a registered user.
            </li>
            <li>
              <strong>For the performance of a contract:</strong> the
              development, compliance and undertaking of the purchase contract
              for the products, items or services You have purchased or of any
              other contract with Us through the Service.
            </li>
            <li>
              <strong>To contact You:</strong> To contact You by email,
              telephone calls, SMS, or other equivalent forms of electronic
              communication, such as a mobile application&#39;s push
              notifications regarding updates or informative communications
              related to the functionalities, products or contracted services,
              including the security updates, when necessary or reasonable for
              their implementation.
            </li>
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Security of Your Personal Data
          </h2>
          <p className="mb-4">
            The security of Your Personal Data is important to Us, but remember
            that no method of transmission over the Internet, or method of
            electronic storage is 100% secure. While We strive to use
            commercially acceptable means to protect Your Personal Data, We
            cannot guarantee its absolute security.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Contact Us
          </h2>
          <p className="mb-4">
            If you have any questions about this Privacy Policy, You can contact
            us:
          </p>
          <ul className="list-disc pl-6 mb-12">
            <li>
              By email:{" "}
              <a
                href="mailto:contact@neexkart.com"
                className="text-blue-600 hover:underline"
              >
                contact@neexkart.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
