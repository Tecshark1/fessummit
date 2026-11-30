-- CreateEnum
CREATE TYPE "PassType" AS ENUM ('EARLY_BIRD', 'STANDARD_PASS', 'SCHOOL_DELEGATION', 'PUBLIC_SCHOOL_EDUCATOR', 'ONE_DAY_PASS', 'INTERNATIONAL_DELEGATE', 'LATE_REGISTRATION');

-- CreateEnum
CREATE TYPE "PreferredWorkshop" AS ENUM ('AI_DIGITAL_READINESS', 'AI_POLICY_ETHICS_GOVERNANCE', 'SCHOOL_IMPROVEMENT_ROADMAP', 'AI_ACTION_PLAN');

-- CreateTable
CREATE TABLE "registration_enquiries" (
    "id" UUID NOT NULL,
    "fullName" VARCHAR(255) NOT NULL,
    "jobTitle" VARCHAR(255),
    "institution" VARCHAR(255),
    "country" VARCHAR(100),
    "email" VARCHAR(255) NOT NULL,
    "phone" VARCHAR(30) NOT NULL,
    "passType" "PassType" NOT NULL,
    "preferredWorkshop" "PreferredWorkshop",
    "agreedToContact" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "registration_enquiries_pkey" PRIMARY KEY ("id")
);
