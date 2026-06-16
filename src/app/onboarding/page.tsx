// "use client";

// import { useState, useEffect, MouseEvent } from "react";
// import {
//   ArrowRight,
//   User,
//   GraduationCap,
//   ShieldAlert,
//   Sun,
//   Moon,
//   ArrowLeft,
// } from "lucide-react";
// import { useTheme } from "next-themes";
// import { useOnboardingStore } from "@/store/useOnboardingStore";
// import { useRouter } from "next/navigation";
// import { UserRole } from "@/types/auth";
// import { groupRoles, StudentGroup } from "@/components/studentGroup";

// const roles: { id: UserRole; label: string; desc: string; icon: any }[] = [
//   {
//     id: "student",
//     label: "Student",
//     desc: "View registers & check-in",
//     icon: User,
//   },
//   {
//     id: "lecturer",
//     label: "Lecturer",
//     desc: "Manage classes & sessions",
//     icon: GraduationCap,
//   },
//   {
//     id: "administrator",
//     label: "Admin",
//     desc: "System settings & audits",
//     icon: ShieldAlert,
//   },
// ];

// export default function OnboardingContainer() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const router = useRouter();
//   const { theme, setTheme } = useTheme();
//   const [mounted, setMounted] = useState(false);
//   const {
//     selectedRole,
//     setSelectedRole,
//     selectedGroupRole,
//     setSelectedGroupRole,
//     setCapturedAnswer,
//   } = useOnboardingStore();
//   const [step, setStep] = useState<"role" | "studentGroup">("role");
//   const [groupActiveIndex, setGroupActiveIndex] = useState(0);

//   useEffect(() => {
//     setMounted(true);

//     // Captures users selected roles on first mount
//     if (selectedRole) {
//       const targetIndex = roles.findIndex((r) => r.id === selectedRole);
//       if (targetIndex !== -1) setActiveIndex(targetIndex);

//       // changes step states when user selected role is 'student'
//       if (selectedRole === "student") {
//         setStep("studentGroup");
//       }
//     }

//     // Captures users selected group role on first mount
//     if (selectedGroupRole) {
//       const targetIndex = groupRoles.findIndex(
//         (g) => g.id === selectedGroupRole,
//       );
//       if (targetIndex !== -1) setGroupActiveIndex(targetIndex);
//     }
//   }, []);

//   // function to handle role select: select roles and group role
//   const handleRoleSelect = (roleId: UserRole, index: number) => {
//     setActiveIndex(index);
//     setSelectedRole(roleId);

//     // When user changes group role, the capturedAnswers in the store is reset to prevent data pollution between different user types

//     // User navigates to main board, groupRole and index is reset
//     if (roleId !== "student") {
//       setSelectedGroupRole("");
//       setGroupActiveIndex(0);
//       setCapturedAnswer({});
//     }
//   };

//   // Hanldes go back button: resets the groupRole when user goes to the main board
//   const handleGoBack = () => {
//     // setSelectedGroupRole("");
//     setGroupActiveIndex(0);
//     setCapturedAnswer({});
//     setStep("role");
//   };

//   // Handles user navigation between login and signUp page
//   const handleContinue = (action: any) => {
//     // handles user step states
//     if (step === "role") {
//       if (selectedRole === "student") {
//         setStep("studentGroup");
//       } else {
//         router.push(`/auth/login?role=${selectedRole}`);
//       }
//     } else if (step === "studentGroup") {
//       if (
//         action === "signup" &&
//         (selectedGroupRole === "MEMBER" ||
//           selectedGroupRole === "MAIN_REP" ||
//           selectedGroupRole === "ASSISTANT_REP")
//       ) {
//         router.push(
//           `/auth/signup?role=${selectedRole}&groupRole=${selectedGroupRole}`,
//         );
//         return;
//       } else if (
//         action === "login" &&
//         (selectedGroupRole === "MEMBER" ||
//           selectedGroupRole === "MAIN_REP" ||
//           selectedGroupRole === "ASSISTANT_REP")
//       ) {
//         router.push(
//           `/auth/login?role=${selectedRole}&groupRole=${selectedGroupRole}`,
//         );
//         return;
//       } else {
//         router.push("/dashboard");
//       }
//     }
//   };

