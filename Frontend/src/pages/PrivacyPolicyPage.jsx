import React from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Brand } from '../components/common/Brand';

const sections = [
  {
    title: '1. Information We Collect',
    paragraphs: [
      'Information You Provide',
      'We may collect:',
      '- Name',
      '- Email address',
      '- Profile information',
      '- Academic records',
      '- Schedules and routines',
      '- Attendance records',
      '- Assessment information',
      '- Financial and budgeting records',
      '- Tuition-related records',
      'Information Obtained Through Google Sign-In',
      'When you use Google authentication, we may access:',
      '- Google account name',
      '- Email address',
      '- Profile picture (if available)',
      '- Unique Google account identifier',
      'We do not receive your Google password.'
    ]
  },
  {
    title: '2. How We Use Information',
    paragraphs: [
      'We use collected information to:',
      '- Create and manage user accounts.',
      '- Provide StudySync services.',
      '- Synchronize academic and productivity data.',
      '- Improve user experience.',
      '- Maintain platform security.',
      '- Respond to support requests.',
      '- Develop and improve platform features.'
    ]
  },
  {
    title: '3. Data Storage',
    paragraphs: [
      'Your information is stored using secure cloud infrastructure and reasonable security measures designed to protect against unauthorized access, loss, misuse, or disclosure.',
      'However, no online service can guarantee absolute security.'
    ]
  },
  {
    title: '4. Data Sharing',
    paragraphs: [
      'StudySync does not sell or rent personal information.',
      'We may share information only when:',
      '- Required by law.',
      '- Necessary to protect platform security.',
      '- Required to comply with legal obligations.',
      '- Needed for infrastructure and service operation through trusted service providers.'
    ]
  },
  {
    title: '5. Google User Data',
    paragraphs: [
      'If Google services are connected to your account:',
      '- We access only the permissions you authorize.',
      '- We use Google data solely to provide requested functionality.',
      '- We do not sell Google user data.',
      '- You may revoke access at any time through your Google Account settings.'
    ]
  },
  {
    title: '6. Data Retention',
    paragraphs: ['We retain information only for as long as necessary to provide services, comply with legal obligations, resolve disputes, and maintain platform integrity.']
  },
  {
    title: '7. Your Rights',
    paragraphs: [
      'You may:',
      '- Access your account information.',
      '- Update inaccurate information.',
      '- Request account deletion.',
      '- Disconnect Google Sign-In permissions.',
      'Subject to applicable legal requirements, deletion requests will be processed within a reasonable period.'
    ]
  },
  {
    title: '8. Children\'s Privacy',
    paragraphs: ['StudySync is intended for students and educational users. Users should use the platform in accordance with applicable local laws regarding digital services and consent.']
  },
  {
    title: '9. Changes to This Policy',
    paragraphs: [
      'We may update this Privacy Policy periodically.',
      'Any changes will be posted on this page with an updated effective date.'
    ]
  },
  {
    title: '10. Contact',
    paragraphs: ['For privacy-related inquiries, contact:', 'Email: support@studysync.app']
  },
  {
    title: '11. Consent',
    paragraphs: ['By using StudySync or signing in with Google, you acknowledge that you have read and understood this Privacy Policy and consent to the collection and use of information as described herein.']
  }
];

export const PrivacyPolicyPage = () => (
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
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Effective Date: December 9, 2026</p>
        <p className="mt-8 text-sm leading-7 text-slate-600 dark:text-slate-300">
          StudySync values your privacy and is committed to protecting your personal information.
        </p>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          This Privacy Policy explains how we collect, use, store, and safeguard your information when you use StudySync.
        </p>

        <div className="mt-8 space-y-8">
          {sections.map(section => (
            <section key={section.title}>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map(paragraph => {
                  if (paragraph === 'Information You Provide' || paragraph === 'Information Obtained Through Google Sign-In') {
                    return <h3 key={paragraph} className="pt-2 text-sm font-bold text-slate-900 dark:text-white">{paragraph}</h3>;
                  }
                  return (
                    <p key={paragraph} className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {paragraph.startsWith('- ') ? paragraph.slice(2) : paragraph}
                    </p>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  </div>
);

export default PrivacyPolicyPage;
