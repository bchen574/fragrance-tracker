import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { RefreshCw } from "lucide-react"

type RefreshPersonalityDialogProps = {
  disabled: boolean
  isPending: boolean
  onConfirm: () => void
}

export function RefreshPersonalityDialog({
  disabled,
  isPending,
  onConfirm,
}: RefreshPersonalityDialogProps) {
  return (
    <Dialog>
      <DialogTrigger
        disabled={disabled || isPending}
        render={
          <Button
            type="button"
            className="mt-4 w-fit text-muted-foreground"
            variant="outline"
          />
        }
      >
        {isPending ? "Generating..." : "Refresh Analysis"}
        {isPending ? null : <RefreshCw />}
      </DialogTrigger>

      <DialogContent className="z-100">
        <DialogHeader>
          <DialogTitle>
            Are you sure you want to refresh personality?
          </DialogTitle>
          <DialogDescription>
            Brian: each generations costs 10 cents btw.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button type="button" onClick={onConfirm} />}>
            Refresh Personality
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
