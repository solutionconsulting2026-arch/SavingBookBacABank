export type Language = 'vi' | 'en';

export type CustomerType = 'citizen' | 'foreign';

export interface CustomerProfile {
  cif: string;
  fullName: string;
  dob: string;
  cccd: string;
  issueDate: string;
  issuePlace: string;
  mobile: string;
  email: string;
  address: string;
  currentAccount: string;
  managingBranch: string;
  isExistingCustomer: boolean;
}

export type SavingsBookType = '12m_maturity' | '6m_monthly' | '3m_maturity' | '24m_maturity' | 'paper_book' | 'third_party';

export interface SavingsBook {
  bookNo: string;
  typeLabelVi: string;
  typeLabelEn: string;
  principal: number; // in VND
  interestRate: number; // e.g. 5.8 (%)
  openDate: string;
  maturityDate: string;
  remainingDays: number;
  eligible: boolean;
  ineligibleReasonVi?: string;
  ineligibleReasonEn?: string;
  isPaper?: boolean;
  isThirdParty?: boolean;
  thirdPartyOwnerName?: string;
  thirdPartyConsentStatus?: 'none' | 'pending' | 'consented';
}

export type LoanPurpose = 'consumer' | 'business' | 'education' | 'other';

export type RepaymentMethod = 'monthly_interest_maturity_principal' | 'all_at_maturity';

export interface LoanApplication {
  refNo: string;
  contractNo: string;
  selectedBookNos: string[];
  totalPledgedValue: number;
  maxLoanLimit: number;
  loanAmount: number;
  tenorMonths: number;
  purpose: LoanPurpose;
  purposeDetail?: string;
  repaymentMethod: RepaymentMethod;
  disbursementAccount: string;
  indicativeRate: number; // e.g. 7.8 (%)
  monthlyInterest: number;
  totalInterest: number;
  ltvRatio: number; // e.g. 75 (%)
  maturityDate: string;
}

export type AssessmentOutcome = 'approved' | 'referred' | 'declined';

export interface AssessmentItem {
  id: string;
  titleVi: string;
  titleEn: string;
  sourceVi: string;
  sourceEn: string;
  status: 'pending' | 'running' | 'passed' | 'failed' | 'warning';
  resultDetailVi: string;
  resultDetailEn: string;
}

export type ContractType = 'credit_agreement' | 'pledge_agreement' | 'debt_acknowledgement' | 'handover_minutes';

export interface ContractDocument {
  id: ContractType;
  titleVi: string;
  titleEn: string;
  docCode: string;
  pageCount: number;
  hasViewed: boolean;
  isSigned: boolean;
  signatureCert?: {
    signer: string;
    cif: string;
    timestamp: string;
    certId: string;
    hash: string;
  };
}

export type TrackerStageId =
  | 'submitted'
  | 'automated_checks'
  | 'branch_review'
  | 'head_office_review'
  | 'approved'
  | 'signed'
  | 'disbursed';

export interface TrackerStage {
  id: TrackerStageId;
  labelVi: string;
  labelEn: string;
  status: 'completed' | 'in_progress' | 'pending';
  timestamp?: string;
  slaVi: string;
  slaEn: string;
  noteVi?: string;
  noteEn?: string;
  isHeadOfficeOnly?: boolean;
}

export interface NotificationItem {
  id: string;
  channel: 'sms' | 'email';
  sender: string;
  title: string;
  titleEn?: string;
  message: string;
  messageEn?: string;
  timestamp: string;
  timestampEn?: string;
  read: boolean;
}

export type DemoScenarioId =
  | 'happy_path'
  | 'referred'
  | 'additional_doc'
  | 'decline'
  | 'o2o_handoff';
