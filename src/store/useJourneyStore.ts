import { create } from 'zustand';
import {
  Language,
  CustomerProfile,
  SavingsBook,
  LoanApplication,
  AssessmentItem,
  AssessmentOutcome,
  ContractDocument,
  TrackerStage,
  NotificationItem,
  DemoScenarioId,
} from '../types';

interface JourneyState {
  // Global
  language: Language;
  currentStep: number; // 0: Landing, 1-7: Steps
  isTrackerOpen: boolean;
  isNotificationsOpen: boolean;
  isO2OModalOpen: boolean;
  isDemoPanelOpen: boolean;

  // Demo Scenario
  scenario: DemoScenarioId;

  // Customer Data
  customer: CustomerProfile;
  registration: {
    customerType: 'citizen' | 'foreign';
    phone: string;
    cccd: string;
    otp: string;
    otpSent: boolean;
    otpVerified: boolean;
    consentD13: boolean;
    consentCIC: boolean;
    consentETran: boolean;
  };

  // eKYC State (CCCD Photo OCR)
  ekyc: {
    ocrFrontUploaded: boolean;
    ocrBackUploaded: boolean;
    ocrScanning: boolean;
    ocrVerified: boolean;
    ocrConfidence: number;
  };

  // Collateral Savings Books
  savingsBooks: SavingsBook[];
  selectedBookNos: string[];
  paperBookUploaded: boolean;
  thirdPartyConsentPending: boolean;
  thirdPartyConsentGranted: boolean;

  // Loan Details
  loan: LoanApplication;

  // Assessment
  assessmentStatus: 'idle' | 'running' | 'completed';
  assessmentItems: AssessmentItem[];
  assessmentOutcome: AssessmentOutcome;

  // Contracts
  activeDocIndex: number;
  documents: ContractDocument[];
  hasScrolledAllDocs: boolean;
  isSigningModalOpen: boolean;
  isSigned: boolean;
  signOtp: string;

  // Disbursement
  disbursementStep: number; // 0 to 4
  isDisbursed: boolean;
  npsScore: number | null;

  // Tracker & SLA
  trackerStages: TrackerStage[];
  additionalDocRequested: boolean;
  additionalDocUploaded: boolean;
  uploadedFileName: string | null;

  // Notifications (SMS / Email)
  notifications: NotificationItem[];

  // Actions
  toggleLanguage: () => void;
  setStep: (step: number) => void;
  openTracker: (open?: boolean) => void;
  openNotifications: (open?: boolean) => void;
  openO2OModal: (open?: boolean) => void;
  openDemoPanel: (open?: boolean) => void;
  toggleDemoPanel: () => void;
  setScenario: (scenario: DemoScenarioId) => void;
  fastForwardApproval: () => void;
  resetDemo: () => void;

  // Registration Actions
  updateRegistration: (data: Partial<JourneyState['registration']>) => void;
  sendRegistrationOtp: () => void;
  verifyRegistrationOtp: (otp: string) => boolean;

  // eKYC Actions
  uploadOcrFront: () => void;
  uploadOcrBack: () => void;
  autoScanBothSides: () => void;

  // Savings Book Actions
  toggleSelectBook: (bookNo: string) => void;
  uploadPaperSavingsBook: () => void;
  requestThirdPartyConsent: () => void;
  grantThirdPartyConsent: () => void;

  // Loan Config Actions
  setLoanAmount: (amount: number) => void;
  setLoanTenor: (tenor: number) => void;
  setLoanPurpose: (purpose: LoanApplication['purpose'], detail?: string) => void;
  setRepaymentMethod: (method: LoanApplication['repaymentMethod']) => void;

  // Assessment Actions
  startAssessment: () => void;

  // Contracts Actions
  setActiveDocIndex: (index: number) => void;
  markDocViewed: (index: number) => void;
  openSigningModal: (open?: boolean) => void;
  executeSignature: (otp: string) => boolean;

  // Disbursement Actions
  startDisbursement: () => void;
  setNpsScore: (score: number) => void;

  // Tracker Actions
  uploadAdditionalDocument: (fileName: string) => void;
}

const initialCustomer: CustomerProfile = {
  cif: 'BAB0045821',
  fullName: 'Nguyễn Thị Lan',
  dob: '14/03/1988',
  cccd: '001188012345',
  issueDate: '10/05/2021',
  issuePlace: 'Cục Cảnh sát QLHC về TTXH',
  mobile: '0912 345 678',
  email: 'lan.nguyen@gmail.com',
  address: '25 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội',
  currentAccount: '1210 0458 2101',
  managingBranch: 'Chi nhánh Hà Nội – PGD Lý Thường Kiệt',
  isExistingCustomer: true,
};

