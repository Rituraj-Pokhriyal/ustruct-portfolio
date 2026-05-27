"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Copy, Check } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import BlueprintCanvas from "@/components/ui/BlueprintCanvas";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(1, "Company name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Please describe your project"),
});

type FormData = z.infer<typeof schema>;

const SERVICES_LIST = [
  "Structural Steel Detailing",
  "Miscellaneous Steel",
  "Shop Drawings",
  "GA Drawings",
  "Erection Drawings",
  "Connection Details",
  "Tekla 3D Modeling",
  "BIM Coordination",
  "Full Package",
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onSubmit = async (_data: FormData) => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(COMPANY.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-deep relative overflow-hidden">
      {/* Blueprint bg at low opacity */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <BlueprintCanvas animate={false} />
      </div>

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 20% 50%, rgba(30,144,255,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="w-8 h-px bg-orange-molten" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-orange-glow uppercase">
            08 · Contact
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading font-black text-section-title text-[#F0F4FF] mb-8 leading-tight">
              LET&apos;S BUILD
              <br />
              SOMETHING
              <br />
              <span className="text-orange-molten">TOGETHER.</span>
            </h2>

            <div className="space-y-5 mb-10">
              {/* Email */}
              <button
                onClick={copyEmail}
                className="flex items-center gap-4 group w-full text-left"
                data-cursor="button"
              >
                <div className="w-10 h-10 border border-border-mid flex items-center justify-center flex-shrink-0 group-hover:border-steel-blue transition-colors duration-200">
                  <Mail size={16} className="text-[#8A9AB5] group-hover:text-steel-light transition-colors" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-[#4A5568] uppercase tracking-wider mb-0.5">Email</p>
                  <p className="font-body text-sm text-[#F0F4FF] group-hover:text-steel-light transition-colors">
                    {COMPANY.email}
                  </p>
                </div>
                <div className="ml-auto">
                  {copied ? (
                    <Check size={14} className="text-green-500" />
                  ) : (
                    <Copy size={14} className="text-[#4A5568] group-hover:text-[#8A9AB5] transition-colors" />
                  )}
                </div>
              </button>

              {/* WhatsApp */}
              <a
                href={COMPANY.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
                data-cursor="button"
              >
                <div className="w-10 h-10 border border-border-mid flex items-center justify-center flex-shrink-0 group-hover:border-green-500 transition-colors duration-200">
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="#25D366"/>
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-[#4A5568] uppercase tracking-wider mb-0.5">WhatsApp</p>
                  <p className="font-body text-sm text-[#F0F4FF] group-hover:text-green-400 transition-colors">
                    {COMPANY.whatsapp}
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-border-mid flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-[#8A9AB5]" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-[#4A5568] uppercase tracking-wider mb-0.5">Location</p>
                  <p className="font-body text-sm text-[#F0F4FF]">{COMPANY.location}</p>
                </div>
              </div>
            </div>

            {/* Credentials */}
            <div className="flex flex-wrap gap-2">
              {["AISC Member", "Tekla Certified", "NISD Member", "ISO 9001"].map((cred) => (
                <span
                  key={cred}
                  className="px-3 py-1 border border-border-dim bg-surface/50 font-mono text-[10px] tracking-wider text-[#4A5568] uppercase"
                >
                  {cred}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20 gap-6"
              >
                <div className="w-16 h-16 border-2 border-green-500 rounded-full flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                  >
                    <Check size={28} className="text-green-500" />
                  </motion.div>
                </div>
                <div>
                  <h3 className="font-heading font-black text-2xl text-[#F0F4FF] mb-2">Message Sent!</h3>
                  <p className="font-body text-sm text-[#8A9AB5]">
                    We&apos;ll respond within 4 business hours.
                    <br />
                    Looking forward to working with you.
                  </p>
                </div>
                <div className="flex gap-2 mt-2">
                  {["DXF", "DWG", "IFC", "Tekla"].map((f) => (
                    <span key={f} className="px-2 py-1 bg-border-dim font-mono text-[9px] text-[#4A5568] uppercase">
                      {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Row 1 */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { id: "name", label: "Your Name *", placeholder: "John Smith", type: "text" },
                    { id: "company", label: "Company *", placeholder: "Apex Structural", type: "text" },
                  ].map(({ id, label, placeholder, type }) => (
                    <div key={id} className="relative">
                      <label className="block font-mono text-[10px] tracking-wider text-[#4A5568] uppercase mb-1">
                        {label}
                      </label>
                      <div className="relative">
                        <input
                          {...register(id as keyof FormData)}
                          type={type}
                          placeholder={placeholder}
                          onFocus={() => setFocused(id)}
                          onBlur={() => setFocused(null)}
                          className="w-full bg-surface border border-border-mid text-[#F0F4FF] font-body text-sm px-4 py-3 placeholder:text-[#2A3550] focus:outline-none transition-all duration-200"
                          style={{
                            borderColor: focused === id ? "#1E90FF" : undefined,
                            boxShadow: focused === id ? "0 0 0 3px rgba(30,144,255,0.15)" : undefined,
                          }}
                        />
                        {/* Dimension bracket on focus */}
                        {focused === id && (
                          <>
                            <div className="absolute -left-1 top-0 h-full w-px bg-steel-blue/60" />
                            <div className="absolute -left-2 top-0 w-2 h-1 border-l border-t border-steel-blue/60" />
                            <div className="absolute -left-2 bottom-0 w-2 h-1 border-l border-b border-steel-blue/60" />
                          </>
                        )}
                      </div>
                      {errors[id as keyof FormData] && (
                        <p className="mt-1 font-mono text-[10px] text-red-400">
                          {errors[id as keyof FormData]?.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Row 2 */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="block font-mono text-[10px] tracking-wider text-[#4A5568] uppercase mb-1">
                      Email *
                    </label>
                    <div className="relative">
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="john@apexstructural.com"
                        onFocus={() => setFocused("email")}
                        onBlur={() => setFocused(null)}
                        className="w-full bg-surface border border-border-mid text-[#F0F4FF] font-body text-sm px-4 py-3 placeholder:text-[#2A3550] focus:outline-none transition-all duration-200"
                        style={{
                          borderColor: focused === "email" ? "#1E90FF" : undefined,
                          boxShadow: focused === "email" ? "0 0 0 3px rgba(30,144,255,0.15)" : undefined,
                        }}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 font-mono text-[10px] text-red-400">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] tracking-wider text-[#4A5568] uppercase mb-1">
                      Service Needed *
                    </label>
                    <select
                      {...register("service")}
                      className="w-full bg-surface border border-border-mid text-[#F0F4FF] font-body text-sm px-4 py-3 focus:outline-none focus:border-steel-blue appearance-none"
                    >
                      <option value="">Select service...</option>
                      {SERVICES_LIST.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1 font-mono text-[10px] text-red-400">{errors.service.message}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="relative">
                  <label className="block font-mono text-[10px] tracking-wider text-[#4A5568] uppercase mb-1">
                    Project Description *
                  </label>
                  <div className="relative">
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Describe your project scope, timeline, and any specific requirements..."
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      className="w-full bg-surface border border-border-mid text-[#F0F4FF] font-body text-sm px-4 py-3 placeholder:text-[#2A3550] focus:outline-none resize-none transition-all duration-200"
                      style={{
                        borderColor: focused === "message" ? "#1E90FF" : undefined,
                        boxShadow: focused === "message" ? "0 0 0 3px rgba(30,144,255,0.15)" : undefined,
                      }}
                    />
                  </div>
                  {errors.message && (
                    <p className="mt-1 font-mono text-[10px] text-red-400">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-orange-molten hover:bg-orange-glow disabled:opacity-60 text-white font-heading font-bold text-sm tracking-widest uppercase transition-all duration-200 relative overflow-hidden group"
                  data-cursor="button"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full block"
                      />
                      SENDING...
                    </span>
                  ) : (
                    <span className="relative z-10">SEND INQUIRY →</span>
                  )}
                  <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>

                <p className="font-mono text-[10px] text-[#4A5568] text-center">
                  We respond within 4 business hours · No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
