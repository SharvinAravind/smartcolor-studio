import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AgeRules, BookConfig, PrintFormat, Theme } from "../types/book";
import { getDefaultAgeRules } from "../utils/bookGenerator";

export function useGetAllConfigs() {
  return useQuery<BookConfig[]>({
    queryKey: ["bookConfigs"],
    queryFn: async () => {
      // Backend does not expose getAllConfigs — books are generated client-side.
      return [];
    },
  });
}

export function useComputeAgeRules(age: bigint | null) {
  return useQuery<AgeRules | null>({
    queryKey: ["ageRules", age?.toString()],
    queryFn: async () => {
      if (age === null) return null;
      return getDefaultAgeRules(age);
    },
    enabled: age !== null,
  });
}

export interface CreateBookParams {
  age: bigint;
  theme: Theme;
  pageCount: bigint;
  includePuzzles: boolean;
  includeTracing: boolean;
  includeCertificate: boolean;
  printFormat: PrintFormat;
}

export function useCreateBookConfig() {
  const queryClient = useQueryClient();
  return useMutation<BookConfig, Error, CreateBookParams>({
    mutationFn: async (params) => {
      const config: BookConfig = {
        id: BigInt(Date.now()),
        age: params.age,
        theme: params.theme,
        pageCount: params.pageCount,
        includePuzzles: params.includePuzzles,
        includeTracing: params.includeTracing,
        includeCertificate: params.includeCertificate,
        printFormat: params.printFormat,
        createdAt: BigInt(Date.now()),
      };
      return config;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookConfigs"] });
    },
  });
}
