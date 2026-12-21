import { useState } from "react";
import type { PostOrder } from "../types/PostOrder";
import { DEFAULTS, STORAGE_KEYS } from "../utils/constants";

/**
 * Whether post lists show newest or oldest posts first.
 * Persisted per device in localStorage, like useUnreadOnly.
 */
export function usePostOrder() {
  const [stored, setStored] = useState(() => localStorage.getItem(STORAGE_KEYS.postOrder));

  const setPostOrder = (value: PostOrder) => {
    localStorage.setItem(STORAGE_KEYS.postOrder, value);
    setStored(value);
  };

  const postOrder: PostOrder = stored === "newest" || stored === "oldest" ? stored : DEFAULTS.postOrder;

  return { postOrder, setPostOrder };
}
