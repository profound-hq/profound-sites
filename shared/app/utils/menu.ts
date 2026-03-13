export const isTopMenuActive = (path: string) => {
  const router = useRouter();
  const currentRoute = router.currentRoute.value.path;
  const isHome =
    currentRoute === "/" ||
    currentRoute === "" ||
    currentRoute.startsWith("/#");

  if (path === "/") {
    return isHome;
  }
  if (isHome) {
    return false;
  }

  return currentRoute.startsWith(path);
};

export const isChildMenuActive = (path: string) => {
  const router = useRouter();
  const currentRoute = router.currentRoute.value.path;
  return currentRoute === path;
};
