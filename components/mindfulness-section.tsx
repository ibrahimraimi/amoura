"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pause, Play } from "lucide-react";

interface MindfulnessSectionProps {
  activeMeditation: any;
  setActiveMeditation: (meditation: any) => void;
  meditationTimer: number;
  setMeditationTimer: (timer: number) => void;
  meditationActive: boolean;
  setMeditationActive: (active: boolean) => void;
  meditationExercises: any[];
  startMeditation: (exercise: any) => void;
  formatTime: (seconds: number) => string;
}

export function MindfulnessSection({
  activeMeditation,
  setActiveMeditation,
  meditationTimer,
  setMeditationTimer,
  meditationActive,
  setMeditationActive,
  meditationExercises,
  startMeditation,
  formatTime,
}: MindfulnessSectionProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          Mindfulness & Meditation
        </h2>
        <p className="text-gray-600 mt-2">
          Connect deeper through mindful practices
        </p>
      </div>

      {activeMeditation ? (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {activeMeditation.name}
            </h3>
            <p className="text-gray-600 mb-8">{activeMeditation.description}</p>

            <div className="text-6xl font-bold text-green-600 mb-4">
              {formatTime(meditationTimer)}
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => setMeditationActive(!meditationActive)}
                className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-8 py-3"
              >
                {meditationActive ? (
                  <Pause className="w-5 h-5 mr-2" />
                ) : (
                  <Play className="w-5 h-5 mr-2" />
                )}
                {meditationActive ? "Pause" : "Resume"}
              </Button>
              <Button
                onClick={() => {
                  setActiveMeditation(null);
                  setMeditationActive(false);
                  setMeditationTimer(0);
                }}
                variant="outline"
                className="rounded-lg px-8 py-3 bg-transparent"
              >
                End Session
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {meditationExercises.map((exercise) => (
            <div
              key={exercise.id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-gray-800">
                    {exercise.name}
                  </h3>
                  <Badge
                    className={`${
                      exercise.difficulty === "easy"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    } rounded-full px-3 py-1`}
                  >
                    {exercise.difficulty}
                  </Badge>
                </div>
                <p className="text-gray-600 mb-4">{exercise.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {exercise.duration}
                  </span>
                  <Button
                    onClick={() => startMeditation(exercise)}
                    className="bg-green-600 hover:bg-green-700 text-white rounded-lg"
                  >
                    Start
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
