"use client";

import { ArrowRightIcon } from "@/components/icons";
import { announcement } from "@/content/site";

export default function AnnouncementBar() {
  return (
    <div className="w-full h-10 bg-lime text-forest flex items-center justify-center">
      <a
        href={announcement.href}
        className="flex items-center gap-1.5 text-[13px] font-medium transition-opacity duration-150 hover:opacity-70"
      >
        <span>{announcement.text}</span>
        <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
      </a>
    </div>
  );
}
