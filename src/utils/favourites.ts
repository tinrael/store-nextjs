export type FavouriteItem = {
  id: string;
  name: string;
  price: number;
  image: string;
};

const STORAGE_KEY = "favourites";

export function getFavourites(): FavouriteItem[] {
  // if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

export function addToFavourites(item: FavouriteItem) {
  const favourites = getFavourites();
  if (!favourites.find((favourites) => favourites.id === item.id)) {
    favourites.push(item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  }
}

export function removeFromFavourites(id: string) {
  let favourites = getFavourites();
  favourites = favourites.filter((favourite) => favourite.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
}

export function toggleFavourite(item: FavouriteItem) {
  const favourites = getFavourites();
  const exists = favourites.find((favourite) => favourite.id === item.id);

  if (exists) {
    removeFromFavourites(item.id);
    return false;
  } else {
    addToFavourites(item);
    return true;
  }
}

export function isFavourite(id: string): boolean {
  return getFavourites().some((favourites) => favourites.id === id);
}

export function clearFavourites() {
  localStorage.removeItem(STORAGE_KEY);
}
