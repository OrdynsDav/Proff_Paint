import type { ReactNode } from "react";
import Laptop from "@/components/icons/Laptop";
import Tape from "@/components/icons/Tape";
import Roller from "@/components/icons/Roller";
import ArrowRight from "@/components/icons/ArrowRight";
import Text from "@/components/shared/Text/Text";
import { Fragment } from "react";
import styles from "./HWSteps.module.scss";

type Step = {
  id: string;
  icon: ReactNode;
  text: string;
};

const STEPS: Step[] = [
  {
    id: "request",
    icon: <Laptop width={160} height={151} />,
    text: "Оставьте заявку на сайте",
  },
  {
    id: "measure",
    icon: <Tape width={160} height={146} />,
    text: "Мы делаем замеры и рассчитываем стоимость",
  },
  {
    id: "paint",
    icon: <Roller width={120} height={120} />,
    text: "Выполняем покраску в срок",
  },
];

export default function HWSteps({ steps = STEPS }: { steps?: Step[] }) {
  return (
    <div className={styles.hwsteps}>
      <ol className={styles.hwsteps__list}>
        {steps.map(({ id, icon, text }, i) => (
          <Fragment key={id}>
            <li className={styles.step}>
              <span className={styles.step__badge} aria-hidden="true">
                {i + 1}
              </span>
              <div className={styles.step__icon}>{icon}</div>
              <Text weight="medium">{text}</Text>
            </li>
            {i < steps.length - 1 && (
              <li className={styles.hwsteps__arrow} aria-hidden="true">
                <ArrowRight width={42} height={42} />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
