"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PROFILE_PAGE_CONFIG } from "@/components/pages/constants/profile";
import {
  updateLoginSchema,
  type UpdateLoginFormValues,
} from "@/lib/validations/profile";
import { type AuthUser } from "@/stores/auth.store";

export interface LoginUpdateFormProps {
  user: AuthUser;
  onSave: (patch: Partial<AuthUser>) => void;
  onCancel: () => void;
}

/** React Hook Form modal body for updating login email or password. */
export function LoginUpdateForm({
  user,
  onSave,
  onCancel,
}: LoginUpdateFormProps) {
  const { fields, submitLabel } = PROFILE_PAGE_CONFIG.modals.editLogin;
  const { common } = PROFILE_PAGE_CONFIG;

  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<UpdateLoginFormValues>({
    resolver: zodResolver(updateLoginSchema),
    mode: "all",
    values: {
      email: user.email ?? "",
      newPassword: "",
    },
  });

  const onSubmit = (data: UpdateLoginFormValues) => {
    onSave({
      email: data.email || null,
    });
    resetField("newPassword");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
          {fields.emailLabel}
        </label>
        <input
          type="email"
          placeholder={fields.emailPlaceholder}
          {...register("email")}
          className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
        {errors.email && (
          <p className="mt-1 pl-3 text-xs text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
          {fields.newPasswordLabel}
        </label>
        <input
          type="password"
          placeholder={fields.newPasswordPlaceholder}
          {...register("newPassword")}
          className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
        {errors.newPassword && (
          <p className="mt-1 pl-3 text-xs text-red-600">
            {errors.newPassword.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 cursor-pointer rounded-full border border-zinc-300 px-6 text-xs font-bold tracking-wider text-zinc-700 uppercase hover:bg-zinc-100"
        >
          {common.cancelBtn}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 cursor-pointer rounded-full bg-black px-8 text-xs font-bold tracking-wider text-white uppercase hover:bg-zinc-800 disabled:opacity-60"
        >
          {isSubmitting ? common.savingBtn : submitLabel}
        </button>
      </div>
    </form>
  );
}
