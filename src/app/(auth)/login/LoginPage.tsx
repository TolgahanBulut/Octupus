"use client";

import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";
import Image from "next/image";
import OctopusLogo from "../../../../public/assets/OctopusLogo.png";
import LoginLeftImg from "../../../../public/assets/LoginLeft.png";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username, password, remember);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Giriş başarısız. Bilgilerinizi kontrol edin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* Sol panel — mobilde gizli, masaüstünde sabit genişlik */}
      <div className="hidden md:flex w-206.25 shrink-0 min-h-screen bg-[#F8FAFC] flex-col px-10 pt-10">
        <div className="flex-none">
          <Image src={OctopusLogo} alt="Octopus Logo" width={235} height={46} priority />
        </div>
        <div className="mt-27 w-186.25 flex flex-col gap-2">
          <div className="flex justify-center">
            <Image src={LoginLeftImg} alt="Login Illustration" width={411} height={411} priority />
          </div>
          <div className="flex flex-col gap-4 mt-2">
            <h2 className="text-[32px] font-bold text-[#1E293B] leading-none">
              Let Free Your Creativity with Our Intuitive Content Creator
            </h2>
            <p className="text-base font-normal text-[#64748B] leading-none">
              No design degree is required! Effortlessly craft and design stunning and captivating
              content using our user-friendly creative editor. With our drag-and-drop technology,
              anyone can create amazing marketing materials in.
            </p>
          </div>
        </div>
      </div>

      {/* Sağ panel */}
      <div className="flex-1 min-h-screen bg-[#FFFFFF] flex flex-col items-center justify-center px-4 py-10 md:px-0 md:py-0">

         <div className="md:hidden mb-8">
          <Image src={OctopusLogo} alt="Octopus Logo" width={180} height={36} priority />
        </div>

        <div className="w-full max-w-sm md:w-108 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h1 className="text-[32px] font-bold text-[#1E293B] leading-none text-center">
              Welcome Octopus!
            </h1>
            <p className="text-sm font-normal text-[#94A3B8] leading-none text-center">
              Manage your smart signage, watch your company grow.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] leading-5 mb-1.5">
                  E-mail Address<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your e-mail address"
                  required
                  className="w-full px-4 py-2.5 border border-[#2ECC40] rounded-md text-sm leading-5 text-[#64748B] bg-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-green-400 placeholder:text-[#64748B] placeholder:font-normal"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1E293B] leading-5 mb-1.5">
                  Password<span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm leading-5 text-[#64748B] bg-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-green-400 placeholder:text-[#64748B] placeholder:font-normal pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-green-500 focus:ring-green-400"
                />
                <span className="text-sm font-normal text-[#1E293B] leading-3.5">Remember me?</span>
              </label>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-md -mt-4">
                {error}
              </div>
            )}

            <Button type="submit" size="lg" loading={loading} className="w-full h-11 rounded-lg">
              Login
            </Button>
          </form>

        </div>
      </div>
    </div>
  );
}