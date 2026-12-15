import Section from '@/components/shared/Section/Section'
import Text from '@/components/shared/Text/Text'
import { siteConfig } from '@/config/site'
import styles from './PriceFactors.module.scss'

export default function PriceFactors() {
    const { label, title, items } = siteConfig.priceFactors

    return (
        <Section label={label} title={title}>
            <div className={styles.root}>
                <ul className={styles.list}>
                    {items.map((item) => (
                        <li key={item.title} className={styles.card}>
                            <span className={styles.accent} aria-hidden="true" />
                            <Text as="h3" size="lg" fluid="cqi" weight="semibold" leading="tight">
                                {item.title}
                            </Text>
                            <Text size="sm" fluid="cqi" variant="muted">
                                {item.text}
                            </Text>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}