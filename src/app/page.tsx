"use client";

import React from "react";
import { AnGroup } from "@/components/An";
import { Subtitle } from "@/components/home/Subtitle";
import { StoryWaypointIndicator } from "@/components/home/StoryWaypointIndicator";
import { IntroSection } from "@/components/home/IntroSection";
import { JourneySection } from "@/components/home/JourneySection";
import { SeparationSection } from "@/components/home/SeparationSection";
import { HouseholdSection } from "@/components/home/HouseholdSection";
import { FactorySection } from "@/components/home/FactorySection";
import { MealSection } from "@/components/home/MealSection";

export default function HomePage() {
  return (
    <AnGroup name="home">
      <Subtitle className="!fixed" />
      <StoryWaypointIndicator />
      <IntroSection />
      <JourneySection />
      <SeparationSection className="mt-lv-[-100vh]" />
      <HouseholdSection className="z-10 mt-lv-[-100vh]" />
      <FactorySection className="mt-lv-[-100vh]" />
      <MealSection className="z-10" />
    </AnGroup>
  );
}