//   return (
//     <div className="flex flex-col justify-center animate-fade-in-stagger w-full pb-12 sm:pb-0">
//       <div className="flex items-center justify-between mb-4">
//         <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-primary/90 bg-primary/10 dark:bg-primary/15 px-3 py-1 rounded-full w-fit">
//           {step === "role" ? "Main board" : "Student Classification"}
//         </div>
//         {mounted && (
//           <button
//             type="button"
//             onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
//             className="p-2 rounded-xl border border-border/80 bg-card hover:bg-accent hover:text-accent-foreground text-muted-foreground transition-all duration-200 cursor-pointer shadow-xs flex items-center justify-center w-9 h-9"
//           >
//             {theme === "dark" ? (
//               <Sun size={16} className="text-amber-500" />
//             ) : (
//               <Moon size={16} className="text-slate-700" />
//             )}
//           </button>
//         )}
//       </div>

//       {step === "role" && (
//         <>
//           <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
//             Who are you?
//           </h1>
//           <p className="mt-3 text-muted-foreground text-base max-w-md">
//             Select your primary role to personalize your experience. You can
//             always modify configuration profiles later.
//           </p>

//           <div className="mt-7 lg:mt-10 p-1.5 bg-muted/50 dark:bg-slate-900/90 border border-border/80 dark:border-slate-800/60 rounded-2xl relative flex flex-col md:flex-row w-full gap-1 shadow-inner">
//             <div
//               className="absolute bg-card dark:bg-slate-950 border border-border/70 dark:border-slate-800 shadow-xs rounded-xl transition-all duration-300 ease-out hidden md:block"
//               style={{
//                 width: `calc((100% - 12px) / 3)`,
//                 height: "calc(100% - 12px)",
//                 transform: `translateX(calc(${activeIndex} * (100% + 4px)))`,
//                 top: "6px",
//                 left: "6px",
//               }}
//             />
//             {roles.map((role, idx) => {
//               const Icon = role.icon;
//               const isSelected = selectedRole === role.id;

//               return (
//                 <button
//                   key={role.id}
//                   type="button"
//                   // onClick={() => {
//                   //   setSelectedRole(role.id);
//                   //   setActiveIndex(idx);
//                   // }}
//                   onClick={() => handleRoleSelect(role.id, idx)}
//                   className={`flex-1 relative z-10 flex flex-col items-center md:items-start text-center md:text-left p-5 rounded-xl transition-all duration-200 cursor-pointer select-none group ${
//                     isSelected
//                       ? "bg-card dark:bg-slate-950 md:bg-transparent text-foreground font-medium"
//                       : "text-muted-foreground hover:text-foreground/80"
//                   }`}
//                 >
//                   <div
//                     className={`p-2.5 rounded-lg border transition-all lg:mb-3 mt-2 ${
//                       isSelected
//                         ? "bg-primary text-primary-foreground border-primary dark:border-blue-500 scale-105"
//                         : "bg-background dark:bg-slate-900 border-border dark:border-slate-800 text-muted-foreground group-hover:border-primary/30"
//                     }`}
//                   >
//                     <Icon size={18} />
//                   </div>
//                   <span
//                     className={`font-semibold text-sm tracking-tight ${isSelected ? "text-foreground" : "text-muted-foreground"}`}
//                   >
//                     {role.label}
//                   </span>
//                   <span className="text-xs text-muted-foreground/70 dark:text-muted-foreground/60 mt-1 hidden md:block leading-normal">
//                     {role.desc}
//                   </span>
//                 </button>
//               );
//             })}
//           </div>
//         </>
//       )}
//       {step === "studentGroup" && (
//         <StudentGroup
//           activeIndex={groupActiveIndex}
//           onRoleSelect={setGroupActiveIndex}
//           groupRoles={groupRoles}
//           selectedGroupRole={selectedGroupRole}
//           setSelectedGroupRole={setSelectedGroupRole}
//         />
//       )}

