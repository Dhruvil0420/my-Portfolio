import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertCircle, MapPin } from "lucide-react";
import { Github, Linkedin, LeetCode } from "../components/Icons";
import { personalInfo } from "../data/portfolioData";
import { submitContactForm } from "../api/client";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResponse, setSubmitResponse] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (serverError) {
      setServerError("");
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (formData.name.trim().length < 2) {
      tempErrors.name = "Name must be at least 2 characters.";
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      tempErrors.email = "Please enter a valid email address.";
    }
    if (formData.subject.trim().length < 2) {
      tempErrors.subject = "Subject must be at least 2 characters.";
    }
    if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await submitContactForm({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        website: formData.website,
      });
      setSubmitResponse(response);
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      if (err?.fieldErrors) {
        const mapped = {};
        for (const [key, messages] of Object.entries(err.fieldErrors)) {
          if (Array.isArray(messages) && messages.length > 0) {
            mapped[key] = messages[0];
          }
        }
        setErrors(mapped);
      }
      setServerError(
        err?.message || "Failed to send message. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactLinks = [
    {
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
      breakAll: true,
    },
    {
      label: "LinkedIn",
      value: personalInfo.name,
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: "GitHub",
      value: personalInfo.githubHandle,
      href: personalInfo.github,
      icon: Github,
      external: true,
    },
    {
      label: "LeetCode",
      value: personalInfo.leetcodeHandle,
      href: personalInfo.leetcode,
      icon: LeetCode,
      external: true,
    },
  ];

  const inputBase =
    "w-full px-4 py-3 rounded-xl bg-ice-surface-muted border text-ice-text text-sm transition-colors focus:border-ice-accent";

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full min-h-screen text-ice-text transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* HEADER */}
        <motion.div variants={itemVariants} className="text-center space-y-4 mb-14">
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-ice-text">
            Get in <span className="text-ice-accent">Touch</span>
          </h1>
          <p className="text-ice-text-muted text-base sm:text-lg max-w-xl mx-auto">
            Have an opportunity, a project proposal, or just want to connect? Drop a message.
          </p>
          <div className="h-1.5 w-16 bg-ice-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 lg:gap-12 items-start">
          {/* CONTACT INFO */}
          <motion.div variants={itemVariants} className="md:col-span-2 space-y-5">
            <h2 className="font-display font-bold text-2xl text-ice-text">
              Connect With Me
            </h2>
            <p className="text-sm text-ice-text-muted leading-relaxed">
              Reach out directly via email or through my profiles below. I respond as soon as I can.
            </p>

            <div className="space-y-3 pt-2">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="ice-card flex items-center gap-4 p-4 rounded-2xl hover:border-ice-accent transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-ice-accent-soft text-ice-accent shrink-0">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-ice-text-muted uppercase tracking-wider">
                        {item.label}
                      </span>
                      <span
                        className={`text-sm font-bold text-ice-text ${
                          item.breakAll ? "break-all" : "truncate block"
                        }`}
                      >
                        {item.value}
                      </span>
                    </div>
                  </a>
                );
              })}

              <div className="ice-card flex items-center gap-4 p-4 rounded-2xl">
                <div className="p-3 rounded-xl bg-ice-accent-soft text-ice-accent shrink-0">
                  <MapPin size={19} aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-ice-text-muted uppercase tracking-wider">
                    Location
                  </span>
                  <span className="text-sm font-bold text-ice-text">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.div
            variants={itemVariants}
            className="ice-card md:col-span-3 p-6 sm:p-8 rounded-3xl"
          >
            <AnimatePresence mode="wait">
              {!submitResponse ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-ice-text">
                    Send a Message
                  </h2>

                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-sm"
                    >
                      <AlertCircle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  {/* Hidden honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-ice-text-muted"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className={`${inputBase} ${errors.name ? "border-rose-500" : "border-ice-border"}`}
                        placeholder="Your full name"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
                        >
                          <AlertCircle size={12} aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-ice-text-muted"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className={`${inputBase} ${errors.email ? "border-rose-500" : "border-ice-border"}`}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
                        >
                          <AlertCircle size={12} aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-ice-text-muted"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                      className={`${inputBase} ${errors.subject ? "border-rose-500" : "border-ice-border"}`}
                      placeholder="Role / Project / Collaboration"
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
                      >
                        <AlertCircle size={12} aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-ice-text-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={`${inputBase} resize-y ${errors.message ? "border-rose-500" : "border-ice-border"}`}
                      placeholder="Write your message here (minimum 10 characters)..."
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
                      >
                        <AlertCircle size={12} aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-ice-primary w-full py-3.5 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span
                          className="h-5 w-5 border-2 border-current border-t-transparent rounded-full animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  role="status"
                  className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                >
                  <div className="p-4 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                    <CheckCircle2 size={44} aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-bold text-2xl text-ice-text">
                    Message Received
                  </h2>
                  <p className="text-sm text-ice-text-muted max-w-sm leading-relaxed">
                    {submitResponse.message ||
                      "Thank you for reaching out. I will reply as soon as possible."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitResponse(null)}
                    className="btn-ice-secondary mt-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
