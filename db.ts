// lib/db.ts
// All database operations using Supabase
// Tables: members | enquiries | admissions

import { supabase } from './supabase';

// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────

export type Member = {
  id?: string;
  name: string;
  phone: string;
  plan: string;
  fees_paid: number;
  due_amount: number;
  due_date: string;       // ISO date string e.g. "2024-08-01"
  joined_at?: string;
};

export type Enquiry = {
  id?: string;
  name: string;
  phone: string;
  message: string;
  created_at?: string;
};

export type Admission = {
  id?: string;
  name: string;
  age: number;
  phone: string;
  address: string;
  plan: string;
  created_at?: string;
};

// ─────────────────────────────────────────────
// MEMBERS
// ─────────────────────────────────────────────

/** Fetch all members ordered by join date (newest first) */
export async function getMembers(): Promise<Member[]> {
  const { data, error } = await supabase
    .from('members')
    .select('*')
    .order('joined_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Member[];
}

/** Add a new member */
export async function addMember(member: Omit<Member, 'id' | 'joined_at'>): Promise<Member> {
  const { data, error } = await supabase
    .from('members')
    .insert([member])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Member;
}

/** Update member fields by ID */
export async function updateMember(id: string, updates: Partial<Member>): Promise<void> {
  const { error } = await supabase
    .from('members')
    .update(updates)
    .eq('id', id);

  if (error) throw new Error(error.message);
}

/** Delete a member by ID */
export async function deleteMember(id: string): Promise<void> {
  const { error } = await supabase
    .from('members')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

// ─────────────────────────────────────────────
// ENQUIRIES
// ─────────────────────────────────────────────

/** Submit a new contact enquiry */
export async function addEnquiry(enquiry: Omit<Enquiry, 'id' | 'created_at'>): Promise<void> {
  const { error } = await supabase
    .from('enquiries')
    .insert([enquiry]);

  if (error) throw new Error(error.message);
}

/** Fetch all enquiries (admin only) */
export async function getEnquiries(): Promise<Enquiry[]> {
  const { data, error } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Enquiry[];
}

// ─────────────────────────────────────────────
// ADMISSIONS
// ─────────────────────────────────────────────

/** Submit a new gym admission form */
export async function addAdmission(admission: Omit<Admission, 'id' | 'created_at'>): Promise<void> {
  const { error } = await supabase
    .from('admissions')
    .insert([admission]);

  if (error) throw new Error(error.message);
}

/** Fetch all admissions (admin only) */
export async function getAdmissions(): Promise<Admission[]> {
  const { data, error } = await supabase
    .from('admissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Admission[];
}

// ─────────────────────────────────────────────
// DASHBOARD STATS — computed from live data
// ─────────────────────────────────────────────

export type DashboardStats = {
  totalMembers: number;
  activeMembers: number;
  totalCollection: number;
  totalDues: number;
  totalEnquiries: number;
  totalProfit: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const [membersRes, enquiriesRes] = await Promise.all([
    supabase.from('members').select('fees_paid, due_amount, due_date'),
    supabase.from('enquiries').select('id', { count: 'exact', head: true }),
  ]);

  if (membersRes.error) throw new Error(membersRes.error.message);

  const members       = membersRes.data ?? [];
  const totalMembers  = members.length;
  const today         = new Date().toISOString().split('T')[0];

  // Active = members whose due date hasn't passed
  const activeMembers = members.filter(m => m.due_date >= today).length;

  const totalCollection = members.reduce((sum, m) => sum + (m.fees_paid ?? 0), 0);
  const totalDues       = members.reduce((sum, m) => sum + (m.due_amount ?? 0), 0);

  // Simple profit calculation: collected - operational overhead placeholder
  const totalProfit = Math.round(totalCollection * 0.65);

  return {
    totalMembers,
    activeMembers,
    totalCollection,
    totalDues,
    totalEnquiries: enquiriesRes.count ?? 0,
    totalProfit,
  };
}
