import Container from "@/components/shared/Container/Container";
import styles from "./Footer.module.scss";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import Text from "@/components/shared/Text/Text";
import FooterForm from "@/components/blocks/FooterForm/FooterForm";
import { getMediaForSection } from "@/lib/media/get-media";
import { sendLeadAction } from "@/app/(site)/_actions/send-lead";

export default async function Footer() {
  const { bg, bgHeight, bgWidth, title, subtitle } = siteConfig.footer;
  const [footerImage] = await getMediaForSection("footer", "image");

  return (
    <footer className={styles.footer} id="footer">
      <Container>
        <div className={styles.footer__wrapper}>
          <div className={styles.footer__background}>
            <Image
              className={styles.footer__img}
              src={footerImage?.url ?? bg}
              alt="Фоновое изображение подвала Proff Paint"
              loading="lazy"
              width={bgWidth}
              height={bgHeight}
            />
          </div>
          <div className={styles.footer__inner}>
            <div className={styles.footer__content}>
              <Text
                variant="paper"
                size="2xl"
                weight="semibold"
                as="h2"
                leading="tight"
              >
                {title}
              </Text>
              <Text variant="paper">{subtitle}</Text>
            </div>
            <FooterForm onSubmit={sendLeadAction} />
          </div>
        </div>
      </Container>
    </footer>
  );
}
