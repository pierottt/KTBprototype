"use client";

import { useRouter } from "next/navigation";
import { FileText, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/toaster";

export default function EDocumentDetailPage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const router = useRouter();

  const handleSign = () => {
    toast({
      title: "Document signed",
      description: "Your electronic signature has been added successfully.",
    });
    router.push("/edocuments");
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <FileText className="h-7 w-7 text-sky-500" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Insurance Claim Form</h1>
          <p className="text-sm text-slate-500">Please review and sign below.</p>
        </div>
      </div>

      <Card className="p-5 bg-white shadow-md rounded-2xl text-slate-800 leading-relaxed">
        <p>
          This is a mock e-document content area. In a real system, this would render a PDF or structured text
          representing the actual contract or form. You can scroll, zoom, or highlight important parts before signing.
        </p>
        <p className="mt-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam finibus orci in magna sagittis, non gravida
          lectus tincidunt.
        </p>
      </Card>

      <div className="flex justify-center pt-2">
        <Button className="flex items-center gap-2" onClick={handleSign}>
          <PenLine className="h-4 w-4" />
          Sign Electronically
        </Button>
      </div>
    </div>
  );
}
