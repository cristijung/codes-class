"use client";

import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tributeSchema } from "@/domain/tribute/tribute.schema";
import { TributeFormData } from "@/domain/tribute/tribute.types";

interface UseTributeFormProps {
  onSuccess: (data: TributeFormData) => void;
}

export function useTributeForm({ onSuccess }: UseTributeFormProps) {
  const form = useForm<TributeFormData>({
    resolver: zodResolver(tributeSchema) as Resolver<TributeFormData>,
    defaultValues: {
      authorName: "",
      favoriteEra: "Trilogia Original (1977-1983)",
      favoriteCharacter: "",
      releaseYearMemory: 1977,
      message: "",
      forceSide: "Luz",
    },
  });


  const handleSubmit = form.handleSubmit((data) => {
    onSuccess(data);
    form.reset();
  });

  return {
    register: form.register,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    watch: form.watch,
    handleSubmit,
  }
}
