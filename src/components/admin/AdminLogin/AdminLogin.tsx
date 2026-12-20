"use client";

import { useState } from "react";
import CodeStep from "./CodeStep/CodeStep";
import PasswordStep from "./PasswordStep/PasswordStep";
import styles from "./AdminLogin.module.scss";

type Step =
  | { name: "password"; notice?: string }
  | { name: "code"; maskedEmail: string };

export default function AdminLogin() {
  const [step, setStep] = useState<Step>({ name: "password" });

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {step.name === "password" ? (
          <PasswordStep
            notice={step.notice}
            onCodeSent={(maskedEmail) => setStep({ name: "code", maskedEmail })}
          />
        ) : (
          <CodeStep
            maskedEmail={step.maskedEmail}
            onRestart={(notice) => setStep({ name: "password", notice })}
          />
        )}
      </div>
    </div>
  );
}