//       {/* <div className="mt-5 lg:mt-10 flex items-center justify-between border-t border-border/60 dark:border-slate-800/60 pt-6 gap-4">
//         {step === "studentGroup" ? (
//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={handleGoBack}
//               className="px-4 py-2.5 border border-border/80 text-muted-foreground hover:text-foreground rounded-xl text-sm font-medium hover:bg-accent transition-all flex items-center gap-2 cursor-pointer"
//             >
//               <ArrowLeft size={14} />
//               Go Back
//             </button>
//             <button
//               type="button"
//               disabled={
//                 step === "studentGroup" ? !selectedGroupRole : !selectedRole
//               }
//               onClick={() => handleContinue("login")}
//               className="px-4 py-2.5 border border-border/80 bg-primary disabled:opacity-50 disabled:pointer-events-none hover:bg-primary/95 text-primary-foreground rounded-xl text-sm font-medium transition-all flex items-center gap-2 cursor-pointer"
//             >
//               Login
//               <ArrowRight
//                 size={15}
//                 className="group-hover:translate-x-0.5 transition-transform"
//               />
//             </button>
//           </div>
//         ) : (
//           ""
//         )}

//         <button
//           type="button"
//           disabled={step === "role" ? !selectedRole : !selectedGroupRole}
//           onClick={() => handleContinue("signup")}
//           className="w-full sm:w-auto px-6 py-2.5 bg-primary disabled:opacity-50 disabled:pointer-events-none hover:bg-primary/95 text-primary-foreground font-medium text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 group cursor-pointer"
//         >
//           {step === "role" && selectedRole !== "student"
//             ? "Login"
//             : step === "studentGroup"
//               ? "Create Account"
//               : "Next Step"}
//           <ArrowRight
//             size={15}
//             className="group-hover:translate-x-0.5 transition-transform"
//           />
//         </button>
//       </div> */}
//       <div className="mt-5 lg:mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-border/60 dark:border-slate-800/60 pt-6 gap-3 w-full">
//         <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
//           {step === "studentGroup" && (
//             <button
//               type="button"
//               onClick={handleGoBack}
//               className="px-4 py-2.5 border border-border/80 text-muted-foreground hover:text-foreground rounded-xl text-sm font-medium hover:bg-accent transition-all flex items-center justify-center sm:justify-start gap-2 cursor-pointer w-full sm:w-auto"
//             >
//               <ArrowLeft size={14} />
//               Go Back
//             </button>
//           )}

//           {step === "studentGroup" && (
//             <button
//               type="button"
//               disabled={!selectedGroupRole}
//               onClick={() => handleContinue("login")}
//               className="px-4 py-2.5 border border-border/80 bg-background hover:bg-accent text-foreground rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               Sign In
//             </button>
//           )}
//         </div>

