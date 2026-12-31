"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { addFavorite, getFavoriteIds, removeFavorite, type FavoriteIds, type FavoriteType } from "@/lib/api/favorites";
import { useSession } from "@/lib/auth-client";

const KEY = ["favorite-ids"];

export function useFavorites() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();

  const isCustomer = Boolean(session) && (session?.user.role ?? "customer") === "customer";
  // guests see the heart and are sent to sign in, owners and admins have no favourites
  const canSave = !session || isCustomer;

  // one request for the whole page, every heart reads from it
  const ids = useQuery({ queryKey: KEY, queryFn: getFavoriteIds, enabled: isCustomer });

  const change = useMutation({
    mutationFn: ({ type, id, saved }: { type: FavoriteType; id: string; saved: boolean }) =>
      saved ? removeFavorite(type, id) : addFavorite(type, id),
    // the heart flips at once and goes back if the server says no
    onMutate: async ({ type, id, saved }) => {
      await queryClient.cancelQueries({ queryKey: KEY });
      const previous = queryClient.getQueryData<FavoriteIds>(KEY);
      const field = type === "item" ? "items" : "restaurants";

      queryClient.setQueryData<FavoriteIds>(KEY, (current) => {
        const base = current ?? { items: [], restaurants: [] };
        const list = saved ? base[field].filter((value) => value !== id) : [...base[field], id];
        return { ...base, [field]: list };
      });

      return { previous };
    },
    onError: (error, _variables, context) => {
      queryClient.setQueryData(KEY, context?.previous);
      toast.error(error.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: KEY });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  function isFavorite(type: FavoriteType, id: string) {
    return (type === "item" ? ids.data?.items : ids.data?.restaurants)?.includes(id) ?? false;
  }

  function toggle(type: FavoriteType, id: string) {
    if (!session) {
      toast("Sign in to save your favourites");
      router.push("/sign-in");
      return;
    }
    change.mutate({ type, id, saved: isFavorite(type, id) });
  }

  return { canSave, isFavorite, toggle };
}
