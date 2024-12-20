"use client";
import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function LoginLogoutButton() {
  const router = useRouter();
  const supabase = createClient();

  const handleAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session) {
      router.push("/logout");
    } else {
      router.push("/login");
    }
  };

  return (
    <Button
      onClick={handleAuth}
      variant="outline"
    >
      Sign In
    </Button>
  );
}