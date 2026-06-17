/*
  Warnings:

  - You are about to drop the column `mustChangePassword` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "mustChangePassword",
ADD COLUMN     "isPasswordSetupComplete" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "PreEnrolledStudent" (
    "id" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "departmentId" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "isRegistered" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PreEnrolledStudent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PreEnrolledStudent_studentId_key" ON "PreEnrolledStudent"("studentId");

-- AddForeignKey
ALTER TABLE "PreEnrolledStudent" ADD CONSTRAINT "PreEnrolledStudent_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreEnrolledStudent" ADD CONSTRAINT "PreEnrolledStudent_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "Department"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreEnrolledStudent" ADD CONSTRAINT "PreEnrolledStudent_programId_fkey" FOREIGN KEY ("programId") REFERENCES "Program"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
