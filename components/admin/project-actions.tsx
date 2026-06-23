"use client";

import { useTransition } from "react";
import Link from "next/link";
import { Edit, Eye, EyeOff, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteProjectAction, togglePublishAction } from "@/lib/actions/projects";

export function ProjectActions({
  id,
  slug,
  isPublished
}: {
  id: string;
  slug: string;
  isPublished: boolean;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-wrap gap-2">
      <Button asChild size="sm" variant="secondary">
        <Link href={`/projects/${slug}`}>查看</Link>
      </Button>
      <Button asChild size="sm" variant="secondary">
        <Link href={`/admin/projects/${id}/edit`}>
          <Edit className="h-4 w-4" />
        </Link>
      </Button>
      <Button
        size="sm"
        variant="secondary"
        disabled={pending}
        onClick={() => startTransition(() => togglePublishAction(id, !isPublished))}
      >
        {isPublished ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </Button>
      <Button
        size="sm"
        variant="destructive"
        disabled={pending}
        onClick={() => {
          if (window.confirm("确认删除该项目？")) {
            startTransition(() => deleteProjectAction(id));
          }
        }}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
