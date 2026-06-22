import { prisma } from '@/lib/prisma';
import SignUpClient from '@/components/signup-wrapper';

const SignUpPage = async () => {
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
};

export default SignUpPage;
