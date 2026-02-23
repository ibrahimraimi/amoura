"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface GamesSectionProps {
  activeGame: any;
  endGame: () => void;
  gameQuestionsList: any[];
  currentGameQuestion: number;
  nextGameQuestion: () => void;
  coupleGames: any[];
  startGameSession: (game: any) => void;
  takingAssessment: boolean;
  currentPartner: number;
  assessmentStep: number;
  loveLanguageQuestions: any[];
  answerAssessmentQuestion: (language: string) => void;
  loveLanguageScores: any;
  setLoveLanguageScores: (scores: any) => void;
  setAssessmentAnswers: (answers: any) => void;
  startAssessment: () => void;
  loveLanguages: any[];
}

export function GamesSection({
  activeGame,
  endGame,
  gameQuestionsList,
  currentGameQuestion,
  nextGameQuestion,
  coupleGames,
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
}: GamesSectionProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Couple Games</h2>
        <p className="text-gray-600 mt-2">
          Fun games to play together and learn more about each other
        </p>
      </div>

      {activeGame ? (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                {activeGame.name}
              </h3>
              <Button onClick={endGame} variant="outline" className="rounded-lg">
                End Game
              </Button>
            </div>

            {activeGame.id === 4 ? (
              // Truth or Dare
              <div className="text-center">
                <div className="mb-6">
                  <Badge
                    className={`text-lg px-4 py-2 rounded-full ${
                      gameQuestionsList[currentGameQuestion]?.type === "truth"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {gameQuestionsList[
                      currentGameQuestion
                    ]?.type?.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-xl mb-8 text-gray-700">
                  {gameQuestionsList[currentGameQuestion]?.content}
                </p>
              </div>
            ) : (
              // Other games
              <div className="text-center">
                <div className="mb-4">
                  <span className="text-sm text-gray-500">
                    Question {currentGameQuestion + 1} of{" "}
                    {gameQuestionsList.length}
                  </span>
                </div>
                <p className="text-xl mb-8 text-gray-700">
                  {gameQuestionsList[currentGameQuestion]}
                </p>
              </div>
            )}

            <div className="flex gap-4 justify-center">
              <Button
                onClick={nextGameQuestion}
                className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-8 py-3"
              >
                {currentGameQuestion < gameQuestionsList.length - 1
                  ? "Next Question"
                  : "Finish Game"}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coupleGames.map((game) => (
            <div
              key={game.id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                    {game.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">
                      {game.name}
                    </h3>
                    <p className="text-sm text-gray-500">{game.duration}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{game.description}</p>
                <Button
                  onClick={() => startGameSession(game)}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
                >
                  Play Game
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Love Languages Assessment */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Love Languages Assessment
          </h3>

          {takingAssessment ? (
            <div>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Partner {currentPartner} - Question {assessmentStep + 1} of{" "}
                    {loveLanguageQuestions.length}
                  </span>
                  <span className="text-sm text-gray-500">
                    {Math.round(
                      ((assessmentStep +
                        (currentPartner - 1) * loveLanguageQuestions.length) /
                        (loveLanguageQuestions.length * 2)) *
                        100
                    )}
                    % Complete
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-rose-600 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${
                        ((assessmentStep +
                          (currentPartner - 1) * loveLanguageQuestions.length) /
                          (loveLanguageQuestions.length * 2)) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-bold text-gray-800 mb-6">
                  {loveLanguageQuestions[assessmentStep].question}
                </h4>
                <div className="space-y-3">
                  {loveLanguageQuestions[assessmentStep].options.map(
                    (option: any, index: number) => (
                      <Button
                        key={index}
                        onClick={() => answerAssessmentQuestion(option.language)}
                        variant="outline"
                        className="w-full text-left p-4 h-auto rounded-lg border-gray-200 hover:bg-rose-50 hover:border-rose-300"
                      >
                        {option.text}
                      </Button>
                    )
                  )}
                </div>
              </div>
            </div>
          ) : Object.keys(loveLanguageScores.partner1).length > 0 ? (
            <div>
              <p className="text-gray-600 mb-6">
                Assessment completed! Here are your results:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2].map((partner) => (
                  <div key={partner} className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-bold text-gray-800 mb-4">
                      Partner {partner} Results
                    </h4>
                    <div className="space-y-2">
                      {Object.entries(loveLanguageScores[`partner${partner}`])
                        .sort(([, a]: any, [, b]: any) => b - a)
                        .map(([language, score]: [string, any]) => (
                          <div
                            key={language}
                            className="flex items-center justify-between"
                          >
                            <span className="text-sm text-gray-700 capitalize">
                              {language === "words"
                                ? "Words of Affirmation"
                                : language === "acts"
                                ? "Acts of Service"
                                : language === "gifts"
                                ? "Receiving Gifts"
                                : language === "time"
                                ? "Quality Time"
                                : "Physical Touch"}
                            </span>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 rounded-full">
                                <div
                                  className="h-2 bg-rose-500 rounded-full"
                                  style={{
                                    width: `${
                                      (score / loveLanguageQuestions.length) *
                                      100
                                    }%`,
                                  }}
                                ></div>
                              </div>
                              <span className="text-sm font-medium text-gray-600 w-6">
                                {score}
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
              <Button
                onClick={() => {
                  setLoveLanguageScores({ partner1: {}, partner2: {} });
                  setAssessmentAnswers({});
                }}
                className="mt-6 bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
              >
                Retake Assessment
              </Button>
            </div>
          ) : (
            <div>
              <p className="text-gray-600 mb-6">
                Discover how you and your partner prefer to give and receive love
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {loveLanguages.map((language) => (
                  <div
                    key={language.id}
                    className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-rose-100 rounded-lg flex items-center justify-center">
                        {language.icon}
                      </div>
                      <h4 className="font-medium text-gray-800">
                        {language.name}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      {language.description}
                    </p>
                  </div>
                ))}
              </div>

              <Button
                onClick={startAssessment}
                className="bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
              >
                Take Assessment
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
