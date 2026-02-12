"use client";

import * as React from "react";
import { cn } from "./utils";

// Custom Drawer implementation without vaul to avoid Jotai dependency issues
interface DrawerContextType {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  direction?: "top" | "bottom" | "left" | "right";
}

const DrawerContext = React.createContext<DrawerContextType | undefined>(
  undefined
);

function useDrawerContext() {
  const context = React.useContext(DrawerContext);
  if (!context) {
    throw new Error("Drawer components must be used within a Drawer");
  }
  return context;
}

interface DrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  direction?: "top" | "bottom" | "left" | "right";
  children?: React.ReactNode;
}

function Drawer({
  open = false,
  onOpenChange,
  direction = "bottom",
  children,
}: DrawerProps) {
  return (
    <DrawerContext.Provider value={{ open, onOpenChange: onOpenChange || (() => {}), direction }}>
      {children}
    </DrawerContext.Provider>
  );
}

interface DrawerTriggerProps extends React.HTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

function DrawerTrigger({ className, onClick, children, asChild, ...props }: DrawerTriggerProps) {
  const { onOpenChange } = useDrawerContext();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onOpenChange(true);
    onClick?.(e);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement, {
      onClick: handleClick,
    });
  }

  return (
    <button
      data-slot="drawer-trigger"
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}

function DrawerPortal({ children }: { children: React.ReactNode }) {
  const { open } = useDrawerContext();
  
  if (!open) return null;

  return typeof document !== "undefined"
    ? ReactDOM.createPortal(children, document.body)
    : null;
}

// Add ReactDOM import
const ReactDOM = await import("react-dom");

function DrawerClose({ className, onClick, children, ...props }: React.HTMLAttributes<HTMLButtonElement>) {
  const { onOpenChange } = useDrawerContext();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onOpenChange(false);
    onClick?.(e);
  };

  return (
    <button
      data-slot="drawer-close"
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}

function DrawerOverlay({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { open, onOpenChange } = useDrawerContext();

  return (
    <div
      data-slot="drawer-overlay"
      data-state={open ? "open" : "closed"}
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className,
      )}
      onClick={() => onOpenChange(false)}
      {...props}
    />
  );
}

function DrawerContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { open, direction } = useDrawerContext();

  return (
    <DrawerPortal>
      <DrawerOverlay />
      <div
        data-slot="drawer-content"
        data-state={open ? "open" : "closed"}
        data-direction={direction}
        className={cn(
          "group/drawer-content bg-background fixed z-50 flex h-auto flex-col transition-transform duration-300",
          direction === "top" && "inset-x-0 top-0 mb-24 max-h-[80vh] rounded-b-lg border-b data-[state=closed]:-translate-y-full data-[state=open]:translate-y-0",
          direction === "bottom" && "inset-x-0 bottom-0 mt-24 max-h-[80vh] rounded-t-lg border-t data-[state=closed]:translate-y-full data-[state=open]:translate-y-0",
          direction === "right" && "inset-y-0 right-0 w-3/4 border-l sm:max-w-sm data-[state=closed]:translate-x-full data-[state=open]:translate-x-0",
          direction === "left" && "inset-y-0 left-0 w-3/4 border-r sm:max-w-sm data-[state=closed]:-translate-x-full data-[state=open]:translate-x-0",
          className,
        )}
        {...props}
      >
        {direction === "bottom" && (
          <div className="bg-muted mx-auto mt-4 h-2 w-[100px] shrink-0 rounded-full" />
        )}
        {children}
      </div>
    </DrawerPortal>
  );
}

function DrawerHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

function DrawerTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      data-slot="drawer-title"
      className={cn("text-foreground font-semibold", className)}
      {...props}
    />
  );
}

function DrawerDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="drawer-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
