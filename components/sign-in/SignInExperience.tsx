"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type AuthTab = "signin" | "register" | "reset";

export default function SignInExperience() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<AuthTab>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const switchTab = (tab: AuthTab) => {
    setActiveTab(tab);
    setFeedback(null);
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setFeedback({
        type: "error",
        text: "Please enter both your email address and password.",
      });
      return;
    }
    setFeedback({
      type: "success",
      text: "Signing in to your Zoiko Domains workspace…",
    });
    router.push("/account/domains");
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setFeedback({
        type: "error",
        text: "Please complete all fields to create your account.",
      });
      return;
    }
    setFeedback({
      type: "success",
      text: `Verification email sent to ${email.trim()}. Check your inbox to finish setup.`,
    });
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setFeedback({
        type: "error",
        text: "Enter the email address associated with your account.",
      });
      return;
    }
    setFeedback({
      type: "success",
      text: `If an account exists for ${email.trim()}, a password reset link is on the way.`,
    });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#F3F6F9]">
      {/* Full-viewport Figma background artwork */}
      <img
        src="/sign-in/bg-sign-in-illustration.webp"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left"
      />

      <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-4 py-8 lg:justify-end lg:px-0 lg:pr-[84px]">
        <div className="w-full max-w-[474px] rounded-[24px] bg-white px-[18px] pb-[18px] pt-[5px] shadow-[0_24px_60px_-30px_rgba(15,30,60,0.18),0_1px_2px_0_rgba(15,30,60,0.04)]">
          {/* Top 3-Tab Bar */}
          <div
            role="tablist"
            aria-label="Account"
            className="mx-auto grid h-[51px] max-w-[407px] grid-cols-3 items-stretch"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "signin"}
              onClick={() => switchTab("signin")}
              className={`relative flex items-center justify-center text-[15px] transition ${
                activeTab === "signin"
                  ? "font-semibold text-[#005870]"
                  : "font-medium text-[#1F2937] hover:text-[#005870]"
              }`}
            >
              <span>Sign in</span>
              {activeTab === "signin" && (
                <span className="absolute bottom-0 left-0 right-0 h-[3.3px] rounded-[2px] bg-[#005870]" />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "register"}
              onClick={() => switchTab("register")}
              className={`relative flex items-center justify-center text-[15px] transition ${
                activeTab === "register"
                  ? "font-semibold text-[#005870]"
                  : "font-medium text-[#1F2937] hover:text-[#005870]"
              }`}
            >
              <span>Register</span>
              {activeTab === "register" && (
                <span className="absolute bottom-0 left-0 right-0 h-[3.3px] rounded-[2px] bg-[#005870]" />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "reset"}
              onClick={() => switchTab("reset")}
              className={`relative flex items-center justify-center text-[15px] transition ${
                activeTab === "reset"
                  ? "font-semibold text-[#005870]"
                  : "font-medium text-[#1F2937] hover:text-[#005870]"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1/2 h-[18px] w-[1px] -translate-y-1/2 bg-[#DDE3EA]"
              />
              <span>Reset Password</span>
              {activeTab === "reset" && (
                <span className="absolute bottom-0 left-0 right-0 h-[3.3px] rounded-[2px] bg-[#005870]" />
              )}
            </button>
          </div>

          {/* Inner Elevated Form Panel */}
          <div
            role="tabpanel"
            className="mt-1 rounded-[18px] bg-white px-6 py-8 shadow-[0_10px_30px_-18px_rgba(15,30,60,0.14),0_0_0_1px_#F0F3F7] sm:px-[33px]"
          >
            {activeTab === "signin" && (
              <>
                <h1 className="text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0E2148] sm:text-[41.7px]">
                  Welcome back!
                </h1>
                <p className="mt-2 text-[15.8px] text-[#6B7A90]">
                  Sign in to your Zoiko Domains account.
                </p>

                <form onSubmit={handleSignInSubmit} className="mt-5 space-y-3">
                  <label className="block">
                    <span className="mb-1.5 block text-[14.2px] font-medium text-[#14213D]">
                      Email address
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="h-[43.3px] w-full rounded-[6px] border border-[#DDE3EA] bg-white px-[15px] text-[13.3px] text-[#14213D] placeholder-[#8A94A6] outline-none transition focus:border-[#005870]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[14.2px] font-medium text-[#14213D]">
                      Password
                    </span>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="h-[43.3px] w-full rounded-[6px] border border-[#DDE3EA] bg-white pl-[15px] pr-12 text-[13.3px] text-[#14213D] placeholder-[#8A94A6] outline-none transition focus:border-[#005870]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-1.5 top-1/2 flex h-[35px] w-[35px] -translate-y-1/2 items-center justify-center rounded-[8px] hover:bg-[#F3F6F9]"
                      >
                        <img
                          src="/sign-in/icons/icon-eye.svg"
                          alt=""
                          className="h-5 w-5"
                        />
                      </button>
                    </div>
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 pt-1">
                    <label className="flex cursor-pointer items-center gap-2.5 select-none">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={rememberMe}
                        onClick={() => setRememberMe((prev) => !prev)}
                        className={`flex h-5 w-5 items-center justify-center rounded-[4px] border-2 transition ${
                          rememberMe
                            ? "border-[#0A6EBD] bg-[#0A6EBD]"
                            : "border-[#DDE3EA] bg-white"
                        }`}
                      >
                        {rememberMe && (
                          <span className="-mt-0.5 block h-[6px] w-[10px] -rotate-45 border-b-2 border-l-2 border-white" />
                        )}
                      </button>
                      <span className="text-[13.3px] text-[#14213D]">
                        Remember me for 30 days
                      </span>
                    </label>

                    <button
                      type="button"
                      onClick={() => switchTab("reset")}
                      className="text-[13.3px] text-[#2A8682] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {feedback && (
                    <p
                      className={`rounded-[6px] px-3 py-2 text-[13px] ${
                        feedback.type === "error"
                          ? "bg-[#FFE9E7] text-[#8A1C12]"
                          : "bg-[#E9F5D0] text-[#1F4D1A]"
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex h-[46.7px] w-full items-center justify-center rounded-[6px] bg-[#CBF701] px-4 text-[16.7px] font-semibold text-[#1E1E1E] shadow-[0_8px_18px_-10px_rgba(10,110,189,0.7)] transition hover:brightness-95"
                  >
                    Sign in Securely
                  </button>
                </form>

                {/* Divider */}
                <div className="my-5 flex items-center gap-2.5">
                  <span className="h-[1px] flex-1 bg-[#DDE3EA]" />
                  <span className="text-[12.5px] text-[#6B7280]">
                    or continue with
                  </span>
                  <span className="h-[1px] flex-1 bg-[#DDE3EA]" />
                </div>

                {/* Social Sign-in Buttons */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => router.push("/account/domains")}
                    className="flex h-[50px] w-full items-center gap-5 rounded-[6px] border border-[#D9DFEA] bg-white px-[18px] text-left transition hover:bg-[#F9FBFD]"
                  >
                    <img
                      src="/sign-in/icons/icon-microsoft.svg"
                      alt=""
                      className="h-7 w-7 shrink-0"
                    />
                    <span className="flex-1 text-[14px] font-medium text-[#14213D]">
                      Continue with Microsoft
                    </span>
                    <span className="text-[17px] font-medium text-[#5E6B85]">
                      ›
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => router.push("/account/domains")}
                    className="flex h-[50px] w-full items-center gap-5 rounded-[6px] border border-[#D9DFEA] bg-white px-[18px] text-left transition hover:bg-[#F9FBFD]"
                  >
                    <img
                      src="/sign-in/icons/icon-google.svg"
                      alt=""
                      className="h-7 w-7 shrink-0"
                    />
                    <span className="flex-1 text-[14px] font-medium text-[#14213D]">
                      Continue with Google
                    </span>
                    <span className="text-[17px] font-medium text-[#5E6B85]">
                      ›
                    </span>
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-center gap-1.5 text-[15px]">
                  <span className="text-[#14213D]">New to Zoiko Orbit?</span>
                  <button
                    type="button"
                    onClick={() => switchTab("register")}
                    className="font-semibold text-[#005870] hover:underline"
                  >
                    Register
                  </button>
                </div>
              </>
            )}

            {activeTab === "register" && (
              <>
                <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0E2148] sm:text-[38px]">
                  Create account
                </h1>
                <p className="mt-2 text-[15.5px] text-[#6B7A90]">
                  Start registering and managing domains with Zoiko Domains.
                </p>

                <form
                  onSubmit={handleRegisterSubmit}
                  className="mt-5 space-y-3"
                >
                  <label className="block">
                    <span className="mb-1.5 block text-[14.2px] font-medium text-[#14213D]">
                      Full name
                    </span>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Doe"
                      className="h-[43.3px] w-full rounded-[6px] border border-[#DDE3EA] bg-white px-[15px] text-[13.3px] text-[#14213D] placeholder-[#8A94A6] outline-none focus:border-[#005870]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[14.2px] font-medium text-[#14213D]">
                      Email address
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="h-[43.3px] w-full rounded-[6px] border border-[#DDE3EA] bg-white px-[15px] text-[13.3px] text-[#14213D] placeholder-[#8A94A6] outline-none focus:border-[#005870]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[14.2px] font-medium text-[#14213D]">
                      Password
                    </span>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a strong password"
                        className="h-[43.3px] w-full rounded-[6px] border border-[#DDE3EA] bg-white pl-[15px] pr-12 text-[13.3px] text-[#14213D] placeholder-[#8A94A6] outline-none focus:border-[#005870]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-1.5 top-1/2 flex h-[35px] w-[35px] -translate-y-1/2 items-center justify-center rounded-[8px] hover:bg-[#F3F6F9]"
                      >
                        <img
                          src="/sign-in/icons/icon-eye.svg"
                          alt=""
                          className="h-5 w-5"
                        />
                      </button>
                    </div>
                  </label>

                  {feedback && (
                    <p
                      className={`rounded-[6px] px-3 py-2 text-[13px] ${
                        feedback.type === "error"
                          ? "bg-[#FFE9E7] text-[#8A1C12]"
                          : "bg-[#E9F5D0] text-[#1F4D1A]"
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex h-[46.7px] w-full items-center justify-center rounded-[6px] bg-[#CBF701] px-4 text-[16.7px] font-semibold text-[#1E1E1E] shadow-[0_8px_18px_-10px_rgba(10,110,189,0.7)] transition hover:brightness-95"
                  >
                    Create Account
                  </button>
                </form>

                <div className="mt-5 flex items-center justify-center gap-1.5 text-[15px]">
                  <span className="text-[#14213D]">
                    Already have an account?
                  </span>
                  <button
                    type="button"
                    onClick={() => switchTab("signin")}
                    className="font-semibold text-[#005870] hover:underline"
                  >
                    Sign in
                  </button>
                </div>
              </>
            )}

            {activeTab === "reset" && (
              <>
                <h1 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0E2148] sm:text-[36px]">
                  Reset password
                </h1>
                <p className="mt-2 text-[15.5px] text-[#6B7A90]">
                  Enter your email and we’ll send recovery instructions.
                </p>

                <form onSubmit={handleResetSubmit} className="mt-5 space-y-4">
                  <label className="block">
                    <span className="mb-1.5 block text-[14.2px] font-medium text-[#14213D]">
                      Email address
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="h-[43.3px] w-full rounded-[6px] border border-[#DDE3EA] bg-white px-[15px] text-[13.3px] text-[#14213D] placeholder-[#8A94A6] outline-none focus:border-[#005870]"
                    />
                  </label>

                  {feedback && (
                    <p
                      className={`rounded-[6px] px-3 py-2 text-[13px] ${
                        feedback.type === "error"
                          ? "bg-[#FFE9E7] text-[#8A1C12]"
                          : "bg-[#E9F5D0] text-[#1F4D1A]"
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex h-[46.7px] w-full items-center justify-center rounded-[6px] bg-[#CBF701] px-4 text-[16.7px] font-semibold text-[#1E1E1E] shadow-[0_8px_18px_-10px_rgba(10,110,189,0.7)] transition hover:brightness-95"
                  >
                    Send Reset Link
                  </button>
                </form>

                <div className="mt-5 flex items-center justify-center gap-1.5 text-[15px]">
                  <span className="text-[#14213D]">Remembered it?</span>
                  <button
                    type="button"
                    onClick={() => switchTab("signin")}
                    className="font-semibold text-[#005870] hover:underline"
                  >
                    Back to Sign in
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Card Bottom Legal Footer */}
          <footer className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 pt-1 text-[12.5px] text-[#4B5563]">
            <nav aria-label="Legal" className="flex flex-wrap items-center">
              <Link href="/legal/privacy" className="hover:underline">
                Privacy
              </Link>
              <span className="px-2 text-[#9CA3AF]">•</span>
              <Link href="/legal/terms" className="hover:underline">
                Terms
              </Link>
              <span className="px-2 text-[#9CA3AF]">•</span>
              <Link href="/legal/accessibility" className="hover:underline">
                Accessibility
              </Link>
              <span className="px-2 text-[#9CA3AF]">•</span>
              <Link href="/account/support" className="hover:underline">
                Help
              </Link>
            </nav>

            <span>© 2026 Zoiko Tech Inc.</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
