"use client";

import { useEffect, useState, useRef } from "react";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Sidebar } from "@/components/sidebar";
import { GameSection } from "@/components/game-section";
import { InsightsSection } from "@/components/insights-section";
import { TimelineSection } from "@/components/timeline-section";
import { MindfulnessSection } from "@/components/mindfulness-section";
import { GoalsSection } from "@/components/goals-section";
import { GamesSection } from "@/components/games-section";
import { JournalSection } from "@/components/journal-section";
import { IntimacySection } from "@/components/intimacy-section";
import { BucketListSection } from "@/components/bucket-list-section";
import { CoachingSection } from "@/components/coaching-section";
import { Dialogs } from "@/components/dialogs";

import { gameData } from "@/lib/data/cards";
import {
  Heart,
  Users,
  Trophy,
  Gift,
  Snowflake,
  Sun,
  Leaf,
  Flower,
  Calendar,
  Menu,
  Settings,
} from "lucide-react";
import {
  relationshipChallenges,
  achievements,
  coupleGames,
  dateNightIdeas,
  loveLanguages,
  moods,
  themes,
  meditationExercises,
  tips,
  gameQuestions,
  loveLanguageQuestions,
} from "@/lib/data/relationship";
import { Lovers_Quarrel } from "next/font/google";

const loveLight = Lovers_Quarrel({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  variable: "--font-love-light",
});

