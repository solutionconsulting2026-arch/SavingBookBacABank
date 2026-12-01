import React, { ReactNode } from 'react';

interface TwoPanelShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  leftPanelContent: ReactNode;
  rightPanelContent: ReactNode;
}

export const TwoPanelShell: React.FC<TwoPanelShellProps> = ({
  eyebrow,
  title,
  subtitle,
  leftPanelContent,
  rightPanelContent,
}) => {
  return (
    <div className="flex-1 w-full min-w-0">
      {/* Header Area */}
      <div className="mb-6">
        <span className="inline-block text-[11px] font-bold tracking-wider text-[#F26F21] uppercase mb-1.5 bg-[#FFF3EB] px-2.5 py-0.5 rounded-md border border-[#F26F21]/20">
          {eyebrow}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5F] tracking-tight">
          {title}
        </h1>
        <p className="text-sm text-[#5B6475] mt-1.5 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Horizontal Divider */}
      <div className="h-px bg-[#E6E8EF] w-full mb-6" />

      {/* Two-Panel Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Panel: Illustration & Guidance */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E6E8EF] p-6 shadow-xs flex flex-col justify-between h-full">
          {leftPanelContent}
        </div>

        {/* Right Panel: Active Form & Interaction */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E8EF] p-6 sm:p-8 shadow-xs">
          {rightPanelContent}
        </div>
      </div>
    </div>
  );
};
