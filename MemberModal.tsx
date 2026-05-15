// components/admin/MemberModal.tsx
// Add / Edit member modal dialog

'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, User, Phone, CreditCard, DollarSign, Calendar, AlertCircle } from 'lucide-react';
import type { Member } from '@/lib/db';

type FormData = {
  name: string;
  phone: string;
  plan: string;
  fees_paid: number;
  due_amount: number;
  due_date: string;
};

const PLANS = ['Monthly Grind', 'Iron Champion', 'Zen Warrior'];

type Props = {
  member?: Member | null;  // null = add mode, Member = edit mode
  onClose: () => void;
  onSave: (data: FormData) => Promise<void>;
};

export default function MemberModal({ member, onClose, onSave }: Props) {
  const isEdit = !!member;

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();

  // Pre-fill form in edit mode
  useEffect(() => {
    if (member) {
      reset({
        name:       member.name,
        phone:      member.phone,
        plan:       member.plan,
        fees_paid:  member.fees_paid,
        due_amount: member.due_amount,
        due_date:   member.due_date,
      });
    }
  }, [member, reset]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg bg-forge-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div>
            <h2 className="font-condensed font-700 text-white text-xl uppercase tracking-wide">
              {isEdit ? 'Edit Member' : 'Add New Member'}
            </h2>
            <p className="text-forge-500 text-xs mt-0.5">
              {isEdit ? `Editing ${member?.name}` : 'Fill in member details'}
            </p>
          </div>
          <button onClick={onClose} className="text-forge-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSave)} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Name */}
            <div className="sm:col-span-2">
              <label className="label-gym flex items-center gap-1.5"><User size={11} /> Full Name</label>
              <input {...register('name', { required: 'Name is required' })} className="input-gym" placeholder="Member name" />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="label-gym flex items-center gap-1.5"><Phone size={11} /> Phone</label>
              <input
                {...register('phone', {
                  required: 'Phone is required',
                  pattern: { value: /^[6-9]\d{9}$/, message: 'Enter valid 10-digit number' },
                })}
                className="input-gym"
                placeholder="10-digit number"
                type="tel"
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
            </div>

            {/* Plan */}
            <div>
              <label className="label-gym flex items-center gap-1.5"><CreditCard size={11} /> Plan</label>
              <select {...register('plan', { required: 'Plan is required' })} className="input-gym">
                <option value="">Select plan</option>
                {PLANS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              {errors.plan && <p className="text-red-400 text-xs mt-1">{errors.plan.message}</p>}
            </div>

            {/* Fees Paid */}
            <div>
              <label className="label-gym flex items-center gap-1.5"><DollarSign size={11} /> Fees Paid (₹)</label>
              <input
                {...register('fees_paid', {
                  required: 'Required',
                  min: { value: 0, message: 'Cannot be negative' },
                  valueAsNumber: true,
                })}
                className="input-gym"
                type="number"
                placeholder="0"
              />
              {errors.fees_paid && <p className="text-red-400 text-xs mt-1">{errors.fees_paid.message}</p>}
            </div>

            {/* Due Amount */}
            <div>
              <label className="label-gym flex items-center gap-1.5"><AlertCircle size={11} /> Due Amount (₹)</label>
              <input
                {...register('due_amount', {
                  required: 'Required',
                  min: { value: 0, message: 'Cannot be negative' },
                  valueAsNumber: true,
                })}
                className="input-gym"
                type="number"
                placeholder="0"
              />
              {errors.due_amount && <p className="text-red-400 text-xs mt-1">{errors.due_amount.message}</p>}
            </div>

            {/* Due Date */}
            <div className="sm:col-span-2">
              <label className="label-gym flex items-center gap-1.5"><Calendar size={11} /> Due Date</label>
              <input
                {...register('due_date', { required: 'Due date is required' })}
                className="input-gym"
                type="date"
              />
              {errors.due_date && <p className="text-red-400 text-xs mt-1">{errors.due_date.message}</p>}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center py-3">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-fire flex-1 justify-center py-3 disabled:opacity-50"
            >
              {isSubmitting ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving…</>
              ) : (
                isEdit ? 'Save Changes' : 'Add Member'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
