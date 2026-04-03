"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useCallback, useMemo, useState } from "react";

import { ListItemTopAccent } from "@/components/common/ListItemTopAccent";

const DEFAULT_LIST_ICON = "/assets/icons/listIcon.svg";

export type ImageListBlockItem = {
  id: string;
  title: string;
  subtitle?: string;
  /** When `onItemClick` is provided, parent should set this from app state. */
  active?: boolean;
};

export type ImageListBlockData = {
  image: {
    src: string;
    alt: string;
    sizes?: string;
    imageClassName?: string;
  };
  items: ImageListBlockItem[];
};

type ImageListBlockProps = {
  data: ImageListBlockData;
  imageCardClassName?: string;
  inactiveTopStrokeColor?: string;
  reverseOnLg?: boolean;
  listIconSrc?: string;
  listIcon?: ReactNode;
  onItemClick?: (id: string) => void;
  itemBorderClassName?: string;
  inactiveTitleClassName?: string;
  listColumnBackdrop?: ReactNode;
  className?: string;
};

export function ImageListBlock({
  data,
  imageCardClassName = "bg-challenge-card",
  inactiveTopStrokeColor = "#A480D8",
  reverseOnLg = false,
  listIconSrc = DEFAULT_LIST_ICON,
  listIcon,
  onItemClick,
  itemBorderClassName = "border-dark/10",
  inactiveTitleClassName = "font-medium text-dark opacity-80",
  listColumnBackdrop,
  className = "",
}: ImageListBlockProps) {
  const controlled = onItemClick != null;
  const [internalActiveId, setInternalActiveId] = useState<string>(() => {
    const initial = data.items.find((i) => i.active)?.id ?? data.items[0]?.id;
    return initial ?? "";
  });

  const resolvedItems = useMemo(() => {
    return data.items.map((item) => {
      const active = controlled
        ? Boolean(item.active)
        : internalActiveId === item.id;
      return { ...item, active };
    });
  }, [data.items, controlled, internalActiveId]);

  const handleItemClick = useCallback(
    (id: string) => {
      onItemClick?.(id);
      if (!controlled) {
        setInternalActiveId(id);
      }
    },
    [controlled, onItemClick],
  );

  if (!data.items.length) {
    return null;
  }

  const { image } = data;
  const sizes = image.sizes ?? "(max-width: 1024px) 100vw, 50vw";
  const imagePadding =
    image.imageClassName ?? "object-contain object-center p-6 sm:p-8 md:p-10";

  const imageShellClassName = `relative aspect-[4/3] w-full overflow-hidden rounded-[48px] lg:min-h-[530px] ${imageCardClassName}`;

  const gridClassName =
    "grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10 w-full min-w-0 max-w-full [&>*]:min-w-0";

  return (
    <div className={`w-full min-w-0 max-w-full ${className}`}>
      <div className={gridClassName}>
        <div
          className={`min-w-0 ${imageShellClassName} ${
            reverseOnLg ? "lg:order-2" : ""
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className={imagePadding}
            sizes={sizes}
          />
        </div>

        <ListColumn reverseOnLg={reverseOnLg} backdrop={listColumnBackdrop}>
          {resolvedItems.map((item) => {
            const hasSubtitle = Boolean(item.subtitle);
            const showExpanded = item.active && hasSubtitle;

            return (
              <li key={item.id} className={` ${itemBorderClassName} `}>
                <ListItemTopAccent
                  accent={item.active ? "gradient" : "primary"}
                  primaryStrokeColor={inactiveTopStrokeColor}
                />

                <button
                  type="button"
                  onClick={() => handleItemClick(item.id)}
                  className="w-full rounded-lg text-left outline-none transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                >
                  <div className="flex min-w-0 items-start gap-3 pb-5 md:gap-4 lg:pb-8">
                    <div className="mt-2 flex size-6 shrink-0 items-center justify-center md:size-7">
                      <span
                        className={`inline-flex max-w-none transition-all duration-300 ease-out motion-reduce:transition-none [&_svg]:size-6 md:[&_svg]:size-7 ${
                          item.active
                            ? "scale-100 opacity-100"
                            : "pointer-events-none scale-[0.92] opacity-0"
                        }`}
                        aria-hidden={!item.active}
                      >
                        {listIcon ? (
                          listIcon
                        ) : (
                          <Image
                            src={listIconSrc}
                            alt=""
                            width={24}
                            height={24}
                            className="shrink-0"
                          />
                        )}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`break-words text-[22px] leading-[124%] tracking-[-0.04em] transition-[font-weight,opacity,color] duration-300 ease-out motion-reduce:transition-none sm:text-[24px] ${
                          item.active
                            ? "font-semibold text-dark"
                            : `font-medium text-dark opacity-80 ${inactiveTitleClassName}`
                        }`}
                      >
                        {item.title}
                      </p>
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                          showExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="min-h-0 overflow-hidden">
                          {hasSubtitle ? (
                            <p
                              aria-hidden={!item.active}
                              className={`mt-4 break-words text-[14px] leading-[160%] text-dark md:text-[16px] transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                                item.active ? "opacity-90" : "opacity-0"
                              }`}
                            >
                              {item.subtitle}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ListColumn>
      </div>
    </div>
  );
}

function ListColumn({
  reverseOnLg,
  backdrop,
  children,
}: {
  reverseOnLg: boolean;
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  const order = reverseOnLg ? "lg:order-1" : "";
  if (backdrop) {
    return (
      <div
        className={`relative flex min-h-0 flex-col justify-center ${order}`}
      >
        {backdrop}
        <ul className="relative z-10 flex min-w-0 w-full flex-col">
          {children}
        </ul>
      </div>
    );
  }
  return (
    <ul className={`flex min-w-0 w-full flex-col ${order}`}>{children}</ul>
  );
}
