"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Heart,
  Shuffle,
  SkipForward,
  Filter,
  Timer,
  Plus,
  Star,
  Play,
  Pause,
  RotateCcw,
  Camera,
  Music,
  Volume2,
  VolumeX,
  Calendar,
  Gift,
  Snowflake,
  Sun,
  Leaf,
  Flower,
  BookOpen,
  MapPin,
  Share2,
  Mic,
  Brain,
} from "lucide-react";

interface GameSectionProps {
  currentCard: any;
  filteredCards: any[];
  usedCards: Set<any>;
  setUsedCards: (used: Set<any>) => void;
  nextCard: () => void;
  shuffleAndNext: () => void;
  toggleFavorite: (id: any) => void;
  favoriteCards: Set<any>;
  personalizePrompt: (prompt: string) => string;
  getCategoryColor: (category: string) => string;
  getLevelColor: (level: string) => string;
  getThemeIcon: (theme: string) => React.ReactNode;
  completePhotoChallenge: (id: any) => void;
  photoCompletions: Set<any>;
  startTimer: (seconds: number) => void;
  selectedTimer: number;
  setSelectedTimer: (seconds: number) => void;
  timeLeft: number;
  timerActive: boolean;
  pauseTimer: () => void;
  resetTimer: () => void;
  formatTime: (seconds: number) => string;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedLevel: string;
  setSelectedLevel: (level: string) => void;
  selectedTheme: string;
  setSelectedTheme: (theme: string) => void;
  showFavoritesOnly: boolean;
  setShowFavoritesOnly: (show: boolean) => void;
  musicEnabled: boolean;
  toggleMusic: () => void;
  currentTrack: string;
  changeTrack: (track: string) => void;
  musicTracks: any;
  categories: string[];
  levels: string[];
  timerOptions: number[];
  themes: string[];
  setShowCustomCardDialog: (show: boolean) => void;
  setActiveTab: (tab: string) => void;
  gameStats: any;
  journalEntries: any[];
  unlockedAchievements: Set<any>;
  achievements: any[];
}

