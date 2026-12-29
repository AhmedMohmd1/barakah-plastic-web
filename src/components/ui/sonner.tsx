import { Toaster as Sonner } from "sonner"
import { useLocale } from "@/i18n/useLocale"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  const { t, dir } = useLocale()
  return (
    <Sonner
      // Top: at the bottom, toasts covered the quote modal's submit button and the mobile dock.
      position="top-center"
      theme="light"
      containerAriaLabel={t("common.notifications")}
      dir={dir}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
