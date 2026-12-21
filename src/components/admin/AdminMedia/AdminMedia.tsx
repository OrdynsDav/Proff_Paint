import { requireAdmin } from "@/lib/admin/session";
import { listMedia } from "@/lib/media/list-media";
import { listPending } from "@/lib/media/queue";
import MediaGrid from "../MediaGrid/MediaGrid";
import MediaUploader from "../MediaUploader/MediaUploader";
import PendingVideos from "../PendingVideos/PendingVideos";
import styles from "./AdminMedia.module.scss";

export default async function AdminMedia() {
  await requireAdmin();

  const [images, videos, pending] = await Promise.all([
    listMedia("image"),
    listMedia("video"),
    listPending(),
  ]);

  return (
    <div className={styles.media}>
      <MediaUploader />
      <PendingVideos items={pending} />
      <MediaGrid title="Фото" items={images} />
      <MediaGrid title="Видео" items={videos} />
    </div>
  );
}
