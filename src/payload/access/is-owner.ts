import type { Access } from "payload";

interface UserWithRole {
  role?: "owner" | "editor";
}

export const isOwner: Access = ({ req: { user } }) => {
  const role = (user as UserWithRole | null)?.role;
  return role === "owner";
};

