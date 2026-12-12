import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import React from "react";

export default function HowWeWork() {
  const { label, title } = siteConfig.howWeWork;

  return (
    <Section
      label={label}
      title={title}
    ></Section>
  );
}
