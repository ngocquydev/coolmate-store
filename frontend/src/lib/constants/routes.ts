export const APP_ROUTES = {
  home: "/",
  profile: "/profile",
  profileTab: (tab: string) =>
    tab === "info" ? "/profile" : `/profile?tab=${tab}`,
  privacyPolicy: "/policy/privacy",
} as const;
