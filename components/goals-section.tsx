"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Target } from "lucide-react";

interface GoalsSectionProps {
  relationshipGoals: any[];
  newGoal: any;
  setNewGoal: (goal: any) => void;
  addRelationshipGoal: () => void;
  completeGoal: (id: any) => void;
  relationshipChallenges: any[];
  activeChallenges: any[];
  completedChallenges: Set<any>;
  startChallenge: (challenge: any) => void;
}

export function GoalsSection({
  relationshipGoals,
  newGoal,
  setNewGoal,
  addRelationshipGoal,
  completeGoal,
  relationshipChallenges,
  activeChallenges,
  completedChallenges,
  startChallenge,
}: GoalsSectionProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Goals & Challenges
          </h2>
          <p className="text-gray-600 mt-2">
            Set and track your relationship goals
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-rose-600 hover:bg-rose-700 text-white rounded-lg px-6 py-3">
              <Plus className="w-4 h-4 mr-2" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-lg">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-gray-900">
                Add Relationship Goal
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Goal Title
                </label>
                <Input
                  value={newGoal.title}
                  onChange={(e) =>
                    setNewGoal((prev: any) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  placeholder="Improve communication, plan date nights, etc."
                  className="rounded-lg mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Description
                </label>
                <Textarea
                  value={newGoal.description}
                  onChange={(e) =>
                    setNewGoal((prev: any) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe your goal in detail..."
                  rows={3}
                  className="rounded-lg mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Deadline
                </label>
                <Input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) =>
                    setNewGoal((prev: any) => ({
                      ...prev,
                      deadline: e.target.value,
                    }))
                  }
                  className="rounded-lg mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Category
                </label>
                <Select
                  value={newGoal.category}
                  onValueChange={(value) =>
                    setNewGoal((prev: any) => ({ ...prev, category: value }))
                  }
                >
                  <SelectTrigger className="rounded-lg mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-lg">
                    <SelectItem value="communication">Communication</SelectItem>
                    <SelectItem value="intimacy">Intimacy</SelectItem>
                    <SelectItem value="adventure">Adventure</SelectItem>
                    <SelectItem value="personal">Personal Growth</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={addRelationshipGoal}
                className="w-full bg-rose-600 hover:bg-rose-700 rounded-lg"
              >
                Add Goal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">Active Goals</h3>
          <div className="space-y-4">
            {relationshipGoals.filter((goal) => !goal.completed).length > 0 ? (
              relationshipGoals
                .filter((goal) => !goal.completed)
                .map((goal) => (
                  <div
                    key={goal.id}
                    className="bg-white rounded-lg border border-gray-200 shadow-sm"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-gray-800">{goal.title}</h4>
                        <Badge className="bg-blue-100 text-blue-700 rounded-full px-3 py-1">
                          {goal.category}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">
                        {goal.description}
                      </p>
                      {goal.deadline && (
                        <p className="text-gray-500 text-xs mb-4">
                          Due: {new Date(goal.deadline).toLocaleDateString()}
                        </p>
                      )}
                      <Button
                        onClick={() => completeGoal(goal.id)}
                        className="bg-green-600 hover:bg-green-700 text-white rounded-lg"
                      >
                        Mark Complete
                      </Button>
                    </div>
                  </div>
                ))
            ) : (
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">
                  No active goals yet. Add one to get started!
                </p>
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Relationship Challenges
          </h3>
          <div className="space-y-4">
            {relationshipChallenges.map((challenge) => (
              <div
                key={challenge.id}
                className="bg-white rounded-lg border border-gray-200 shadow-sm"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-800">{challenge.title}</h4>
                    <Badge
                      className={`rounded-full px-3 py-1 ${
                        challenge.difficulty === "easy"
                          ? "bg-green-100 text-green-700"
                          : challenge.difficulty === "medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {challenge.difficulty}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    {challenge.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs">
                      {challenge.duration}
                    </span>
                    <Button
                      onClick={() => startChallenge(challenge)}
                      disabled={
                        activeChallenges.some((ac) => ac.id === challenge.id) ||
                        completedChallenges.has(challenge.id)
                      }
                      className={`rounded-lg ${
                        activeChallenges.some((ac) => ac.id === challenge.id)
                          ? "bg-green-600 hover:bg-green-700"
                          : completedChallenges.has(challenge.id)
                          ? "bg-gray-400"
                          : "bg-orange-600 hover:bg-orange-700"
                      } text-white`}
                    >
                      {activeChallenges.some((ac) => ac.id === challenge.id)
                        ? "Active"
                        : completedChallenges.has(challenge.id)
                        ? "Completed"
                        : "Start Challenge"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
