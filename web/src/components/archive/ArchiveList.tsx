import { useTranslation } from "react-i18next";
import { useOutletContext, useParams } from "react-router";
import { useArchivedPosts } from "../../hooks/usePosts";
import { useDebouncedSearch } from "../../hooks/useDebouncedSearch";
import { useOpenPostFromRoute } from "../../hooks/useOpenPostFromRoute";
import { usePostNavigation } from "../../hooks/usePostNavigation";
import { useFlattenedPages } from "../../hooks/useFlattenedPages";
import { usePostOrder } from "../../hooks/usePostOrder";
import { ArchiveItem } from "./ArchiveItem";
import { PostOrderToggle } from "../posts/PostOrderToggle";
import { PostsToolbar } from "../posts/PostsToolbar";
import { VirtualPostList } from "../posts/VirtualPostList";
import type { ReaderOutletContext } from "../../pages/ReaderPage";
import type { PostArchive } from "../../types/PostArchive";
import { DEFAULTS } from "../../utils/constants";

const groupDate = (archive: PostArchive) => archive.archived_at;

export function ArchiveList() {
  const { t } = useTranslation();
  const { activePostId, onOpenPost } = useOutletContext<ReaderOutletContext>();

  const { postId } = useParams();

  const { search, setSearch, debouncedSearch } = useDebouncedSearch();
  const { postOrder, setPostOrder } = usePostOrder();

  const {
    data,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage
  } = useArchivedPosts({
    search: debouncedSearch || undefined,
    order: postOrder === DEFAULTS.postOrder ? undefined : postOrder,
  });

  useOpenPostFromRoute(postId, onOpenPost);

  const archives = useFlattenedPages(data);

  usePostNavigation({
    items: archives,
    activePostId,
    onOpenPost,
    pathFor: (archive) => `/archive/${archive.id}`,
    hasNextPage,
    fetchNextPage,
  });

  return (
    <div className="pane pane-posts">
      <PostsToolbar value={search} onChange={setSearch} placeholder={t("search.archive.placeholder")}>
        <PostOrderToggle value={postOrder} onChange={setPostOrder} />
      </PostsToolbar>
      <VirtualPostList
        items={archives}
        isLoading={isLoading}
        hasNextPage={hasNextPage}
        fetchNextPage={fetchNextPage}
        isFetchingNextPage={isFetchingNextPage}
        groupDate={groupDate}
        emptyMessage={t("page.archive.empty")}
        openPostId={activePostId}
        renderItem={(archive) => (
          <ArchiveItem
            archive={archive}
            active={activePostId === archive.id}
          />
        )}
      />
    </div>
  );
}
