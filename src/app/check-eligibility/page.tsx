import Image from 'next/image';
import Link from 'next/link';
import EligibilityForm from './EligibilityForm';

export default function CheckEligibilityPage() {
  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0C2756]">
      <header className="border-b border-[#DCE6F2] bg-white">
        <div className="mx-auto flex max-w-[960px] items-center justify-between px-4 py-3">
          <Image src="/credsettle-logo-black.svg" alt="CredSettle debt settlement logo" width={112} height={34} priority />
          <span className="text-xs font-medium text-[#4A5D78]">Lawyer-led debt settlement</span>
        </div>
      </header>

      <main className="mx-auto grid max-w-[960px] gap-8 px-4 py-8 md:grid-cols-[1fr_1.1fr] md:items-start md:py-12">
        <section className="flex flex-col gap-5">
          <span className="w-fit rounded-full bg-[#E3EEFB] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#1D5BA8]">
            Free check · about 60 seconds
          </span>
          <h1 className="text-[28px] font-semibold leading-tight md:text-[36px]">
            Check if your card or loan dues qualify for settlement
          </h1>
          <p className="text-[15px] leading-relaxed text-[#33475F]">
            For salaried and self-employed people with ₹3 lakh or more in credit card or personal loan dues.
            Answer five questions. If you qualify, our legal team calls you within 15 minutes.
          </p>
          <p className="text-[14px] leading-relaxed text-[#4A5D78]">
            Sirf 5 sawaal. Qualify karne par hamari legal team 15 minute mein call karegi.
          </p>

          <dl className="grid grid-cols-3 gap-3 rounded-2xl border border-[#DCE6F2] bg-white p-4">
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#4A5D78]">Accounts settled</dt>
              <dd className="text-xl font-semibold tabular-nums">686</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#4A5D78]">Paid on settled cards</dt>
              <dd className="text-xl font-semibold tabular-nums">about 32%</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#4A5D78]">Time to settle</dt>
              <dd className="text-xl font-semibold tabular-nums">about 6 months</dd>
            </div>
          </dl>
          <p className="-mt-2 text-[11px] text-[#6B7C93]">
            From our case records, November 2026. Median share of the amount owed. Past results, not a promise.
          </p>

          <div className="hidden flex-col gap-3 md:flex">
            <h2 className="text-lg font-semibold">What happens after you qualify</h2>
            <ol className="flex flex-col gap-2 text-[14px] text-[#33475F]">
              <li><b className="text-[#0C2756]">1. A call within 15 minutes</b> from our legal team, 10 AM to 8 PM.</li>
              <li><b className="text-[#0C2756]">2. A free review</b> of your credit report and lender notices.</li>
              <li><b className="text-[#0C2756]">3. A settlement plan</b> with a fixed monthly fee, explained before you pay anything.</li>
            </ol>
          </div>
        </section>

        <EligibilityForm />
      </main>

      <footer className="border-t border-[#DCE6F2] bg-white">
        <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-[#6B7C93]">
          <span>© {new Date().getFullYear()} CredSettle</span>
          <span className="flex gap-4">
            <Link href="/privacy-policy" className="underline-offset-2 hover:underline">Privacy policy</Link>
            <Link href="/terms-and-conditions" className="underline-offset-2 hover:underline">Terms</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
