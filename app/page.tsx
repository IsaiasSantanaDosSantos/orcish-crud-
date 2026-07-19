import UserTable from '@/components/users-table';

export default async function Home() {
  return (
    <div>
      <h1>Users</h1>
      <UserTable />
    </div>
  );
}
