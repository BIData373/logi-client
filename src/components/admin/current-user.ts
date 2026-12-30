// The client has no auth yet. The category endpoints take the creating user's
// id as a path parameter, so use a placeholder until a session exists.
export const CURRENT_USER_ID = 1

// Workspaces aren't implemented yet; everything lives in a single workspace.
export const CURRENT_WORKSPACE_ID = 1
// TODO: derive from the user's permissions once the backend has them
export const CAN_APPROVE_ORDERS = true
