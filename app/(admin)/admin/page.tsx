import Link from "next/link";
import { Film, Plus, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [total, published] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { isPublished: true } })
  ]);

  return (
    <div className="grid gap-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="kicker mb-3">Admin</p>
          <h1 className="text-3xl font-semibold md:text-5xl">后台管理系统</h1>
        </div>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="h-4 w-4" /> 新建项目
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>项目总数</CardTitle></CardHeader>
          <CardContent className="text-4xl font-semibold">{total}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>已发布</CardTitle></CardHeader>
          <CardContent className="text-4xl font-semibold">{published}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>素材上传</CardTitle></CardHeader>
          <CardContent className="flex items-center gap-3 text-white/58">
            <Upload className="h-5 w-5 text-blue-200" /> 支持图片与视频
          </CardContent>
        </Card>
      </div>
      <Button asChild variant="secondary" className="w-fit">
        <Link href="/admin/projects">
          <Film className="h-4 w-4" /> 管理全部项目
        </Link>
      </Button>
    </div>
  );
}
