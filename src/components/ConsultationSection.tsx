import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_INFO, Language, SERVICES } from '../data/agencyData';

interface ConsultationSectionProps {
  lang: Language;
  onBackHome: () => void;
  onChangeLang: (lang: Language) => void;
  preselectedServiceId: string | null;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  lang,
  onBackHome,
  onChangeLang,
  preselectedServiceId,
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'digital-marketing-360',
  ]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [timeline, setTimeline] = useState('immediate');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedServices((prev) =>
        prev.includes(preselectedServiceId)
          ? prev
          : [...prev, preselectedServiceId]
      );
      setSubmitted(false);
    }
  }, [preselectedServiceId]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedServiceNames = SERVICES.filter((s) =>
    selectedServices.includes(s.id)
  ).map((s) => (lang === 'bn' ? s.titleBn : s.titleEn));

  const validatePhone = (raw: string): boolean => {
    const cleaned = raw.replace(/[\s\-()]/g, '');
    return /^(\+?880|0)?1[3-9]\d{8}$/.test(cleaned) || cleaned.length >= 10;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার নাম লিখুন।'
          : 'Please enter your full name.'
      );
      return;
    }

    if (!validatePhone(phone)) {
      setErrorMsg(
        lang === 'bn'
          ? 'অনুগ্রহ করে একটি সঠিক মোবাইল নাম্বার দিন (যেমন: 01989373683)।'
          : 'Please enter a valid mobile phone number (e.g., 01989373683).'
      );
      return;
    }

    if (selectedServices.length === 0) {
      setErrorMsg(
        lang === 'bn'
          ? 'অন্তত একটি সার্ভিস নির্বাচন করুন।'
          : 'Please select at least one service you are interested in.'
      );
      return;
    }

    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Digital Grower Ltd (DGL IT), I am ${name || 'a prospective client'}${
      businessName ? ` from ${businessName}` : ''
    }. Interested in: ${selectedServiceNames.join(', ')}. Phone: ${phone}. ${
      notes ? `Details: ${notes}` : ''
    }`
  );

  return (
    <section
      id="contact"
      className="relative pt-8 pb-20 lg:pt-12 lg:pb-24 min-h-screen bg-[#080809] text-white overflow-hidden"
    >
      {/* Atmospheric Background Photography with Black Scrim */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          src="/src/assets/images/service_fb_google_ads_1797025013646.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#080809]/92 via-[#0A0A0C]/88 to-[#080809]/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb + Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-neutral-400"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#F58B1E] transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'bn' ? 'হোমপেজ' : 'Homepage'}</span>
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#F58B1E] font-semibold">
              {lang === 'bn' ? 'কনসালটেশন নিন' : 'Get Consultant'}
            </span>
          </nav>

          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center gap-1 p-1 bg-black/60 border border-white/15 rounded-lg"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#F58B1E] text-[#080809]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('bn')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#F58B1E] text-[#080809]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Conversion Pitch */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
              {lang === 'bn'
                ? 'ফ্রি বিজনেস কনসালটেশন'
                : 'Get Consultant · Start Your Digital Growth'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
              {lang === 'bn'
                ? 'আজই আপনার ব্র্যান্ডের জন্য কাস্টম গ্রোথ প্ল্যান নিন'
                : 'Request a Custom Growth Strategy & Quote'}
            </h1>
            <p className="text-base text-neutral-300 leading-relaxed mb-8">
              {lang === 'bn'
                ? 'আপনার প্রয়োজনীয় সেবাগুলো সিলেক্ট করুন এবং প্রজেক্ট ব্রিফ জমা দিন। আমাদের সিনিয়র স্ট্র্যাটেজিস্ট টিম দ্রুত আপনার সাথে যোগাযোগ করবে।'
                : 'Select the services you need and share a quick project brief. Our Dhaka strategy team will review your goals and reach out within 1 business day.'}
            </p>

            {/* Immediate Call & WhatsApp Options */}
            <div className="space-y-4 pt-6 border-t border-white/10">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center justify-between p-4 rounded-xl bg-[#111114]/90 border border-white/15 hover:border-[#F58B1E] transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-[#F58B1E]/15 text-[#F58B1E] flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="block text-xs text-neutral-400">
                      {lang === 'bn'
                        ? 'সরাসরি কল করুন'
                        : 'Speak Directly with Our Team'}
                    </span>
                    <span className="font-mono-tabular text-lg font-bold text-white group-hover:text-[#F58B1E] transition-colors">
                      {COMPANY_INFO.phoneDisplay}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#F58B1E]">
                  {lang === 'bn' ? 'কল করুন' : 'Call Now'}
                </span>
              </a>

              <a
                href={`${COMPANY_INFO.whatsappHref}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-[#111114]/90 border border-white/15 hover:border-white/40 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-white/10 text-white flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="block text-xs text-neutral-400">
                      {lang === 'bn'
                        ? 'হোয়াটসঅ্যাপে দ্রুত আলোচনা'
                        : 'Chat via WhatsApp'}
                    </span>
                    <span className="font-mono-tabular text-base font-bold text-white">
                      {COMPANY_INFO.phoneDisplay}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-neutral-300 group-hover:text-white">
                  {lang === 'bn' ? 'মেসেজ পাঠান' : 'Open Chat'}
                </span>
              </a>
            </div>
          </div>

          {/* Right: Dynamic Interactive Quote & Project Brief Form */}
          <div className="lg:col-span-7 bg-[#111114]/90 backdrop-blur-md border border-white/15 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center max-w-md mx-auto">
                <div className="w-12 h-12 rounded-full bg-[#F58B1E]/20 text-[#F58B1E] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {lang === 'bn'
                    ? 'আপনার অনুরোধ সফলভাবে গৃহীত হয়েছে'
                    : 'Your Project Brief Has Been Received'}
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-6">
                  {lang === 'bn'
                    ? `ধন্যবাদ, ${name}! আমাদের টিম শীঘ্রই ${phone} নাম্বারে আপনার সাথে যোগাযোগ করবে। নির্বাচিত সেবা: ${selectedServiceNames.join(', ')}।`
                    : `Thank you, ${name}! Our strategist will contact you at ${phone} regarding: ${selectedServiceNames.join(', ')}.`}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`${COMPANY_INFO.whatsappHref}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors"
                  >
                    {lang === 'bn'
                      ? 'WhatsApp-এ এই ব্রিফ পাঠান'
                      : 'Send Brief on WhatsApp'}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-white/10 border border-white/15 hover:bg-white/15 rounded-lg transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'নতুন অনুরোধ করুন' : 'Edit Brief'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Multi-Select Services */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    {lang === 'bn'
                      ? 'কোন কোন সেবা নিতে চান?'
                      : 'Select Services Needed'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICES.map((service) => {
                      const active = selectedServices.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.id)}
                          aria-pressed={active}
                          className={`text-left px-3.5 py-2.5 min-h-[44px] rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#F58B1E] border-[#F58B1E] text-[#080809] font-semibold'
                              : 'bg-[#18181C] border-white/10 text-neutral-300 hover:border-white/30'
                          }`}
                        >
                          <span className="truncate">
                            {lang === 'bn' ? service.titleBn : service.titleEn}
                          </span>
                          <span
                            className={`font-mono-tabular text-xs shrink-0 ${
                              active ? 'text-[#080809]' : 'text-neutral-500'
                            }`}
                          >
                            {service.number}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Form Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="consult-name"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      {lang === 'bn' ? 'আপনার নাম *' : 'Your Full Name *'}
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={
                        lang === 'bn' ? 'যেমন: রাফিউল করিম' : 'e.g. Rafiul Karim'
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#18181C] text-white placeholder:text-neutral-500 border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F58B1E] focus:border-[#F58B1E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-phone"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      {lang === 'bn' ? 'মোবাইল নাম্বার *' : 'Phone Number *'}
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono-tabular bg-[#18181C] text-white placeholder:text-neutral-500 border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F58B1E] focus:border-[#F58B1E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-business"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      {lang === 'bn'
                        ? 'প্রতিষ্ঠান / ব্র্যান্ডের নাম'
                        : 'Company / Brand Name'}
                    </label>
                    <input
                      id="consult-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder={
                        lang === 'bn'
                          ? 'আপনার কোম্পানির নাম'
                          : 'Your Brand Name'
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#18181C] text-white placeholder:text-neutral-500 border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F58B1E] focus:border-[#F58B1E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-timeline"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      {lang === 'bn' ? 'কখন শুরু করতে চান?' : 'Target Timeline'}
                    </label>
                    <select
                      id="consult-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#18181C] text-white border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F58B1E] focus:border-[#F58B1E]"
                    >
                      <option value="immediate">
                        {lang === 'bn'
                          ? 'এই সপ্তাহেই শুরু করতে চাই'
                          : 'Immediate (This Week)'}
                      </option>
                      <option value="month">
                        {lang === 'bn'
                          ? 'আগামী ১ মাসের মধ্যে'
                          : 'Within 1 Month'}
                      </option>
                      <option value="retainer">
                        {lang === 'bn'
                          ? 'দীর্ঘমেয়াদী মাসিক পার্টনারশিপ'
                          : 'Ongoing Monthly Retainer'}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="consult-notes"
                    className="block text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    {lang === 'bn'
                      ? 'প্রজেক্ট সম্পর্কে সংক্ষিপ্ত বিবরণ'
                      : 'Project Goals / Notes'}
                  </label>
                  <textarea
                    id="consult-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'আপনার ব্যবসা ও লক্ষ্য সম্পর্কে কিছু লিখুন...'
                        : 'Tell us briefly about your business and campaign goals...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#18181C] text-white placeholder:text-neutral-500 border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F58B1E] focus:border-[#F58B1E]"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-center gap-2.5 p-3.5 rounded-lg bg-red-950/70 border border-red-500/40 text-sm text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-neutral-400">
                    {lang === 'bn'
                      ? `${selectedServices.length}টি সেবা নির্বাচিত হয়েছে`
                      : `${selectedServices.length} service(s) selected`}
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 min-h-[48px] text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'bn'
                      ? 'ফ্রি কনসালটেশন বুক করুন'
                      : 'Get Consultant'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
