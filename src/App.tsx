import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Globe, 
  Users, 
  Zap, 
  BarChart3, 
  ChevronRight, 
  MessageSquare, 
  Cpu,
  Clock,
  ExternalLink,
  Search,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip,
  Legend
} from 'recharts';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { WSIS_ACTION_LINES, categorizeProject } from "@/src/lib/gemini";

const REGIONAL_STAKEHOLDERS = [
  { name: 'Africa', value: 16.9, color: '#0077c8' },
  { name: 'Asia & Pacific', value: 29.0, color: '#00a3e0' },
  { name: 'Eastern Europe', value: 6.5, color: '#7bc143' },
  { name: 'Latin America & Caribbean', value: 19.4, color: '#fdb913' },
  { name: 'Western Europe', value: 27.7, color: '#003366' },
  { name: 'International', value: 0.5, color: '#666666' },
];

export default function App() {
  const [timeLeft, setTimeLeft] = useState(20 * 24 * 60 * 60); // 20 days in seconds
  const [activeTab, setActiveTab] = useState('overview');
  const [projectDesc, setProjectDesc] = useState('');
  const [isCategorizing, setIsCategorizing] = useState(false);
  const [classification, setClassification] = useState<{ actionLineId: string, explanation: string } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const d = Math.floor(seconds / (24 * 3600));
    const h = Math.floor((seconds % (24 * 3600)) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return { d, h, m, s };
  };

  const { d, h, m, s } = formatTime(timeLeft);

  const handleCategorize = async () => {
    if (!projectDesc.trim()) return;
    setIsCategorizing(true);
    setClassification(null);
    const result = await categorizeProject(projectDesc);
    setClassification(result);
    setIsCategorizing(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* High Density Header */}
      <header className="bg-itu-navy text-white p-6 flex flex-col md:flex-row justify-between items-center border-b-4 border-itu-yellow">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">WSIS Prizes 2026: Champions Registry</h1>
          <p className="text-[10px] text-blue-200 uppercase tracking-widest mt-1 font-semibold">
            World Summit on the Information Society | International Telecommunication Union
          </p>
        </div>
        <div className="flex gap-4 items-center mt-4 md:mt-0">
          <div className="text-right px-4 border-r border-blue-800">
            <p className="text-[10px] uppercase opacity-70">Total Submissions</p>
            <p className="text-xl font-mono leading-none">1,140</p>
          </div>
          <div className="text-right px-4 border-r border-blue-800">
            <p className="text-[10px] uppercase opacity-70">Expert Groups</p>
            <p className="text-xl font-mono leading-none">18</p>
          </div>
          <div className="bg-itu-yellow text-itu-navy px-4 py-2 rounded font-bold text-sm">
            CHAMPIONS COUNTDOWN
          </div>
        </div>
      </header>

      {/* Tertiary Nav */}
      <nav className="bg-white border-b border-slate-300 px-6 py-2 flex overflow-x-auto gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">
        <span className="text-itu-navy border-b-2 border-itu-navy pb-1">All Action Lines</span>
        <span className="hover:text-itu-navy cursor-pointer">Governments</span>
        <span className="hover:text-itu-navy cursor-pointer">Infrastructure</span>
        <span className="hover:text-itu-navy cursor-pointer">Access</span>
        <span className="hover:text-itu-navy cursor-pointer">Capacity</span>
        <span className="hover:text-itu-navy cursor-pointer">Confidence</span>
        <span className="hover:text-itu-navy cursor-pointer">Applications</span>
      </nav>

      <main className="flex-1 p-6 space-y-6">
        {/* Top Section: Timer & Growth */}
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <Card className="lg:col-span-1 rounded border-slate-200 bg-white">
            <CardHeader className="py-3 px-4 border-b border-slate-100">
              <CardTitle className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Global Status</CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex flex-col items-center justify-center space-y-4">
              <div className="grid grid-cols-4 gap-2 w-full">
                {[
                  { l: 'D', v: d }, { l: 'H', v: h }, { l: 'M', v: m }, { l: 'S', v: s }
                ].map((u, i) => (
                  <div key={i} className="text-center p-2 bg-slate-50 border border-slate-100 rounded">
                    <p className="text-xl font-mono font-bold text-itu-navy leading-none">{String(u.v).padStart(2, '0')}</p>
                    <p className="text-[9px] font-bold text-slate-400">{u.l}</p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 text-center font-medium">Until official reveal in Geneva</p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 rounded border-slate-200 bg-white">
            <CardHeader className="py-3 px-4 border-b border-slate-100 flex flex-row items-center justify-between">
              <CardTitle className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Regional Stakeholders %</CardTitle>
              <Badge variant="secondary" className="bg-itu-navy text-white text-[9px]">216% GROWTH</Badge>
            </CardHeader>
            <CardContent className="p-0 h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={REGIONAL_STAKEHOLDERS}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {REGIONAL_STAKEHOLDERS.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="rounded bg-itu-navy text-white border-none">
            <CardHeader className="py-3 px-4">
              <CardTitle className="text-[11px] font-bold text-blue-200 uppercase tracking-widest">AI Action Advisor</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <Input 
                placeholder="Describe project..." 
                className="h-8 bg-white/10 border-white/20 text-xs placeholder:text-blue-300"
                value={projectDesc}
                onChange={(e) => setProjectDesc(e.target.value)}
              />
              <Button 
                onClick={handleCategorize} 
                className="w-full h-8 bg-itu-yellow hover:bg-yellow-500 text-itu-navy font-bold text-xs"
              >
                {isCategorizing ? "Processing..." : "Map to Action Line"}
              </Button>
              {classification && (
                <div className="text-[10px] bg-white/90 p-2 rounded text-slate-900 font-medium">
                  <span className="font-bold text-itu-navy">{classification.actionLineId}:</span> {classification.explanation}
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* High Density Grid Explorer */}
        <section className="space-y-4">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tighter">WSIS Action Line Matrix</h2>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {WSIS_ACTION_LINES.map((al) => (
              <motion.div
                key={al.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="bg-white border border-slate-200 rounded p-4 high-density-shadow hover:border-itu-navy transition-colors group flex flex-col h-full bg-linear-to-b from-white to-slate-50/30">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-mono bg-blue-50 text-itu-navy px-1.5 py-0.5 rounded border border-blue-100 uppercase font-bold">
                      AL {al.id}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">SEC: {al.id}-2026</span>
                  </div>
                  <h3 className="text-[11px] font-serif italic text-slate-500 mb-1 leading-tight">
                    {al.name}
                  </h3>
                  <p className="font-bold text-sm leading-tight text-slate-900 mb-3 group-hover:text-itu-navy transition-colors">
                    Global framework for digital sustainable development and information parity.
                  </p>
                  
                  <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-center text-[10px]">
                    <div>
                      <p className="font-bold text-slate-700 uppercase tracking-tighter">Status Report</p>
                      <p className="text-slate-400 font-medium">Registry: Open for Verification</p>
                    </div>
                    <div className="status-dot"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-4 px-6 text-[10px] flex flex-col md:flex-row justify-between items-center gap-4 uppercase tracking-widest border-t-2 border-itu-navy">
        <div>&copy; 2026 ITU - World Summit on the Information Society | Official Champions Registry</div>
        <div className="flex gap-4">
          <span className="hover:text-white cursor-pointer">Stocktaking Database</span>
          <span className="hover:text-white cursor-pointer">Verification Portal</span>
          <span className="text-white font-bold">WSIS+20 High-Level Event</span>
        </div>
      </footer>
    </div>
  );
}
