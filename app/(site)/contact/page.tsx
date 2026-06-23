import type { Metadata } from "next";
import { Mail, MapPin, Phone, QrCode } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "联系我们",
  description: "联系AI影视制作公司，提交AI电影、广告、动画、短剧与品牌宣传片项目需求。"
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const contactItems = [
    { icon: Phone, label: "联系电话", value: settings.contactPhone },
    { icon: Mail, label: "企业邮箱", value: settings.contactEmail },
    { icon: MapPin, label: "公司地址", value: settings.contactAddress },
    { icon: QrCode, label: "微信二维码", value: settings.wechatText }
  ];

  return (
    <main className="pt-24">
      <section className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="kicker mb-4">Contact</p>
          <h1 className="text-4xl font-semibold md:text-6xl">联系我们</h1>
          <p className="mt-6 text-lg leading-8 text-white/62">{settings.aboutIntro}</p>
          <div className="mt-10 grid gap-5">
            {contactItems.map(({ icon: TypedIcon, label, value }) => (
              <div key={label} className="flex gap-4 rounded-md border border-white/10 bg-white/[0.055] p-5">
                <TypedIcon className="h-5 w-5 shrink-0 text-blue-200" />
                <div>
                  <p className="text-sm text-white/45">{label}</p>
                  <p className="mt-1 text-white/78">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
