"use server";

import { prisma } from "@/lib/prisma";

export async function verifyStudentIdPlacement(data: {
  studentId: string;
  institutionId: string;
  departmentId: string;
  programId: string;
}) {
  // 1. Look for the pre-enrolled record matching the unique ID
  const record = await prisma.preEnrolledStudent.findUnique({
    where: { studentId: data.studentId.trim() },
  });

  if (!record) {
    return {
      success: false,
      error: "Student ID not recognized by the institution.",
    };
  }

  // Security Check: Make sure someone else hasn't already claimed this ID
  if (record.isRegistered) {
    return {
      success: false,
      error: "An account has already been registered with this Student ID.",
    };
  }

  // 2. Security Check: Verify they are checking into the correct matrix location
  //Sanitize the strings to bypass casing or spacing mismatches
  const dbInstId = record.institutionId.trim().toLowerCase();
  const formInstId = data.institutionId.trim().toLowerCase();

  const dbDeptId = record.departmentId.trim().toLowerCase();
  const formDeptId = data.departmentId.trim().toLowerCase();

  const dbProgId = record.programId.trim().toLowerCase();
  const formProgId = data.programId.trim().toLowerCase();

  if (
    dbInstId !== formInstId ||
    dbDeptId !== formDeptId ||
    dbProgId !== formProgId
  ) {
    // Debug helper logs so you can see the exact values in your terminal console!
    console.log("🔍 Match Mismatch Detected:");
    console.log(`Institution: DB(${dbInstId}) vs Form(${formInstId})`);
    console.log(`Department: DB(${dbDeptId}) vs Form(${formDeptId})`);
    console.log(`Program: DB(${dbProgId}) vs Form(${formProgId})`);

    return {
      success: false,
      error:
        "This Student ID is not allocated to this specific department or program.",
    };
  }

  return { success: true };
}
