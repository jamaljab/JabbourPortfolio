import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../../data/portfolio.data";
import Button from "../ui/Button";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const { email, phone, location } = portfolioData;

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const formData = new FormData(event.target);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        setStatus('success');
        setStatusMessage('✅ Merci, je vous répondrai dans les meilleurs délais.');
        event.target.reset();
        
        setTimeout(() => {
          setStatus(null);
          setStatusMessage('');
        }, 5000);
      } else {
        throw new Error("Erreur lors de l'envoi");
      }
    } catch (error) {
      setStatus('error');
      setStatusMessage('❌ Une erreur est survenue lors de l\'envoi. Veuillez réessayer.');
      
      setTimeout(() => {
        setStatus(null);
        setStatusMessage('');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialIcons = {
    Facebook: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    Instagram: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
    LinkedIn: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    WhatsApp: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    )
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
                <div className="text-center mb-14">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/5 mb-4"
                  >
                    <span className="text-xs text-neutral-400 tracking-widest">Contactez-moi</span>
                  </motion.div>
                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-6xl font-black text-white"
                  >
                    Travaillons ensemble
                  </motion.h2>
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    whileInView={{ opacity: 1, width: 60 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                    className="h-0.5 bg-white mx-auto mt-4 rounded-full"
                  />
                </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-4">
            {[
              { icon: "✉️", label: "Email", value: email, href: `mailto:${email}` },
              { icon: "📱", label: "Téléphone", value: phone, href: `tel:${phone}` },
              { icon: "📍", label: "Localisation", value: location, href: "#" },
            ].map(({ icon, label, value, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex gap-4 items-center p-4 rounded-xl
                  bg-white dark:bg-neutral-900
                  border border-neutral-200 dark:border-neutral-800
                  hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10
                  transition-all duration-300 no-underline group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-11 h-11 flex-shrink-0 flex items-center justify-center
                  rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-xl
                  group-hover:scale-110 transition-transform duration-300">
                  {icon}
                </div>

                <div>
                  <div className="text-xs text-neutral-400 uppercase tracking-wide">
                    {label}
                  </div>
                  <div className="font-semibold text-sm text-neutral-800 dark:text-neutral-200">
                    {value}
                  </div>
                </div>
              </motion.a>
            ))}

            <div className="mt-4 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wide mb-3">
                Réseaux sociaux
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://web.facebook.com/jamal.jabbour.545632"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full
                    bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700
                    hover:border-[#1877F2] hover:shadow-md hover:shadow-[#1877F2]/20
                    transition-all duration-300 text-neutral-600 dark:text-neutral-300
                    hover:text-[#1877F2] dark:hover:text-[#1877F2]"
                  aria-label="Facebook"
                >
                  {socialIcons.Facebook}
                </a>
                <a
                  href="https://www.instagram.com/jamal_jirou/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full
                    bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700
                    hover:border-[#E4405F] hover:shadow-md hover:shadow-[#E4405F]/20
                    transition-all duration-300 text-neutral-600 dark:text-neutral-300
                    hover:text-[#E4405F] dark:hover:text-[#E4405F]"
                  aria-label="Instagram"
                >
                  {socialIcons.Instagram}
                </a>
                <a
                  href="https://www.linkedin.com/in/jamal-jabbour-3099961a8/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full
                    bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700
                    hover:border-[#0A66C2] hover:shadow-md hover:shadow-[#0A66C2]/20
                    transition-all duration-300 text-neutral-600 dark:text-neutral-300
                    hover:text-[#0A66C2] dark:hover:text-[#0A66C2]"
                  aria-label="LinkedIn"
                >
                  {socialIcons.LinkedIn}
                </a>
                <a
                  href="https://wa.me/212607781703"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full
                    bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700
                    hover:border-[#25D366] hover:shadow-md hover:shadow-[#25D366]/20
                    transition-all duration-300 text-neutral-600 dark:text-neutral-300
                    hover:text-[#25D366] dark:hover:text-[#25D366]"
                  aria-label="WhatsApp"
                >
                  {socialIcons.WhatsApp}
                </a>
              </div>
              <div className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="font-medium">WhatsApp:</span> 0607781703 ou 0649280586
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-neutral-900
              border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6"
          >
            <h3 className="font-bold text-neutral-900 dark:text-white mb-5 text-lg">
              Envoyer un message
            </h3>
            
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1.5">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    name="first_name"
                    placeholder="Votre prénom"
                    required
                    className="w-full px-4 py-2.5 rounded-xl text-sm
                      bg-neutral-50 dark:bg-neutral-800
                      border border-neutral-200 dark:border-neutral-700
                      text-neutral-900 dark:text-white
                      focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20
                      transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1.5">
                    Nom *
                  </label>
                  <input
                    type="text"
                    name="last_name"
                    placeholder="Votre nom"
                    required
                    className="w-full px-4 py-2.5 rounded-xl text-sm
                      bg-neutral-50 dark:bg-neutral-800
                      border border-neutral-200 dark:border-neutral-700
                      text-neutral-900 dark:text-white
                      focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20
                      transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="votre@email.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl text-sm
                    bg-neutral-50 dark:bg-neutral-800
                    border border-neutral-200 dark:border-neutral-700
                    text-neutral-900 dark:text-white
                    focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20
                    transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1.5">
                  Objet *
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Objet du message"
                  required
                  className="w-full px-4 py-2.5 rounded-xl text-sm
                    bg-neutral-50 dark:bg-neutral-800
                    border border-neutral-200 dark:border-neutral-700
                    text-neutral-900 dark:text-white
                    focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20
                    transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  name="message"
                  placeholder="Décrivez votre projet ou besoin..."
                  required
                  className="w-full px-4 py-2.5 rounded-xl text-sm resize-none
                    bg-neutral-50 dark:bg-neutral-800
                    border border-neutral-200 dark:border-neutral-700
                    text-neutral-900 dark:text-white
                    focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20
                    transition-all duration-300"
                />
              </div>

              <AnimatePresence>
                {status && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`p-4 rounded-xl text-sm font-medium ${
                      status === 'success'
                        ? 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800'
                        : 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
                    }`}
                  >
                    {statusMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              <Button 
                type="submit"
                variant="primary" 
                className="w-full justify-center relative overflow-hidden group"
                disabled={isSubmitting}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Envoi en cours...
                    </>
                  ) : (
                    "Envoyer ✉️"
                  )}
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}