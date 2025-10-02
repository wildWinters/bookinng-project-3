import { useState, type FormEvent } from "react";
import type { UserRole } from "@/shared/types/user.types";

interface UseRoomAccessControlProps {
  onAddUser: (email: string, role: UserRole) => Promise<void>;
}

export function useRoomAccessControl({ onAddUser }: UseRoomAccessControlProps) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("user");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      await onAddUser(email, role);
      setEmail("");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    role,
    isLoading,
    setEmail,
    setRole,
    handleSubmit,
  };
}
