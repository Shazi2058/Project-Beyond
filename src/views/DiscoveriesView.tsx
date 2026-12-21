import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { DiscoveryItem, RequestStatus } from "../types/ui";
import { DiscoveryCard } from "../components/DiscoveryCard";
import { EmptyState, ErrorState, LoadingState } from "../components/States";
import {
  dailyQuiz,
  msUntilStockholmMidnight,
  stockholmDay,
} from "../data/quiz";
import type { QuizProgress } from "../types/types";

export type { RequestStatus };

export interface DiscoveriesViewProps {
  apodStatus: RequestStatus;
  apod: DiscoveryItem | null;
  apodError: string | null;
  searchStatus: RequestStatus;
  searchError: string | null;
  items: DiscoveryItem[];
  savedIds: Set<string>;
  canLoadMore?: boolean;
  onLoadMore?: () => void;
  signedIn?: boolean;
  quizReady?: boolean;
  quizProgress?: QuizProgress;
  onAnswerQuiz?: (day: string, questionId: string, choice: number) => void;
  onRetryApod: () => void;
  onSearch: (query: string, filter?: string) => void;
  onOpenItem: (item: DiscoveryItem) => void;
  onToggleSave: (item: DiscoveryItem) => void;
}

const FILTERS = ["all", "planets", "galaxies", "nebulae", "stars", "missions"];
const TRY_TOPICS = [
  "Hubble deep field",
  "Orion nebula",
  "Mars rover",
  "Black hole",
  "Saturn rings",
];

