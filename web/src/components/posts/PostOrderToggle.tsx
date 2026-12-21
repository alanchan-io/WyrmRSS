import { useTranslation } from "react-i18next";
import { TbSortAscending, TbSortDescending } from "react-icons/tb";
import type { PostOrder } from "../../types/PostOrder";

interface Props {
  value: PostOrder;
  onChange: (value: PostOrder) => void;
}

/** Toolbar button that switches a post list between newest and oldest first. */
export function PostOrderToggle({ value, onChange }: Props) {
  const { t } = useTranslation();
  const oldest = value === "oldest";

  return (
    <button
      className="posts-refresh-btn"
      aria-pressed={oldest}
      onClick={() => onChange(oldest ? "newest" : "oldest")}
      title={oldest ? t("post.list.show_newest_first") : t("post.list.show_oldest_first")}
    >
      {oldest ? <TbSortAscending /> : <TbSortDescending />}
    </button>
  );
}
