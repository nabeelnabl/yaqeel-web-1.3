import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SEO
        title="Privacy Policy | Yaqeel"
        description="How Yaqeel collects, uses and protects data."
        canonical="https://www.yaqeel.com/privacy"
      />
      <Navbar />

      {/* Header */}
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 border-b border-line text-center">
        <div className="max-w-4xl mx-auto px-6">
          <p className="eyebrow mb-4">Legal Disclosures</p>

          <h1 className="h-display text-4xl sm:text-5xl md:text-6xl text-ink">
            Privacy Policy
          </h1>

          <p className="mt-4 text-base sm:text-lg text-mute max-w-xl mx-auto leading-relaxed">
            Your privacy matters to us. This policy explains what data we collect, how we process it, and how we protect it.
          </p>

          <span className="inline-block mt-4 text-xs font-mono text-mute">
            Last updated: December 2026
          </span>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16 sm:py-24 max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-line shadow-xs space-y-10 text-ink/80 leading-relaxed text-sm sm:text-base">
          
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              1. Information We Collect
            </h2>
            <p>
              We collect information you provide directly when you create an account, register your institution, or contact our support team. This includes your administrative name, email address, phone number, and institution details.
            </p>
            <p className="mt-3">
              We also automatically collect certain technical data when you interact with the Yaqeel platform &mdash; such as your IP address, device type, operating system version, and system usage patterns &mdash; to help us maintain and improve platform security.
            </p>
          </div>

          <hr className="border-neutral-200/70" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              2. How We Use Your Information
            </h2>
            <p>We use the collected information solely to:</p>
            <ul className="list-disc pl-6 mt-3 space-y-2 text-neutral-600">
              <li>Provide, operate, and maintain the Yaqeel platform and mobile applications.</li>
              <li>Process transactions and manage subscription cycles.</li>
              <li>Send critical administrative notices, such as attendance confirmations, fee receipts, and security alerts.</li>
              <li>Respond to customer support requests and diagnose technical issues.</li>
              <li>Improve platform performance and user experience across handheld devices.</li>
            </ul>
          </div>

          <hr className="border-neutral-200/70" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              3. Data Retention &amp; Security
            </h2>
            <p>
              We implement industry-standard administrative, physical, and technical security safeguards to prevent unauthorised access, alteration, or disclosure of your educational data. All communications between the mobile application and our servers are encrypted via SSL/TLS.
            </p>
            <p className="mt-3">
              We retain institutional data only for as long as your account remains active or as required to fulfill our legal obligations and resolve disputes.
            </p>
          </div>

          <hr className="border-neutral-200/70" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              4. Third-Party Sharing
            </h2>
            <p>
              Yaqeel does not sell, rent, or monetize student, teacher, or institutional data to advertisers or third parties under any circumstances. We share information only with trusted infrastructure providers (such as cloud database hosts and SMS/WhatsApp gateway providers) strictly as necessary to execute core application functionality.
            </p>
          </div>

          <hr className="border-neutral-200/70" />

          <div id="student-app" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              5. Yaqeel Student App (Students and Parents)
            </h2>
            <div className="space-y-4">
              <p>
                Yaqeel Student lets students and parents view the records their school, tuition centre or madrasa keeps in Yaqeel.
              </p>
              <p>
                <strong className="font-semibold text-neutral-900">What we use.</strong> Your mobile number, to sign you in, and an account ID linked to it. After you sign in, the app shows the records your school has added: name, photo, class, attendance, exam marks and, if the school has turned it on, fees and receipts.
              </p>
              <p>
                <strong className="font-semibold text-neutral-900">How you sign in.</strong> We send a code to your mobile number by SMS or WhatsApp. The companies that deliver the message receive your number and the code so they can deliver it. Your sign-in is kept on your phone until you sign out.
              </p>
              <p>
                <strong className="font-semibold text-neutral-900">What we do not do.</strong> The app has no ads and no tracking. We do not sell student data. You cannot change school records or pay fees in the app.
              </p>
              <p>
                <strong className="font-semibold text-neutral-900">Who can see a student&apos;s records.</strong> In this app, records are shown only to a person signed in with the mobile number the school has saved for that student. The school&apos;s own staff see them in Yaqeel.
              </p>
              <p>
                <strong className="font-semibold text-neutral-900">Children.</strong> Student records are added by the school, not collected from the child. If a child uses the app, it should be with the permission of a parent or the school.
              </p>
              <p>
                <strong className="font-semibold text-neutral-900">Correcting or deleting data.</strong> The school owns these records. To correct or delete them, or to stop a mobile number from seeing them, ask your school. To delete your sign-in account, or if your school does not reply, see{' '}
                <Link to="/student-data" className="text-blue-600 underline">
                  Student data requests
                </Link>
                .
              </p>
            </div>
          </div>

          <hr className="border-neutral-200/70" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              6. Contact Us
            </h2>
            <p>
              If you have any questions or concerns regarding our privacy practices or this Privacy Policy, please contact our data compliance desk at:
            </p>
            <div className="mt-4 p-5 rounded-2xl bg-neutral-50 border border-neutral-200/70 text-xs sm:text-sm font-medium space-y-1">
              <p className="text-neutral-900 font-bold">Yaqeel Privacy &amp; Data Compliance</p>
              <p>Email: <a href="mailto:support@yaqeel.com" className="text-blue-600 underline">support@yaqeel.com</a></p>
              <p>Phone: +91 85900 28549</p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};