// The current Stockholm day; it updates by itself when the clock passes 00:00 in Stockholm.
function useStockholmDay(): string {
  const [day, setDay] = useState(() => stockholmDay());
  useEffect(() => {
    let timer: number;
    const check = () => {
      setDay(stockholmDay());
      // Wake up at midnight (at most a minute ahead, in case the clock or DST shifts).
      timer = window.setTimeout(
        check,
        Math.min(msUntilStockholmMidnight() + 50, 60000),
      );
    };
    timer = window.setTimeout(
      check,
      Math.min(msUntilStockholmMidnight() + 50, 60000),
    );
    const onVisible = () => {
      if (document.visibilityState === "visible") setDay(stockholmDay());
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return day;
}

interface QuizProps {
  signedIn: boolean;
  ready: boolean;
  saved?: QuizProgress;
  onAnswer?: (day: string, questionId: string, choice: number) => void;
}

function Quiz({ signedIn, ready, saved, onAnswer }: QuizProps) {
  const day = useStockholmDay();
  const questions = useMemo(() => dailyQuiz(day), [day]);
  // Visitors who are not signed in keep their answers only until the page reloads.
  const [guest, setGuest] = useState<QuizProgress>({ day, answers: {} });
  const source = signedIn ? saved : guest;
  const picked = source && source.day === day ? source.answers : {};
  const loading = signedIn && !ready;
  const pick = (questionId: string, index: number) => {
    if (signedIn) onAnswer?.(day, questionId, index);
    else
      setGuest((prev) => ({
        day,
        answers: {
          ...(prev.day === day ? prev.answers : {}),
          [questionId]: index,
        },
      }));
  };
  const finished = questions.every((q) => picked[q.id] !== undefined);
  return (
    <section className="quiz-panel" aria-label="Daily cosmic quiz">
      <div className="quiz-head">
        <div>
          <p className="eyebrow">DAILY COSMIC QUIZ</p>
          <h2>Test your space knowledge</h2>
        </div>
        <span className="quiz-badge">
          {Object.keys(picked).length}/{questions.length} answered
        </span>
      </div>
      {!signedIn && (
        <p className="quiz-note">
          <Link to="/signin">Sign in</Link> to save your quiz progress so it is
          still here when you come back.
        </p>
      )}
      {questions.map((q) => {
        const choice = picked[q.id];
        const answered = choice !== undefined;
        return (
          <div key={q.id} className="quiz-question">
            <p>{q.question}</p>
            <div className="quiz-answers">
              {q.answers.map((answer, index) => (
                <button
                  key={answer}
                  type="button"
                  disabled={answered || loading}
                  className={`quiz-answer ${answered && index === q.correct ? "is-correct" : ""} ${answered && index === choice && index !== q.correct ? "is-wrong" : ""}`}
                  onClick={() => pick(q.id, index)}
                >
                  {answer}
                </button>
              ))}
            </div>
            {answered && (
              <p className="quiz-fact">
                {choice === q.correct ? "Correct! " : "Not quite. "}
                {q.fact}
              </p>
            )}
          </div>
        );
      })}
      {finished && (
        <p className="quiz-note">
          Quiz complete! New questions arrive at midnight (00:00, Stockholm
          time).
        </p>
      )}
    </section>
  );
}

export function DiscoveriesView({
  apodStatus,
  apod,
  apodError,
  searchStatus,
  searchError,
  items,
  savedIds,
  canLoadMore = false,
  onLoadMore,
  signedIn = false,
  quizReady = true,
  quizProgress,
  onAnswerQuiz,
  onRetryApod,
  onSearch,
  onOpenItem,
  onToggleSave,
}: DiscoveriesViewProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const searchInput = useRef<HTMLInputElement>(null);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#search") searchInput.current?.focus();
  }, [hash]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(query, filter);
  };
  const handleFilterClick = (next: string) => {
    setFilter(next);
    onSearch(query, next);
  };
  const runTopic = (topic: string) => {
    setQuery(topic);
    onSearch(topic, filter);
  };
  const surprise = () => {
    const topic = TRY_TOPICS[Math.floor(Math.random() * TRY_TOPICS.length)];
    runTopic(topic);
  };

  const apodImage = apod?.hdUrl ?? apod?.imageUrl ?? apod?.url;

  return (
    <section className="page discoveries-view" aria-label="Discoveries">
      <div>
        <p className="eyebrow">NASA ARCHIVE &amp; PICTURE OF THE DAY</p>
        <h1>Discoveries</h1>
        <p className="lead">
          Browse NASA imagery, astronomy highlights, and deep-space views.
        </p>
      </div>

      <section aria-label="Picture of the day">
        {apodStatus === "loading" && (
          <LoadingState label="Loading the picture of the day..." />
        )}
        {apodStatus === "error" && !apod && (
          <ErrorState
            message={apodError || "Could not load the picture of the day."}
            onRetry={onRetryApod}
          />
        )}
        {apod && (
          <div className="apod-card">
            <div
              className="apod-media"
              style={
                apodImage ? { backgroundImage: `url(${apodImage})` } : undefined
              }
              role="img"
              aria-label={apod.title}
            />
            <div className="apod-copy">
              <p className="eyebrow">
                PICTURE OF THE DAY{apod.date ? ` · ${apod.date}` : ""}
              </p>
              <h2>{apod.title}</h2>
              {(apod.description || apod.explanation) && (
                <p>
                  {(apod.description || apod.explanation || "").slice(0, 320)}
                  {(apod.description || apod.explanation || "").length > 320
                    ? "…"
                    : ""}
                </p>
              )}
              {apod.credit && (
                <p>
                  <small>Credit: {apod.credit}</small>
                </p>
              )}
              <div className="actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenItem(apod)}
                >
                  View full screen
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onToggleSave(apod)}
                >
                  {savedIds.has(apod.id)
                    ? "Saved to My Universe"
                    : "Save to My Universe"}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <Quiz
        signedIn={signedIn}
        ready={quizReady}
        saved={quizProgress}
        onAnswer={onAnswerQuiz}
      />

      <div>
        <form className="search-row" onSubmit={handleSubmit}>
          <label htmlFor="discovery-query" className="sr-only">
            Search NASA images
          </label>
          <input
            ref={searchInput}
            id="discovery-query"
            type="search"
            value={query}
            placeholder="Search NASA images — try “Hubble” or “Orion nebula”"
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={surprise}
          >
            Surprise me
          </button>
        </form>
      </div>

      <div className="chip-row" role="group" aria-label="Category filters">
        {FILTERS.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`filter-chip ${filter === tag ? "is-active" : ""}`}
            onClick={() => handleFilterClick(tag)}
          >
            {tag[0].toUpperCase() + tag.slice(1)}
          </button>
        ))}
      </div>
      <div className="chip-row">
        <span className="chip-label">Try:</span>
        {TRY_TOPICS.map((topic) => (
          <button
            key={topic}
            type="button"
            className="filter-chip"
            onClick={() => runTopic(topic)}
          >
            {topic}
          </button>
        ))}
      </div>

      {searchStatus === "loading" && (
        <LoadingState label="Searching the NASA library..." />
      )}
      {searchStatus === "error" && (
        <ErrorState
          message={searchError || "Search failed."}
          onRetry={() => onSearch(query, filter)}
        />
      )}

      {items.length > 0 ? (
        <div className="discoveries-grid">
          {items.map((item) => (
            <DiscoveryCard
              key={item.id}
              item={item}
              saved={savedIds.has(item.id)}
              onOpen={onOpenItem}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : searchStatus !== "loading" ? (
        <EmptyState message="No discovery images match your filter yet." />
      ) : null}

      {items.length > 0 && canLoadMore && onLoadMore && (
        <div className="load-more-row">
          <button
            type="button"
            className="btn btn-secondary load-more"
            onClick={onLoadMore}
          >
            Load more
          </button>
        </div>
      )}

      <p className="credit-line">
        Images courtesy of NASA and the credited creators.
      </p>
    </section>
  );
}

export default DiscoveriesView;
