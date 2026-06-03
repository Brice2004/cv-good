"use client";

import dynamic from "next/dynamic";
import { CVTemplate } from "./CVTemplate";

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false }
);

interface PDFPreviewProps {
  data: any;
  isPremium?: boolean;
}

export default function PDFPreview({ data, isPremium = false }: PDFPreviewProps) {
  return (
    <PDFViewer className="w-full h-full border-none" showToolbar={false}>
      <CVTemplate data={data} isPremium={isPremium} />
    </PDFViewer>
  );
}
