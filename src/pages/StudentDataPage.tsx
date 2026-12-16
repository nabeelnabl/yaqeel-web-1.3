import React from 'react';
import { SEO } from '../components/SEO';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const StudentDataPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SEO
        title="Student Data Requests | Yaqeel"
        description="How students and parents can correct or delete their data in the Yaqeel Student app."
        canonical="https://www.yaqeel.com/student-data"
      />
      <Navbar />

      {/* Header */}
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 border-b border-line text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="h-display text-4xl sm:text-5xl md:text-6xl text-ink">
            Student Data Requests
          </h1>

          <p className="mt-4 text-base sm:text-lg text-mute max-w-xl mx-auto leading-relaxed">
            For students and parents who use the Yaqeel Student app.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-24 max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-line shadow-xs space-y-10 text-ink/80 leading-relaxed text-sm sm:text-base">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              To correct or delete school records
            </h2>
            <p>
              Attendance, exam marks, fees and student details are added and owned by your school. Ask the school office to correct or delete them. The school can also remove your mobile number, and the app will then stop showing the student.
            </p>
          </div>

          <hr className="border-neutral-200/70" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              To delete your sign-in account
            </h2>
            <p>
              Write to{' '}
              <a
                href="mailto:support@yaqeel.com?subject=Delete%20student%20sign-in"
                className="text-blue-600 underline"
              >
                support@yaqeel.com
              </a>{' '}
              with the subject "Delete student sign-in". Include the mobile number you use in the app and the name of the school. We may contact you on that number to check that the request is from you.
            </p>
          </div>

          <hr className="border-neutral-200/70" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              What is deleted
            </h2>
            <p>
              Your sign-in account: your mobile number and account ID used for signing in to the app. Records kept by the school are not deleted by this request. Please ask the school for those.
            </p>
          </div>

          <hr className="border-neutral-200/70" />

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 font-display mb-3">
              If your school does not reply
            </h2>
            <p>
              Write to{' '}
              <a href="mailto:support@yaqeel.com" className="text-blue-600 underline">
                support@yaqeel.com
              </a>{' '}
              and we will pass your request to the school.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
