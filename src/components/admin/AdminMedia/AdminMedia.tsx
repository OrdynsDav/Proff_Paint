import { requireAdmin } from "@/lib/admin/session";
import { listMedia } from "@/lib/media/list-media";
import { listPending } from "@/lib/media/queue";
import MediaUploader from "../MediaUploader/MediaUploader";
import PendingVideos from "../PendingVideos/PendingVideos";
import styles from "./AdminMedia.module.scss";
import AdminTabs from "../AdminTabs/AdminTabs";
import MediaSectionManager from "../MediaSectionManager/MediaSectionManager";

export default async function AdminMedia() {
  await requireAdmin();

  const [images, videos, pending] = await Promise.all([
    listMedia("image"),
    listMedia("video"),
    listPending(),
  ]);
  const mediaKey = [...images, ...videos].map(({ key }) => key).join("|");

  return (
    <div className={styles.media}>
      <MediaUploader />
      <PendingVideos items={pending} />
      <AdminTabs images={images} videos={videos} />
      <MediaSectionManager key={mediaKey} images={images} videos={videos} />
    </div>
  );
}
