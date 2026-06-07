/*
  Warnings:

  - You are about to drop the column `newStatus` on the `tasks_history` table. All the data in the column will be lost.
  - You are about to drop the column `oldStatus` on the `tasks_history` table. All the data in the column will be lost.
  - Added the required column `new_status` to the `tasks_history` table without a default value. This is not possible if the table is not empty.
  - Added the required column `old_status` to the `tasks_history` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "tasks_history" DROP COLUMN "newStatus",
DROP COLUMN "oldStatus",
ADD COLUMN     "new_status" "TasksStatus" NOT NULL,
ADD COLUMN     "old_status" "TasksStatus" NOT NULL;
