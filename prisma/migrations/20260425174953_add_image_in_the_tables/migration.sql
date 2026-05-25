/*
  Warnings:

  - Added the required column `imageUrl` to the `course_videos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `imageUrl` to the `courses` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "course_videos" ADD COLUMN     "imageUrl" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "courses" ADD COLUMN     "imageUrl" TEXT NOT NULL;
