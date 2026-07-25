'use client';

import * as z from 'zod';
import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
const formSchema = z.object({
  username: z
    .string()
    .min(5, 'Username must be at least 5 characters.')
    .max(32, 'Username must be at most 32 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  // password: z
  //   .string()
  //   .min(8, "Password must be at least 8 characters.")
  //   .max(32, "Password must be at most 32 characters.")
  //   .optional()
});
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { createUser, updateUser } from '@/server/users';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { User } from '@/db/schema';

interface UserFormProps {
  user?: User;
}

export default function UserForm({ user }: UserFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: user?.username || '',
      email: user?.email || '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const userData = {
        ...values,
        password: 'password123', // Set a default password for the user
      };

      if (user) {
        await updateUser({
          ...userData,
          id: user.id,
        });
      } else {
        await createUser(userData);
      }
      form.reset();

      toast.success(`User ${user ? 'updated' : 'added'} created successfully!`);
      router.refresh(); // Refresh the page to show the new user in the list
    } catch (error) {
      console.error(error);
      toast.error(`Failed to ${user ? 'updated' : 'added'} user.`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      id="form-rhf-demo"
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <FieldGroup>
        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="formUsername">Username</FieldLabel>
              <Input
                {...field}
                id="formUsername"
                aria-invalid={fieldState.invalid}
                placeholder="Username"
                autoComplete="off"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="formEmail">Email</FieldLabel>
              <Input
                {...field}
                id="formEmail"
                aria-invalid={fieldState.invalid}
                placeholder="Email"
                autoComplete="off"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="formPassword">Password</FieldLabel>
                  <Input
                    {...field}
                    id="formPassword"
                    aria-invalid={fieldState.invalid}
                    placeholder="Password"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            /> */}
      </FieldGroup>
      <Button disabled={isLoading} type="submit" form="form-rhf-demo">
        {isLoading ? (
          <Loader2 className="size-4animate-spin" />
        ) : (
          `${user ? 'Update' : 'Add'} User`
        )}
      </Button>
    </form>
  );
}
