"use client";

import { useActionState } from "react";
import { Clapperboard, LogIn } from "lucide-react";
import { loginAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [error, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <main className="grid min-h-screen place-items-center bg-black px-4">
      <form action={formAction} className="w-full max-w-md rounded-md border border-white/10 bg-white/[0.055] p-8 shadow-2xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md border border-blue-300/30 bg-white/8">
            <Clapperboard className="h-5 w-5 text-blue-200" />
          </span>
          <div>
            <h1 className="text-xl font-semibold">CMS后台登录</h1>
            <p className="text-sm text-white/45">AI Film Studio</p>
          </div>
        </div>
        <div className="grid gap-5">
          <div className="grid gap-2">
            <Label htmlFor="email">邮箱</Label>
            <Input id="email" name="email" type="email" defaultValue="admin@aifilm.studio" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">密码</Label>
            <Input id="password" name="password" type="password" defaultValue="ChangeMe123!" required />
          </div>
          {error ? <p className="text-sm text-red-300">{error}</p> : null}
          <Button type="submit" disabled={pending}>
            <LogIn className="h-4 w-4" />
            登录
          </Button>
        </div>
      </form>
    </main>
  );
}
