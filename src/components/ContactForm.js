import { useState } from "react";
import Container from "./Container";
import emailjs from "@emailjs/browser";

function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'
    const [errorMessage, setErrorMessage] = useState("");

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey =
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY ||
        process.env.REACT_APP_EMAILJS_USER_ID;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("submitting");
        setErrorMessage("");

        try {
            if (!serviceId || !templateId || !publicKey) {
                throw new Error(
                    "EmailJS is not configured. In Create React App, env vars must start with REACT_APP_ (e.g. REACT_APP_EMAILJS_SERVICE_ID)."
                );
            }

            const templateParams = {
                from_name: formData.name,
                reply_to: formData.email,
                message: formData.message,
                name: formData.name,
                email: formData.email,
            };

            await emailjs.send(serviceId, templateId, templateParams, {
                publicKey,
            });

            setStatus("success");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            setStatus("error");
            const message =
                (typeof error === "object" && error && "text" in error && error.text) ||
                (error instanceof Error ? error.message : "") ||
                "Something went wrong. Please try again.";

            setErrorMessage(String(message));
        }
    };

    return (
        <Container>
            <div
                className="mx-auto mt-24 grid w-full max-w-[1180px] overflow-hidden rounded-3xl border border-black/10 bg-white/60 shadow-[0_18px_60px_rgba(26,28,35,0.08)] backdrop-blur-xl transition duration-420 ease-portfolio focus-within:-translate-y-px focus-within:shadow-[0_22px_70px_rgba(26,28,35,0.12)] lg:grid-cols-[0.8fr_1.2fr]"
                id="contact"
                data-reveal
                style={{ "--reveal-delay": "160ms" }}
            >
                <div className="bg-black p-8 text-left text-bg sm:p-12">
                    <p className="mb-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-orange">04 / Contact</p>
                    <h2 className="mb-4 text-4xl font-bold tracking-tight text-bg">Got a product to untangle?<span className="text-orange">.</span></h2>
                    <p className="max-w-sm text-[0.95rem] leading-7 text-bg/65">Bring me into your product and I’ll get up to speed quick, spot the leverage, and help move it forward. Fun to work with, strategic at heart, and uncompromising on the finished result.</p>
                </div>

                <div className="p-8 sm:p-12">
                {status === "success" ? (
                    <div className="animate-pop-in p-6 text-center">
                        <h3 className="mb-2 text-2xl text-[#111827]">Thank You!</h3>
                        <p className="mb-6 text-[#4b5563]">Your message has been sent successfully. I'll get back to you shortly.</p>
                        <button 
                            type="button"
                            className="cursor-pointer rounded-full border border-orange bg-transparent px-5 py-2.5 text-[0.9rem] font-semibold text-orange shadow-[0_4px_14px_rgba(254,119,67,0.1)] transition duration-220 ease-portfolio hover:-translate-y-0.5 hover:bg-orange hover:text-white hover:shadow-[0_10px_24px_rgba(254,119,67,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/45 focus-visible:ring-offset-2" 
                            onClick={() => setStatus("idle")}
                        >
                            Send another message
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2 text-left">
                            <label className="text-sm font-semibold text-[#374151]" htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="box-border w-full rounded-lg border-[1.5px] border-[#e5e7eb] bg-[#f9fafb] px-4 py-3 text-[0.95rem] text-[#1f2937] outline-none transition duration-220 focus:border-orange focus:bg-white focus:shadow-[0_0_0_4px_var(--color-orange-light)]"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-2 text-left">
                            <label className="text-sm font-semibold text-[#374151]" htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="box-border w-full rounded-lg border-[1.5px] border-[#e5e7eb] bg-[#f9fafb] px-4 py-3 text-[0.95rem] text-[#1f2937] outline-none transition duration-220 focus:border-orange focus:bg-white focus:shadow-[0_0_0_4px_var(--color-orange-light)]"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-2 text-left">
                            <label className="text-sm font-semibold text-[#374151]" htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                className="box-border min-h-[120px] w-full resize-y rounded-lg border-[1.5px] border-[#e5e7eb] bg-[#f9fafb] px-4 py-3 text-[0.95rem] text-[#1f2937] outline-none transition duration-220 focus:border-orange focus:bg-white focus:shadow-[0_0_0_4px_var(--color-orange-light)]"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="How can I help you?"
                                required
                            ></textarea>
                        </div>

                        {status === "error" && (
                            <p className="m-0 text-sm text-red-500">
                                {errorMessage || "Something went wrong. Please try again."}
                            </p>
                        )}

                        <button 
                            type="submit" 
                        className="mt-2 flex cursor-pointer items-center justify-center rounded-full border border-orange bg-orange px-6 py-3.5 text-base font-semibold text-white shadow-[0_8px_20px_rgba(254,119,67,0.2)] transition duration-220 ease-portfolio hover:-translate-y-0.5 hover:border-orange-hover hover:bg-orange-hover hover:shadow-[0_14px_30px_rgba(254,119,67,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/45 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0 disabled:hover:shadow-none" 
                            disabled={status === "submitting"}
                        >
                            {status === "submitting" ? (
                                <span className="inline-flex items-center gap-2">
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white"></span> Sending...
                                </span>
                            ) : (
                                "Send Message"
                            )}
                        </button>
                    </form>
                )}
                </div>
            </div>
        </Container>
    );
}

export default ContactForm;