const initialBooks: SavingsBook[] = [
  {
    bookNo: 'STK-2025-118742',
    typeLabelVi: '12 tháng, lãi cuối kỳ',
    typeLabelEn: '12-month, interest at maturity',
    principal: 800000000,
    interestRate: 5.8,
    openDate: '20/02/2026',
    maturityDate: '20/02/2027',
    remainingDays: 340,
    eligible: true,
  },
  {
    bookNo: 'STK-2026-004519',
    typeLabelVi: '6 tháng, lĩnh lãi định kỳ hàng tháng',
    typeLabelEn: '6-month, monthly interest payment',
    principal: 350000000,
    interestRate: 5.1,
    openDate: '05/07/2026',
    maturityDate: '05/01/2027',
    remainingDays: 145,
    eligible: true,
  },
  {
    bookNo: 'STK-2025-097310',
    typeLabelVi: '3 tháng, lãi cuối kỳ',
    typeLabelEn: '3-month, interest at maturity',
    principal: 120000000,
    interestRate: 4.2,
    openDate: '01/08/2026',
    maturityDate: '01/11/2026',
    remainingDays: 18,
    eligible: false,
    ineligibleReasonVi: 'Thời hạn còn lại dưới 30 ngày (còn 18 ngày)',
    ineligibleReasonEn: 'Maturity < 30 days remaining (18 days left)',
  },
  {
    bookNo: 'STK-2024-066201',
    typeLabelVi: '24 tháng, tích lũy',
    typeLabelEn: '24-month, accumulation',
    principal: 1500000000,
    interestRate: 6.1,
    openDate: '15/01/2025',
    maturityDate: '15/01/2027',
    remainingDays: 275,
    eligible: false,
    ineligibleReasonVi: 'Sổ đang phong tỏa bảo đảm cho khoản vay HĐTD-2025-081',
    ineligibleReasonEn: 'Already pledged as collateral for loan HĐTD-2025-081',
  },
];

const initialAssessmentItems: AssessmentItem[] = [
  {
    id: 'ekyc',
    titleVi: 'Định danh điện tử & Dữ liệu dân cư C06',
    titleEn: 'Identity & eKYC National Database Check',
    sourceVi: 'Dịch vụ eKYC / BCA C06',
    sourceEn: 'eKYC Service / MoPS C06',
    status: 'pending',
    resultDetailVi: 'Khớp 100% CSDLQG Dân cư · Sinh trắc học 98,6%',
    resultDetailEn: '100% Match with Population DB · Biometric 98.6%',
  },
  {
    id: 'cic',
    titleVi: 'Tra cứu thông tin tín dụng quốc gia (CIC)',
    titleEn: 'National Credit Information (CIC) Report',
    sourceVi: 'Trung tâm Tín dụng Quốc gia CIC',
    sourceEn: 'State Bank CIC Gateway',
    status: 'pending',
    resultDetailVi: 'Nhóm 1 — Lịch sử tín dụng chuẩn, không nợ xấu',
    resultDetailEn: 'Group 1 — Clean credit history, no overdue',
  },
  {
    id: 'aml',
    titleVi: 'Rà soát danh sách cấm vận, PEP & Phòng chống rửa tiền',
    titleEn: 'AML / Sanctions / Politically Exposed Persons',
    sourceVi: 'Hệ thống AML Quốc tế & Cục PCRT',
    sourceEn: 'AML Screening / SBV Registry',
    status: 'pending',
    resultDetailVi: 'Không trùng khớp danh sách đen / Không PEP',
    resultDetailEn: 'No sanctions match / Non-PEP verified',
  },
  {
    id: 'watchlist',
    titleVi: 'Kiểm tra danh sách cảnh báo nội bộ BAC A BANK',
    titleEn: 'Internal Watchlist & Blacklist Screening',
    sourceVi: 'Dữ liệu Quản lý rủi ro BAC A BANK',
    sourceEn: 'Bac A Bank Risk Registry',
    status: 'pending',
    resultDetailVi: 'Hồ sơ tín nhiệm tốt · Điểm nội bộ loại A',
    resultDetailEn: 'Top credit score · Internal tier A',
  },
  {
    id: 'history',
    titleVi: 'Lịch sử quan hệ tín dụng và thanh toán tại Bắc Á',
    titleEn: 'Internal Credit History & Overdue Track Record',
    sourceVi: 'Hệ thống Core Banking & Thẻ',
    sourceEn: 'Core Banking Customer History',
    status: 'pending',
    resultDetailVi: 'Khách hàng thân thiết 5 năm · Thanh toán đúng hạn',
    resultDetailEn: '5-year loyal relationship · Perfect repayment',
  },
  {
    id: 'collateral',
    titleVi: 'Xác thực tài sản bảo đảm & Khả năng phong tỏa',
    titleEn: 'Collateral Validation & Core Blockade Feasibility',
    sourceVi: 'Hệ thống Tiền gửi Core Banking',
    sourceEn: 'Core Banking Deposit Subsystem',
    status: 'pending',
    resultDetailVi: 'Sổ hoạt động bình thường, sẵn sàng phong tỏa điện tử',
    resultDetailEn: 'Book active, electronic blockade verified',
  },
  {
    id: 'policy',
    titleVi: 'Kiểm tra quy định chính sách sản phẩm CCSTK',
    titleEn: 'Product Policy Rules & LTV Compliance',
    sourceVi: 'Quy định tín dụng ban hành theo QĐ-68/BACABANK',
    sourceEn: 'Bac A Bank Credit Policy Rules Engine',
    status: 'pending',
    resultDetailVi: 'LTV 75% ≤ 95% tối đa · Kỳ hạn hợp lệ',
    resultDetailEn: 'LTV 75% ≤ 95% cap · Tenor within maturity',
  },
];

