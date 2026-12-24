"use client";

import { IconBrandGoogle } from "@tabler/icons-react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import type { FetchError } from "ofetch";
import {
  type ComponentProps,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { useGoogleLogin } from "@/hooks";
import { getSafeRedirect, roleDashboardPath } from "@/lib/auth-redirect";
import triggerToast from "@/utils/triggerToast";
import { Spinner } from "../ui/spinner";

interface IProps {
  isRegister?: boolean;
  redirectTo?: string | null;
  buttonProps?: Omit<
    ComponentProps<typeof Button>,
    "children" | "onClick" | "type"
  >;
}

const GIS_SCRIPT_ID = "google-identity-services";
const GIS_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

/**
 * Google login with Google Identity Services. The GIS script renders Google's
 * own button and returns an ID token (`credential`); we send that token to
 * `POST /api/auth/google`, where the server verifies it with google-auth-library.
 */
export default function GoogleAuthButton({
  isRegister = false,
  redirectTo,
  buttonProps,
}: IProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const buttonRef = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [rendered, setRendered] = useState(false);
  const { mutate: loginWithGoogle, isPending } = useGoogleLogin();

  const enabled = process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH === "true";
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  const handleCredential = useCallback(
    (response: GoogleCredentialResponse) => {
      if (!response.credential) {
        triggerToast({
          type: "error",
          title: "Google login failed",
          description: "Google did not return an ID token. Please try again.",
        });
        return;
      }

      loginWithGoogle(response.credential, {
        onSuccess: (res) => {
          if (!res.success || !res.data?.user) {
            triggerToast({
              type: "error",
              title: "Google login failed",
              description: res.message || "Could not sign in with Google.",
            });
            return;
          }

          queryClient.removeQueries({ queryKey: ["profile"] });
          triggerToast({
            type: "success",
            title: "Google login successful",
            description: "Welcome to SkillShop",
          });
          router.replace(
            getSafeRedirect(redirectTo) ??
              roleDashboardPath(res.data.user.role),
          );
        },
        onError: (error: FetchError) => {
          triggerToast({
            type: "error",
            title: "Google login failed",
            description:
              error.data?.message || "Could not sign in with Google.",
          });
        },
      });
    },
    [loginWithGoogle, queryClient, redirectTo, router],
  );

  // load the GIS script once
  useEffect(() => {
    if (!enabled || !clientId) {
      return;
    }

    if (window.google?.accounts?.id) {
      setScriptReady(true);
      return;
    }

    const existing = document.getElementById(
      GIS_SCRIPT_ID,
    ) as HTMLScriptElement | null;
    const onLoad = () => setScriptReady(true);

    if (existing) {
      existing.addEventListener("load", onLoad);
      return () => existing.removeEventListener("load", onLoad);
    }

    const script = document.createElement("script");
    script.id = GIS_SCRIPT_ID;
    script.src = GIS_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", onLoad);
    document.head.appendChild(script);

    return () => script.removeEventListener("load", onLoad);
  }, [enabled, clientId]);

  // render Google's button into our container once the script is ready
  useEffect(() => {
    if (!scriptReady || !clientId || !buttonRef.current || !window.google) {
      return;
    }

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: handleCredential,
    });
    window.google.accounts.id.renderButton(buttonRef.current, {
      theme: "outline",
      size: "large",
      width: 320,
      text: isRegister ? "signup_with" : "continue_with",
      shape: "rectangular",
    });
    setRendered(true);
  }, [scriptReady, clientId, handleCredential, isRegister]);

  if (!enabled || !clientId) {
    return null;
  }

  return (
    <div className="flex w-full flex-col items-center gap-2">
      {isPending && (
        <div className="flex items-center gap-2 py-2 text-sm text-muted-foreground">
          <Spinner /> Signing in with Google...
        </div>
      )}
      <div
        ref={buttonRef}
        className={
          isPending
            ? "pointer-events-none flex justify-center opacity-50"
            : "flex justify-center"
        }
      />
      {!rendered && !isPending && (
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled
          {...buttonProps}
        >
          <IconBrandGoogle aria-hidden="true" />
          {isRegister ? "Sign up with Google" : "Continue with Google"}
        </Button>
      )}
    </div>
  );
}
