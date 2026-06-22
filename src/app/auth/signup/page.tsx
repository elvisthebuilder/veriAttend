import { prisma } from '@/lib/prisma';
import SignUpClient from '@/components/signup-wrapper';

// Mark this page as dynamic to prevent static generation
// This page requires database access which isn't available at build time
export const dynamic = 'force-dynamic';

const SignUpPage = async () => {
  try {
    // Fetch data lists from PostgreSql server
    const institutions = await prisma.institution.findMany({
      orderBy: { name: 'asc' },
    });

    const departments = await prisma.department.findMany({
      orderBy: { name: 'asc' },
    });
    const programs = await prisma.program.findMany({
      orderBy: { name: 'asc' },
    });

    const academicGroups = await prisma.academicGroup.findMany({});

    return (
      <SignUpClient
        institutions={institutions}
        departments={departments}
        programs={programs}
        academicGroups={academicGroups}
      />
    );
  } catch (error) {
    console.error('Database fetch failed:', error);
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Database Connection Required</h2>
          <p className="text-muted-foreground mt-2">
            Please configure your DATABASE_URL in .env.local
          </p>
        </div>
      </div>
    );
  }
};

export default SignUpPage;
