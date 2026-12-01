import React from 'react';
import { useJourneyStore } from '../../store/useJourneyStore';

export const CalculatorHeroIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="90" fill="#FFF3EB" />
    <circle cx="100" cy="100" r="70" stroke="#FDEEE3" strokeWidth="4" strokeDasharray="6 6" />
    {/* Calculator Card */}
    <rect x="55" y="45" width="90" height="110" rx="14" fill="#FFFFFF" stroke="#E6E8EF" strokeWidth="2.5" />
    <rect x="68" y="58" width="64" height="26" rx="6" fill="#0B2C5F" />
    <text x="76" y="76" fill="#F7A823" fontSize="13" fontWeight="bold" fontFamily="monospace">95% LTV</text>
    {/* Calculator Buttons */}
    <circle cx="78" cy="98" r="6" fill="#FFF3EB" />
    <circle cx="100" cy="98" r="6" fill="#FFF3EB" />
    <circle cx="122" cy="98" r="6" fill="#F26F21" />
    <circle cx="78" cy="116" r="6" fill="#FFF3EB" />
    <circle cx="100" cy="116" r="6" fill="#FFF3EB" />
    <circle cx="122" cy="116" r="6" fill="#FFF3EB" />
    <rect x="72" y="132" width="56" height="12" rx="6" fill="#0B2C5F" />
    {/* Floating Coin & Percentage Badge */}
    <circle cx="145" cy="55" r="20" fill="#F7A823" stroke="#FFFFFF" strokeWidth="3" />
    <text x="139" y="61" fill="#0B2C5F" fontSize="16" fontWeight="bold">₫</text>
    <circle cx="52" cy="140" r="16" fill="#16A34A" stroke="#FFFFFF" strokeWidth="3" />
    <path d="M47 140L51 144L58 136" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ShieldPhoneIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="85" fill="#FFF3EB" />
    {/* Smartphone */}
    <rect x="65" y="40" width="70" height="120" rx="14" fill="#FFFFFF" stroke="#0B2C5F" strokeWidth="3" />
    <rect x="85" y="48" width="30" height="4" rx="2" fill="#E6E8EF" />
    <rect x="74" y="60" width="52" height="68" rx="8" fill="#F6F7FB" />
    {/* OTP Dots */}
    <circle cx="86" cy="94" r="4" fill="#F26F21" />
    <circle cx="100" cy="94" r="4" fill="#F26F21" />
    <circle cx="114" cy="94" r="4" fill="#F26F21" />
    <circle cx="100" cy="146" r="5" fill="#E6E8EF" />
    {/* Protective Shield Badge */}
    <g transform="translate(112, 105)">
      <circle cx="28" cy="28" r="24" fill="#0B2C5F" />
      <path d="M28 15L39 20V29C39 36 28 42 28 42C28 42 17 36 17 29V20L28 15Z" fill="#F26F21" />
      <path d="M24 28L27 31L33 25" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

export const NfcChipIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="85" fill="#FFF3EB" />
    {/* CCCD Card Body */}
    <rect x="35" y="55" width="130" height="85" rx="12" fill="#FFFFFF" stroke="#0B2C5F" strokeWidth="2.5" />
    {/* Photo slot */}
    <rect x="46" y="70" width="28" height="34" rx="4" fill="#E6E8EF" />
    <circle cx="60" cy="82" r="6" fill="#CBD5E1" />
    <path d="M50 99C50 92 55 90 60 90C65 90 70 92 70 99" fill="#CBD5E1" />
    {/* Chip Graphic */}
    <rect x="82" y="72" width="18" height="15" rx="2.5" fill="#F7A823" stroke="#0B2C5F" strokeWidth="1" />
    <path d="M87 72V87M93 72V87M82 79H100" stroke="#0B2C5F" strokeWidth="1" />
    {/* Card text lines */}
    <rect x="106" y="73" width="48" height="4" rx="2" fill="#0B2C5F" />
    <rect x="82" y="93" width="72" height="4" rx="2" fill="#CBD5E1" />
    <rect x="82" y="101" width="55" height="4" rx="2" fill="#CBD5E1" />
    <rect x="46" y="115" width="108" height="12" rx="3" fill="#F6F7FB" stroke="#E6E8EF" />
    <text x="52" y="124" fill="#0B2C5F" fontSize="7" fontFamily="monospace" fontWeight="bold">001188012345</text>
    {/* OCR Laser Scanning Beam */}
    <line x1="30" y1="95" x2="170" y2="95" stroke="#F26F21" strokeWidth="2.5" strokeDasharray="4 2" />
    {/* Scanner viewfinder brackets */}
    <path d="M25 45H40M25 45V60" stroke="#F26F21" strokeWidth="3" strokeLinecap="round" />
    <path d="M175 45H160M175 45V60" stroke="#F26F21" strokeWidth="3" strokeLinecap="round" />
    <path d="M25 155H40M25 155V140" stroke="#F26F21" strokeWidth="3" strokeLinecap="round" />
    <path d="M175 155H160M175 155V140" stroke="#F26F21" strokeWidth="3" strokeLinecap="round" />
    {/* C06 Badge */}
    <g transform="translate(125, 128)">
      <rect x="0" y="0" width="56" height="24" rx="12" fill="#16A34A" />
      <text x="8" y="16" fill="#FFFFFF" fontSize="10" fontWeight="bold">C06 ✓</text>
    </g>
  </svg>
);

