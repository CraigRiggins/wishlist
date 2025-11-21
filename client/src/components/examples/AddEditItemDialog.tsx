import { useState } from "react";
import AddEditItemDialog from "../AddEditItemDialog";
import { Button } from "@/components/ui/button";

export default function AddEditItemDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <AddEditItemDialog
        open={open}
        onOpenChange={setOpen}
        onSave={(item) => console.log("Save", item)}
      />
    </div>
  );
}
