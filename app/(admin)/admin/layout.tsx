import Link from "next/link";
import { redirect } from "next/navigation";
import { Clapperboard, FileText, LogOut, Plus, Settings } from "lucide-react";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/lib/actions/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-[#05060a]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-black/70 p-6 backdrop-blur-xl lg:block">
        <Link href="/admin" className="mb-10 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-blue-300/30 bg-white/8">
            <Clapperboard className="h-5 w-5 text-blue-200" />
          </span>
          <span className="font-semibold uppercase tracking-[0.18em]">CMS</span>
        </Link>
        <nav className="grid gap-2">
          <Button asChild variant="ghost" className="justify-start">
            <Link href="/admin/projects">
              <Settings className="h-4 w-4" /> 项目管理
            </Link>
          </Button>
          <Button asChild variant="ghost" className="justify-start">
            <Link href="/admin/settings">
              <FileText className="h-4 w-4" /> 网站设置
            </Link>
          </Button>
          <Button asChild variant="ghost" className="justify-start">
            <Link href="/admin/projects/new">
              <Plus className="h-4 w-4" /> 新建项目
            </Link>
          </Button>
        </nav>
        <form action={logoutAction} className="absolute bottom-6 left-6 right-6">
          <Button type="submit" variant="secondary" className="w-full">
            <LogOut className="h-4 w-4" /> 退出登录
          </Button>
        </form>
      </aside>
      <main className="px-4 py-8 lg:ml-72 lg:px-10">{children}</main>
    </div>
  );
}