export default function AmouraCoupleGame() {
  const [currentCard, setCurrentCard] = useState(null);
  const [allCards, setAllCards] = useState(gameData);
  const [filteredCards, setFilteredCards] = useState(gameData);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [usedCards, setUsedCards] = useState(new Set());
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedTimer, setSelectedTimer] = useState(30);
  const [customCardForm, setCustomCardForm] = useState({
    category: "Talk",
    level: "Soft",
    prompt: "",
    theme: "general",
  });
  const [showCustomCardDialog, setShowCustomCardDialog] = useState(false);
  const [favoriteCards, setFavoriteCards] = useState(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [coupleNames, setCoupleNames] = useState({
    partner1: "",
    partner2: "",
  });
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [profileSet, setProfileSet] = useState(false);
  const [unlockedAchievements, setUnlockedAchievements] = useState(new Set());
  const [newAchievement, setNewAchievement] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState("All");
  const [photoCompletions, setPhotoCompletions] = useState(new Set());
  const [gameStats, setGameStats] = useState({
    totalCardsPlayed: 0,
    sessionCards: 0,
    favoriteCategory: null,
    timerUsage: 0,
    customCardsCreated: 0,
    photosChallengesCompleted: 0,
    deepDiveCompleted: 0,
    spicyCompleted: 0,
    sessionsPlayed: 0,
    journalEntries: 0,
    challengesCompleted: 0,
    timelineEvents: 0,
    meditationSessions: 0,
    gamesPlayed: 0,
    goalsCompleted: 0,
    bucketListItems: 0,
    intimacyScore: 0,
  });
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [currentTrack, setCurrentTrack] = useState("romantic");
  const audioRef = useRef(null);
  const [journalEntries, setJournalEntries] = useState([]);
  const [newJournalEntry, setNewJournalEntry] = useState({
    title: "",
    content: "",
    mood: "happy",
  });
  const [suggestedDates, setSuggestedDates] = useState([]);
  const [activeChallenges, setActiveChallenges] = useState([]);
  const [completedChallenges, setCompletedChallenges] = useState(new Set());
  const [shareableContent, setShareableContent] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceNotes, setVoiceNotes] = useState(new Map());
  const mediaRecorderRef = useRef(null);
  const [recordingTime, setRecordingTime] = useState(0);

  const [activeTab, setActiveTab] = useState("play");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Relationship Timeline
  const [timelineEvents, setTimelineEvents] = useState([
    {
      id: 1,
      title: "Our First Date",
      description:
        "The magical evening when we first met for coffee and talked for hours. I knew there was something special about you from the moment you smiled.",
      date: "2023-06-15",
      category: "milestone",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [newTimelineEvent, setNewTimelineEvent] = useState({
    title: "",
    description: "",
    date: "",
    category: "milestone",
  });

  // Compatibility Insights
  const [compatibilityData, setCompatibilityData] = useState({
    communicationStyle: 0,
    intimacyLevel: 0,
    adventureSeeker: 0,
    emotionalDepth: 0,
    playfulness: 0,
  });

  // Meditation & Mindfulness
  const [activeMeditation, setActiveMeditation] = useState(null);
  const [meditationTimer, setMeditationTimer] = useState(0);
  const [meditationActive, setMeditationActive] = useState(false);

  // Anniversary Reminders
  const [anniversaryReminders, setAnniversaryReminders] = useState([]);
  const [newReminder, setNewReminder] = useState({
    title: "",
    date: "",
    type: "anniversary",
    recurring: true,
  });

  // Relationship Coaching
  const [coachingTips, setCoachingTips] = useState([]);
  const [currentTip, setCurrentTip] = useState(null);

  // Couple Games Collection
  const [activeGame, setActiveGame] = useState(null);
  const [gameProgress, setGameProgress] = useState({});

  // Love Language Assessment
  const [loveLanguageScores, setLoveLanguageScores] = useState({
    partner1: {},
    partner2: {},
  });
  const [takingAssessment, setTakingAssessment] = useState(false);

  // Relationship Goals Tracker
  const [relationshipGoals, setRelationshipGoals] = useState([]);
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    deadline: "",
    category: "communication",
  });

  // Couple Bucket List
  const [bucketList, setBucketList] = useState([]);
  const [newBucketItem, setNewBucketItem] = useState({
    title: "",
    description: "",
    category: "travel",
    priority: "medium",
  });

  // NIntimacy Tracker
  const [intimacyData, setIntimacyData] = useState({
    emotional: [],
    physical: [],
    intellectual: [],
    spiritual: [],
  });
  const [intimacyEntry, setIntimacyEntry] = useState({
    type: "emotional",
    rating: 5,
    notes: "",
    date: new Date().toISOString().split("T")[0],
  });

  const categories = ["All", ...new Set(allCards.map((card) => card.category))];
  const levels = ["All", ...new Set(allCards.map((card) => card.level))];
  const timerOptions = [15, 30, 60, 120, 300];

  const musicTracks = {
    romantic: { name: "Romantic Ambience", emoji: "💕" },
    chill: { name: "Chill Vibes", emoji: "🎵" },
    intimate: { name: "Intimate Moments", emoji: "🌙" },
    playful: { name: "Playful Energy", emoji: "✨" },
  };

  const getCategoryColor = (category) => {
    const colors = {
      Talk: "bg-blue-100 text-blue-800 border-blue-200",
      "Deep Dive": "bg-purple-100 text-purple-800 border-purple-200",
      Dare: "bg-orange-100 text-orange-800 border-orange-200",
      Touch: "bg-pink-100 text-pink-800 border-pink-200",
      Wild: "bg-red-100 text-red-800 border-red-200",
      Photo: "bg-green-100 text-green-800 border-green-200",
    };
    return colors[category] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getLevelColor = (level) => {
    const colors = {
      Soft: "bg-green-100 text-green-800 border-green-200",
      Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
      Spicy: "bg-orange-100 text-orange-800 border-orange-200",
      Explicit: "bg-red-100 text-red-800 border-red-200",
    };
    return colors[level] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getThemeIcon = (theme) => {
    const icons = {
      holiday: <Gift className="w-4 h-4" />,
      winter: <Snowflake className="w-4 h-4" />,
      spring: <Flower className="w-4 h-4" />,
      summer: <Sun className="w-4 h-4" />,
      fall: <Leaf className="w-4 h-4" />,
      anniversary: <Heart className="w-4 h-4" />,
      general: <Calendar className="w-4 h-4" />,
    };
    return icons[theme] || <Calendar className="w-4 h-4" />;
  };

  const getMoodEmoji = (mood) => {
    const emojis = {
      happy: "😊",
      romantic: "💕",
      excited: "🎉",
      thoughtful: "🤔",
      grateful: "🙏",
      playful: "😄",
    };
    return emojis[mood] || "😊";
  };

  // Timeline Functions
  const addTimelineEvent = () => {
    if (!newTimelineEvent.title.trim() || !newTimelineEvent.date) return;

    const event = {
      id: Date.now(),
      ...newTimelineEvent,
      createdAt: new Date().toISOString(),
    };

    setTimelineEvents((prev) =>
      [...prev, event].sort((a, b) => new Date(b.date) - new Date(a.date))
    );
    setGameStats((prev) => ({
      ...prev,
      timelineEvents: prev.timelineEvents + 1,
    }));
    setNewTimelineEvent({
      title: "",
      description: "",
      date: "",
      category: "milestone",
    });
    checkAchievements("timeline_event");
  };

  // Compatibility Analysis
  const analyzeCompatibility = () => {
    const analysis = {
      overall: Math.round(
        (compatibilityData.communicationStyle +
          compatibilityData.intimacyLevel +
          compatibilityData.adventureSeeker +
          compatibilityData.emotionalDepth +
          compatibilityData.playfulness) /
          5
      ),
      strengths: [],
      growthAreas: [],
    };

    if (compatibilityData.communicationStyle >= 8)
      analysis.strengths.push("Excellent Communication");
    if (compatibilityData.intimacyLevel >= 8)
      analysis.strengths.push("Strong Intimacy");
    if (compatibilityData.adventureSeeker >= 8)
      analysis.strengths.push("Adventurous Spirit");
    if (compatibilityData.emotionalDepth >= 8)
      analysis.strengths.push("Deep Emotional Connection");
    if (compatibilityData.playfulness >= 8)
      analysis.strengths.push("Playful Dynamic");

    if (compatibilityData.communicationStyle <= 5)
      analysis.growthAreas.push("Communication Skills");
    if (compatibilityData.intimacyLevel <= 5)
      analysis.growthAreas.push("Intimacy Building");
    if (compatibilityData.adventureSeeker <= 5)
      analysis.growthAreas.push("Shared Adventures");
    if (compatibilityData.emotionalDepth <= 5)
      analysis.growthAreas.push("Emotional Depth");
    if (compatibilityData.playfulness <= 5)
      analysis.growthAreas.push("Playfulness");

    return analysis;
  };

  // Meditation Functions
  const startMeditation = (exercise) => {
    setActiveMeditation(exercise);
    // Parse duration properly - extract number from string like "5 min"
    const durationInMinutes = Number.parseInt(exercise.duration.split(" ")[0]);
    setMeditationTimer(durationInMinutes * 60); // Convert minutes to seconds
    setMeditationActive(true);
    setGameStats((prev) => ({
      ...prev,
      meditationSessions: prev.meditationSessions + 1,
    }));
    checkAchievements("meditation_session");
  };

  // Anniversary Reminder Functions
  const addAnniversaryReminder = () => {
    if (!newReminder.title.trim() || !newReminder.date) return;

    const reminder = {
      id: Date.now(),
      ...newReminder,
      createdAt: new Date().toISOString(),
    };

    setAnniversaryReminders((prev) => [...prev, reminder]);
    setNewReminder({
      title: "",
      date: "",
      type: "anniversary",
      recurring: true,
    });
  };

  // Coaching Functions
  const generateCoachingTip = () => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setCurrentTip(randomTip);
  };

  // Games Functions
  const startCoupleGame = (game) => {
    setActiveGame(game);
    setGameStats((prev) => ({ ...prev, gamesPlayed: prev.gamesPlayed + 1 }));
  };

  // Goals Functions
  const addRelationshipGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal = {
      id: Date.now(),
      ...newGoal,
      completed: false,
      createdAt: new Date().toISOString(),
      progress: 0,
    };

    setRelationshipGoals((prev) => [...prev, goal]);
    setNewGoal({
      title: "",
      description: "",
      deadline: "",
      category: "communication",
    });
  };

  const completeGoal = (goalId) => {
    setRelationshipGoals((prev) =>
      prev.map((goal) =>
        goal.id === goalId ? { ...goal, completed: true } : goal
      )
    );
    setGameStats((prev) => ({
      ...prev,
      goalsCompleted: prev.goalsCompleted + 1,
    }));
  };

  // Bucket List Functions
  const addBucketListItem = () => {
    if (!newBucketItem.title.trim()) return;

    const item = {
      id: Date.now(),
      ...newBucketItem,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setBucketList((prev) => [...prev, item]);
    setGameStats((prev) => ({
      ...prev,
      bucketListItems: prev.bucketListItems + 1,
    }));
    setNewBucketItem({
      title: "",
      description: "",
      category: "travel",
      priority: "medium",
    });
  };

  // Intimacy Tracking Functions
  const addIntimacyEntry = () => {
    if (!intimacyEntry.notes.trim()) return;

    const entry = {
      id: Date.now(),
      ...intimacyEntry,
      createdAt: new Date().toISOString(),
    };

    setIntimacyData((prev) => ({
      ...prev,
      [intimacyEntry.type]: [...prev[intimacyEntry.type], entry],
    }));

    // Update intimacy score
    const avgRating =
      Object.values(intimacyData)
        .flat()
        .reduce((sum, entry) => sum + entry.rating, 0) /
      (Object.values(intimacyData).flat().length || 1);

    setGameStats((prev) => ({ ...prev, intimacyScore: Math.round(avgRating) }));
    setIntimacyEntry({
      type: "emotional",
      rating: 5,
      notes: "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  // Challenge Management Functions
  const startChallenge = (challenge) => {
    const activeChallenge = {
      ...challenge,
      startDate: new Date().toISOString(),
      progress: 0,
      isActive: true,
    };
    setActiveChallenges((prev) => [...prev, activeChallenge]);
    setGameStats((prev) => ({
      ...prev,
      challengesCompleted: prev.challengesCompleted + 1,
    }));
    checkAchievements("challenge_completed");
  };

  const completeChallenge = (challengeId) => {
    setActiveChallenges((prev) => prev.filter((c) => c.id !== challengeId));
    setCompletedChallenges((prev) => new Set([...prev, challengeId]));
  };

  // Add game state
  const [currentGameQuestion, setCurrentGameQuestion] = useState(0);
  const [gameQuestionsList, setGameQuestionsList] = useState([]);
  const [gameScore, setGameScore] = useState({ player1: 0, player2: 0 });

  // Add love language assessment state
  const [assessmentStep, setAssessmentStep] = useState(0);
  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [currentPartner, setCurrentPartner] = useState(1);

  // Game Functions
  const startGameSession = (game) => {
    setActiveGame(game);
    setCurrentGameQuestion(0);
    setGameScore({ player1: 0, player2: 0 });

    if (gameQuestions[game.id]) {
      setGameQuestionsList(gameQuestions[game.id]);
    }

    setGameStats((prev) => ({ ...prev, gamesPlayed: prev.gamesPlayed + 1 }));
  };

  const nextGameQuestion = () => {
    if (currentGameQuestion < gameQuestionsList.length - 1) {
      setCurrentGameQuestion((prev) => prev + 1);
    } else {
      // Game finished
      setActiveGame(null);
      setCurrentGameQuestion(0);
      setGameQuestionsList([]);
    }
  };

  const endGame = () => {
    setActiveGame(null);
    setCurrentGameQuestion(0);
    setGameQuestionsList([]);
    setGameScore({ player1: 0, player2: 0 });
  };

  // Love Language Assessment Functions
  const startAssessment = () => {
    setTakingAssessment(true);
    setAssessmentStep(0);
    setAssessmentAnswers({});
    setCurrentPartner(1);
  };

  const answerAssessmentQuestion = (languageType) => {
    const newAnswers = { ...assessmentAnswers };
    const key = `partner${currentPartner}_q${assessmentStep}`;
    newAnswers[key] = languageType;
    setAssessmentAnswers(newAnswers);

    if (assessmentStep < loveLanguageQuestions.length - 1) {
      setAssessmentStep((prev) => prev + 1);
    } else if (currentPartner === 1) {
      // Switch to partner 2
      setCurrentPartner(2);
      setAssessmentStep(0);
    } else {
      // Assessment complete
      calculateLoveLanguageResults();
    }
  };

  const calculateLoveLanguageResults = () => {
    const results = { partner1: {}, partner2: {} };

    // Count answers for each partner
    for (let partner = 1; partner <= 2; partner++) {
      const counts = { words: 0, acts: 0, gifts: 0, time: 0, touch: 0 };

      for (let q = 0; q < loveLanguageQuestions.length; q++) {
        const answer = assessmentAnswers[`partner${partner}_q${q}`];
        if (answer) {
          counts[answer]++;
        }
      }

      results[`partner${partner}`] = counts;
    }

    setLoveLanguageScores(results);
    setTakingAssessment(false);
    setAssessmentStep(0);
    setCurrentPartner(1);
  };

  // Achievement checking
  const checkAchievements = (action, data = {}) => {
    const newUnlocked = new Set(unlockedAchievements);

    switch (action) {
      case "first_card":
        if (!unlockedAchievements.has("first_game")) {
          newUnlocked.add("first_game");
          setNewAchievement(achievements.find((a) => a.id === "first_game"));
        }
        break;
      case "favorite_added":
        if (
          favoriteCards.size >= 5 &&
          !unlockedAchievements.has("favorite_collector")
        ) {
          newUnlocked.add("favorite_collector");
          setNewAchievement(
            achievements.find((a) => a.id === "favorite_collector")
          );
        }
        break;
      case "custom_card":
        if (!unlockedAchievements.has("custom_creator")) {
          newUnlocked.add("custom_creator");
          setNewAchievement(
            achievements.find((a) => a.id === "custom_creator")
          );
        }
        break;
      case "timer_used":
        if (
          gameStats.timerUsage >= 10 &&
          !unlockedAchievements.has("timer_master")
        ) {
          newUnlocked.add("timer_master");
          setNewAchievement(achievements.find((a) => a.id === "timer_master"));
        }
        break;
      case "photo_completed":
        if (
          gameStats.photosChallengesCompleted >= 5 &&
          !unlockedAchievements.has("photo_lover")
        ) {
          newUnlocked.add("photo_lover");
          setNewAchievement(achievements.find((a) => a.id === "photo_lover"));
        }
        break;
      case "deep_dive":
        if (
          gameStats.deepDiveCompleted >= 10 &&
          !unlockedAchievements.has("deep_diver")
        ) {
          newUnlocked.add("deep_diver");
          setNewAchievement(achievements.find((a) => a.id === "deep_diver"));
        }
        break;
      case "spicy_completed":
        if (
          gameStats.spicyCompleted >= 15 &&
          !unlockedAchievements.has("spice_master")
        ) {
          newUnlocked.add("spice_master");
          setNewAchievement(achievements.find((a) => a.id === "spice_master"));
        }
        break;
      case "session_milestone":
        if (
          gameStats.sessionCards >= 50 &&
          !unlockedAchievements.has("session_warrior")
        ) {
          newUnlocked.add("session_warrior");
          setNewAchievement(
            achievements.find((a) => a.id === "session_warrior")
          );
        }
        break;
      case "journal_entry":
        if (
          gameStats.journalEntries >= 10 &&
          !unlockedAchievements.has("journal_keeper")
        ) {
          newUnlocked.add("journal_keeper");
          setNewAchievement(
            achievements.find((a) => a.id === "journal_keeper")
          );
        }
        break;
      case "challenge_completed":
        if (
          gameStats.challengesCompleted >= 3 &&
          !unlockedAchievements.has("challenge_master")
        ) {
          newUnlocked.add("challenge_master");
          setNewAchievement(
            achievements.find((a) => a.id === "challenge_master")
          );
        }
        break;
      case "timeline_event":
        if (
          gameStats.timelineEvents >= 5 &&
          !unlockedAchievements.has("timeline_creator")
        ) {
          newUnlocked.add("timeline_creator");
          setNewAchievement(
            achievements.find((a) => a.id === "timeline_creator")
          );
        }
        break;
      case "meditation_session":
        if (
          gameStats.meditationSessions >= 10 &&
          !unlockedAchievements.has("meditation_master")
        ) {
          newUnlocked.add("meditation_master");
          setNewAchievement(
            achievements.find((a) => a.id === "meditation_master")
          );
        }
        break;
    }

    setUnlockedAchievements(newUnlocked);
  };

  // Existing functions (shortened for brevity)
  const startTimer = (seconds) => {
    setTimeLeft(seconds);
    setTimerActive(true);
    setGameStats((prev) => ({ ...prev, timerUsage: prev.timerUsage + 1 }));
    checkAchievements("timer_used");
  };

  const pauseTimer = () => setTimerActive(false);
  const resetTimer = () => {
    setTimerActive(false);
    setTimeLeft(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const addCustomCard = () => {
    if (!customCardForm.prompt.trim()) return;

    const newCard = {
      id: Date.now(),
      category: customCardForm.category,
      level: customCardForm.level,
      prompt: customCardForm.prompt,
      theme: customCardForm.theme,
      isCustom: true,
    };

    setAllCards((prev) => [...prev, newCard]);
    setGameStats((prev) => ({
      ...prev,
      customCardsCreated: prev.customCardsCreated + 1,
    }));
    setCustomCardForm({
      category: "Talk",
      level: "Soft",
      prompt: "",
      theme: "general",
    });
    setShowCustomCardDialog(false);
    checkAchievements("custom_card");
  };

  const toggleFavorite = (cardId) => {
    setFavoriteCards((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(cardId)) {
        newFavorites.delete(cardId);
      } else {
        newFavorites.add(cardId);
        checkAchievements("favorite_added");
      }
      return newFavorites;
    });
  };

  const completePhotoChallenge = (cardId) => {
    setPhotoCompletions((prev) => new Set([...prev, cardId]));
    setGameStats((prev) => ({
      ...prev,
      photosChallengesCompleted: prev.photosChallengesCompleted + 1,
    }));
    checkAchievements("photo_completed");
  };

  const toggleMusic = () => setMusicEnabled(!musicEnabled);
  const changeTrack = (track) => setCurrentTrack(track);

  const saveProfile = () => {
    if (coupleNames.partner1.trim() && coupleNames.partner2.trim()) {
      setProfileSet(true);
      setShowProfileDialog(false);
    }
  };

  const personalizePrompt = (prompt) => {
    if (!profileSet) return prompt;

    const personalized = prompt
      .replace(/your partner/gi, coupleNames.partner2)
      .replace(/me/g, coupleNames.partner1)
      .replace(/my/g, `${coupleNames.partner1}'s`);

    return personalized;
  };

  const filterCards = () => {
    let filtered = allCards;

    if (selectedCategory !== "All") {
      filtered = filtered.filter((card) => card.category === selectedCategory);
    }

    if (selectedLevel !== "All") {
      filtered = filtered.filter((card) => card.level === selectedLevel);
    }

    if (selectedTheme !== "All") {
      filtered = filtered.filter((card) => card.theme === selectedTheme);
    }

    if (showFavoritesOnly) {
      filtered = filtered.filter((card) => favoriteCards.has(card.id));
    }

    setFilteredCards(filtered);
    setUsedCards(new Set());
  };

  const getRandomCard = () => {
    if (filteredCards.length === 0) return null;

    if (usedCards.size >= filteredCards.length) {
      setUsedCards(new Set());
    }

    const availableCards = filteredCards.filter(
      (card) => !usedCards.has(card.id)
    );

    if (availableCards.length === 0) {
      const randomIndex = Math.floor(Math.random() * filteredCards.length);
      return filteredCards[randomIndex];
    }

    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const selectedCard = availableCards[randomIndex];

    setUsedCards((prev) => new Set([...prev, selectedCard.id]));

    return selectedCard;
  };

  const nextCard = () => {
    const newCard = getRandomCard();
    setCurrentCard(newCard);
    resetTimer();

    // Update stats and compatibility data based on card
    setGameStats((prev) => {
      const newStats = {
        ...prev,
        totalCardsPlayed: prev.totalCardsPlayed + 1,
        sessionCards: prev.sessionCards + 1,
      };

      if (newCard) {
        if (newCard.category === "Deep Dive") {
          newStats.deepDiveCompleted = prev.deepDiveCompleted + 1;
          checkAchievements("deep_dive");
        }
        if (newCard.level === "Spicy" || newCard.level === "Explicit") {
          newStats.spicyCompleted = prev.spicyCompleted + 1;
          checkAchievements("spicy_completed");
        }
      }

      return newStats;
    });

    // Update compatibility insights based on card interaction
    if (newCard) {
      setCompatibilityData((prev) => {
        const updates = { ...prev };
        switch (newCard.category) {
          case "Talk":
            updates.communicationStyle = Math.min(
              10,
              prev.communicationStyle + 0.1
            );
            break;
          case "Deep Dive":
            updates.emotionalDepth = Math.min(10, prev.emotionalDepth + 0.2);
            break;
          case "Touch":
            updates.intimacyLevel = Math.min(10, prev.intimacyLevel + 0.15);
            break;
          case "Dare":
            updates.adventureSeeker = Math.min(10, prev.adventureSeeker + 0.2);
            updates.playfulness = Math.min(10, prev.playfulness + 0.1);
            break;
          case "Wild":
            updates.intimacyLevel = Math.min(10, prev.intimacyLevel + 0.25);
            updates.playfulness = Math.min(10, prev.playfulness + 0.15);
            break;
        }
        return updates;
      });
    }

    if (gameStats.totalCardsPlayed === 0) {
      checkAchievements("first_card");
    }
    checkAchievements("session_milestone");
  };

  const shuffleAndNext = () => {
    setUsedCards(new Set());
    nextCard();
  };

  // Effects
  useEffect(() => {
    let interval = null;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  useEffect(() => {
    let interval = null;
    if (meditationActive && meditationTimer > 0) {
      interval = setInterval(() => {
        setMeditationTimer((prev) => prev - 1);
      }, 1000);
    } else if (meditationTimer === 0 && meditationActive) {
      setMeditationActive(false);
      setActiveMeditation(null);
    }
    return () => clearInterval(interval);
  }, [meditationActive, meditationTimer]);

  useEffect(() => {
    if (newAchievement) {
      const timer = setTimeout(() => {
        setNewAchievement(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [newAchievement]);

  useEffect(() => {
    filterCards();
  }, [
    selectedCategory,
    selectedLevel,
    selectedTheme,
    showFavoritesOnly,
    allCards,
  ]);

  useEffect(() => {
    if (filteredCards.length > 0 && !currentCard && activeTab === "play") {
      nextCard();
    }
  }, [filteredCards, activeTab]);

  // Generate coaching tips based on usage patterns
  useEffect(() => {
    if (
      gameStats.totalCardsPlayed > 0 &&
      gameStats.totalCardsPlayed % 10 === 0
    ) {
      generateCoachingTip();
    }
  }, [gameStats.totalCardsPlayed]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Achievement Notification */}
      {newAchievement && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 bg-rose-600 text-white px-8 py-4 rounded-lg shadow-lg animate-bounce">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-lg">Achievement Unlocked!</div>
              <div className="flex items-center gap-2 text-sm opacity-90">
                <span className="text-xl">{newAchievement.icon}</span>
                <span>{newAchievement.name}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div>
                  <h1
                    className={`text-6xl ${loveLight.className} font-bold text-rose-600`}
                  >
                    Amoura
                  </h1>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {profileSet && (
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-rose-50 rounded-lg border border-rose-200">
                  <div className="w-8 h-8 bg-rose-200 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-rose-600" />
                  </div>
                  <span className="text-sm font-medium text-rose-700">
                    {coupleNames.partner1} & {coupleNames.partner2}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 rounded-lg border border-amber-200">
                <Trophy className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-bold text-amber-700">
                  {unlockedAchievements.size}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowProfileDialog(true)}
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar Navigation */}
        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          gameStats={gameStats}
          favoriteCards={favoriteCards}
          journalEntries={journalEntries}
          unlockedAchievements={unlockedAchievements}
          achievements={achievements}
        />

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content Area */}
        <div className="flex-1 p-6 lg:p-8">
          {activeTab === "play" && (
            <GameSection
              currentCard={currentCard}
              filteredCards={filteredCards}
              usedCards={usedCards}
              setUsedCards={setUsedCards}
              nextCard={nextCard}
              shuffleAndNext={shuffleAndNext}
              toggleFavorite={toggleFavorite}
              favoriteCards={favoriteCards}
              personalizePrompt={personalizePrompt}
              getCategoryColor={getCategoryColor}
              getLevelColor={getLevelColor}
              getThemeIcon={getThemeIcon}
              completePhotoChallenge={completePhotoChallenge}
              photoCompletions={photoCompletions}
              startTimer={startTimer}
              selectedTimer={selectedTimer}
              setSelectedTimer={setSelectedTimer}
              timeLeft={timeLeft}
              timerActive={timerActive}
              pauseTimer={pauseTimer}
              resetTimer={resetTimer}
              formatTime={formatTime}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedLevel={selectedLevel}
              setSelectedLevel={setSelectedLevel}
              selectedTheme={selectedTheme}
              setSelectedTheme={setSelectedTheme}
              showFavoritesOnly={showFavoritesOnly}
              setShowFavoritesOnly={setShowFavoritesOnly}
              musicEnabled={musicEnabled}
              toggleMusic={toggleMusic}
              currentTrack={currentTrack}
              changeTrack={changeTrack}
              musicTracks={musicTracks}
              categories={categories}
              levels={levels}
              timerOptions={timerOptions}
              themes={themes}
              setShowCustomCardDialog={setShowCustomCardDialog}
              setActiveTab={setActiveTab}
              gameStats={gameStats}
              journalEntries={journalEntries}
              unlockedAchievements={unlockedAchievements}
              achievements={achievements}
            />
          )}

          {/* TIMELINE TAB */}
          {activeTab === "timeline" && (
            <TimelineSection
              timelineEvents={timelineEvents}
              addTimelineEvent={addTimelineEvent}
              newTimelineEvent={newTimelineEvent}
              setNewTimelineEvent={setNewTimelineEvent}
            />
          )}

          {/* INSIGHTS TAB */}
          {activeTab === "insights" && (
            <InsightsSection
              analyzeCompatibility={analyzeCompatibility}
              compatibilityData={compatibilityData}
            />
          )}

          {/* MINDFULNESS TAB */}
          {activeTab === "mindfulness" && (
            <MindfulnessSection
              meditationExercises={meditationExercises}
              activeMeditation={activeMeditation}
              meditationActive={meditationActive}
              setMeditationActive={setMeditationActive}
              meditationTimer={meditationTimer}
              setMeditationTimer={setMeditationTimer}
              formatTime={formatTime}
              startMeditation={startMeditation}
              setActiveMeditation={setActiveMeditation}
            />
          )}

          {/* GOALS TAB */}
          {activeTab === "goals" && (
            <GoalsSection
              relationshipGoals={relationshipGoals}
              relationshipChallenges={relationshipChallenges}
              activeChallenges={activeChallenges}
              completedChallenges={completedChallenges}
              newGoal={newGoal}
              setNewGoal={setNewGoal}
              addRelationshipGoal={addRelationshipGoal}
              completeGoal={completeGoal}
              startChallenge={startChallenge}
            />
          )}

          {/* GAMES TAB */}
          {activeTab === "games" && (
            <GamesSection
              coupleGames={coupleGames}
              activeGame={activeGame}
              gameQuestionsList={gameQuestionsList}
              currentGameQuestion={currentGameQuestion}
              endGame={endGame}
              nextGameQuestion={nextGameQuestion}
              startGameSession={startGameSession}
              takingAssessment={takingAssessment}
              currentPartner={currentPartner}
              assessmentStep={assessmentStep}
              loveLanguageQuestions={loveLanguageQuestions}
              answerAssessmentQuestion={answerAssessmentQuestion}
              loveLanguageScores={loveLanguageScores}
              setLoveLanguageScores={setLoveLanguageScores}
              setAssessmentAnswers={setAssessmentAnswers}
              startAssessment={startAssessment}
              loveLanguages={loveLanguages}
            />
          )}

          {/* JOURNAL TAB */}
          {activeTab === "journal" && (
            <JournalSection
              journalEntries={journalEntries}
              setJournalEntries={setJournalEntries}
              newJournalEntry={newJournalEntry}
              setNewJournalEntry={setNewJournalEntry}
              gameStats={gameStats}
              setGameStats={setGameStats}
              checkAchievements={checkAchievements}
              moods={moods}
              getMoodEmoji={getMoodEmoji}
            />
          )}

          {/* INTIMACY TAB */}
          {activeTab === "intimacy" && (
            <IntimacySection
              intimacyEntry={intimacyEntry}
              setIntimacyEntry={setIntimacyEntry}
              addIntimacyEntry={addIntimacyEntry}
              intimacyData={intimacyData}
            />
          )}

          {/* BUCKET LIST TAB */}
          {activeTab === "bucket-list" && (
            <BucketListSection
              bucketList={bucketList}
              setBucketList={setBucketList}
              newBucketItem={newBucketItem}
              setNewBucketItem={setNewBucketItem}
              addBucketListItem={addBucketListItem}
            />
          )}

          {/* COACHING TAB */}
          {activeTab === "coaching" && (
            <CoachingSection
              currentTip={currentTip}
              generateCoachingTip={generateCoachingTip}
              gameStats={gameStats}
              journalEntries={journalEntries}
              relationshipGoals={relationshipGoals}
            />
          )}
        </div>
      </div>

      <Dialogs
        showProfileDialog={showProfileDialog}
        setShowProfileDialog={setShowProfileDialog}
        coupleNames={coupleNames}
        setCoupleNames={setCoupleNames}
        saveProfile={saveProfile}
        showCustomCardDialog={showCustomCardDialog}
        setShowCustomCardDialog={setShowCustomCardDialog}
        customCardForm={customCardForm}
        setCustomCardForm={setCustomCardForm}
        categories={categories}
        levels={levels}
        themes={themes}
        getThemeIcon={getThemeIcon}
        addCustomCard={addCustomCard}
      />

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
