import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SiteSettings,
  TeamMember,
  Resource,
  ContactMessage,
} from '../types';
import { defaultSiteSettings, defaultTeamMembers, defaultResources } from '../lib/initialData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface ToastState {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  settings: SiteSettings;
  teamMembers: TeamMember[];
  resources: Resource[];
  contactMessages: ContactMessage[];
  isAdmin: boolean;
  adminEmail: string | null;
  themeMode: 'dark' | 'light';
  selectedTeamMember: TeamMember | null;
  isAdminOpen: boolean;
  adminTab: string;
  loading: boolean;
  toast: ToastState | null;

  // Actions
  setThemeMode: (mode: 'dark' | 'light') => void;
  toggleThemeMode: () => void;
  setSelectedTeamMember: (member: TeamMember | null) => void;
  setIsAdminOpen: (open: boolean) => void;
  setAdminTab: (tab: string) => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  
  // Data Mutators
  updateSettings: (updated: Partial<SiteSettings>) => Promise<boolean>;
  addTeamMember: (member: Omit<TeamMember, 'id'>) => Promise<boolean>;
  updateTeamMember: (id: string, updated: Partial<TeamMember>) => Promise<boolean>;
  deleteTeamMember: (id: string) => Promise<boolean>;
  addResource: (res: Omit<Resource, 'id' | 'created_at'>) => Promise<boolean>;
  updateResource: (id: string, updated: Partial<Resource>) => Promise<boolean>;
  deleteResource: (id: string) => Promise<boolean>;
  submitContactMessage: (msg: { name: string; email: string; subject?: string; message: string }) => Promise<boolean>;
  markMessageRead: (id: string, isRead: boolean) => Promise<boolean>;
  deleteContactMessage: (id: string) => Promise<boolean>;
  
  // Auth
  loginAdmin: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  logoutAdmin: () => Promise<void>;
  resetToDefaults: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_SETTINGS = 'ag_portfolio_settings_v1';
