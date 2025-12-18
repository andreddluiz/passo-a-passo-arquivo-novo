
import React from 'react';
import { useStore } from '../store/useStore';

const DashboardPage: React.FC = () => {
  const { entries } = useStore();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Active Incidents" value="4" trend="+2 since last shift" type="warning" />
        <StatCard title="Pending Tasks" value="12" trend="-3 completed" type="info" />
        <StatCard title="Safety Alerts" value="0" trend="Clear" type="success" />
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Entries */}
        <div className="lg:col-span-2 bg-gol-white rounded-xl shadow-sm border border-gol-grayMedium/10 overflow-hidden">
          <div className="p-6 border-b border-gol-grayMedium/10 flex items-center justify-between">
            <h3 className="font-bold text-gol-grayDark">Recent Handover Log</h3>
            <button className="text-sm text-gol-primary font-bold hover:underline">View All</button>
          </div>
          <div className="divide-y divide-gol-grayMedium/10">
            {entries.length > 0 ? (
              entries.map((entry) => (
                <div key={entry.id} className="p-6 hover:bg-gol-grayLight transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gol-primary uppercase tracking-wider">{entry.category}</span>
                    <span className="text-xs text-gol-grayMedium">10 mins ago</span>
                  </div>
                  <p className="text-sm text-gol-grayDark mb-4">{entry.content}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-gol-grayMedium/20 flex items-center justify-center text-[10px] font-bold">AS</div>
                      <span className="text-xs font-medium text-gol-grayMedium">{entry.authorName}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-700">PENDING</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-gol-grayMedium">
                <p className="text-3xl mb-4">📝</p>
                <p>No entries found for the current shift.</p>
                <button className="mt-4 px-4 py-2 bg-gol-primary text-gol-white rounded-lg text-sm font-bold">Create First Entry</button>
              </div>
            )}
          </div>
        </div>

        {/* Operational Contacts / Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-gol-white rounded-xl shadow-sm border border-gol-grayMedium/10 p-6">
            <h3 className="font-bold text-gol-grayDark mb-4">Critical Weather</h3>
            <div className="space-y-4">
              <WeatherItem airport="GRU" metar="METAR SBGR 231400Z 13008KT 9999 FEW025 24/16 Q1018" />
              <WeatherItem airport="CGH" metar="METAR SBSP 231400Z 12010KT 9000 BKN030 22/15 Q1019" />
            </div>
          </div>

          <div className="bg-gol-white rounded-xl shadow-sm border border-gol-grayMedium/10 p-6">
            <h3 className="font-bold text-gol-grayDark mb-4">Team on Duty</h3>
            <div className="space-y-3">
              <TeamMember name="Com. Ricardo Alves" role="Base Manager" />
              <TeamMember name="Dra. Mariana Costa" role="Safety Inspector" />
              <TeamMember name="Eng. Pedro Santos" role="Maintenance Lead" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, trend, type }: { title: string; value: string; trend: string; type: 'warning' | 'info' | 'success' }) => {
  const colors = {
    warning: 'border-l-orange-500',
    info: 'border-l-blue-500',
    success: 'border-l-green-500'
  };

  return (
    <div className={`bg-gol-white p-6 rounded-xl shadow-sm border-l-4 ${colors[type]} border border-gol-grayMedium/10`}>
      <p className="text-xs font-bold text-gol-grayMedium uppercase mb-1">{title}</p>
      <div className="flex items-baseline space-x-2">
        <h4 className="text-3xl font-extrabold text-gol-grayDark">{value}</h4>
        <span className="text-xs text-gol-grayMedium font-medium">{trend}</span>
      </div>
    </div>
  );
};

const WeatherItem = ({ airport, metar }: { airport: string; metar: string }) => (
  <div className="bg-gol-grayLight/50 p-3 rounded-lg border border-gol-grayMedium/5">
    <p className="font-bold text-gol-primary text-sm">{airport}</p>
    <p className="text-[10px] text-gol-grayDark leading-tight mt-1 font-mono">{metar}</p>
  </div>
);

const TeamMember = ({ name, role }: { name: string; role: string }) => (
  <div className="flex items-center space-x-3">
    <div className="w-8 h-8 rounded-full bg-gol-grayLight border border-gol-grayMedium/20 flex items-center justify-center text-xs">👤</div>
    <div>
      <p className="text-xs font-bold text-gol-grayDark">{name}</p>
      <p className="text-[10px] text-gol-grayMedium">{role}</p>
    </div>
  </div>
);

export default DashboardPage;
