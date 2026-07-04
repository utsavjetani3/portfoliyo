"use client";

import React, { useState } from "react";
import {
  Search,
  Download,
  Trash2,
  Calendar,
  Mail,
  Phone,
  MessageSquare,
  ClipboardList,
  CheckCircle,
  AlertCircle,
  Plus,
  Loader2,
  X
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { updateLeadStatus, addLeadNote, deleteLead } from "@/lib/actions/crm";
import { useAppState } from "@/lib/store";

interface SerializedLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  notes: string[];
  createdAt: string;
  updatedAt: string;
}

export function LeadsClient({ leads }: { leads: SerializedLead[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedLead, setSelectedLead] = useState<SerializedLead | null>(null);
  
  const [noteText, setNoteText] = useState("");
  const [noteLoading, setNoteLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { addToast } = useAppState();

  const statuses = ["NEW", "CONTACTED", "PROPOSAL_SENT", "CONVERTED", "CLOSED"];

  const statusStyles: Record<string, string> = {
    NEW: "bg-blue-50 text-blue-600 border-blue-100",
    CONTACTED: "bg-amber-50 text-amber-600 border-amber-100",
    PROPOSAL_SENT: "bg-purple-50 text-purple-600 border-purple-100",
    CONVERTED: "bg-green-50 text-green-600 border-green-100",
    CLOSED: "bg-neutral-50 text-neutral-500 border-neutral-200",
  };

  // Filter logic
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      lead.subject.toLowerCase().includes(search.toLowerCase()) ||
      lead.message.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // CSV Export logic
  const exportToCSV = () => {
    try {
      const headers = ["Name", "Email", "Phone", "Subject", "Message", "Status", "Created At", "Notes"];
      const rows = filteredLeads.map((lead) => [
        `"${lead.name.replace(/"/g, '""')}"`,
        `"${lead.email.replace(/"/g, '""')}"`,
        `"${lead.phone.replace(/"/g, '""')}"`,
        `"${lead.subject.replace(/"/g, '""')}"`,
        `"${lead.message.replace(/"/g, '""')}"`,
        `"${lead.status}"`,
        `"${formatDate(lead.createdAt)}"`,
        `"${lead.notes.join(" | ").replace(/"/g, '""')}"`,
      ]);

      const csvContent =
        "data:text/csv;charset=utf-8," +
        [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `Utsav_Portfolio_Leads_${new Date().toISOString().split("T")[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      addToast("Leads exported successfully.", "success");
    } catch (error) {
      console.error("CSV export error:", error);
      addToast("Failed to export leads.", "error");
    }
  };

  // Status mutation logic
  const handleStatusChange = async (leadId: string, newStatus: string) => {
    setStatusLoading(true);
    try {
      const res = await updateLeadStatus(leadId, newStatus);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast(`Lead status updated to ${newStatus}`, "success");
        if (selectedLead && selectedLead.id === leadId) {
          setSelectedLead({ ...selectedLead, status: newStatus });
        }
      }
    } catch (err) {
      addToast("Failed to update status", "error");
    } finally {
      setStatusLoading(false);
    }
  };

  // Add note logic
  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !noteText.trim()) return;

    setNoteLoading(true);
    try {
      const res = await addLeadNote(selectedLead.id, noteText);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast("Note added successfully.", "success");
        setSelectedLead({
          ...selectedLead,
          notes: [...selectedLead.notes, noteText],
        });
        setNoteText("");
      }
    } catch (err) {
      addToast("Failed to append note", "error");
    } finally {
      setNoteLoading(false);
    }
  };

  // Delete lead logic
  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm("Are you sure you want to delete this lead? This cannot be undone.")) return;

    setDeleteLoading(true);
    try {
      const res = await deleteLead(leadId);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast("Lead record deleted successfully.", "success");
        setSelectedLead(null);
      }
    } catch (err) {
      addToast("Failed to delete lead", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-6 relative min-h-[500px]">
      {/* CRM Actions Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search leads name, email, query..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 pl-11 pr-4 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50 transition-colors"
          />
        </div>

        {/* Filter & Export */}
        <div className="flex gap-3 items-center shrink-0">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 rounded-xl py-2 px-4 focus:outline-none focus:border-indigo-500/50"
          >
            <option value="ALL">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status.replace("_", " ")}
              </option>
            ))}
          </select>

          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 py-2 px-4 bg-indigo-650 hover:bg-indigo-600 active:bg-indigo-755 text-white text-xs font-semibold rounded-xl transition-all shadow-sm cursor-pointer shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Leads Main Table List */}
      <div className="glass bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50 text-[10px] uppercase font-bold tracking-wider text-neutral-500">
                <th className="py-4 px-6">Name</th>
                <th className="py-4 px-6">Subject</th>
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-neutral-500">
                    No leads found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className="hover:bg-neutral-50 cursor-pointer transition-all group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-neutral-800 group-hover:text-indigo-600 transition-colors">
                          {lead.name}
                        </span>
                        <span className="text-xs text-neutral-500">{lead.email}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-xs font-medium text-neutral-700 line-clamp-1 max-w-[200px] sm:max-w-[300px]">
                        {lead.subject}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs text-neutral-500 font-mono">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={cn(
                          "text-[9px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded border inline-block",
                          statusStyles[lead.status] || "bg-neutral-50"
                        )}
                      >
                        {lead.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleDeleteLead(lead.id)}
                        className="text-neutral-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Side Overlay Panel */}
      {selectedLead && (
        <div className="fixed inset-0 z-40 flex justify-end">
          {/* Backdrop overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedLead(null)}
          />

          {/* Drawer container */}
          <div className="w-full max-w-md bg-white border-l border-neutral-200 z-10 flex flex-col h-full shadow-2xl relative">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-neutral-200 bg-neutral-50">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-indigo-650" />
                <h3 className="text-base font-bold text-neutral-900">Lead Details</h3>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="text-neutral-500 hover:text-neutral-800 transition-colors p-1 rounded-lg hover:bg-neutral-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Profile Card Summary */}
              <div className="bg-neutral-50 border border-neutral-200 p-4 rounded-xl space-y-3">
                <h4 className="text-sm font-bold text-neutral-800">{selectedLead.name}</h4>
                <div className="space-y-2 text-xs text-neutral-500">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-neutral-400" />
                    <a href={`mailto:${selectedLead.email}`} className="hover:text-indigo-600 hover:underline">
                      {selectedLead.email}
                    </a>
                  </div>
                  {selectedLead.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-neutral-400" />
                      <a href={`tel:${selectedLead.phone}`} className="hover:text-indigo-600">
                        {selectedLead.phone}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Inquired on {formatDate(selectedLead.createdAt)}</span>
                  </div>
                </div>
              </div>

              {/* Status Manager */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Lead Status
                </label>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedLead.status}
                    disabled={statusLoading}
                    onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                    className="flex-1 bg-neutral-50 border border-neutral-200 text-xs text-neutral-800 rounded-xl py-2 px-3 focus:outline-none focus:border-indigo-500/50 disabled:opacity-50"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                  {statusLoading && <Loader2 className="w-4 h-4 text-indigo-650 animate-spin" />}
                </div>
              </div>

              {/* Subject & Description Message */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Subject Inquiry
                </label>
                <p className="text-xs font-semibold text-neutral-800 bg-neutral-50 border border-neutral-200 p-3 rounded-xl">
                  {selectedLead.subject}
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Message Text</span>
                </label>
                <p className="text-xs text-neutral-700 bg-neutral-50 border border-neutral-200 p-4 rounded-xl leading-relaxed whitespace-pre-wrap">
                  {selectedLead.message}
                </p>
              </div>

              {/* Action Log / CRM Notes */}
              <div className="space-y-3 border-t border-neutral-200 pt-5">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Follow-up Notes
                </label>

                {/* Notes List */}
                <div className="space-y-2 max-h-[160px] overflow-y-auto">
                  {selectedLead.notes.length === 0 ? (
                    <p className="text-[11px] text-neutral-500 italic">No notes created yet. Add details below.</p>
                  ) : (
                    selectedLead.notes.map((note, idx) => (
                      <div key={idx} className="p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs text-neutral-700">
                        {note}
                      </div>
                    ))
                  )}
                </div>

                {/* Add note input */}
                <form onSubmit={handleAddNote} className="flex gap-2 items-center mt-2">
                  <input
                    type="text"
                    placeholder="Add progress note..."
                    value={noteText}
                    disabled={noteLoading}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="flex-1 bg-neutral-50 border border-neutral-200 text-xs text-neutral-800 rounded-xl py-2 px-3 focus:outline-none focus:border-indigo-500/50 placeholder:text-neutral-400 disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={noteLoading || !noteText.trim()}
                    className="p-2 bg-indigo-650 hover:bg-indigo-600 active:bg-indigo-755 disabled:opacity-50 text-white rounded-xl transition-all cursor-pointer shrink-0"
                  >
                    {noteLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-neutral-50 border-t border-neutral-200 flex gap-3">
              <button
                onClick={() => setSelectedLead(null)}
                className="flex-1 py-2 px-3 border border-neutral-200 hover:bg-neutral-100 rounded-xl text-xs font-semibold text-neutral-500 hover:text-neutral-800 transition-colors"
              >
                Close Panel
              </button>
              <button
                onClick={() => handleDeleteLead(selectedLead.id)}
                disabled={deleteLoading}
                className="py-2 px-3 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Lead</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
