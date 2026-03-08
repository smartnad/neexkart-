import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | NeexkartX",
  description: "Terms and Conditions for NeexkartX",
};

export default function TermsPage() {
  return (
    <div className="min-h-[80vh] py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="inline-block p-2 px-4 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold tracking-wide uppercase mb-6">
          Legal
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8 text-slate-900">
          Terms & Conditions
        </h1>

        <div className="prose prose-lg max-w-none text-slate-600">
          <p className="lead text-xl mb-8">
            Please read these terms and conditions carefully before using Our
            Service.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Interpretation and Definitions
          </h2>
          <h3 className="text-xl font-semibold mt-6 mb-3 text-slate-800">
            Interpretation
          </h3>
          <p className="mb-4">
            The words of which the initial letter is capitalized have meanings
            defined under the following conditions. The following definitions
            shall have the same meaning regardless of whether they appear in
            singular or in plural.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3 text-slate-800">
            Definitions
          </h3>
          <p className="mb-4">
            For the purposes of these Terms and Conditions:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              <strong>Company</strong> (referred to as either &quot;the
              Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot;
              in this Agreement) refers to NeexkartX Development.
            </li>
            <li>
              <strong>Device</strong> means any device that can access the
              Service such as a computer, a cellphone or a digital tablet.
            </li>
            <li>
              <strong>Service</strong> refers to the Website and digital
              services we offer.
            </li>
            <li>
              <strong>Website</strong> refers to NeexkartX, accessible from{" "}
              <Link href="/" className="text-indigo-600 hover:underline">
                our website
              </Link>
              .
            </li>
            <li>
              <strong>You</strong> means the individual accessing or using the
              Service, or the company, or other legal entity on behalf of which
              such individual is accessing or using the Service, as applicable.
            </li>
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Acknowledgment
          </h2>
          <p className="mb-4">
            These are the Terms and Conditions governing the use of this Service
            and the agreement that operates between You and the Company. These
            Terms and Conditions set out the rights and obligations of all users
            regarding the use of the Service.
          </p>
          <p className="mb-4">
            Your access to and use of the Service is conditioned on Your
            acceptance of and compliance with these Terms and Conditions. These
            Terms and Conditions apply to all visitors, users and others who
            access or use the Service.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Links to Other Websites
          </h2>
          <p className="mb-4">
            Our Service may contain links to third-party web sites or services
            that are not owned or controlled by the Company.
          </p>
          <p className="mb-4">
            We have no control over, and assume no responsibility for, the
            content, privacy policies, or practices of any third party web sites
            or services. You further acknowledge and agree that the Company
            shall not be responsible or liable, directly or indirectly, for any
            damage or loss caused or alleged to be caused by or in connection
            with the use of or reliance on any such content, goods or services
            available on or through any such web sites or services.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Translation Interpretation
          </h2>
          <p className="mb-4">
            These Terms and Conditions may have been translated if We have made
            them available to You on our Service. You agree that the original
            English text shall prevail in the case of a dispute.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Changes to These Terms and Conditions
          </h2>
          <p className="mb-4">
            We reserve the right, at Our sole discretion, to modify or replace
            these Terms at any time. If a revision is material We will make
            reasonable efforts to provide at least 30 days&#39; notice prior to
            any new terms taking effect. What constitutes a material change will
            be determined at Our sole discretion.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Contact Us
          </h2>
          <p className="mb-4">
            If you have any questions about these Terms and Conditions, You can
            contact us:
          </p>
          <ul className="list-disc pl-6 mb-12">
            <li>
              By email:{" "}
              <a
                href="mailto:contact@neexkart.com"
                className="text-indigo-600 hover:underline"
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
