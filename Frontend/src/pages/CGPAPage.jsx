import { PageHeading } from '../components/common/PageHeading';
import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { useCuetResults } from '../features/cgpa/hooks/useCuetResults';
import { CuetResultConnectCard } from '../features/cgpa/components/CuetResultConnectCard';
import { ResultSyncStatus } from '../features/cgpa/components/ResultSyncStatus';
import { CgpaAnalytics } from '../features/cgpa/components/CgpaAnalytics';
import { ReadOnlySemesterCard } from '../features/cgpa/components/ReadOnlySemesterCard';
import { TargetCgpaPredictor } from '../features/cgpa/components/TargetCgpaPredictor';
import { Modal } from '../components/common/Modal';

export const CGPAPage = () => {
  const {
    resultData,
    isLoading,
    error,
    diagnostics,
    isCached,
    importFromHtml,
    clearResults
  } = useCuetResults();

  const [isReimportModalOpen, setIsReimportModalOpen] = useState(false);

  const hasResults = Boolean(resultData && resultData.semesters && resultData.semesters.length > 0);

  const handleImportHtmlAndClose = async (html) => {
    await importFromHtml(html);
    setIsReimportModalOpen(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <PageHeading title="Academic results" description="Explore your CUET grades, semester trends, and target CGPA." />
        </div>
      </div>

      {/* STATE 1: NO RESULTS IMPORTED -> SHOW HTML IMPORT CARD */}
      {!hasResults && (
        <div className="space-y-8">
          <CuetResultConnectCard
            onImportHtml={importFromHtml}
            isLoading={isLoading}
            error={error}
            diagnostics={diagnostics}
          />
        </div>
      )}

      {/* STATE 2: RESULTS AVAILABLE -> SHOW READ-ONLY OFFICIAL DASHBOARD */}
      {hasResults && (
        <div className="space-y-8">
          {/* Official Sync Status Banner */}
          <ResultSyncStatus
            student={resultData.student}
            fetchedAt={resultData.fetchedAt}
            isSavedCopy={isCached || resultData.isSavedCopy}
            source={resultData.source}
            onOpenImport={() => setIsReimportModalOpen(true)}
            onClear={clearResults}
            isLoading={isLoading}
          />

          {/* Core Analytics, Charts & Interactive What-If Simulator */}
          <CgpaAnalytics
            semesters={resultData.semesters}
            overall={resultData.overall}
            failedCourses={resultData.failedCourses || []}
          />

          {/* Interactive Target CGPA Projection Calculator */}
          <TargetCgpaPredictor
            currentCgpa={Number(resultData.overall?.cgpa || resultData.overall?.calculatedCgpa || 3.80)}
            completedCredits={Number(resultData.overall?.completedCredits || 0)}
          />

          {/* Read-Only Semesters Breakdown List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  Published Semester Records ({resultData.semesters.length})
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Official read-only course records, credit weights, quality points, and term GPAs
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {resultData.semesters.map((sem, idx) => (
                <ReadOnlySemesterCard
                  key={sem.id || `sem-${idx}`}
                  semester={sem}
                  defaultExpanded={idx === resultData.semesters.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* RE-IMPORT MODAL */}
      <Modal
        isOpen={isReimportModalOpen}
        onClose={() => setIsReimportModalOpen(false)}
        title="Update / Re-import CUET Academic Results"
      >
        <div className="p-2">
          <CuetResultConnectCard
            onImportHtml={handleImportHtmlAndClose}
            isLoading={isLoading}
            error={error}
            diagnostics={diagnostics}
          />
        </div>
      </Modal>
    </div>
  );
};

export default CGPAPage;
