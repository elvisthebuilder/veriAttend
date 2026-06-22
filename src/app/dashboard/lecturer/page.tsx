import LogoutButton from '@/components/LogoutButton';

export default async function LecturerDashboardPage() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Lecturer Workspace Panel</h1>
        <LogoutButton />
      </div>
    </div>
  );
}
