"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { Plus, BookOpen } from "lucide-react";

interface JournalSectionProps {
  journalEntries: any[];
  newJournalEntry: any;
  setNewJournalEntry: (entry: any) => void;
  setJournalEntries: (entries: any) => void;
  setGameStats: (stats: any) => void;
  moods: string[];
  getMoodEmoji: (mood: string) => string;
  checkAchievements: (action: string) => void;
}

export function JournalSection({
  journalEntries,
  newJournalEntry,
  setNewJournalEntry,
  setJournalEntries,
  setGameStats,
  moods,
  getMoodEmoji,
  checkAchievements,
}: JournalSectionProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Journal & Memories</h2>
          <p className="text-gray-600 mt-2">
            Capture and cherish your special moments together
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-rose-600 hover:bg-rose-700 text-white rounded-lg px-6 py-3">
              <Plus className="w-4 h-4 mr-2" />
              Add Memory
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-lg">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-gray-900">
                Add Memory
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-700">Title</label>
                <Input
                  value={newJournalEntry.title}
                  onChange={(e) =>
                    setNewJournalEntry((prev: any) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  placeholder="Give your memory a title..."
                  className="rounded-lg mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">Memory</label>
                <Textarea
                  value={newJournalEntry.content}
                  onChange={(e) =>
                    setNewJournalEntry((prev: any) => ({
                      ...prev,
                      content: e.target.value,
                    }))
                  }
                  placeholder="Describe this special moment..."
                  rows={4}
                  className="rounded-lg mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">Mood</label>
                <Select
                  value={newJournalEntry.mood}
                  onValueChange={(value) =>
                    setNewJournalEntry((prev: any) => ({ ...prev, mood: value }))
                  }
                >
                  <SelectTrigger className="rounded-lg mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-lg">
                    {moods.map((mood) => (
                      <SelectItem key={mood} value={mood}>
                        <div className="flex items-center gap-2">
                          <span>{getMoodEmoji(mood)}</span>
                          {mood.charAt(0).toUpperCase() + mood.slice(1)}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={() => {
                  if (
                    newJournalEntry.title.trim() &&
                    newJournalEntry.content.trim()
                  ) {
                    const entry = {
                      id: Date.now(),
                      ...newJournalEntry,
                      date: new Date().toISOString(),
                    };
                    setJournalEntries((prev: any) => [entry, ...prev]);
                    setGameStats((prev: any) => ({
                      ...prev,
                      journalEntries: prev.journalEntries + 1,
                    }));
                    setNewJournalEntry({
                      title: "",
                      content: "",
                      mood: "happy",
                    });
                    checkAchievements("journal_entry");
                  }
                }}
                className="w-full bg-rose-600 hover:bg-rose-700 rounded-lg"
              >
                Save Memory
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-6">
        {journalEntries.length > 0 ? (
          journalEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-xl text-gray-800">
                    {entry.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getMoodEmoji(entry.mood)}</span>
                    <span className="text-sm text-gray-500">
                      {new Date(entry.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{entry.content}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No memories yet</p>
            <p className="text-gray-400">
              Start capturing your special moments together
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
