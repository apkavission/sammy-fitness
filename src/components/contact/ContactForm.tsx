
"use client";

import { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { motion } from "motion/react";
import { ArrowRight, Loader2, Send } from "lucide-react";
import toast from "react-hot-toast";

const services = [
    "Personal Training",
    "Weight Management",
    "Strength & Conditioning",
    "Muscle Building",
    "Functional Fitness",
    "Online Coaching",
];

const packages = ["Starter", "Transformation", "Premium"];

const validationSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(60, "Name is too long")
        .required("Please enter your name"),

    email: Yup.string()
        .trim()
        .email("Please enter a valid email address")
        .required("Email address is required"),

    phone: Yup.string()
        .trim()
        .matches(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid phone number")
        .required("Phone number is required"),

    service: Yup.string().required("Please select a service"),

    package: Yup.string().required("Please select a package"),

    message: Yup.string()
        .trim()
        .min(10, "Please write at least 10 characters")
        .max(1000, "Message is too long")
        .required("Please tell us about your fitness goals"),
});

const inputClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition placeholder:text-muted/60 focus:border-[#C25A37] focus:ring-2 focus:ring-[#C25A37]/15";

const labelClass = "mb-2 block text-sm font-medium";

export default function ContactForm() {
    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            phone: "",
            service: "",
            package: "",
            message: "",
        },

        validationSchema,

        onSubmit: async (values, { resetForm }) => {
            try {
                // Demo-only submission. Backend integration will be added later.
                await new Promise((resolve) => setTimeout(resolve, 1000));

                console.log("Demo contact enquiry:", values);

                toast.success(
                    "Form validated successfully! Backend connection will be added later."
                );

                resetForm();
            } catch {
                toast.error("Something went wrong. Please try again.");
            }
        },
    });

    const { setFieldValue } = formik;

    useEffect(() => {
        const selectedPackage = new URLSearchParams(
            window.location.search
        ).get("package");

        if (selectedPackage) {
            const normalizedPackage = packages.find(
                (item) => item.toLowerCase() === selectedPackage.toLowerCase()
            );

            if (normalizedPackage) {
                void setFieldValue("package", normalizedPackage);
            }
        }
    }, [setFieldValue]);

    const getError = (field: keyof typeof formik.values) => {
        const error = formik.errors[field];
        const touched = formik.touched[field];

        return touched && error ? error : "";
    };

    return (
        <motion.div
            id="contact-form"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl shadow-black/5 sm:p-8 lg:p-10"
        >
            <div className="mb-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C25A37]">
                    Contact Form
                </span>

                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                    Tell Us About Your Goals
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted">
                    Fill in the details below. We'll use your answers to understand
                    what kind of training you're interested in.
                </p>
            </div>

            <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="name" className={labelClass}>
                            Full Name <span className="text-[#C25A37]">*</span>
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Enter your full name"
                            className={inputClass}
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {getError("name") && (
                            <p className="mt-2 text-xs text-red-500">
                                {getError("name")}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="email" className={labelClass}>
                            Email Address <span className="text-[#C25A37]">*</span>
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="Enter your email"
                            className={inputClass}
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {getError("email") && (
                            <p className="mt-2 text-xs text-red-500">
                                {getError("email")}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="phone" className={labelClass}>
                            Phone Number <span className="text-[#C25A37]">*</span>
                        </label>

                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="Enter your phone number"
                            className={inputClass}
                            value={formik.values.phone}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                        {getError("phone") && (
                            <p className="mt-2 text-xs text-red-500">
                                {getError("phone")}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="service" className={labelClass}>
                            Interested Service <span className="text-[#C25A37]">*</span>
                        </label>

                        <select
                            id="service"
                            name="service"
                            className={inputClass}
                            value={formik.values.service}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            <option value="">Select a service</option>
                            {services.map((service) => (
                                <option key={service} value={service}>
                                    {service}
                                </option>
                            ))}
                        </select>

                        {getError("service") && (
                            <p className="mt-2 text-xs text-red-500">
                                {getError("service")}
                            </p>
                        )}
                    </div>
                </div>

                <div>
                    <label htmlFor="package" className={labelClass}>
                        Interested Package <span className="text-[#C25A37]">*</span>
                    </label>

                    <select
                        id="package"
                        name="package"
                        className={inputClass}
                        value={formik.values.package}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    >
                        <option value="">Select a package</option>
                        {packages.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    {getError("package") && (
                        <p className="mt-2 text-xs text-red-500">
                            {getError("package")}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="message" className={labelClass}>
                        Tell Us About Your Fitness Goals{" "}
                        <span className="text-[#C25A37]">*</span>
                    </label>

                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="What are your goals? For example, weight management, muscle building, strength improvement..."
                        className={`${inputClass} resize-y`}
                        value={formik.values.message}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

                    <div className="mt-2 flex justify-between gap-3">
                        {getError("message") ? (
                            <p className="text-xs text-red-500">
                                {getError("message")}
                            </p>
                        ) : (
                            <span />
                        )}

                        <span className="text-xs text-muted">
                            {formik.values.message.length}/1000
                        </span>
                    </div>
                </div>

                <motion.button
                    type="submit"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={formik.isSubmitting}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#C25A37] px-6 py-4 font-semibold text-white shadow-lg shadow-[#C25A37]/20 transition hover:bg-[#ad4c2d] disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {formik.isSubmitting ? (
                        <>
                            <Loader2 size={19} className="animate-spin" />
                            Processing...
                        </>
                    ) : (
                        <>
                            Submit Enquiry
                            <Send size={18} />
                        </>
                    )}
                </motion.button>

                <p className="text-center text-xs leading-6 text-muted">
                    * This is currently a frontend demo form. Your enquiry is not
                    stored or sent until the backend is connected.
                </p>
            </form>
        </motion.div>
    );
}
