// app/student/referrals/page.tsx
"use client";

import { useState } from "react";

export default function ReferralsPage() {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("SME-ROH-25");
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <section className="mb-8 md:mb-10 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Refer a Friend, Get Rewarded</h1>
        <p className="mt-1 md:mt-2 max-w-2xl mx-auto text-sm sm:text-base text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Share the SMEClabs experience with your friends. When they enroll in a course, you both receive exciting rewards!</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <div className="card p-4 sm:p-6 md:p-8">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight">Share Your Referral Link</h2>
            <p className="text-xs sm:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-1">Copy your code or send an email invite directly.</p>
            <div className="mt-4 md:mt-6 flex flex-col sm:flex-row gap-2">
              <input
                id="referralCode"
                type="text"
                readOnly
                value="SME-ROH-25"
                className="w-full text-center sm:text-left bg-[hsl(var(--muted))] border-2 border-dashed border-[hsl(var(--border))] rounded-xl px-3 md:px-4 py-2 md:py-3 font-mono tracking-widest focus:outline-none text-xs md:text-sm"
              />
              <div className="relative">
                <button
                  onClick={handleCopy}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1 md:gap-2 rounded-xl bg-[hsl(var(--primary))] text-white px-4 md:px-5 py-2 md:py-3 text-xs md:text-sm font-medium shadow-[var(--shadow)] hover:opacity-95 transition whitespace-nowrap"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
                    <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H4z" />
                  </svg>
                  Copy Code
                </button>
                <span
                  className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 text-xs bg-[hsl(var(--background))] text-[hsl(var(--foreground))] rounded-md transition-opacity duration-300 ${showTooltip ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                >
                  Copied to clipboard!
                </span>
              </div>
            </div>
            <div className="mt-4 md:mt-6">
              <label htmlFor="email" className="block text-xs md:text-sm font-medium text-[hsl(var(--foreground))]">Or invite via email</label>
              <div className="mt-1 flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  id="email"
                  placeholder="friend@example.com"
                  className="block w-full rounded-xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--background))/40] py-2 md:py-3 px-3 md:px-4 text-xs md:text-sm outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                />
                <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-white px-4 md:px-5 py-2 md:py-3 text-xs md:text-sm font-medium shadow-[var(--shadow)] hover:opacity-95 transition whitespace-nowrap">Send Invite</button>
              </div>
            </div>
          </div>

          <div className="card p-4 sm:p-6 md:p-8">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-3 md:mb-4">Referral Status</h2>
            <div className="flow-root">
              <ul role="list" className="-mb-8">
                <li>
                  <div className="relative pb-8">
                    <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-[hsl(var(--border))]" aria-hidden="true"></span>
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-8 w-8 rounded-full bg-[hsl(var(--teal))] flex items-center justify-center ring-8 ring-white dark:ring-[hsl(var(--background))]">
                          <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Referred <a href="#" className="font-medium text-[hsl(var(--foreground))]">Priya Sharma</a></p>
                        </div>
                        <div className="text-right text-xs whitespace-nowrap text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                          <time dateTime="2025-08-15">Aug 15</time>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="relative pb-8">
                    <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-[hsl(var(--border))]" aria-hidden="true"></span>
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-8 w-8 rounded-full bg-[hsl(var(--cyan))] flex items-center justify-center ring-8 ring-white dark:ring-[hsl(var(--background))]">
                          <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.518.759a1.25 1.25 0 00-.477 1.482l1.964 4.819a1.25 1.25 0 001.482.477l.759-1.518a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Referred <a href="#" className="font-medium text-[hsl(var(--foreground))]">Arjun Kumar</a></p>
                        </div>
                        <div className="text-right text-xs whitespace-nowrap text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                          <time dateTime="2025-08-22">Aug 22</time>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="relative">
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-8 w-8 rounded-full bg-[hsl(var(--muted))] flex items-center justify-center ring-8 ring-white dark:ring-[hsl(var(--background))]">
                          <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Priya Sharma&apos;s enrollment is pending</p>
                        </div>
                        <div className="text-right text-xs whitespace-nowrap text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                          <time dateTime="2025-08-26">Today</time>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6 md:space-y-8">
          <div className="card p-4 md:p-6">
            <h3 className="font-bold text-base md:text-lg">Your Referral Stats</h3>
            <div className="mt-3 md:mt-4 space-y-3 md:space-y-4">
              <div className="flex justify-between items-center text-xs md:text-sm">
                <span className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Friends Invited</span>
                <span className="font-bold text-base md:text-lg">2</span>
              </div>
              <div className="flex justify-between items-center text-xs md:text-sm">
                <span className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Successful Referrals</span>
                <span className="font-bold text-base md:text-lg">0</span>
              </div>
              <div className="flex justify-between items-center text-xs md:text-sm">
                <span className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Total Rewards Earned</span>
                <span className="font-bold text-base md:text-lg text-[hsl(var(--teal))]">₹0</span>
              </div>
            </div>
          </div>
          <div className="card p-4 md:p-6">
            <h3 className="font-bold text-base md:text-lg mb-3 md:mb-4">How It Works</h3>
            <ol className="relative border-l border-[hsl(var(--border))] space-y-4 md:space-y-6 text-xs md:text-sm">
              <li className="ml-4 md:ml-6">
                <span className="absolute flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-[hsl(var(--muted))] rounded-full -left-2.5 md:-left-3 ring-4 ring-white dark:ring-[hsl(var(--background))] text-[hsl(var(--primary))] font-bold text-xs">1</span>
                <h4 className="font-semibold">Share Your Code</h4>
                <p className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Send your unique referral code to your friends.</p>
              </li>
              <li className="ml-4 md:ml-6">
                <span className="absolute flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-[hsl(var(--muted))] rounded-full -left-2.5 md:-left-3 ring-4 ring-white dark:ring-[hsl(var(--background))] text-[hsl(var(--primary))] font-bold text-xs">2</span>
                <h4 className="font-semibold">Friend Enrolls</h4>
                <p className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Your friend uses your code during their course registration.</p>
              </li>
              <li className="ml-4 md:ml-6">
                <span className="absolute flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-[hsl(var(--muted))] rounded-full -left-2.5 md:-left-3 ring-4 ring-white dark:ring-[hsl(var(--background))] text-[hsl(var(--primary))] font-bold text-xs">3</span>
                <h4 className="font-semibold">You Both Get Rewarded</h4>
                <p className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Once their enrollment is confirmed, you both get a ₹500 Amazon voucher.</p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}