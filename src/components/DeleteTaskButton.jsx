"use client";

import { useState } from "react";
import { AlertDialog, Button } from "@heroui/react";
import { TrashBin } from "@gravity-ui/icons";
import { BsTrash2 } from "react-icons/bs";

export default function DeleteTaskButton({ task, onDelete }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleConfirmDelete() {
    onDelete(task.id);
    setIsOpen(false);
  }

  return (
    <>
      <button
        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Delete ${task.title}`}
      >
        <BsTrash2 size={16} />
      </button>

      <AlertDialog>
        <AlertDialog.Backdrop
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          isDismissable
          isKeyboardDismissDisabled={false}
          variant="blur"
        >
          <AlertDialog.Container placement="center" size="sm">
            <AlertDialog.Dialog>
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger">
                  <TrashBin aria-hidden="true" />
                </AlertDialog.Icon>
                <AlertDialog.Heading>Delete this task?</AlertDialog.Heading>
              </AlertDialog.Header>

              <AlertDialog.Body>
                “{task.title}” will be permanently deleted. This action cannot
                be undone.
              </AlertDialog.Body>

              <AlertDialog.Footer>
                <Button
                  type="button"
                  slot="close"
                  variant="tertiary"
                  onPress={() => setIsOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  onPress={handleConfirmDelete}
                >
                  Confirm delete
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </>
  );
}
