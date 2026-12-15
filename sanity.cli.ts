import { defineCliConfig } from "sanity/cli";

// Sanity CLI는 Next 밖에서 실행되고 .env.local을 읽지 않을 수 있다.
// projectId가 필요 없는 명령(login, help 등)까지 막지 않도록 여기서는 오류를 던지지 않고,
// 값이 없으면 CLI가 필요한 명령에서 직접 projectId를 요구하게 둔다.
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  },
  studioHost: "grew",
});
