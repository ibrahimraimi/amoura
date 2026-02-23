"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DialogsProps {
  showProfileDialog: boolean;
  setShowProfileDialog: (show: boolean) => void;
  coupleNames: { partner1: string; partner2: string };
  setCoupleNames: (names: any) => void;
  saveProfile: () => void;
  showCustomCardDialog: boolean;
  setShowCustomCardDialog: (show: boolean) => void;
  customCardForm: any;
  setCustomCardForm: (form: any) => void;
  categories: string[];
  levels: string[];
  themes: string[];
  getThemeIcon: (theme: string) => React.ReactNode;
  addCustomCard: () => void;
}

export function Dialogs({
  showProfileDialog,
  setShowProfileDialog,
  coupleNames,
  setCoupleNames,
  saveProfile,
  showCustomCardDialog,
  setShowCustomCardDialog,
  customCardForm,
  setCustomCardForm,
  categories,
  levels,
  themes,
  getThemeIcon,
  addCustomCard,
}: DialogsProps) {
  return (
    <>
      {/* Profile Setup Dialog */}
      <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
        <DialogContent className="rounded-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-900">
              Couple Profile
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-bold text-gray-700">
                Partner 1 Name
              </label>
              <Input
                value={coupleNames.partner1}
                onChange={(e) =>
                  setCoupleNames((prev: any) => ({
                    ...prev,
                    partner1: e.target.value,
                  }))
                }
                placeholder="Enter first name"
                className="rounded-lg mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">
                Partner 2 Name
              </label>
              <Input
                value={coupleNames.partner2}
                onChange={(e) =>
                  setCoupleNames((prev: any) => ({
                    ...prev,
                    partner2: e.target.value,
                  }))
                }
                placeholder="Enter second name"
                className="rounded-lg mt-1"
              />
            </div>
            <Button
              onClick={saveProfile}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
            >
              Save Profile
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Custom Card Dialog */}
      <Dialog
        open={showCustomCardDialog}
        onOpenChange={setShowCustomCardDialog}
      >
        <DialogContent className="rounded-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-900">
              Create Custom Card
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Category
                </label>
                <Select
                  value={customCardForm.category}
                  onValueChange={(value) =>
                    setCustomCardForm((prev: any) => ({ ...prev, category: value }))
                  }
                >
                  <SelectTrigger className="rounded-lg mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-lg">
                    {categories
                      .filter((c) => c !== "All")
                      .map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">Level</label>
                <Select
                  value={customCardForm.level}
                  onValueChange={(value) =>
                    setCustomCardForm((prev: any) => ({ ...prev, level: value }))
                  }
                >
                  <SelectTrigger className="rounded-lg mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-lg">
                    {levels
                      .filter((l) => l !== "All")
                      .map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">Theme</label>
              <Select
                value={customCardForm.theme}
                onValueChange={(value) =>
                  setCustomCardForm((prev: any) => ({ ...prev, theme: value }))
                }
              >
                <SelectTrigger className="rounded-lg mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-lg">
                  {themes
                    .filter((t) => t !== "All")
                    .map((theme) => (
                      <SelectItem key={theme} value={theme}>
                        <div className="flex items-center gap-2">
                          {getThemeIcon(theme)}
                          {theme.charAt(0).toUpperCase() + theme.slice(1)}
                        </div>
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">Prompt</label>
              <Textarea
                value={customCardForm.prompt}
                onChange={(e) =>
                  setCustomCardForm((prev: any) => ({
                    ...prev,
                    prompt: e.target.value,
                  }))
                }
                placeholder="Write your custom prompt..."
                rows={3}
                className="rounded-lg mt-1"
              />
            </div>
            <Button
              onClick={addCustomCard}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
              disabled={!customCardForm.prompt.trim()}
            >
              Add Custom Card
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
