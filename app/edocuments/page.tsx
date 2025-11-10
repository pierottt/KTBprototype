"use client";

import { FileText, PenLine, CheckCircle2, Upload, Search, Clock, FileSignature, AlertCircle, ChevronRight } from "lucide-react";

export default function EDocumentsPage() {
  // Example mock e-documents
  const documents = [
    {
      id: "1",
      title: "Insurance Claim Form",
      desc: "Requires your signature to complete the claim process.",
      status: "Pending Signature",
      date: "Today",
      priority: "high",
      type: "Insurance"
    },
    {
      id: "2",
      title: "Account Update Consent",
      desc: "Authorize updated personal info sharing with partner bank.",
      status: "Signed",
      date: "Yesterday",
      priority: "normal",
      type: "Banking"
    },
    {
      id: "3",
      title: "Tax Declaration 2024",
      desc: "Annual tax declaration form for submission.",
      status: "Pending Signature",
      date: "2 days ago",
      priority: "high",
      type: "Tax"
    },
    {
      id: "4",
      title: "Privacy Policy Update",
      desc: "Review and acknowledge our updated privacy terms.",
      status: "Signed",
      date: "1 week ago",
      priority: "low",
      type: "Legal"
    },
  ];

  const pendingCount = documents.filter(d => d.status === "Pending Signature").length;
  const signedCount = documents.filter(d => d.status === "Signed").length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24">
      
      {/* Header */}
      <div className="bg-gradient-to-br from-sky-500 to-blue-600 px-5 pt-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
            <FileSignature className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">E-Documents</h1>
            <p className="text-sm text-sky-100">Sign & manage documents</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="h-4 w-4 text-orange-500" />
              <p className="text-xs font-medium text-slate-600">Pending</p>
            </div>
            <p className="text-2xl font-bold text-orange-500">{pendingCount}</p>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <p className="text-xs font-medium text-slate-600">Signed</p>
            </div>
            <p className="text-2xl font-bold text-green-500">{signedCount}</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-5 -mt-4 mb-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search documents..."
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
          />
        </div>
      </div>

      {/* Documents List */}
      <div className="px-5 space-y-3">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 active:scale-98 transition-transform"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2.5 rounded-xl shrink-0 ${
                doc.status === "Signed" 
                  ? "bg-green-100" 
                  : "bg-orange-100"
              }`}>
                <FileText className={`h-5 w-5 ${
                  doc.status === "Signed" 
                    ? "text-green-600" 
                    : "text-orange-600"
                }`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h2 className="font-semibold text-slate-900 text-base leading-snug">
                    {doc.title}
                  </h2>
                  {doc.priority === "high" && (
                    <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  )}
                </div>
                
                <p className="text-sm text-slate-600 mb-3 line-clamp-2">{doc.desc}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>{doc.date}</span>
                    <span className="px-2 py-0.5 bg-slate-100 rounded-full text-xs">
                      {doc.type}
                    </span>
                  </div>
                  
                  {doc.status === "Signed" ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="text-xs font-medium">Signed</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-orange-600">
                      <PenLine className="h-4 w-4" />
                      <span className="text-xs font-medium">Sign</span>
                    </div>
                  )}
                </div>
              </div>

              <ChevronRight className="h-5 w-5 text-slate-400 shrink-0 mt-1" />
            </div>
          </div>
        ))}
      </div>

      {/* Fixed Bottom Upload Button */}
      {/* <div className="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-white via-white to-transparent pointer-events-none">
        <button className="w-full bg-gradient-to-r from-sky-500 to-blue-600 active:from-sky-600 active:to-blue-700 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg active:shadow-md transition-all flex items-center justify-center gap-2 pointer-events-auto">
          <Upload className="h-5 w-5" />
          <span>Upload Document</span>
        </button>
      </div> */}
    </div>
  );
}