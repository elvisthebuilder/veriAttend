import { GroupRole, UserRole } from "@/types/auth";
import { create } from "zustand";
import { persist } from "zustand/middleware";

// shape of the action and state of the store
interface OnboardingState {
  selectedRole: UserRole | null;
  selectedGroupRole: GroupRole | null;
  capturedAnswers: Record<string, Record<string | number, string>>;
  setSelectedRole: (role: UserRole) => void;
  setSelectedGroupRole: (groupRole: GroupRole) => void;
  setCapturedAnswer: (
    roleKey: string,
    answers: Record<string | number, string>,
  ) => void;
  resetState: () => void;
}

// Creating store
export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      selectedRole: null,
      selectedGroupRole: null,
      capturedAnswers: {},

      setCapturedAnswer: (roleKey, answers) =>
        set((state) => ({
          capturedAnswers: {
            ...state.capturedAnswers,
            [roleKey]: {
              ...(state.capturedAnswers[roleKey] || {}),
              ...answers,
            },
          },
        })),

      setSelectedRole: (role) =>
        set({
          selectedRole: role,
          selectedGroupRole: null,
          capturedAnswers: {},
        }),
      setSelectedGroupRole: (groupRole) =>
        set({ selectedGroupRole: groupRole }),

      resetState: () =>
        set({
          capturedAnswers: {},
          selectedRole: null,
          selectedGroupRole: null,
        }),
    }),
    {
      name: "onboarding-cache",
    },
  ),
);

//   capturedAnswers: {},
//   selectedRole: null,
//   setCapturedAnswer: (answers) =>
//     set((state) => ({
//       capturedAnswers: { ...state.capturedAnswers, ...answers },
//     })),
//   setSelectedRole: (role) => set({ selectedRole: role }),
//   resetState: () => set({ capturedAnswers: {}, selectedRole: null }),
