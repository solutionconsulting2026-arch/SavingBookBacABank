import React, { useEffect } from 'react';
import { useJourneyStore } from './store/useJourneyStore';
import { UtilityBar } from './components/layout/UtilityBar';
import { Header } from './components/layout/Header';
import { StepperRail } from './components/layout/StepperRail';
import { Footer } from './components/layout/Footer';

// Steps
import { A0_LandingPage } from './components/steps/A0_LandingPage';
import { A1_Registration } from './components/steps/A1_Registration';
import { A2_EKYCBiometrics } from './components/steps/A2_EKYCBiometrics';
import { A3_SavingsBookSelection } from './components/steps/A3_SavingsBookSelection';
import { A4_LoanDetails } from './components/steps/A4_LoanDetails';
import { A5_AutomatedAssessment } from './components/steps/A5_AutomatedAssessment';
import { A6_EContractSigning } from './components/steps/A6_EContractSigning';
import { A7_DisbursementConfirmation } from './components/steps/A7_DisbursementConfirmation';

// Modals & Panels
import { ApplicationTrackerModal } from './components/tracker/ApplicationTrackerModal';
import { BranchBookingModal } from './components/o2o/BranchBookingModal';
import { NotificationsDrawer } from './components/notifications/NotificationsDrawer';
import { DemoScenarioController } from './components/demo/DemoScenarioController';

export function App() {
  const { currentStep, setStep, openTracker, openO2OModal, language } = useJourneyStore();

  // Keep HTML lang attribute and page title in sync with user selected language
  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'vi'
        ? 'BAC A BANK — Vay Cầm Cố Sổ Tiết Kiệm (CCSTK) Trực Tuyến'
        : 'BAC A BANK — Savings Book–Secured Online Loan (CCSTK)';
  }, [language]);

  // Hash-based routing synchronization for demos
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#landing' || hash === '#') {
        setStep(0);
      } else if (hash.startsWith('#step-')) {
        const stepNum = parseInt(hash.replace('#step-', ''), 10);
        if (!isNaN(stepNum) && stepNum >= 1 && stepNum <= 7) {
          setStep(stepNum);
        }
      } else if (hash === '#tracker') {
        openTracker(true);
      } else if (hash === '#branch-booking') {
        openO2OModal(true);
      }
    };

    // Initialize from URL
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [setStep, openTracker, openO2OModal]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7FB] text-[#5B6475] font-sans antialiased">
      {/* 1. Thin Regulatory Utility Bar */}
      <UtilityBar />

      {/* 2. Global Brand Header */}
      <Header />

      {/* 3. Main Content Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {currentStep === 0 ? (
          /* Landing Screen (A0) */
          <A0_LandingPage />
        ) : (
          /* 7-Step Journey Shell */
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Rail: 7-Step Stepper */}
            <StepperRail />

            {/* Right Area: Dynamic Step Panels */}
            {currentStep === 1 && <A1_Registration />}
            {currentStep === 2 && <A2_EKYCBiometrics />}
            {currentStep === 3 && <A3_SavingsBookSelection />}
            {currentStep === 4 && <A4_LoanDetails />}
            {currentStep === 5 && <A5_AutomatedAssessment />}
            {currentStep === 6 && <A6_EContractSigning />}
            {currentStep === 7 && <A7_DisbursementConfirmation />}
          </div>
        )}
      </main>

      {/* 4. Global Footer */}
      <Footer />

      {/* Global Modals & Drawers */}
      <ApplicationTrackerModal />
      <BranchBookingModal />
      <NotificationsDrawer />
      <DemoScenarioController />
    </div>
  );
}

export default App;
