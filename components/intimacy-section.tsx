"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface IntimacySectionProps {
  intimacyEntry: any;
  setIntimacyEntry: (entry: any) => void;
  addIntimacyEntry: () => void;
  intimacyData: any;
}

export function IntimacySection({
  intimacyEntry,
  setIntimacyEntry,
  addIntimacyEntry,
  intimacyData,
}: IntimacySectionProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Intimacy Tracker</h2>
        <p className="text-gray-600 mt-2">
          Track different aspects of your intimate connection
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            Add Intimacy Entry
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-700">Type</label>
                <Select
                  value={intimacyEntry.type}
                  onValueChange={(value) =>
                    setIntimacyEntry((prev: any) => ({
                      ...prev,
                      type: value,
                    }))
                  }
                >
                  <SelectTrigger className="rounded-lg mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-lg">
                    <SelectItem value="emotional">Emotional</SelectItem>
                    <SelectItem value="physical">Physical</SelectItem>
                    <SelectItem value="intellectual">Intellectual</SelectItem>
                    <SelectItem value="spiritual">Spiritual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Rating (1-10)
                </label>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  value={intimacyEntry.rating}
                  onChange={(e) =>
                    setIntimacyEntry((prev: any) => ({
                      ...prev,
                      rating: Number.parseInt(e.target.value),
                    }))
                  }
                  className="rounded-lg mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">Date</label>
                <Input
                  type="date"
                  value={intimacyEntry.date}
                  onChange={(e) =>
                    setIntimacyEntry((prev: any) => ({
                      ...prev,
                      date: e.target.value,
                    }))
                  }
                  className="rounded-lg mt-1"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">Notes</label>
              <Textarea
                value={intimacyEntry.notes}
                onChange={(e) =>
                  setIntimacyEntry((prev: any) => ({
                    ...prev,
                    notes: e.target.value,
                  }))
                }
                placeholder="Describe this intimate moment..."
                rows={6}
                className="rounded-lg mt-1"
              />
            </div>
          </div>
          <Button
            onClick={addIntimacyEntry}
            className="mt-6 bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
          >
            Add Entry
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(intimacyData).map(([type, entries]: [string, any]) => (
          <div
            key={type}
            className="bg-white rounded-lg border border-gray-200 shadow-sm"
          >
            <div className="p-6">
              <h3 className="font-bold text-lg text-gray-800 mb-4 capitalize">
                {type}
              </h3>
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-rose-600">
                  {entries.length > 0
                    ? (
                        entries.reduce(
                          (sum: number, entry: any) => sum + entry.rating,
                          0
                        ) / entries.length
                      ).toFixed(1)
                    : "0.0"}
                </div>
                <p className="text-sm text-gray-500">Average Rating</p>
              </div>
              <p className="text-sm text-gray-600">{entries.length} entries</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
