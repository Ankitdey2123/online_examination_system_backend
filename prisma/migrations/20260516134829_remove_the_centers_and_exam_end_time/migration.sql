/*
  Warnings:

  - You are about to drop the column `centerId` on the `attempts` table. All the data in the column will be lost.
  - You are about to drop the column `endTime` on the `exams` table. All the data in the column will be lost.
  - You are about to drop the `enrollments` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `exam_center_mapping` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `exam_centers` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "attempts" DROP CONSTRAINT "attempts_centerId_fkey";

-- DropForeignKey
ALTER TABLE "enrollments" DROP CONSTRAINT "enrollments_courseId_fkey";

-- DropForeignKey
ALTER TABLE "enrollments" DROP CONSTRAINT "enrollments_userId_fkey";

-- DropForeignKey
ALTER TABLE "exam_center_mapping" DROP CONSTRAINT "exam_center_mapping_centerId_fkey";

-- DropForeignKey
ALTER TABLE "exam_center_mapping" DROP CONSTRAINT "exam_center_mapping_examId_fkey";

-- AlterTable
ALTER TABLE "attempts" DROP COLUMN "centerId";

-- AlterTable
ALTER TABLE "exams" DROP COLUMN "endTime";

-- DropTable
DROP TABLE "enrollments";

-- DropTable
DROP TABLE "exam_center_mapping";

-- DropTable
DROP TABLE "exam_centers";
