import { useQuery } from "@tanstack/react-query"
import type { AuthInfo } from "src/codegen/model/authInfo"
import { getTranslationQueueMetadataTranslationsQueueGet } from "src/codegen/metadata-translations/metadata-translations"

export function translationAccountKey(account?: AuthInfo) {
  return account ? `${account.provider}:${account.login}` : ""
}

export function translationQueueKey(language: string, account: string) {
  return ["app-translation-queue", account, language]
}

export function useTranslationQueue(language: string, account: string) {
  return useQuery({
    queryKey: translationQueueKey(language, account),
    queryFn: async () =>
      (
        await getTranslationQueueMetadataTranslationsQueueGet(
          { locale: language },
          { withCredentials: true },
        )
      ).data,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: (query) => (query.state.data?.indexing ? 60_000 : false),
    retry: false,
  })
}