const initialDocs: ContractDocument[] = [
  {
    id: 'credit_agreement',
    titleVi: 'Giấy đề nghị vay vốn kiêm Hợp đồng tín dụng',
    titleEn: 'Loan Application cum Credit Agreement',
    docCode: 'BAB-CCSTK-HĐTD/2026',
    pageCount: 3,
    hasViewed: true,
    isSigned: false,
  },
  {
    id: 'pledge_agreement',
    titleVi: 'Hợp đồng cầm cố số dư tiền gửi',
    titleEn: 'Security Pledge Agreement of Savings Deposit',
    docCode: 'BAB-CCSTK-HĐCC/2026',
    pageCount: 2,
    hasViewed: false,
    isSigned: false,
  },
  {
    id: 'debt_acknowledgement',
    titleVi: 'Khế ước nhận nợ (KUNN)',
    titleEn: 'Debt Acknowledgment Note (KUNN)',
    docCode: 'BAB-CCSTK-KUNN/2026',
    pageCount: 1,
    hasViewed: false,
    isSigned: false,
  },
];

const initialTrackerStages: TrackerStage[] = [
  {
    id: 'submitted',
    labelVi: 'Tiếp nhận yêu cầu trực tuyến',
    labelEn: 'Online Request Submitted',
    status: 'completed',
    timestamp: '14/10/2026 09:15',
    slaVi: 'Tức thì qua cổng số',
    slaEn: 'Instant via digital gateway',
  },
  {
    id: 'automated_checks',
    labelVi: 'Thẩm định tự động đa tầng (CIC, eKYC, Core)',
    labelEn: 'Multi-layer Automated Checks (CIC, eKYC, Core)',
    status: 'completed',
    timestamp: '14/10/2026 09:16',
    slaVi: '1 - 2 phút',
    slaEn: '1 - 2 minutes',
  },
  {
    id: 'branch_review',
    labelVi: 'Thẩm định hồ sơ tại Chi nhánh Hà Nội',
    labelEn: 'Under Review at Hanoi Branch',
    status: 'pending',
    slaVi: 'Trong vòng 4 giờ làm việc',
    slaEn: 'Within 4 business hours',
    noteVi: 'Cán bộ QLKH tiếp nhận đối soát chữ ký và tài sản',
    noteEn: 'RM reviewing signature & collateral records',
  },
  {
    id: 'head_office_review',
    labelVi: 'Phê duyệt tại Ban Thẩm định Hội sở chính',
    labelEn: 'Head Office Credit Committee Approval',
    status: 'pending',
    slaVi: 'Trong vòng 2 giờ làm việc',
    slaEn: 'Within 2 business hours',
    isHeadOfficeOnly: true,
    noteVi: 'Áp dụng cho các khoản vay hạn mức trên 1 tỷ đồng',
    noteEn: 'Applicable for credit lines exceeding 1 Billion VND',
  },
  {
    id: 'approved',
    labelVi: 'Phê duyệt tín dụng thành công',
    labelEn: 'Credit Facility Approved',
    status: 'pending',
    slaVi: 'Thông báo tự động qua SMS/App',
    slaEn: 'Automated SMS/App push notification',
  },
  {
    id: 'signed',
    labelVi: 'Ký hợp đồng tín dụng điện tử',
    labelEn: 'e-Contract Digitally Signed',
    status: 'pending',
    slaVi: 'Xác thực OTP chính chủ',
    slaEn: 'Authenticated via registered OTP',
  },
  {
    id: 'disbursed',
    labelVi: 'Phong tỏa sổ tiết kiệm & Giải ngân vốn',
    labelEn: 'Savings Blocked & Funds Disbursed',
    status: 'pending',
    slaVi: 'Tức thì vào tài khoản',
    slaEn: 'Instant to current account',
  },
];

