"use client";

import { useState, useTransition } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function UploadPanel() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <div className="rounded-md border border-white/10 bg-white/[0.055] p-5">
      <div className="mb-4 flex items-center gap-3">
        <Upload className="h-5 w-5 text-blue-200" />
        <div>
          <h2 className="font-semibold">图片 / 视频上传</h2>
          <p className="text-sm text-white/45">上传后复制返回地址到海报、视频或画廊字段。</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <Input
          type="file"
          accept="image/jpeg,image/png,image/webp,video/mp4"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            setError("");
            setUrl("");
            startTransition(async () => {
              const body = new FormData();
              body.append("file", file);
              const response = await fetch("/api/upload", { method: "POST", body });
              const result = await response.json();
              if (!response.ok) {
                setError(result.error || "上传失败");
                return;
              }
              setUrl(result.url);
            });
          }}
        />
        <Button
          type="button"
          variant="secondary"
          disabled={!url}
          onClick={() => navigator.clipboard.writeText(url)}
        >
          复制地址
        </Button>
      </div>
      {pending ? <p className="mt-3 text-sm text-blue-200">上传中...</p> : null}
      {url ? <p className="mt-3 break-all text-sm text-white/70">{url}</p> : null}
      {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}
    </div>
  );
}