export const SavingsVaultIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => {
  const { language } = useJourneyStore();
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="85" fill="#FFF3EB" />
      {/* Savings Passbook / Sổ tiết kiệm */}
      <rect x="45" y="50" width="85" height="105" rx="8" fill="#F26F21" />
      <rect x="52" y="58" width="71" height="89" rx="5" fill="#FFFFFF" />
      <text x="60" y="75" fill="#0B2C5F" fontSize="10" fontWeight="bold">BAC A BANK</text>
      <text x="60" y="87" fill="#F26F21" fontSize="7.5" fontWeight="600">
        {language === 'vi' ? 'SỔ TIẾT KIỆM' : 'SAVINGS BOOK'}
      </text>
      <rect x="60" y="96" width="55" height="3" fill="#E6E8EF" />
      <rect x="60" y="103" width="45" height="3" fill="#E6E8EF" />
      <rect x="60" y="110" width="50" height="3" fill="#E6E8EF" />
      <circle cx="98" cy="128" r="8" fill="#FFF3EB" />
      <text x="94" y="132" fill="#F26F21" fontSize="10" fontWeight="bold">★</text>
      {/* Golden Lock / Khóa phong tỏa an toàn */}
      <g transform="translate(115, 95)">
        <path d="M12 18V10C12 5.58 15.58 2 20 2C24.42 2 28 5.58 28 10V18" stroke="#0B2C5F" strokeWidth="3" fill="none" />
        <rect x="6" y="18" width="28" height="24" rx="6" fill="#F7A823" stroke="#0B2C5F" strokeWidth="2.5" />
        <circle cx="20" cy="28" r="3" fill="#0B2C5F" />
        <path d="M20 31V35" stroke="#0B2C5F" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
};

export const LoanCustomizerIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => {
  const { language } = useJourneyStore();
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="85" fill="#FFF3EB" />
      {/* Form Card */}
      <rect x="45" y="45" width="110" height="110" rx="14" fill="#FFFFFF" stroke="#E6E8EF" strokeWidth="2.5" />
      {/* Slider Track */}
      <rect x="60" y="70" width="80" height="8" rx="4" fill="#FDEEE3" />
      <rect x="60" y="70" width="55" height="8" rx="4" fill="#F26F21" />
      <circle cx="115" cy="74" r="8" fill="#0B2C5F" stroke="#FFFFFF" strokeWidth="2.5" />
      {/* Metric Display */}
      <rect x="60" y="95" width="80" height="24" rx="6" fill="#F6F7FB" stroke="#E6E8EF" />
      <text x="68" y="111" fill="#0B2C5F" fontSize="10" fontWeight="bold">600.000.000 ₫</text>
      <rect x="60" y="128" width="38" height="12" rx="6" fill="#16A34A" />
      <text x="64" y="137" fill="#FFFFFF" fontSize="7.5" fontWeight="bold">
        {language === 'vi' ? '7,80%/NĂM' : '7.80%/YR'}
      </text>
      <rect x="102" y="128" width="38" height="12" rx="6" fill="#0B2C5F" />
      <text x="106" y="137" fill="#FFFFFF" fontSize="7.5" fontWeight="bold">
        {language === 'vi' ? '12 THÁNG' : '12 MOS'}
      </text>
    </svg>
  );
};

