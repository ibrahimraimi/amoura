"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { gameData } from "@/lib/data/cards";
import {
  relationshipChallenges,
  achievements,
  coupleGames,
  dateNightIdeas,
  loveLanguages,
  moods,
  themes,
  meditationExercises,
  tips as coachingTipsData,
  gameQuestions,
  loveLanguageQuestions,
} from "@/lib/data/relationship";
import { Card, GameStats, JournalEntry, TimelineEvent, CoupleNames, RelationshipGoal, BucketListItem, IntimacyEntry, Achievement, MeditationExercise, Mood, Theme, Category, Level } from "@/types";
import { formatTime, getMoodEmoji, getCategoryColor, getLevelColor, getThemeIcon } from "@/lib/utils";

export function useAmouraGame() {
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [allCards, setAllCards] = useState<Card[]>(gameData as Card[]);
  const [filteredCards, setFilteredCards] = useState<Card[]>(gameData as Card[]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [usedCards, setUsedCards] = useState<Set<number>>(new Set());
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedTimer, setSelectedTimer] = useState(30);
  const [customCardForm, setCustomCardForm] = useState({
    category: "Talk" as Category,
    level: "Soft" as Level,
    prompt: "",
    theme: "general" as Theme,
  });
  const [showCustomCardDialog, setShowCustomCardDialog] = useState(false);
  const [favoriteCards, setFavoriteCards] = useState<Set<number>>(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [coupleNames, setCoupleNames] = useState<CoupleNames>({
    partner1: "",
    partner2: "",
  });
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [profileSet, setProfileSet] = useState(false);
  const [unlockedAchievements, setUnlockedAchievements] = useState<Set<string>>(new Set());
  const [newAchievement, setNewAchievement] = useState<any | null>(null);
  const [selectedTheme, setSelectedTheme] = useState("All");
  const [photoCompletions, setPhotoCompletions] = useState<Set<number>>(new Set());
  const [gameStats, setGameStats] = useState<GameStats>({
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
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [newJournalEntry, setNewJournalEntry] = useState({
    title: "",
    content: "",
    mood: "happy" as Mood,
  });
  const [activeChallenges, setActiveChallenges] = useState<any[]>([]);
  const [completedChallenges, setCompletedChallenges] = useState<Set<number>>(new Set());
  const [activeTab, setActiveTab] = useState("play");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Relationship Timeline
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([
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
  const [activeMeditation, setActiveMeditation] = useState<MeditationExercise | null>(null);
  const [meditationTimer, setMeditationTimer] = useState(0);
  const [meditationActive, setMeditationActive] = useState(false);

  // Relationship Coaching
  const [currentTip, setCurrentTip] = useState<any | null>(null);

  // Couple Games Collection
  const [activeGame, setActiveGame] = useState<any | null>(null);
  const [gameQuestionsList, setGameQuestionsList] = useState<any[]>([]);
  const [currentGameQuestion, setCurrentGameQuestion] = useState(0);

  // Love Language Assessment
  const [takingAssessment, setTakingAssessment] = useState(false);
  const [loveLanguageScores, setLoveLanguageScores] = useState({
    partner1: {} as any,
    partner2: {} as any,
  });
  const [assessmentStep, setAssessmentStep] = useState(0);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, string>>({});
  const [currentPartner, setCurrentPartner] = useState(1);

  // Relationship Goals Tracker
  const [relationshipGoals, setRelationshipGoals] = useState<RelationshipGoal[]>([]);
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    deadline: "",
    category: "communication",
  });

  // Couple Bucket List
  const [bucketList, setBucketList] = useState<BucketListItem[]>([]);
  const [newBucketItem, setNewBucketItem] = useState({
    title: "",
    description: "",
    category: "travel",
    priority: "medium" as "low" | "medium" | "high",
  });

  // Intimacy Tracker
  const [intimacyData, setIntimacyData] = useState<Record<string, IntimacyEntry[]>>({
    emotional: [],
    physical: [],
    intellectual: [],
    spiritual: [],
  });
  const [intimacyEntry, setIntimacyEntry] = useState({
    type: "emotional" as any,
    rating: 5,
    notes: "",
    date: new Date().toISOString().split("T")[0],
  });

  const categories = ["All", ...new Set(allCards.map((card) => card.category))];
  const levels = ["All", ...new Set(allCards.map((card) => card.level))];
  const timerOptions = [15, 30, 60, 120, 300];

  // Helper Functions
  const checkAchievements = useCallback((action: string, data = {}) => {
    setUnlockedAchievements((prevUnlocked) => {
      const newUnlocked = new Set(prevUnlocked);
      let achievementToNotify = null;

      switch (action) {
        case "first_card":
          if (!newUnlocked.has("first_game")) {
            newUnlocked.add("first_game");
            achievementToNotify = achievements.find((a) => a.id === "first_game");
          }
          break;
        case "favorite_added":
          if (favoriteCards.size >= 4 && !newUnlocked.has("favorite_collector")) { // Using size before update if called within setFavoriteCards
             newUnlocked.add("favorite_collector");
             achievementToNotify = achievements.find((a) => a.id === "favorite_collector");
          }
          break;
        case "custom_card":
          if (!newUnlocked.has("custom_creator")) {
            newUnlocked.add("custom_creator");
            achievementToNotify = achievements.find((a) => a.id === "custom_creator");
          }
          break;
        case "timer_used":
          if (gameStats.timerUsage >= 9 && !newUnlocked.has("timer_master")) {
            newUnlocked.add("timer_master");
            achievementToNotify = achievements.find((a) => a.id === "timer_master");
          }
          break;
        case "photo_completed":
          if (gameStats.photosChallengesCompleted >= 4 && !newUnlocked.has("photo_lover")) {
            newUnlocked.add("photo_lover");
            achievementToNotify = achievements.find((a) => a.id === "photo_lover");
          }
          break;
        case "deep_dive":
          if (gameStats.deepDiveCompleted >= 9 && !newUnlocked.has("deep_diver")) {
            newUnlocked.add("deep_diver");
            achievementToNotify = achievements.find((a) => a.id === "deep_diver");
          }
          break;
        case "spicy_completed":
          if (gameStats.spicyCompleted >= 14 && !newUnlocked.has("spice_master")) {
            newUnlocked.add("spice_master");
            achievementToNotify = achievements.find((a) => a.id === "spice_master");
          }
          break;
        case "session_milestone":
          if (gameStats.sessionCards >= 49 && !newUnlocked.has("session_warrior")) {
            newUnlocked.add("session_warrior");
            achievementToNotify = achievements.find((a) => a.id === "session_warrior");
          }
          break;
        case "journal_entry":
          if (gameStats.journalEntries >= 9 && !newUnlocked.has("journal_keeper")) {
            newUnlocked.add("journal_keeper");
            achievementToNotify = achievements.find((a) => a.id === "journal_keeper");
          }
          break;
        case "challenge_completed":
          if (gameStats.challengesCompleted >= 2 && !newUnlocked.has("challenge_master")) {
            newUnlocked.add("challenge_master");
            achievementToNotify = achievements.find((a) => a.id === "challenge_master");
          }
          break;
        case "timeline_event":
          if (gameStats.timelineEvents >= 4 && !newUnlocked.has("timeline_creator")) {
            newUnlocked.add("timeline_creator");
            achievementToNotify = achievements.find((a) => a.id === "timeline_creator");
          }
          break;
        case "meditation_session":
          if (gameStats.meditationSessions >= 9 && !newUnlocked.has("meditation_master")) {
            newUnlocked.add("meditation_master");
            achievementToNotify = achievements.find((a) => a.id === "meditation_master");
          }
          break;
      }

      if (achievementToNotify) {
        setNewAchievement(achievementToNotify);
      }
      return newUnlocked;
    });
  }, [favoriteCards.size, gameStats]);

  const startTimer = (seconds: number) => {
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


  const addCustomCard = () => {
    if (!customCardForm.prompt.trim()) return;

    const newCard: Card = {
      id: Date.now(),
      category: customCardForm.category as Category,
      level: customCardForm.level as Level,
      prompt: customCardForm.prompt,
      theme: customCardForm.theme as Theme,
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

  const toggleFavorite = (cardId: number) => {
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

  const completePhotoChallenge = (cardId: number) => {
    setPhotoCompletions((prev) => new Set([...prev, cardId]));
    setGameStats((prev) => ({
      ...prev,
      photosChallengesCompleted: prev.photosChallengesCompleted + 1,
    }));
    checkAchievements("photo_completed");
  };

  const toggleMusic = () => setMusicEnabled(!musicEnabled);
  const changeTrack = (track: string) => setCurrentTrack(track);

  const saveProfile = () => {
    if (coupleNames.partner1.trim() && coupleNames.partner2.trim()) {
      setProfileSet(true);
      setShowProfileDialog(false);
    }
  };

  const personalizePrompt = (prompt: string) => {
    if (!profileSet) return prompt;

    const personalized = prompt
      .replace(/your partner/gi, coupleNames.partner2)
      .replace(/me/g, coupleNames.partner1)
      .replace(/my/g, `${coupleNames.partner1}'s`);

    return personalized;
  };

  const filterCards = useCallback(() => {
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
  }, [allCards, selectedCategory, selectedLevel, selectedTheme, showFavoritesOnly, favoriteCards]);

  const getRandomCard = () => {
    if (filteredCards.length === 0) return null;

    let cardsToPickFrom = filteredCards;
    if (usedCards.size >= filteredCards.length) {
      setUsedCards(new Set());
    } else {
      cardsToPickFrom = filteredCards.filter((card) => !usedCards.has(card.id));
    }

    if (cardsToPickFrom.length === 0) {
      const randomIndex = Math.floor(Math.random() * filteredCards.length);
      return filteredCards[randomIndex];
    }

    const randomIndex = Math.floor(Math.random() * cardsToPickFrom.length);
    const selectedCard = cardsToPickFrom[randomIndex];

    setUsedCards((prev) => new Set([...prev, selectedCard.id]));
    return selectedCard;
  };

  const nextCard = () => {
    const newCard = getRandomCard();
    setCurrentCard(newCard);
    resetTimer();

    if (newCard) {
      setGameStats((prev) => {
        const newStats = {
          ...prev,
          totalCardsPlayed: prev.totalCardsPlayed + 1,
          sessionCards: prev.sessionCards + 1,
        };

        if (newCard.category === "Deep Dive") {
          newStats.deepDiveCompleted = prev.deepDiveCompleted + 1;
          checkAchievements("deep_dive");
        }
        if (newCard.level === "Spicy" || newCard.level === "Explicit") {
          newStats.spicyCompleted = prev.spicyCompleted + 1;
          checkAchievements("spicy_completed");
        }
        return newStats;
      });

      setCompatibilityData((prev) => {
        const updates = { ...prev };
        switch (newCard.category) {
          case "Talk":
            updates.communicationStyle = Math.min(10, prev.communicationStyle + 0.1);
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

  const addTimelineEvent = () => {
    if (!newTimelineEvent.title.trim() || !newTimelineEvent.date) return;

    const event: TimelineEvent = {
      id: Date.now(),
      ...newTimelineEvent,
      createdAt: new Date().toISOString(),
    };

    setTimelineEvents((prev) =>
      [...prev, event].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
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

  const analyzeCompatibility = () => {
    const overall = Math.round(
      (compatibilityData.communicationStyle +
        compatibilityData.intimacyLevel +
        compatibilityData.adventureSeeker +
        compatibilityData.emotionalDepth +
        compatibilityData.playfulness) /
        5
    );
    const strengths: string[] = [];
    const growthAreas: string[] = [];

    if (compatibilityData.communicationStyle >= 8) strengths.push("Excellent Communication");
    if (compatibilityData.intimacyLevel >= 8) strengths.push("Strong Intimacy");
    if (compatibilityData.adventureSeeker >= 8) strengths.push("Adventurous Spirit");
    if (compatibilityData.emotionalDepth >= 8) strengths.push("Deep Emotional Connection");
    if (compatibilityData.playfulness >= 8) strengths.push("Playful Dynamic");

    if (compatibilityData.communicationStyle <= 5) growthAreas.push("Communication Skills");
    if (compatibilityData.intimacyLevel <= 5) growthAreas.push("Intimacy Building");
    if (compatibilityData.adventureSeeker <= 5) growthAreas.push("Shared Adventures");
    if (compatibilityData.emotionalDepth <= 5) growthAreas.push("Emotional Depth");
    if (compatibilityData.playfulness <= 5) growthAreas.push("Playfulness");

    return { overall, strengths, growthAreas };
  };

  const startMeditation = (exercise: MeditationExercise) => {
    setActiveMeditation(exercise);
    const durationInMinutes = Number.parseInt(exercise.duration.split(" ")[0]);
    setMeditationTimer(durationInMinutes * 60);
    setMeditationActive(true);
    setGameStats((prev) => ({
      ...prev,
      meditationSessions: prev.meditationSessions + 1,
    }));
    checkAchievements("meditation_session");
  };

  const generateCoachingTip = useCallback(() => {
    const randomTip = coachingTipsData[Math.floor(Math.random() * coachingTipsData.length)];
    setCurrentTip(randomTip);
  }, []);

  const startGameSession = (game: any) => {
    setActiveGame(game);
    setCurrentGameQuestion(0);
    if ((gameQuestions as any)[game.id]) {
      setGameQuestionsList((gameQuestions as any)[game.id]);
    }
    setGameStats((prev) => ({ ...prev, gamesPlayed: prev.gamesPlayed + 1 }));
  };

  const nextGameQuestion = () => {
    if (currentGameQuestion < gameQuestionsList.length - 1) {
      setCurrentGameQuestion((prev) => prev + 1);
    } else {
      setActiveGame(null);
      setCurrentGameQuestion(0);
      setGameQuestionsList([]);
    }
  };

  const endGame = () => {
    setActiveGame(null);
    setCurrentGameQuestion(0);
    setGameQuestionsList([]);
  };

  const startAssessment = () => {
    setTakingAssessment(true);
    setAssessmentStep(0);
    setAssessmentAnswers({});
    setCurrentPartner(1);
  };

  const calculateLoveLanguageResults = useCallback(() => {
    const results = { partner1: {} as any, partner2: {} as any };
    for (let partner = 1; partner <= 2; partner++) {
      const counts = { words: 0, acts: 0, gifts: 0, time: 0, touch: 0 } as any;
      for (let q = 0; q < loveLanguageQuestions.length; q++) {
        const answer = assessmentAnswers[`partner${partner}_q${q}`];
        if (answer) counts[answer]++;
      }
      results[`partner${partner}` as keyof typeof results] = counts;
    }
    setLoveLanguageScores(results);
    setTakingAssessment(false);
  }, [assessmentAnswers]);

  const answerAssessmentQuestion = (languageType: string) => {
    const key = `partner${currentPartner}_q${assessmentStep}`;
    setAssessmentAnswers((prev) => ({ ...prev, [key]: languageType }));

    if (assessmentStep < loveLanguageQuestions.length - 1) {
      setAssessmentStep((prev) => prev + 1);
    } else if (currentPartner === 1) {
      setCurrentPartner(2);
      setAssessmentStep(0);
    } else {
      calculateLoveLanguageResults();
    }
  };

  const addRelationshipGoal = () => {
    if (!newGoal.title.trim()) return;
    const goal: RelationshipGoal = {
      id: Date.now(),
      ...newGoal,
      completed: false,
      createdAt: new Date().toISOString(),
      progress: 0,
    };
    setRelationshipGoals((prev) => [...prev, goal]);
    setNewGoal({ title: "", description: "", deadline: "", category: "communication" });
  };

  const completeGoal = (goalId: number) => {
    setRelationshipGoals((prev) =>
      prev.map((goal) => (goal.id === goalId ? { ...goal, completed: true } : goal))
    );
    setGameStats((prev) => ({ ...prev, goalsCompleted: prev.goalsCompleted + 1 }));
  };

  const addBucketListItem = () => {
    if (!newBucketItem.title.trim()) return;
    const item: BucketListItem = {
      id: Date.now(),
      ...newBucketItem,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setBucketList((prev) => [...prev, item]);
    setGameStats((prev) => ({ ...prev, bucketListItems: prev.bucketListItems + 1 }));
    setNewBucketItem({ title: "", description: "", category: "travel", priority: "medium" });
  };

  const addIntimacyEntry = () => {
    if (!intimacyEntry.notes.trim()) return;
    const entry: IntimacyEntry = {
      id: Date.now(),
      ...intimacyEntry,
      createdAt: new Date().toISOString(),
    };
    setIntimacyData((prev) => ({
      ...prev,
      [intimacyEntry.type]: [...prev[intimacyEntry.type], entry],
    }));

    const allEntries = Object.values(intimacyData).flat();
    const avgRating = allEntries.reduce((sum, e) => sum + e.rating, 0) / (allEntries.length || 1);
    setGameStats((prev) => ({ ...prev, intimacyScore: Math.round(avgRating) }));
    setIntimacyEntry({
      type: "emotional",
      rating: 5,
      notes: "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const startChallenge = (challenge: any) => {
    const activeChallenge = {
      ...challenge,
      startDate: new Date().toISOString(),
      progress: 0,
      isActive: true,
    };
    setActiveChallenges((prev) => [...prev, activeChallenge]);
    setGameStats((prev) => ({ ...prev, challengesCompleted: prev.challengesCompleted + 1 }));
    checkAchievements("challenge_completed");
  };

  const completeChallenge = (challengeId: number) => {
    setActiveChallenges((prev) => prev.filter((c) => c.id !== challengeId));
    setCompletedChallenges((prev) => new Set([...prev, challengeId]));
  };


  const musicTracks = {
    romantic: { name: "Romantic Ambience", emoji: "💕" },
    chill: { name: "Chill Vibes", emoji: "🎵" },
    intimate: { name: "Intimate Moments", emoji: "🌙" },
    playful: { name: "Playful Energy", emoji: "✨" },
  };

  // Effects
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  useEffect(() => {
    let interval: any = null;
    if (meditationActive && meditationTimer > 0) {
      interval = setInterval(() => setMeditationTimer((prev) => prev - 1), 1000);
    } else if (meditationTimer === 0 && meditationActive) {
      setMeditationActive(false);
      setActiveMeditation(null);
    }
    return () => clearInterval(interval);
  }, [meditationActive, meditationTimer]);

  useEffect(() => {
    if (newAchievement) {
      const timer = setTimeout(() => setNewAchievement(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [newAchievement]);

  useEffect(() => {
    filterCards();
  }, [filterCards]);

  useEffect(() => {
    if (filteredCards.length > 0 && !currentCard && activeTab === "play") {
      nextCard();
    }
  }, [filteredCards, activeTab]);

  useEffect(() => {
    if (gameStats.totalCardsPlayed > 0 && gameStats.totalCardsPlayed % 10 === 0) {
      generateCoachingTip();
    }
  }, [gameStats.totalCardsPlayed, generateCoachingTip]);

  return {
    currentCard,
    filteredCards,
    usedCards,
    setUsedCards,
    timerActive,
    timeLeft,
    selectedTimer,
    setSelectedTimer,
    customCardForm,
    setCustomCardForm,
    showCustomCardDialog,
    setShowCustomCardDialog,
    favoriteCards,
    showFavoritesOnly,
    setShowFavoritesOnly,
    coupleNames,
    setCoupleNames,
    showProfileDialog,
    setShowProfileDialog,
    profileSet,
    unlockedAchievements,
    newAchievement,
    selectedTheme,
    setSelectedTheme,
    selectedCategory,
    setSelectedCategory,
    selectedLevel,
    setSelectedLevel,
    photoCompletions,
    gameStats,
    setGameStats,
    musicEnabled,
    toggleMusic,
    currentTrack,
    changeTrack,
    journalEntries,
    setJournalEntries,
    newJournalEntry,
    setNewJournalEntry,
    activeTab,
    setActiveTab,
    sidebarOpen,
    setSidebarOpen,
    timelineEvents,
    newTimelineEvent,
    setNewTimelineEvent,
    compatibilityData,
    activeMeditation,
    setActiveMeditation,
    meditationTimer,
    setMeditationTimer,
    meditationActive,
    setMeditationActive,
    currentTip,
    activeGame,
    gameQuestionsList,
    currentGameQuestion,
    takingAssessment,
    loveLanguageScores,
    setLoveLanguageScores,
    assessmentStep,
    currentPartner,
    relationshipGoals,
    newGoal,
    setNewGoal,
    bucketList,
    setBucketList,
    newBucketItem,
    setNewBucketItem,
    intimacyData,
    intimacyEntry,
    setIntimacyEntry,
    activeChallenges,
    completedChallenges,

    // Constants
    categories,
    levels,
    timerOptions,
    meditationExercises,
    relationshipChallenges,
    coupleGames,
    loveLanguageQuestions,
    loveLanguages,
    moods,
    themes,
    musicTracks,

    // Functions
    nextCard,
    shuffleAndNext,
    startTimer,
    pauseTimer,
    resetTimer,
    formatTime,
    addCustomCard,
    toggleFavorite,
    completePhotoChallenge,
    saveProfile,
    personalizePrompt,
    addTimelineEvent,
    analyzeCompatibility,
    startMeditation,
    generateCoachingTip,
    startGameSession,
    nextGameQuestion,
    endGame,
    startAssessment,
    answerAssessmentQuestion,
    setAssessmentAnswers,
    addRelationshipGoal,
    completeGoal,
    addBucketListItem,
    addIntimacyEntry,
    startChallenge,
    completeChallenge,
    getMoodEmoji,
    getCategoryColor,
    getLevelColor,
    getThemeIcon,
    checkAchievements,
  };
}
