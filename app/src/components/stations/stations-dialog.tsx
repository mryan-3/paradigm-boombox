"use client";

import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog";
import type { DialStation } from "@/lib/radio/dial";
import { ListIcon } from "./list-icon";
import { StationList } from "./station-list";

type StationsDialogProps = {
  currentId: string | null;
  onPick: (station: DialStation) => void;
};

export function StationsDialog({ currentId, onPick }: StationsDialogProps) {
  return (
    <Dialog presentation="auto">
      <DialogTrigger className="flex min-h-11 items-center gap-2 rounded-full px-2 text-sm focus-visible:outline-3 focus-visible:outline-ink">
        <ListIcon className="size-5" />
        stations
      </DialogTrigger>
      <DialogBackdrop className="fixed inset-0 bg-ink/40 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <DialogContent
        initialFocus="content"
        className="grid max-h-dvh-85 w-full grid-rows-[auto_minmax(0,1fr)] gap-3 rounded-t-card border-3 border-ink bg-paper p-4 text-ink outline-none as-dialog:fixed as-dialog:inset-0 as-dialog:m-auto as-dialog:h-fit as-dialog:max-w-120 as-dialog:rounded-card as-dialog:shadow-card as-dialog:transition as-dialog:duration-200 as-dialog:data-ending-style:translate-y-4 as-dialog:data-ending-style:opacity-0 as-dialog:data-starting-style:translate-y-4 as-dialog:data-starting-style:opacity-0"
      >
        <div className="flex items-center justify-between">
          <DialogTitle className="font-display text-3xl">all stations</DialogTitle>
          <DialogClose
            aria-label="Close"
            className="grid size-11 place-items-center rounded-full border-3 border-ink bg-paper font-display text-lg focus-visible:outline-3 focus-visible:outline-ink"
          >
            ×
          </DialogClose>
        </div>
        <div className="-mx-2 overflow-y-auto overscroll-contain px-2 pb-2">
          <StationList currentId={currentId} onPick={onPick} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
