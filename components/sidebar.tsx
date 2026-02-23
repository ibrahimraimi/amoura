"use client";

import { Button } from "@/components/ui/input"; // Wait, in page.tsx it was import { Button } from "@/components/ui/button";
// Re-checking imports from page.tsx:
// 7: import { Button } from "@/components/ui/button";

import { Button as UIButton } from "@/components/ui/button";
import {
  Heart,
  TrendingUp,
  Calendar,
  Brain,
  Target,
  Gamepad2,
  BookOpen,
  Thermometer,
  MapIcon,
  Lightbulb,
  Trophy,
} from "lucide-react";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  gameStats: {
    totalCardsPlayed: number;
    sessionCards: number;
    journalEntries: number;
    [key: string]: any;
  };
  favoriteCards: Set<any>;
  journalEntries: any[];
  unlockedAchievements: Set<any>;
  achievements: any[];
}

export function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  activeTab,
  setActiveTab,
  gameStats,
  favoriteCards,
  journalEntries,
  unlockedAchievements,
  achievements,
}: SidebarProps) {
  const menuItems = [
    { id: "play", icon: Heart, label: "Play Cards" },
    { id: "insights", icon: TrendingUp, label: "Insights" },
    { id: "timeline", icon: Calendar, label: "Timeline" },
    { id: "mindfulness", icon: Brain, label: "Mindfulness" },
    { id: "goals", icon: Target, label: "Goals & Challenges" },
    { id: "games", icon: Gamepad2, label: "Couple Games" },
    { id: "journal", icon: BookOpen, label: "Journal & Memories" },
    { id: "intimacy", icon: Thermometer, label: "Intimacy Tracker" },
    { id: "bucket-list", icon: MapIcon, label: "Bucket List" },
    { id: "coaching", icon: Lightbulb, label: "Coaching Tips" },
  ];

  const quickStats = [
    {
      label: "Cards Played",
      value: gameStats.totalCardsPlayed,
      color: "rose",
    },
    {
      label: "Favorites",
      value: favoriteCards.size,
      color: "amber",
    },
    {
      label: "Memories",
      value: journalEntries.length,
      color: "blue",
    },
    {
      label: "Achievements",
      value: `${unlockedAchievements.size}/${achievements.length}`,
      color: "purple",
    },
  ];

  return (
    <>
      <div
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:relative z-30 w-72 h-screen bg-white border-r border-gray-200 transition-transform duration-300 overflow-y-auto`}
      >
        <div className="p-6 space-y-3">
          {menuItems.map((item) => (
            <UIButton
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              className={`w-full justify-start h-12 rounded-lg ${
                activeTab === item.id
                  ? "bg-rose-600 text-white hover:bg-rose-700"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
            >
              <item.icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{item.label}</span>
            </UIButton>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="p-6 border-t border-gray-200 mt-6">
          <h3 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wide">
            Quick Stats
          </h3>
          <div className="space-y-3">
            {quickStats.map((stat, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
              >
                <span className="text-sm text-gray-600">{stat.label}</span>
                <span
                  className={`font-bold text-xs px-2 py-1 rounded-lg ${
                    stat.color === "rose"
                      ? "bg-rose-100 text-rose-700"
                      : stat.color === "amber"
                      ? "bg-amber-100 text-amber-700"
                      : stat.color === "blue"
                      ? "bg-blue-100 text-blue-700"
                      : stat.color === "purple"
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}
