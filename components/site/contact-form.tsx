"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="grid gap-5 rounded-md border border-white/10 bg-white/[0.055] p-6"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.checkValidity()) return;
        setSent(true);
        form.reset();
      }}
    >
      <div className="grid gap-2">
        <Label htmlFor="name">姓名</Label>
        <Input id="name" name="name" required minLength={2} placeholder="您的姓名" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">邮箱</Label>
        <Input id="email" name="email" type="email" required placeholder="name@example.com" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="phone">电话</Label>
        <Input id="phone" name="phone" required pattern="^[0-9+\\-\\s]{6,}$" placeholder="+86 138 0000 0000" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="brief">项目需求</Label>
        <Textarea id="brief" name="brief" required minLength={10} placeholder="请描述项目类型、目标、周期和预算范围" />
      </div>
      {sent ? <p className="text-sm text-blue-200">需求已记录，正式部署后可接入邮件或CRM。</p> : null}
      <Button type="submit">
        <Send className="h-4 w-4" />
        提交需求
      </Button>
    </form>
  );
}
