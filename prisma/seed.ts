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
