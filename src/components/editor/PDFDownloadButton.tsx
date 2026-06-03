"use client";

import dynamic from "next/dynamic";
import { Download, Loader2 } from "lucide-react";
import { CVTemplate } from "./CVTemplate";

// PDFDownloadLink must be loaded client-side only
const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false, loading: () => null }
);

interface PDFDownloadButtonProps {
  data: any;
  fileName?: string;
  className?: string;
  isPremium?: boolean;
}

export default function PDFDownloadButton({
  data,
  fileName = "mon-cv",
  className = "",
  isPremium = false,
}: PDFDownloadButtonProps) {
  return (
    <PDFDownloadLink
      document={<CVTemplate data={data} isPremium={isPremium} />}
      fileName={`${fileName}.pdf`}
      className={className}
    >
      {({ loading }) =>
        loading ? (
          <span className="flex items-center gap-2 text-xs font-bold h-10 px-4 rounded-xl border border-zinc-700 text-zinc-400 cursor-wait">
            <Loader2 size={14} className="animate-spin" />
            Génération...
          </span>
        ) : (
          <span className="flex items-center gap-2 text-xs font-bold h-10 px-4 rounded-xl border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:text-white transition-all cursor-pointer">
            <Download size={14} />
            Exporter PDF
          </span>
        )
      }
    </PDFDownloadLink>
  );
}
