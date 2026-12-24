// In-memory stand-in for the permissions & users endpoints, which the server
// doesn't implement yet. The functions mirror the shape orval generates, so
// once the real endpoints exist, `usePermissions` can swap these imports for
// the generated ones (and these types for the generated models).
import type { UserDto } from "#/api/model"

export type PermissionType =
	(typeof PermissionType)[keyof typeof PermissionType]

export const PermissionType = {
	MEMBER: "MEMBER",
	APPROVER: "APPROVER",
	MANAGER: "MANAGER",
} as const

export interface PermissionDto {
	user: UserDto
	spaceId: number
	type: PermissionType
}

export interface UpsertPermissionDto {
	username: string
	spaceId: number
	type: PermissionType
}

export interface ListPermissionsParams {
	spaceId: number
}

export interface DeletePermissionParams {
	username: string
	spaceId: number
}

const LEVEL_ORDER: PermissionType[] = [
	PermissionType.MANAGER,
	PermissionType.APPROVER,
	PermissionType.MEMBER,
]

const MOCK_LATENCY_MS = 300

function delay() {
	return new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS))
}

const users: UserDto[] = [
	["noa.levi", "נועה לוי"],
	["yossi.cohen", "יוסי כהן"],
	["dana.mizrahi", "דנה מזרחי"],
	["avi.peretz", "אבי פרץ"],
	["michal.biton", "מיכל ביטון"],
	["omer.friedman", "עומר פרידמן"],
	["shira.avraham", "שירה אברהם"],
	["itay.katz", "איתי כץ"],
	["tamar.shapira", "תמר שפירא"],
	["eitan.golan", "איתן גולן"],
	["maya.dahan", "מאיה דהן"],
	["roy.azoulay", "רועי אזולאי"],
].map(([username, name], index) => ({
	id: index + 1,
	username: username as string,
	name: name as string,
	email: `${username}@logi.co.il`,
}))

const SEED_PERMISSIONS = [
	["noa.levi", PermissionType.MANAGER],
	["yossi.cohen", PermissionType.APPROVER],
	["dana.mizrahi", PermissionType.MEMBER],
	["avi.peretz", PermissionType.MEMBER],
	["michal.biton", PermissionType.APPROVER],
] as const

// The server has space membership but no roles yet, so every space starts out
// with the same members; they're seeded lazily the first time a space is read.
const permissions: PermissionDto[] = []
const seededSpaceIds = new Set<number>()

function seedSpace(spaceId: number) {
	if (seededSpaceIds.has(spaceId)) return
	seededSpaceIds.add(spaceId)
	for (const [username, type] of SEED_PERMISSIONS) {
		permissions.push({ user: findUser(username), spaceId, type })
	}
}

function findUser(username: string) {
	const user = users.find((u) => u.username === username)
	if (!user) throw new Error(`משתמש ${username} לא נמצא`)
	return user
}

export async function getAllUsers(): Promise<UserDto[]> {
	await delay()
	return [...users]
}

export async function listPermissions({
	spaceId,
}: ListPermissionsParams): Promise<PermissionDto[]> {
	await delay()
	seedSpace(spaceId)
	// Ordering is the server's job (the client doesn't sort): mimic it here
	return permissions
		.filter((p) => p.spaceId === spaceId)
		.sort(
			(a, b) =>
				LEVEL_ORDER.indexOf(a.type) - LEVEL_ORDER.indexOf(b.type) ||
				a.user.name.localeCompare(b.user.name, "he"),
		)
}

export async function upsertPermission({
	data,
}: {
	data: UpsertPermissionDto
}): Promise<PermissionDto> {
	await delay()
	seedSpace(data.spaceId)
	const existing = permissions.find(
		(p) => p.spaceId === data.spaceId && p.user.username === data.username,
	)
	if (existing) {
		existing.type = data.type
		return existing
	}

	const created: PermissionDto = {
		user: findUser(data.username),
		spaceId: data.spaceId,
		type: data.type,
	}
	permissions.push(created)
	return created
}

export async function deletePermission({
	params,
}: {
	params: DeletePermissionParams
}): Promise<void> {
	await delay()
	const index = permissions.findIndex(
		(p) => p.spaceId === params.spaceId && p.user.username === params.username,
	)
	if (index !== -1) permissions.splice(index, 1)
}

export function getListPermissionsQueryKey(params: ListPermissionsParams) {
	return ["listPermissions", params] as const
}

export function getGetAllUsersQueryKey() {
	return ["getAllUsers"] as const
}
