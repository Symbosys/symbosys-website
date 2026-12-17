ALTER TABLE "Enquiry"
    ALTER COLUMN "email" DROP NOT NULL,
    ADD COLUMN "kind" TEXT NOT NULL DEFAULT 'CONTACT',
    ADD COLUMN "requestId" UUID,
    ADD COLUMN "utmSource" VARCHAR(120),
    ADD COLUMN "utmMedium" VARCHAR(120),
    ADD COLUMN "utmCampaign" VARCHAR(120),
    ADD COLUMN "utmContent" VARCHAR(120),
    ADD COLUMN "utmTerm" VARCHAR(120),
    ADD COLUMN "gclid" VARCHAR(256),
    ADD COLUMN "fbclid" VARCHAR(256);

CREATE UNIQUE INDEX "Enquiry_requestId_key" ON "Enquiry"("requestId");
CREATE INDEX "Enquiry_phone_createdAt_idx" ON "Enquiry"("phone", "createdAt");
