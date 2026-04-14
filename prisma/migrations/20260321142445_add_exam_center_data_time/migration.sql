/*
  Warnings:

  - A unique constraint covering the columns `[userId,examId]` on the table `attempts` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `centerId` to the `attempts` table without a default value. This is not possible if the table is not empty.
  - Added the required column `endTime` to the `exams` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startTime` to the `exams` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "attempts" ADD COLUMN     "centerId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "exams" ADD COLUMN     "endTime" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "startTime" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "exam_centers" (
    "id" SERIAL NOT NULL,
    "state" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "address" TEXT,

    CONSTRAINT "exam_centers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "exam_center_mapping" (
    "examId" INTEGER NOT NULL,
    "centerId" INTEGER NOT NULL,

    CONSTRAINT "exam_center_mapping_pkey" PRIMARY KEY ("examId","centerId")
);

-- CreateIndex
CREATE UNIQUE INDEX "attempts_userId_examId_key" ON "attempts"("userId", "examId");

-- AddForeignKey
ALTER TABLE "attempts" ADD CONSTRAINT "attempts_centerId_fkey" FOREIGN KEY ("centerId") REFERENCES "exam_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_center_mapping" ADD CONSTRAINT "exam_center_mapping_examId_fkey" FOREIGN KEY ("examId") REFERENCES "exams"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_center_mapping" ADD CONSTRAINT "exam_center_mapping_centerId_fkey" FOREIGN KEY ("centerId") REFERENCES "exam_centers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
