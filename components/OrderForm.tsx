'use client'

import { useRef } from "react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "./ui/Button";
import { createOrder } from "@/api/OrderService";
import { useCartStore } from "@/store/store";
import { ShippingSelector } from "./ShippingSelector";

import { PhoneInput, defaultCountries, parseCountry } from "react-international-phone";
import { PhoneNumberUtil } from "google-libphonenumber";
import "react-international-phone/style.css";


type OrderFormValues = {
  name: string;
  phone: string;
  email: string;
  shipping_option_id: string;
  address: string;
  comment: string;
  files?: File[];
};

const regionNames = new Intl.DisplayNames(["ru"], { type: "region" });

const russianCountries = defaultCountries.map((country) => {
  const parsed = parseCountry(country);
  const translatedName =
    regionNames.of(parsed.iso2.toUpperCase()) ?? parsed.name;

  const updated = [...country] as typeof country;
  updated[0] = translatedName;
  return updated;
});

const phoneUtil = PhoneNumberUtil.getInstance();

const isPhoneValid = (phone: string) => {
  try {
    return phoneUtil.isValidNumber(phoneUtil.parseAndKeepRawInput(phone));
  } catch {
    return false;
  }
};


const OrderForm = () => {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const {register, control, handleSubmit, watch, setValue, reset, formState: {errors, isSubmitting}} = useForm<OrderFormValues>({defaultValues: {name: "",phone: "", email: "", comment: "", files: []}});
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const attachedFiles = watch("files") ?? [];
  
  
  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length === 0) return;

    const existingKeys = new Set(
      attachedFiles.map((f) => `${f.name}-${f.size}`)
    );
    const uniqueNewFiles = selected.filter(
      (f) => !existingKeys.has(`${f.name}-${f.size}`)
    );

    setValue("files", [...attachedFiles, ...uniqueNewFiles], {
      shouldValidate: true,
    });

    e.target.value = "";
  };

  const handleRemoveFile = (indexToRemove: number) => {
    setValue(
      "files",
      attachedFiles.filter((_, index) => index !== indexToRemove),
      { shouldValidate: true }
    );
  };

  const onSubmit: SubmitHandler<OrderFormValues> = async (data) => {
    if (items.length === 0) {
      toast.error("Корзина пуста");
      return;
    }

    try {
      await createOrder({
          customer: {
            name: data.name.trim(),
            phone: data.phone,
            email: data.email.trim(),
          },
          shipping_option_id: data.shipping_option_id || undefined,
          shipping_address: data.address?.trim()
            ? { address_1: data.address.trim() }
            : undefined,
          customer_note: data.comment,
          files: data.files,
          items,
        });


      clearCart();
      reset();
      toast.success("Заказ успешно оформлен!");
    } catch (error) {
      console.error("Ошибка при оформлении заказа:", error);
      toast.error("Не удалось оформить заказ. Попробуйте ещё раз.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="p-xl flex flex-col items-center lg:items-start gap-xl lg:gap-lg w-full max-w-[720px] border border-border"
    >
      <div className="flex flex-col gap-xs w-full">
        <label className="label" htmlFor="name">Имя *</label>
        <input
          className="input"
          {...register("name", {
            required: "Укажите ваше имя",
            validate: (val) =>
              val.trim().length > 0 || "Имя не может состоять из пробелов",
          })}
          id="name"
          placeholder="Имя"
        />
        {errors.name && (
          <span className="text-xs text-red-400">{errors.name.message}</span>
        )}
      </div>

      <div className="flex flex-col gap-sm w-full">
        <label className="label" htmlFor="phone">Телефон *</label>
        <Controller
          name="phone"
          control={control}
          rules={{
            required: "Укажите номер телефона",
            validate: (value) =>
              isPhoneValid(value) || "Введите корректный номер телефона",
          }}
          render={({ field }) => (
           <PhoneInput
            defaultCountry="ru"
            countries={russianCountries}
            preferredCountries={["ru", "by", "kz", "uz", "am", "ge"]}
            value={field.value}
            onChange={(phone) => field.onChange(phone)}
            inputProps={{
              id: "phone",
              name: field.name,
              onBlur: field.onBlur,
            }}
            className="!w-full !flex !items-center !gap-4 border-b border-foreground transition-colors"
            inputClassName="input !w-full !h-auto !text-base md:!text-lg !border-0 !rounded-none !bg-transparent !px-0 !text-foreground focus:!outline-none"
            countrySelectorStyleProps={{
              className: "!flex !items-center",
              buttonClassName:
                "!h-auto !py-2 !pl-0 !pr-2 !border-0 !rounded-none !bg-transparent hover:!bg-transparent [&_img]:!w-8 [&_img]:!min-w-8 [&_img]:!h-6 [&_img]:!object-cover [&_.react-international-phone-country-selector-button__dropdown-arrow]:!ml-2 [&_.react-international-phone-country-selector-button__dropdown-arrow]:!border-x-[6px] [&_.react-international-phone-country-selector-button__dropdown-arrow]:!border-t-[6px]",
              dropdownStyleProps: {
                className:
                  "!bg-background !text-foreground !border !border-border !shadow-xl !rounded-xl",
              },
            }}
          />




          )}
        />
        {errors.phone && (
          <span className="text-xs text-red-400">{errors.phone.message}</span>
        )}
      </div>

      <div className="flex flex-col gap-xs w-full">
        <label className="label" htmlFor="email">Email *</label>
        <input
          type="email"
          className="input"
          {...register("email", {
            required: "Укажите email",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Неверный формат email",
            },
          })}
          id="email"
          placeholder="you@example.com"
        />
        {errors.email && (
          <span className="text-xs text-red-400">{errors.email.message}</span>
        )}
      </div>
      <ShippingSelector
        selectedId={watch("shipping_option_id")}
        register={register}
        setValue={setValue}
        errors={errors}
      />


      <div className="flex flex-col gap-xs w-full">
        <label className="label" htmlFor="comment">Комментарий</label>
        <textarea
          className="input"
          {...register("comment")}
          id="comment"
          placeholder="Комментарий"
        />
      </div>

      <div className="flex flex-col gap-xs w-full">
        <label className="label" htmlFor="order-files">Прикрепить файлы</label>

        <input
          ref={fileInputRef}
          id="order-files"
          type="file"
          multiple
          onChange={handleFilesChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full px-4 py-3 border border-border hover:border-muted-foreground text-xs font-mono uppercase text-muted-foreground hover:text-foreground transition-colors cursor-pointer text-center"
        >
          + Выбрать файлы
        </button>

        {attachedFiles.length > 0 && (
          <ul className="flex flex-col gap-2 mt-2 w-full">
            {attachedFiles.map((file, index) => (
              <li
                key={`${file.name}-${file.size}`}
                className="flex items-center justify-between gap-3 px-3 py-2 border border-border text-xs"
              >
                <span className="truncate font-mono">{file.name}</span>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-muted-foreground font-mono">
                    {(file.size / 1024 / 1024).toFixed(2)} МБ
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(index)}
                    aria-label={`Удалить файл ${file.name}`}
                    className="text-muted-foreground hover:text-accent transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        loading={isSubmitting}
        disabled={items.length === 0}
        className="w-full bg-signal"
      >
        {isSubmitting ? "Отправка..." : "Отправить заявку"}
      </Button>
    </form>
  );
};

export default OrderForm;