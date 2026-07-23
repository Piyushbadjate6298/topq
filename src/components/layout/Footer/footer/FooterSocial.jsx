// src/components/layout/Footer/footer/FooterSocial.jsx

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import footerData from "./footer";

const iconMap = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  Linkedin: FaLinkedinIn,
  Youtube: FaYoutube,
  Twitter: FaXTwitter,
};

export default function FooterSocial() {
  return (
    <div className="flex flex-col gap-y-8">

      {/* Social Links */}
      <div className="flex flex-col gap-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#01295A]">
          Connect With Us
        </h3>

        <div className="flex flex-wrap gap-2.5">
          {footerData.social.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.platform}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-200 hover:border-[#01295A] hover:bg-[#01295A] hover:text-white"
              >
                {Icon && <Icon size={15} />}
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Download App */}
      <div className="flex flex-col gap-y-4">
        <div className="flex items-center gap-2 text-[#01295A]">
          <Download size={16} className="text-[#FE7C02]" />
          <span className="font-bold text-sm tracking-wide">
            Download Our App
          </span>
        </div>

        <div className="flex flex-col gap-3">

          <a
            href={footerData.app.googlePlay.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-200 px-4 py-3 hover:bg-slate-50 transition"
          >
            <div className="text-xs text-slate-500">GET IT ON</div>
            <div className="font-semibold">
              {footerData.app.googlePlay.title}
            </div>
          </a>

          <a
            href={footerData.app.appStore.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-200 px-4 py-3 hover:bg-slate-50 transition"
          >
            <div className="text-xs text-slate-500">
              Download on the
            </div>
            <div className="font-semibold">
              {footerData.app.appStore.title}
            </div>
          </a>

        </div>
      </div>

    </div>
  );
}
