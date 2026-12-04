import { IconButton } from "@/components/ui";
import { SidebarLayoutLeftIcon, SidebarLayoutRightIcon } from "csgclaw-ui/business/Icons";
import { classNames } from "csgclaw-ui/internal/shared/lib/classNames.ts";
import styles from "./SidebarRailControlButton.module.css";

type SidebarRailControlButtonProps = {
  className?: string;
  label: string;
  markClassName?: string;
  mode: "collapse" | "expand";
  onClick?: () => void;
};

export function SidebarRailControlButton({
  className,
  label,
  markClassName,
  mode,
  onClick,
}: SidebarRailControlButtonProps) {
  const Icon = mode === "expand" ? SidebarLayoutLeftIcon : SidebarLayoutRightIcon;

  return (
    <IconButton
      className={classNames(styles.button, className)}
      icon={<Icon size={20} />}
      label={label}
      markClassName={classNames(styles.mark, markClassName)}
      onClick={onClick}
      size="md"
      title=""
      variant="tertiaryGray"
    />
  );
}
