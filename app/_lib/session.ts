import { headers } from "next/headers";
import { redirect } from "next/navigation";
import dayjs from "dayjs";

import { authClient } from "./auth-client";
import { getHomeData, getUserTrainData } from "./api/fetch-generated";

export async function getOptionalUser() {
  try {
    const session = await authClient.getSession({
      fetchOptions: { headers: await headers() },
    });

    return session.data?.user ?? null;
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const user = await getOptionalUser();

  if (!user) {
    redirect("/auth");
  }

  return user;
}

export async function getAppContext() {
  const user = await getCurrentUser();
  const fetchOptions = { headers: await headers() };

  const [homeData, trainData] = await Promise.all([
    getHomeData(dayjs().format("YYYY-MM-DD"), { fetchOptions }),
    getUserTrainData({ fetchOptions }),
  ]);

  if (!homeData.data?.activeWorkoutPlanId || !trainData.data) {
    redirect("/onboarding");
  }

  return {
    user,
    homeData: homeData.data,
    trainData: trainData.data,
    fetchOptions,
  };
}
