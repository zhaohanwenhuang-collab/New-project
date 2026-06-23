import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { SiteSettings } from "@/lib/settings";

type SettingsFormProps = {
  action: (formData: FormData) => Promise<void>;
  settings: SiteSettings;
};

export function SettingsForm({ action, settings }: SettingsFormProps) {
  return (
    <form action={action} className="grid gap-8">
      <Section title="品牌与SEO">
        <Field label="网站名称" name="siteName" defaultValue={settings.siteName} />
        <Field label="SEO标题" name="seoTitle" defaultValue={settings.seoTitle} />
        <TextField label="SEO描述" name="seoDescription" defaultValue={settings.seoDescription} />
        <Field label="社交分享图片" name="ogImage" defaultValue={settings.ogImage} />
      </Section>

      <Section title="首页首屏">
        <Field label="首屏标签" name="heroKicker" defaultValue={settings.heroKicker} />
        <Field label="主标题" name="heroTitle" defaultValue={settings.heroTitle} />
        <TextField label="副标题" name="heroSubtitle" defaultValue={settings.heroSubtitle} />
        <Field label="背景视频" name="heroVideo" defaultValue={settings.heroVideo} />
        <Field label="视频封面图" name="heroPoster" defaultValue={settings.heroPoster} />
        <Field label="主按钮文字" name="primaryButtonText" defaultValue={settings.primaryButtonText} />
        <Field label="次按钮文字" name="secondaryButtonText" defaultValue={settings.secondaryButtonText} />
      </Section>

      <Section title="联系信息">
        <Field label="联系电话" name="contactPhone" defaultValue={settings.contactPhone} />
        <Field label="企业邮箱" name="contactEmail" type="email" defaultValue={settings.contactEmail} />
        <Field label="公司地址" name="contactAddress" defaultValue={settings.contactAddress} />
        <Field label="微信二维码说明" name="wechatText" defaultValue={settings.wechatText} />
        <TextField label="联系页介绍" name="aboutIntro" defaultValue={settings.aboutIntro} />
      </Section>

      <Button type="submit" className="w-fit">
        <Save className="h-4 w-4" />
        保存设置
      </Button>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-md border border-white/10 bg-white/[0.045] p-5">
      <h2 className="mb-5 text-xl font-semibold">{title}</h2>
      <div className="grid gap-5 md:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} required defaultValue={defaultValue} />
    </div>
  );
}

function TextField({ label, name, defaultValue }: { label: string; name: string; defaultValue: string }) {
  return (
    <div className="grid gap-2 md:col-span-2">
      <Label htmlFor={name}>{label}</Label>
      <Textarea id={name} name={name} required defaultValue={defaultValue} />
    </div>
  );
}
