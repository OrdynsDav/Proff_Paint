"use client";

import { useId, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { cn } from "@/helpers/cn";
import styles from "./PriceTable.module.scss";
import { priceCategories, type PriceCategory } from "@/data/site";
import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";

type PriceTableProps = {
  categories?: PriceCategory[];
  className?: string;
};

const formatPrice = (value: number) => value.toLocaleString("ru-RU");

export default function PriceTable({
  categories = priceCategories,
  className,
}: PriceTableProps) {
  const uid = useId();
  const [active, setActive] = useState(0);

  const onClick = (event: MouseEvent<HTMLButtonElement>, index: number) => {
    setActive(index);
    event.currentTarget.scrollIntoView({ inline: "nearest", block: "nearest" });
  };

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const last = categories.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in targets)) return;

    event.preventDefault();
    const next = targets[event.key];
    const tabs =
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      );
    setActive(next);
    tabs?.[next]?.focus();
    tabs?.[next]?.scrollIntoView({ inline: "nearest", block: "nearest" });
  };

  const current = categories[active];

  return (
    <div className={cn(styles.root, className)}>
      <div className={styles.tabs} role="tablist" aria-label="Категории услуг">
        {categories.map((category, index) => {
          const selected = index === active;
          return (
            <Button
              key={category.id}
              className={styles.tab}
              variant={selected ? "primary" : "outline"}
              size="sm"
              rounded="md"
              role="tab"
              id={`${uid}-tab-${category.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={(event) => onClick(event, index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {category.label}
            </Button>
          );
        })}
      </div>

      <div
        id={`${uid}-panel`}
        className={styles.card}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${current.id}`}
      >
        <table className={styles.table}>
          <caption className={styles.caption}>{current.label}</caption>
          <thead>
            <tr>
              {["Вид работ", "Единица", "Цена"].map((title) => (
                <th key={title} scope="col">
                  <Text as="span" size="xs" fluid="cqi" weight="bold">
                    {title}
                  </Text>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {current.rows.map((row) => (
              <tr key={row.title}>
                <td>
                  <Text as="span" size="base" fluid="cqi">
                    {row.title}
                  </Text>
                </td>
                <td>
                  <Text as="span" size="sm" fluid="cqi" variant="muted">
                    {row.unit ?? "м²"}
                  </Text>
                </td>
                <td className={styles.price}>
                  <Text as="span" fluid="cqi" weight="medium">
                    {`от ${formatPrice(row.price)} ₽`}
                  </Text>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
