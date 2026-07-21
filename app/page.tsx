import { Button } from '@/components/ui/button';
import UserTable from '@/components/users-table';
import { UserPlus } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import UserForm from '@/components/forms/user-form';

export default async function Home() {
  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto p-4 md:p-24">
      <h1 className="text-2x1 font-bold">Users</h1>
      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger
            render={
              <Button className="flex items-center gap-2">
                Add User
                <UserPlus className="size-4" />
              </Button>
            }
          />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add User</DialogTitle>
              <DialogDescription>
                Add a new user to the database
              </DialogDescription>
              <UserForm />
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <UserTable />
    </div>
  );
}
