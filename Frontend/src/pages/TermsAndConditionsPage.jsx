import React from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Brand } from '../components/common/Brand';

const sections = [
  {
    title: '1. About StudySync',
    paragraphs: ['StudySync is a student productivity and academic management platform that helps users organize academic schedules, attendance records, assessments, study routines, financial tracking, tuition management, and other educational activities.']
  },
  {
    title: '2. Account Registration',
    paragraphs: [
      'You may create an account using Google Sign-In or other authentication methods provided by StudySync.',
      'By registering, you agree to:',
      '- Provide accurate account information.',
      '- Maintain the security of your account.',
      '- Accept responsibility for all activity under your account.',
      '- Notify us immediately of any unauthorized account access.',
      'You are responsible for keeping your login credentials secure.'
    ]
  },
  {
    title: '3. Google Authentication',
    paragraphs: [
      'When you sign in using Google, StudySync may access:',
      '- Your name',
      '- Email address',
      '- Profile picture (if available)',
      '- Google account identifier required for authentication',
      'StudySync never receives or stores your Google password.'
    ]
  },
  {
    title: '4. User Content',
    paragraphs: [
      'You retain ownership of any information you enter into StudySync, including:',
      '- Academic records',
      '- Class schedules',
      '- Attendance information',
      '- Assignments and assessments',
      '- Study plans',
      '- Financial records',
      '- Tuition-related information',
      'You grant StudySync permission to store and process such information solely for providing platform functionality.'
    ]
  },
  {
    title: '5. Acceptable Use',
    paragraphs: [
      'You agree not to:',
      '- Violate any applicable laws or regulations.',
      '- Attempt unauthorized access to StudySync systems.',
      '- Upload malicious software or harmful content.',
      '- Interfere with platform operations.',
      '- Use the service for fraudulent activities.'
    ]
  },
  {
    title: '6. Data Storage and Availability',
    paragraphs: [
      'StudySync aims to provide reliable service but does not guarantee uninterrupted availability.',
      'We may perform maintenance, updates, or improvements that temporarily affect access.'
    ]
  },
  {
    title: '7. Intellectual Property',
    paragraphs: [
      'The StudySync platform, branding, software, design, and related materials are owned by StudySync and protected by applicable intellectual property laws.',
      'You may not copy, distribute, modify, or reverse-engineer any part of the platform without permission.'
    ]
  },
  {
    title: '8. Limitation of Liability',
    paragraphs: [
      'StudySync is provided on an "as available" basis.',
      'To the maximum extent permitted by law, StudySync shall not be liable for any indirect, incidental, special, or consequential damages resulting from platform usage, service interruptions, or data loss.'
    ]
  },
  {
    title: '9. Account Suspension',
    paragraphs: [
      'StudySync reserves the right to suspend or terminate accounts that:',
      '- Violate these Terms & Conditions.',
      '- Engage in abusive or malicious behavior.',
      '- Threaten platform security.'
    ]
  },
  {
    title: '10. Changes to Terms',
    paragraphs: [
      'We may modify these Terms & Conditions from time to time.',
      'Continued use of StudySync after updates becomes effective constitutes acceptance of the revised terms.'
    ]
  },
  {
    title: '11. Contact',
    paragraphs: ['For questions regarding these Terms & Conditions, please contact:', 'Email: support@studysync.app']
  },
  {
    title: '12. User Consent',
    paragraphs: [
      'By accessing or using StudySync, you confirm that:',
      '- You have read these Terms & Conditions.',
      '- You understand them.',
      '- You agree to be legally bound by them.'
    ]
  }
];

export const TermsAndConditionsPage = () => (
  <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="StudySync home" className="text-slate-900 dark:text-white"><Brand /></Link>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
          <Printer className="h-4 w-4" />
          <span>Print</span>
        </button>
      </div>
    </header>

    <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link to="/login" className="mb-8 inline-flex items-center gap-2 text-xs font-bold text-brand-700 transition hover:text-brand-800 dark:text-brand-300">
        <ArrowLeft className="h-4 w-4" />
        Back to StudySync
      </Link>

      <article className="rounded-3xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-12 dark:border-slate-800 dark:bg-slate-900">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">Legal</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Terms &amp; Conditions</h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Effective Date: December 9, 2026</p>
        <p className="mt-8 text-sm leading-7 text-slate-600 dark:text-slate-300">Welcome to StudySync.</p>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          These Terms &amp; Conditions govern your access to and use of the StudySync platform and services. By creating an account, signing in with Google, or using StudySync, you agree to be bound by these terms.
        </p>

        <div className="mt-8 space-y-8">
          {sections.map(section => (
            <section key={section.title}>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map(paragraph => paragraph.startsWith('- ') ? (
                  <p key={paragraph} className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {paragraph.slice(2)}
                  </p>
                ) : (
                  <p key={paragraph} className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  </div>
);

export default TermsAndConditionsPage;
