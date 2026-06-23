import { SettingsForm } from "@/components/admin/settings-form";
import { updateSettingsAction } from "@/lib/actions/settings";
import { getSiteSettings } from "@/lib/settings";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="mx-auto max-w-5xl">
      <p className="kicker mb-4">Site Content</p>
      <h1 className="text-3xl font-semibold md:text-5xl">网站设置</h1>
      <p className="mt-4 max-w-2xl text-white/58">
        管理首页首屏、联系方式和SEO信息。保存后前台页面会自动刷新缓存。
      </p>
      <div className="mt-10">
        <SettingsForm settings={settings} action={updateSettingsAction} />
      </div>
    </div>
  );
}
