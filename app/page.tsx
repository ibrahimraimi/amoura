"use client";

import { useEffect, useState, useRef } from "react";
import { useAmouraGame } from "@/hooks/use-amoura-game";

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
  const {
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
    sidebarOpen,
    setSidebarOpen,
    activeTab,
    setActiveTab,
    gameStats,
    journalEntries,
    unlockedAchievements,
    newAchievement,
    timelineEvents,
    addTimelineEvent,
    newTimelineEvent,
    setNewTimelineEvent,
    analyzeCompatibility,
    compatibilityData,
    meditationExercises,
    activeMeditation,
    meditationActive,
    setMeditationActive,
    meditationTimer,
    setMeditationTimer,
    startMeditation,
    setActiveMeditation,
    relationshipGoals,
    relationshipChallenges,
    activeChallenges,
    completedChallenges,
    newGoal,
    setNewGoal,
    addRelationshipGoal,
    completeGoal,
    startChallenge,
    coupleGames,
    activeGame,
    gameQuestionsList,
    currentGameQuestion,
    endGame,
    nextGameQuestion,
    startGameSession,
    takingAssessment,
    currentPartner,
    assessmentStep,
    loveLanguageQuestions,
    answerAssessmentQuestion,
    loveLanguageScores,
    setLoveLanguageScores,
    setAssessmentAnswers,
    startAssessment,
    loveLanguages,
    setJournalEntries,
    newJournalEntry,
    setNewJournalEntry,
    setGameStats,
    checkAchievements,
    moods,
    getMoodEmoji,
    intimacyEntry,
    setIntimacyEntry,
    addIntimacyEntry,
    intimacyData,
    bucketList,
    setBucketList,
    newBucketItem,
    setNewBucketItem,
    addBucketListItem,
    currentTip,
    generateCoachingTip,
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
    addCustomCard,
    profileSet,
    timerOptions,
    musicTracks,
  } = useAmouraGame();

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
              getThemeIcon={(theme) => getThemeIcon(theme as any)}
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
              getMoodEmoji={(mood) => getMoodEmoji(mood as any)}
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
        getThemeIcon={(theme) => getThemeIcon(theme as any)}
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