export function GameSection({
  currentCard,
  filteredCards,
  usedCards,
  setUsedCards,
  nextCard,
  shuffleAndNext,
  toggleFavorite,
  favoriteCards,
  personalizePrompt,
  getCategoryColor,
  getLevelColor,
  getThemeIcon,
  completePhotoChallenge,
  photoCompletions,
  startTimer,
  selectedTimer,
  setSelectedTimer,
  timeLeft,
  timerActive,
  pauseTimer,
  resetTimer,
  formatTime,
  selectedCategory,
  setSelectedCategory,
  selectedLevel,
  setSelectedLevel,
  selectedTheme,
  setSelectedTheme,
  showFavoritesOnly,
  setShowFavoritesOnly,
  musicEnabled,
  toggleMusic,
  currentTrack,
  changeTrack,
  musicTracks,
  categories,
  levels,
  timerOptions,
  themes,
  setShowCustomCardDialog,
  setActiveTab,
  gameStats,
  journalEntries,
  unlockedAchievements,
  achievements,
}: GameSectionProps) {
  return (
    <div className="space-y-8">
      {/* Music Controls */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <Music className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Ambient Music</h3>
                <p className="text-sm text-gray-600">Set the perfect mood</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={musicEnabled} onCheckedChange={toggleMusic} />
              {musicEnabled ? (
                <Volume2 className="w-5 h-5 text-purple-600" />
              ) : (
                <VolumeX className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>
          {musicEnabled && (
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(musicTracks).map(([key, track]: [string, any]) => (
                <Button
                  key={key}
                  variant={currentTrack === key ? "default" : "outline"}
                  size="sm"
                  onClick={() => changeTrack(key)}
                  className={`text-sm rounded-lg ${
                    currentTrack === key
                      ? "bg-purple-600 text-white hover:bg-purple-700"
                      : "border-purple-200 text-purple-600 hover:bg-purple-50"
                  }`}
                >
                  <span className="mr-2 text-base">{track.emoji}</span>
                  {track.name}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Filter className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">
                Customize Your Experience
              </h3>
              <p className="text-sm text-gray-600">
                Filter cards to match your mood
              </p>
            </div>
          </div>

          <Tabs defaultValue="filters" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gray-100 rounded-lg p-1">
              <TabsTrigger value="filters" className="rounded-md">
                Filters
              </TabsTrigger>
              <TabsTrigger value="timer" className="rounded-md">
                Timer
              </TabsTrigger>
              <TabsTrigger value="themes" className="rounded-md">
                Themes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="filters" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 block">
                    Category
                  </label>
                  <Select
                    value={selectedCategory}
                    onValueChange={setSelectedCategory}
                  >
                    <SelectTrigger className="rounded-lg border-gray-200 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-lg">
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-bold text-gray-700 mb-2 block">
                    Vibe Level
                  </label>
                  <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                    <SelectTrigger className="rounded-lg border-gray-200 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-lg">
                      {levels.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button
                variant={showFavoritesOnly ? "default" : "outline"}
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`w-full rounded-lg ${
                  showFavoritesOnly
                    ? "bg-amber-600 text-white hover:bg-amber-700"
                    : "border-amber-200 text-amber-600 hover:bg-amber-50"
                }`}
              >
                <Star
                  className={`w-4 h-4 mr-2 ${
                    showFavoritesOnly ? "fill-current" : ""
                  }`}
                />
                {showFavoritesOnly ? "Show All Cards" : "Show Favorites Only"}
              </Button>
            </TabsContent>

            <TabsContent value="timer" className="space-y-4 mt-6">
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">
                  Timer Duration
                </label>
                <Select
                  value={selectedTimer.toString()}
                  onValueChange={(value) =>
                    setSelectedTimer(Number.parseInt(value))
                  }
                >
                  <SelectTrigger className="rounded-lg border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-lg">
                    {timerOptions.map((seconds) => (
                      <SelectItem key={seconds} value={seconds.toString()}>
                        {seconds < 60
                          ? `${seconds}s`
                          : `${Math.floor(seconds / 60)}m`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {timeLeft > 0 && (
                <div className="text-center p-6 bg-rose-50 rounded-lg border border-rose-200">
                  <div className="text-4xl font-bold text-rose-600 mb-4">
                    {formatTime(timeLeft)}
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={
                        timerActive ? pauseTimer : () => startTimer(selectedTimer)
                      }
                      className="flex-1 rounded-lg border-rose-300 text-rose-600 hover:bg-rose-50"
                    >
                      {timerActive ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={resetTimer}
                      className="flex-1 rounded-lg border-rose-300 text-rose-600 hover:bg-rose-50 bg-transparent"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="themes" className="space-y-4 mt-6">
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">
                  Card Theme
                </label>
                <Select value={selectedTheme} onValueChange={setSelectedTheme}>
                  <SelectTrigger className="rounded-lg border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-lg">
                    {themes.map((theme) => (
                      <SelectItem key={theme} value={theme}>
                        <div className="flex items-center gap-2">
                          {theme !== "All" && getThemeIcon(theme)}
                          {theme.charAt(0).toUpperCase() + theme.slice(1)}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                <div className="text-sm text-indigo-700 space-y-2">
                  <p className="flex items-center gap-2">
                    <Gift className="w-4 h-4" /> <strong>Holiday:</strong>{" "}
                    Festive and celebration-themed
                  </p>
                  <p className="flex items-center gap-2">
                    <Snowflake className="w-4 h-4" /> <strong>Winter:</strong>{" "}
                    Cozy and warm moments
                  </p>
                  <p className="flex items-center gap-2">
                    <Flower className="w-4 h-4" /> <strong>Spring:</strong> Fresh
                    starts and new adventures
                  </p>
                  <p className="flex items-center gap-2">
                    <Sun className="w-4 h-4" /> <strong>Summer:</strong> Fun and
                    energetic activities
                  </p>
                  <p className="flex items-center gap-2">
                    <Heart className="w-4 h-4" /> <strong>Anniversary:</strong>{" "}
                    Special milestone moments
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Main Card Display */}
      {currentCard ? (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="p-8 lg:p-12">
            <div className="flex justify-between items-start mb-8">
              <div className="flex gap-3 flex-wrap">
                <Badge
                  className={`${getCategoryColor(
                    currentCard.category
                  )} rounded-full px-4 py-2 font-medium`}
                >
                  {currentCard.category}
                </Badge>
                <Badge
                  className={`${getLevelColor(
                    currentCard.level
                  )} rounded-full px-4 py-2 font-medium`}
                >
                  {currentCard.level}
                </Badge>
                {currentCard.theme !== "general" && (
                  <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200 rounded-full px-4 py-2 font-medium flex items-center gap-2">
                    {getThemeIcon(currentCard.theme)}
                    {currentCard.theme}
                  </Badge>
                )}
                {currentCard.isCustom && (
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200 rounded-full px-4 py-2 font-medium">
                    Custom
                  </Badge>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFavorite(currentCard.id)}
                  className="p-3 rounded-lg hover:bg-yellow-50"
                >
                  <Star
                    className={`w-6 h-6 ${
                      favoriteCards.has(currentCard.id)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-400 hover:text-yellow-400"
                    }`}
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-3 rounded-lg hover:bg-blue-50"
                >
                  <Share2 className="w-6 h-6 text-gray-400 hover:text-blue-500" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-3 rounded-lg hover:bg-green-50"
                >
                  <Mic className="w-6 h-6 text-gray-400 hover:text-green-500" />
                </Button>
              </div>
            </div>

            <div className="text-center mb-10">
              <p className="text-2xl lg:text-3xl leading-relaxed text-gray-800 font-medium">
                {personalizePrompt(currentCard.prompt)}
              </p>
            </div>

            {/* Photo Challenge Button */}
            {currentCard.category === "Photo" && (
              <div className="mb-8 p-6 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800">Photo Challenge</h4>
                      <p className="text-sm text-green-600">
                        Capture this moment together
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() => completePhotoChallenge(currentCard.id)}
                    disabled={photoCompletions.has(currentCard.id)}
                    className="bg-green-600 hover:bg-green-700 rounded-lg"
                  >
                    {photoCompletions.has(currentCard.id)
                      ? "Completed! ✓"
                      : "Mark Complete"}
                  </Button>
                </div>
              </div>
            )}

            {!timerActive && timeLeft === 0 && (
              <div className="mb-8 text-center">
                <Button
                  variant="outline"
                  onClick={() => startTimer(selectedTimer)}
                  className="border-rose-300 text-rose-600 hover:bg-rose-50 rounded-lg px-8 py-3 bg-transparent"
                >
                  <Timer className="w-5 h-5 mr-2" />
                  Start{" "}
                  {selectedTimer < 60
                    ? `${selectedTimer}s`
                    : `${Math.floor(selectedTimer / 60)}m`}{" "}
                  Timer
                </Button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={nextCard}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-6 text-lg rounded-lg"
                disabled={filteredCards.length === 0}
              >
                <SkipForward className="w-6 h-6 mr-3" />
                Next Card
              </Button>

              <Button
                onClick={shuffleAndNext}
                variant="outline"
                className="flex-1 border-2 border-rose-300 text-rose-600 hover:bg-rose-50 py-6 text-lg font-bold rounded-lg bg-transparent"
                disabled={filteredCards.length === 0}
              >
                <Shuffle className="w-5 h-5 mr-3" />
                Shuffle
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-500 text-xl mb-6">
              No cards available with current filters
            </p>
            <Button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedLevel("All");
                setSelectedTheme("All");
                setShowFavoritesOnly(false);
              }}
              className="bg-rose-600 hover:bg-rose-700 text-white rounded-lg px-8 py-3"
            >
              Reset Filters
            </Button>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            icon: Plus,
            label: "Add Card",
            action: () => setShowCustomCardDialog(true),
          },
          { icon: MapPin, label: "Date Ideas", action: () => {} },
          {
            icon: BookOpen,
            label: "Add Memory",
            action: () => setActiveTab("journal"),
          },
          {
            icon: Brain,
            label: "Meditate",
            action: () => setActiveTab("mindfulness"),
          },
        ].map((item, index) => (
          <Button
            key={index}
            variant="outline"
            onClick={item.action}
            className="p-6 h-auto flex-col gap-3 rounded-lg border-2 border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 group"
          >
            <div className="w-12 h-12 bg-rose-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <item.icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
              {item.label}
            </span>
          </Button>
        ))}
      </div>

      {/* Stats Summary */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6 text-center">
          <div className="text-sm text-gray-600 space-y-2">
            <p className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-rose-400 rounded-full"></span>
              <strong>{filteredCards.length}</strong> cards available •{" "}
              <strong>{usedCards.size}</strong> played • Session:{" "}
              <strong>{gameStats.sessionCards}</strong>
            </p>
            <p className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
              <strong>{favoriteCards.size}</strong> favorites •{" "}
              <strong>
                {unlockedAchievements.size}/{achievements.length}
              </strong>{" "}
              achievements • <strong>{journalEntries.length}</strong> memories
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