//         <button
//           type="button"
//           disabled={step === "role" ? !selectedRole : !selectedGroupRole}
//           onClick={() => handleContinue("signup")}
//           className="w-full sm:w-auto px-6 py-2.5 bg-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/95 text-primary-foreground font-medium text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 group cursor-pointer"
//         >
//           {step === "role" && selectedRole !== "student" ? (
//             <>
//               Continue to Sign In
//               <ArrowRight
//                 size={15}
//                 className="group-hover:translate-x-0.5 transition-transform"
//               />
//             </>
//           ) : step === "studentGroup" ? (
//             <>
//               Create Student Account
//               <ArrowRight
//                 size={15}
//                 className="group-hover:translate-x-0.5 transition-transform"
//               />
//             </>
//           ) : (
//             <>
//               Next Step
//               <ArrowRight
//                 size={15}
//                 className="group-hover:translate-x-0.5 transition-transform"
//               />
//             </>
//           )}
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import {
  ArrowRight,
  User,
  GraduationCap,
  ShieldAlert,
  Sun,
  Moon,
  ArrowLeft,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { useRouter } from "next/navigation";
import { GroupRole, UserRole } from "@/types/auth";
import { groupRoles, StudentGroup } from "@/components/studentGroup";
import { signOut, useSession } from "next-auth/react"; // 🌟 ADDED: For clearing active sessions on switch account

const roles: { id: UserRole; label: string; desc: string; icon: any }[] = [
  {
    id: "student",
    label: "Student",
    desc: "View registers & check-in",
    icon: User,
  },
  {
    id: "lecturer",
    label: "Lecturer",
    desc: "Manage classes & sessions",
    icon: GraduationCap,
  },
  {
    id: "administrator",
    label: "Admin",
    desc: "System settings & audits",
    icon: ShieldAlert,
  },
];

export default function OnboardingContainer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const { status } = useSession(); // 🌟 Check if a session already exists on this browser
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const {
    selectedRole,
    setSelectedRole,
    selectedGroupRole,
    setSelectedGroupRole,
  } = useOnboardingStore();
  const [step, setStep] = useState<"role" | "studentGroup">("role");
  const [groupActiveIndex, setGroupActiveIndex] = useState(0);

  useEffect(() => {
    setMounted(true);

    if (selectedRole) {
      const targetIndex = roles.findIndex((r) => r.id === selectedRole);
      if (targetIndex !== -1) setActiveIndex(targetIndex);

      if (selectedRole === "student") {
        setStep("studentGroup");
      }
    }

    if (selectedGroupRole) {
      const targetIndex = groupRoles.findIndex(
        (g) => g.id === selectedGroupRole,
      );
      if (targetIndex !== -1) setGroupActiveIndex(targetIndex);
    }
  }, []);

  const handleRoleSelect = (roleId: UserRole, index: number) => {
    setActiveIndex(index);
    setSelectedRole(roleId);

    if (roleId !== "student") {
      setSelectedGroupRole("");
      setGroupActiveIndex(0);
    }
  };

  // Wrap the sub-group setter. When groupRole changes, flush old responses!
  const handleGroupRoleChange = (newGroupRole: GroupRole, idx: number) => {
    setGroupActiveIndex(idx);
    setSelectedGroupRole(newGroupRole);

    // Clear previously captured answers array cache since classification shifted
    console.log(
      `Group classification changed to ${newGroupRole}. Purging question response metrics.`,
    );
  };

  const handleGoBack = () => {
    setGroupActiveIndex(0);
    setStep("role");
  };

  // Handles user navigation between login and signUp page
  const handleContinue = async (action: "login" | "signup") => {
    if (step === "role") {
      if (selectedRole === "student") {
        setStep("studentGroup");
      } else {
        //  If logged-in user clicks 'Sign In' for another role, wipe token first to avoid dashboard redirects
        if (status === "authenticated") {
          await signOut({ callbackUrl: `/auth/login?role=${selectedRole}` });
        } else {
          router.push(`/auth/login?role=${selectedRole}`);
        }
      }
    } else if (step === "studentGroup") {
      const isGroupValid = ["MEMBER", "MAIN_REP", "ASSISTANT_REP"].includes(
        selectedGroupRole || "",
      );

      if (isGroupValid) {
        const targetUrl = `/auth/${action}?role=${selectedRole}&groupRole=${selectedGroupRole}`;

        // Clear active auth cookies if logging into a different account profile
        if (action === "login" && status === "authenticated") {
          console.log(
            "🔄 Existing profile session detected. Terminating cookie before re-authentication routing.",
          );
          await signOut({ callbackUrl: targetUrl });
        } else {
          router.push(targetUrl);
        }
      } else {
        router.push("/dashboard");
      }
    }
  };

  return (
    <div className="flex flex-col justify-center animate-fade-in-stagger w-full pb-8 sm:pb-4">
      <div className="flex items-center justify-between mb-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-primary/90 bg-primary/10 dark:bg-primary/15 px-3 py-1 rounded-full w-fit">
          {step === "role" ? "Main board" : "Student Classification"}
        </div>
        {mounted && (
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-xl border border-border/80 bg-card hover:bg-accent hover:text-accent-foreground text-muted-foreground transition-all duration-200 cursor-pointer shadow-xs flex items-center justify-center w-9 h-9"
          >
            {theme === "dark" ? (
              <Sun size={16} className="text-amber-500" />
            ) : (
              <Moon size={16} className="text-slate-700" />
            )}
          </button>
        )}
      </div>

      {step === "role" && (
        <>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Who are you?
          </h1>
          <p className="mt-3 text-muted-foreground text-base max-w-md">
            Select your primary role to personalize your experience. You can
            always modify configuration profiles later.
          </p>

          <div className="mt-7 lg:mt-10 p-1.5 bg-muted/50 dark:bg-slate-900/90 border border-border/80 dark:border-slate-800/60 rounded-2xl relative flex flex-col md:flex-row w-full gap-1 shadow-inner">
            <div
              className="absolute bg-card dark:bg-slate-950 border border-border/70 dark:border-slate-800 shadow-xs rounded-xl transition-all duration-300 ease-out hidden md:block"
              style={{
                width: `calc((100% - 12px) / 3)`,
                height: "calc(100% - 12px)",
                transform: `translateX(calc(${activeIndex} * (100% + 4px)))`,
                top: "6px",
                left: "6px",
              }}
            />
            {roles.map((role, idx) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;

              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleRoleSelect(role.id, idx)}
                  className={`flex-1 relative z-10 flex flex-col items-center md:items-start text-center md:text-left p-5 rounded-xl transition-all duration-200 cursor-pointer select-none group ${
                    isSelected
                      ? "bg-card dark:bg-slate-950 md:bg-transparent text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground/80"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-lg border transition-all lg:mb-3 mt-2 ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary dark:border-blue-500 scale-105"
                        : "bg-background dark:bg-slate-900 border-border dark:border-slate-800 text-muted-foreground group-hover:border-primary/30"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span
                    className={`font-semibold text-sm tracking-tight ${isSelected ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {role.label}
                  </span>
                  <span className="text-xs text-muted-foreground/70 dark:text-muted-foreground/60 mt-1 hidden md:block leading-normal">
                    {role.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {step === "studentGroup" && (
        <StudentGroup
          activeIndex={groupActiveIndex}
          onRoleSelect={(roleId: GroupRole, idx: number) =>
            handleGroupRoleChange(roleId, idx)
          }
          selectedGroupRole={selectedGroupRole}
        />
      )}

      <div className="mt-8 lg:mt-12 pt-6 border-t border-border/60 dark:border-slate-800/60">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
            {step === "studentGroup" && (
              <button
                type="button"
                onClick={handleGoBack}
                className="px-4 py-2.5 border border-border/80 text-muted-foreground hover:text-foreground rounded-xl text-sm font-medium hover:bg-accent transition-all flex items-center justify-center sm:justify-start gap-2 cursor-pointer w-full sm:w-auto"
              >
                <ArrowLeft size={14} />
                Go Back
              </button>
            )}

            {step === "studentGroup" && (
              <button
                type="button"
                disabled={!selectedGroupRole}
                onClick={() => handleContinue("login")}
                className="px-4 py-2.5 border border-border/80 bg-background hover:bg-accent text-foreground rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Sign In
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={step === "role" ? !selectedRole : !selectedGroupRole}
            onClick={() => handleContinue("signup")}
            className="w-full sm:w-auto px-6 py-2.5 bg-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/95 text-primary-foreground font-medium text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            {step === "role" && selectedRole !== "student" ? (
              <>
                Continue to Sign In
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </>
            ) : step === "studentGroup" ? (
              <>
                Create Student Account
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </>
            ) : (
              <>
                Next Step
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
