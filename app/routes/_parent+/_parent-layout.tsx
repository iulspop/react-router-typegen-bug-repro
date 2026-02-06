import { Outlet } from "react-router";

// Pathless layout whose children are ALL nested layouts (no direct leaf routes).
// This triggers the typegen bug: `page: ;` instead of a valid type.
export default function ParentLayout() {
  return <Outlet />;
}
