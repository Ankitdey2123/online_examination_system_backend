/*
  Warnings:

  - Added the required column `totalMarks` to the `exams` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "exams" ADD COLUMN     "totalMarks" INTEGER NOT NULL;
