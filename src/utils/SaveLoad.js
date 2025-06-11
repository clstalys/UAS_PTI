import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export const saveProgress = async (status, inventory, playerName) => {
  const user = auth.currentUser;
  if (!user) return;

  await setDoc(doc(db, "gameProgress", user.uid), {
    name: playerName,
    avatar: status.avatar,
    lastArea: window.location.pathname,
    stats: { ...status },
    items: inventory,
  });
};

export const loadProgress = async (setStatus, setInventory) => {
  const user = auth.currentUser;
  if (!user) return;

  const snap = await getDoc(doc(db, "gameProgress", user.uid));
  if (snap.exists()) {
    const data = snap.data();
    setStatus((prev) => ({
      ...prev,
      ...data.stats,
      avatar: data.avatar || prev.avatar,
    }));
    setInventory(data.items || {});
    localStorage.setItem("playerName", data.name || "");
    localStorage.setItem("playerCharacter", data.avatar || "");
  }
};
