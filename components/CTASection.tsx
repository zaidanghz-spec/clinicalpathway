import { motion } from "motion/react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-1/3 -right-1/3 w-2/3 h-2/3 bg-white rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.5, 1, 1.5],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-1/3 -left-1/3 w-2/3 h-2/3 bg-cyan-300 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-white text-4xl md:text-5xl mb-6">
              Ready to Transform Patient Care?
            </h2>
            <p className="text-teal-50 text-xl mb-8">
              Join hundreds of healthcare facilities improving outcomes with clinical pathways
            </p>
          </motion.div>

          {/* Newsletter/Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-12"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-white text-sm mb-2 block">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    className="pl-10 bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-white text-sm mb-2 block">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                  <Input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="pl-10 bg-white"
                  />
                </div>
              </div>
            </div>
            <Button
              size="lg"
              className="w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white group"
            >
              Request a Demo
              <ArrowRight className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 text-center"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-white text-2xl mb-2">24/7</div>
              <div className="text-teal-100">Support Available</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-white text-2xl mb-2">ISO 27001</div>
              <div className="text-teal-100">Certified Security</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-white text-2xl mb-2">HIPAA</div>
              <div className="text-teal-100">Compliant System</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="container mx-auto px-4 mt-16 pt-8 border-t border-white/20 relative z-10"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-teal-100 text-sm">
            © 2025 Clinical Pathway. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-teal-100 hover:text-white transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-teal-100 hover:text-white transition-colors text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-teal-100 hover:text-white transition-colors text-sm">
              Contact Us
            </a>
          </div>
        </div>
      </motion.footer>
    </section>
  );
}
