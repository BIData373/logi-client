import { config } from "dotenv"
import { defineConfig } from "orval"

config()

const API_URL = process.env.VITE_API_BASE_URL ?? "http://localhost:3000"
const API_PREFIX = process.env.VITE_API_PREFIX ?? ""

export default defineConfig({
	logi: {
		output: {
			mode: "tags-split",
			target: "src/api/",
			client: "react-query",
			httpClient: "axios",
			mock: {
				indexMockFiles: true,
				generators: [
					{
						type: "msw",
						baseUrl: new URL(API_PREFIX, API_URL).toString().replace(/\/$/, ""),
					},
				],
			},
			namingConvention: "kebab-case",
			formatter: "biome",
			clean: true,
			headers: true,
			schemas: {
				path: "src/api/model",
				type: "typescript",
			},
			override: {
				useDates: true,
				useDeprecatedOperations: false,
				useNamedParameters: true,
				preserveReadonlyRequestBodies: "strip",
				mutator: {
					path: "src/axios.ts",
					name: "sendRequest",
				},
				formData: {
					path: "src/form-data.ts",
					name: "serializeFormData",
				},
				query: {
					usePrefetch: false,
					useInvalidate: false,
					useSetQueryData: false,
					useGetQueryData: false,

					useInfinite: false,
					useSuspenseQuery: false,
					useSuspenseInfiniteQuery: false,

					shouldExportKeys: true,
					shouldSplitQueryKey: false,
					useOperationIdAsQueryKey: false,
				},
			},
		},
		input: {
			target: `${API_URL}/api-json`,
		},
	},
})