export const AutomatedEngineIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="85" fill="#FFF3EB" />
    {/* Engine Gear & Checklist */}
    <rect x="50" y="45" width="100" height="110" rx="12" fill="#FFFFFF" stroke="#0B2C5F" strokeWidth="2.5" />
    {/* Checklist lines */}
    <circle cx="68" cy="68" r="6" fill="#16A34A" />
    <path d="M65 68L67 70L71 66" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="80" y="65" width="55" height="6" rx="3" fill="#CBD5E1" />
    <circle cx="68" cy="88" r="6" fill="#16A34A" />
    <path d="M65 88L67 90L71 86" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="80" y="85" width="50" height="6" rx="3" fill="#CBD5E1" />
    <circle cx="68" cy="108" r="6" fill="#16A34A" />
    <path d="M65 108L67 110L71 106" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="80" y="105" width="45" height="6" rx="3" fill="#CBD5E1" />
    {/* Speed check badge */}
    <g transform="translate(110, 115)">
      <circle cx="25" cy="25" r="22" fill="#F26F21" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M25 15V25L31 29" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </svg>
);

export const DigitalSignatureIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => {
  const { language } = useJourneyStore();
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="85" fill="#FFF3EB" />
      {/* Contract Sheet */}
      <rect x="50" y="40" width="85" height="115" rx="8" fill="#FFFFFF" stroke="#0B2C5F" strokeWidth="2.5" />
      <rect x="62" y="55" width="60" height="5" rx="2" fill="#E6E8EF" />
      <rect x="62" y="66" width="50" height="4" rx="2" fill="#E6E8EF" />
      <rect x="62" y="76" width="55" height="4" rx="2" fill="#E6E8EF" />
      <rect x="62" y="86" width="45" height="4" rx="2" fill="#E6E8EF" />
      {/* Digital Seal / Con dấu ký số */}
      <rect x="62" y="105" width="62" height="35" rx="4" fill="#FFF3EB" stroke="#F26F21" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M70 125C75 115 80 130 85 120C90 115 95 125 105 120" stroke="#F26F21" strokeWidth="2" strokeLinecap="round" />
      <text x="68" y="115" fill="#0B2C5F" fontSize="6" fontWeight="bold">
        {language === 'vi' ? 'CHỮ KÝ SỐ BAC A BANK' : 'BAC A BANK E-SIGN'}
      </text>
      {/* Fountain Pen */}
      <g transform="translate(125, 45)">
        <path d="M10 5L30 25L25 35L5 15L10 5Z" fill="#0B2C5F" />
        <path d="M5 15L0 40L15 25" fill="#F7A823" />
        <circle cx="7" cy="27" r="1.5" fill="#0B2C5F" />
      </g>
    </svg>
  );
};

export const DisbursementSuccessIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="85" fill="#F0FDF4" />
    {/* Money Stack & Core Account Transfer */}
    <circle cx="100" cy="100" r="55" fill="#16A34A" />
    <path d="M85 100L95 110L118 87" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {/* Surrounding celebratory tokens */}
    <circle cx="50" cy="70" r="14" fill="#F7A823" />
    <text x="46" y="75" fill="#0B2C5F" fontSize="12" fontWeight="bold">₫</text>
    <circle cx="150" cy="70" r="14" fill="#F7A823" />
    <text x="146" y="75" fill="#0B2C5F" fontSize="12" fontWeight="bold">₫</text>
    <circle cx="65" cy="140" r="10" fill="#F26F21" />
    <circle cx="140" cy="135" r="12" fill="#0B2C5F" />
  </svg>
);

export const TrackerIllustration: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="85" fill="#FFF3EB" />
    <rect x="50" y="45" width="100" height="110" rx="14" fill="#FFFFFF" stroke="#0B2C5F" strokeWidth="2.5" />
    {/* Progress Tracker line */}
    <line x1="68" y1="65" x2="68" y2="135" stroke="#E6E8EF" strokeWidth="3" />
    <circle cx="68" cy="68" r="6" fill="#16A34A" />
    <circle cx="68" cy="95" r="6" fill="#16A34A" />
    <circle cx="68" cy="122" r="7" fill="#F26F21" stroke="#FFF3EB" strokeWidth="2" />
    <rect x="82" y="65" width="50" height="6" rx="3" fill="#CBD5E1" />
    <rect x="82" y="92" width="45" height="6" rx="3" fill="#CBD5E1" />
    <rect x="82" y="119" width="55" height="6" rx="3" fill="#F26F21" />
  </svg>
);