const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    channel: 'sms',
    sender: 'BAC A BANK',
    title: 'Mã xác thực OTP đăng ký',
    titleEn: 'Registration OTP Verification Code',
    message: 'BAC A BANK: Ma OTP xac thuc ho so vay CCSTK cua Quy khach la 123456. Hieu luc trong 60 giay. Khong chia se ma nay cho bat ky ai.',
    messageEn: 'BAC A BANK: Your OTP code for CCSTK loan application verification is 123456. Valid for 60 seconds. Do not share this code with anyone.',
    timestamp: '09:15 14/10/2026',
    read: false,
  },
];

export const useJourneyStore = create<JourneyState>((set, get) => ({
  language: 'vi',
  currentStep: 0, // Starts at Landing Page
  isTrackerOpen: false,
  isNotificationsOpen: false,
  isO2OModalOpen: false,
  isDemoPanelOpen: false,

  scenario: 'happy_path',

  customer: initialCustomer,
  registration: {
    customerType: 'citizen',
    phone: '0912 345 678',
    cccd: '001188012345',
    otp: '',
    otpSent: false,
    otpVerified: false,
    consentD13: true,
    consentCIC: true,
    consentETran: true,
  },

  ekyc: {
    ocrFrontUploaded: false,
    ocrBackUploaded: false,
    ocrScanning: false,
    ocrVerified: false,
    ocrConfidence: 99.4,
  },

  savingsBooks: initialBooks,
  selectedBookNos: ['STK-2025-118742'],
  paperBookUploaded: false,
  thirdPartyConsentPending: false,
  thirdPartyConsentGranted: false,

  loan: {
    refNo: 'CCSTK-2026-000418',
    contractNo: 'HĐTD-CCSTK-2026-000418',
    selectedBookNos: ['STK-2025-118742'],
    totalPledgedValue: 800000000,
    maxLoanLimit: 760000000, // 95% of 800M
    loanAmount: 600000000,
    tenorMonths: 12,
    purpose: 'consumer',
    purposeDetail: 'Chi tiêu tiêu dùng gia đình và sửa sang nhà cửa',
    repaymentMethod: 'monthly_interest_maturity_principal',
    disbursementAccount: '1210 0458 2101',
    indicativeRate: 7.8, // 5.8% + 2.0%
    monthlyInterest: 3900000, // (600M * 7.8%) / 12
    totalInterest: 46800000,
    ltvRatio: 75,
    maturityDate: '20/02/2027',
  },

  assessmentStatus: 'idle',
  assessmentItems: initialAssessmentItems,
  assessmentOutcome: 'approved',

  activeDocIndex: 0,
  documents: initialDocs,
  hasScrolledAllDocs: false,
  isSigningModalOpen: false,
  isSigned: false,
  signOtp: '',

  disbursementStep: 0,
  isDisbursed: false,
  npsScore: null,

  trackerStages: initialTrackerStages,
  additionalDocRequested: false,
  additionalDocUploaded: false,
  uploadedFileName: null,

  notifications: initialNotifications,

  // Global Actions
  toggleLanguage: () =>
    set((state) => ({ language: state.language === 'vi' ? 'en' : 'vi' })),

  setStep: (step: number) => {
    // Hash routing sync
    if (step === 0) window.location.hash = '#landing';
    else window.location.hash = `#step-${step}`;
    set({ currentStep: step });
  },

  openTracker: (open = true) => set({ isTrackerOpen: open }),
  openNotifications: (open = true) => set({ isNotificationsOpen: open }),
  openO2OModal: (open = true) => set({ isO2OModalOpen: open }),
  openDemoPanel: (open = true) => set({ isDemoPanelOpen: open }),
  toggleDemoPanel: () => set((state) => ({ isDemoPanelOpen: !state.isDemoPanelOpen })),

  // Registration
  updateRegistration: (data) =>
    set((state) => ({ registration: { ...state.registration, ...data } })),

  sendRegistrationOtp: () => {
    const newNotif: NotificationItem = {
      id: `sms-${Date.now()}`,
      channel: 'sms',
      sender: 'BAC A BANK',
      title: 'Mã xác thực OTP đăng ký',
      titleEn: 'Registration OTP Verification Code',
      message: 'BAC A BANK: Ma OTP xac thuc ho so vay CCSTK la 123456. Hieu luc trong 60 giay.',
      messageEn: 'BAC A BANK: Your OTP code for CCSTK loan verification is 123456. Valid for 60 seconds.',
      timestamp: 'Ngay bây giờ',
      timestampEn: 'Just now',
      read: false,
    };
    set((state) => ({
      registration: { ...state.registration, otpSent: true, otp: '123456' },
      notifications: [newNotif, ...state.notifications],
    }));
  },

  verifyRegistrationOtp: (otp: string) => {
    if (otp === '123456' || otp.length === 6) {
      set((state) => ({
        registration: { ...state.registration, otpVerified: true },
      }));
      return true;
    }
    return false;
  },

  // eKYC (CCCD Photo OCR)
  uploadOcrFront: () => {
    const { ekyc } = get();
    const willBeVerified = ekyc.ocrBackUploaded;
    set({
      ekyc: {
        ...ekyc,
        ocrFrontUploaded: true,
        ocrVerified: willBeVerified,
      },
    });
  },

  uploadOcrBack: () => {
    const { ekyc } = get();
    const willBeVerified = ekyc.ocrFrontUploaded;
    set({
      ekyc: {
        ...ekyc,
        ocrBackUploaded: true,
        ocrVerified: willBeVerified,
      },
    });
  },

  autoScanBothSides: () => {
    set((state) => ({ ekyc: { ...state.ekyc, ocrScanning: true } }));
    setTimeout(() => {
      set((state) => ({
        ekyc: {
          ...state.ekyc,
          ocrScanning: false,
          ocrFrontUploaded: true,
          ocrBackUploaded: true,
          ocrVerified: true,
          ocrConfidence: 99.4,
        },
      }));
    }, 600);
  },

  // Savings Books
  toggleSelectBook: (bookNo: string) => {
    const { savingsBooks, selectedBookNos, loan } = get();
    const book = savingsBooks.find((b) => b.bookNo === bookNo);
    if (!book || !book.eligible) return;

    let newSelected: string[];
    if (selectedBookNos.includes(bookNo)) {
      if (selectedBookNos.length === 1) return; // Must keep at least 1
      newSelected = selectedBookNos.filter((id) => id !== bookNo);
    } else {
      newSelected = [...selectedBookNos, bookNo];
    }

    // Recalculate totals
    const selectedList = savingsBooks.filter((b) => newSelected.includes(b.bookNo));
    const totalPledged = selectedList.reduce((acc, curr) => acc + curr.principal, 0);
    const maxLoan = Math.floor(totalPledged * 0.95);
    const newAmount = Math.min(loan.loanAmount, maxLoan);
    const weightedRate =
      selectedList.reduce((acc, curr) => acc + curr.interestRate * curr.principal, 0) /
      totalPledged;
    const loanRate = Number((weightedRate + 2.0).toFixed(2));
    const monthlyInt = Math.round((newAmount * (loanRate / 100)) / 12);
    const totalInt = Math.round(monthlyInt * loan.tenorMonths);
    const ltv = Math.round((newAmount / totalPledged) * 100);

    set({
      selectedBookNos: newSelected,
      loan: {
        ...loan,
        selectedBookNos: newSelected,
        totalPledgedValue: totalPledged,
        maxLoanLimit: maxLoan,
        loanAmount: newAmount,
        indicativeRate: loanRate,
        monthlyInterest: monthlyInt,
        totalInterest: totalInt,
        ltvRatio: ltv,
      },
    });
  },

  uploadPaperSavingsBook: () => {
    const paperBook: SavingsBook = {
      bookNo: 'STK-2026-009941',
      typeLabelVi: 'Sổ giấy 12 tháng tại quầy (Đã OCR đối soát Core)',
      typeLabelEn: '12-month paper book (OCR verified with Core)',
      principal: 600000000,
      interestRate: 5.6,
      openDate: '15/03/2026',
      maturityDate: '15/03/2027',
      remainingDays: 360,
      eligible: true,
      isPaper: true,
    };

    const hasHandover = get().documents.some((d) => d.id === 'handover_minutes');
    let updatedDocs = get().documents;
    if (!hasHandover) {
      updatedDocs = [
        ...updatedDocs,
        {
          id: 'handover_minutes',
          titleVi: 'Biên bản giao nhận sổ tiết kiệm giấy tại quầy',
          titleEn: 'Physical Savings Book Handover Minutes',
          docCode: 'BAB-CCSTK-BBGN/2026',
          pageCount: 1,
          hasViewed: false,
          isSigned: false,
        },
      ];
    }

    set((state) => ({
      paperBookUploaded: true,
      savingsBooks: [paperBook, ...state.savingsBooks],
      documents: updatedDocs,
    }));
  },

  requestThirdPartyConsent: () => {
    set({ thirdPartyConsentPending: true });
    // Add third party book as option
    const thirdPartyBook: SavingsBook = {
      bookNo: 'STK-2025-883192',
      typeLabelVi: 'Sổ tiết kiệm bên thứ 3 (Chủ sổ: Nguyễn Văn Hùng)',
      typeLabelEn: 'Third-party book (Owner: Nguyen Van Hung)',
      principal: 700000000,
      interestRate: 5.9,
      openDate: '10/01/2026',
      maturityDate: '10/01/2027',
      remainingDays: 310,
      eligible: true,
      isThirdParty: true,
      thirdPartyOwnerName: 'Nguyễn Văn Hùng',
      thirdPartyConsentStatus: 'pending',
    };
    set((state) => ({
      savingsBooks: [thirdPartyBook, ...state.savingsBooks],
    }));
  },

  grantThirdPartyConsent: () => {
    set((state) => ({
      thirdPartyConsentPending: false,
      thirdPartyConsentGranted: true,
      savingsBooks: state.savingsBooks.map((b) =>
        b.isThirdParty ? { ...b, thirdPartyConsentStatus: 'consented' } : b
      ),
    }));
  },

  // Loan Settings
  setLoanAmount: (amount: number) => {
    const { loan } = get();
    const clamped = Math.min(amount, loan.maxLoanLimit);
    const monthlyInt = Math.round((clamped * (loan.indicativeRate / 100)) / 12);
    const totalInt = Math.round(monthlyInt * loan.tenorMonths);
    const ltv = Math.round((clamped / loan.totalPledgedValue) * 100);
    set({
      loan: {
        ...loan,
        loanAmount: clamped,
        monthlyInterest: monthlyInt,
        totalInterest: totalInt,
        ltvRatio: ltv,
      },
    });
  },

  setLoanTenor: (tenor: number) => {
    const { loan } = get();
    const monthlyInt = Math.round((loan.loanAmount * (loan.indicativeRate / 100)) / 12);
    const totalInt = Math.round(monthlyInt * tenor);
    set({
      loan: {
        ...loan,
        tenorMonths: tenor,
        totalInterest: totalInt,
      },
    });
  },

  setLoanPurpose: (purpose, detail) => {
    set((state) => ({
      loan: {
        ...state.loan,
        purpose,
        purposeDetail: detail || state.loan.purposeDetail,
      },
    }));
  },

  setRepaymentMethod: (method) => {
    set((state) => ({
      loan: { ...state.loan, repaymentMethod: method },
    }));
  },

  // Assessment Engine
  startAssessment: () => {
    set({ assessmentStatus: 'running' });
    const { scenario } = get();

    // Progressively check items
    const checkOrder = ['ekyc', 'cic', 'aml', 'watchlist', 'history', 'collateral', 'policy'];
    checkOrder.forEach((id, index) => {
      setTimeout(() => {
        set((state) => {
          const updated = state.assessmentItems.map((item) => {
            if (item.id === id) {
              if (id === 'cic' && scenario === 'decline') {
                return {
                  ...item,
                  status: 'failed' as const,
                  resultDetailVi: 'Phát hiện nợ quá hạn Nhóm 3 (CIC)',
                  resultDetailEn: 'Group 3 Overdue debt detected (CIC)',
                };
              }
              return { ...item, status: 'passed' as const };
            }
            return item;
          });
          return { assessmentItems: updated };
        });
      }, (index + 1) * 350);
    });

    // Final outcome
    setTimeout(() => {
      let outcome: AssessmentOutcome = 'approved';
      if (scenario === 'decline') outcome = 'declined';
      else if (scenario === 'referred' || scenario === 'additional_doc') outcome = 'referred';

      set((state) => ({
        assessmentStatus: 'completed',
        assessmentOutcome: outcome,
        trackerStages: state.trackerStages.map((stage) => {
          if (stage.id === 'automated_checks') {
            return {
              ...stage,
              status: outcome === 'declined' ? 'pending' : 'completed',
              timestamp: '14/10/2026 09:18',
            };
          }
          if (stage.id === 'branch_review') {
            return {
              ...stage,
              status: outcome === 'referred' ? 'in_progress' : stage.status,
            };
          }
          return stage;
        }),
      }));
    }, 2800);
  },

  // Contract Docs
  setActiveDocIndex: (index: number) => {
    set((state) => {
      const updatedDocs = [...state.documents];
      updatedDocs[index] = { ...updatedDocs[index], hasViewed: true };
      const allViewed = updatedDocs.every((d) => d.hasViewed);
      return {
        activeDocIndex: index,
        documents: updatedDocs,
        hasScrolledAllDocs: allViewed,
      };
    });
  },

  markDocViewed: (index: number) => {
    set((state) => {
      const updatedDocs = [...state.documents];
      updatedDocs[index] = { ...updatedDocs[index], hasViewed: true };
      return {
        documents: updatedDocs,
        hasScrolledAllDocs: updatedDocs.every((d) => d.hasViewed),
      };
    });
  },

  openSigningModal: (open = true) => set({ isSigningModalOpen: open }),

  executeSignature: (otp: string) => {
    if (otp === '123456' || otp.length === 6) {
      const stamp = {
        signer: 'NGUYỄN THỊ LAN',
        cif: 'BAB0045821',
        timestamp: '14/10/2026 09:22:45 GMT+7',
        certId: 'BAB-CA-99214-CCSTK',
        hash: 'SHA256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
      };
      set((state) => ({
        isSigned: true,
        isSigningModalOpen: false,
        documents: state.documents.map((d) => ({
          ...d,
          isSigned: true,
          signatureCert: stamp,
        })),
        trackerStages: state.trackerStages.map((stage) =>
          stage.id === 'signed'
            ? { ...stage, status: 'completed', timestamp: '14/10/2026 09:22' }
            : stage
        ),
      }));
      return true;
    }
    return false;
  },

  // Disbursement
  startDisbursement: () => {
    set({ disbursementStep: 1 });
    setTimeout(() => set({ disbursementStep: 2 }), 1000);
    setTimeout(() => set({ disbursementStep: 3 }), 2000);
    setTimeout(() => {
      const smsAlert: NotificationItem = {
        id: `disburse-sms-${Date.now()}`,
        channel: 'sms',
        sender: 'BAC A BANK',
        title: 'Giải ngân thành công',
        titleEn: 'Loan Disbursed Successfully',
        message: `BAC A BANK: TK 1210 0458 2101 +${(600000000).toLocaleString('vi-VN')} VND luc 09:25. So du kha dung: ${(625480000).toLocaleString('vi-VN')} VND. Giai ngan HDTD CCSTK-2026-000418.`,
        messageEn: `BAC A BANK: Acct 1210 0458 2101 +600,000,000 VND at 09:25. Available balance: 625,480,000 VND. Disbursement for Credit Agmt CCSTK-2026-000418.`,
        timestamp: '09:25 14/10/2026',
        read: false,
      };
      set((state) => ({
        disbursementStep: 4,
        isDisbursed: true,
        notifications: [smsAlert, ...state.notifications],
        trackerStages: state.trackerStages.map((stage) =>
          stage.id === 'disbursed'
            ? { ...stage, status: 'completed', timestamp: '14/10/2026 09:25' }
            : stage
        ),
      }));
    }, 3000);
  },

  setNpsScore: (score: number) => set({ npsScore: score }),

  // Tracker Actions
  uploadAdditionalDocument: (fileName: string) => {
    set((state) => ({
      additionalDocUploaded: true,
      uploadedFileName: fileName,
      trackerStages: state.trackerStages.map((stage) => {
        if (stage.id === 'branch_review') {
          return {
            ...stage,
            status: 'completed',
            timestamp: '14/10/2026 10:15',
            noteVi: 'Đã bổ sung chứng từ mục đích vay vốn hợp lệ ✓',
            noteEn: 'Valid proof of loan purpose document verified ✓',
          };
        }
        if (stage.id === 'approved') {
          return {
            ...stage,
            status: 'completed',
            timestamp: '14/10/2026 10:20',
          };
        }
        return stage;
      }),
    }));
  },

  // Scenario Controller
  setScenario: (scenario: DemoScenarioId) => {
    set({ scenario });
    if (scenario === 'happy_path') {
      get().resetDemo();
    } else if (scenario === 'referred') {
      // 1.5 Billion Loan (requires Head Office review)
      const selected = ['STK-2025-118742', 'STK-2026-004519'];
      const totalPledged = 800000000 + 350000000 + 700000000; // includes third party
      set((state) => ({
        selectedBookNos: selected,
        loan: {
          ...state.loan,
          loanAmount: 1500000000,
          totalPledgedValue: totalPledged,
          maxLoanLimit: Math.floor(totalPledged * 0.95),
          indicativeRate: 7.7,
          monthlyInterest: 9625000,
          totalInterest: 115500000,
        },
        assessmentOutcome: 'referred',
        trackerStages: state.trackerStages.map((stage) => {
          if (stage.id === 'branch_review') {
            return { ...stage, status: 'in_progress', timestamp: '14/10/2026 09:20' };
          }
          return stage;
        }),
      }));
    } else if (scenario === 'additional_doc') {
      set({
        additionalDocRequested: true,
        additionalDocUploaded: false,
        assessmentOutcome: 'referred',
      });
    } else if (scenario === 'decline') {
      set({
        assessmentOutcome: 'declined',
      });
    } else if (scenario === 'o2o_handoff') {
      set({
        currentStep: 4,
        isO2OModalOpen: true,
      });
    }
  },

  fastForwardApproval: () => {
    set((state) => ({
      assessmentOutcome: 'approved',
      trackerStages: state.trackerStages.map((stage) => {
        if (stage.id === 'branch_review') {
          return {
            ...stage,
            status: 'completed',
            timestamp: '14/10/2026 09:30',
            noteVi: 'Chi nhánh đã phê duyệt tín dụng ✓',
            noteEn: 'Branch credit committee approved ✓',
          };
        }
        if (stage.id === 'head_office_review') {
          return {
            ...stage,
            status: 'completed',
            timestamp: '14/10/2026 09:45',
            noteVi: 'Hội sở chính phê duyệt hạn mức 1,5 tỷ ✓',
            noteEn: 'Head Office approved 1.5B VND facility ✓',
          };
        }
        if (stage.id === 'approved') {
          return {
            ...stage,
            status: 'completed',
            timestamp: '14/10/2026 09:46',
          };
        }
        return stage;
      }),
    }));
  },

  resetDemo: () => {
    window.location.hash = '#landing';
    set({
      currentStep: 0,
      scenario: 'happy_path',
      customer: initialCustomer,
      registration: {
        customerType: 'citizen',
        phone: '0912 345 678',
        cccd: '001188012345',
        otp: '',
        otpSent: false,
        otpVerified: false,
        consentD13: true,
        consentCIC: true,
        consentETran: true,
      },
      ekyc: {
        ocrFrontUploaded: false,
        ocrBackUploaded: false,
        ocrScanning: false,
        ocrVerified: false,
        ocrConfidence: 99.4,
      },
      savingsBooks: initialBooks,
      selectedBookNos: ['STK-2025-118742'],
      paperBookUploaded: false,
      thirdPartyConsentPending: false,
      thirdPartyConsentGranted: false,
      loan: {
        refNo: 'CCSTK-2026-000418',
        contractNo: 'HĐTD-CCSTK-2026-000418',
        selectedBookNos: ['STK-2025-118742'],
        totalPledgedValue: 800000000,
        maxLoanLimit: 760000000,
        loanAmount: 600000000,
        tenorMonths: 12,
        purpose: 'consumer',
        purposeDetail: 'Chi tiêu tiêu dùng gia đình và sửa sang nhà cửa',
        repaymentMethod: 'monthly_interest_maturity_principal',
        disbursementAccount: '1210 0458 2101',
        indicativeRate: 7.8,
        monthlyInterest: 3900000,
        totalInterest: 46800000,
        ltvRatio: 75,
        maturityDate: '20/02/2027',
      },
      assessmentStatus: 'idle',
      assessmentItems: initialAssessmentItems,
      assessmentOutcome: 'approved',
      activeDocIndex: 0,
      documents: initialDocs,
      hasScrolledAllDocs: false,
      isSigningModalOpen: false,
      isSigned: false,
      signOtp: '',
      disbursementStep: 0,
      isDisbursed: false,
      npsScore: null,
      trackerStages: initialTrackerStages,
      additionalDocRequested: false,
      additionalDocUploaded: false,
      uploadedFileName: null,
      isTrackerOpen: false,
      isNotificationsOpen: false,
      isO2OModalOpen: false,
    });
  },
}));
