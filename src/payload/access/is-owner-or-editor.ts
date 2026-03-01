import type { Access } from "payload";

interface UserWithRole {
  role?: "owner" | "editor";
}

export const isOwnerOrEditor: Access = ({ req: { user } }) => {
  const role = (user as UserWithRole | null)?.role;
  return role === "owner" || role === "editor";
};

