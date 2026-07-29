import { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useGetProfile, useUpdateProfile, getGetProfileQueryKey } from '@/hooks/useProfile';
import type { Profile, Education } from '@/hooks/useProfile';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';

const EMPTY_EDU: Omit<Education, 'id'> = {
  institution: '',
  degree: '',
  field: '',
  gpa: '',
  startDate: '',
  endDate: '',
};

function generateId() {
  return `edu-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function EducationSection() {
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
          description: 'Your education could not be saved. Please check your entries and try again.',
          variant: 'destructive',
        });
      },
    },
  });

  const [editing, setEditing] = useState(false);
  const [items, setItems] = useState<Education[]>([]);
  const [editingItem, setEditingItem] = useState<Education | null>(null);

  const education = profile?.education ?? [];

  function openEditor() {
    setItems(education.map((e) => ({ ...e })));
    setEditing(true);
    setEditingItem(null);
  }

  function startNew() {
    setEditingItem({ id: generateId(), ...EMPTY_EDU });
  }

  function startEdit(item: Education) {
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
    updateProfile({ data: { ...profile, education: items } as Profile });
  }

  function cancel() {
    setEditing(false);
    setEditingItem(null);
  }

  if (isLoading) {
    return (
      <section>
        <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-2.5 mb-1">
          <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280]">Education</h2>
        </div>
        <div className="py-8 text-center text-[13px] text-[#9CA3AF]">Loading…</div>
      </section>
    );
  }

  return (
    <section>
      <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-2.5 mb-1">
        <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280]">Education</h2>
        <button
          onClick={openEditor}
          className="text-[#9CA3AF] hover:text-[#0A0A0B] transition-colors p-1 cursor-pointer"
          data-testid="button-edit-education"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
      </div>

      {!editing && (
        <div className="flex flex-col">
          {education.length === 0 && (
            <div className="py-8 text-center text-[13px] text-[#9CA3AF]">No education added yet.</div>
          )}
          {education.map((edu, index) => {
            const isLast = index === education.length - 1;
            return (
              <div
                key={edu.id}
                className={`group grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-x-8 gap-y-0.5 py-5 -mx-3 px-3 rounded-md transition-colors hover:bg-white ${
                  !isLast ? 'border-b border-[#E4E7EC]/60' : ''
                }`}
              >
                <div className="pt-0.5">
                  <span className="text-xs text-[#9CA3AF] font-medium tabular-nums whitespace-nowrap">
                    {edu.startDate} — {edu.endDate}
                  </span>
                </div>
                <div>
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <h3 className="text-[15px] font-semibold text-[#0A0A0B] tracking-tight">{edu.institution}</h3>
                    <span className="text-[13px] font-medium text-[#6B7280]">{edu.degree} in {edu.field}</span>
                  </div>
                  {edu.gpa && (
                    <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded-sm bg-white border border-[#E4E7EC] text-xs font-medium text-[#6B7280]">
                      GPA: {edu.gpa}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editing && (
        <div className="mt-3 border border-[#E4E7EC] rounded-lg bg-white overflow-hidden">
          <div className="divide-y divide-[#E4E7EC]">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between px-4 py-3 hover:bg-[#F9FAFB]">
                <div>
                  <p className="text-[13px] font-semibold text-[#0A0A0B]">{item.institution || 'Untitled'}</p>
                  <p className="text-xs text-[#6B7280]">{item.degree} · {item.startDate} — {item.endDate}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => startEdit(item)}
                    className="p-1.5 rounded text-[#9CA3AF] hover:text-[#0A0A0B] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1.5 rounded text-[#9CA3AF] hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {items.length === 0 && (
              <div className="px-4 py-6 text-center text-[13px] text-[#9CA3AF]">No items yet. Add one below.</div>
            )}
          </div>

          {editingItem && (
            <div className="border-t border-[#E4E7EC] bg-[#F9FAFB] px-4 py-4 space-y-3">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6B7280]">
                {items.some(i => i.id === editingItem.id) ? 'Edit Entry' : 'New Entry'}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Institution</label>
                  <input
                    className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C]"
                    value={editingItem.institution}
                    onChange={(e) => setEditingItem({ ...editingItem, institution: e.target.value })}
                    placeholder="University or school"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Degree</label>
                  <input
                    className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C]"
                    value={editingItem.degree}
                    onChange={(e) => setEditingItem({ ...editingItem, degree: e.target.value })}
                    placeholder="e.g. Bachelor's, Master's"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Field of study</label>
                  <input
                    className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C]"
                    value={editingItem.field}
                    onChange={(e) => setEditingItem({ ...editingItem, field: e.target.value })}
                    placeholder="e.g. Computer Science"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">GPA (optional)</label>
                  <input
                    className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C]"
                    value={editingItem.gpa ?? ''}
                    onChange={(e) => setEditingItem({ ...editingItem, gpa: e.target.value })}
                    placeholder="3.8"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">Start date</label>
                  <input
                    className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C]"
                    value={editingItem.startDate}
                    onChange={(e) => setEditingItem({ ...editingItem, startDate: e.target.value })}
                    placeholder="2020-09"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6B7280] mb-1">End date</label>
                  <input
                    className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C]"
                    value={editingItem.endDate}
                    onChange={(e) => setEditingItem({ ...editingItem, endDate: e.target.value })}
                    placeholder="2024-06"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={saveItem}
                  disabled={!editingItem.institution || !editingItem.degree}
                  className="px-3 py-1.5 text-[12px] font-semibold bg-[#0A0A0B] text-white rounded-md hover:bg-[#1a1a1b] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  {items.some(i => i.id === editingItem.id) ? 'Update' : 'Add'}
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
                Add education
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
