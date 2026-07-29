import { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useGetProfile, useUpdateProfile, getGetProfileQueryKey } from '@/hooks/useProfile';
import type { Profile, Certification } from '@/hooks/useProfile';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';

const EMPTY_CERT: Omit<Certification, 'id'> = {
  name: '',
  issuer: '',
  issueDate: '',
  expiryDate: '',
  credentialId: '',
};

function generateId() {
  return `cert-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function CertificationsSection() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: profile, isLoading } = useGetProfile();
  const { mutate: updateProfile, isPending } = useUpdateProfile({
    mutation: {
      onSuccess: (data) => {
        queryClient.setQueryData(getGetProfileQueryKey(), data);
        setEditing(false);
      },
      onError: () => {
        toast({
          title: 'Could not save changes',
          description: 'Your certifications could not be saved. Please check your entries and try again.',
          variant: 'destructive',
        });
      },
    },
  });

  const [editing, setEditing] = useState(false);
  const [items, setItems] = useState<Certification[]>([]);
  const [editingItem, setEditingItem] = useState<Certification | null>(null);

  const certifications = profile?.certifications ?? [];

  function openEditor() {
    setItems(certifications.map((c) => ({ ...c })));
    setEditing(true);
    setEditingItem(null);
  }

  function startNew() {
    setEditingItem({ id: generateId(), ...EMPTY_CERT });
  }

  function startEdit(item: Certification) {
    setEditingItem({ ...item });
  }

  function saveItem() {
    if (!editingItem) return;
    const exists = items.some((i) => i.id === editingItem.id);
    if (exists) {
      setItems(items.map((i) => (i.id === editingItem.id ? editingItem : i)));
    } else {
      setItems([...items, editingItem]);
    }
    setEditingItem(null);
  }

  function removeItem(id: string) {
    setItems(items.filter((i) => i.id !== id));
    if (editingItem?.id === id) setEditingItem(null);
  }

  function save() {
    if (!profile) return;
    updateProfile({ data: { ...profile, certifications: items } as Profile });
  }

  function cancel() {
    setEditing(false);
    setEditingItem(null);
  }

  if (isLoading) {
    return (
      <section>
        <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-2.5 mb-1">
          <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280]">Certifications</h2>
        </div>
        <div className="py-8 text-center text-[13px] text-[#9CA3AF]">Loading…</div>
      </section>
    );
  }

  return (
    <section>
      <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-2.5 mb-1">
        <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280]">Certifications</h2>
        <button
          onClick={openEditor}
          className="text-[#9CA3AF] hover:text-[#0A0A0B] transition-colors p-1 cursor-pointer"
          data-testid="button-edit-certifications"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
      </div>

      {!editing && (
        <div className="flex flex-col">
          {certifications.length === 0 && (
            <div className="py-8 text-center text-[13px] text-[#9CA3AF]">No certifications added yet.</div>
          )}
          {certifications.map((cert, index) => {
            const isLast = index === certifications.length - 1;
            return (
              <div
                key={cert.id}
                className={`group grid grid-cols-[150px_1fr] gap-x-8 py-5 -mx-3 px-3 rounded-md transition-colors hover:bg-white ${
                  !isLast ? 'border-b border-[#E4E7EC]/60' : ''
                }`}
              >
                <div className="pt-0.5">
                  <span className="text-xs text-[#9CA3AF] font-medium tabular-nums whitespace-nowrap">
                    {cert.issueDate}
                    {cert.expiryDate ? ` — ${cert.expiryDate}` : ''}
                  </span>
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0A0A0B] leading-snug">{cert.name}</p>
                  <p className="text-[12px] text-[#6B7280] mt-0.5">{cert.issuer}</p>
                  {cert.credentialId && (
                    <p className="text-[11px] text-[#9CA3AF] mt-1.5 font-mono">ID: {cert.credentialId}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editing && (
        <div className="mt-3 border border-[#E4E7EC] rounded-lg overflow-hidden bg-[#FAFAFA]">
          <div className="divide-y divide-[#E4E7EC]">
            {items.length === 0 && !editingItem && (
              <div className="px-4 py-5 text-center text-[13px] text-[#9CA3AF]">No certifications yet — add one below.</div>
            )}
            {items.map((item) => (
              <div key={item.id} className="group flex items-center justify-between px-4 py-3 hover:bg-white transition-colors">
                <div className="flex-1 cursor-pointer" onClick={() => startEdit(item)}>
                  <p className="text-[13px] font-semibold text-[#0A0A0B]">{item.name}</p>
                  <p className="text-[12px] text-[#6B7280]">{item.issuer} · {item.issueDate}</p>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="opacity-0 group-hover:opacity-100 text-[#9CA3AF] hover:text-red-500 transition-all p-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {editingItem && (
            <div className="border-t border-[#E4E7EC] px-4 py-4 bg-white space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-[11px] uppercase tracking-wider text-[#6B7280] mb-1">Certification name</label>
                  <input
                    autoFocus
                    value={editingItem.name}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    placeholder="e.g. AWS Certified Developer"
                    className="w-full px-3 py-1.5 text-[13px] border border-[#E4E7EC] rounded-md focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C] bg-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] uppercase tracking-wider text-[#6B7280] mb-1">Issuing organization</label>
                  <input
                    value={editingItem.issuer}
                    onChange={(e) => setEditingItem({ ...editingItem, issuer: e.target.value })}
                    placeholder="e.g. Amazon Web Services"
                    className="w-full px-3 py-1.5 text-[13px] border border-[#E4E7EC] rounded-md focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#6B7280] mb-1">Issue date</label>
                  <input
                    value={editingItem.issueDate}
                    onChange={(e) => setEditingItem({ ...editingItem, issueDate: e.target.value })}
                    placeholder="YYYY-MM"
                    className="w-full px-3 py-1.5 text-[13px] border border-[#E4E7EC] rounded-md focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#6B7280] mb-1">
                    Expiry date <span className="normal-case text-[#9CA3AF]">(optional)</span>
                  </label>
                  <input
                    value={editingItem.expiryDate ?? ''}
                    onChange={(e) => setEditingItem({ ...editingItem, expiryDate: e.target.value })}
                    placeholder="YYYY-MM"
                    className="w-full px-3 py-1.5 text-[13px] border border-[#E4E7EC] rounded-md focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C] bg-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] uppercase tracking-wider text-[#6B7280] mb-1">
                    Credential ID <span className="normal-case text-[#9CA3AF]">(optional)</span>
                  </label>
                  <input
                    value={editingItem.credentialId ?? ''}
                    onChange={(e) => setEditingItem({ ...editingItem, credentialId: e.target.value })}
                    placeholder="e.g. ABC-123"
                    className="w-full px-3 py-1.5 text-[13px] border border-[#E4E7EC] rounded-md focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C] bg-white"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={saveItem}
                  disabled={!editingItem.name.trim() || !editingItem.issuer.trim() || !editingItem.issueDate.trim()}
                  className="px-3 py-1.5 text-[12px] font-semibold bg-[#0A0A0B] text-white rounded-md hover:bg-[#1a1a1b] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  {items.some((i) => i.id === editingItem.id) ? 'Update' : 'Add'}
                </button>
                <button
                  onClick={() => setEditingItem(null)}
                  className="px-3 py-1.5 text-[12px] font-medium text-[#6B7280] rounded-md hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {!editingItem && (
            <div className="border-t border-[#E4E7EC] px-4 py-3">
              <button
                onClick={startNew}
                className="flex items-center gap-1.5 text-[12px] font-medium text-[#6B7280] hover:text-[#0A0A0B] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add certification
              </button>
            </div>
          )}

          <div className="border-t border-[#E4E7EC] px-4 py-3 flex justify-end gap-2 bg-white">
            <button
              onClick={cancel}
              className="flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-[#6B7280] rounded-md border border-[#E4E7EC] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" />
              Cancel
            </button>
            <button
              onClick={save}
              disabled={isPending || !!editingItem}
              className="px-4 py-1.5 text-[12px] font-semibold bg-[#B8FF3C] text-[#0A0A0B] rounded-md hover:bg-[#a5f030] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isPending ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
