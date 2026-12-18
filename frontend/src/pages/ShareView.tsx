import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { usePublicMoment } from "../api/hooks";
import ShareCard from "../components/ui/ShareCard";

const MILESTONE_LABEL: Record<number, string> = {
  7:   "7-Day Streak",
  30:  "30-Day Streak",
  100: "100-Day Legend",
  365: "365-Day Champion",
};

export default function ShareView() {
  const { shareId } = useParams<{ shareId: string }>();
  const { data: moment, isLoading, isError } = usePublicMoment(shareId ?? "");

  const title = moment
    ? `${moment.habitName ?? "Habit"} — ${MILESTONE_LABEL[moment.value] ?? `${moment.value}-Day Streak`} | Kinetic Growth`
    : "Kinetic Growth — Habit Tracking";

  const description = moment
    ? `${moment.user?.name ?? "Someone"} hit a ${moment.value}-day streak on "${moment.habitName}"! Track your habits on Kinetic Growth.`
    : "Track your habits and build momentum with Kinetic Growth.";

  const ogImage = moment?.imageData ?? null;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-container border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (isError || !moment) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4 text-center p-8">
        <span className="material-symbols-outlined text-6xl text-on-surface-variant opacity-40">
          sentiment_dissatisfied
        </span>
        <h1 className="font-headline-lg text-headline-lg text-on-background">
          Moment not found
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant opacity-70">
          This share link may have expired or been removed.
        </p>
        <Link
          to="/"
          className="mt-4 px-6 py-3 bg-primary-container text-on-primary-container
            rounded-xl font-label-md text-label-md hover:opacity-90 transition-opacity"
        >
          Go to Kinetic Growth
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        {/* Open Graph */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={shareUrl} />
        <meta property="og:type" content="website" />
        {ogImage && <meta property="og:image" content={ogImage} />}
        {ogImage && <meta property="og:image:width" content="960" />}
        {ogImage && <meta property="og:image:height" content="540" />}
        {/* Twitter Card */}
        <meta name="twitter:card" content={ogImage ? "summary_large_image" : "summary"} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        {ogImage && <meta name="twitter:image" content={ogImage} />}
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 gap-8">
        {/* Branding */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center">
            <span className="text-on-primary-container font-bold text-label-md">⚡</span>
          </div>
          <span className="font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim font-bold">
            Kinetic Growth
          </span>
        </div>

        {/* Card */}
        <div className="shadow-elevated rounded-3xl overflow-hidden">
          <ShareCard
            habitName={moment.habitName ?? "Habit"}
            streak={moment.value}
            userName={moment.user?.name}
            type={moment.type}
          />
        </div>

        {/* Achievement text */}
        <div className="text-center max-w-xs">
          <h1 className="font-headline-lg text-headline-lg text-on-background mb-2">
            {moment.user?.name ? `${moment.user.name} is on fire!` : "An amazing achievement!"}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant opacity-70">
            {moment.value} days of <strong>{moment.habitName}</strong> — every day counts.
          </p>
        </div>

        {/* CTA */}
        <Link
          to="/auth"
          id="share-view-cta-btn"
          className="flex items-center gap-2 px-8 py-4 rounded-2xl
            bg-primary-container text-on-primary-container
            font-label-md text-label-md text-base
            hover:opacity-90 active:scale-95 transition-all shadow-soft"
        >
          <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
          Start Building Your Streak
        </Link>
      </div>
    </>
  );
}
