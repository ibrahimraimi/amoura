"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Heart } from "lucide-react";

interface CoachingSectionProps {
  currentTip: any;
  generateCoachingTip: () => void;
  gameStats: any;
  journalEntries: any[];
  relationshipGoals: any[];
}

export function CoachingSection({
  currentTip,
  generateCoachingTip,
  gameStats,
  journalEntries,
  relationshipGoals,
}: CoachingSectionProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Relationship Coaching</h2>
        <p className="text-gray-600 mt-2">
          Expert tips and advice to strengthen your relationship
        </p>
      </div>

      {currentTip && (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-800">
                  {currentTip.title}
                </h3>
                <Badge className="bg-yellow-100 text-yellow-700 rounded-full px-3 py-1 mt-1">
                  {currentTip.category}
                </Badge>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">{currentTip.content}</p>
          </div>
        </div>
      )}

      <div className="text-center">
        <Button
          onClick={generateCoachingTip}
          className="bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg px-8 py-3"
        >
          <Lightbulb className="w-5 h-5 mr-2" />
          Get New Tip
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            Relationship Health Check
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-gray-700 mb-4">Your Progress</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Cards Played</span>
                  <span className="font-bold text-gray-800">
                    {gameStats.totalCardsPlayed}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Deep Conversations</span>
                  <span className="font-bold text-gray-800">
                    {gameStats.deepDiveCompleted}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Memories Captured</span>
                  <span className="font-bold text-gray-800">
                    {journalEntries.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Goals Set</span>
                  <span className="font-bold text-gray-800">
                    {relationshipGoals.length}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-gray-700 mb-4">Recommendations</h4>
              <div className="space-y-3">
                {gameStats.deepDiveCompleted < 5 && (
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-700">
                      Try more Deep Dive cards to strengthen emotional connection
                    </p>
                  </div>
                )}
                {journalEntries.length < 3 && (
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-700">
                      Start capturing memories in your journal
                    </p>
                  </div>
                )}
                {relationshipGoals.length === 0 && (
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-sm text-purple-700">
                      Set some relationship goals to work towards together
                    </p>
                  </div>
                )}
                {gameStats.meditationSessions < 1 && (
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <p className="text-sm text-orange-700">
                      Try mindfulness exercises to deepen your connection
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-12 text-gray-500">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-rose-600 fill-rose-600" />
          </div>
          <p className="text-sm font-medium">
            Made with 💕 for couples who want to connect deeper
          </p>
          <p className="text-xs mt-2 text-gray-400">
            Building stronger relationships, one card at a time
          </p>
        </div>
      </div>
    </div>
  );
}
