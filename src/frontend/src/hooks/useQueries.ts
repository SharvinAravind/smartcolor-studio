import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AgeRules, BookConfig, PrintFormat, Theme } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllConfigs() {
  const { actor, isFetching } = useActor();
  return useQuery<BookConfig[]>({
    queryKey: ["bookConfigs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllConfigs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useComputeAgeRules(age: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<AgeRules | null>({
    queryKey: ["ageRules", age?.toString()],
    queryFn: async () => {
      if (!actor || age === null) return null;
      return actor.computeAgeRules(age);
    },
    enabled: !!actor && !isFetching && age !== null,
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
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<BookConfig, Error, CreateBookParams>({
    mutationFn: async (params) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createBookConfig(
        params.age,
        params.theme,
        params.pageCount,
        params.includePuzzles,
        params.includeTracing,
        params.includeCertificate,
        params.printFormat,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookConfigs"] });
    },
  });
}
