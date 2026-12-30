/**
 * Plain-language disclosure that CredSettle is not a lender and that its legal partner is AMA Legal Solutions.
 * Shown on the homepage and /support; the privacy policy carries the same facts in its own section.
 */
export const NOT_A_LENDER_TEXT =
  'CredSettle is a debt settlement support service with legal partner AMA Legal Solutions, Gurugram, Haryana. CredSettle is not a bank, NBFC or lender: we do not give loans or credit cards. We help people negotiate the dues they already owe to their existing lenders. A settlement is not guaranteed, and each lender decides its own terms.';

export default function NotALenderDisclaimer({ className = '' }: { className?: string }) {
  return (
    <section aria-label="Disclaimer" className={`w-full px-4 md:px-[50px] ${className}`}>
      <div className="mx-auto max-w-5xl rounded-2xl border border-[rgba(12,39,86,0.15)] bg-[#F7FBFF] px-5 py-4 md:px-8 md:py-5">
        <p className="text-center text-xs leading-6 text-[rgba(12,39,86,0.80)] md:text-sm">
          <strong className="font-semibold text-[#0C2756]">Disclaimer: </strong>
          {NOT_A_LENDER_TEXT}
        </p>
      </div>
    </section>
  );
}
