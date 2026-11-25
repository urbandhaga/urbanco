import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Address, Order } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import toast from 'react-hot-toast';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  addresses: Address[];
  orders: Order[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  addOrder: (order: Order) => void;
}

const DEMO_CUSTOMER: User & { password: string } = {
  id: 'user-001',
  email: 'demo@urbandhaagaa.com',
  name: 'Demo Customer',
  role: 'customer',
  password: 'demo123',
};

const getRoleForEmail = (email: string, metadataRole?: string): 'customer' | 'admin' => {
  if (metadataRole === 'admin') return 'admin';
  const configuredAdmin = import.meta.env.VITE_ADMIN_EMAIL as string | undefined;
  if (configuredAdmin && email.toLowerCase() === configuredAdmin.toLowerCase()) {
    return 'admin';
  }
  return 'customer';
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      addresses: [],
      orders: [],

      login: async (email, password) => {
        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase.auth.signInWithPassword({ email, password });
          if (error || !data.user) {
            toast.error(error?.message || 'Invalid email or password');
            return false;
          }
          const role = getRoleForEmail(
            data.user.email || email,
            (data.user.app_metadata?.role as string | undefined) ||
              (data.user.user_metadata?.role as string | undefined)
          );
          const user: User = {
            id: data.user.id,
            email: data.user.email || email,
            name: (data.user.user_metadata?.name as string) || email.split('@')[0],
            role,
          };
          set({ user, isAuthenticated: true });
          toast.success(`Welcome back, ${user.name}!`);
          return true;
        }

        if (email === DEMO_CUSTOMER.email && password === DEMO_CUSTOMER.password) {
          const { password: _, ...user } = DEMO_CUSTOMER;
          set({ user, isAuthenticated: true });
          toast.success(`Welcome back, ${user.name}!`);
          return true;
        }

        const registered = JSON.parse(localStorage.getItem('ud-registered-users') || '[]');
        const regUser = registered.find((u: any) => u.email === email && u.password === password);
        if (regUser) {
          const { password: _, ...user } = regUser;
          set({ user: { ...user, role: getRoleForEmail(user.email, user.role) }, isAuthenticated: true });
          toast.success(`Welcome back, ${user.name}!`);
          return true;
        }

        toast.error('Invalid email or password');
        return false;
      },

      register: async (name, email, password) => {
        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { name } },
          });
          if (error || !data.user) {
            toast.error(error?.message || 'Registration failed');
            return false;
          }
          const user: User = {
            id: data.user.id,
            email: data.user.email || email,
            name,
            role: getRoleForEmail(email),
          };
          set({ user, isAuthenticated: true });
          toast.success(`Welcome to Urban Dhaagaa, ${name}!`);
          return true;
        }

        const registered = JSON.parse(localStorage.getItem('ud-registered-users') || '[]');
        if (email === DEMO_CUSTOMER.email || registered.find((u: any) => u.email === email)) {
          toast.error('Email already registered');
          return false;
        }
        const newUser = {
          id: `user-${Date.now()}`,
          email,
          name,
          role: getRoleForEmail(email),
          password,
        };
        registered.push(newUser);
        localStorage.setItem('ud-registered-users', JSON.stringify(registered));
        const { password: _, ...user } = newUser;
        set({ user, isAuthenticated: true });
        toast.success(`Welcome to Urban Dhaagaa, ${name}!`);
        return true;
      },

      logout: () => {
        if (isSupabaseConfigured && supabase) {
          supabase.auth.signOut().catch(() => {});
        }
        set({ user: null, isAuthenticated: false });
        toast.success('Logged out successfully');
      },

      updateProfile: (data) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        }));
        toast.success('Profile updated');
      },

      addAddress: (address) => {
        const newAddress: Address = {
          ...address,
          id: `addr-${Date.now()}`,
        };
        set((state) => ({
          addresses: address.isDefault
            ? [...state.addresses.map((a) => ({ ...a, isDefault: false })), newAddress]
            : [...state.addresses, newAddress],
        }));
        toast.success('Address saved');
      },

      updateAddress: (id, data) => {
        set((state) => ({
          addresses: state.addresses.map((a) => (a.id === id ? { ...a, ...data } : a)),
        }));
      },

      deleteAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        }));
        toast.success('Address deleted');
      },

      addOrder: (order) => {
        set((state) => ({ orders: [order, ...state.orders] }));
      },
    }),
    { name: 'urban-dhaagaa-auth' }
  )
);
