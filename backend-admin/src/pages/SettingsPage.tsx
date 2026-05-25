
import { Globe, Bell, Shield, Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-10 max-w-4xl pb-20">
      <header>
        <h2 className="text-3xl font-bold text-white tracking-tight">System Settings</h2>
        <p className="text-gray-500 text-sm mt-2 font-medium">Fine-tune your restaurant's digital identity and operational preferences.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column: Form */}
        <div className="xl:col-span-2 space-y-8">
          <section className="bg-[#0F0F0F] border border-white/5 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl rounded-full" />
            
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-orange-500/10 rounded-xl border border-orange-500/20">
                <Globe className="w-5 h-5 text-orange-500" />
              </div>
              <h3 className="text-white font-bold text-lg tracking-tight">Restaurant Profile</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: 'Restaurant Name', placeholder: 'Royal Spice Restaurant', icon: <Globe className="w-3.5 h-3.5"/> },
                { label: 'Official Phone', placeholder: '+1 (555) 000-0000', icon: <Phone className="w-3.5 h-3.5"/> },
                { label: 'Business Email', placeholder: 'contact@royalspice.com', icon: <Mail className="w-3.5 h-3.5"/> },
                { label: 'Physical Address', placeholder: '123 Main St, City', icon: <MapPin className="w-3.5 h-3.5"/> },
              ].map(({ label, placeholder, icon }) => (
                <div key={label} className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">
                    {icon} {label}
                  </label>
                  <input 
                    type="text" 
                    placeholder={placeholder}
                    className="w-full bg-white/5 border border-white/5 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 placeholder-gray-700 font-medium" 
                  />
                </div>
              ))}
              <div className="md:col-span-2 space-y-2">
                <label className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">
                  <Clock className="w-3.5 h-3.5"/> Opening Hours
                </label>
                <input 
                  type="text" 
                  defaultValue="Mon–Sun: 11:00 AM – 10:00 PM"
                  className="w-full bg-white/5 border border-white/5 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 font-medium" 
                />
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/5">
              <button className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-bold rounded-2xl px-8 py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-xl shadow-red-900/20 active:scale-95">
                Update Settings
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Cards */}
        <div className="space-y-6">
          <section className="bg-white/5 border border-white/5 rounded-[2rem] p-8">
            <h3 className="text-white font-bold text-base mb-6 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-500" />
              Security
            </h3>
            <p className="text-gray-500 text-xs leading-relaxed mb-6">
              Your administrative session is encrypted. Always ensure you sign out from public devices.
            </p>
            <button className="w-full py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition">
              Change Password
            </button>
          </section>

          <section className="bg-white/5 border border-white/5 rounded-[2rem] p-8">
            <h3 className="text-white font-bold text-base mb-6 flex items-center gap-2">
              <Bell className="w-4 h-4 text-purple-500" />
              Notifications
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-300">Email Alerts</span>
                <div className="w-8 h-4 bg-orange-600 rounded-full relative"><div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-300">System Logs</span>
                <div className="w-8 h-4 bg-gray-700 rounded-full relative"><div className="absolute left-1 top-1 w-2 h-2 bg-white rounded-full"></div></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

