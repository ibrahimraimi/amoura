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
import { Plus, MapIcon } from "lucide-react";

interface BucketListSectionProps {
  bucketList: any[];
  setBucketList: (list: any) => void;
  newBucketItem: any;
  setNewBucketItem: (item: any) => void;
  addBucketListItem: () => void;
}

export function BucketListSection({
  bucketList,
  setBucketList,
  newBucketItem,
  setNewBucketItem,
  addBucketListItem,
}: BucketListSectionProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Couple Bucket List</h2>
          <p className="text-gray-600 mt-2">
            Dreams and adventures you want to experience together
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-rose-600 hover:bg-rose-700 text-white rounded-lg px-6 py-3">
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-lg">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-gray-900">
                Add Bucket List Item
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-700">Title</label>
                <Input
                  value={newBucketItem.title}
                  onChange={(e) =>
                    setNewBucketItem((prev: any) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  placeholder="Visit Paris, Learn to dance, etc."
                  className="rounded-lg mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Description
                </label>
                <Textarea
                  value={newBucketItem.description}
                  onChange={(e) =>
                    setNewBucketItem((prev: any) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe this dream experience..."
                  rows={3}
                  className="rounded-lg mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-gray-700">
                    Category
                  </label>
                  <Select
                    value={newBucketItem.category}
                    onValueChange={(value) =>
                      setNewBucketItem((prev: any) => ({
                        ...prev,
                        category: value,
                      }))
                    }
                  >
                    <SelectTrigger className="rounded-lg mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-lg">
                      <SelectItem value="travel">Travel</SelectItem>
                      <SelectItem value="adventure">Adventure</SelectItem>
                      <SelectItem value="learning">Learning</SelectItem>
                      <SelectItem value="experience">Experience</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">
                    Priority
                  </label>
                  <Select
                    value={newBucketItem.priority}
                    onValueChange={(value) =>
                      setNewBucketItem((prev: any) => ({
                        ...prev,
                        priority: value,
                      }))
                    }
                  >
                    <SelectTrigger className="rounded-lg mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-lg">
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button
                onClick={addBucketListItem}
                className="w-full bg-rose-600 hover:bg-rose-700 rounded-lg"
              >
                Add to Bucket List
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bucketList.length > 0 ? (
          bucketList.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-gray-800">{item.title}</h3>
                  <Badge
                    className={`rounded-full px-3 py-1 ${
                      item.priority === "high"
                        ? "bg-red-100 text-red-700"
                        : item.priority === "medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {item.priority}
                  </Badge>
                </div>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <Badge className="bg-blue-100 text-blue-700 rounded-full px-3 py-1">
                    {item.category}
                  </Badge>
                  <Button
                    onClick={() => {
                      setBucketList((prev: any[]) =>
                        prev.map((bucketItem) =>
                          bucketItem.id === item.id
                            ? {
                                ...bucketItem,
                                completed: !bucketItem.completed,
                              }
                            : bucketItem
                        )
                      );
                    }}
                    variant={item.completed ? "default" : "outline"}
                    className="rounded-lg bg-transparent"
                  >
                    {item.completed ? "Completed! ✓" : "Mark Done"}
                  </Button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-gray-50 rounded-lg p-12 text-center">
            <MapIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No bucket list items yet</p>
            <p className="text-gray-400">
              Start adding your dream experiences together
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
