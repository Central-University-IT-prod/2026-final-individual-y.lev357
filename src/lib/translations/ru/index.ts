import { ruBase } from "./base";
import { ruOnboarding } from "./onboarding";
import { ruUi } from "./ui";
import { ruFeatures } from "./features";
import { ruPackages } from "./packages";
import { ruVoice } from "./voice";

export const ru = {
  ...ruBase,
  ...ruOnboarding,
  ...ruUi,
  ...ruFeatures,
  ...ruPackages,
  ...ruVoice,
};
