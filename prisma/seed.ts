import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { Role } from "../generated/prisma/enums";

const main = async () => {
  // List of all files in order of database dependency
  const sqlFiles = [
    "1_Institution.sql",
    "2_Department.sql",
    "3_Programs.sql",
    "4_AcademicGroup.sql",
  ];

  console.log("Cleaning up old data spaces cleanly...");

  // wipe out the schema entirely
  await prisma.$executeRawUnsafe(
    `DROP SCHEMA public CASCADE; CREATE SCHEMA public;`,
  );

  console.log("Syncing database tables structural layout...");
  execSync("npx prisma db push", { stdio: "inherit" });

  for (const file of sqlFiles) {
    console.log("Running fresh seed scripts...");
    // Locate file path
    const sqlPath = path.join(process.cwd(), "prisma", "sql", file);

    // read raw sql string data
    const sqlData = fs.readFileSync(sqlPath, "utf8");

    // clean up the content
    const sqlStatements = sqlData
      .split(";")
      .map((statement) => statement.trim())
      .filter((statement) => statement.length > 0);

    console.log(
      `Starting execution of ${sqlStatements.length} SQL statements...`,
    );

    // Running each statement
    for (const statement of sqlStatements) {
      try {
        // fixing case-sensitivity in prisma
        const fixedStatement = statement
          .replace(/insert into Institution/g, 'insert into "Institution"')
          .replace(/insert into Department/g, 'insert into "Department"')
          .replace(/insert into Program/g, 'insert into "Program"')
          .replace(/insert into AcademicGroup/g, 'insert into "AcademicGroup"');

        await prisma.$executeRawUnsafe(`${fixedStatement}`);
      } catch (error) {
        console.error(`Failed to execute: ${statement}`);
        console.error(error);
        process.exit(1);
      }
    }
  }

  //   Seeding Admin
  console.log("Provisioning system administrator user record...");
  const adminEmail = "admin@workspace.edu";
  const adminPassword = "SuperSecureFixedAdminPassword2026!";

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const hashedAdminPwd = await bcrypt.hash(adminPassword, 12);
    await prisma.user.create({
      data: {
        firstName: "System",
        lastName: "Administrator",
        email: adminEmail,
        password: hashedAdminPwd,
        role: Role.ADMIN,
        isPasswordSetupComplete: false,
        hasCompletedOnboarding: false,
      },
    });
    console.log("Master Admin account successfully generated!");
  }

  // Seeding lecturer temporary
  console.log("Provisioning temporary lecturer records...");
  const mockLecturers = [
    { email: "lecturer1@workspace.edu", firstName: "John", lastName: "Doe" },
    { email: "lecturer2@workspace.edu", firstName: "Jane", lastName: "Smith" },
  ];

  const genericTempPassword = "Welcome@Lecturer2026";
  const hashedLecturerPwd = await bcrypt.hash(genericTempPassword, 12);

  for (const lec of mockLecturers) {
    const existingLec = await prisma.user.findUnique({
      where: { email: lec.email },
    });

    if (!existingLec) {
      await prisma.user.create({
        data: {
          firstName: lec.firstName,
          lastName: lec.lastName,
          email: lec.email,
          password: hashedLecturerPwd,
          role: Role.LECTURER,
          isPasswordSetupComplete: false,
          hasCompletedOnboarding: false,
        },
      });
      console.log(
        `Provisioned Lecturer: ${lec.email} | Temp Password: ${genericTempPassword}`,
      );
    }
  }

  // 1. Fetch your existing structure IDs from your database
  const institution = await prisma.institution.findFirst({
    where: { shortName: "GCTU" },
  });

  const department = await prisma.department.findFirst({
    where: { name: "Department of Informatics" },
  });

  const program = await prisma.program.findFirst({
    where: { name: { contains: "Biomedical Engineering" } },
  });

  if (!institution || !department || !program) {
    console.error(
      "Pre-requisite structure data missing. Seed institutions first!",
    );
    return;
  }

  // Define your collection of valid whitelisted student IDs
  const studentIdsToWhitelist = ["2425402399", "2425402332", "2425402380"];

  console.log(
    `Starting matrix allocation for ${studentIdsToWhitelist.length} students...`,
  );

  // Loop through each ID to safely seed or update them in the database matrix
  for (const studentId of studentIdsToWhitelist) {
    const preEnrolled = await prisma.preEnrolledStudent.upsert({
      where: { studentId: studentId },
      update: {
        // Keep structural alignment identical in case your base IDs shifted
        institutionId: institution.id,
        departmentId: department.id,
        programId: program.id,
      },
      create: {
        studentId: studentId,
        institutionId: institution.id,
        departmentId: department.id,
        programId: program.id,
        isRegistered: false,
      },
    });

    console.log(
      `Whitelisted: ${preEnrolled.studentId} -> ${institution.shortName} (${department.name})`,
    );
  }

  console.log("All seeding processes completed successfully!");
};

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
