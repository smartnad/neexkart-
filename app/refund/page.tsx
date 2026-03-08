import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Refund Policy | NeexkartX",
  description: "Refund Policy for NeexkartX Software Development & Services",
};

export default function RefundPage() {
  return (
    <div className="min-h-[80vh] py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="inline-block p-2 px-4 rounded-full bg-emerald-50 text-emerald-600 text-sm font-semibold tracking-wide uppercase mb-6">
          Legal
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8 text-slate-900">
          Refunds & Cancellations
        </h1>

        <div className="prose prose-lg max-w-none text-slate-600">
          <p className="lead text-xl mb-8">
            Our priority at NeexkartX is to deliver exceptional digital
            services. Due to the nature of our software development and digital
            marketing services, our refund policy reflects the non-returnable
            nature of our work.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            General Policy
          </h2>
          <p className="mb-4">
            Because our services (such as Custom Web Development, Android App
            Development, SEO, and Branding) involve significant time, labor, and
            creative resources immediately upon commencement, we generally{" "}
            <strong>do not offer refunds</strong> once work has commenced or a
            project has been initiated.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Cancellation of Services
          </h2>
          <h3 className="text-xl font-semibold mt-6 mb-3 text-slate-800">
            Before Project Commencement
          </h3>
          <p className="mb-4">
            If you change your mind and request a cancellation{" "}
            <strong>before any active work has started</strong> on your project,
            we will honor a cancellation request. We may issue a refund for the
            initial deposit minus an administrative fee covering the costs of
            processing and project setup.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3 text-slate-800">
            After Project Commencement
          </h3>
          <p className="mb-4">
            If a project has already begun and resources have been allocated,
            any deposits or payments made are non-refundable. However, you are
            not obligated to pay the remaining balance if you choose to
            terminate the project, provided no further milestones or
            deliverables have been met.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Milestone Payments
          </h2>
          <p className="mb-4">
            For larger projects, payments are typically split into milestones.
            Acceptance of a milestone deliverable and subsequent payment implies
            satisfaction with the work performed up to that point. Milestone
            payments are strictly non-refundable once paid and cleared.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Late Payments and Abandonment
          </h2>
          <p className="mb-4">
            Projects that are abandoned or stalled by the client for more than
            45 days may be subject to cancellation by NeexkartX. Any payments
            made towards the project will be forfeited to compensate for the
            time and resources held in reserve. Resuming such projects may
            require a new estimate and agreement.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Exceptions
          </h2>
          <p className="mb-4">
            We understand that exceptional circumstances can occur. Management
            will review requests for exceptions on a case-by-case basis. Any
            exceptions made to this policy are at our sole discretion.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 text-slate-900">
            Contact Us
          </h2>
          <p className="mb-4">
            If you have any questions or concerns regarding our Refund &
            Cancellation policy, please reach out to our team:
          </p>
          <ul className="list-disc pl-6 mb-12">
            <li>
              By email:{" "}
              <a
                href="mailto:contact@neexkart.com"
                className="text-emerald-600 hover:underline"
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