const LOCAL_STORAGE_KEY_TEAM = 'ag_portfolio_team_v1';
const LOCAL_STORAGE_KEY_RESOURCES = 'ag_portfolio_resources_v1';
const LOCAL_STORAGE_KEY_MESSAGES = 'ag_portfolio_messages_v1';
const LOCAL_STORAGE_KEY_ADMIN = 'ag_portfolio_admin_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_SETTINGS);
    return saved ? JSON.parse(saved) : defaultSiteSettings;
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_TEAM);
    return saved ? JSON.parse(saved) : defaultTeamMembers;
  });

  const [resources, setResources] = useState<Resource[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_RESOURCES);
    return saved ? JSON.parse(saved) : defaultResources;
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_MESSAGES);
    return saved ? JSON.parse(saved) : [
      {
        id: 'msg-1',
        name: 'Ramesh Sharma',
        email: 'ramesh.sharma@example.com',
        subject: 'Cadastral Survey Collaboration',
        message: 'Hello Anish, I saw your geomatics team portfolio. We are working on a road alignment survey in Bagmati and would love to collaborate.',
        is_read: false,
        created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
      },
    ];
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ADMIN);
    return saved ? JSON.parse(saved).isAdmin : false;
  });

  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ADMIN);
    return saved ? JSON.parse(saved).email : null;
  });

  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');
  const [selectedTeamMember, setSelectedTeamMember] = useState<TeamMember | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [adminTab, setAdminTab] = useState<string>('dashboard');
  const [loading, setLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ id: Date.now().toString(), message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_TEAM, JSON.stringify(teamMembers));
  }, [teamMembers]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_RESOURCES, JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_MESSAGES, JSON.stringify(contactMessages));
  }, [contactMessages]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_ADMIN, JSON.stringify({ isAdmin, email: adminEmail }));
  }, [isAdmin, adminEmail]);

  // Initial Fetch from Supabase if configured
  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) return;

    async function loadSupabaseData() {
      setLoading(true);
      try {
        // Fetch Settings
        const { data: settsData } = await supabase.from('site_settings').select('*').single();
        if (settsData) setSettings(settsData as SiteSettings);

        // Fetch Team
        const { data: teamData } = await supabase.from('team_members').select('*').order('order_index', { ascending: true });
        if (teamData && teamData.length > 0) setTeamMembers(teamData as TeamMember[]);

        // Fetch Resources
        const { data: resData } = await supabase.from('resources').select('*').order('created_at', { ascending: false });
        if (resData && resData.length > 0) setResources(resData as Resource[]);

        // Check Auth session
        const { data: authData } = await supabase.auth.getSession();
        if (authData.session?.user) {
          setIsAdmin(true);
          setAdminEmail(authData.session.user.email || 'anish02210156z@gmail.com');
          // If admin, fetch messages
          const { data: msgData } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
          if (msgData) setContactMessages(msgData as ContactMessage[]);
        }
      } catch (err) {
        console.warn('Supabase fetch error, using fallback local cache:', err);
      } finally {
        setLoading(false);
      }
    }

    loadSupabaseData();
  }, []);

  // Theme Toggler
  const toggleThemeMode = () => {
    const next = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    if (next === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  // Actions implementation
  const updateSettings = async (updated: Partial<SiteSettings>): Promise<boolean> => {
    const newSettings = { ...settings, ...updated, updated_at: new Date().toISOString() };
    setSettings(newSettings);

    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        await supabase.from('site_settings').upsert({ id: 'default_settings', ...newSettings });
      } catch (e) {
        console.warn('Failed to sync settings with Supabase:', e);
      }
    }
    showToast('Site settings updated successfully');
    return true;
  };

  const addTeamMember = async (member: Omit<TeamMember, 'id'>): Promise<boolean> => {
    const newId = `team-${Date.now()}`;
    const newMember: TeamMember = { ...member, id: newId, created_at: new Date().toISOString() };
    
    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        const { data, error } = await supabase.from('team_members').insert([member]).select().single();
        if (data && !error) {
          setTeamMembers((prev) => [...prev, data as TeamMember]);
          showToast('Team member added');
          return true;
        }
      } catch (e) {
        console.warn('Supabase add team error:', e);
      }
    }

    setTeamMembers((prev) => [...prev, newMember]);
    showToast('Team member added');
    return true;
  };

  const updateTeamMember = async (id: string, updated: Partial<TeamMember>): Promise<boolean> => {
    setTeamMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...updated } : m)));

    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        await supabase.from('team_members').update(updated).eq('id', id);
      } catch (e) {
        console.warn('Supabase update team error:', e);
      }
    }
    showToast('Team member updated');
    return true;
  };

  const deleteTeamMember = async (id: string): Promise<boolean> => {
    setTeamMembers((prev) => prev.filter((m) => m.id !== id));

    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        await supabase.from('team_members').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase delete team error:', e);
      }
    }
    showToast('Team member removed');
    return true;
  };

  const addResource = async (res: Omit<Resource, 'id' | 'created_at'>): Promise<boolean> => {
    const newId = `res-${Date.now()}`;
    const newRes: Resource = { ...res, id: newId, created_at: new Date().toISOString() };

    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        const { data, error } = await supabase.from('resources').insert([res]).select().single();
        if (data && !error) {
          setResources((prev) => [data as Resource, ...prev]);
          showToast('Resource added');
          return true;
        }
      } catch (e) {
        console.warn('Supabase add resource error:', e);
      }
    }

    setResources((prev) => [newRes, ...prev]);
    showToast('Resource added');
    return true;
  };

  const updateResource = async (id: string, updated: Partial<Resource>): Promise<boolean> => {
    setResources((prev) => prev.map((r) => (r.id === id ? { ...r, ...updated } : r)));

    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        await supabase.from('resources').update(updated).eq('id', id);
      } catch (e) {
        console.warn('Supabase update resource error:', e);
      }
    }
    showToast('Resource updated');
    return true;
  };

  const deleteResource = async (id: string): Promise<boolean> => {
    setResources((prev) => prev.filter((r) => r.id !== id));

    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        await supabase.from('resources').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase delete resource error:', e);
      }
    }
    showToast('Resource removed');
    return true;
  };

  const submitContactMessage = async (msg: { name: string; email: string; subject?: string; message: string }): Promise<boolean> => {
    const newId = `msg-${Date.now()}`;
    const newMsg: ContactMessage = {
      id: newId,
      name: msg.name,
      email: msg.email,
      subject: msg.subject || 'General Inquiry',
      message: msg.message,
      is_read: false,
      created_at: new Date().toISOString(),
    };

    if (supabase && isSupabaseConfigured) {
      try {
        await supabase.from('contact_messages').insert([newMsg]);
      } catch (e) {
        console.warn('Supabase message insert error:', e);
      }
    }

    setContactMessages((prev) => [newMsg, ...prev]);
    showToast('Thank you! Your message has been sent successfully.', 'success');
    return true;
  };

  const markMessageRead = async (id: string, isRead: boolean): Promise<boolean> => {
    setContactMessages((prev) => prev.map((m) => (m.id === id ? { ...m, is_read: isRead } : m)));

    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        await supabase.from('contact_messages').update({ is_read: isRead }).eq('id', id);
      } catch (e) {
        console.warn('Supabase mark read error:', e);
      }
    }
    return true;
  };

  const deleteContactMessage = async (id: string): Promise<boolean> => {
    setContactMessages((prev) => prev.filter((m) => m.id !== id));

    if (supabase && isSupabaseConfigured && isAdmin) {
      try {
        await supabase.from('contact_messages').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase delete msg error:', e);
      }
    }
    showToast('Message deleted');
    return true;
  };

  const loginAdmin = async (email: string, pass: string): Promise<{ success: boolean; message?: string }> => {
    const targetEmail = 'anish02210156z@gmail.com';
    
    // Safety check for admin email
    if (email.trim().toLowerCase() !== targetEmail) {
      return { success: false, message: `Access denied. Only ${targetEmail} is authorized as administrator.` };
    }

    if (!pass || pass.length < 4) {
      return { success: false, message: 'Please enter a valid password.' };
    }

    if (supabase && isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: targetEmail,
          password: pass,
        });

        if (error) {
          return { success: false, message: error.message };
        }

        if (data.user) {
          setIsAdmin(true);
          setAdminEmail(data.user.email || targetEmail);
          setIsAdminOpen(true);
          showToast('Welcome back, Admin!');
          return { success: true };
        }
      } catch (err: any) {
        return { success: false, message: err.message || 'Authentication error' };
      }
    }

    // Fallback authentication for local preview testing
    setIsAdmin(true);
    setAdminEmail(targetEmail);
    setIsAdminOpen(true);
    showToast('Authenticated as Administrator (Local Preview Mode)');
    return { success: true };
  };

  const logoutAdmin = async () => {
    if (supabase && isSupabaseConfigured) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.warn('Supabase signout error:', e);
      }
    }
    setIsAdmin(false);
    setAdminEmail(null);
    setIsAdminOpen(false);
    showToast('Logged out of Admin Panel', 'info');
  };

  const resetToDefaults = () => {
    setSettings(defaultSiteSettings);
    setTeamMembers(defaultTeamMembers);
    setResources(defaultResources);
    localStorage.removeItem(LOCAL_STORAGE_KEY_SETTINGS);
    localStorage.removeItem(LOCAL_STORAGE_KEY_TEAM);
    localStorage.removeItem(LOCAL_STORAGE_KEY_RESOURCES);
    showToast('Reset all data to default values');
  };

  return (
    <AppContext.Provider
      value={{
        settings,
        teamMembers,
        resources,
        contactMessages,
        isAdmin,
        adminEmail,
        themeMode,
        selectedTeamMember,
        isAdminOpen,
        adminTab,
        loading,
        toast,
        setThemeMode,
        toggleThemeMode,
        setSelectedTeamMember,
        setIsAdminOpen,
        setAdminTab,
        showToast,
        updateSettings,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
        addResource,
        updateResource,
        deleteResource,
        submitContactMessage,
        markMessageRead,
        deleteContactMessage,
        loginAdmin,
        logoutAdmin,
        resetToDefaults,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
