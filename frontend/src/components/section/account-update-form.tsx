"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  GENDER_OPTIONS,
  PROFILE_PAGE_CONFIG,
} from "@/components/pages/constants/profile";
import { VALIDATION_RULES } from "@/lib/constants/validation";
import {
  updateAccountSchema,
  type UpdateAccountFormValues,
} from "@/lib/validations/profile";
import { type AuthUser } from "@/stores/auth.store";

export interface AccountUpdateFormProps {
  user: AuthUser;
  onSave: (patch: Partial<AuthUser>) => void;
  onCancel: () => void;
}

export function AccountUpdateForm({
  user,
  onSave,
  onCancel,
}: AccountUpdateFormProps) {
  const { fields } = PROFILE_PAGE_CONFIG.modals.editAccount;
  const { common } = PROFILE_PAGE_CONFIG;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdateAccountFormValues>({
    resolver: zodResolver(updateAccountSchema),
    mode: "all",
    values: {
      fullName: user.fullName ?? "",
      email: user.email ?? "",
      phone: user.phone ?? "",
      gender: user.gender ?? "",
      birthday: user.birthday ?? "",
      height: user.height ? String(user.height) : "",
      weight: user.weight ? String(user.weight) : "",
    },
  });

  const onSubmit = (data: UpdateAccountFormValues) => {
    onSave({
      fullName: data.fullName,
      email: data.email || null,
      phone: data.phone || null,
      gender: data.gender ? data.gender : null,
      birthday: data.birthday || null,
      height: data.height ? Number(data.height) : null,
      weight: data.weight ? Number(data.weight) : null,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
          {fields.fullNameLabel}
        </label>
        <input
          type="text"
          {...register("fullName")}
          className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
        {errors.fullName && (
          <p className="mt-1 pl-3 text-xs text-red-600">
            {errors.fullName.message}
          </p>
        )}
      </div>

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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {fields.phoneLabel}
          </label>
          <input
            type="tel"
            placeholder={fields.phonePlaceholder}
            {...register("phone")}
            className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {fields.genderLabel}
          </label>
          <select
            {...register("gender")}
            className="h-11 w-full rounded-full border border-zinc-300 bg-white px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
          >
            {GENDER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
          {fields.birthdayLabel}
        </label>
        <input
          type="date"
          min={`${VALIDATION_RULES.birthday.minYear}-01-01`}
          max={`${new Date().getFullYear() - 1}-12-31`}
          {...register("birthday")}
          className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
        {errors.birthday && (
          <p className="mt-1 pl-3 text-xs text-red-600">
            {errors.birthday.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {fields.heightLabel}
          </label>
          <input
            type="number"
            min={VALIDATION_RULES.height.min}
            max={VALIDATION_RULES.height.max}
            placeholder={fields.heightPlaceholder}
            {...register("height")}
            className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />
          {errors.height && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {errors.height.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {fields.weightLabel}
          </label>
          <input
            type="number"
            min={VALIDATION_RULES.weight.min}
            max={VALIDATION_RULES.weight.max}
            placeholder={fields.weightPlaceholder}
            {...register("weight")}
            className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />
          {errors.weight && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {errors.weight.message}
            </p>
          )}
        </div>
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
          {isSubmitting ? common.savingBtn : common.saveBtn}
        </button>
      </div>
    </form>
  );
}
